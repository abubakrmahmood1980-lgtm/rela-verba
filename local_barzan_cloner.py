"""
RELA — 100% FREE Local GPU Zero-Shot Barzan Voice Cloner (F5-TTS on NVIDIA Quadro P4000)
Directly clones Barzan's authentic voice from Barzan Sound/Barzan 3.mp4 into compact offline MP3s!
"""
import hashlib
import json
import os
import subprocess
import sys
import tempfile
import time
from pathlib import Path

import imageio_ffmpeg
import soundfile as sf
import torch
from f5_tts.api import F5TTS

APP_DIR = Path(__file__).resolve().parent
ROOT_DIR = APP_DIR.parent
REF_MP4 = ROOT_DIR / "Barzan Sound" / "Barzan 3.mp4"
REF_WAV = APP_DIR / "media-barzan" / "_barzan_ref_clean.wav"
TEXTS_JSON = APP_DIR / "media-barzan" / "texts_to_clone.json"
CACHE_DIR = APP_DIR / "media-barzan" / "cache"
MANIFEST_PATH = APP_DIR / "media-barzan" / "manifest.json"
VOICE_KEY = "barzan-local-f5tts-v1"

# Exact 0.25s -> 5.80s of Barzan 3.mp4 (5.55s total ending cleanly inside a 0.6s silent pause — ZERO bleed & 2x faster!)
REF_TEXT = "Dear students, today we are talking about something which is really interesting."

def prepare_ref_wav(ffmpeg_exe: str):
    REF_WAV.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        ffmpeg_exe, "-y",
        "-ss", "0.25",
        "-i", str(REF_MP4),
        "-t", "5.55",
        "-ac", "1",
        "-ar", "24000",
        "-sample_fmt", "s16",
        str(REF_WAV),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"Prepared clean 24kHz mono reference WAV: {REF_WAV} ({REF_WAV.stat().st_size} bytes)")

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

def polish_pronunciation(text: str) -> str:
    s = text.replace("RELA", "Reela").replace("C++", "C plus plus").replace(".ac", "dot A C").replace(".edu", "dot E D U").replace(".org", "dot org").replace(".gov", "dot gov")
    if len(s.split()) <= 2 and not s.endswith((".", "!", "?")):
        s = f"{s}."
    return s

def main():
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    os.environ["PATH"] = str(Path(ffmpeg_exe).parent) + os.pathsep + os.environ.get("PATH", "")
    prepare_ref_wav(ffmpeg_exe)

    device = "cuda" if torch.cuda.is_available() else "cpu"
    print(f"Loading F5-TTS (F5TTS_v1_Base) on device: {device} ...", flush=True)
    f5 = F5TTS(model="F5TTS_v1_Base", device=device)

    test_only = "--test" in sys.argv
    if test_only:
        out_wav = APP_DIR / "media-barzan" / "test_f5_barzan.wav"
        t0 = time.time()
        f5.infer(
            ref_file=str(REF_WAV),
            ref_text=REF_TEXT,
            gen_text=polish_pronunciation("Dear students of Salahaddin University, welcome to RELA. Today we begin Theme One, Education, together."),
            file_wave=str(out_wav),
            nfe_step=24,
            speed=0.95,
            remove_silence=True,
        )
        print(f"TEST OK in {time.time() - t0:.1f}s -> {out_wav} ({out_wav.stat().st_size} bytes)", flush=True)
        return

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

    total = len(texts)
    print(f"Cloning Barzan's real voice locally on {device} for ALL {total} RELA clips...")
    t_start = time.time()
    done = 0
    failed = 0

    with tempfile.TemporaryDirectory() as tmpdir:
        tmp_wav = Path(tmpdir) / "tmp.wav"
        for idx, txt in enumerate(texts, 1):
            clean = txt.strip()
            h = hashlib.sha256(f"{VOICE_KEY}|{clean}".encode("utf-8")).hexdigest()[:24]
            mp3_path = CACHE_DIR / f"{h}.mp3"
            rel_url = f"./media-barzan/cache/{h}.mp3"

            if mp3_path.exists() and mp3_path.stat().st_size > 800:
                manifest[clean] = rel_url
                done += 1
                continue

            # Polish acronyms & short vocabulary words so F5-TTS pronounces crisply (manifest keeps exact original text!)
            gen_input = polish_pronunciation(clean)
            try:
                f5.infer(
                    ref_file=str(REF_WAV),
                    ref_text=REF_TEXT,
                    gen_text=gen_input,
                    file_wave=str(tmp_wav),
                    nfe_step=24,
                    speed=0.95 if len(clean.split()) > 2 else 0.90,
                    remove_silence=True,
                )
                wav_to_mp3(ffmpeg_exe, tmp_wav, mp3_path)
                manifest[clean] = rel_url
                done += 1
            except Exception as exc:
                failed += 1
                print(f"[{idx}/{total}] ERR: {exc}", flush=True)

            if idx % 5 == 0 or idx == total:
                MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
                elapsed = time.time() - t_start
                print(f"Progress: {idx}/{total} | OK: {done} | Fail: {failed} | Elapsed: {elapsed:.0f}s", flush=True)

    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    # Remove temp clean ref wav from web folder so students never see raw ref
    try:
        REF_WAV.unlink()
    except OSError:
        pass
    print(f"COMPLETE! Generated {done}/{total} REAL offline Barzan voice MP3s in {time.time() - t_start:.1f}s!")

if __name__ == "__main__":
    main()
