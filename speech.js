/* Texte → français parlé. Partagé par l'appli et par le générateur audio (mêmes textes = mêmes clés). */
(function () {
// Transforme un texte (formules, symboles, emojis) en français parlé
function toSpeech(t) {
  return (t || '')
    .replace(/<[^>]+>/g, ' ').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ')
    .replace(/[➜→⇒]/g, ', donc, ').replace(/ ✓/g, ', juste')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{20E3}\u{200D}]/gu, ' ')
    .replace(/(\d)[\s  ](?=\d{3}\b)/g, '$1')
    .replace(/Md\$/g, ' milliards de dollars').replace(/M\$/g, ' millions de dollars').replace(/Md€/g, ' milliards d\'euros').replace(/M€/g, ' millions d\'euros').replace(/k\$/g, ' mille dollars')
    .replace(/€/g, ' euros').replace(/\$/g, ' dollars').replace(/%/g, ' pour cent')
    .replace(/≈/g, ' environ ').replace(/×/g, ' fois ').replace(/[−–]/g, ' moins ')
    .replace(/≥/g, ' supérieur ou égal à ').replace(/≤/g, ' inférieur ou égal à ').replace(/ > /g, ' supérieur à ').replace(/ < /g, ' inférieur à ')
    .replace(/≠/g, ' différent de ').replace(/=/g, ' égale ').replace(/\+/g, ' plus ').replace(/\s*\/\s*(an|mois|jour|baril|action|livre|kg)\b/g, ' par $1').replace(/\s*\/\s*/g, ' sur ')
    .replace(/e\^\(/g, 'exponentielle de (').replace(/\^/g, ' puissance ').replace(/²/g, ' carré').replace(/√/g, ' racine de ')
    .replace(/β/g, ' bêta ').replace(/σ/g, ' sigma ').replace(/δ/g, ' delta ').replace(/Σ/g, ' somme de ').replace(/τ/g, ' tau ')
    .replace(/[₀-₉]/g, d => ' ' + (d.charCodeAt(0) - 0x2080))
    .replace(/\bVA\(/g, 'valeur actuelle de (').replace(/\bVAN\b/g, 'vanne').replace(/\bP&G\b/g, 'P and G')
      .replace(/\b[A-Z]{2,5}\b/g, w => /^(MEDAF|NASDAQ|BEL|OPA|CAC|DAX|OK)$/.test(w) ? w.toLowerCase() : w.split('').join(' '))
    .replace(/_/g, ' ').replace(/[()·•|*#]/g, ' ').replace(/\s+([,.!?;:])/g, '$1').replace(/\s{2,}/g, ' ').trim();
}

const strip = h => (h || '').replace(/<[^>]+>/g, '');
// Toutes les phrases qu'une carte peut faire dire (exactement les textes passés à speak() dans app.js)
function lines(card) {
  if (card.type === 'video') return card.scenes.map(s => s.say);
  if (card.type === 'flash') return [card.sayFront || strip(card.front), card.sayBack || strip(card.back)];
  if (card.type === 'quiz') { const plain = strip(card.explain); return [card.sayQ || strip(card.q), 'Bien joué ! ' + plain, 'Pas tout à fait. ' + plain]; }
  return [];
}
const MISC = ["Salut ! Voici ma voix pour t'expliquer la finance.", "La VAN, c'est la valeur actuelle nette : 1 250 € aujourd'hui, à 5 %."];
(typeof window !== 'undefined' ? window : this).FinSpeech = { toSpeech, lines, MISC, strip };
})();
