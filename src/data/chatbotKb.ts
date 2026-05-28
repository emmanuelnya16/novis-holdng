/**
 * ═══════════════════════════════════════════════════════════════
 * NOVIS HOLDING CAMEROUN — Base de Connaissances Chatbot
 * Fichier : chatbotKb.ts
 * Version : 1.0 — Mai 2026
 * Usage   : Importer dans le composant Chatbot
 * ═══════════════════════════════════════════════════════════════
 */

export interface KbItem {
  id: string;
  category: string;
  label: string;
  keywords: string[];
  question: string;
  answer: string;
}

export const NOVIS_KB: KbItem[] = [
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATÉGORIE 1 — PRÉSENTATION GÉNÉRALE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: "gen-01",
    category: "presentation",
    label: "Présentation",
    keywords: ["novis", "holding", "entreprise", "societe", "c'est quoi", "presentation", "qui etes-vous", "qui etes vous", "qui est", "novis holding"],
    question: "C'est quoi NOVIS HOLDING ?",
    answer: `NOVIS HOLDING CAMEROUN est une société holding à responsabilité limitée unipersonnelle, fondée en mars 2026 à Yaoundé. Elle est spécialisée dans trois grands métiers :

• La création et prise de participation financière dans des entreprises
• Le financement d'entreprises (achat, cession, gestion)
• La maturation de projets (conception, partenariats technico-financiers, exécution)

Nous opérons au Cameroun et dans tout pays, avec une vision panafricaine affirmée. Notre siège est situé à Yaoundé-Bastos, derrière l'Ambassade de Chine.`,
  },
  {
    id: "gen-02",
    category: "presentation",
    label: "Présentation",
    keywords: ["vision", "mission", "objectif", "ambition", "pourquoi", "valeur", "but"],
    question: "Quelle est la vision de NOVIS HOLDING ?",
    answer: `Notre vision est de devenir un acteur de référence du financement privé et de l'investissement en Afrique centrale. Nous croyons profondément en la capacité de l'Afrique à financer ses propres ambitions — NOVIS HOLDING se positionne comme le catalyseur de cette dynamique.

Notre mission : accompagner les entreprises et porteurs de projets camerounais et africains dans leur croissance, en apportant non seulement des capitaux mais aussi notre expertise, notre réseau et notre engagement de bout en bout.`,
  },
  {
    id: "gen-03",
    category: "presentation",
    label: "Présentation",
    keywords: ["localisation", "adresse", "siege", "ou", "bastos", "yaounde", "situer", "bureau", "bureaux"],
    question: "Où se trouve NOVIS HOLDING ?",
    answer: `Notre siège social est situé à :

📍 Yaoundé-Bastos, Derrière l'Ambassade de Chine
Yaoundé, Cameroun

Yaoundé-Bastos est le quartier diplomatique et institutionnel de la capitale — un emplacement qui reflète notre positionnement premium et notre ancrage dans les milieux d'affaires et institutionnels.`,
  },
  {
    id: "gen-04",
    category: "presentation",
    label: "Présentation",
    keywords: ["creation", "fondee", "date", "quand", "histoire", "origine", "2026", "creer"],
    question: "Quand a été créée NOVIS HOLDING ?",
    answer: `NOVIS HOLDING CAMEROUN a été officiellement immatriculée le 12 mars 2026 au Registre du Commerce et du Crédit Mobilier de Yaoundé, sous le numéro CM-NSI-01-2026-B13-00309.

C'est une entreprise jeune et moderne, créée pour répondre aux besoins croissants de financement, de participation et d'accompagnement du tissu économique africain, avec des statuts légalisés et un capital libéré de 100 000 FCFA.`,
  },
  {
    id: "gen-05",
    category: "presentation",
    label: "Présentation",
    keywords: ["valeurs", "difference", "pourquoi choisir", "avantage", "force", "confiance"],
    question: "Pourquoi choisir NOVIS HOLDING ?",
    answer: `NOVIS HOLDING se distingue par quatre piliers fondamentaux :

✅ Confiance — Engagements tenus, transparence totale, partenariat durable basé sur l'intégrité
✅ Expertise — Maîtrise des marchés africains, du droit OHADA et des mécanismes de financement
✅ Engagement — Nous accompagnons chaque projet de bout en bout, sans abandon en cours de route
✅ Vision africaine — Ancrage camerounais fort, ambition panafricaine affirmée et réseau continental

Notre gérant est lui-même investisseur et porteur de projets — il comprend vos défis de l'intérieur.`,
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATÉGORIE 2 — ACTIVITÉS ET MÉTIERS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: "act-01",
    category: "activites",
    label: "Activités",
    keywords: ["activites", "metiers", "services", "que faites-vous", "que faites vous", "domaines", "offre", "secteur", "secteurs"],
    question: "Quelles sont les activités de NOVIS ?",
    answer: `NOVIS HOLDING exerce trois grands métiers complémentaires :

1️⃣ Participation financière
Création, prise de participation, achat, cession et gestion d'entreprises. Nous entrons au capital d'entreprises à fort potentiel pour accompagner leur croissance.

2️⃣ Financement d'entreprises
Structuration et mise en œuvre de solutions de financement adaptées : financement de cycle d'exploitation, d'investissement, de croissance externe.

3️⃣ Maturation de projets
De l'idée à l'exécution : étude de faisabilité, conception, partenariats technico-financiers, structuration, exécution et exploitation de projets stratégiques.`,
  },
  {
    id: "act-02",
    category: "activites",
    label: "Activités",
    keywords: ["secteur", "industrie", "domaine", "type", "agriculture", "immobilier", "tech", "btp", "agro"],
    question: "Dans quels secteurs intervenez-vous ?",
    answer: `Nous intervenons dans une large palette de secteurs économiques :

• Immobilier résidentiel et commercial
• Agroalimentaire et agriculture
• BTP et infrastructures
• Technologie et numérique (fintech, edtech, agritech)
• Commerce et distribution
• Industrie et manufacture
• Services financiers et conseil
• Énergie et développement durable

Notre approche est sectorielle agnostique — ce qui prime, c'est la viabilité du projet et le potentiel du porteur.`,
  },
  {
    id: "act-03",
    category: "activites",
    label: "Activités",
    keywords: ["afrique", "international", "pays", "cameroun seulement", "region", "etranger", "cemac", "ohada"],
    question: "NOVIS travaille-t-elle uniquement au Cameroun ?",
    answer: `Non. NOVIS HOLDING CAMEROUN opère au Cameroun ET dans tout pays, conformément à son objet social officiel.

Basés à Yaoundé, nous avons une vision clairement panafricaine. Nous pouvons accompagner des projets dans tout l'espace OHADA (17 pays), en Afrique subsaharienne et au-delà. Notre ambition est régionale et continentale, avec Yaoundé comme base opérationnelle principale.`,
  },
  {
    id: "act-04",
    category: "activites",
    label: "Activités",
    keywords: ["maturation", "c'est quoi", "maturite", "projet embryonnaire", "faisabilite", "maturer"],
    question: "Qu'est-ce que la maturation de projets ?",
    answer: `La maturation de projets est notre métier le plus différenciant. C'est le processus qui transforme une idée ou un projet à l'état embryonnaire en une opportunité d'investissement solide et finançable.

Les étapes que nous couvrons :
• Étude de faisabilité technique et économique
• Conception détaillée du projet
• Structuration juridique et financière
• Mise en place de partenariats technico-financiers
• Planification de l'exécution
• Accompagnement jusqu'à l'exploitation

En clair : nous prenons votre projet là où il est et nous le rendons bankable.`,
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATÉGORIE 3 — INVESTISSEMENT & FINANCEMENT
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: "inv-01",
    category: "investir",
    label: "Investir / Financer",
    keywords: ["soumettre", "envoyer", "dossier", "comment", "deposer", "projet", "financement", "financer", "demande"],
    question: "Comment soumettre un projet à NOVIS ?",
    answer: `Pour soumettre votre projet à NOVIS HOLDING, voici la marche à suivre :

1. Préparez votre dossier (voir question sur les documents requis)
2. Envoyez-le par email à achilleegolo@yahoo.com
   ou par WhatsApp au +237 694 10 96 15
3. Objet de l'email : "Soumission dossier — [Nom du projet]"
4. Notre équipe accuse réception sous 48h ouvrées
5. Une réponse de recevabilité vous est donnée sous 5-7 jours

La soumission et l'analyse préliminaire sont entièrement gratuites.`,
  },
  {
    id: "inv-02",
    category: "investir",
    label: "Investir / Financer",
    keywords: ["montant", "minimum", "combien", "ticket", "taille", "petit", "grand", "maximum", "fcfa", "argent"],
    question: "Y a-t-il un montant minimum pour un financement ?",
    answer: `NOVIS HOLDING n'impose pas de montant minimum figé. Nous étudions chaque dossier selon son mérite et son potentiel, indépendamment du montant.

Cela dit, nous privilégions les projets dont le besoin de financement est clairement identifié et documenté. Que vous cherchiez un financement de démarrage, de croissance ou une participation stratégique, prenez contact avec nous pour discuter de votre situation spécifique — nous trouverons ensemble la solution adaptée.`,
  },
  {
    id: "inv-03",
    category: "investir",
    label: "Investir / Financer",
    keywords: ["participation", "capital", "actions", "parts", "entrer", "actionnaire", "prendre part"],
    question: "NOVIS prend-elle des participations dans des entreprises ?",
    answer: `Oui, la prise de participation est l'un de nos métiers fondamentaux.

Nous pouvons entrer au capital d'entreprises à fort potentiel sous plusieurs formes :
• Participation minoritaire (moins de 50% du capital)
• Participation majoritaire (plus de 50%)
• Participation à parts égales (50/50)

Au-delà du capital, nous apportons notre réseau d'affaires, notre expertise en structuration et notre accompagnement stratégique. Les termes sont négociés au cas par cas selon le contexte.`,
  },
  {
    id: "inv-04",
    category: "investir",
    label: "Investir / Financer",
    keywords: ["types", "formes", "financement", "modalites", "comment", "pret", "avance", "fonds"],
    question: "Quels types de financement proposez-vous ?",
    answer: `Selon la nature et la maturité du projet, NOVIS HOLDING peut intervenir sous plusieurs formes :

• Prise de participation au capital
• Prêt ou avance en compte courant d'associé
• Co-financement de projet (avec d'autres partenaires)
• Structuration de tours de table
• Facilitation d'accès à des partenaires financiers (banques, fonds)
• Financement de phase de maturation (pre-investissement)

Chaque solution est 100% personnalisée selon votre situation, votre secteur et vos objectifs.`,
  },
  {
    id: "inv-05",
    category: "investir",
    label: "Investir / Financer",
    keywords: ["evaluation", "criteres", "selection", "comment jugez", "decision", "choisir", "analyser"],
    question: "Comment NOVIS évalue-t-elle un projet ?",
    answer: `Notre processus d'évaluation suit une approche rigoureuse en 5 étapes :

1. Réception du dossier et analyse de recevabilité (1 semaine)
2. Étude approfondie de la faisabilité technique et financière (1-2 semaines)
3. Due diligence sur les porteurs de projet et l'équipe
4. Évaluation du marché cible, de la concurrence et du potentiel
5. Présentation devant le comité de décision et délibération

Les critères clés : viabilité économique, qualité de l'équipe dirigeante, taille du marché, différenciation, et alignement avec notre stratégie d'investissement.`,
  },
  {
    id: "inv-06",
    category: "investir",
    label: "Investir / Financer",
    keywords: ["startup", "jeune entreprise", "nouvelle", "innovation", "tech", "numerique", "start-up"],
    question: "NOVIS investit-elle dans les startups ?",
    answer: `Oui ! NOVIS HOLDING est particulièrement attentive aux startups à fort potentiel de croissance, notamment dans :

• Le numérique et la tech (fintech, edtech, healthtech)
• L'agrotech et l'agriculture intelligente
• Les services innovants à destination des PME
• L'e-commerce et la distribution digitale

L'essentiel pour une startup : un porteur de projet sérieux et déterminé, un marché clairement identifié, et un modèle économique viable ou en voie de l'être. Le stade de développement importe moins que la qualité du projet.`,
  },
  {
    id: "inv-07",
    category: "investir",
    label: "Investir / Financer",
    keywords: ["documents", "dossier", "fichiers", "pieces", "preparer", "besoin", "fournir", "envoyer", "business plan"],
    question: "Quels documents fournir pour un dossier ?",
    answer: `Pour une demande de financement ou de participation, préparez :

Documents obligatoires :
• Présentation de l'entreprise ou du projet (pitch deck ou note de synthèse)
• Business plan ou étude de faisabilité
• CV des dirigeants et principaux associés

Documents complémentaires (si disponibles) :
• États financiers des 2-3 derniers exercices
• Statuts et RCCM de l'entreprise existante
• Permis, autorisations, contrats clients existants
• Projections financières sur 3-5 ans

Un formulaire de demande standardisé peut vous être transmis sur simple demande.`,
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATÉGORIE 4 — PROJETS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: "prj-01",
    category: "projets",
    label: "Projets",
    keywords: ["projets", "portfolio", "realisations", "exemples", "cas", "references", "sanaga", "garoua", "solaire", "logistique"],
    question: "Quels projets NOVIS accompagne-t-elle ?",
    answer: `NOVIS HOLDING accompagne des projets dans des domaines variés :

• Complexe Agro-Industriel de la Sanaga (grain milling, 35% equity backing)
• Centrale Solaire Autonome de Garoua (hybride solar grid, 40% co-funding)
• Hub de Mobilité Urbaine et Logistique Bastos (last-mile metro green transport)
• Éco-Résidences & Matériaux Innovants (eco-construction)

Chaque projet est évalué selon son potentiel économique, son impact social positif et sa viabilité financière. Consultez la section "Projets" de notre site pour notre portfolio détaillé.`,
  },
  {
    id: "prj-02",
    category: "projets",
    label: "Projets",
    keywords: ["gere", "operationnel", "gerer", "management", "operations", "implique"],
    question: "NOVIS gère-t-elle les projets elle-même ?",
    answer: `NOVIS peut intervenir à différents niveaux selon le projet et l'accord avec le porteur :

• Investisseur passif — participation financière sans implication opérationnelle
• Partenaire actif de maturation — conception + mise en œuvre avec l'équipe projet
• Gestionnaire opérationnel — exploitation directe pour certains projets en propre

Le niveau d'implication est toujours défini contractuellement en accord avec le porteur de projet, dans le respect des intérêts des deux parties.`,
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATÉGORIE 5 — PARTENARIATS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: "par-01",
    category: "partenariat",
    label: "Partenariat",
    keywords: ["partenaire", "devenir", "comment", "collaborer", "travailler avec", "rejoindre"],
    question: "Comment devenir partenaire de NOVIS ?",
    answer: `Devenir partenaire de NOVIS HOLDING est simple :

1. Contactez-nous à achilleegolo@yahoo.com
2. Décrivez votre profil et secteur d'activité
3. Précisez la nature du partenariat envisagé
4. Un premier rendez-vous d'exploration est organisé sous 48h

Nous sommes ouverts à des partenariats stratégiques, commerciaux, techniques et financiers. Chaque partenariat est construit sur mesure selon les synergies identifiées.`,
  },
  {
    id: "par-02",
    category: "partenariat",
    label: "Partenariat",
    keywords: ["type", "partenaire", "cherche", "recherche", "profil", "qui", "trouver"],
    question: "Quels types de partenaires cherchez-vous ?",
    answer: `NOVIS HOLDING recherche activement des partenaires de plusieurs profils :

💼 Partenaires financiers
Fonds d'investissement, banques commerciales, family offices, investisseurs angels

🔧 Partenaires techniques
Bureaux d'études, cabinets de conseil, ingénieries, experts sectoriels

🌍 Partenaires institutionnels
BAD, Banque Mondiale, organismes de coopération, bailleurs de fonds

🤝 Partenaires commerciaux
Distributeurs, représentants sectoriels, réseaux d'affaires en Afrique

Si votre profil correspond à l'un de ces types, n'hésitez pas à nous contacter.`,
  },
  {
    id: "par-03",
    category: "partenariat",
    label: "Partenariat",
    keywords: ["institution", "internationale", "bad", "banque mondiale", "ohada", "bailleur", "beac"],
    question: "NOVIS collabore-t-elle avec des institutions internationales ?",
    answer: `Oui, et c'est un axe de développement important pour nous.

Nous sommes ouverts à la collaboration avec :
• Banque Africaine de Développement (BAD)
• Banque Mondiale et IFC
• Agences de coopération (AFD, GIZ, USAID)
• Fonds souverains africains
• Organismes sous-régionaux (CEMAC, BEAC)

Nos statuts permettent d'opérer dans tout pays et dans tout l'espace OHADA, ce qui facilite des partenariats transfrontaliers à portée régionale ou continentale.`,
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATÉGORIE 6 — STATUT LÉGAL
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: "leg-01",
    category: "legal",
    label: "Légal & statut",
    keywords: ["statut", "juridique", "forme", "sarl", "type", "legal", "lois", "unipersonnelle"],
    question: "Quel est le statut juridique de NOVIS ?",
    answer: `NOVIS HOLDING CAMEROUN est une Société à Responsabilité Limitée Unipersonnelle (SARL Unipersonnelle), code B13.

Elle est régie par :
• L'Acte Uniforme de l'OHADA relatif au droit des sociétés commerciales et du GIE
• Toutes dispositions légales et réglementaires complémentaires camerounaises
• Ses propres statuts légalisés

La responsabilité de l'associé est limitée au montant de ses apports — principe fondamental de la SARL.`,
  },
  {
    id: "leg-02",
    category: "legal",
    label: "Légal & statut",
    keywords: ["rccm", "numero", "immatriculation", "registre", "commerce", "enregistrement"],
    question: "Quel est le numéro RCCM de NOVIS ?",
    answer: `Le numéro RCCM officiel de NOVIS HOLDING CAMEROUN est :

CM-NSI-01-2026-B13-00309

La société a été immatriculée le 12 mars 2026 au Registre du Commerce et du Crédit Mobilier de Yaoundé, sous la référence d'ordre CM-NSI-B-00650 du registre d'arrivée.`,
  },
  {
    id: "leg-03",
    category: "legal",
    label: "Légal & statut",
    keywords: ["capital", "social", "fcfa", "montant", "fonds", "somme", "part"],
    question: "Quel est le capital social de NOVIS ?",
    answer: `Le capital social de NOVIS HOLDING CAMEROUN est de :

100 000 FCFA (cent mille francs CFA)

Il est divisé en 20 parts sociales d'une valeur nominale de 5 000 FCFA chacune (numérotées de 1 à 20), intégralement souscrites et libérées par M. EGOLO EFOUDEBE Achille Thierry, unique associé.`,
  },
  {
    id: "leg-04",
    category: "legal",
    label: "Légal & statut",
    keywords: ["serieux", "legal", "fiable", "vrai", "arnaque", "confiance", "legalement", "timbre"],
    question: "NOVIS est-elle une entreprise sérieuse et légale ?",
    answer: `Absolument. NOVIS HOLDING CAMEROUN est une société 100% légale :

✅ Immatriculée au RCCM : CM-NSI-01-2026-B13-00309
✅ Statuts légalisés par acte sous seing privé et enregistrés
✅ Timbre fiscal FCFA 0001500 — Ministère des Finances
✅ Régie par le droit OHADA
✅ Siège déclaré à Yaoundé-Bastos

Tous nos documents légaux (RCCM, statuts) sont disponibles sur demande pour toute vérification dans le cadre d'une due diligence partenaire.`,
  },
  {
    id: "leg-05",
    category: "legal",
    label: "Légal & statut",
    keywords: ["duree", "vie", "existence", "ans", "combien", "longtemps", "2125"],
    question: "Quelle est la durée de vie de NOVIS ?",
    answer: `NOVIS HOLDING CAMEROUN est constituée pour une durée de 99 ans, à compter du 12 mars 2026, soit jusqu'en 2125 — sauf prorogation ou dissolution anticipée décidée par l'associé unique.

Cette durée de 99 ans est la durée maximale prévue par le droit OHADA pour les sociétés commerciales, témoignant de la vocation pérenne de NOVIS HOLDING.`,
  },
  {
    id: "leg-06",
    category: "legal",
    label: "Légal & statut",
    keywords: ["exercice", "social", "comptable", "bilan", "cloture", "janvier", "decembre"],
    question: "Quel est l'exercice social de NOVIS ?",
    answer: `L'exercice social de NOVIS HOLDING CAMEROUN :

• Début : 1er janvier
• Clôture : 31 décembre de chaque année

Le premier exercice est exceptionnellement inférieur à 12 mois, débutant à la date d'immatriculation (12 mars 2026) et se terminant le 31 décembre 2026.

Les comptes sont arrêtés par le gérant et approuvés par l'associé unique dans les 6 mois suivant la clôture.`,
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATÉGORIE 7 — CONTACT
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: "cnt-01",
    category: "contact",
    label: "Contact",
    keywords: ["contact", "joindre", "appeler", "telephone", "email", "ecrire", "comment", "whatsapp", "adresse"],
    question: "Comment contacter NOVIS HOLDING ?",
    answer: `Plusieurs moyens pour nous joindre :

📞 Téléphone : +237 694 10 96 15
📞 Téléphone : +237 670 72 52 44
✉️ Email : achilleegolo@yahoo.com
💬 WhatsApp : +237 694 10 96 15
📍 Adresse : Yaoundé-Bastos, Derrière l'Ambassade de Chine, Yaoundé

Nous répondons dans les 24 à 48 heures ouvrées. WhatsApp est souvent le moyen le plus rapide pour une première prise de contact.`,
  },
  {
    id: "cnt-02",
    category: "contact",
    label: "Contact",
    keywords: ["rendez-vous", "rdv", "rencontrer", "rencontre", "visiter", "venir", "gerant", "achille"],
    question: "Peut-on avoir un rendez-vous avec le gérant ?",
    answer: `Oui, M. EGOLO EFOUDEBE Achille Thierry reçoit sur rendez-vous.

Pour prendre rendez-vous :
1. Contactez-nous au +237 694 10 96 15 (appel ou WhatsApp)
   ou par email : achilleegolo@yahoo.com
2. Précisez l'objet de votre demande
3. Un créneau vous est proposé sous 24-48h

Un premier échange téléphonique ou par visioconférence peut être organisé avant le rendez-vous physique si vous n'êtes pas à Yaoundé.`,
  },
  {
    id: "cnt-03",
    category: "contact",
    label: "Contact",
    keywords: ["whatsapp", "message", "sms", "messagerie", "rapide", "discuter"],
    question: "NOVIS est-elle disponible sur WhatsApp ?",
    answer: `Oui ! WhatsApp est notre canal de contact le plus réactif.

💬 WhatsApp : +237 694 10 96 15 ou +237 670 72 52 44

Vous pouvez l'utiliser pour :
• Une première prise de contact rapide
• L'envoi de documents préliminaires
• Des questions courtes et urgentes
• La prise de rendez-vous

Pour les demandes formelles (soumission de dossier, partenariat), privilégiez l'email.`,
  },
  {
    id: "cnt-04",
    category: "contact",
    label: "Contact",
    keywords: ["delai", "reponse", "attente", "combien", "temps", "quand", "rapide"],
    question: "Dans quel délai NOVIS répond-elle ?",
    answer: `Nos engagements de réactivité :

• Accusé de réception de tout message : sous 24h ouvrées
• Réponse à une demande d'information simple : sous 48h ouvrées
• Première réponse de recevabilité d'un dossier : sous 5-7 jours ouvrés
• Analyse complète d'un dossier de financement : 3 à 6 semaines

Pour les urgences, préférez le contact direct par téléphone ou WhatsApp.`,
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATÉGORIE 8 — ÉQUIPE & GOUVERNANCE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: "equ-01",
    category: "equipe",
    label: "Équipe",
    keywords: ["fondateur", "createur", "gerant", "directeur", "egolo", "thierry", "patron", "chef", "responsable", "achille"],
    question: "Qui est le fondateur de NOVIS ?",
    answer: `NOVIS HOLDING CAMEROUN a été fondée et est dirigée par :

M. EGOLO EFOUDEBE Achille Thierry
• Né le 14 février 1977 à Yaoundé
• Nationalité camerounaise
• Domicilié à Yaoundé-Bastos
• Associé unique et Gérant de NOVIS HOLDING
• Nommé gérant pour une durée indéterminée

Contact direct : +237 694 10 96 15 / achilleegolo@yahoo.com`,
  },
  {
    id: "equ-02",
    category: "equipe",
    label: "Équipe",
    keywords: ["equipe", "collaborateurs", "employes", "taille", "nombre", "agrandir", "recruter", "staff"],
    question: "Quelle est la taille de l'équipe NOVIS ?",
    answer: `NOVIS HOLDING est actuellement en phase de démarrage actif. La société est pilotée par son gérant fondateur, entouré de partenaires et conseillers externes selon les besoins.

Au fur et à mesure du développement de notre portefeuille, nous renforcerons notre équipe avec des experts en :
• Finance et investissement
• Droit des affaires et OHADA
• Gestion de projets
• Développement commercial et marketing

Les opportunités de collaboration (emploi, conseil, freelance) sont ouvertes — contactez-nous.`,
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATÉGORIE 9 — PROCESSUS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: "prc-01",
    category: "process",
    label: "Processus",
    keywords: ["processus", "etapes", "comment ca marche", "participation", "deroulement", "marche a suivre"],
    question: "Comment se déroule une prise de participation ?",
    answer: `Le processus de prise de participation chez NOVIS :

Étape 1 — Soumission (J)
Envoi du dossier complet par email ou WhatsApp

Étape 2 — Analyse préliminaire (J+5-7)
Recevabilité, premier feedback, questions complémentaires

Étape 3 — Due diligence (J+14-21)
Étude approfondie du projet, de l'équipe et du marché

Étape 4 — Négociation (J+25-30)
Termes de la participation, valorisation, pacte d'actionnaires

Étape 5 — Finalisation (J+35-50)
Signature des actes juridiques, déblocage des fonds

Durée totale estimée : 4 à 8 semaines selon complexité.`,
  },
  {
    id: "prc-02",
    category: "process",
    label: "Processus",
    keywords: ["apres", "suivi", "accompagnement", "post-investissement", "pendant", "support", "aide"],
    question: "NOVIS accompagne-t-elle après l'investissement ?",
    answer: `Oui, et c'est l'une de nos valeurs fondamentales.

NOVIS HOLDING ne se limite pas à l'apport financier. Notre accompagnement post-investissement comprend :

• Suivi régulier des indicateurs de performance (reporting mensuel/trimestriel)
• Participation aux décisions stratégiques (selon niveau de participation)
• Mise en réseau avec nos partenaires business
• Conseil en gestion et structuration
• Support en cas de difficulté opérationnelle
• Facilitation de nouveaux tours de financement si nécessaire

Notre succès est directement lié au vôtre — c'est pourquoi nous restons engagés sur la durée.`,
  },
  {
    id: "prc-03",
    category: "process",
    label: "Processus",
    keywords: ["frais", "cout", "commission", "gratuit", "honoraires", "payant", "analyse"],
    question: "Y a-t-il des frais pour soumettre un dossier ?",
    answer: `Non. La soumission et l'analyse préliminaire de votre dossier sont entièrement gratuites chez NOVIS HOLDING.

Aucun frais de dossier n'est exigé à l'étape d'étude ou d'analyse préliminaire.

Des honoraires ou commissions peuvent être convenus uniquement en cas de structuration d'opération complexe (montage financier multi-parties, tour de table, etc.) — ils seront toujours préalablement définis, transparents et acceptés contractuellement par les deux parties avant toute prestation.`,
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATÉGORIE 10 — FAQ GÉNÉRALE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: "faq-01",
    category: "faq",
    label: "FAQ",
    keywords: ["banque", "difference", "credit", "etablissement", "financier", "agrement", "banquiers"],
    question: "NOVIS est-elle une banque ?",
    answer: `Non, NOVIS HOLDING CAMEROUN n'est pas une banque et n'exerce pas d'activités bancaires réglementées.

Nous sommes une société holding d'investissement qui opère en complément du système bancaire traditionnel. Nous intervenons souvent là où les banques ne peuvent pas ou ne souhaitent pas intervenir — sur des projets innovants, des entreprises en croissance, ou des opportunités nécessitant un regard plus entrepreneurial.

Nous pouvons en revanche faciliter votre accès au financement bancaire grâce à notre réseau et à la préparation de dossiers solides.`,
  },
  {
    id: "faq-02",
    category: "faq",
    label: "FAQ",
    keywords: ["particulier", "consommateur", "personnel", "credit conso", "pret personnel", "conso"],
    question: "NOVIS accorde-t-elle des crédits aux particuliers ?",
    answer: `Non. NOVIS HOLDING est exclusivement une société d'investissement et de financement d'entreprises.

Nous n'accordons pas de crédits à la consommation, de prêts personnels ou de microfinance aux particuliers. Notre cœur de métier est strictement :
• Le financement de projets économiques
• La prise de participation dans des entreprises
• La maturation de projets à fort potentiel

Pour des besoins de financement personnel, nous vous orientons vers les établissements de microfinance ou les banques commerciales de Yaoundé.`,
  },
  {
    id: "faq-03",
    category: "faq",
    label: "FAQ",
    keywords: ["bureaux", "visiter", "venir", "acces", "horaires", "ouverture"],
    question: "Peut-on visiter les bureaux de NOVIS ?",
    answer: `Oui, nous vous accueillons à nos bureaux de Yaoundé-Bastos sur rendez-vous préalable.

📍 Yaoundé-Bastos, Derrière l'Ambassade de Chine

Pour prendre rendez-vous :
📞 +237 694 10 96 15 (appel ou WhatsApp)
✉️ achilleegolo@yahoo.com

Nous vous recommandons de prendre rendez-vous au moins 24h à l'avance en précisant l'objet de votre visite, afin que nous puissions préparer au mieux notre échange.`,
  },
  {
    id: "faq-04",
    category: "faq",
    label: "FAQ",
    keywords: ["resultats", "finances", "bilan", "comptes", "publication", "transparence"],
    question: "NOVIS publie-t-elle ses résultats financiers ?",
    answer: `En tant que SARL unipersonnelle, NOVIS HOLDING n'est pas soumise à l'obligation de publication publique de ses comptes annuels (contrairement aux SA cotées).

Cependant, dans le cadre d'une relation de partenariat ou de co-investissement sérieuse, des informations financières pertinentes peuvent être communiquées sous accord de confidentialité (NDA).

Nous croyons en la transparence avec nos partenaires — les informations nécessaires à votre prise de décision vous seront communiquées dans les conditions appropriées.`,
  },
  {
    id: "faq-05",
    category: "faq",
    label: "FAQ",
    keywords: ["emploi", "recrutement", "stage", "travailler", "rejoindre", "candidature", "cv"],
    question: "NOVIS recrute-t-elle ?",
    answer: `NOVIS HOLDING est en phase de développement et ouverte aux collaborations.

Nous sommes intéressés par des profils en :
• Finance, analyse financière et investissement
• Droit des affaires et OHADA
• Gestion et développement de projets
• Marketing et développement commercial
• Conseil et ingénierie selon les projets

Pour soumettre une candidature ou une proposition de collaboration (emploi, stage, freelance, conseil), contactez-nous à achilleegolo@yahoo.com avec votre CV et une note d'intérêt.`,
  },
  {
    id: "faq-06",
    category: "faq",
    label: "FAQ",
    keywords: ["ohada", "droit", "reglementation", "loi", "applicable", "juridiction", "contrat", "contrats"],
    question: "Quel droit s'applique aux contrats NOVIS ?",
    answer: `Tous les actes et contrats de NOVIS HOLDING CAMEROUN sont régis par :

• L'Acte Uniforme de l'OHADA relatif au droit des sociétés commerciales et du GIE
• Le droit camerounais applicable
• Les statuts de la société

L'OHADA (Organisation pour l'Harmonisation en Afrique du Droit des Affaires) est le cadre juridique commun à 17 pays africains, garantissant une sécurité juridique et une prévisibilité pour toutes les opérations commerciales.

En cas de litige, la juridiction compétente est celle du siège social (Yaoundé, Cameroun).`,
  },
];

export interface CategoryItem {
  id: string;
  label: string;
  icon: string;
}

export const CATEGORIES: CategoryItem[] = [
  { id: "presentation", label: "Présentation",     icon: "Building"     },
  { id: "activites",    label: "Activités",         icon: "ChartLine"   },
  { id: "investir",     label: "Investir/Financer", icon: "Cash"         },
  { id: "projets",      label: "Projets",           icon: "Rocket"       },
  { id: "partenariat",  label: "Partenariat",       icon: "Handshake"    },
  { id: "legal",        label: "Légal & statut",    icon: "ShieldCheck" },
  { id: "contact",      label: "Contact",           icon: "Phone"        },
  { id: "equipe",       label: "Équipe",            icon: "User"         },
  { id: "process",      label: "Processus",         icon: "ListCheck"   },
  { id: "faq",          label: "FAQ générale",      icon: "HelpCircle"  },
];

export const WELCOME_MESSAGE_FR = `Bonjour ! Je suis l'assistant intelligent de **NOVIS HOLDING CAMEROUN**.

Je peux répondre instantanément à toutes vos questions sur :
• Nos activités et nos 3 grands métiers
• Les modalités d'investissement et de financement
• Nos informations légales (RCCM, OHADA, Capital)
• Nos principaux projets en cours de maturation
• Comment nous contacter ou prendre rendez-vous

Choisissez une catégorie ci-dessous pour voir nos questions suggérées, ou posez directement votre question !`;

export const WELCOME_MESSAGE_EN = `Hello! I am the intelligent assistant of **NOVIS HOLDING CAMEROUN**.

I can instantly answer all your inquiries regarding:
• Our activities and 3 core operational pillars
• Investment and financing modalities
• Our legal frameworks (RCCM, OHADA, Capital)
• Our main projects undergoing maturation
• How to contact us or schedule a meeting with our Managing Director

Choose a category below to explore suggested questions, or type your custom inquiry directly!`;

/**
 * ═══════════════════════════════════════════════
 * FONCTION DE RECHERCHE — Moteur de matching
 * ═══════════════════════════════════════════════
 */
export function findBestAnswer(input: string, kb = NOVIS_KB, language: 'FR' | 'EN' = 'FR'): string {
  const txt = input.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  let bestMatch: KbItem | null = null;
  let bestScore = 0;

  for (const item of kb) {
    let score = 0;
    const allKeywords = [
      ...item.keywords,
      ...item.question.toLowerCase().split(" ").filter(w => w.length > 3)
    ];
    for (const kw of allKeywords) {
      const kwNorm = kw.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (txt.includes(kwNorm)) {
        score++;
        // Give higher weight if exact keyword match is found
        if (txt === kwNorm) score += 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  }

  // If we have a good match score, return the premeditated answer
  if (bestScore >= 1.5 && bestMatch) {
    return bestMatch.answer;
  }

  // Fallbacks by category key terms detection
  if (/rccm|immatricul|numero/.test(txt)) return kb.find(i=>i.id==="leg-02")?.answer || "";
  if (/contact|joindre|telephone|appel|whatsapp|ecrire|mail/.test(txt)) return kb.find(i=>i.id==="cnt-01")?.answer || "";
  if (/capital|fcfa|somme|parts/.test(txt)) return kb.find(i=>i.id==="leg-03")?.answer || "";
  if (/gerant|fondateur|egolo|thierry|patron|directeur|achille/.test(txt)) return kb.find(i=>i.id==="equ-01")?.answer || "";
  if (/activit|metier|service|que faite/.test(txt)) return kb.find(i=>i.id==="act-01")?.answer || "";
  if (/financ|invest|soumettre|dossier/.test(txt)) return kb.find(i=>i.id==="inv-01")?.answer || "";
  if (/projet|sanaga|garoua|solaire/.test(txt)) return kb.find(i=>i.id==="prj-01")?.answer || "";
  if (/ohada|droit|loi|juridique/.test(txt)) return kb.find(i=>i.id==="faq-06")?.answer || "";

  if (language === 'EN') {
    return `I couldn't find a precise match for your question in our official Knowledge Base. I invite you to contact NOVIS HOLDING directly:

📞 +237 694 10 96 15
✉️ achilleegolo@yahoo.com
💬 WhatsApp: +237 694 10 96 15

Our management team will get back to you within 24 to 48 business hours.`;
  }

  return `Je n'ai pas trouvé de réponse précise à votre question dans notre base de connaissances officielle. Je vous invite à contacter directement NOVIS HOLDING :

📞 +237 694 10 96 15
✉️ achilleegolo@yahoo.com
💬 WhatsApp : +237 694 10 96 15

Notre direction vous répondra sous 24 à 48 heures ouvrées.`;
}

/**
 * ═══════════════════════════════════════════════
 * QUESTIONS PAR CATÉGORIE — Pour les suggestions
 * ═══════════════════════════════════════════════
 */
export function getSuggestions(category: string, limit = 4): { id: string; question: string }[] {
  return NOVIS_KB
    .filter(item => item.category === category)
    .slice(0, limit)
    .map(item => ({ id: item.id, question: item.question }));
}
