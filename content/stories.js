/* HISTOIRES VRAIES — mini-reportages sur de vrais événements, reliés au cours.
   Chaque histoire = une vidéo + un QCM « et toi ? ». Elles sont placées à la fin du chapitre concerné. */
(() => {
  const story = (key, date, v, q) => [Object.assign(v, { story: key, date }), Object.assign(q, { story: key })];
  const src = t => T(`<span style="opacity:.6;font-size:13px">Sources : ${t}</span>`);

  const S = [
    /* ---------- S2a · Manhattan et les intérêts composés ---------- */
    ...story("manhattan", "1626", vid("hv-manhattan", "s2a", "Manhattan vendue pour 24 $ ? 🗽", [
      ["1626. Le Néerlandais Peter Minuit obtient l'île de Manhattan contre des marchandises d'une valeur de 60 florins.",
        E("🗽") + B(`Manhattan<br>= ${y("60 florins")}`)],
      ["Au dix-neuvième siècle, un historien convertit cette somme en 24 dollars. Le chiffre devient une légende : la meilleure affaire de l'histoire !",
        F("60 florins", "≈", y("24 $"))],
      ["Mais un financier pose une autre question : et si on avait placé ces 24 dollars à intérêts composés, pendant 400 ans ?",
        TAG("Intérêts composés") + F("VF", "=", "24 × (1 + r)", "^", "400")],
      ["À 6 pour cent par an : environ 318 milliards de dollars. À 8 pour cent : plus de 500000 milliards. Deux points de taux, et le résultat est multiplié par 1767 !",
        BARS(["6 %", 30, "318 Md$"], ["8 %", 100, "562 000 Md$"]) + T(`Écart de taux : 2 points · écart de valeur : ${p("×1767")}`)],
      ["La leçon : sur une longue durée, le taux compte énormément. Et en pratique, les historiens estiment que 60 florins de 1626 valent plutôt mille dollars d'aujourd'hui.",
        B(`Temps long + taux ➜ ${g("effet boule de neige")}`) + src("Wikipedia (Peter Minuit), Live Science, Britannica")],
    ], ["histoirevraie", "intérêts"]),
    quiz("hv-manhattan-q", "s2a", "Et toi ? Tu places 1 000 € à 7 % par an pendant 40 ans. Combien environ à la fin ?",
      ["≈ 3 800 €", "≈ 15 000 €", "≈ 28 000 €", "≈ 7 000 €"], 1,
      "1 000 × 1,07⁴⁰ ≈ <b>14 974 €</b>. Avec des intérêts simples, tu n'aurais que 3 800 €. Le reste, ce sont les intérêts sur les intérêts.")),

    /* ---------- S2b · Le bon d'État belge ---------- */
    ...story("bonetat", "Septembre 2023", vid("hv-bonetat", "s2b", "La ruée sur le bon d'État belge 🇧🇪", [
      ["Été 2023. Les banques belges paient presque rien sur les comptes d'épargne. Le ministre des Finances, Vincent Van Peteghem, a une idée : un bon d'État à un an.",
        E("🇧🇪") + TAG("Bon d'État · 1 an") + T("Une première en Belgique")],
      ["Le coupon : 3,30 pour cent brut. Et surtout, le précompte mobilier est réduit à 15 pour cent au lieu de 30. Rendement net : 2,81 pour cent.",
        F("3,30 %", "×", "(1 − 15 %)", "=", g("2,81 % net"))],
      ["Les économistes espéraient au moins un milliard d'euros. Résultat le 4 septembre : 21,9 milliards ! Le précédent record, en 2011, était d'environ 5,7 milliards.",
        BARS(["Espéré", 5, "1 Md€"], ["2011", 26, "5,7 Md€"], ["2023", 100, "21,9 Md€"])],
      ["Pourquoi un tel succès ? Comparer les placements, c'est comparer les rendements NETS, après impôt. Et là, le bon d'État battait les comptes d'épargne.",
        M(`On compare toujours le rendement ${hl("net")}`)],
      ["Les banques ont dû réagir et augmenter leurs taux pour ne pas perdre leurs clients. Une obligation d'État a fait bouger tout le marché de l'épargne belge.",
        B(`Concurrence ➜ ${g("taux en hausse")}`) + src("Agence fédérale de la Dette, VRT, L'Avenir")],
    ], ["histoirevraie", "obligations"]),
    quiz("hv-bonetat-q", "s2b", "Et toi ? Avec le précompte normal de 30 %, quel aurait été le rendement net du bon à 3,30 % brut ?",
      ["2,81 %", "2,31 %", "3,30 %", "1,65 %"], 1,
      "3,30 % × (1 − 30 %) = <b>2,31 %</b>. Le précompte réduit à 15 % ajoutait donc 0,5 point net : un vrai coup de pouce de l'État.")),

    /* ---------- S2b · Silicon Valley Bank ---------- */
    ...story("svb", "Mars 2023", vid("hv-svb", "s2b", "SVB : la banque tuée par… des obligations sûres 🏦", [
      ["Mars 2023. Silicon Valley Bank, la banque des start-up de la tech, pèse 209 milliards de dollars d'actifs. Seizième banque des États-Unis.",
        E("🏦") + B(`SVB · ${y("209 Md$")} d'actifs`)],
      ["Pendant la période de taux bas, elle a placé les dépôts de ses clients dans des obligations à long terme, très sûres : surtout des titres de l'État américain.",
        TAG("Le pari") + T("Dépôts ➜ obligations longues à taux bas")],
      ["Problème : en 2022, les taux remontent fortement. Et quand les taux montent, le prix des obligations existantes baisse. Plus l'échéance est longue, plus la chute est forte.",
        F("Taux ↑", "⇒", p("Prix des obligations ↓"))],
      ["Le 8 mars, SVB vend 21 milliards de titres et encaisse une perte d'environ 1,8 milliard. Panique : le lendemain, les clients tentent de retirer 42 milliards… en une seule journée.",
        BARS(["Perte", 4, "1,8 Md$"], ["Vente", 50, "21 Md$"], ["Retraits", 100, "42 Md$"])],
      ["Le 10 mars, les autorités ferment la banque. La deuxième plus grosse faillite bancaire de l'histoire américaine, causée par le risque de taux des obligations.",
        B(`Sans risque de défaut ${p("≠")} sans risque`) + src("FDIC, Fortune, NPR")],
    ], ["histoirevraie", "obligations"]),
    quiz("hv-svb-q", "s2b", "Et toi ? Une obligation zéro-coupon à 10 ans est achetée quand le taux vaut 1,5 %. Le taux passe à 4,5 %. Son prix…",
      ["Baisse d'environ 3 %", "Baisse d'environ 25 %", "Monte d'environ 25 %", "Ne bouge pas"], 1,
      "Prix : 100/1,015¹⁰ = 86,17 ➜ 100/1,045¹⁰ = 64,39, soit <b>−25 %</b>. C'est exactement le piège de SVB.")),

    /* ---------- S3b · Concorde et les coûts irrécupérables ---------- */
    ...story("concorde", "1962 – 2003", vid("hv-concorde", "s3b", "Concorde : le piège des coûts irrécupérables ✈️", [
      ["1962. La France et le Royaume-Uni signent un traité pour construire un avion supersonique : le Concorde. Budget annoncé : environ 150 à 170 millions de livres.",
        E("✈️") + TAG("Budget de départ") + B(`~${y("160 M£")}`)],
      ["Mais les coûts explosent. Au final, le projet coûte de l'ordre de 1,3 milliard de livres, et on sait vite que l'avion ne sera pas rentable.",
        BARS(["Prévu", 12, "~160 M£"], ["Réel", 100, "~1,3 Md£"])],
      ["Pourquoi continuer ? Parce qu'on a déjà tellement dépensé… Les gouvernements ne veulent pas avoir investi pour rien.",
        M(`« On a déjà trop investi pour arrêter » ${p("❌")}`)],
      ["Seulement 20 avions seront construits, et 14 voleront pour des compagnies. Le Concorde s'arrête en 2003. Les économistes parlent désormais du sophisme du Concorde.",
        TAG("Sophisme du Concorde") + T("= se laisser guider par les coûts irrécupérables")],
      ["La règle du cours : l'argent déjà dépensé est perdu quelle que soit la décision. Seuls comptent les flux FUTURS. On continue uniquement si la VAN des flux à venir est positive.",
        F("Décision", "=", g("VAN des flux futurs")) + src("BAE Systems, Hansard (Parlement britannique), Wikipedia")],
    ], ["histoirevraie", "VAN"]),
    quiz("hv-concorde-q", "s3b", "Et toi ? Ton projet a déjà coûté 8 M€. Le terminer coûte encore 3 M€ et rapportera 2 M€ (en VA). Que fais-tu ?",
      ["Je continue : 8 M€ ne doivent pas être perdus", "J'arrête : VAN du reste = −1 M€", "Je continue : le total fait 11 M€", "Impossible à dire"], 1,
      "Les 8 M€ sont <b>irrécupérables</b>. Seul le futur compte : 2 − 3 = <b>−1 M€</b> ➜ on arrête.")),

    /* ---------- S5a · Madoff et le ratio de Sharpe ---------- */
    ...story("madoff", "1999 – 2008", vid("hv-madoff", "s5a", "Madoff : des rendements trop beaux pour être vrais 🕵️", [
      ["Bernard Madoff, ancien président du Nasdaq, gère l'argent de milliers de clients. Ses fonds affichent 10 à 12 pour cent par an… quel que soit l'état du marché.",
        E("🕵️") + B(`${g("+10 à 12 %")} par an<br>chaque année`)],
      ["Presque chaque mois, le résultat se situe entre 0 et 2 pour cent. Très peu de mois négatifs. Une volatilité minuscule.",
        TAG("Trop régulier") + T("Presque chaque mois : entre 0 % et 2 %")],
      ["Un analyste, Harry Markopolos, fait le calcul : un ratio de Sharpe proche de 3. Les meilleurs gérants du monde dépassent rarement 1. Et la corrélation avec le marché : 0,06.",
        VS(`Madoff<br><b>Sharpe ≈ 3</b>`, `Marché<br><b>Sharpe &lt; 1</b>`)],
      ["Dès 2000, il alerte le gendarme de la bourse américaine, la SEC. Plusieurs fois. Personne ne le prend vraiment au sérieux.",
        M(`Alertes à la SEC : 2000, 2001, 2005… ${p("ignorées")}`)],
      ["Le 11 décembre 2008, Madoff est arrêté. Ses rendements étaient inventés : une pyramide de Ponzi d'environ 65 milliards de dollars. La leçon : un rendement élevé sans risque, ça n'existe pas.",
        B(`Rendement élevé + risque nul<br>= ${p("🚩 drapeau rouge")}`) + src("SEC (rapport OIG-509), History.com, Wikipedia")],
    ], ["histoirevraie", "Sharpe"]),
    quiz("hv-madoff-q", "s5a", "Et toi ? Un fonds promet 10,5 % par an avec 2,5 % de volatilité, quand r_f = 4 %. Son ratio de Sharpe ?",
      ["0,4", "1,0", "2,6", "4,2"], 2,
      "(10,5 % − 4 %) / 2,5 % = <b>2,6</b>. Le marché tourne plutôt autour de 0,4 : un tel chiffre doit éveiller les soupçons.")),

    /* ---------- S5b · AB InBev et la dette ---------- */
    ...story("abinbev", "2016 – 2018", vid("hv-abinbev", "s5b", "AB InBev : la bière qui avait trop de dette 🍺", [
      ["2016. AB InBev, le brasseur belge de Leuven, rachète son grand rival SABMiller pour plus de 100 milliards de dollars. Le plus gros rachat de l'histoire de la bière.",
        E("🍺") + B(`SABMiller · ${y("100+ Md$")}`)],
      ["Le rachat est financé en grande partie par de la dette. Fin 2016, la dette nette atteint environ 5,5 fois l'EBITDA, le bénéfice d'exploitation avant amortissements.",
        TAG("Levier") + F("Dette nette", "/", "EBITDA", "≈", p("5,5×"))],
      ["La dette a un avantage : les intérêts sont déductibles, c'est le bouclier fiscal. Mais trop de dette augmente le risque de difficultés financières, et les marchés s'inquiètent.",
        F("V_L", "=", "V_U", "+", g("VA(bouclier)"), "−", p("VA(détresse)"))],
      ["Le 25 octobre 2018, AB InBev coupe son dividende en deux : 1,80 euro par action au lieu de 3,60. L'action perd jusqu'à 11 pour cent dans la journée.",
        VS(`2017<br><b>3,60 €</b>`, `2018<br><b>${p("1,80 €")}</b>`)],
      ["Les environ 4 milliards de dollars économisés par an servent à rembourser la dette. C'est la théorie du compromis en direct : trouver le bon dosage entre dette et fonds propres.",
        B(`Moins de dividendes ➜ ${g("moins de dette")}`) + src("Bloomberg, Fortune, Reuters, rapport annuel AB InBev")],
    ], ["histoirevraie", "dette"]),
    quiz("hv-abinbev-q", "s5b", "Et toi ? Selon la théorie du compromis, quand faut-il arrêter de s'endetter ?",
      ["Jamais : la dette coûte moins cher", "Quand 1 € de dette en plus ajoute autant de bouclier fiscal que de coûts de détresse", "Dès qu'il y a de la dette", "Quand le BPA arrête de monter"], 1,
      "On s'endette jusqu'au point où le <b>gain fiscal marginal = le coût de détresse marginal</b>. AB InBev avait dépassé ce point.")),

    /* ---------- S6 · LTCM ---------- */
    ...story("ltcm", "1998", vid("hv-ltcm", "s6", "LTCM : quand les prix Nobel font faillite 🎓", [
      ["1997. Myron Scholes et Robert Merton reçoivent le prix Nobel d'économie pour leur méthode de valorisation des options. Oui : le Black-Scholes-Merton de ton cours !",
        E("🎓") + TAG("Nobel 1997") + B(`Black-${y("Scholes")}-${y("Merton")}`)],
      ["Tous les deux sont associés d'un fonds spéculatif, Long-Term Capital Management. Leur stratégie : des arbitrages sur de minuscules écarts de prix, avec un effet de levier énorme, d'environ 25 pour 1.",
        TAG("Levier") + F("Dette", "/", "Fonds propres", "≈", p("25"))],
      ["Août 1998 : la Russie fait défaut sur sa dette. Les écarts de prix, censés se refermer, s'élargissent au contraire. Avec un tel levier, chaque petite perte devient gigantesque.",
        E("💥") + M(`Petit écart × gros levier = ${p("énorme perte")}`)],
      ["En moins de quatre mois, LTCM perd 4,6 milliards de dollars. La banque centrale de New York réunit une quinzaine de banques, qui injectent 3,6 milliards pour éviter un krach.",
        BARS(["Perte", 100, "4,6 Md$"], ["Sauvetage", 78, "3,6 Md$"])],
      ["La leçon : un modèle peut être juste en moyenne, mais l'effet de levier ne laisse pas le temps d'attendre. L'arbitrage n'est sans risque que si tu peux tenir jusqu'à la fin.",
        B(`Modèle juste + levier ${p("= danger")}`) + src("Wikipedia, NYU Stern (Damodaran), Congressional Research Service")],
    ], ["histoirevraie", "arbitrage"]),
    quiz("hv-ltcm-q", "s6", "Et toi ? Tu as 1 M€ de fonds propres et 25 M€ de dette, investis en tout dans des actifs. Ils perdent 4 %. Tes fonds propres…",
      ["Perdent 4 %", "Perdent 25 %", "Sont entièrement perdus", "Perdent 50 %"], 2,
      "Actifs = 26 M€ ➜ perte = 4 % × 26 = 1,04 M€, plus que tes 1 M€ de fonds propres : <b>tout est perdu</b>.")),

    /* ---------- S6 · GameStop ---------- */
    ...story("gamestop", "Janvier 2021", vid("hv-gamestop", "s6", "GameStop : Reddit contre Wall Street 🎮", [
      ["Janvier 2021. GameStop, une chaîne de magasins de jeux vidéo en difficulté. Des fonds spéculatifs parient sur sa chute : ils la vendent à découvert.",
        E("🎮") + TAG("Vente à découvert") + T("Emprunter l'action, la vendre, la racheter plus tard… moins cher, espère-t-on")],
      ["Les positions courtes atteignent environ 140 pour cent des actions disponibles : certaines actions ont été prêtées et vendues à découvert plusieurs fois !",
        B(`Positions courtes ≈ ${p("140 %")}`)],
      ["Sur le forum Reddit WallStreetBets, des milliers de particuliers achètent l'action et des calls. Le cours passe d'environ 17 dollars début janvier à 347,51 dollars à la clôture du 27 janvier.",
        BARS(["Début janv.", 5, "17 $"], ["27 janv.", 100, "347,51 $"]) + T(`× ${y("20")} en trois semaines`)],
      ["Pour limiter leurs pertes, les vendeurs à découvert doivent racheter les actions… ce qui fait encore monter le prix. C'est un short squeeze. Le fonds Melvin Capital perd 53 pour cent en janvier.",
        TAG("Short squeeze") + M(`Rachats forcés ➜ prix ↑ ➜ ${p("encore des rachats")}`)],
      ["La leçon : quand tu achètes, ta perte est limitée à ta mise. Quand tu vends à découvert, comme quand tu vends un call, ta perte peut être illimitée.",
        VS(`Acheter<br><b>perte max = mise</b>`, `Vendre à découvert<br><b>perte ${p("illimitée")}</b>`) + src("Wikipedia, Wall Street Journal via S&P Global, Bloomberg")],
    ], ["histoirevraie", "options"]),
    quiz("hv-gamestop-q", "s6", "Et toi ? Tu vends à découvert une action à 20 $. Elle monte à 347,51 $. Ta perte par action ?",
      ["20 $", "327,51 $", "347,51 $", "Limitée à 20 $"], 1,
      "Tu as vendu à 20 $ et dois racheter à 347,51 $ : perte de <b>327,51 $</b> par action, plus de 16 fois ta vente initiale.")),
  ];

  // Insère chaque histoire (vidéo + QCM) à la fin de son chapitre
  const cards = window.COURSE.cards;
  for (let i = 0; i < S.length; i += 2) {
    const ch = S[i].ch;
    let at = -1; cards.forEach((c, k) => { if (c.ch === ch) at = k; });
    cards.splice(at + 1, 0, S[i], S[i + 1]);
  }
})();
