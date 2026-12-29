"""
RELA — Batched Local GPU OmniVoice Barzan Voice Cloner (100% Free, 100% Offline, 100% Male Barzan Voice)
Uses the user's pre-downloaded local k2-fsa/OmniVoice model on NVIDIA Quadro P4000 (cuda:0) with parallel GPU batching!
Generates ALL 413 RELA audio clips (Smartboards, Lessons, Campus, Dialogues, Reading, Audio Lab, Speaking, Grammar, Vocab & Examples).
"""
import hashlib
import importlib.metadata
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

# Quadro P4000 (Pascal sm_61) requires PyTorch 2.5.1+cu124; OmniVoice loads .safetensors only.
_orig_ver = importlib.metadata.version
def _compat_ver(name):
    v = _orig_ver(name)
    if name == "torch" and v.startswith("2.5."):
        return "2.6.0"
    return v
importlib.metadata.version = _compat_ver

import numpy as np
import soundfile as sf
import torch
import types
import torch.distributed.fsdp as _fsdp
for _attr in ("CPUOffloadPolicy", "MixedPrecisionPolicy", "FSDPModule", "fully_shard"):
    if not hasattr(_fsdp, _attr):
        setattr(_fsdp, _attr, object)
if not hasattr(torch, "accelerator"):
    torch.accelerator = types.SimpleNamespace(
        current_accelerator=lambda check_available=False: (
            torch.device("cuda") if torch.cuda.is_available() else (None if check_available else torch.device("cpu"))
        ),
        is_available=lambda: torch.cuda.is_available(),
        device_count=lambda: torch.cuda.device_count(),
        current_device_index=lambda: torch.cuda.current_device() if torch.cuda.is_available() else 0,
        set_device_index=lambda idx: torch.cuda.set_device(idx) if torch.cuda.is_available() else None,
        synchronize=lambda device=None: torch.cuda.synchronize(device) if torch.cuda.is_available() else None,
        empty_cache=lambda: torch.cuda.empty_cache() if torch.cuda.is_available() else None,
        memory_allocated=lambda device=None: torch.cuda.memory_allocated(device) if torch.cuda.is_available() else 0,
    )
import torch._dynamo._trace_wrapped_higher_order_op as _twop
if not hasattr(_twop, "TransformGetItemToIndex"):
    _twop.TransformGetItemToIndex = object
import transformers.integrations.hub_kernels as _hk
_hk.kernelize = lambda model, *a, **kw: model
import transformers.modeling_utils as _mu
_mu.kernelize = lambda model, *a, **kw: model

from omnivoice import OmniVoice
from omnivoice.models.omnivoice import OmniVoiceGenerationConfig

APP_DIR = Path(__file__).resolve().parent
ROOT_DIR = APP_DIR.parent
REF_MP4 = ROOT_DIR / "Barzan Sound" / "Barzan 3.mp4"
REF_WAV = APP_DIR / "media-barzan" / "_barzan_omni_ref.wav"
TEXTS_JSON = APP_DIR / "media-barzan" / "texts_to_clone.json"
CACHE_DIR = APP_DIR / "media-barzan" / "cache"
MANIFEST_PATH = APP_DIR / "media-barzan" / "manifest.json"
VOICE_KEY = "barzan-omnivoice-v1"

MODEL_CANDIDATES = [
    r"C:\Users\Shko\.cache\huggingface\k2-fsa-OmniVoice",
    r"H:\AAntigra\kashan-reels\models\OmniVoice-bf16",
]

# Full crisp 13.85s clean Barzan male classroom speech reference (0.25s -> 14.10s, ending in dead silence after "truth"!)
REF_TEXT = (
    "Dear students, today we are talking about something which is really interesting. "
    "It is about a story that happened long time ago, but it's based on truth."
)

def find_ffmpeg() -> str:
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        pass
    bins = list(Path(r"C:\Users\Shko\.rela-voice-venv\Lib\site-packages\imageio_ffmpeg\binaries").glob("ffmpeg*.exe"))
    if bins:
        return str(bins[0])
    ff = shutil.which("ffmpeg")
    if ff:
        return ff
    raise RuntimeError("ffmpeg executable not found")

def find_model_dir() -> str:
    for c in MODEL_CANDIDATES:
        p = Path(c)
        if (p / "model.safetensors").is_file() and (p / "config.json").is_file():
            return str(p)
    raise RuntimeError("Local k2-fsa/OmniVoice model not found!")

def prepare_ref_wav(ffmpeg_exe: str):
    REF_WAV.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        ffmpeg_exe, "-y",
        "-ss", "0.25",
        "-i", str(REF_MP4),
        "-t", "13.85",
        "-ac", "1",
        "-ar", "24000",
        "-sample_fmt", "s16",
        str(REF_WAV),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"Prepared clean Barzan 24kHz mono reference WAV: {REF_WAV.stat().st_size} bytes", flush=True)

def polish_text(text: str) -> str:
    s = (
        text.replace("RELA", "Reela")
        .replace("C++", "C plus plus")
        .replace(".ac", "dot A C")
        .replace(".edu", "dot E D U")
        .replace(".org", "dot org")
        .replace(".gov", "dot gov")
        .replace("—", ", ")
        .replace("→", " to ")
        .replace("•", ". ")
        .replace("|", ". ")
    )
    return re.sub(r"\s+", " ", s).strip()

def split_into_chunks(text: str, max_chars: int = 240) -> list[str]:
    text = polish_text(text)
    if len(text) <= max_chars:
        return [text]
    sentences = re.split(r"(?<=[.!?])\s+", text)
    chunks = []
    buf = ""
    for sent in sentences:
        sent = sent.strip()
        if not sent:
            continue
        if len(buf) + len(sent) + 1 <= max_chars:
            buf = f"{buf} {sent}".strip()
        else:
            if buf:
                chunks.append(buf)
            if len(sent) <= max_chars:
                buf = sent
            else:
                parts = re.split(r"(?<=[,;:])\s+", sent)
                sub = ""
                for p in parts:
                    if len(sub) + len(p) + 1 <= max_chars:
                        sub = f"{sub} {p}".strip()
                    else:
                        if sub:
                            chunks.append(sub)
                        sub = p
                buf = sub
    if buf:
        chunks.append(buf)
    return chunks or [text]

def to_norm_np(audio_item) -> np.ndarray:
    if hasattr(audio_item, "detach"):
        audio_item = audio_item.detach().cpu().numpy()
    wav = np.asarray(audio_item, dtype=np.float32).squeeze()
    pk = float(np.max(np.abs(wav))) if len(wav) else 0.0
    if pk > 1e-5:
        wav = wav * (0.85 / pk)
    return wav

def generate_batch_safe(model, voice_prompt, texts: list[str], speed: float, cfg) -> list[np.ndarray]:
    if not texts:
        return []
    torch.manual_seed(42)
    if torch.cuda.is_available():
        torch.cuda.manual_seed_all(42)
    try:
        with torch.inference_mode():
            outs = model.generate(
                text=texts,
                language=["English"] * len(texts),
                voice_clone_prompt=[voice_prompt] * len(texts),
                speed=speed,
                generation_config=cfg,
            )
        return [to_norm_np(x) for x in outs]
    except Exception as batch_err:
        print(f"  [Batch fallback to 1x1 due to: {batch_err}]", flush=True)
        if torch.cuda.is_available():
            torch.cuda.empty_cache()
        results = []
        for t in texts:
            torch.manual_seed(42)
            if torch.cuda.is_available():
                torch.cuda.manual_seed_all(42)
            with torch.inference_mode():
                o = model.generate(
                    text=t,
                    language="English",
                    voice_clone_prompt=voice_prompt,
                    speed=speed,
                    generation_config=cfg,
                )
            results.append(to_norm_np(o[0] if isinstance(o, (list, tuple)) else o))
        return results

def wav_to_mp3(ffmpeg_exe: str, wav_path: Path, mp3_path: Path):
    cmd = [
        ffmpeg_exe, "-y",
        "-i", str(wav_path),
        "-ac", "1",
        "-ar", "24000",
        "-b:a", "64k",
        str(mp3_path),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if not mp3_path.exists() or mp3_path.stat().st_size < 1500:
        raise RuntimeError(f"Encoded MP3 too small ({mp3_path.stat().st_size if mp3_path.exists() else 0} bytes)")

def main():
    ffmpeg_exe = find_ffmpeg()
    model_dir = find_model_dir()
    prepare_ref_wav(ffmpeg_exe)

    use_cuda = torch.cuda.is_available()
    device = "cuda:0" if use_cuda else "cpu"
    dtype = torch.float16 if use_cuda else torch.float32
    print(f"Loading local OmniVoice from {model_dir} on {device} ({dtype})...", flush=True)
    if use_cuda:
        print(f"GPU: {torch.cuda.get_device_name(0)}", flush=True)
    t0 = time.time()
    model = OmniVoice.from_pretrained(
        model_dir,
        device_map=device,
        dtype=dtype,
        load_asr=False,
        use_kernels=False,
        local_files_only=True,
    )
    print(f"OmniVoice loaded in {time.time() - t0:.1f}s!", flush=True)

    print("Encoding Barzan's authentic MALE voice clone prompt...", flush=True)
    voice_prompt = model.create_voice_clone_prompt(
        ref_audio=str(REF_WAV),
        ref_text=REF_TEXT,
        preprocess_prompt=True,
    )
    print("Barzan OmniVoice prompt ready!", flush=True)

    texts = json.loads(TEXTS_JSON.read_text(encoding="utf-8"))
    CACHE_DIR.mkdir(parents=True, exist_ok=True)

    if "--fresh" in sys.argv:
        for old in CACHE_DIR.glob("*"):
            try:
                old.unlink()
            except OSError:
                pass
        manifest = {}
    elif MANIFEST_PATH.exists():
        manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    else:
        manifest = {}

    cfg = OmniVoiceGenerationConfig(
        num_step=16,
        guidance_scale=2.2,
        denoise=True,
        preprocess_prompt=True,
        postprocess_output=True,
    )

    total = len(texts)
    done = 0
    failed = 0
    t_start = time.time()

    # Classify pending texts into:
    #  1) short_items (single-chunk, <= 2 words -> batch_size=8, speed=0.92)
    #  2) single_sent_items (single-chunk sentences -> sorted by length, batch_size=6, speed=0.98)
    #  3) multi_chunk_items (long passages/transcripts -> batch their internal chunks up to 6)
    short_items = []
    single_sent_items = []
    multi_chunk_items = []

    for txt in texts:
        clean = txt.strip()
        h = hashlib.sha256(f"{VOICE_KEY}|{clean}".encode("utf-8")).hexdigest()[:24]
        mp3_path = CACHE_DIR / f"{h}.mp3"
        rel_url = f"./media-barzan/cache/{h}.mp3"

        if mp3_path.exists() and mp3_path.stat().st_size >= 1500:
            manifest[clean] = rel_url
            done += 1
            continue

        chunks = split_into_chunks(clean, max_chars=240)
        if len(chunks) == 1 and len(clean.split()) <= 2:
            inp = chunks[0] if chunks[0].endswith((".", "!", "?")) else f"{chunks[0]}."
            short_items.append((clean, inp, mp3_path, rel_url))
        elif len(chunks) == 1:
            single_sent_items.append((clean, chunks[0], mp3_path, rel_url))
        else:
            multi_chunk_items.append((clean, chunks, mp3_path, rel_url))

    # Sort by text length so batches have minimal padding overhead!
    short_items.sort(key=lambda x: len(x[1]))
    single_sent_items.sort(key=lambda x: len(x[1]))

    print(
        f"Pending: {len(short_items)} short words + {len(single_sent_items)} sentences + "
        f"{len(multi_chunk_items)} long texts (already cached: {done}/{total})",
        flush=True,
    )

    sr = 24000
    pause = np.zeros(int(sr * 0.26), dtype=np.float32)

    with tempfile.TemporaryDirectory() as tmpdir:
        tmp_wav = Path(tmpdir) / "tmp.wav"

        def save_batch_results(batch_meta, wavs):
            nonlocal done, failed
            for (clean, _inp, mp3_path, rel_url), wav in zip(batch_meta, wavs):
                try:
                    sf.write(str(tmp_wav), wav, sr)
                    wav_to_mp3(ffmpeg_exe, tmp_wav, mp3_path)
                    manifest[clean] = rel_url
                    done += 1
                except Exception as exc:
                    failed += 1
                    print(f"  ERR save ({clean[:35]}): {exc}", flush=True)
            MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
            print(f"Progress: {done + failed}/{total} | OK: {done} | Fail: {failed} | Elapsed: {time.time() - t_start:.0f}s", flush=True)

        # Phase 1: Single-sentence items (Smartboards, Speaking, Grammar, Campus, Examples) in batches of 6
        BS_SENT = 6
        for i in range(0, len(single_sent_items), BS_SENT):
            batch = single_sent_items[i : i + BS_SENT]
            wavs = generate_batch_safe(model, voice_prompt, [b[1] for b in batch], speed=0.98, cfg=cfg)
            save_batch_results(batch, wavs)
            if torch.cuda.is_available():
                torch.cuda.empty_cache()

        # Phase 2: Multi-chunk long texts (Lesson Explanations, Reading Articles, Audio Lab Transcripts)
        for clean, chunks, mp3_path, rel_url in multi_chunk_items:
            try:
                all_wavs = []
                for j in range(0, len(chunks), 4):
                    sub_wavs = generate_batch_safe(model, voice_prompt, chunks[j : j + 4], speed=0.98, cfg=cfg)
                    all_wavs.extend(sub_wavs)
                    if torch.cuda.is_available():
                        torch.cuda.empty_cache()
                pieces = []
                for k, w in enumerate(all_wavs):
                    pieces.append(w)
                    if k < len(all_wavs) - 1:
                        pieces.append(pause)
                full_wav = np.concatenate(pieces)
                sf.write(str(tmp_wav), full_wav, sr)
                wav_to_mp3(ffmpeg_exe, tmp_wav, mp3_path)
                manifest[clean] = rel_url
                done += 1
            except Exception as exc:
                failed += 1
                print(f"  ERR long ({clean[:40]}): {exc}", flush=True)
            MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
            print(f"Progress: {done + failed}/{total} | OK: {done} | Fail: {failed} | Elapsed: {time.time() - t_start:.0f}s", flush=True)

        # Phase 3: All 167 short vocab words + minimal pairs in fast batches of 8!
        BS_WORD = 8
        for i in range(0, len(short_items), BS_WORD):
            batch = short_items[i : i + BS_WORD]
            wavs = generate_batch_safe(model, voice_prompt, [b[1] for b in batch], speed=0.92, cfg=cfg)
            save_batch_results(batch, wavs)
            if torch.cuda.is_available():
                torch.cuda.empty_cache()

    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    try:
        REF_WAV.unlink()
    except OSError:
        pass
    print(f"COMPLETE! Generated {done}/{total} REAL OmniVoice Barzan MP3s (Fail={failed}) in {time.time() - t_start:.1f}s!", flush=True)

if __name__ == "__main__":
    main()
