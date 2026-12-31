// RELA — Barzan Real Cloned Voice Engine (100% Offline Manifest MP3s + Local Fallback)
// + Student Voice Recorder (MediaRecorder + Web Speech Recognition + Clarity/Completeness Feedback)
import { ambientMusic } from './ambientMusic.js';

class BarzanSpeechEngine {
  constructor() {
    this.rate = 1.0;
    this.isSpeaking = false;
    this.activeAudio = null;
    this.activeAbort = null;
    this.urlCache = new Map();
    this.manifestReady = false;
    this.manifestPromise = null;
    this.voiceMeta = {
      voiceId: 'barzan-omnivoice-v1',
      displayName: 'Barzan Real Cloned Voice (OmniVoice Offline)',
      model: 'k2-fsa/OmniVoice',
      liveSynthesis: false,
    };

    if (typeof window !== 'undefined') {
      this.manifestPromise = this.reloadManifest('./media-barzan/manifest.json?v=1.3.1');
      const isLocalServer = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
      if (isLocalServer) {
        fetch('/api/barzan-voice', { cache: 'no-store' })
          .then(r => r.json())
          .then(meta => { if (meta && meta.voiceId) this.voiceMeta = meta; })
          .catch(() => {});
      }
    }
  }

  reloadManifest(url = `./media-barzan/manifest.json?t=${Date.now()}`) {
    return fetch(url, { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : {}))
      .then(map => {
        Object.entries(map || {}).forEach(([txt, audioUrl]) => {
          const norm = txt.replace(/\s+/g, ' ').trim();
          this.urlCache.set(txt.trim(), audioUrl);
          this.urlCache.set(norm, audioUrl);
        });
        this.manifestReady = true;
        return map;
      })
      .catch(() => {
        this.manifestReady = true;
        return {};
      });
  }

  stop() {
    if (this.activeAbort) {
      try { this.activeAbort.abort(); } catch {}
      this.activeAbort = null;
    }
    if (this.activeAudio) {
      this.activeAudio.pause();
      this.activeAudio.currentTime = 0;
      this.activeAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
  }

  async speak(text, { rate = null, style = null, onStart = null, onEnd = null, onLoading = null, onProgress = null, startRatio = null, endRatio = null } = {}) {
    this.stop();
    ambientMusic.stop();
    const cleanText = String(text || '').trim();
    if (!cleanText) {
      if (onEnd) onEnd();
      return;
    }

    const playbackRate = rate ?? this.rate;
    const cacheKey = cleanText;

    try {
      if (!this.manifestReady && this.manifestPromise) {
        await this.manifestPromise;
      }
      let audioUrl = this.urlCache.get(cacheKey) || this.urlCache.get(cacheKey.replace(/\s+/g, ' ').trim());
      if (!audioUrl) {
        // Retry fresh manifest once in case of stale cache
        await this.reloadManifest();
        audioUrl = this.urlCache.get(cacheKey) || this.urlCache.get(cacheKey.replace(/\s+/g, ' ').trim());
      }
      const isLocalServer = typeof location !== 'undefined' && (location.hostname === '127.0.0.1' || location.hostname === 'localhost');
      if (!audioUrl && isLocalServer) {
        if (onLoading) onLoading(true);
        const controller = new AbortController();
        this.activeAbort = controller;
        const res = await fetch('/api/barzan-tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: cleanText, style }),
          signal: controller.signal,
        });
        if (onLoading) onLoading(false);
        this.activeAbort = null;

        if (!res.ok) throw new Error('Barzan TTS endpoint unavailable');
        const data = await res.json();
        if (!data.ok || !data.url) throw new Error(data.error || 'No audio URL');
        audioUrl = data.url;
        this.urlCache.set(cacheKey, audioUrl);
      }
      if (!audioUrl) throw new Error('Offline uncached phrase');

      const playAudioUrl = (url, allowRetry) => new Promise((resolve, reject) => {
        const audio = new Audio(url);
        audio.playbackRate = playbackRate;
        this.activeAudio = audio;
        this.isSpeaking = true;

        audio.onloadedmetadata = () => {
          if (startRatio !== null && audio.duration && isFinite(audio.duration)) {
            audio.currentTime = Math.max(0, audio.duration * startRatio);
          }
        };
        audio.onplay = () => {
          this.isSpeaking = true;
          if (onStart) onStart();
        };
        audio.ontimeupdate = () => {
          if (this.activeAudio !== audio) return;
          if (audio.duration && isFinite(audio.duration)) {
            if (onProgress) onProgress(audio.currentTime, audio.duration);
            if (endRatio !== null && audio.currentTime >= audio.duration * Math.min(1, endRatio + 0.015)) {
              audio.pause();
              this.isSpeaking = false;
              this.activeAudio = null;
              if (onEnd) onEnd();
              resolve();
            }
          }
        };
        audio.onended = () => {
          if (this.activeAudio !== audio) return;
          if (onProgress && audio.duration && isFinite(audio.duration)) {
            onProgress(audio.duration, audio.duration);
          }
          this.isSpeaking = false;
          this.activeAudio = null;
          if (onEnd) onEnd();
          resolve();
        };
        audio.onerror = async () => {
          if (this.activeAudio !== audio) return;
          this.isSpeaking = false;
          this.activeAudio = null;
          if (allowRetry) {
            await this.reloadManifest();
            const freshUrl = this.urlCache.get(cacheKey) || this.urlCache.get(cacheKey.replace(/\s+/g, ' ').trim());
            if (freshUrl && freshUrl !== url) {
              playAudioUrl(freshUrl, false).then(resolve).catch(reject);
              return;
            }
          }
          reject(new Error('Audio element failed to load ' + url));
        };
        audio.play().catch(reject);
      });

      await playAudioUrl(audioUrl, true);
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      if (onLoading) onLoading(false);
      // Emergency offline fallback only if server cannot reach Gemini TTS
      this._fallbackWebSpeech(cleanText, { rate: playbackRate, onStart, onEnd });
    }
  }

  speakWord(word, opts = {}) {
    return this.speak(word, {
      rate: opts.rate ?? 0.94,
      style: 'clear, crisp pronunciation of an English vocabulary word by a calm Kurdish university lecturer',
      ...opts,
    });
  }

  _fallbackWebSpeech(text, { rate = 0.96, onStart = null, onEnd = null } = {}) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-GB';
    utter.rate = rate;
    utter.pitch = 0.82;
    const voices = window.speechSynthesis.getVoices() || [];
    // Strictly prefer MALE English voices — never pick female voices (Hazel/Zira/Samantha/Susan) if a male voice exists!
    const malePattern = /\b(david|george|daniel|mark|ryan|guy|james|oliver|arthur|alex|male)\b/i;
    const femalePattern = /\b(hazel|zira|susan|samantha|victoria|karen|libby|sonia|aria|jenny|female)\b/i;
    const pick =
      voices.find(v => /^en-GB/i.test(v.lang) && malePattern.test(v.name)) ||
      voices.find(v => /^en/i.test(v.lang) && malePattern.test(v.name)) ||
      voices.find(v => /^en/i.test(v.lang) && !femalePattern.test(v.name)) ||
      voices.find(v => /^en/i.test(v.lang));
    if (pick) utter.voice = pick;
    utter.onstart = () => { this.isSpeaking = true; if (onStart) onStart(); };
    utter.onend = () => { this.isSpeaking = false; if (onEnd) onEnd(); };
    utter.onerror = () => { this.isSpeaking = false; if (onEnd) onEnd(); };
    window.speechSynthesis.speak(utter);
  }
}

export const barzanSpeech = new BarzanSpeechEngine();

// Student Voice Recorder with Live Level & Speech Recognition Clarity/Completeness Feedback
export class StudentVoiceRecorder {
  constructor() {
    this.mediaRecorder = null;
    this.chunks = [];
    this.stream = null;
    this.audioUrl = null;
    this.recognition = null;
    this.transcript = '';
    this.startTime = 0;
    this.durationSec = 0;
    this.isRecording = false;
  }

  async start({ onTranscript = null, onError = null } = {}) {
    this.transcript = '';
    this.chunks = [];
    this.durationSec = 0;
    if (this.audioUrl) {
      URL.revokeObjectURL(this.audioUrl);
      this.audioUrl = null;
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.mediaRecorder = new MediaRecorder(this.stream);
      this.mediaRecorder.ondataavailable = e => {
        if (e.data && e.data.size > 0) this.chunks.push(e.data);
      };
      this.mediaRecorder.start();
      this.startTime = Date.now();
      this.isRecording = true;

      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SR) {
        this.recognition = new SR();
        this.recognition.lang = 'en-GB';
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.onresult = event => {
          let finalTxt = '';
          for (let i = 0; i < event.results.length; i++) {
            finalTxt += event.results[i][0].transcript + ' ';
          }
          this.transcript = finalTxt.trim();
          if (onTranscript) onTranscript(this.transcript);
        };
        this.recognition.onerror = () => {};
        try { this.recognition.start(); } catch {}
      }
      return true;
    } catch (err) {
      if (onError) onError(err);
      return false;
    }
  }

  stop() {
    return new Promise(resolve => {
      if (!this.mediaRecorder || !this.isRecording) {
        resolve({ audioUrl: this.audioUrl, transcript: this.transcript, durationSec: this.durationSec });
        return;
      }
      this.isRecording = false;
      this.durationSec = Math.max(1, Math.round((Date.now() - this.startTime) / 1000));
      if (this.recognition) {
        try { this.recognition.stop(); } catch {}
      }
      this.mediaRecorder.onstop = () => {
        const blob = new Blob(this.chunks, { type: 'audio/webm' });
        this.audioUrl = URL.createObjectURL(blob);
        if (this.stream) {
          this.stream.getTracks().forEach(track => track.stop());
          this.stream = null;
        }
        resolve({
          audioUrl: this.audioUrl,
          transcript: this.transcript,
          durationSec: this.durationSec,
        });
      };
      this.mediaRecorder.stop();
    });
  }
}

export function evaluateSpeakingAttempt({ transcript = '', durationSec = 0, expectedKeywords = [], modelText = '', lang = 'en' }) {
  const clean = (transcript || '').toLowerCase().replace(/[^a-z0-9\s']/g, ' ');
  const words = clean.split(/\s+/).filter(Boolean);
  const modelWords = modelText.toLowerCase().replace(/[^a-z0-9\s']/g, ' ').split(/\s+/).filter(Boolean);

  let matchedKeywords = [];
  let missingKeywords = [];
  expectedKeywords.forEach(kw => {
    const k = kw.toLowerCase();
    if (clean.includes(k)) matchedKeywords.push(kw);
    else missingKeywords.push(kw);
  });

  let clarityScore = 0;
  let completenessScore = 0;

  if (words.length > 0) {
    const kwRatio = expectedKeywords.length ? matchedKeywords.length / expectedKeywords.length : 0.7;
    const lenRatio = Math.min(1, words.length / Math.max(6, modelWords.length * 0.65));
    clarityScore = Math.min(100, Math.round(52 + kwRatio * 48));
    completenessScore = Math.min(100, Math.round(30 + lenRatio * 40 + kwRatio * 30));
  } else if (durationSec >= 2) {
    clarityScore = durationSec >= 4 ? 72 : 58;
    completenessScore = durationSec >= 5 ? 74 : 56;
  }

  const overall = Math.round((clarityScore + completenessScore) / 2);

  let feedback;
  if (words.length === 0 && durationSec >= 2) {
    feedback = {
      en: `Recording saved (${durationSec}s)! Compare your playback side-by-side with Barzan’s model voice above. Tip: Make sure you include key terms: ${expectedKeywords.slice(0, 4).join(', ')}.`,
      ku: `تۆمارکردنەکەت پاشەکەوت کرا (${durationSec} چرکە)! دەنگەکەت بەراورد بکە لەگەڵ نموونەی بارزان لە سەرەوە. ئامۆژگاری: دڵنیابە ئەم وشانە بەکاردەهێنیت: ${expectedKeywords.slice(0, 4).join('، ')}.`,
      ar: `تم حفظ التسجيل (${durationSec} ثانية)! قارن تسجيلك مع نموذج بارزان أعلاه. نصيحة: تأكد من استخدام الكلمات المفتاحية: ${expectedKeywords.slice(0, 4).join('، ')}.`,
    };
  } else if (overall >= 80) {
    feedback = {
      en: `Excellent clarity & completeness! You covered ${matchedKeywords.length}/${expectedKeywords.length} key concepts clearly in ${durationSec}s.`,
      ku: `ڕوونی و تەواوی وەڵامەکەت نایابە! توانیت ${matchedKeywords.length} لە ${expectedKeywords.length} چەمکی سەرەکی بە ڕوونی بڵێیت لە ${durationSec} چرکەدا.`,
      ar: `وضوح واكتمال ممتازان! غطيت ${matchedKeywords.length} من أصل ${expectedKeywords.length} من المفاهيم الأساسية بوضوح خلال ${durationSec} ثانية.`,
    };
  } else if (overall >= 60) {
    feedback = {
      en: `Good effort! Your response is understandable. Try adding these missing key ideas: ${missingKeywords.slice(0, 3).join(', ') || 'more supporting detail'}.`,
      ku: `هەوڵێکی باشە! وەڵامەکەت تێدەگەیەنێت. هەوڵ بدە ئەم وشانەش زیاد بکەیت: ${missingKeywords.slice(0, 3).join('، ') || 'وردەکاری زیاتر'}.`,
      ar: `مجهود جيد! إجابتك مفهومة. حاول إضافة هذه الأفكار الناقصة: ${missingKeywords.slice(0, 3).join('، ') || 'تفاصيل إضافية'}.`,
    };
  } else {
    feedback = {
      en: `Keep practicing! Listen to Barzan’s model once more, speak clearly, and include: ${missingKeywords.slice(0, 4).join(', ')}.`,
      ku: `بەردەوام بە لە ڕاهێنان! جارێکی تر گوێ لە نموونەی بارزان بگرە و ئەم وشانە بەکاربهێنە: ${missingKeywords.slice(0, 4).join('، ')}.`,
      ar: `واصل التدريب! استمع إلى نموذج بارزان مرة أخرى واستخدم: ${missingKeywords.slice(0, 4).join('، ')}.`,
    };
  }

  return {
    overall,
    clarityScore,
    completenessScore,
    matchedKeywords,
    missingKeywords,
    feedback: feedback[lang] || feedback.en,
  };
}
