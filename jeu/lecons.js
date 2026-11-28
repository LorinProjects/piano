/*
 * Cours : des leçons à faire défiler écran par écran (Suivant / Précédent),
 * avec une portée illustrée, le clavier et le son des notes.
 *
 * Chaque écran (« diapo ») a un titre, un texte, un visuel et éventuellement
 * des notes à écouter. Les leçons sur les clés sont générées à partir des
 * données musicales (js/musique.js) : pas de note écrite à la main.
 */
'use strict';

const LABEL_BOTTOM = 72;   // bas de l'image quand des noms sont écrits sous les notes

function range(from, to) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/* ---------- Dessins ---------- */

/*
 * Portée de leçon : staffSVG + numéros des lignes ou des interlignes,
 * bande colorée sur une ligne, noms écrits sous les notes.
 * notes : [{ step, x, cls, label }]
 */
function lessonStaffSVG({
  clef = null, notes = [], width = 120, top = -18, bottom = 60,
  lineNumbers = false, spaces = false, lineBand = null,
}) {
  const under = [];
  const over = [];
  const numbered = lineNumbers || spaces;
  const lineStart = numbered ? 14 : 0;
  const num = (k, step) => `<text class="num" x="6" y="${stepY(step)}" dy="0.35em" text-anchor="middle">${k}</text>`;

  if (lineNumbers) range(1, 5).forEach((k) => over.push(num(k, 2 * (k - 1))));
  if (spaces) {
    range(1, 4).forEach((k) => {
      const y = stepY(2 * k - 1) - SPACE / 2;
      under.push(`<rect class="band" x="${lineStart}" y="${y}" width="${width - lineStart}" height="${SPACE}"/>`);
      over.push(num(k, 2 * k - 1));
    });
  }
  if (lineBand) {
    under.push(`<rect class="band-strong" x="0" y="${stepY(2 * (lineBand - 1)) - 2.5}" width="${width}" height="5"/>`);
  }
  for (const note of notes) {
    if (!note.label) continue;
    over.push(`<text class="label ${note.cls || ''}" x="${note.x + NOTEHEAD_WIDTH / 2}" y="${bottom - 4}" `
      + `text-anchor="middle">${note.label}</text>`);
  }
  return staffSVG(clef, notes, { width, top, bottom, lineStart, under: under.join(''), over: over.join('') });
}

function slideVisualHTML(visual = {}) {
  let html = '';
  if (visual.staff) html += lessonStaffSVG(visual.staff);
  if (visual.grand) {
    html += `<div class="grand">${lessonStaffSVG(visual.grand.sol)}${lessonStaffSVG(visual.grand.fa)}</div>`;
  }
  if (visual.keyboard) {
    html += `<div class="lesson-kbd">${keyboardSVG(visual.keyboard)}</div>`;
    if (visual.keyboard.markMiddleC) html += MIDDLE_C_LEGEND;
  }
  if (visual.clefs) {
    html += `<div class="big-clefs">${visual.clefs.map((key) => clefIconSVG(key)).join('')}</div>`;
  }
  return html;
}

/* ---------- Contenu des leçons ---------- */

function stavesLesson() {
  const ascending = range(0, 8);
  const trebleMidi = (step) => midiOf(CLEFS.sol.bottomDia + step);
  return {
    id: 'portee',
    title: 'La portée',
    desc: 'Lignes, interlignes, clés et do central',
    slides: [
      {
        title: 'La portée',
        text: 'La musique s\'écrit sur une <b>portée</b> : <b>5 lignes</b> horizontales. '
          + 'On les compte <b>de bas en haut</b> : la 1re ligne est celle du bas.',
        visual: { staff: { lineNumbers: true, width: 110, top: -8, bottom: 48 } },
      },
      {
        title: 'Les interlignes',
        text: 'Entre les lignes, il y a <b>4 espaces</b> : les <b>interlignes</b>. '
          + 'Eux aussi se comptent de bas en haut.',
        visual: { staff: { spaces: true, width: 110, top: -8, bottom: 48 } },
      },
      {
        title: 'Où se placent les notes ?',
        text: 'Une note est soit <b>sur une ligne</b> (la ligne la traverse en son milieu), '
          + 'soit <b>dans un interligne</b> (elle est entre deux lignes).',
        visual: {
          staff: {
            width: 110,
            top: -8,
            bottom: 64,
            notes: [
              { step: 2, x: 28, cls: 'hl', label: 'ligne' },
              { step: 5, x: 74, cls: 'blue', label: 'interligne' },
            ],
          },
        },
      },
      {
        title: 'Plus haut = plus aigu',
        text: 'Plus une note est <b>haute</b> sur la portée, plus elle sonne <b>aigu</b>. '
          + 'Pour monter, on alterne : ligne, interligne, ligne, interligne… Écoute !',
        visual: { staff: { width: 132, top: -12, bottom: 58, notes: ascending.map((step, i) => ({ step, x: 6 + 14 * i })) } },
        sound: ascending.map(trebleMidi),
      },
      {
        title: 'Les lignes supplémentaires',
        text: 'Quand une note est trop haute ou trop basse pour la portée, on ajoute de petites lignes : '
          + 'les <b>lignes supplémentaires</b>.',
        visual: {
          staff: {
            width: 112,
            top: -20,
            bottom: 60,
            notes: [
              { step: -2, x: 16, cls: 'hl' },
              { step: -1, x: 40 },
              { step: 9, x: 66 },
              { step: 10, x: 92, cls: 'hl' },
            ],
          },
        },
      },
      {
        title: 'Les clés',
        text: 'Au début de la portée, la <b>clé</b> donne le nom des notes. Le piano en utilise deux : '
          + 'la <b>clé de sol</b> pour la main droite (les aigus), en haut, '
          + 'et la <b>clé de fa</b> pour la main gauche (les graves), en bas.',
        visual: {
          grand: {
            sol: { clef: 'sol', width: 110, top: -16, bottom: 58 },
            fa: { clef: 'fa', width: 110, top: -16, bottom: 58 },
          },
        },
      },
      {
        title: 'Le do central',
        text: 'Entre les deux portées se trouve le <b>do central</b>, au milieu du clavier. '
          + 'En clé de sol, il est <b>sous</b> la portée ; en clé de fa, <b>au-dessus</b>. '
          + 'C\'est la même touche !',
        visual: {
          grand: {
            sol: { clef: 'sol', width: 110, top: -16, bottom: 58, notes: [{ step: -2, x: 60, cls: 'hl' }] },
            fa: { clef: 'fa', width: 110, top: -18, bottom: 56, notes: [{ step: 10, x: 60, cls: 'hl' }] },
          },
          keyboard: { from: 3 * 7, to: 5 * 7, highlight: MIDDLE_C_MIDI, markMiddleC: true },
        },
        sound: [MIDDLE_C_MIDI],
      },
      {
        title: 'Bravo !',
        text: 'Tu sais lire une portée : lignes, interlignes, clés et do central. '
          + 'Prochaine étape : les notes de la <b>clé de sol</b>.',
        visual: { clefs: ['sol', 'fa'] },
      },
    ],
  };
}

/*
 * Leçon sur une clé : le repère, puis toutes les notes une par une
 * (la nouvelle en couleur, les précédentes en gris), les lignes, les interlignes,
 * un récapitulatif et un entraînement.
 */
function clefLesson({ id, title, desc, clefKey, anchorStep, intro, tips, recap }) {
  const clef = CLEFS[clefKey];
  const steps = range(clef.readingRange.from, clef.readingRange.to);
  const nameOf = (step) => NOTE_NAMES[letterOf(clef.bottomDia + step)];
  const midiAt = (step) => midiOf(clef.bottomDia + step);
  const keyboard = (step) => ({ ...clef.keyboard, highlight: midiAt(step), markMiddleC: true });
  const width = 36 + 15 * (steps.length - 1) + 18;
  const row = (visible, current) => visible.map((step) => ({
    step,
    x: 36 + 15 * steps.indexOf(step),
    cls: current === undefined ? '' : step === current ? 'hl' : 'dim',
    label: nameOf(step),
  }));
  const group = (list) => list.map((step, i) => ({ step, x: 40 + 24 * i, cls: 'hl', label: nameOf(step) }));
  const names = (list) => list.map(nameOf).join(', ');
  const lineSteps = [0, 2, 4, 6, 8];
  const spaceSteps = [1, 3, 5, 7];

  const slides = [
    {
      title: capitalize(clef.label),
      text: intro,
      visual: {
        staff: { clef: clefKey, width: 110, bottom: LABEL_BOTTOM, lineBand: anchorStep / 2 + 1,
          notes: [{ step: anchorStep, x: 62, cls: 'hl', label: nameOf(anchorStep) }] },
        keyboard: keyboard(anchorStep),
      },
      sound: [midiAt(anchorStep)],
    },
    ...steps.map((step, i) => ({
      title: nameOf(step),
      text: `<b>${capitalize(positionLabel(step))}</b><br>`
        + (tips[step] || (i > 0 ? `Juste au-dessus du ${nameOf(steps[i - 1])}.` : '')),
      visual: { staff: { clef: clefKey, width, bottom: LABEL_BOTTOM, notes: row(steps.slice(0, i + 1), step) }, keyboard: keyboard(step) },
      sound: [midiAt(step)],
    })),
    {
      title: 'Les notes sur les lignes',
      text: `Sur les 5 lignes, de bas en haut : <b>${names(lineSteps)}</b>. D'une ligne à l'autre, on saute une note.`,
      visual: { staff: { clef: clefKey, width: 150, bottom: LABEL_BOTTOM, notes: group(lineSteps) } },
      sound: lineSteps.map(midiAt),
    },
    {
      title: 'Les notes dans les interlignes',
      text: `Dans les 4 interlignes, de bas en haut : <b>${names(spaceSteps)}</b>.`,
      visual: { staff: { clef: clefKey, width: 150, bottom: LABEL_BOTTOM, notes: group(spaceSteps) } },
      sound: spaceSteps.map(midiAt),
    },
    {
      title: 'Récapitulatif',
      text: recap,
      visual: { staff: { clef: clefKey, width, bottom: LABEL_BOTTOM, notes: row(steps) } },
      sound: steps.map(midiAt),
      practice: true,
    },
  ];

  return {
    id,
    title,
    desc,
    slides,
    practice: { types: { A: true }, clefs: { [clefKey]: true } },
  };
}

const LESSONS = [
  stavesLesson(),
  clefLesson({
    id: 'cle-sol',
    title: 'La clé de sol',
    desc: 'Les notes de la main droite',
    clefKey: 'sol',
    anchorStep: 2,
    intro: 'La clé de sol s\'enroule autour de la <b>2e ligne</b>. La note posée sur cette ligne '
      + 's\'appelle <b>Sol</b> : c\'est ton point de repère pour trouver toutes les autres.',
    tips: {
      '-2': 'C\'est le <b>do central</b>, au milieu du clavier. On part de lui et on monte.',
      2: 'Le <b>repère</b> de la clé de sol.',
      5: 'Le Do une octave au-dessus du do central.',
    },
    recap: 'Toutes les notes de la clé de sol, du do central au Sol au-dessus de la portée. '
      + 'Maintenant, entraîne-toi !',
  }),
  clefLesson({
    id: 'cle-fa',
    title: 'La clé de fa',
    desc: 'Les notes de la main gauche',
    clefKey: 'fa',
    anchorStep: 6,
    intro: 'Les deux points de la clé de fa entourent la <b>4e ligne</b>. La note posée sur cette ligne '
      + 's\'appelle <b>Fa</b> : c\'est ton point de repère pour trouver toutes les autres.',
    tips: {
      0: 'La note de la 1re ligne. On part d\'elle et on monte.',
      3: 'Le Do une octave sous le do central.',
      6: 'Le <b>repère</b> de la clé de fa, entre ses deux points.',
      10: 'C\'est le <b>do central</b>, au milieu du clavier.',
    },
    recap: 'Toutes les notes de la clé de fa, du Sol de la 1re ligne au do central. '
      + 'Maintenant, entraîne-toi !',
  }),
];

/* ---------- Affichage ---------- */

let lesson = null;   // { def, index }

function renderLessonList() {
  const done = progress.lessons || {};
  $('#lesson-list').innerHTML = LESSONS.map((def, i) => '<button type="button" class="lesson-row" '
    + `data-lesson="${def.id}">`
    + `<span class="lesson-badge">${i + 1}</span>`
    + `<span class="ex-text"><span class="ex-title">${def.title}</span><span class="ex-desc">${def.desc}</span></span>`
    + `<span class="lesson-state ${done[def.id] ? 'done' : ''}" aria-label="${done[def.id] ? 'terminé' : 'à faire'}">`
    + `${done[def.id] ? '✓' : '›'}</span>`
    + '</button>').join('');
}

function playSlideSound(force) {
  stopAllSounds();   // appuyer plusieurs fois ne doit pas empiler les sons
  const notes = lesson.def.slides[lesson.index].sound || [];
  const gap = notes.length > 6 ? 0.32 : 0.45;
  notes.forEach((midi, i) => playNote(midi, i * gap, force));
}

function openLesson(id) {
  lesson = { def: LESSONS.find((l) => l.id === id), index: 0 };
  audio(true);   // débloque le son (geste de l'utilisateur)
  showScreen('lesson');
  renderSlide();
}

function renderSlide() {
  stopAllSounds();
  const { def, index } = lesson;
  const slide = def.slides[index];
  const last = index === def.slides.length - 1;

  $('#lesson-progress').style.width = `${((index + 1) / def.slides.length) * 100}%`;
  $('#lesson-count').textContent = `${index + 1} / ${def.slides.length}`;
  $('#lesson-title').textContent = slide.title;
  $('#lesson-visual').innerHTML = slideVisualHTML(slide.visual);
  $('#lesson-text').innerHTML = slide.text;
  $('#lesson-play').hidden = !slide.sound;
  $('#lesson-practice').hidden = !(slide.practice && def.practice);

  const prev = $('#btn-lesson-prev');
  const next = $('#btn-lesson-next');
  prev.disabled = index === 0;
  next.textContent = last ? 'Terminer' : 'Suivant';
  next.classList.toggle('btn-secondary', last && Boolean(slide.practice));
  next.classList.toggle('btn-primary', !(last && slide.practice));

  if (last) markLessonDone();
  if (slide.sound) playSlideSound(false);
}

function markLessonDone() {
  progress.lessons = progress.lessons || {};
  if (!progress.lessons[lesson.def.id]) {
    progress.lessons[lesson.def.id] = true;
    recordPracticeDay(progress, dayKey());
    save(PROGRESS_KEY, progress);
  }
}

function goToSlide(delta) {
  if (!lesson) return;
  const index = lesson.index + delta;
  if (index < 0) return;
  if (index >= lesson.def.slides.length) {
    closeLesson();
    return;
  }
  lesson.index = index;
  renderSlide();
  window.scrollTo(0, 0);
}

function closeLesson() {
  stopAllSounds();
  lesson = null;
  renderHome();
  showScreen('home');
}

// Entraînement proposé à la fin d'une leçon : exercice et clé de la leçon, sans altérations.
function startLessonPractice() {
  const { practice } = lesson.def;
  const types = Object.fromEntries(EXERCISE_ORDER.map((t) => [t, Boolean(practice.types[t])]));
  const clefs = Object.fromEntries(Object.keys(CLEFS).map((k) => [k, Boolean(practice.clefs[k])]));
  lesson = null;
  startSession({ ...settings, types, clefs, notes: [...ALL_NOTES], accidentals: false, length: 10 });
}

function initLessons() {
  $('#lesson-list').addEventListener('click', (event) => {
    const row = event.target.closest('[data-lesson]');
    if (row) openLesson(row.dataset.lesson);
  });
  $('#btn-lesson-next').addEventListener('click', () => goToSlide(1));
  $('#btn-lesson-prev').addEventListener('click', () => goToSlide(-1));
  $('#btn-lesson-quit').addEventListener('click', closeLesson);
  $('#lesson-play').addEventListener('click', () => playSlideSound(true));
  $('#lesson-practice').addEventListener('click', startLessonPractice);

  // Glisser le doigt vers la gauche / la droite pour changer d'écran.
  let startX = null;
  const body = $('#screen-lesson .lesson-body');
  body.addEventListener('pointerdown', (e) => { startX = e.clientX; });
  body.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 60) goToSlide(dx < 0 ? 1 : -1);
  });
}
