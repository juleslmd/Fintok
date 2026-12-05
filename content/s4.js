/* SEMAINE 4 — Évaluer les actions / Marchés des capitaux & tarification du risque */

/* ---------- 4a · Évaluer les actions ---------- */
add(
  vid("s4a-v1", "s4a", "Combien vaut VRAIMENT une action ? 📈", [
    ["Une action, c'est une part de propriété. Elle te donne droit aux dividendes, à un droit de vote, et à une plus-value si tu la revends plus cher.",
      E("📈") + L("🏠 Propriété d'une fraction de l'entreprise", "💶 Dividendes", "🗳️ Droit de vote", "📈 Plus-value à la revente")],
    ["Pour un investisseur à un an, le prix aujourd'hui, c'est le dividende plus le prix de revente, actualisés au coût des capitaux propres.",
      F("P₀", "=", "(Div₁ + P₁)", "/", y("(1 + r_E)"))],
    ["Exemple Colruyt : dividende de 1,60 euro, prix de 70 euros dans un an, rendement exigé de 8,5 pour cent. Tu paies au maximum 65,99 euros.",
      TAG("Colruyt") + F("(1,60 + 70) / 1,085", "=", g("65,99 €"))],
    ["Le rendement total se décompose : rendement du dividende, 2,42 pour cent, plus le taux de plus-value, 6,08 pour cent. Total : 8,5 pour cent.",
      F("r_E", "=", "Div₁/P₀", "+", "(P₁ − P₀)/P₀") + T("2,42 % + 6,08 % = 8,50 % ✅")],
    ["Et si on garde l'action plus longtemps ? Le prix de revente intègre déjà tous les dividendes futurs. Donc le prix, c'est la valeur actuelle de tous les dividendes futurs : le modèle d'actualisation des dividendes.",
      TAG("Modèle d'actualisation des dividendes") + F("P₀", "=", y("Σ Divₙ / (1 + r_E)ⁿ"))],
  ], ["DDM"]),

  vid("s4a-v2", "s4a", "Le modèle de Gordon appliqué aux actions 🌱", [
    ["Si les dividendes croissent à un taux constant g pour toujours, le modèle devient tout simple : le dividende de l'an prochain divisé par r moins g.",
      E("🌱") + F("P₀", "=", "Div₁", "/", y("(r_E − g)")) + T("Condition : g < r_E")],
    ["Exemple Elia : dividende de 3 euros l'an prochain, coût des capitaux propres de 6 pour cent, croissance de 2 pour cent. L'action vaut 75 euros.",
      TAG("Elia Group ⚡") + F("3 / (0,06 − 0,02)", "=", g("75 €"))],
    ["Bonus : avec une croissance constante, le taux de plus-value est toujours égal à g. Ici, 4 pour cent de dividende plus 2 pour cent de plus-value.",
      F("r_E", "=", "Div₁/P₀", "+", y("g")) + T("6 % = 4 % + 2 %")],
    ["D'où vient la croissance ? Du réinvestissement des bénéfices. g égale le taux de rétention fois le rendement du nouvel investissement.",
      TAG("D'où vient g ?") + F("g", "=", "taux de rétention", "×", "rendement des nouveaux projets")],
    ["Exemple : on garde 60 pour cent des bénéfices et on les réinvestit à 10 pour cent. g égale 6 pour cent.",
      F("60 %", "×", "10 %", "=", g("6 %"))],
  ], ["gordon", "croissance"]),

  vid("s4a-v3", "s4a", "Croissance rentable ou piège ? 🪤", [
    ["A.S. Adventure gagne 6 euros par action et distribue tout. Sans croissance, l'action vaut 6 sur 0,10, soit 60 euros.",
      E("🏕️") + F("6 / 0,10", "=", "60 €") + T("Tout distribué · pas de croissance · r_E = 10 %")],
    ["Elle décide de garder la moitié de ses bénéfices pour ouvrir de nouveaux magasins. Scénario 1 : ces magasins rapportent 12 pour cent.",
      TAG("Rendement 12 %") + F("g = 50 % × 12 %", "=", "6 %") + F("P₀ = 3 / (0,10 − 0,06)", "=", g("75 €"))],
    ["Scénario 2 : ils rapportent seulement 8 pour cent. g vaut 4 pour cent, et l'action tombe à 50 euros !",
      TAG("Rendement 8 %") + F("g = 50 % × 8 %", "=", "4 %") + F("P₀ = 3 / (0,10 − 0,04)", "=", p("50 €"))],
    ["Même croissance positive, mais résultat opposé : plus 15 euros de valeur créée, ou moins 10 euros de valeur détruite.",
      BARS(["Sans croiss.", 60, "60 €"], ["12 %", 75, "75 €"], ["8 %", 50, "50 €"])],
    ["La règle : réduire les dividendes pour investir ne crée de la valeur que si le nouvel investissement rapporte plus que le coût du capital.",
      B(`Rendement ${g(">")} r_E sinon ${p("💀")}`)],
  ], ["croissance"]),

  quiz("s4a-q1", "s4a", "DFB : BPA 4,19 $, dividende 2,43 $, garde 1,76 $ réinvestis à 15,1 %. r_E = 12,2 %. Prix ?",
    ["≈ 19,92 $", "≈ 41,49 $", "≈ 34,34 $", "≈ 55,10 $"], 1,
    "Rétention = 1,76/4,19 = 42 % ; g = 42 % × 15,1 % ≈ 6,34 %. P₀ = 2,43 / (0,122 − 0,0634) ≈ <b>41,49 $</b>.",
    "DFB a un bénéfice par action de 4,19 dollars, verse 2,43 dollars de dividende et réinvestit le reste à 15,1 pour cent. Le coût des capitaux propres est de 12,2 pour cent. Quel est le prix ?"),

  vid("s4a-v4", "s4a", "Croissance variable : la valeur terminale 🔭", [
    ["Quand la croissance n'est pas constante, on prévoit les dividendes année par année, jusqu'à ce que la croissance se stabilise.",
      E("🔭") + M("Phase 1 : prévision explicite<br>Phase 2 : croissance constante")],
    ["Ensuite, tout ce qui suit l'année N est regroupé dans une valeur terminale : le dividende de l'année N plus un, divisé par r moins g.",
      TAG("Valeur terminale") + F("P_N", "=", "Div_(N+1)", "/", y("(r_E − g)"))],
    ["Exemple Lutosa : dividendes de 2, 3 et 4 euros, puis croissance de 4 pour cent, avec r égal 12 pour cent. Le dividende de l'année 4 vaut 4,16 euros.",
      TAG("Lutosa 🍟") + L("Div₁ = 2 € · Div₂ = 3 € · Div₃ = 4 €", "puis g = 4 % · r_E = 12 %") + F("P₃", "=", "4,16 / 0,08", "=", y("52 €"))],
    ["On actualise tout : 2 sur 1,12, plus 3 sur 1,12 au carré, plus 4 plus 52, sur 1,12 au cube. Prix : 43,13 euros.",
      F("2/1,12", "+", "3/1,12²", "+", "56/1,12³", "=", g("43,13 €"))],
    ["Attention, ce modèle est hyper sensible à g. Pour Kenneth Cole, passer de 5 à 8 pour cent de croissance fait doubler le prix, de 12 à 24 dollars !",
      E("⚠️") + VS(`g = 5 %<br><b>12 $</b>`, `g = 8 %<br><b>24 $</b>`)],
  ], ["valeur terminale"]),

  flash("s4a-f1", "s4a", "Formule du coût moyen pondéré du capital (CMPC / WACC) ?",
    "<b>r_CMPC = E/(D+E) × r_E + D/(D+E) × r_D × (1 − t_c)</b><br><br>Sans dette ➜ r_CMPC = r_E.",
    "Le CMPC égale le poids des capitaux propres fois r E, plus le poids de la dette fois r D fois un moins t."),

  vid("s4a-v5", "s4a", "Rachats d'actions & modèle FCF 💼", [
    ["Problème du modèle des dividendes : les entreprises rachètent aussi leurs propres actions. Solution : le modèle de distribution totale.",
      E("🔄") + TAG("Distribution totale") + F("P₀", "=", "VA(dividendes + rachats)", "/", "nb d'actions")],
    ["Exemple AB InBev : 860 millions de bénéfices, 30 pour cent en dividendes, 20 pour cent en rachats, croissance de 7,5 pour cent, coût de 10 pour cent. 430 millions sur 0,025 : 17,2 milliards, soit 79,26 euros par action.",
      TAG("AB InBev 🍺") + F("430 M / (0,10 − 0,075)", "=", "17,2 Md€") + F("/ 217 M actions", "=", g("79,26 €"))],
    ["Encore mieux : le modèle des flux de trésorerie disponible. Il évalue toute l'entreprise, sans dépendre de la politique de distribution.",
      TAG("Modèle FCF") + F("FCF", "=", "EBIT(1−t)", "+ amort.", "− CapEx", "− ΔBFR")],
    ["On actualise les FCF au coût moyen pondéré du capital, le CMPC. On obtient la valeur d'entreprise. Puis on ajoute la trésorerie, on enlève la dette, et on divise par le nombre d'actions.",
      F("P₀", "=", "(V₀ + Trésorerie − Dette)", "/", "nb d'actions")],
    ["Exemple Kenneth Cole : valeur d'entreprise de 424,9 millions, plus 100 de trésorerie, moins 3 de dette, divisé par 21 millions d'actions : 24,85 dollars.",
      TAG("Kenneth Cole") + F("(424,9 + 100 − 3) / 21", "=", g("24,85 $")) + T("⚠️ Valeur terminale ≈ 70 % de la valeur !")],
  ], ["FCF", "rachats"]),

  flash("s4a-f2", "s4a", "Valeur d'entreprise (VE) = ?",
    "<b>VE = Capitaux propres + Dette − Trésorerie</b><br><br>La valeur de l'activité, indépendamment du financement.",
    "La valeur d'entreprise égale capitaux propres plus dette moins trésorerie."),

  quiz("s4a-q2", "s4a", "Coca-Cola : cours 42,42 $, dernier dividende 1,01 $, croissance 6,6 %/an, r_E = 8,3 %. Prix selon le modèle ?",
    ["≈ 42,42 $", "≈ 59,41 $", "≈ 63,33 $", "≈ 12,17 $"], 2,
    "Div₁ = 1,01 × 1,066 = 1,077 $. P₀ = 1,077 / (0,083 − 0,066) ≈ <b>63,33 $</b>. Bien au-dessus du cours ➜ le marché anticipe une croissance plus faible que 6,6 % !",
    "Coca-Cola cote 42,42 dollars, a versé 1,01 dollar de dividende, croissance de 6,6 pour cent, coût des capitaux propres de 8,3 pour cent. Quel prix donne le modèle ?"),

  vid("s4a-v6", "s4a", "Les multiples : la méthode express ⚡", [
    ["Pour évaluer un appartement, tu prends sa surface et tu multiplies par le prix au mètre carré du quartier. Pour les actions, c'est pareil avec les multiples.",
      E("🏢") + F("Multiple", "=", "Valeur", "/", "mesure de taille")],
    ["Le plus connu : le P sur E, le cours divisé par le bénéfice par action. Il est plus élevé pour les entreprises qui croissent plus et distribuent plus.",
      TAG("P/E") + F("P/E anticipé", "=", "taux de distribution", "/", y("(r_E − g)"))],
    ["Pour comparer des entreprises avec des dettes différentes, on préfère la valeur d'entreprise sur l'EBITDA.",
      TAG("VE / EBITDA") + T("Neutralise les différences de dette 👍")],
    ["Les limites : aucune entreprise n'est identique, et si tout le secteur est surévalué, les multiples ne le verront jamais.",
      L("❌ Entreprises jamais identiques", "❌ Relatif : ne voit pas un secteur surévalué", "❌ Ignore brevets, équipe, avantages propres")],
    ["Bonne pratique : combiner plusieurs méthodes, actualisation et multiples. La confiance vient quand elles convergent.",
      B(`Plusieurs méthodes ➜ ${g("consensus")} 🤝`)],
  ], ["multiples"]),

  vid("s4a-v7", "s4a", "Peut-on battre le marché ? 🎰", [
    ["L'hypothèse d'efficience des marchés : la concurrence élimine toutes les opportunités à VAN positive. Les prix intègrent l'information disponible.",
      E("🧠") + TAG("Efficience des marchés") + M("Pas de VAN > 0 gratuite")],
    ["Forme faible : les prix intègrent les prix passés. L'analyse technique ne marche pas durablement.",
      TAG("Faible") + T("📉 Prix passés ➜ graphiques inutiles")],
    ["Forme semi-forte : en plus, toute l'information publique. Lire la presse financière ne suffit pas.",
      TAG("Semi-forte") + T("📰 + info publique ➜ presse inutile")],
    ["Forme forte : même l'information privée. Mais là, les tests ne la confirment pas : c'est pour ça que le délit d'initié est interdit !",
      TAG("Forte") + T(`🔒 + info privée ➜ ${p("peu soutenue")}`)],
    ["La preuve : en Europe, environ 97 pour cent des fonds actifs font moins bien que leur indice sur 10 ans. Les fonds indiciels à bas coût, c'est souvent le bon choix.",
      B(`${p("~97 %")} des fonds actifs<br>battus en 10 ans`)],
  ], ["efficience"]),

  quiz("s4a-q3", "s4a", "Un incendie réduit le FCF de Roybus de 180 M$ cette année et 62 M$ l'an prochain. 37 M d'actions, CMPC 12,5 %. Variation du cours ?",
    ["≈ −6,54 $", "≈ −5,65 $", "≈ −4,86 $", "Aucune"], 1,
    "VA = 180/1,125 + 62/1,125² ≈ 209 M$ ➜ 209/37 ≈ <b>−5,65 $</b> par action. Et non, tu ne peux pas vendre après l'annonce pour profiter : le prix s'ajuste immédiatement.",
    "Un incendie réduit le FCF de Roybus de 180 millions cette année et de 62 millions l'an prochain. 37 millions d'actions, CMPC de 12,5 pour cent. Quelle variation du cours ?"),

  flash("s4a-f3", "s4a", "Les 3 formes d'efficience des marchés ?",
    "<b>Faible</b> : prix passés<br><b>Semi-forte</b> : + toute l'info publique<br><b>Forte</b> : + l'info privée<br><br>Chaque forme inclut la précédente.",
    "Faible : les prix passés. Semi-forte : plus l'information publique. Forte : plus l'information privée."),
);

/* ---------- 4b · Marchés des capitaux & tarification du risque ---------- */
add(
  vid("s4b-v1", "s4b", "100 $ investis en 1925 💯", [
    ["100 dollars investis fin 1925 et réinvestis jusqu'en 2018. Les petites capitalisations ? Environ 5,8 millions de dollars !",
      E("🤯") + B(`100 $ ➜ ${g("5,8 M$")}`)],
    ["Le S&P 500 : 664 000 dollars. Les obligations d'entreprise : 22 000. Les bons du Trésor : à peine 2063 dollars, presque comme l'inflation.",
      BARS(["Small", 5800, "5,8 M"], ["S&P", 665, "665 K"], ["Oblig.", 22, "22 K"], ["T-bills", 2, "2 K"])],
    ["Mais les petites capitalisations ont aussi connu les pires chutes : elles ont perdu plus de la moitié de leur valeur pendant la Grande Dépression.",
      M(`Plus de rendement = ${p("plus de risque")} 🎢`)],
    ["Pour les grands portefeuilles diversifiés, la relation est claire : plus de volatilité, plus de rendement excédentaire.",
      TAG("Grands portefeuilles") + L("Small caps : vol. 39 % · excès 15,3 %", "S&P 500 : vol. 20 % · excès 8,6 %", "Obligations : vol. 6 % · excès 2,9 %")],
    ["Mais pour les actions individuelles, ça ne marche pas ! La volatilité totale n'explique pas leur rendement. Il faut une autre mesure du risque.",
      E("🤔") + M(`Actions seules : ${p("pas de lien")} volatilité ↔ rendement`)],
  ], ["histoire"]),

  vid("s4b-v2", "s4b", "Espérance, variance, volatilité 📐", [
    ["Le rendement espéré, c'est la moyenne des rendements possibles, pondérée par leurs probabilités.",
      E("📐") + F("E[R]", "=", "Σ pᵢ × Rᵢ")],
    ["La variance mesure l'écart au carré par rapport à la moyenne. Et la volatilité, c'est sa racine carrée : l'écart-type.",
      F("Var(R)", "=", "Σ pᵢ (Rᵢ − E[R])²") + F("Vol", "=", y("√Var"))],
    ["Exemple BFI : moins 20, plus 10 ou plus 40 pour cent, avec 25, 50 et 25 pour cent de probabilité. Espérance : 10 pour cent. Volatilité : 21,2 pour cent.",
      TAG("BFI") + F("E[R]", "=", "10 %") + F("Vol", "=", "√0,045", "≈", y("21,2 %"))],
    ["AMC : moins 25 ou plus 45, à 50-50. Même espérance de 10 pour cent… mais une volatilité de 35 pour cent !",
      VS(`BFI<br><b>10 % · 21 %</b>`, `AMC<br><b>10 % · 35 %</b>`) + T("Même rendement ≠ même risque")],
    ["Pour l'historique : la moyenne arithmétique estime le futur. Le rendement composé décrit le passé. Plus 20 puis moins 20, ça fait zéro en moyenne… mais moins 2 pour cent en réalité !",
      VS(`Arithmétique<br><b>0 %</b>`, `Composé<br><b>−2,02 %</b>`) + T("(1,2 × 0,8)^(1/2) − 1")],
  ], ["statistiques"]),

  quiz("s4b-q1", "s4b", "Rendements : +6 %, +13 %, −5 %, +13 %. Quelle est la meilleure mesure de la performance PASSÉE ?",
    ["La moyenne arithmétique (6,75 %)", "Le rendement composé (≈ 6,49 %)", "La volatilité", "Le meilleur rendement (13 %)"], 1,
    "Le <b>rendement annuel composé</b> (TCAC ≈ 6,49 %) décrit le passé. La moyenne arithmétique (6,75 %) sert à estimer le rendement futur si les rendements sont i.i.d."),

  vid("s4b-v3", "s4b", "La diversification, seul repas gratuit 🍽️", [
    ["Deux types de risque. Le risque commun touche tout le monde en même temps, comme un tremblement de terre. Le risque indépendant touche chacun séparément, comme un cambriolage.",
      E("🏠") + VS(`🌋 Commun<br><b>tous ensemble</b>`, `🦹 Indépendant<br><b>chacun le sien</b>`)],
    ["Un assureur contre le vol avec 100 000 contrats peut prévoir ses sinistres presque exactement. Les risques indépendants se compensent.",
      TAG("Diversification") + T("100 000 contrats ➜ ~1 000 sinistres, entre 875 et 1 125")],
    ["En bourse : le risque spécifique, propre à chaque entreprise, disparaît dans un grand portefeuille. Le risque systématique, lié au marché, reste toujours.",
      L(`🎯 Spécifique ➜ ${g("diversifiable")}`, `🌍 Systématique ➜ ${p("non diversifiable")}`)],
    ["Conséquence clé : seul le risque systématique est rémunéré. Le risque spécifique peut être éliminé gratuitement, donc personne ne te paie pour le porter.",
      B(`Seul le risque ${hl("systématique")} paie 💰`)],
    ["Et non, investir plus longtemps ne diversifie pas le risque. Une grosse perte au début peut diviser ta richesse finale par deux.",
      E("❌") + M("Diversification dans le temps ≠ diversification du portefeuille")],
  ], ["diversification"]),

  flash("s4b-f1", "s4b", "Risque spécifique vs systématique ?",
    "<b>Spécifique</b> (idiosyncratique) : propre à l'entreprise ➜ éliminé par la diversification ➜ <b>pas de prime</b>.<br><br><b>Systématique</b> (de marché) : touche tout le monde ➜ <b>rémunéré</b>.",
    "Le risque spécifique est propre à l'entreprise et disparaît par diversification, donc il n'est pas rémunéré. Le risque systématique touche tout le marché et lui seul donne droit à une prime."),

  vid("s4b-v4", "s4b", "Le bêta en 60 secondes β", [
    ["Pour mesurer le risque systématique, on utilise le portefeuille de marché, qui contient toutes les actions. En pratique, un indice comme le S&P 500.",
      E("🌍") + TAG("Portefeuille de marché") + T("Entièrement diversifié ➜ que du risque systématique")],
    ["Le bêta mesure la variation attendue du rendement d'une action quand le marché bouge de un pour cent.",
      TAG("Bêta β") + F("β", "=", "Cov(R_i, R_M)", "/", "Var(R_M)")],
    ["Exemple : le marché fait plus 47 ou moins 25 pour cent. Une entreprise fait plus 40 ou moins 20. Bêta : 60 sur 72, soit 0,83.",
      F("β", "=", "(40 − (−20)) / (47 − (−25))", "=", y("0,83"))],
    ["Le bêta moyen du marché vaut 1. Les entreprises cycliques, tech et luxe, ont un bêta supérieur à 1. Les non cycliques, alimentation et services publics, inférieur à 1.",
      L("📊 Marché : β = 1", `📱 Tech, luxe : β ${p("> 1")}`, `🥫 Alimentation, utilities : β ${g("< 1")}`)],
    ["Attention : bêta n'est pas volatilité ! Une action très volatile peut avoir un petit bêta si elle bouge indépendamment du marché.",
      B(`Bêta ${p("≠")} volatilité`)],
  ], ["bêta"]),

  vid("s4b-v5", "s4b", "Le MEDAF : ton premier coût du capital 🎯", [
    ["La prime de risque du marché, c'est le rendement espéré du marché moins le taux sans risque. Par exemple, 11 moins 5 : 6 pour cent.",
      TAG("Prime de risque du marché") + F("E[R_M] − r_f", "=", "11 % − 5 %", "=", y("6 %"))],
    ["Le MEDAF, ou CAPM en anglais : le coût du capital égale le taux sans risque, plus bêta fois la prime de risque du marché.",
      E("🎯") + F("r_i", "=", "r_f", "+", y("β_i × (E[R_M] − r_f)"))],
    ["Avec un bêta de 0,83 : 5 plus 0,83 fois 6, soit 10 pour cent. 5 pour cent pour le temps, 5 pour cent pour le risque.",
      F("5 % + 0,833 × 6 %", "=", g("10 %")) + T("⏳ 5 % temps + 🎲 5 % risque")],
    ["Netgear, bêta de 1,97 : 13,85 pour cent. Procter and Gamble, bêta de 0,75 : seulement 6,75 pour cent.",
      BARS(["P&G β 0,75", 6.75, "6,75 %"], ["Netgear β 1,97", 13.85, "13,85 %"]) + T("r_f = 4 % · prime = 5 %")],
    ["Et un bêta négatif ? L'action monte quand le marché chute : c'est une assurance. Son coût du capital peut être inférieur au taux sans risque.",
      TAG("β = −0,5") + F("5 % − 0,5 × 6 %", "=", p("2 %"), "<", "r_f")],
  ], ["MEDAF", "CAPM"]),

  quiz("s4b-q2", "s4b", "Le marché fait +30 % ou −10 % (50/50). Une action fait +43 % ou −17 %. Bêta ?",
    ["1,0", "1,5", "0,67", "2,0"], 1,
    "β = (43 − (−17)) / (30 − (−10)) = 60/40 = <b>1,5</b>."),

  quiz("s4b-q3", "s4b", "r_f = 4 %, prime de risque du marché = 6 %, β = 1,5. Coût du capital selon le MEDAF ?",
    ["10 %", "13 %", "9 %", "15 %"], 1,
    "r = 4 % + 1,5 × 6 % = <b>13 %</b>."),

  quiz("s4b-q4", "s4b", "Un titre n'a QUE du risque diversifiable. Son rendement espéré devrait être…",
    ["supérieur au taux sans risque", "égal au taux sans risque", "inférieur au taux sans risque", "égal au rendement du marché"], 1,
    "β = 0 ➜ rendement espéré = <b>taux sans risque</b>. S'il était plus élevé, ce serait incompatible avec l'efficience ET le MEDAF."),
);
