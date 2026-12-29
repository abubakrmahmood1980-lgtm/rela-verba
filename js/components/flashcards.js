// RELA / Verba — Interactive 3D Flip Flashcards with Spaced Repetition & Pronunciation

import { icon } from './logo.js';
import { VOCABULARY } from '../data/vocabulary.js';
import { barzanSpeech } from '../speech.js';

export function renderFlashcards(root, state, actions) {
  const lang = state.lang;
  let deckFilter = state.flashcardDeck || 'all';
  let currentIndex = 0;
  let isFlipped = false;

  function getDeck() {
    if (deckFilter === 'all') return VOCABULARY;
    if (deckFilter === 'review') return VOCABULARY.filter(v => (state.flashcardStatus[v.id] || 'new') !== 'mastered');
    if (deckFilter === 'bookmarked') return VOCABULARY.filter(v => state.bookmarkedVocab.includes(v.id));
    return VOCABULARY.filter(v => v.lesson === deckFilter);
  }

  function draw() {
    const deck = getDeck();
    if (!deck.length) {
      root.innerHTML = `
        <div class="card" style="text-align:center;padding:40px;">
          <h3>${lang === 'ku' ? 'هیچ کارتێک لەم بەشەدا نەماوە!' : lang === 'ar' ? 'لا توجد بطاقات في هذا القسم!' : 'No cards left in this filter!'}</h3>
          <button class="btn btn-primary" id="resetDeckFilterBtn">Show All 147 Cards</button>
        </div>
      `;
      root.querySelector('#resetDeckFilterBtn').addEventListener('click', () => { deckFilter = 'all'; draw(); });
      return;
    }

    if (currentIndex >= deck.length) currentIndex = 0;
    const card = deck[currentIndex];
    const status = state.flashcardStatus[card.id] || 'new';
    const masteredCount = Object.values(state.flashcardStatus).filter(s => s === 'mastered').length;

    root.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:18px;max-width:860px;margin:0 auto;">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <div>
              <h2 style="margin:0;font-size:1.25rem;font-weight:800;">
                ${icon('cards', 20)} ${lang === 'ku' ? 'کارتی فێربوون (Flashcards) — پێداچوونەوەی خێرا و بەرنامەدار' : lang === 'ar' ? 'بطاقات التعلم السريع (Flashcards)' : 'Spaced Repetition Flashcards'}
              </h2>
              <span style="font-size:0.84rem;color:var(--text-muted);">
                Mastered: <strong>${masteredCount} / ${VOCABULARY.length}</strong> • Card ${currentIndex + 1} of ${deck.length}
              </span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${[
                { id: 'all', label: 'All' },
                { id: '1.1', label: '1.1' },
                { id: '1.6', label: '1.6' },
                { id: '1.11', label: '1.11' },
                { id: '1.16', label: '1.16' },
                { id: 'review', label: 'Needs Review' },
                { id: 'bookmarked', label: '★ Saved' },
              ].map(f => `
                <button class="btn btn-sm ${deckFilter === f.id ? 'btn-primary' : 'btn-outline'}" data-deck="${f.id}">${f.label}</button>
              `).join('')}
            </div>
          </div>
          <div style="height:8px;background:var(--bg-subtle);border-radius:999px;overflow:hidden;">
            <div style="width:${Math.round((masteredCount / VOCABULARY.length) * 100)}%;height:100%;background:linear-gradient(90deg,var(--uk-navy),var(--uk-red));"></div>
          </div>
        </div>

        <!-- 3D Flip Card -->
        <div class="flashcard-scene ${isFlipped ? 'flipped' : ''}" id="fcScene">
          <div class="flashcard-inner">
            <!-- Front -->
            <div class="flashcard-face flashcard-front ltr-text">
              <div style="display:flex;gap:8px;margin-bottom:16px;">
                <span class="pill" style="background:rgba(255,255,255,0.18);color:#fff;">Lesson ${card.lesson}</span>
                <span class="pill" style="background:rgba(212,175,55,0.28);color:#fde68a;">${card.pos}</span>
                <span class="pill" style="background:${status === 'mastered' ? 'rgba(15,157,88,0.4)' : 'rgba(200,16,46,0.4)'};color:#fff;">${status.toUpperCase()}</span>
              </div>
              <div style="font-size:2.2rem;font-weight:800;margin-bottom:8px;">${card.word}</div>
              <div style="font-size:1rem;color:#bfdbfe;margin-bottom:20px;">${card.ipa}</div>
              <button class="btn btn-crimson btn-sm" id="fcSpeakFront">${icon('volume', 16)} Pronounce Word</button>
              <div style="position:absolute;bottom:16px;font-size:0.78rem;opacity:0.7;">
                ${lang === 'ku' ? 'کلیک لە کارتەکە بکە بۆ بینینی مانا و نموونە' : lang === 'ar' ? 'انقر على البطاقة لإظهار المعنى والمثال' : 'Tap card to flip for 3-language meanings & example'}
              </div>
            </div>

            <!-- Back -->
            <div class="flashcard-face flashcard-back">
              <div class="ltr-text" style="font-weight:800;font-size:1.25rem;color:var(--uk-navy);margin-bottom:6px;">${card.word}</div>
              <div class="ltr-text" style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:12px;">${card.en}</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;margin-bottom:14px;">
                <div class="rtl-text" style="padding:10px;border-radius:10px;background:var(--info-soft);">
                  <span style="font-size:0.7rem;color:var(--text-muted);display:block;">کوردی سۆرانی</span>
                  <strong style="font-size:0.95rem;color:var(--uk-navy);">${card.ku}</strong>
                </div>
                <div class="rtl-text" style="padding:10px;border-radius:10px;background:var(--uk-gold-soft);">
                  <span style="font-size:0.7rem;color:var(--text-muted);display:block;">العربية</span>
                  <strong style="font-size:0.95rem;color:#9a6b00;">${card.ar}</strong>
                </div>
              </div>
              <div class="ltr-text" style="padding:10px 14px;border-radius:10px;background:var(--bg);font-size:0.86rem;width:100%;margin-bottom:8px;">
                <em>“${card.example}”</em>
              </div>
              <button class="btn btn-outline btn-sm" id="fcSpeakExample">${icon('volume', 14)} Hear Example</button>
            </div>
          </div>
        </div>

        <!-- Spaced Repetition Controls -->
        <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;gap:8px;">
            <button class="btn btn-outline btn-sm" id="fcPrev">${icon('arrowLeft', 15)} Prev</button>
            <button class="btn btn-outline btn-sm" id="fcNext">Next ${icon('arrowRight', 15)}</button>
            <button class="btn btn-ghost btn-sm" id="fcShuffle">Shuffle</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm" style="background:var(--danger-soft);color:var(--danger);" id="fcMarkHard">
              ${lang === 'ku' ? 'دووبارەی دەکەمەوە' : lang === 'ar' ? 'أحتاج مراجعة' : 'Needs Practice'}
            </button>
            <button class="btn btn-sm btn-success" id="fcMarkMastered">
              ${icon('check', 15)} ${lang === 'ku' ? 'فێری بووم!' : lang === 'ar' ? 'أتقنتها!' : 'Mastered!'}
            </button>
          </div>
        </div>
      </div>
    `;

    root.querySelector('#fcScene').addEventListener('click', e => {
      if (e.target.closest('button')) return;
      isFlipped = !isFlipped;
      draw();
    });
    root.querySelector('#fcSpeakFront').addEventListener('click', e => {
      e.stopPropagation();
      barzanSpeech.speakWord(card.word);
    });
    root.querySelector('#fcSpeakExample').addEventListener('click', e => {
      e.stopPropagation();
      barzanSpeech.speak(card.example);
    });

    root.querySelector('#fcPrev').addEventListener('click', () => {
      isFlipped = false;
      currentIndex = (currentIndex - 1 + deck.length) % deck.length;
      draw();
    });
    root.querySelector('#fcNext').addEventListener('click', () => {
      isFlipped = false;
      currentIndex = (currentIndex + 1) % deck.length;
      draw();
    });
    root.querySelector('#fcShuffle').addEventListener('click', () => {
      isFlipped = false;
      currentIndex = Math.floor(Math.random() * deck.length);
      draw();
    });
    root.querySelector('#fcMarkHard').addEventListener('click', () => {
      actions.setFlashcardStatus(card.id, 'practice');
      isFlipped = false;
      currentIndex = (currentIndex + 1) % deck.length;
      draw();
    });
    root.querySelector('#fcMarkMastered').addEventListener('click', () => {
      actions.setFlashcardStatus(card.id, 'mastered');
      isFlipped = false;
      currentIndex = (currentIndex + 1) % deck.length;
      draw();
    });

    root.querySelectorAll('[data-deck]').forEach(btn => {
      btn.addEventListener('click', () => {
        deckFilter = btn.dataset.deck;
        currentIndex = 0;
        isFlipped = false;
        actions.setFlashcardDeck(deckFilter);
        draw();
      });
    });
  }

  draw();
}
