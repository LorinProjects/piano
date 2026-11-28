/*
 * Entraînement libre : sans question ni score.
 * Toucher une touche du clavier affiche la note sur la portée ;
 * toucher la portée allume la touche correspondante. Le son est joué à chaque fois.
 */
'use strict';

// Note affichée : ses écritures sur la portée (une, ou deux pour une touche noire), et sa touche.
let free = { clef: 'sol', spellings: [], midi: null };

// Positions de portée couvertes par le clavier affiché pour la clé (lignes supplémentaires comprises).
function freeRange(clefKey) {
  const clef = CLEFS[clefKey];
  return { from: clef.keyboard.from - clef.bottomDia, to: clef.keyboard.to - clef.bottomDia };
}

// Écritures possibles d'une touche dans la fenêtre du clavier : Sol, ou Fa♯ et Sol♭ pour une touche noire.
function spellingsOfKey(clefKey, midi) {
  const clef = CLEFS[clefKey];
  const spellings = [];
  for (let dia = clef.keyboard.from; dia <= clef.keyboard.to; dia++) {
    const natural = midiOf(dia);
    if (natural === midi) spellings.push({ step: dia - clef.bottomDia, acc: 0 });
    if (natural + 1 === midi) spellings.push({ step: dia - clef.bottomDia, acc: 1 });
    if (natural - 1 === midi) spellings.push({ step: dia - clef.bottomDia, acc: -1 });
  }
  // Une touche blanche a son nom naturel ; on n'affiche pas Mi♯ ou Do♭.
  const naturals = spellings.filter((s) => s.acc === 0);
  return naturals.length ? naturals : spellings;
}

function renderFree() {
  const clefKey = free.clef;
  const clef = CLEFS[clefKey];
  const { from, to } = freeRange(clefKey);
  const width = 110;
  const top = stepY(to) - 18;
  const bottom = stepY(from) + 16;

  const notes = free.spellings.map((s, i) => ({
    step: s.step,
    acc: s.acc,
    cls: 'hl',
    x: free.spellings.length === 1 ? 62 : 48 + 32 * i,
  }));
  const zones = range(from, to).map((step) => `<rect class="zone" data-free-step="${step}" x="30" `
    + `y="${stepY(step) - SPACE / 4}" width="${width - 30}" height="${SPACE / 2}"/>`).join('');
  $('#free-staff').innerHTML = staffSVG(clefKey, notes, { width, top, bottom, over: zones });
  $('#free-keyboard').innerHTML = keyboardSVG({ ...clef.keyboard, highlight: free.midi, markMiddleC: true, whiteHeight: 75 });

  if (free.midi === null) {
    $('#free-info').innerHTML = '<p class="free-hint">Touche une touche du clavier ou un endroit de la portée.</p>';
  } else {
    const dia = (s) => clef.bottomDia + s.step;
    const names = free.spellings.map((s) => noteNameHTML(letterOf(dia(s)), s.acc)).join(' / ');
    const where = free.spellings.map((s) => positionLabel(s.step)).join(' ou ');
    const middleC = free.midi === MIDDLE_C_MIDI ? ' · le <b>do central</b>' : '';
    $('#free-info').innerHTML = `<div class="free-name">${names}</div>`
      + `<p class="free-where">${capitalize(where)}</p>`
      + `<p class="free-hint">${capitalize(KEY_HINTS[free.midi % 12])}${middleC}</p>`;
  }

  const single = free.spellings.length === 1 ? free.spellings[0] : null;
  document.querySelectorAll('[data-free-acc]').forEach((el) => {
    el.classList.toggle('selected', Boolean(single) && single.acc === Number(el.dataset.freeAcc));
    el.disabled = free.midi === null;
  });
  document.querySelectorAll('[name="free-clef"]').forEach((el) => { el.checked = el.value === clefKey; });
}

function setFreeNote(spellings) {
  const clef = CLEFS[free.clef];
  free.spellings = spellings;
  free.midi = midiOf(clef.bottomDia + spellings[0].step, spellings[0].acc);
  playNote(free.midi);
  renderFree();
}

function onFreeTap(event) {
  const key = event.target.closest('[data-midi]');
  if (key) {
    setFreeNote(spellingsOfKey(free.clef, Number(key.dataset.midi)));
    return;
  }
  const zone = event.target.closest('[data-free-step]');
  if (zone) setFreeNote([{ step: Number(zone.dataset.freeStep), acc: 0 }]);
}

// ♭ / naturel / ♯ : altère la note affichée (pour une touche noire, choisit l'une de ses deux écritures).
function onFreeAccidental(acc) {
  if (free.midi === null) return;
  const same = free.spellings.find((s) => s.acc === acc);
  const step = same ? same.step : free.spellings[0].step;
  setFreeNote([{ step, acc }]);
}

function openFree() {
  free = { clef: settings.freeClef === 'fa' ? 'fa' : 'sol', spellings: [], midi: null };
  audio(true);   // débloque le son (geste de l'utilisateur)
  showScreen('free');
  renderFree();
}

function closeFree() {
  stopAllSounds();
  renderHome();
  showScreen('home');
}

function initFree() {
  $('#free-chip-sol').innerHTML = `${clefIconSVG('sol')}Clé de sol`;
  $('#free-chip-fa').innerHTML = `${clefIconSVG('fa')}Clé de fa`;
  $('#btn-free').addEventListener('click', openFree);
  $('#btn-free-quit').addEventListener('click', closeFree);
  $('#free-staff').addEventListener('click', onFreeTap);
  $('#free-keyboard').addEventListener('click', onFreeTap);
  document.querySelectorAll('[data-free-acc]').forEach((el) => {
    const acc = Number(el.dataset.freeAcc);
    if (acc) el.innerHTML = `${accidentalHTML(acc)} ${el.textContent}`;
    el.addEventListener('click', () => onFreeAccidental(acc));
  });
  document.querySelectorAll('[name="free-clef"]').forEach((el) => {
    el.addEventListener('change', () => {
      free = { clef: el.value, spellings: [], midi: null };
      settings.freeClef = el.value;
      save(SETTINGS_KEY, settings);
      renderFree();
    });
  });
}
