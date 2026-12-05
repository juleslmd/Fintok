/* SEMAINE 3 — Règles de décision d'investissement / Budgétisation des investissements */

/* ---------- 3a · Règles de décision ---------- */
add(
  vid("s3a-v1", "s3a", "Pourquoi la VAN est la reine 👑", [
    ["En 2017, Amazon rachète Whole Foods pour 13,7 milliards de dollars. Comment savoir si c'est une bonne idée ? Avec la VAN.",
      E("🛒") + B(`Amazon ➜ Whole Foods`) + T(`${y("13,7 milliards $")} · août 2017`)],
    ["Un projet à VAN positive permet trois choses : récupérer le capital, rémunérer prêteurs et actionnaires à leur taux exigé, et dégager encore un surplus.",
      L("1️⃣ Récupérer le capital investi", "2️⃣ Payer chaque financeur à son taux exigé", `3️⃣ ${g("Surplus")} pour les actionnaires`)],
    ["Ce surplus, c'est exactement la VAN. Maximiser la VAN, c'est maximiser la valeur de l'entreprise.",
      B(`Surplus = ${hl("VAN")}`)],
    ["La règle : pour un projet indépendant, on accepte si la VAN est positive. Entre projets mutuellement exclusifs, on prend la VAN la plus élevée.",
      TAG("Règle de la VAN") + L(`Indépendant : VAN > 0 ➜ ${g("accepter")}`, `Exclusifs : ${hl("VAN max")} 🏆`)],
    ["Exemple : un projet d'engrais coûte 250 millions et rapporte 35 millions par an à perpétuité, à 10 pour cent. VAN : moins 250 plus 350, soit plus 100 millions.",
      F("−250", "+", "35 / 0,10", "=", g("+100 M$")) + T("Fredrick's Feed and Farm ✅")],
  ], ["VAN"]),

  vid("s3a-v2", "s3a", "Le TRI et ses 4 pièges 🪤", [
    ["Le TRI, taux de rentabilité interne, c'est le taux d'actualisation qui rend la VAN égale à zéro.",
      E("🎯") + TAG("TRI / IRR") + F("VAN(TRI)", "=", y("0"))],
    ["Règle : on accepte si le TRI dépasse le coût du capital. Pour le projet d'engrais, le TRI est de 14 pour cent contre un coût de 10 pour cent : 4 points de marge de sécurité.",
      F("TRI 14 %", ">", "r 10 %", "⇒", g("OK")) + T(`Marge de sécurité : ${hl("4 points")}`)],
    ["Piège 1 : l'investissement différé. Tu reçois de l'argent d'abord, puis tu paies. Le TRI dit oui, la VAN dit non !",
      TAG("Piège 1 · investissement différé") + T("+1 M$ puis −500 K$ × 3 : TRI 23,4 % > 10 %… mais VAN = −243 K$ ❌")],
    ["Piège 2 : plusieurs TRI. Piège 3 : aucun TRI, si tous les flux sont positifs. Piège 4 : le TRI suppose qu'on réinvestit chaque flux au TRI lui-même, ce qui est rarement réaliste.",
      L("2️⃣ TRI multiples (25 % et 400 % !)", "3️⃣ TRI inexistant", "4️⃣ Hypothèse de réinvestissement au TRI")],
    ["Dans tous les cas, la solution est la même : revenir à la VAN.",
      B(`En cas de doute ➜ ${g("VAN")} 🙌`)],
  ], ["TRI"]),

  flash("s3a-f1", "s3a", "Le TRI et la VAN donnent-ils toujours la même réponse ?",
    "Oui pour un <b>projet indépendant</b> avec des <b>flux conventionnels</b> (tous les négatifs avant tous les positifs).<br><br>Sinon, le TRI peut se tromper ➜ VAN.",
    "Oui, mais seulement pour un projet indépendant avec des flux conventionnels. Sinon, il faut se fier à la VAN."),

  quiz("s3a-q1", "s3a", "Usine : −100 M$ aujourd'hui, puis +30 M$/an à perpétuité. r = 8 %. VAN et TRI ?",
    ["VAN 275 M$ · TRI 30 %", "VAN 375 M$ · TRI 8 %", "VAN 200 M$ · TRI 30 %", "VAN 275 M$ · TRI 22 %"], 0,
    "VAN = −100 + 30/0,08 = <b>275 M$</b>. TRI : 30/r = 100 ➜ <b>30 %</b>. On peut se tromper de 22 points sur r avant que la décision change !",
    "Une usine coûte 100 millions aujourd'hui et rapporte 30 millions par an à perpétuité, à 8 pour cent. Quels sont la VAN et le TRI ?"),

  vid("s3a-v3", "s3a", "Le délai de récupération ⏳", [
    ["Le délai de récupération, c'est le nombre d'années pour que les flux cumulés remboursent l'investissement.",
      E("⏳") + TAG("Payback") + M("En combien de temps je récupère ma mise ?")],
    ["Exemple : un projet coûte 200, puis rapporte 60, 80, 80 et 100. Cumul : moins 140, moins 60, puis plus 20 en année 3. Délai : 3 ans.",
      BARS(["an 1", 60, "−140"], ["an 2", 140, "−60"], ["an 3", 220, "+20"], ["an 4", 320, "+120"]) + T("Récupéré en année 3 ✅")],
    ["En actualisant à 10 pour cent, le cumul ne devient positif qu'en année 4. C'est le délai de récupération actualisé.",
      TAG("Actualisé à 10 %") + F("délai", "=", y("4 ans"), "(au lieu de 3)")],
    ["Ses trois défauts : il ignore la valeur temps de l'argent, il ignore les flux après le seuil, et le seuil est arbitraire.",
      L(`❌ Pas d'actualisation`, `❌ Ignore les flux tardifs`, `❌ Seuil arbitraire`)],
    ["Pourtant, environ 57 pour cent des entreprises l'utilisent ! Parce qu'il est simple et sert de premier filtre rapide.",
      B(`${y("57 %")} des entreprises 🤷`) + T("Simple · premier filtre · petites décisions")],
  ], ["payback"]),

  quiz("s3a-q2", "s3a", "Film : −10,7 M$ aujourd'hui, +4,3 M$ en année 1, puis +1,7 M$/an pendant 4 ans. Délai de récupération ?",
    ["2 ans", "3 ans", "≈ 4,8 ans", "Jamais récupéré"], 2,
    "Cumul : −6,4 ; −4,7 ; −3,0 ; −1,3 ; +0,4 ➜ entre 4 et 5 ans (≈ <b>4,8 ans</b>). Avec un seuil de 2 ans ➜ refusé. Et la VAN à 10,1 % ≈ −1,9 M$ ➜ refusé aussi.",
    "Un film coûte 10,7 millions aujourd'hui, rapporte 4,3 millions en année 1, puis 1,7 million par an pendant 4 ans. Quel est le délai de récupération ?"),

  vid("s3a-v4", "s3a", "TRI le plus haut = meilleur projet ? FAUX 🙅", [
    ["Tu as un terrain et quatre projets possibles : librairie, café, magasin de musique et électronique. Un seul choix.",
      E("🏗️") + L("📚 Librairie", "☕ Café", "🎸 Musique", "📱 Électronique")],
    ["Avec la VAN : librairie 900 000, café 1,2 million, musique 900 000, électronique 850 000. Le café gagne !",
      BARS(["Librairie", 900, "0,90 M"], ["Café", 1200, "1,20 M"], ["Musique", 900, "0,90 M"], ["Électro", 850, "0,85 M"])],
    ["Mais avec le TRI : l'électronique est en tête à 28 pour cent ! Elle a pourtant la plus petite VAN.",
      BARS(["Librairie", 23, "23 %"], ["Café", 23, "23 %"], ["Musique", 26, "26 %"], ["Électro", 28, "28 %"])],
    ["Le TRI ignore trois choses : la taille du projet, le calendrier des flux, et le risque.",
      L("📏 Taille : 23 % sur plus de dollars = plus de valeur", "📅 Calendrier : flux plats vs croissants", "🎲 Risque : coût du capital de 11 % vs 8 %")],
    ["Entre projets mutuellement exclusifs, on compare toujours les VAN. Le TRI incrémental peut aider à trouver le point de croisement, mais la VAN a le dernier mot.",
      B(`Exclusifs ➜ ${g("VAN la plus haute")}`)],
  ], ["TRI", "exclusifs"]),

  flash("s3a-f2", "s3a", "Qu'est-ce que le TRI incrémental ?",
    "Le TRI de la <b>différence de flux</b> entre deux projets exclusifs.<br><br>C'est le taux de <b>croisement</b> : si r &lt; TRI incrémental ➜ le plus gros projet est préféré.",
    "C'est le TRI de la différence de flux entre deux projets. C'est le taux de croisement où on est indifférent entre les deux."),

  vid("s3a-v5", "s3a", "Budget limité : l'indice de profitabilité 💰", [
    ["Parfois, on ne peut pas financer tous les projets à VAN positive. C'est le rationnement du capital.",
      E("🔒") + B(`Budget ${p("limité")}`)],
    ["L'outil : l'indice de profitabilité. La VAN divisée par la ressource consommée. Un indice de 1,2, c'est 20 centimes de VAN par dollar investi.",
      TAG("Indice de profitabilité") + F("IP", "=", "VAN", "/", y("ressource consommée")) + T("Exemple : 1 M$ investi ➜ 1,2 M$ de VAN ➜ IP = 1,2")],
    ["Exemple NetIt, budget de 100 millions. Routeur : indice 1,5. Pare-feu : 1,2. Commutateur : 1. Serveur : 0,67.",
      BARS(["Routeur", 1.5, "1,50"], ["Pare-feu", 1.2, "1,20"], ["Commut.", 1, "1,00"], ["Serveur", 0.67, "0,67"])],
    ["On prend dans l'ordre : routeur et pare-feu, 80 millions. Le commutateur ferait dépasser le budget. VAN totale : 108 millions.",
      L("✅ Routeur 40 M$", "✅ Pare-feu 40 M$", "❌ Commutateur (105 M$ > budget)") + F("VAN", "=", g("108 M$"))],
    ["Attention : l'indice ne marche bien qu'avec une seule contrainte et si la ressource est entièrement utilisée. Sinon, il faut optimiser.",
      E("⚠️") + L("Une seule contrainte saturée", "Ressource entièrement utilisée", "Sinon ➜ programmation linéaire")],
  ], ["IP"]),

  quiz("s3a-q3", "s3a", "Orchid, budget 60 M$. Projets (capital ; VAN) : I (10 ; 10,1), II (15 ; 19), III (15 ; 22), IV (20 ; 25), V (30 ; 60,2). Lesquels ?",
    ["IV, V, I", "V, III, II", "I, II, III, IV", "V, IV, I"], 1,
    "IP : V = 2,01 ; III = 1,47 ; II = 1,27 ; IV = 1,25 ; I = 1,01. On prend V + III + II = 60 M$ ➜ VAN = <b>101,2 M$</b>.",
    "Orchid a un budget de 60 millions. Quels projets choisir en utilisant l'indice de profitabilité ?"),
);

/* ---------- 3b · Budgétisation des investissements ---------- */
add(
  vid("s3b-v1", "s3b", "Le projet HomeNet de Cisco 📡", [
    ["En 2007, Apple dépense 150 millions pour développer l'iPhone, sans aucune garantie. C'est une décision de budgétisation des investissements.",
      E("📱") + T(`Apple · iPhone · ${y("150 M$")} de développement`)],
    ["La méthode en trois étapes : prévoir les bénéfices incrémentaux, les convertir en flux de trésorerie disponible, puis actualiser pour trouver la VAN.",
      TAG("Les 3 étapes") + L("1️⃣ Bénéfices incrémentaux", "2️⃣ Flux de trésorerie disponible (FCF)", "3️⃣ Actualiser ➜ VAN")],
    ["Le fil rouge du cours : HomeNet, un routeur sans fil de Cisco. 100 000 unités par an pendant 4 ans, vendues 260 dollars, produites pour 110.",
      TAG("HomeNet") + L("📦 100 000 unités/an × 4 ans", "💰 Prix de gros : 260 $", "🏭 Coût : 110 $/unité")],
    ["L'investissement : 15 millions de R&D au départ, 7,5 millions d'équipement amorti sur 5 ans, et 2,8 millions par an de marketing.",
      L("🔬 R&D : 15 M$ (année 0)", "🛠️ Équipement : 7,5 M$ ➜ 1,5 M$/an d'amortissement", "📣 Marketing : 2,8 M$/an")],
    ["Important : on ignore les charges d'intérêts. On évalue le projet indépendamment de son financement. On calcule donc un résultat net non endetté.",
      F("Résultat net non endetté", "=", "EBIT × (1 − t)") + T(`${p("Pas")} d'intérêts : principe de séparation !`)],
  ], ["HomeNet"]),

  vid("s3b-v2", "s3b", "Les coûts à inclure… ou pas 🚫", [
    ["Le test magique : est-ce que ce flux change avec la décision ? Si non, il n'a rien à faire dans l'analyse.",
      E("🧪") + B(`Avec ${c("vs")} sans le projet`)],
    ["Le coût d'opportunité : si Cisco utilise des locaux qu'elle pourrait louer 200 000 dollars par an, ce loyer perdu est un coût du projet.",
      TAG("Coût d'opportunité ✅") + T("Valeur de l'actif dans sa meilleure utilisation alternative")],
    ["La cannibalisation : 25 pour cent des acheteurs de HomeNet auraient acheté l'ancien routeur de Cisco. Ces ventes perdues comptent.",
      TAG("Externalité · cannibalisation ✅") + T("Ventes perdues ailleurs dans l'entreprise")],
    ["Par contre, l'étude de faisabilité de 300 000 dollars, déjà payée, est un coût irrécupérable. On l'exclut !",
      TAG("Coût irrécupérable ❌") + M(`Étude de 300 000 $ ➜ ${p("on l'ignore")}`)],
    ["Le piège psychologique : continuer un mauvais projet pour ne pas gaspiller l'argent déjà dépensé. C'est l'effet Concorde. Le passé est passé !",
      E("✈️") + TAG("Effet Concorde") + T("Seuls les flux futurs guident la décision")],
  ], ["coûts"]),

  quiz("s3b-q1", "s3b", "Nouveau magasin sur un terrain que tu possèdes déjà. Lequel NE doit PAS être inclus ?",
    ["Les ventes perdues de l'autre magasin", "La démolition de l'entrepôt", "Les 13 000 $ d'étude de marché déjà payés", "La valeur de revente du terrain"], 2,
    "L'étude de marché est un <b>coût irrécupérable</b> : payée quelle que soit la décision. La valeur du terrain est un coût d'opportunité (inclus), et les intérêts sont aussi exclus (financement)."),

  vid("s3b-v3", "s3b", "Du bénéfice au cash : le FCF 💵", [
    ["Le bénéfice comptable n'est pas du cash. Pour obtenir le flux de trésorerie disponible, il faut trois ajustements.",
      E("💵") + TAG("Free Cash Flow") + M("Bénéfice ≠ trésorerie")],
    ["Un : on rajoute l'amortissement, car aucune trésorerie ne sort. Deux : on soustrait les dépenses d'investissement, l'année où on les paie.",
      L(`➕ Amortissement (charge non monétaire)`, `➖ CapEx (vraie sortie de cash)`)],
    ["Trois : on soustrait les hausses du besoin en fonds de roulement. Pour HomeNet : créances clients moins dettes fournisseurs, soit 2,1 millions, récupérés en année 5.",
      L(`➖ Hausse du BFR`, "BFR = créances + stocks − dettes fournisseurs") + T("HomeNet : 3 525 − 1 425 = 2 100 K$")],
    ["La formule directe : chiffre d'affaires moins coûts moins amortissement, fois un moins t, plus amortissement, moins CapEx, moins variation du BFR.",
      F("FCF", "=", "(CA − coûts − amort.) × (1 − t)", "+ amort.", "− CapEx", "− ΔBFR")],
    ["Bonus : l'économie d'impôt sur l'amortissement. Taux d'impôt fois amortissement : 20 pour cent de 1,5 million, soit 300 000 dollars par an.",
      TAG("Depreciation tax shield") + F("t × amort.", "=", "20 % × 1,5 M", "=", g("300 K$/an"))],
  ], ["FCF"]),

  flash("s3b-f1", "s3b", "Formule du flux de trésorerie disponible (FCF) ?",
    "<b>FCF = (CA − Coûts − Amort.) × (1 − t) + Amort. − CapEx − ΔBFR</b>",
    "Le FCF égale chiffre d'affaires moins coûts moins amortissement, fois un moins t, plus amortissement, moins dépenses d'investissement, moins variation du besoin en fonds de roulement."),

  quiz("s3b-q2", "s3b", "Résultat net 251 M$, amortissement 90 M$, CapEx 151 M$, hausse du BFR 11 M$, pas d'intérêts. FCF ?",
    ["251 M$", "179 M$", "201 M$", "341 M$"], 1,
    "251 + 90 − 151 − 11 = <b>179 M$</b>.",
    "Résultat net de 251 millions, amortissement de 90, dépenses d'investissement de 151, hausse du BFR de 11, pas d'intérêts. Quel est le FCF ?"),

  vid("s3b-v4", "s3b", "Verdict HomeNet : on lance ? 🚀", [
    ["Les flux de trésorerie disponible de HomeNet, en milliers : moins 19 500 en année 0, puis 7000, 9100, 9100, 9100, et 2400 en année 5.",
      E("📊") + BARS(["an 1", 7000, "7,0"], ["an 2", 9100, "9,1"], ["an 3", 9100, "9,1"], ["an 4", 9100, "9,1"], ["an 5", 2400, "2,4"]) + T("Année 0 : −19,5 M$")],
    ["On actualise chaque flux à 12 pour cent, le coût du capital de la division, puis on additionne.",
      F("VAN", "=", "−19 500", "+", "Σ FCFₜ / 1,12ᵗ")],
    ["Résultat : une VAN de 7,6 millions de dollars. HomeNet crée de la valeur. On lance !",
      B(`VAN = ${g("+7,6 M$")} 🚀`)],
    ["Et le seuil de rentabilité ? La VAN tombe à zéro si on vend 77 121 unités au lieu de 100 000, ou si le prix baisse à 228 dollars. Le prix a la marge la plus mince : 12 pour cent.",
      TAG("Seuils de rentabilité") + L("📦 Unités : 77 121 (−23 %)", `💰 Prix : 228 $ (${p("−12 %")})`, "🏭 Coût : 142 $ (+29 %)", "📉 r : 27,9 % (= TRI)")],
    ["Attention au seuil comptable : l'EBIT est nul vers 32 000 unités, mais là, la VAN est de moins 15 millions ! Seul le seuil de la VAN compte.",
      VS(`EBIT = 0<br><b>32 000 u.</b><br><small>VAN −15 M$</small>`, `VAN = 0<br><b>77 121 u.</b>`)],
  ], ["HomeNet", "VAN"]),

  vid("s3b-v5", "s3b", "Sous-traiter ou produire ? 🏭", [
    ["Cisco peut sous-traiter l'assemblage à 110 dollars l'unité, ou le faire en interne à 95 dollars, mais avec 5 millions d'investissement au départ.",
      E("🏭") + VS(`Sous-traiter<br><b>110 $/u</b><br><small>0 $ au départ</small>`, `Interne<br><b>95 $/u</b><br><small>5 M$ au départ</small>`)],
    ["Le chiffre d'affaires est identique. On compare donc seulement les flux différentiels : la valeur actuelle des coûts.",
      TAG("Flux différentiels") + M("Même CA ➜ coût le plus bas gagne")],
    ["Valeur actuelle des coûts : 26,2 millions en sous-traitance, contre 26,9 millions en interne. On sous-traite !",
      BARS(["Sous-traiter", 26.2, "26,2 M$"], ["Interne", 26.9, "26,9 M$"]) + B(`${g("Sous-traiter")} ✅`)],
    ["Et si les options n'ont pas la même durée ? On utilise le coût annuel équivalent : le paiement constant qui a la même valeur actuelle que les coûts.",
      TAG("Coût annuel équivalent") + F("VAN", "=", "CAE", "×", "[1 − 1/(1+r)ᵀ] / r")],
    ["Exemple : garder la vieille voiture un an coûte 5409 euros en VAN, la remplacer 15 765. Mais par an : 5680 contre 4446. On remplace !",
      VS(`Garder (1 an)<br><b>5 680 €/an</b>`, `Remplacer (4 ans)<br><b>4 446 €/an</b>`) + T("Durées différentes ➜ comparer le CAE")],
  ], ["CAE"]),

  flash("s3b-f2", "s3b", "Sensibilité vs scénarios : quelle différence ?",
    "<b>Sensibilité</b> : on fait varier <b>une</b> hypothèse à la fois.<br><br><b>Scénarios</b> : on modifie <b>plusieurs</b> paramètres en même temps (ex. prix ↓ et volume ↑).",
    "L'analyse de sensibilité fait varier une hypothèse à la fois. L'analyse de scénarios en modifie plusieurs en même temps."),

  quiz("s3b-q3", "s3b", "Pour HomeNet, quelle hypothèse fait le plus varier la VAN (pire → meilleur cas) ?",
    ["Le coût du capital", "Le BFR", "Les unités vendues", "La cannibalisation"], 2,
    "Les <b>unités vendues</b> : de −2,4 M$ à +17,6 M$ (amplitude 20 M$). Puis le prix (9,5 M$). Le BFR ne bouge presque rien (0,5 M$)."),

  quiz("s3b-q4", "s3b", "Les frais de marketing de HomeNet augmentent de 1 M$/an (années 1 à 4), impôt 20 %, r = 12 %. Nouvelle VAN ?",
    ["≈ 3,6 M$", "≈ 5,2 M$", "≈ 6,8 M$", "Négative"], 1,
    "Après impôt : −0,8 M$/an. Actualisé sur 4 ans à 12 % ≈ −2,4 M$. VAN : 7,6 − 2,4 ≈ <b>5,2 M$</b> ➜ toujours positif, la décision ne change pas.",
    "Les frais de marketing de HomeNet augmentent d'un million par an pendant 4 ans, avec 20 pour cent d'impôt et un coût du capital de 12 pour cent. Quelle est la nouvelle VAN ?"),
);
