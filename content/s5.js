/* SEMAINE 5 — Choix de portefeuille & MEDAF / Structure du capital sur un marché parfait */

/* ---------- 5a · CAPM (MEDAF) ---------- */
add(
  vid("s5a-v1", "s5a", "Le rendement d'un portefeuille 🧺", [
    ["En 2026, Nvidia pèse plus de 8 pour cent du S&P 500. Si tu as un fonds indiciel, une bonne partie de ton rendement dépend d'une seule action !",
      E("🧺") + B(`Nvidia = ${y("8 %")} du S&P 500`)],
    ["La pondération d'un actif, c'est sa part dans la valeur totale du portefeuille. Toutes les pondérations font 100 pour cent.",
      TAG("Pondération") + F("xᵢ", "=", "valeur de i", "/", "valeur totale")],
    ["Le rendement espéré du portefeuille est simplement la moyenne pondérée des rendements espérés.",
      F("E[R_P]", "=", y("Σ xᵢ × E[Rᵢ]"))],
    ["Exemple : 10 000 euros dans ASML, qui doit rapporter 26 pour cent, et 30 000 dans AB InBev, à 6 pour cent. Pondérations : 25 et 75 pour cent. Rendement : 11 pour cent.",
      L("ASML : 25 % × 26 % = 6,5 %", "AB InBev : 75 % × 6 % = 4,5 %") + F("E[R_P]", "=", g("11 %"))],
    ["Mais attention : pour le risque, ce n'est PAS une moyenne pondérée. Tout dépend de la corrélation.",
      E("⚠️") + M(`Rendement = moyenne ✅<br>Volatilité ≠ moyenne ${p("❌")}`)],
  ], ["portefeuille"]),

  vid("s5a-v2", "s5a", "Covariance & corrélation 🔗", [
    ["La covariance mesure si deux actions bougent ensemble. Positive : dans le même sens. Négative : en sens opposés.",
      E("🔗") + TAG("Covariance") + F("Cov", "=", "E[(Rᵢ − E[Rᵢ])(Rⱼ − E[Rⱼ])]")],
    ["La corrélation, c'est la covariance divisée par le produit des écarts-types. Elle est toujours entre moins un et plus un.",
      TAG("Corrélation") + F("Corr", "=", "Cov / (SDᵢ × SDⱼ)") + T("Toujours entre −1 et +1")],
    ["La variance d'un portefeuille de deux actions : x1 carré fois var 1, plus x2 carré fois var 2, plus deux x1 x2 fois la covariance.",
      F("Var(R_P)", "=", "x₁²Var₁ + x₂²Var₂", "+", y("2x₁x₂Cov"))],
    ["Exemple Lufthansa et Iberdrola : 55 et 45 pour cent, volatilités 38 et 20 pour cent, corrélation moins 0,2. La moyenne naïve donne 29,9 pour cent… mais la vraie volatilité n'est que de 21 pour cent !",
      VS(`Naïf<br><b>29,9 %</b>`, `Réel<br><b>21,0 %</b>`) + T(`8,9 points de risque en moins ${g("gratuitement")} 🎁`)],
    ["Avec une corrélation de moins un, on peut même supprimer tout le risque. Et un portefeuille sans risque doit rapporter le taux sans risque.",
      TAG("Corr = −1") + M(`Couverture parfaite ➜ risque ${g("= 0")}`)],
  ], ["corrélation"]),

  quiz("s5a-q1", "s5a", "Deux actions à 36 % de volatilité, 50/50. Pour quelle corrélation la volatilité du portefeuille vaut-elle 36 % ?",
    ["0", "+1", "−1", "+0,5"], 1,
    "Seulement si Corr = <b>+1</b> : aucun bénéfice de diversification. Avec Corr = −1, le risque tombe à 0 % !"),

  vid("s5a-v3", "s5a", "Combien d'actions pour être diversifié ? 🔢", [
    ["Dans un portefeuille à pondérations égales de n actions, la variance égale un sur n fois la variance moyenne, plus un moins un sur n fois la covariance moyenne.",
      F("Var(R_P)", "=", "(1/n) Var moy.", "+", y("(1 − 1/n) Cov moy."))],
    ["Quand n augmente, le premier terme disparaît : c'est le risque spécifique. Le deuxième reste : c'est le risque commun, ou de marché.",
      L(`(1/n) × Var ➜ ${g("disparaît")}`, `(1 − 1/n) × Cov ➜ ${p("reste")}`)],
    ["Exemple : des actions à 40 pour cent de volatilité et 25 pour cent de corrélation. La covariance moyenne vaut 0,04. Le portefeuille converge vers 20 pour cent.",
      BARS(["1", 40, "40 %"], ["10", 23.7, "23,7 %"], ["30", 21, "21 %"], ["∞", 20, "20 %"]) + T("Volatilité selon le nombre d'actions")],
    ["Avec environ 30 actions, on a déjà presque tout le bénéfice. Passer de 1 à 2 actions aide bien plus que de 100 à 101.",
      B(`~${y("30")} actions suffisent 👌`)],
    ["Et la contribution de chaque action au risque, c'est sa pondération, fois sa volatilité, fois sa corrélation avec le portefeuille.",
      TAG("Contribution au risque") + F("SD(R_P)", "=", "Σ xᵢ × SD(Rᵢ) × Corr(Rᵢ, R_P)")],
  ], ["diversification"]),

  vid("s5a-v4", "s5a", "La frontière efficiente 🗺️", [
    ["Un portefeuille est inefficient si un autre offre plus de rendement ET moins de risque. La frontière efficiente rassemble les meilleurs portefeuilles.",
      E("🗺️") + TAG("Frontière efficiente") + T("Rendement max pour chaque niveau de volatilité")],
    ["Exemple : ASML rapporte 26 pour cent avec 50 de volatilité. AB InBev, 6 pour cent avec 25. Corrélation nulle.",
      VS(`ASML<br><b>26 % · 50 %</b>`, `AB InBev<br><b>6 % · 25 %</b>`)],
    ["100 pour cent AB InBev est inefficient ! En ajoutant 20 pour cent d'ASML, le rendement monte à 10 pour cent et la volatilité baisse à 22,4.",
      VS(`100 % AB InBev<br><b>6 % · 25 %</b>`, `20 % ASML<br><b>10 % · 22,4 %</b>`) + T(`Plus de rendement ET moins de risque ${g("✅")}`)],
    ["Ajouter un actif sans risque change tout. On peut combiner un portefeuille risqué avec des bons du Trésor : on obtient une droite.",
      F("E[R]", "=", "r_f", "+", "x × (E[R_P] − r_f)") + F("SD", "=", "x × SD(R_P)")],
    ["La pente de cette droite, c'est le ratio de Sharpe : le rendement excédentaire divisé par la volatilité. On veut la droite la plus pentue.",
      TAG("Ratio de Sharpe") + F("Sharpe", "=", "(E[R_P] − r_f)", "/", "SD(R_P)")],
  ], ["frontière", "Sharpe"]),

  flash("s5a-f1", "s5a", "Qu'est-ce que le portefeuille tangent ?",
    "Le portefeuille risqué dont la droite issue de l'actif sans risque <b>touche</b> la frontière efficiente.<br><br>➜ <b>Ratio de Sharpe le plus élevé</b>. Tout le monde devrait le détenir, en le mélangeant plus ou moins avec l'actif sans risque.",
    "C'est le portefeuille risqué avec le ratio de Sharpe le plus élevé. Tout le monde devrait le détenir, mélangé avec plus ou moins d'actif sans risque."),

  quiz("s5a-q2", "s5a", "Tu empruntes 10 000 € à 4 % pour investir 20 000 € dans P (10 % ; volatilité 22,4 %). Rendement espéré ?",
    ["10 %", "14 %", "16 %", "20 %"], 2,
    "x = 200 % ➜ E[R] = 4 % + 2 × (10 % − 4 %) = <b>16 %</b>, volatilité 44,7 %. Le ratio de Sharpe reste le même (0,27)."),

  vid("s5a-v5", "s5a", "D'où vient le MEDAF ? 🎯", [
    ["Trois hypothèses : des marchés concurrentiels, des investisseurs qui ne détiennent que des portefeuilles efficients, et les mêmes anticipations pour tous.",
      E("🎯") + L("1️⃣ Marchés concurrentiels", "2️⃣ Portefeuilles efficients uniquement", "3️⃣ Anticipations homogènes")],
    ["Conséquence : tout le monde détient le même portefeuille tangent. Et la somme de tous les portefeuilles, c'est le portefeuille de marché. Donc le portefeuille de marché est le portefeuille tangent !",
      B(`Tangent = ${c("Marché")}`)],
    ["La droite de marché des capitaux, la CML, relie l'actif sans risque au marché. Elle utilise la volatilité totale.",
      TAG("CML") + T("Rendement selon la volatilité · pour les portefeuilles efficients")],
    ["La droite de marché des titres, la SML, c'est le MEDAF : rendement exigé en fonction du bêta. Chaque titre doit se trouver dessus.",
      TAG("SML · MEDAF") + F("E[Rᵢ]", "=", "r_f", "+", y("βᵢ (E[R_M] − r_f)"))],
    ["Un titre sous la SML est surévalué : les investisseurs le vendent, son prix baisse, et son rendement remonte jusqu'à la droite.",
      M(`Sous la SML ➜ ${p("surévalué")} ➜ prix ↓`) + T("La distance à la SML s'appelle l'alpha")],
  ], ["MEDAF"]),

  flash("s5a-f2", "s5a", "CML vs SML ?",
    "<b>CML</b> : rendement vs <b>volatilité</b>, pour les portefeuilles efficients.<br><br><b>SML</b> : rendement vs <b>bêta</b>, pour <b>tous</b> les titres (= MEDAF).",
    "La CML relie le rendement à la volatilité pour les portefeuilles efficients. La SML relie le rendement au bêta pour tous les titres : c'est le MEDAF."),

  quiz("s5a-q3", "s5a", "Solvay : vol. 20 %, β 1,29. argenx : vol. 30 %, β 0,55. r_f = 3 %, E[R_M] = 8 %. Coût des capitaux propres de Solvay ?",
    ["5,75 %", "9,45 %", "8,00 %", "11,45 %"], 1,
    "3 % + 1,29 × 5 % = <b>9,45 %</b> (argenx : 5,75 %). Solvay est moins volatile mais a plus de risque de <b>marché</b> ➜ coût plus élevé."),

  vid("s5a-v6", "s5a", "Coût de la dette & d'un projet 🏗️", [
    ["Le rendement à l'échéance d'une obligation est un rendement promis. Avec un risque de défaut, le rendement espéré est plus bas.",
      E("💳") + F("r_d", "=", "y", "−", y("p × L")) + T("p = probabilité de défaut · L = taux de perte")],
    ["Exemple : rendement de 8 pour cent, 5 pour cent de risque de défaut, 60 pour cent de perte. Rendement espéré : 8 moins 3, soit 5 pour cent.",
      F("8 %", "−", "5 % × 60 %", "=", g("5 %"))],
    ["Pour un projet non coté, on prend des entreprises comparables. Mais si elles ont de la dette, il faut désendetter leur bêta.",
      TAG("Désendetter") + F("β_U", "=", "E/(E+D) β_E", "+", "D/(E+D) β_D")],
    ["Exemple Procter and Gamble : bêta des capitaux propres 0,55, 144 milliards de capitaux propres et 37 de dette sans risque. Bêta désendetté : 0,438. Coût : 5,19 pour cent.",
      F("β_U", "=", "(144/181) × 0,55", "=", "0,438") + F("r_U", "=", "3 % + 0,438 × 5 %", "=", g("5,19 %"))],
    ["Et le CMPC tient compte des impôts : seul le coût de la dette est multiplié par un moins t.",
      TAG("CMPC") + F("r_wacc", "=", "E/V r_E", "+", "D/V r_D (1 − τ)") + T("Le risque vient du comparable, le financement du projet")],
  ], ["coût du capital"]),

  quiz("s5a-q4", "s5a", "Obligations AA : YTM 2,4 %, défaut 0,5 %/an, perte 48 %. Rendement espéré ?",
    ["2,40 %", "≈ 2,16 %", "≈ 1,92 %", "≈ 2,64 %"], 1,
    "r_d = 2,4 % − 0,5 % × 48 % = <b>2,16 %</b>. Le YTM de 2,4 % est un maximum, atteint seulement sans défaut."),

  quiz("s5a-q5", "s5a", "Action E : vol. 14 %, marché vol. 10 %, corrélation 0,5. r_f = 4 %, E[R_M] = 12 %. Rendement exigé ?",
    ["9,6 %", "11,2 %", "12 %", "7,5 %"], 0,
    "β = 0,5 × 14/10 = 0,7. r = 4 % + 0,7 × 8 % = <b>9,6 %</b>."),
);

/* ---------- 5b · Structure financière ---------- */
add(
  vid("s5b-v1", "s5b", "Dette ou actions ? 🍕", [
    ["Une startup de Bruxelles veut lever 50 millions. La dette coûte 6 pour cent, les actions 15. Emprunter, c'est forcément mieux ? Pas si vite.",
      E("🤔") + VS(`🏦 Dette<br><b>6 %</b>`, `📈 Actions<br><b>15 %</b>`)],
    ["Exemple : un projet de 1000 euros rapporte 1400 ou 900. Sans dette, les actionnaires gagnent 40 ou perdent 10 pour cent : 15 pour cent espérés.",
      TAG("Sans dette") + T("Rendement : +40 % / −10 % ➜ espéré 15 %")],
    ["Avec 500 euros de dette à 5 pour cent, les actionnaires gagnent 75 ou perdent 25 pour cent. Rendement espéré : 25 pour cent. Le risque a doublé !",
      TAG("Avec 500 € de dette") + T("Rendement : +75 % / −25 % ➜ espéré 25 %") + M(`Risque ×2 ➜ prime ×2`)],
    ["Moyenne : la moitié à 5 pour cent, la moitié à 25 : toujours 15 pour cent. La dette semble moins chère, mais elle rend les actions plus chères.",
      F("½ × 5 %", "+", "½ × 25 %", "=", y("15 %")) + T("= le coût sans dette")],
    ["C'est la pizza de Miller : couper une pizza en quatre ou en huit ne change pas sa taille. Découper les flux en dette et actions ne change pas leur valeur.",
      E("🍕") + B(`Couper ${p("≠")} grossir`)],
  ], ["MM"]),

  vid("s5b-v2", "s5b", "Modigliani-Miller I & II 🧠", [
    ["Sur un marché parfait, sans impôts, sans coûts de transaction et sans effet d'information, la valeur de l'entreprise ne dépend pas de sa structure du capital. C'est la proposition 1 de Modigliani et Miller.",
      TAG("MM I · 1958") + F("V_L", "=", y("V_U"))],
    ["Pourquoi ? Le levier maison : si tu n'aimes pas l'endettement de l'entreprise, tu peux le recréer ou l'annuler toi-même en empruntant ou en prêtant.",
      TAG("Levier maison") + L("Plus de risque ➜ emprunter et acheter les actions", "Moins de risque ➜ acheter dette + actions")],
    ["Proposition 2 : le coût des capitaux propres augmente avec le ratio dette sur fonds propres.",
      TAG("MM II") + F("r_E", "=", "r_U", "+", y("(D/E)(r_U − r_D)"))],
    ["Vérification : 15 plus un fois 15 moins 5, ça fait 25 pour cent. Exactement ce qu'on avait trouvé.",
      F("15 %", "+", "(500/500)(15 % − 5 %)", "=", g("25 %"))],
    ["Résultat : le CMPC ne bouge pas. Il reste égal au coût du capital non endetté, quel que soit le niveau de dette.",
      B(`CMPC = r_U ${g("toujours")}`) + T("Sur un marché parfait, sans impôts")],
  ], ["MM"]),

  flash("s5b-f1", "s5b", "Formules de MM II pour les rendements et les bêtas ?",
    "<b>r_E = r_U + (D/E)(r_U − r_D)</b><br><b>β_E = β_U + (D/E)(β_U − β_D)</b><br><br>Avec trésorerie ➜ utiliser la <b>dette nette</b>.",
    "r E égale r U plus D sur E fois r U moins r D. Et pareil pour les bêtas : bêta E égale bêta U plus D sur E fois bêta U moins bêta D."),

  quiz("s5b-q1", "s5b", "Alpha (sans dette) : 10 M d'actions à 22 €. Omega, actifs identiques : 20 M d'actions et 60 M€ de dette. Prix de l'action Omega selon MM I ?",
    ["11 €", "8 €", "22 €", "14 €"], 1,
    "V = 10 M × 22 € = 220 M€ pour les deux. Fonds propres d'Omega = 220 − 60 = 160 M€ ➜ 160/20 = <b>8 €</b>."),

  quiz("s5b-q2", "s5b", "GP : actions 200 M€ à 15 %, dette 100 M€ à 6 %. Elle émet 50 M€ de dette (même risque) pour racheter des actions. Nouveau r_E ?",
    ["15 %", "16,5 %", "18 %", "12 %"], 2,
    "r_U = (200×15 % + 100×6 %)/300 = 12 %. Après : D = E = 150 ➜ r_E = 12 % + 1 × (12 % − 6 %) = <b>18 %</b>."),

  vid("s5b-v3", "s5b", "Les 2 mirages du levier 🏜️", [
    ["Mirage numéro un : la dette augmente le bénéfice par action. Exemple : une entreprise emprunte 15 millions à 8 pour cent pour racheter des actions. Le BPA passe de 1 euro à 1,10 euro !",
      E("🏜️") + TAG("Mirage 1 · BPA") + VS(`Avant<br><b>BPA 1,00 €</b>`, `Après<br><b>BPA 1,10 €</b>`)],
    ["Mais le BPA devient aussi plus risqué. Les actionnaires exigent 14,66 pour cent au lieu de 13,33. Prix : 1,10 sur 0,1466, soit toujours 7,50 euros.",
      F("P", "=", "1,10 / 14,66 %", "=", y("7,50 €")) + T("Le cours ne bouge pas 🤷")],
    ["Mirage numéro deux : émettre des actions dilue les actionnaires. Faux ! Une compagnie émet 62,5 millions d'actions à 16 euros pour lever 1 milliard.",
      TAG("Mirage 2 · dilution") + T("8 Md€ + 1 Md€ de cash = 9 Md€ pour 562,5 M d'actions")],
    ["9 milliards divisés par 562,5 millions d'actions : 16 euros par action. Rien n'a changé. Le cash levé compense exactement les nouvelles actions.",
      F("9 Md€ / 562,5 M", "=", g("16 €"))],
    ["La leçon : le financement ne fait que reconditionner le risque. La valeur vient des actifs et de leur VAN, pas de la façon de les financer.",
      B(`La valeur vient des ${hl("actifs")}`)],
  ], ["sophismes"]),

  vid("s5b-v4", "s5b", "Dans la vraie vie : impôts & faillite ⚖️", [
    ["Première imperfection : les impôts. Les intérêts sont déductibles. Une entreprise qui paie 50 000 euros d'intérêts avec 35 pour cent d'impôt économise 17 500 euros par an.",
      E("🛡️") + TAG("Bouclier fiscal") + F("τ × intérêts", "=", "35 % × 50 000", "=", g("17 500 €/an"))],
    ["Avec une dette permanente, la valeur du bouclier fiscal, c'est le taux d'impôt fois la dette. Ici : 175 000 euros.",
      F("V_L", "=", "V_U", "+", y("τ × D")) + T("35 % × 500 000 = 175 000 €")],
    ["Mais attention : ça ne marche que si l'entreprise a un bénéfice imposable. Au-delà, plus de dette n'économise plus rien.",
      E("⚠️") + M("Pas de bénéfice ➜ pas d'économie d'impôt")],
    ["Deuxième imperfection : les coûts de difficultés financières. Trop de dette, c'est des taux plus élevés, des ventes d'actifs forcées, voire la faillite.",
      TAG("Coûts de détresse") + L("📈 Coût d'emprunt accru", "🔧 Restructuration forcée", "💥 Défaut ou faillite")],
    ["La théorie du compromis : on s'endette jusqu'au point où un euro de dette en plus ajoute autant de bouclier fiscal que de coût de détresse.",
      TAG("Théorie du compromis") + F("V_L", "=", "V_U", "+", g("VA(bouclier)"), "−", p("VA(détresse)"))],
  ], ["impôts", "compromis"]),

  flash("s5b-f2", "s5b", "Quelles sont les 3 conditions d'un marché de capitaux parfait ?",
    "1️⃣ <b>Prix concurrentiels</b> = VA des flux<br>2️⃣ <b>Aucune friction</b> : ni impôts, ni coûts de transaction, mêmes taux d'emprunt<br>3️⃣ <b>Aucun effet d'information</b> du financement",
    "Un : des prix concurrentiels. Deux : aucune friction, ni impôts ni coûts de transaction. Trois : le financement ne révèle aucune information."),

  quiz("s5b-q3", "s5b", "Yerba (sans dette) : β = 0,90, r_E = 16,5 %. Elle émet de la dette sans risque à 6 % et rachète 55 % de ses actions. Nouveau β_E ?",
    ["0,90", "1,40", "2,00", "1,64"], 2,
    "E/V = 45 %, D/V = 55 %, β_D = 0 ➜ β_E = 0,90 / 0,45 = <b>2,00</b>. Et r_E = 6 % + (16,5 % − 6 %)/0,45 ≈ 29,3 %."),

  quiz("s5b-q4", "s5b", "Qualcomm : capitalisation 88 Md€, dette 15 Md€, trésorerie 24 Md€, β_E = 1,33. Bêta des actifs (β_D = 0) ?",
    ["1,13", "1,33", "≈ 1,48", "≈ 1,15"], 2,
    "Dette nette = 15 − 24 = −9 ➜ VE = 79 Md€. β_U = (88/79) × 1,33 ≈ <b>1,48</b>. Avec une trésorerie nette, les actifs sont plus risqués que les actions !"),
);
