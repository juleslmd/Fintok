/* Structure du cours + petits outils pour écrire les cartes.
   Les cartes de chaque semaine sont dans content/semaineX.js */
window.COURSE = {
  title: "Finance · LINGE1315 · UCLouvain",
  chapters: [
    { id: "s1a", name: "S1 · L'entreprise & les marchés", emoji: "🏛️" },
    { id: "s1b", name: "S1 · Décision financière & prix unique", emoji: "⚖️" },
    { id: "s2a", name: "S2 · Valeur temporelle de l'argent", emoji: "⏳" },
    { id: "s2b", name: "S2 · Évaluer les obligations", emoji: "📜" },
    { id: "s3a", name: "S3 · Règles de décision", emoji: "✅" },
    { id: "s3b", name: "S3 · Budgétisation des investissements", emoji: "🏗️" },
    { id: "s4a", name: "S4 · Évaluer les actions", emoji: "📈" },
    { id: "s4b", name: "S4 · Marchés des capitaux & risque", emoji: "🎢" },
    { id: "s5a", name: "S5 · CAPM (MEDAF)", emoji: "🎯" },
    { id: "s5b", name: "S5 · Structure financière", emoji: "🧱" },
    { id: "s6", name: "S6 · Produits dérivés", emoji: "🧩" },
  ],
  cards: [],
};

// ---- constructeurs de cartes ----
const add = (...c) => window.COURSE.cards.push(...c);
const vid = (id, ch, title, scenes, tags) => ({ type: "video", id, ch, title, tags, scenes: scenes.map(([say, show]) => ({ say, show })) });
const flash = (id, ch, front, back, sayBack) => ({ type: "flash", id, ch, front, back, sayBack });
const quiz = (id, ch, q, options, answer, explain, sayQ) => ({ type: "quiz", id, ch, q, options, answer, explain, sayQ });

// ---- petits blocs visuels animés ----
const E = e => `<div class="em">${e}</div>`;                 // gros emoji
const B = t => `<div class="big">${t}</div>`;                // gros titre
const M = t => `<div class="mid">${t}</div>`;                // titre moyen
const T = t => `<div class="txt">${t}</div>`;                // texte
const TAG = t => `<span class="tag">${t}</span>`;            // étiquette
const BOX = t => `<div class="box">${t}</div>`;              // encadré
const F = (...k) => `<div class="formula">${k.map(x => `<span class="t">${x}</span>`).join("")}</div>`; // formule qui se construit
const L = (...k) => `<ul class="list">${k.map(x => `<li>${x}</li>`).join("")}</ul>`;                    // liste qui défile
const VS = (a, b) => `<div class="vs"><div>${a}</div><div>${b}</div></div>`;                           // comparaison
const BARS = (...k) => {                                                                                // graphique en barres [label, valeur, légende]
  const max = Math.max(...k.map(x => x[1]));
  return `<div class="bars">${k.map(([lab, v, leg]) => `<div class="b"><span>${leg ?? v}</span><i style="--h:${Math.round(v / max * 90)}%"></i><em>${lab}</em></div>`).join("")}</div>`;
};
const hl = t => `<span class="hl">${t}</span>`;
const g = t => `<span class="green">${t}</span>`;
const p = t => `<span class="pink">${t}</span>`;
const y = t => `<span class="yellow">${t}</span>`;
const c = t => `<span class="cyan">${t}</span>`;
