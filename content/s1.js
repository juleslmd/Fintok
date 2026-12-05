/* SEMAINE 1 — L'entreprise & les marchés financiers / Décision financière & loi du prix unique */

/* ---------- 1a · L'entreprise et les marchés financiers ---------- */
add(
  vid("s1a-v1", "s1a", "SRL, SA, SC : laquelle choisir ? 🏢", [
    ["En Belgique, depuis la réforme de 2019, il ne reste que quatre formes de base de société. Et trois d'entre elles protègent ton patrimoine privé.",
      E("🏢") + B(`Code des sociétés <span class="cyan">2019</span>`) + T(`15+ formes ➜ ${hl("4 formes")} de base`)],
    ["La SRL : la star des PME. Pas de capital minimum, il faut juste qu'il soit suffisant pour l'activité, avec un plan financier déposé chez le notaire.",
      TAG("SRL / BV") + M("La forme des PME") + L("🛡️ Responsabilité limitée à l'apport", "💶 Pas de capital minimum", "📋 Plan financier chez le notaire")],
    ["La SA : pour les grandes entreprises. Capital minimum de 61 500 euros, et c'est la seule forme qui peut être cotée en bourse.",
      TAG("SA / NV") + M(`Capital min. ${y("61 500 €")}`) + T(`📈 ${hl("Seule forme cotée")} sur Euronext Bruxelles`)],
    ["La SC, la coopérative : il faut au moins trois fondateurs et un vrai objet coopératif. Les associés entrent et sortent facilement.",
      TAG("SC / CV") + L("👥 Minimum 3 fondateurs", "🤝 Véritable objet coopératif", "🚪 Entrées / sorties faciles")],
    ["Attention au piège : dans la SNC et la société en commandite, certains associés sont responsables sans limite. Et la société simple n'a même pas de personnalité juridique.",
      E("⚠️") + L(`SNC : tous ${p("responsables sans limite")}`, `SComm : commandités ${p("sans limite")}, commanditaires limités`, "Société simple : pas de personnalité juridique")],
  ], ["droit", "belgique"]),

  vid("s1a-v2", "s1a", "Pourquoi tes dividendes sont taxés 2 fois 😤", [
    ["Une société est un contribuable distinct. Résultat : ses bénéfices sont taxés deux fois. On regarde avec cent euros de bénéfice.",
      E("😤") + B(`La ${p("double")} imposition`)],
    ["Premier coup : l'impôt des sociétés, à 25 pour cent. Il reste 75 euros de dividende brut.",
      TAG("ISoc 25 %") + F("100 €", "− 25 €", "=", y("75 €"))],
    ["Deuxième coup : le précompte mobilier de 30 pour cent sur le dividende. 30 pour cent de 75, ça fait 22 euros 50.",
      TAG("Précompte 30 %") + F("75 €", "− 22,50 €", "=", g("52,50 €"))],
    ["Au final, l'actionnaire touche 52 euros 50 sur 100. Le taux d'imposition effectif est de 47,5 pour cent !",
      B(`Taux effectif : ${p("47,5 %")}`) + BARS(["Bénéfice", 100, "100"], ["Après ISoc", 75, "75"], ["Net", 52.5, "52,5"])],
    ["Petite nuance : les petites sociétés paient 20 pour cent sur les premiers 100 000 euros, sous conditions. Et la société simple n'est pas taxée à part : ses revenus vont directement aux associés.",
      L("🏪 PME : 20 % sur les premiers 100 000 €", "👥 Société simple : taxée à l'IPP des associés")],
  ], ["fiscalité"]),

  flash("s1a-f1", "s1a", "Quelle est la seule forme de société belge avec un capital minimum ?",
    "<b>La SA / NV</b> : 61 500 €.<br><br>C'est aussi la seule forme pour les actions cotées en bourse (droit européen harmonisé).",
    "La SA, avec un capital minimum de 61 500 euros. C'est aussi la seule forme cotée en bourse."),

  quiz("s1a-q1", "s1a", "Bénéfice avant impôt 200 €, ISoc 25 %, précompte 30 %. Combien touche l'actionnaire ?",
    ["140 €", "105 €", "90 €", "150 €"], 1,
    "200 × 0,75 = 150 € brut, puis 150 × 0,70 = <b>105 €</b> net. Taux effectif 47,5 % 👍",
    "Bénéfice avant impôt de 200 euros, impôt des sociétés de 25 pour cent, précompte de 30 pour cent. Combien touche l'actionnaire ?"),

  vid("s1a-v3", "s1a", "Qui contrôle vraiment l'entreprise ? 👑", [
    ["Dans une SA, les actionnaires sont propriétaires… mais ils ne dirigent pas. Propriété et contrôle sont séparés.",
      E("👑") + B(`Propriété ≠ ${c("contrôle")}`)],
    ["La chaîne de commandement : l'assemblée générale nomme le conseil d'administration, qui fixe la stratégie et nomme le CEO.",
      L("🗳️ Assemblée générale (actionnaires)", "⬇️ Conseil d'administration", "⬇️ CEO / administrateur délégué", "⬇️ CFO, COO…")],
    ["Le directeur financier, le CFO, a trois missions. Un : investir. C'est la plus importante. Deux : financer. Trois : gérer la trésorerie.",
      TAG("Les 3 missions du CFO") + L(`1️⃣ ${hl("Investissement")} : quels projets ?`, "2️⃣ Financement : actions ou dettes ?", "3️⃣ Trésorerie : assez de liquidités ?")],
    ["Le problème d'agence : les dirigeants sont des agents des actionnaires, mais ils ont leurs propres intérêts. Et ils peuvent les faire passer en premier.",
      TAG("Problème d'agence") + M(`Dirigeants 🧑‍💼 ${p("≠")} actionnaires 💰`) + T("Solution classique : lier la rémunération au cours de l'action… sans exagérer !")],
    ["Si on récompense la hausse mais qu'on plafonne la baisse, les dirigeants prennent trop de risques. Et si la rémunération est trop liée au cours, les bons candidats s'en vont.",
      E("⚖️") + L(`Trop lié ➜ ${p("trop de risque")} pour le dirigeant`, `Hausse sans baisse ➜ ${p("risques excessifs")}`)],
  ], ["gouvernance"]),

  vid("s1a-v4", "s1a", "Comment discipliner un CEO 😈", [
    ["Les actionnaires ont plusieurs armes pour discipliner les dirigeants.",
      E("🗡️") + B("4 armes des actionnaires")],
    ["Vendre leurs actions, ce qui fait baisser le cours. Remplacer le conseil d'administration, à tout moment. Voter sur les rémunérations. Et la plus redoutable : l'offre publique hostile.",
      L("📉 Vendre les actions", "🔄 Révoquer le conseil", "💰 Voter sur la rémunération", `🦈 ${hl("OPA hostile")}`)],
    ["C'est la menace qui discipline. Exemple célèbre : en 2021, le petit fonds activiste Engine Number One a fait entrer des administrateurs pro-climat au conseil d'ExxonMobil.",
      TAG("Exemple") + M("Engine No. 1 vs ExxonMobil 🌍") + T("Mai 2021 : au moins 2 administrateurs remplacés")],
    ["Et si l'entreprise ne peut plus payer ? La faillite, c'est surtout un changement de propriété : le contrôle passe des actionnaires aux créanciers.",
      E("💥") + M(`Faillite = contrôle ➜ ${c("créanciers")}`) + T("En Belgique : d'abord la réorganisation judiciaire, sinon liquidation par un curateur.")],
    ["Enfin, qui surveille tout ça en Belgique ? Le modèle Twin Peaks depuis 2011 : la BNB pour la solidité des institutions, la FSMA pour le comportement sur les marchés.",
      TAG("Twin Peaks · 2011") + VS(`🏦 BNB<br><b>prudentiel</b>`, `👮 FSMA<br><b>comportement</b>`)],
  ], ["gouvernance", "faillite"]),

  flash("s1a-f2", "s1a", "Quelle est la définition du problème d'agence ?",
    "Les dirigeants (agents) placent <b>leur propre intérêt</b> avant celui des actionnaires qui les ont engagés.",
    "Les dirigeants placent leur propre intérêt avant celui des actionnaires qui les ont engagés."),

  quiz("s1a-q2", "s1a", "Quelle est la mission la PLUS importante du directeur financier ?",
    ["La gestion de trésorerie", "Le financement", "L'investissement", "La comptabilité"], 2,
    "L'<b>investissement</b> : décider quels projets méritent l'argent des actionnaires. C'est là que se crée la valeur."),

  vid("s1a-v5", "s1a", "La bourse expliquée en 60 secondes 📊", [
    ["Marché primaire ou secondaire ? Au primaire, l'entreprise émet de nouvelles actions, souvent lors d'une IPO : l'argent entre dans la société.",
      TAG("Marché primaire") + M("Entreprise ➜ investisseurs") + T(`💰 Les capitaux ${g("entrent dans la société")}`)],
    ["Au secondaire, les investisseurs s'échangent des actions existantes. L'entreprise ne reçoit rien !",
      TAG("Marché secondaire") + M("Investisseur ➜ investisseur") + T(`🙅 La société ${p("ne reçoit rien")}`)],
    ["Avant, il y avait le teneur de marché : il affiche un prix acheteur, le bid, et un prix vendeur, le ask. Il gagne l'écart entre les deux.",
      VS(`Bid<br><b>99 €</b><br><small>il t'achète</small>`, `Ask<br><b>101 €</b><br><small>il te vend</small>`) + T(`Écart = ${hl("bid-ask spread")} = sa rémunération`)],
    ["Aujourd'hui, tout passe par le carnet d'ordres. Un ordre à cours limité attend une contrepartie : il fournit la liquidité. Un ordre au marché s'exécute tout de suite : il prend la liquidité.",
      L(`📝 Ordre à cours limité ➜ ${g("fournit")} la liquidité`, `⚡ Ordre au marché ➜ ${p("prend")} la liquidité`)],
    ["En Europe, Bruxelles fait partie d'Euronext depuis 2000, avec un seul carnet d'ordres pour Paris, Amsterdam et Bruxelles. Et la liquidité attire la liquidité !",
      E("🇪🇺") + M("Euronext") + L("~1 700 sociétés cotées", "~110 à Bruxelles", "BEL 20 = indice de référence")],
  ], ["bourse"]),

  flash("s1a-f3", "s1a", "Ordre à cours limité vs ordre au marché ?",
    "<b>Limité</b> : quantité + prix fixés, attend dans le carnet ➜ <b>fournit</b> la liquidité.<br><br><b>Au marché</b> : s'exécute tout de suite au meilleur prix ➜ <b>prend</b> la liquidité.",
    "L'ordre à cours limité attend dans le carnet et fournit la liquidité. L'ordre au marché s'exécute tout de suite et prend la liquidité."),

  quiz("s1a-q3", "s1a", "Tu achètes des actions AB InBev en bourse à un autre investisseur. Combien reçoit AB InBev ?",
    ["Le prix payé", "Le prix moins l'écart", "Rien du tout", "Un dividende"], 2,
    "Marché <b>secondaire</b> : l'échange se fait entre investisseurs, la société n'est pas partie à la transaction."),

  quiz("s1a-q4", "s1a", "Qui supervise le comportement sur les marchés financiers en Belgique ?",
    ["La BNB", "La FSMA", "La BCE", "Euronext"], 1,
    "Modèle Twin Peaks : la <b>FSMA</b> s'occupe du comportement (marchés, sociétés cotées, abus de marché), la BNB du prudentiel."),

  flash("s1a-f4", "s1a", "Fintech : quels 3 cadres européens encadrent le secteur ?",
    "<b>PSD3 / PSR</b> : paiements, open banking<br><b>AI Act</b> : algorithmes, supervision humaine<br><b>MiCA</b> : crypto-actifs (depuis 30/12/2024)",
    "PSD3 pour les paiements, l'AI Act pour l'intelligence artificielle, et MiCA pour les crypto-actifs."),
);

/* ---------- 1b · Décision financière & loi du prix unique ---------- */
add(
  vid("s1b-v1", "s1b", "Le bijoutier qui doit choisir 💍", [
    ["Un bijoutier peut échanger 400 grammes d'argent contre 10 grammes d'or. Il le fait ou pas ?",
      E("💍") + VS(`🥈 400 g<br><b>argent</b>`, `🥇 10 g<br><b>or</b>`)],
    ["L'astuce : tout convertir en euros avec les prix de marché. L'argent vaut 1,6 euro le gramme : ça coûte 640 euros.",
      TAG("Coût") + F("400 g", "×", "1,6 €", "=", p("640 €"))],
    ["L'or vaut 115 euros le gramme : le bénéfice est de 1150 euros.",
      TAG("Bénéfice") + F("10 g", "×", "115 €", "=", g("1 150 €"))],
    ["Valeur nette : 1150 moins 640, soit plus 510 euros. On accepte !",
      B(`+510 € ➜ ${g("GO ✅")}`)],
    ["C'est le principe de valorisation : la valeur d'un actif, c'est son prix sur un marché concurrentiel. Tes goûts personnels n'y changent rien… sauf quand il n'y a pas de prix de marché unique.",
      TAG("Principe de valorisation") + M(`Valeur = ${hl("prix de marché concurrentiel")}`) + T("Bénéfices > coûts ➜ la décision crée de la valeur")],
  ], ["valorisation"]),

  vid("s1b-v2", "s1b", "Ton 1er calcul de VAN 🧮", [
    ["Tu peux investir 100 000 dollars aujourd'hui pour en recevoir 105 000 dans un an, sans risque. Le taux sans risque est de 7 pour cent. Tu fonces ?",
      E("🤑") + L("💸 Aujourd'hui : −100 000 $", "📅 Dans 1 an : +105 000 $", "🏦 Taux sans risque : 7 %")],
    ["On ramène les 105 000 dollars à aujourd'hui : on divise par 1,07. Ça donne 98 130 dollars.",
      TAG("Actualiser") + F("105 000", "/", "1,07", "=", y("98 131 $"))],
    ["La VAN, c'est la valeur actuelle des bénéfices moins celle des coûts. Ici : moins 1869 dollars. On refuse !",
      F("VAN", "=", "98 131", "−", "100 000", "=", p("−1 869 $")) + B(`${p("NON ❌")}`)],
    ["Logique : le projet rapporte 5000 dollars, alors qu'à la banque, tu en aurais 7000. Le taux d'intérêt, c'est le coût d'opportunité du capital.",
      VS(`Projet<br><b>+5 000 $</b>`, `Banque 7 %<br><b>+7 000 $</b>`) + T(`Taux d'intérêt = ${hl("coût d'opportunité")}`)],
    ["Retiens le facteur d'actualisation : un sur un plus r. À 7 pour cent, un dollar dans un an vaut 0,9346 dollar aujourd'hui.",
      TAG("Facteur d'actualisation") + F("1", "/", "(1 + r)", "=", "1/1,07", "=", y("0,9346"))],
  ], ["VAN"]),

  vid("s1b-v3", "s1b", "Vendre, réduire ou engager ? 🤯", [
    ["Tu diriges une boîte d'hébergement web. Trois options, et un taux de 10 pour cent. A : vendre pour 200 000 dollars.",
      E("🖥️") + L("A : vendre ➜ +200 000 $ aujourd'hui")],
    ["B : réduire l'activité. 100 000 aujourd'hui et 150 000 dans un an. C : engager un gestionnaire. Moins 50 000 aujourd'hui, mais 350 000 dans un an.",
      L("B : +100 000 $ puis +150 000 $", "C : −50 000 $ puis +350 000 $")],
    ["Calculons les VAN. A : 200 000. B : 100 000 plus 150 000 sur 1,1, soit 236 364. C : moins 50 000 plus 350 000 sur 1,1, soit 268 182.",
      BARS(["A", 200000, "200 000"], ["B", 236364, "236 364"], ["C", 268182, "268 182"])],
    ["Le gagnant est C ! Même si tu as besoin de cash aujourd'hui : tu empruntes sur le flux futur. La banque te prête 318 182 dollars, tu rembourses les 50 000, et il te reste 268 182.",
      B(`Option ${g("C")} 🏆`) + T("Besoin de cash ? Emprunte contre le flux futur !")],
    ["La leçon : d'abord maximiser la VAN, ensuite utiliser l'emprunt ou le prêt pour ajuster le calendrier des flux.",
      TAG("Point clé") + M(`1. ${hl("Max VAN")}<br>2. Ajuster avec prêt / emprunt`)],
  ], ["VAN"]),

  quiz("s1b-q1", "s1b", "Tu paies 500 $ aujourd'hui à une banque qui te rend 550 $ dans un an. r = 8 %. Bonne affaire ?",
    ["Oui, VA(550) = 509,26 $ > 500 $", "Non, il faut rendre plus que reçu", "Non, VA(550) = 594 $", "Indifférent"], 0,
    "550 / 1,08 = 509,26 $ > 500 $ ➜ bonne affaire.",
    "Tu paies 500 dollars aujourd'hui pour recevoir 550 dollars dans un an. Le taux est de 8 pour cent. Bonne affaire ?"),

  vid("s1b-v4", "s1b", "Les 3 règles du voyage dans le temps ⏱️", [
    ["Pour voyager dans le temps avec de l'argent, il y a trois règles. Règle numéro un : on ne compare ou n'additionne que des flux à la même date.",
      E("⏱️") + TAG("Règle 1") + M(`1 $ aujourd'hui ${p("≠")} 1 $ dans 1 an`) + T("Comme on n'additionne pas des dollars et des euros !")],
    ["Règle deux : pour avancer dans le temps, on capitalise. On multiplie par un plus r, à la puissance n.",
      TAG("Règle 2 · capitaliser ➡️") + F("VF", "=", "C", "×", y("(1 + r)ⁿ"))],
    ["Règle trois : pour reculer dans le temps, on actualise. On divise par un plus r, à la puissance n.",
      TAG("Règle 3 · actualiser ⬅️") + F("VA", "=", "C", "/", y("(1 + r)ⁿ"))],
    ["Exemple : 1000 dollars dans trois ans, à 10 pour cent. On divise par 1,331. Ça vaut 751 dollars aujourd'hui.",
      F("1 000", "/", "1,1³", "=", g("751,31 $"))],
    ["Bonus : la règle de 72. Divise 72 par le taux pour savoir en combien d'années ton argent double. À 6 pour cent : environ 12 ans.",
      TAG("Règle de 72 🎁") + F("72", "/", "6", "≈", y("12 ans")) + T("À 10 % : ≈ 7,2 ans")],
  ], ["capitalisation", "actualisation"]),

  flash("s1b-f1", "s1b", "Quelle est la formule de la VA d'une série de flux ?",
    "<b>VA = Σ Cₙ / (1 + r)ⁿ</b><br><br>On actualise chaque flux à aujourd'hui, puis on additionne (règle 1 !).",
    "La valeur actuelle est la somme de chaque flux divisé par un plus r, puissance n."),

  quiz("s1b-q2", "s1b", "Tu épargnes 1 000 $ aujourd'hui, en fin d'année 1 et en fin d'année 2. r = 10 %. Solde en fin d'année 3 ?",
    ["3 000 $", "3 310 $", "3 641 $", "3 993 $"], 2,
    "1 000×1,1³ + 1 000×1,1² + 1 000×1,1 = 1 331 + 1 210 + 1 100 = <b>3 641 $</b>",
    "Tu épargnes 1000 dollars aujourd'hui, en fin d'année 1 et en fin d'année 2, à 10 pour cent. Combien as-tu en fin d'année 3 ?"),

  quiz("s1b-q3", "s1b", "Investissement : −1 000 $ aujourd'hui, puis +500 $ pendant 3 ans. r = 10 %. VAN ?",
    ["+500 $", "+243,43 $", "+136,50 $", "−51,32 $"], 1,
    "454,55 + 413,22 + 375,66 = 1 243,43 $ ; VAN = 1 243,43 − 1 000 = <b>+243,43 $</b> ➜ on accepte.",
    "Investissement de 1000 dollars aujourd'hui, puis 500 dollars par an pendant 3 ans, à 10 pour cent. Quelle est la VAN ?"),

  vid("s1b-v5", "s1b", "L'arbitrage : de l'argent gratuit ? 🆓", [
    ["L'or se négocie à 1250 dollars l'once à New York, et 1300 à Londres, au même moment. Tu fais quoi ?",
      E("🥇") + VS(`🗽 New York<br><b>1 250 $</b>`, `💂 Londres<br><b>1 300 $</b>`)],
    ["Tu achètes à New York et tu revends à Londres. 50 dollars de profit par once, sans risque et sans mise de départ. C'est ça, un arbitrage.",
      TAG("Arbitrage") + F("1 300", "−", "1 250", "=", g("+50 $")) + T("Sans risque · sans investissement")],
    ["Mais tout le monde fait pareil : le prix monte à New York, baisse à Londres… jusqu'à ce qu'ils soient égaux.",
      E("🔁") + M(`Les prix ${c("convergent")}`)],
    ["C'est la loi du prix unique : sur des marchés concurrentiels, des actifs équivalents ont le même prix. Un marché sans arbitrage s'appelle un marché normal.",
      TAG("Loi du prix unique") + M(`Mêmes flux ➜ ${hl("même prix")}`) + T("Marché normal = aucune opportunité d'arbitrage")],
    ["Conséquence géniale : le prix d'un titre est égal à la valeur actuelle de ses flux. Une obligation qui paie 1000 dollars dans un an, à 5 pour cent, vaut 952,38 dollars.",
      F("Prix", "=", "1 000", "/", "1,05", "=", y("952,38 $"))],
  ], ["arbitrage"]),

  vid("s1b-v6", "s1b", "Exploiter une obligation mal évaluée 🕵️", [
    ["Reprenons l'obligation qui vaut 952,38 dollars. Si elle se vend à 940 dollars, elle est sous-évaluée.",
      E("🕵️") + VS(`Juste prix<br><b>952,38 $</b>`, `Marché<br><b>940 $</b>`)],
    ["Stratégie : tu empruntes 952,38 à la banque, tu achètes l'obligation à 940. Tu empoches 12,38 dollars tout de suite. Dans un an, l'obligation paie 1000, et tu rembourses la banque.",
      L("🏦 Emprunter 952,38 $", "🛒 Acheter l'obligation 940 $", `💰 Profit : ${g("+12,38 $")}`, "📅 An 1 : 1 000 $ remboursent la banque")],
    ["Si elle est surévaluée, à 970 dollars : tu la vends à découvert, tu places 952,38 à la banque, et tu gagnes 17,62 dollars.",
      TAG("Surévaluée à 970 $") + L("📉 Vendre à découvert 970 $", "🏦 Placer 952,38 $", `💰 Profit : ${g("+17,62 $")}`)],
    ["Vendre à découvert, c'est emprunter un titre que tu n'as pas, le vendre, et le rendre plus tard.",
      TAG("Vente à découvert") + T("Emprunter le titre ➜ le vendre ➜ le racheter / payer ses flux plus tard")],
    ["Et dans l'autre sens : si une obligation qui paie 1000 dollars coûte 929,80, le taux sans risque est de 7,55 pour cent. Prix et taux évoluent en sens inverse !",
      F("1 + r", "=", "1 000 / 929,80", "⇒", y("r = 7,55 %")) + T(`Prix ↑ ⇔ taux ${p("↓")}`)],
  ], ["arbitrage", "obligation"]),

  flash("s1b-f2", "s1b", "Quel est le principe de séparation ?",
    "Sur un marché normal, les transactions de titres ont une <b>VAN = 0</b>.<br><br>Donc on évalue un projet <b>indépendamment</b> de son financement.",
    "Les transactions de titres ont une VAN nulle, donc on peut évaluer un investissement séparément de la façon dont il est financé."),

  quiz("s1b-q4", "s1b", "Une obligation sans risque paie 1 000 $ dans 1 an et se vend 929,80 $. Taux sans risque ?",
    ["7,02 %", "7,55 %", "9,30 %", "5,00 %"], 1,
    "1 000 / 929,80 = 1,0755 ➜ r = <b>7,55 %</b>.",
    "Une obligation sans risque paie 1000 dollars dans un an et se vend 929 dollars 80. Quel est le taux sans risque ?"),

  vid("s1b-v7", "s1b", "Pourquoi le risque a un prix 🎲", [
    ["Deux placements. Une obligation sans risque qui paie 1100 dollars, quoi qu'il arrive. Et un indice de marché qui paie 1400 si l'économie est forte, 800 si elle est faible.",
      E("🎲") + VS(`🏦 Obligation<br><b>1 100 $</b><br><small>toujours</small>`, `📈 Indice<br><b>1 400 / 800 $</b><br><small>50 / 50</small>`)],
    ["En moyenne, l'indice paie aussi 1100. Pourtant l'obligation coûte 1000 dollars, et l'indice seulement 960. Pourquoi ?",
      M(`Même moyenne… prix ${p("plus bas")} 🤔`) + VS(`Obligation<br><b>1 000 $</b>`, `Indice<br><b>960 $</b>`)],
    ["Parce que les investisseurs ont de l'aversion au risque. Ils veulent être payés pour supporter l'incertitude.",
      TAG("Aversion au risque") + B(`Le risque, ${hl("ça se paie")} 💰`)],
    ["Le rendement attendu de l'indice : 1100 moins 960, divisé par 960, soit 14,6 pour cent. Moins le taux sans risque de 10 pour cent : la prime de risque est de 4,6 pour cent.",
      F("(1 100 − 960) / 960", "=", "14,6 %") + F("Prime", "=", "14,6 %", "−", "10 %", "=", y("4,6 %"))],
    ["Twist final : un titre qui paie dans les mauvais états de l'économie peut avoir une prime négative, comme une assurance ! Le risque ne s'évalue jamais seul, mais par rapport au marché.",
      F("rₛ", "=", "r_f", "+", y("prime de risque")) + T(`Paie quand ça va mal ➜ prime ${p("négative")} 🛟`)],
  ], ["risque"]),

  flash("s1b-f3", "s1b", "Qu'est-ce qu'un marché normal ?",
    "Un marché concurrentiel <b>sans opportunité d'arbitrage</b>.<br><br>La loi du prix unique s'y applique : titres équivalents = même prix.",
    "Un marché concurrentiel sans opportunité d'arbitrage, où la loi du prix unique s'applique."),

  quiz("s1b-q5", "s1b", "Oncle Henry te prête 5 000 $ en fin d'année 1, puis 8 000 $ en fin d'années 2, 3 et 4. r = 6 %. VA ?",
    ["29 000 $", "24 890,65 $", "26 384 $", "22 150 $"], 1,
    "4 716,98 + 7 119,97 + 6 716,95 + 6 336,75 = <b>24 890,65 $</b>. On actualise chaque flux puis on additionne.",
    "Oncle Henry te prête 5000 dollars en fin d'année 1, puis 8000 dollars en fin d'années 2, 3 et 4, à 6 pour cent. Quelle est la valeur actuelle ?"),

  quiz("s1b-q6", "s1b", "Sur un marché normal, quelle est la VAN de l'achat d'une action ?",
    ["Positive", "Négative", "Nulle", "Ça dépend du risque"], 2,
    "Prix = VA des flux, donc VAN = VA − Prix = <b>0</b>. Les transactions financières ne créent pas de valeur, seuls les vrais investissements en créent."),
);
