// RELA / Verba — Complete Trilingual Vocabulary Hub & Word Sound Reader (147 Theme 1 Words)

import { icon } from './logo.js';
import { t } from '../i18n.js';
import { VOCABULARY } from '../data/vocabulary.js';
import { barzanSpeech } from '../speech.js';

export function renderVocabularyHub(root, state, actions) {
  const lang = state.lang;
  let filterLesson = state.vocabFilter || 'all';
  let searchQuery = '';

  function renderList() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = VOCABULARY.filter(v => {
      if (filterLesson === 'bookmarked' && !state.bookmarkedVocab.includes(v.id)) return false;
      if (filterLesson !== 'all' && filterLesson !== 'bookmarked' && v.lesson !== filterLesson) return false;
      if (!q) return true;
      return (
        v.word.toLowerCase().includes(q) ||
        v.en.toLowerCase().includes(q) ||
        v.ku.toLowerCase().includes(q) ||
        v.ar.toLowerCase().includes(q)
      );
    });

    const grid = root.querySelector('#vocabGridMount');
    const countEl = root.querySelector('#vocabCountBadge');
    if (countEl) countEl.textContent = `${filtered.length} / ${VOCABULARY.length}`;

    if (!filtered.length) {
      grid.innerHTML = `<div class="card" style="text-align:center;color:var(--text-muted);">No matching words found.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(v => {
      const saved = state.bookmarkedVocab.includes(v.id);
      return `
        <div class="card card-hover" style="padding:18px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <div class="ltr-text">
              <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
                <strong style="font-size:1.12rem;color:var(--uk-navy);">${v.word}</strong>
                <span class="pill pill-navy">${v.pos}</span>
                <span class="pill pill-red">L ${v.lesson}</span>
              </div>
              <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">${v.ipa}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="icon-btn" data-say-word="${v.word}" title="Hear Word">${icon('volume', 16)}</button>
              <button class="icon-btn" data-bookmark="${v.id}" style="color:${saved ? 'var(--uk-gold)' : 'var(--text-muted)'};" title="Bookmark">${icon('star', 16)}</button>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="rtl-text" style="padding:7px 10px;border-radius:9px;background:var(--info-soft);font-size:0.84rem;">
              <span style="font-size:0.7rem;color:var(--text-muted);display:block;">کوردی سۆرانی</span>
              <strong>${v.ku}</strong>
            </div>
            <div class="rtl-text" style="padding:7px 10px;border-radius:9px;background:var(--uk-gold-soft);font-size:0.84rem;">
              <span style="font-size:0.7rem;color:var(--text-muted);display:block;">العربية</span>
              <strong>${v.ar}</strong>
            </div>
          </div>

          <div class="ltr-text" style="font-size:0.86rem;color:var(--text-secondary);"><strong>Meaning:</strong> ${v.en}</div>
          <div class="ltr-text" style="padding:9px 11px;border-radius:10px;background:var(--bg);font-size:0.84rem;display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span><em>“${v.example}”</em></span>
            <button class="btn btn-sm btn-ghost" style="flex-shrink:0;" data-say-word="${v.example.replace(/"/g, '&quot;')}">${icon('volume', 13)}</button>
          </div>
          <div class="ltr-text" style="font-size:0.78rem;color:var(--text-muted);">💡 ${v.usage}</div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-say-word]').forEach(btn => {
      btn.addEventListener('click', () => barzanSpeech.speakWord(btn.dataset.sayWord));
    });
    grid.querySelectorAll('[data-bookmark]').forEach(btn => {
      btn.addEventListener('click', () => {
        actions.toggleBookmarkVocab(btn.dataset.bookmark);
        renderList();
      });
    });
  }

  root.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:18px;">
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
          <div>
            <h2 style="margin:0;font-size:1.3rem;font-weight:800;">
              ${icon('vocab', 20)} ${lang === 'ku' ? 'فێرکردنی وشەکان بە دەنگ و نموونە (هەموو ١٤٧ وشەی یەکەی ١)' : lang === 'ar' ? 'تعلم المفردات بالصوت والأمثلة (١٤٧ كلمة)' : 'Vocabulary & Sound Reader (All 147 Theme 1 Words)'}
            </h2>
            <p style="margin:4px 0 0;color:var(--text-secondary);font-size:0.88rem;">
              ${lang === 'ku' ? 'کلیک لەسەر ئایکۆنی دەنگ بکە بۆ بیستنی هەر وشەیەک و ڕستەی نموونەکەی!' : lang === 'ar' ? 'انقر على أيقونة الصوت لسماع نطق كل كلمة ومثالها في جملة!' : 'Tap any speaker icon to hear clear pronunciation of both the word and its practical university example.'}
            </p>
          </div>
          <span class="pill pill-navy" id="vocabCountBadge">${VOCABULARY.length} / ${VOCABULARY.length}</span>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <input id="vocabSearchInput" class="exercise-input" style="flex:1;min-width:220px;" placeholder="${t('searchWords', lang)}" />
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${[
              { id: 'all', label: 'All (147)' },
              { id: '1.1', label: '1.1 Listening' },
              { id: '1.6', label: '1.6 Speaking' },
              { id: '1.11', label: '1.11 Reading' },
              { id: '1.16', label: '1.16 Writing' },
              { id: 'bookmarked', label: '★ Saved' },
            ].map(f => `
              <button class="btn btn-sm ${filterLesson === f.id ? 'btn-primary' : 'btn-outline'}" data-v-filter="${f.id}">${f.label}</button>
            `).join('')}
          </div>
        </div>
      </div>

      <div id="vocabGridMount" class="grid-2"></div>
    </div>
  `;

  root.querySelector('#vocabSearchInput').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderList();
  });

  root.querySelectorAll('[data-v-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      filterLesson = btn.dataset.vFilter;
      actions.setVocabFilter(filterLesson);
      root.querySelectorAll('[data-v-filter]').forEach(b => {
        b.classList.remove('btn-primary');
        b.classList.add('btn-outline');
      });
      btn.classList.remove('btn-outline');
      btn.classList.add('btn-primary');
      renderList();
    });
  });

  renderList();
}
