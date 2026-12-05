/* SEMAINE 2 — Valeur temporelle de l'argent / Évaluer les obligations */

/* ---------- 2a · Valeur temporelle de l'argent ---------- */
add(
  vid("s2a-v1", "s2a", "La perpétuité : de l'argent pour toujours ♾️", [
    ["Imagine recevoir le même montant chaque année, pour toujours. Ça s'appelle une perpétuité. Combien ça vaut aujourd'hui ?",
      E("♾️") + B(`La ${c("perpétuité")}`) + T("Un flux C constant, chaque période, indéfiniment")],
    ["Astuce : tu déposes une somme P à la banque, et chaque année tu retires seulement les intérêts, P fois r. Le capital reste intact pour toujours.",
      L("🏦 Déposer P", "💸 Retirer P × r chaque année", "♾️ Le capital ne bouge jamais")],
    ["Donc C égale P fois r, et par la loi du prix unique, la valeur actuelle est simplement C divisé par r.",
      TAG("Perpétuité") + F("VA", "=", y("C / r"))],
    ["Exemple : 100 euros par an pour toujours, à 5 pour cent. Ça vaut 2000 euros aujourd'hui.",
      F("100", "/", "0,05", "=", g("2 000 €"))],
    ["Piège classique : la formule donne la valeur une période avant le premier paiement. Si le premier paiement est à la date 1, tu obtiens la valeur à la date 0.",
      E("⚠️") + M(`Valeur ${hl("1 période avant")} le 1er paiement`)],
  ], ["perpétuité"]),

  vid("s2a-v2", "s2a", "L'annuité : le secret de tous les prêts 🏠", [
    ["Une annuité, c'est N paiements constants, puis stop. Tous les prêts immobiliers et auto fonctionnent comme ça.",
      E("🏠") + B(`L'${c("annuité")}`) + T("N flux constants, à intervalle régulier, puis fin")],
    ["Astuce : une annuité, c'est une perpétuité qui commence aujourd'hui, moins une perpétuité qui commence dans N périodes.",
      M(`Annuité = ♾️ maintenant ${p("−")} ♾️ dans N périodes`)],
    ["D'où la formule : C sur r, fois un moins un sur un plus r puissance N.",
      TAG("VA d'une annuité") + F("VA", "=", "C/r", "×", y("[1 − 1/(1+r)ᴺ]"))],
    ["Et pour la valeur future : C sur r, fois un plus r puissance N, moins un.",
      TAG("VF d'une annuité") + F("VF", "=", "C/r", "×", y("[(1+r)ᴺ − 1]"))],
    ["Exemple : prêt auto de 25 000 euros à 6 pour cent par an, remboursé chaque mois sur 4 ans. Taux mensuel 0,5 pour cent, 48 mois. Mensualité : 587 euros.",
      L("r = 6 % / 12 = 0,5 %", "N = 4 × 12 = 48 mois") + F("C", "=", "25 000 × 0,005 / (1 − 1,005⁻⁴⁸)", "=", g("587,13 €"))],
  ], ["annuité", "prêt"]),

  flash("s2a-f1", "s2a", "Les 4 formules de base de la valeur temporelle ?",
    "Perpétuité : <b>C / r</b><br>Annuité : <b>C/r × [1 − 1/(1+r)ᴺ]</b><br>Perpétuité croissante : <b>C / (r − g)</b><br>Annuité croissante : <b>C/(r−g) × [1 − ((1+g)/(1+r))ᴺ]</b>",
    "Perpétuité : C sur r. Annuité : C sur r fois un moins un sur un plus r puissance N. Perpétuité croissante : C sur r moins g. Annuité croissante : C sur r moins g, fois un moins un plus g sur un plus r, puissance N."),

  vid("s2a-v3", "s2a", "Tu gagnes au Lotto 🎰 Que choisir ?", [
    ["Tu gagnes à la loterie ! Option 1 : 30 paiements annuels d'un million, le premier aujourd'hui. Option 2 : 15 millions tout de suite. Taux de 8 pour cent.",
      E("🎰") + VS(`30 × <b>1 M€</b><br><small>dès aujourd'hui</small>`, `<b>15 M€</b><br><small>tout de suite</small>`)],
    ["30 fois un million, ça fait 30 millions… mais ces euros futurs valent beaucoup moins aujourd'hui !",
      M(`30 M€ nominal ${p("≠")} 30 M€ aujourd'hui`)],
    ["Le premier paiement est aujourd'hui : c'est une annuité anticipée. On calcule l'annuité normale, puis on multiplie par un plus r.",
      TAG("Annuité anticipée") + F("1 M", "×", "12,5", "×", "0,9006", "×", "1,08", "≈", y("12,16 M€"))],
    ["12,16 millions, c'est moins que 15. On prend le capital forfaitaire !",
      BARS(["Annuité", 12.16, "12,16 M€"], ["Forfait", 15, "15 M€"]) + B(`${g("15 M€")} 🏆`)],
    ["Et si les paiements augmentaient de 2 pour cent par an ? Avec l'annuité croissante, on arrive à 14,76 millions. Toujours moins que 15 !",
      TAG("Avec croissance g = 2 %") + F("VA", "≈", y("14,76 M€"), "<", "15 M€")],
  ], ["annuité", "loterie"]),

  vid("s2a-v4", "s2a", "Le modèle de Gordon 🌱", [
    ["Et si le flux grandit chaque année à un taux g, pour toujours ? C'est une perpétuité croissante, aussi appelée modèle de croissance de Gordon.",
      E("🌱") + B(`Perpétuité ${c("croissante")}`)],
    ["La formule : C divisé par r moins g. C, c'est le premier flux, dans un an.",
      TAG("Modèle de Gordon") + F("VA", "=", "C₁", "/", y("(r − g)"))],
    ["Condition obligatoire : g doit être plus petit que r. Sinon la valeur est infinie !",
      E("🚨") + B(`g ${p("<")} r`) + T("Si g ≥ r ➜ valeur infinie 🤯")],
    ["Exemple : 100 euros l'an prochain, qui croissent de 2 pour cent, à un taux de 7 pour cent. 100 sur 0,05, ça fait 2000 euros.",
      F("100", "/", "(0,07 − 0,02)", "=", g("2 000 €"))],
    ["Retiens bien cette formule : on la retrouvera en semaine 4 pour évaluer les actions avec le dividende.",
      T(`👀 Spoiler : ${hl("évaluation des actions")} en semaine 4`)],
  ], ["gordon"]),

  quiz("s2a-q1", "s2a", "Ellen épargne 10 000 $ à la fin de chaque année de 35 à 65 ans (30 versements) à 10 %. Combien à 65 ans ?",
    ["300 000 $", "≈ 1 644 940 $", "≈ 2 625 492 $", "≈ 174 494 $"], 1,
    "VF d'une annuité : 10 000/0,1 × (1,1³⁰ − 1) ≈ <b>1 644 940 $</b>. Les intérêts composés font le gros du travail 🚀",
    "Ellen épargne 10000 dollars à la fin de chaque année pendant 30 ans, à 10 pour cent. Combien aura-t-elle à 65 ans ?"),

  vid("s2a-v5", "s2a", "Flux mensuels : LE piège à éviter 🗓️", [
    ["Pour des flux mensuels, deux règles. Un : le taux doit être mensuel. Deux : le nombre de périodes doit être en mois.",
      E("🗓️") + L("1️⃣ Taux de la même période", "2️⃣ Nombre de périodes dans la même unité")],
    ["Il y a deux façons de coter un taux. Le taux annuel effectif, EAR, inclut la capitalisation. Le taux annuel en pourcentage, APR, ne l'inclut pas.",
      VS(`EAR<br><b>effectif</b><br><small>avec capitalisation</small>`, `APR<br><b>nominal</b><br><small>intérêt simple</small>`)],
    ["De l'APR à l'EAR : un plus EAR égale un plus APR sur k, puissance k. Avec 6 pour cent capitalisé chaque mois, l'EAR vaut 6,17 pour cent.",
      F("1 + EAR", "=", "(1 + APR/k)ᵏ") + T(`6 % APR mensuel ➜ ${y("6,17 %")} EAR`)],
    ["De l'EAR à un taux mensuel : un plus EAR, puissance un douzième, moins un. 6 pour cent EAR donne 0,4868 pour cent par mois.",
      F("r_mois", "=", "(1 + EAR)^(1/12) − 1") + T(`6 % EAR ➜ ${y("0,4868 %")} / mois`)],
    ["L'erreur classique : utiliser un taux annuel avec des paiements mensuels. Ça ignore onze mois de capitalisation par an. Toujours aligner taux et période !",
      E("❌") + M(`Taux annuel + flux mensuels = ${p("FAUX")}`)],
  ], ["EAR", "APR"]),

  flash("s2a-f2", "s2a", "APR à capitalisation mensuelle ➜ quel taux mensuel ?",
    "Simplement <b>APR / 12</b>.<br><br>Mais à partir d'un <b>EAR</b> : (1 + EAR)^(1/12) − 1.",
    "Avec un APR à capitalisation mensuelle, le taux mensuel est simplement APR divisé par 12. À partir d'un EAR, c'est un plus EAR puissance un douzième, moins un."),

  quiz("s2a-q2", "s2a", "Prêt moto de 11 000 $ sur 60 mois à 6,15 % APR (mensuel). Mensualité ?",
    ["183,33 $", "≈ 213,43 $", "≈ 239,50 $", "≈ 196,10 $"], 1,
    "r = 6,15 %/12 = 0,5125 % ; C = 11 000 × r / (1 − (1+r)⁻⁶⁰) ≈ <b>213,43 $</b>.",
    "Prêt moto de 11000 dollars sur 60 mois, à 6,15 pour cent APR avec capitalisation mensuelle. Quelle est la mensualité ?"),

  vid("s2a-v6", "s2a", "Ton prêt immo : où va ton argent ? 💸", [
    ["Un prêt amortissable : chaque mensualité est identique, mais contient des intérêts et du remboursement de capital.",
      E("🏦") + B(`Prêt ${c("amortissable")}`)],
    ["La mensualité est choisie pour que la valeur actuelle de tous les paiements soit égale au montant emprunté.",
      F("Principal", "=", "VA(toutes les mensualités)")],
    ["Et le solde restant dû ? C'est la valeur actuelle des paiements qui restent, au taux du prêt.",
      TAG("Solde restant dû") + F("Solde", "=", y("VA(paiements restants)"))],
    ["Exemple : prêt sur 30 ans à 4,8 pour cent, mensualité de 2623 euros. Durant la deuxième année, tu paies 31 480 euros… mais seulement 8022 de capital. Le reste, 23 458 euros, ce sont des intérêts !",
      BARS(["Intérêts", 23458, "23 458 €"], ["Capital", 8022, "8 022 €"]) + T("Année 2 d'un prêt de 30 ans 😱")],
    ["Au début, tu paies surtout des intérêts. Le capital se rembourse lentement, puis de plus en plus vite.",
      M(`Début : ${p("intérêts")} · Fin : ${g("capital")}`)],
  ], ["prêt"]),

  vid("s2a-v7", "s2a", "Inflation, risque, impôts : le vrai taux 🔍", [
    ["Taux nominal ou réel ? Le nominal dit à quelle vitesse ton argent grandit. Le réel, à quelle vitesse ton pouvoir d'achat grandit.",
      E("🛒") + VS(`Nominal r<br><b>ton argent</b>`, `Réel rr<br><b>ton pouvoir d'achat</b>`)],
    ["Un plus taux réel égale un plus nominal, divisé par un plus inflation. En approximation : nominal moins inflation.",
      F("1 + rr", "=", "(1 + r) / (1 + i)") + F("rr", "≈", y("r − i"))],
    ["Le risque : tout emprunteur sauf les meilleurs États paie un écart de crédit. En 2026, la France paie environ un point de plus que l'Allemagne sur 10 ans.",
      TAG("Écart de crédit") + VS(`🇩🇪 Bund<br><b>3,58 %</b>`, `🇫🇷 OAT<br><b>4,63 %</b>`)],
    ["Les impôts : le taux après impôt, c'est r fois un moins t. À 8 pour cent avec 40 pour cent d'impôt, tu gardes 4,8 pour cent.",
      F("r après impôt", "=", "r × (1 − t)", "=", "8 % × 0,6", "=", g("4,8 %"))],
    ["Au final, on actualise au coût d'opportunité du capital : le meilleur rendement disponible pour un placement de même risque et de même échéance.",
      TAG("Point clé") + M(`Taux = ${hl("coût d'opportunité du capital")}`)],
  ], ["inflation", "risque"]),

  flash("s2a-f3", "s2a", "Quelle est la structure par terme des taux (courbe des taux) ?",
    "La relation entre l'<b>échéance</b> d'un placement sans risque et son <b>taux</b>.<br><br>Elle peut être croissante (normale), plate ou inversée.",
    "C'est la relation entre l'échéance d'un placement sans risque et son taux. Elle peut être croissante, plate ou inversée."),

  quiz("s2a-q3", "s2a", "Combien d'années pour passer de 10 000 € à 20 000 € à 10 % ?",
    ["10 ans", "≈ 7,3 ans", "≈ 6,5 ans", "≈ 8,5 ans"], 1,
    "N = ln(2) / ln(1,1) = 0,6931 / 0,0953 ≈ <b>7,3 ans</b>. La règle de 72 donnait ≈ 7,2 👌",
    "Combien d'années faut-il pour passer de 10000 euros à 20000 euros à 10 pour cent ?"),

  quiz("s2a-q4", "s2a", "Tu investis 1 000 € aujourd'hui et reçois 2 000 € dans 6 ans. Quel taux r ?",
    ["16,67 %", "12,25 %", "10,00 %", "14,87 %"], 1,
    "(1 + r)⁶ = 2 ➜ 1 + r = 2^(1/6) = 1,1225 ➜ <b>r = 12,25 %</b>.",
    "Tu investis 1000 euros aujourd'hui et tu reçois 2000 euros dans 6 ans. Quel est le taux ?"),

  quiz("s2a-q5", "s2a", "Une fondation verse 600 000 $ tous les 4 ans, à perpétuité (1er versement dans 4 ans). r = 4,1 %/an. VA ?",
    ["14,63 M$", "≈ 3,44 M$", "≈ 2,40 M$", "≈ 6,10 M$"], 1,
    "Taux sur 4 ans : 1,041⁴ − 1 ≈ 17,44 %. VA = 600 000 / 0,1744 ≈ <b>3,44 M$</b>. Toujours aligner taux et période !",
    "Une fondation verse 600000 dollars tous les 4 ans, à perpétuité, à un taux de 4,1 pour cent par an. Quelle est la valeur actuelle ?"),
);

/* ---------- 2b · Évaluer les obligations ---------- */
add(
  vid("s2b-v1", "s2b", "Une obligation, c'est quoi ? 📜", [
    ["Une obligation, c'est une reconnaissance de dette négociable. Un État ou une entreprise t'emprunte de l'argent aujourd'hui et promet de te rembourser plus tard.",
      E("📜") + B(`L'${c("obligation")}`) + T("Une dette que l'on peut acheter et revendre")],
    ["Le vocabulaire : la valeur nominale, souvent 1000 euros, remboursée à l'échéance. Et les coupons, les intérêts versés régulièrement.",
      L("💶 Valeur nominale (souvent 1 000 €)", "📅 Date d'échéance", "🎟️ Coupons = intérêts périodiques")],
    ["Le coupon se calcule ainsi : taux du coupon fois valeur nominale, divisé par le nombre de coupons par an.",
      TAG("Coupon") + F("CPN", "=", "taux × VN", "/", "nb coupons / an")],
    ["Exemple : obligation de 1000 euros, coupon de 5 pour cent, semestriel. Ça fait 25 euros tous les six mois. Et le dernier paiement : 1025 euros.",
      F("5 % × 1 000 / 2", "=", y("25 €")) + T("10 semestres · dernier flux : 25 + 1 000 = 1 025 €")],
    ["Exemple belge : en septembre 2026, le bon d'État à un an rapportait 2,75 pour cent brut, et 1,925 pour cent net après le précompte de 30 pour cent.",
      TAG("🇧🇪 Bon d'État · sept. 2026") + F("2,75 %", "×", "0,70", "=", g("1,925 % net"))],
  ], ["obligation"]),

  vid("s2b-v2", "s2b", "Zéro-coupon & rendement à l'échéance 🎯", [
    ["L'obligation zéro-coupon : aucun coupon, juste la valeur nominale à l'échéance. Ton gain, c'est l'écart entre le prix payé et la valeur nominale.",
      E("0️⃣") + B(`Zéro-${c("coupon")}`) + T("Se négocie toujours sous le pair")],
    ["Son prix : la valeur nominale divisée par un plus le rendement, puissance n.",
      F("P", "=", "VN", "/", y("(1 + YTM)ⁿ"))],
    ["Le rendement à l'échéance, YTM, c'est le taux d'actualisation qui égalise la valeur actuelle des paiements promis et le prix.",
      TAG("Yield to maturity") + F("YTM", "=", y("(VN / P)^(1/n) − 1"))],
    ["Exemple : un zéro-coupon d'un an, valeur nominale 100 000 euros, coûte 96 618 euros. Son rendement : 3,5 pour cent.",
      F("100 000 / 96 618,36", "− 1", "=", g("3,5 %"))],
    ["Règle d'or : prix et rendement évoluent en sens inverse. Rendement plus élevé, prix plus bas.",
      B(`YTM ↑ ⇔ Prix ${p("↓")}`)],
  ], ["YTM"]),

  flash("s2b-f1", "s2b", "Décote, pair ou prime : comment savoir ?",
    "Coupon <b>&lt;</b> YTM ➜ <b>décote</b> (prix &lt; VN)<br>Coupon <b>=</b> YTM ➜ <b>au pair</b><br>Coupon <b>&gt;</b> YTM ➜ <b>prime</b> (prix &gt; VN)",
    "Si le taux du coupon est inférieur au rendement, l'obligation est en décote. S'il est égal, elle est au pair. S'il est supérieur, elle est en prime."),

  vid("s2b-v3", "s2b", "Pourquoi le prix des obligations bouge 🎢", [
    ["Le coupon est fixé à l'émission et ne change plus. Mais les taux du marché, eux, bougent tout le temps. Donc le prix bouge.",
      E("🎢") + M(`Coupon ${c("fixe")} · rendement ${p("variable")}`)],
    ["Exemple : un zéro-coupon de 30 ans à 6 pour cent vaut 17,41 euros aujourd'hui. Si le rendement reste constant, son prix monte vers 100 euros à l'échéance.",
      BARS(["an 0", 17.41, "17,41"], ["an 5", 23.3, "23,30"], ["an 20", 55.84, "55,84"], ["an 30", 100, "100"]) + T(`${hl("Convergence vers le pair")} (pull to par)`)],
    ["Prix pied de coupon ou coupon couru ? Le prix coté est pied de coupon. Mais tu paies en plus les intérêts courus depuis le dernier coupon.",
      F("Coupon couru", "=", "pied de coupon", "+", y("intérêts courus")) + T("Ex. : 98,50 € coté + 1 € courus = 99,50 € payés")],
    ["La sensibilité aux taux : plus l'échéance est longue, plus le prix bouge. Une hausse de un point fait perdre 1 pour cent à une obligation d'un an… et 16 pour cent à une de 30 ans !",
      BARS(["1 an", 0.96, "−0,96 %"], ["10 ans", 7.84, "−7,84 %"], ["30 ans", 15.91, "−15,91 %"])],
    ["Et plus le coupon est élevé, moins c'est sensible. La duration combine ces deux effets.",
      TAG("Duration") + L(`Échéance longue ➜ ${p("plus sensible")}`, `Coupon élevé ➜ ${g("moins sensible")}`)],
  ], ["prix", "duration"]),

  quiz("s2b-q1", "s2b", "Obligation 10 ans, VN 1 000 $, coupon annuel 6 %, YTM 10 %. Prix à l'émission ?",
    ["1 000 $", "≈ 754,22 $", "≈ 1 245,78 $", "≈ 600 $"], 1,
    "60 × [1/0,1 × (1 − 1/1,1¹⁰)] + 1 000/1,1¹⁰ ≈ <b>754,22 $</b>. Coupon (6 %) &lt; YTM (10 %) ➜ décote ✅",
    "Obligation de 10 ans, valeur nominale 1000 dollars, coupon annuel de 6 pour cent, rendement de 10 pour cent. Quel est son prix à l'émission ?"),

  quiz("s2b-q2", "s2b", "Obligation 7 ans, coupon 9,08 %, YTM 7,30 %. Elle se négocie…",
    ["avec une décote", "au pair", "avec une prime", "impossible à dire"], 2,
    "Coupon (9,08 %) &gt; YTM (7,30 %) ➜ <b>prime</b> : le prix dépasse la valeur nominale."),

  vid("s2b-v4", "s2b", "La courbe des taux décodée 📉📈", [
    ["Le rendement d'un zéro-coupon sans risque, c'est le taux sans risque pour cette échéance. En les mettant tous ensemble, on obtient la courbe des taux zéro-coupon.",
      E("📈") + BARS(["1 an", 3.5, "3,50 %"], ["2 ans", 4, "4,00 %"], ["3 ans", 4.5, "4,50 %"], ["4 ans", 4.75, "4,75 %"])],
    ["Croissante, c'est la forme normale : les investisseurs veulent plus pour immobiliser leur argent longtemps, ou anticipent une hausse des taux.",
      TAG("Croissante ↗️") + T("La plus fréquente · économie en expansion")],
    ["Inversée : les taux courts dépassent les longs. Les investisseurs s'attendent à ce que la banque centrale baisse les taux face à un ralentissement. Elle a précédé la plupart des récessions américaines.",
      TAG("Inversée ↘️") + M(`Signal de ${p("ralentissement")} ⚠️`)],
    ["Pour évaluer une obligation à coupons, on actualise chaque flux à son propre taux. Exemple : 100, 100 et 1100 euros, aux taux de 3,5, 4 et 4,5 pour cent. Prix : 1153 euros.",
      F("100/1,035", "+", "100/1,04²", "+", "1 100/1,045³") + F("=", "96,62 + 92,46 + 963,93", "=", g("1 153 €"))],
    ["C'est la loi du prix unique : l'obligation à coupons doit coûter autant que le portefeuille de zéro-coupons qui réplique ses flux.",
      M(`Obligation à coupons = ${hl("portefeuille de zéro-coupons")}`)],
  ], ["courbe des taux"]),

  vid("s2b-v5", "s2b", "Obligations d'entreprise : promis ≠ espéré ⚠️", [
    ["Une entreprise peut faire défaut. Exemple : un zéro-coupon d'un an, valeur nominale 1000 euros, taux sans risque de 4 pour cent.",
      E("🏭") + TAG("Avant Corporation") + T("Zéro-coupon 1 an · VN 1 000 € · r_f = 4 %")],
    ["Cas 1, aucun risque : le prix est 961,54 euros, et le rendement à l'échéance, 4 pour cent.",
      TAG("Cas 1 · aucun défaut") + F("1 000 / 1,04", "=", "961,54 €") + T("YTM = rendement espéré = 4 %")],
    ["Cas 2, défaut certain, on récupère 900 euros. Prix : 900 sur 1,04, soit 865 euros. Le rendement à l'échéance grimpe à 15,56 pour cent… mais tu ne gagneras que 4 pour cent !",
      TAG("Cas 2 · défaut certain") + F("900 / 1,04", "=", "865,38 €") + VS(`YTM<br><b>15,56 %</b>`, `Espéré<br><b>4 %</b>`)],
    ["Le rendement à l'échéance utilise les paiements promis, pas ceux qu'on attend. Avec un risque de défaut, il surestime ce que tu vas vraiment gagner.",
      B(`Promis ${p("≠")} espéré`)],
    ["Les agences de notation, comme Moody's et S&P, classent les obligations. De AAA à BBB : qualité investissement. En dessous : obligations spéculatives, ou pourries.",
      VS(`✅ Investment grade<br><b>AAA ➜ BBB</b>`, `🗑️ Junk / high-yield<br><b>BB ➜ D</b>`) + T("Notation ↓ ➜ écart de crédit ↑")],
  ], ["crédit", "notation"]),

  flash("s2b-f2", "s2b", "Pourquoi les obligations de la zone euro ont divergé après 2008 ?",
    "L'euro a supprimé le risque de <b>change</b> et harmonisé le risque d'<b>inflation</b>… mais les États ne peuvent plus créer de monnaie seuls.<br><br>➜ Le <b>risque de défaut</b> devient le risque principal (Grèce 2012).",
    "L'euro a supprimé le risque de change et harmonisé l'inflation, mais les États ne peuvent plus créer de monnaie. Le risque de défaut est devenu le risque principal."),

  quiz("s2b-q3", "s2b", "Zéro-coupon 5 ans : 25 % de risque de défaut, 65 % récupérés en cas de défaut, rendement espéré exigé 6 %. Prix (VN 1 000 $) ?",
    ["≈ 747,26 $", "≈ 681,87 $", "≈ 485,73 $", "≈ 912,50 $"], 1,
    "Paiement espéré = 0,75 × 1 000 + 0,25 × 650 = 912,50 $. Prix = 912,50 / 1,06⁵ ≈ <b>681,87 $</b> (YTM ≈ 7,96 %).",
    "Zéro-coupon de 5 ans, 25 pour cent de risque de défaut, 65 pour cent récupérés en cas de défaut, rendement espéré exigé de 6 pour cent. Quel est le prix ?"),

  vid("s2b-v6", "s2b", "Les taux à terme en 50 secondes ⏩", [
    ["Un taux à terme, c'est un taux que tu fixes aujourd'hui pour un placement qui commencera dans le futur.",
      E("🔒") + B(`Taux à ${c("terme")}`) + T("Fixé aujourd'hui · placement futur")],
    ["Deux stratégies doivent rapporter pareil. A : placer 2 ans au taux à 2 ans. B : placer un an, puis un an de plus au taux à terme.",
      VS(`A<br><b>(1 + YTM₂)²</b>`, `B<br><b>(1 + YTM₁)(1 + f₂)</b>`)],
    ["D'où la formule : f n égale un plus YTM n puissance n, divisé par un plus YTM n moins un, puissance n moins un, moins un.",
      F("fₙ", "=", "(1+YTMₙ)ⁿ", "/", "(1+YTMₙ₋₁)ⁿ⁻¹", "− 1")],
    ["Exemple : 3,5 pour cent à un an, 4 pour cent à deux ans. f2 égale 1,04 au carré sur 1,035, moins un : 4,5 pour cent.",
      F("1,04² / 1,035 − 1", "=", y("4,50 %"))],
    ["Attention : un taux à terme n'est pas une prévision ! Le taux futur attendu égale le taux à terme plus une prime de risque, positive ou négative.",
      E("🔮❌") + F("taux futur attendu", "=", "f", "+", "prime de risque")],
  ], ["taux à terme"]),

  quiz("s2b-q4", "s2b", "YTM à 2 ans = 4 % et YTM à 3 ans = 4,25 %. Taux à terme f₃ ?",
    ["4,25 %", "≈ 4,75 %", "≈ 4,50 %", "≈ 8,25 %"], 1,
    "f₃ = 1,0425³ / 1,04² − 1 ≈ <b>4,75 %</b>. Courbe croissante ➜ taux à terme au-dessus des rendements.",
    "Le rendement à 2 ans est de 4 pour cent et celui à 3 ans de 4,25 pour cent. Quel est le taux à terme pour l'année 3 ?"),

  quiz("s2b-q5", "s2b", "La courbe des taux est croissante. Trois obligations à 3 ans : coupons de 0 %, 4 % et 10 %. Laquelle a le YTM le plus élevé ?",
    ["Coupon 10 %", "Coupon 4 %", "Zéro-coupon", "Elles ont le même YTM"], 2,
    "Le <b>zéro-coupon</b> : toute sa valeur arrive l'année 3, au taux le plus élevé (4,50 %). Les obligations à gros coupons reçoivent plus de flux tôt, actualisés à des taux plus bas."),
);
