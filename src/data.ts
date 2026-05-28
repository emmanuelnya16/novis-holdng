import { Service, Project, Article, Partner, VideoItem, PhotoItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 'participation',
    title: 'Participation Financière',
    description: 'Prise de participation stratégique et investissement en capital pour accompagner la croissance des entreprises à fort potentiel.',
    longDescription: 'Nous investissons de manière directe dans le capital des entreprises camerounaises et régionales. Notre démarche s\'inscrit dans une vision de long terme, où nous apportons non seulement des ressources financières stables, mais également notre expertise stratégique et notre réseau d\'affaires pour transformer des PME prometteuses en leaders régionaux.',
    icon: 'Briefcase'
  },
  {
    id: 'financement',
    title: 'Financement d\'Entreprises',
    description: 'Solutions de financement flexibles et structurées, adaptées aux besoins d\'investissement et de développement des sociétés performantes.',
    longDescription: 'De la dette structurée au co-financement de projets, nous proposons des instruments financiers agiles pour soutenir le fonds de roulement, l\'acquisition d\'actifs productifs ou l\'expansion géographique. Nous analysons rigoureusement chaque dossier pour optimiser la structure de capital et garantir un développement pérenne.',
    icon: 'LineChart'
  },
  {
    id: 'maturation',
    title: 'Maturation de Projets',
    description: 'Incubation, ingénierie financière et accompagnement opérationnel complet de projets d\'envergure du stade d\'idée à la rentabilité.',
    longDescription: 'Nous transformons des opportunités de haut potentiel en projets d\'investissement bancables. Notre équipe collabore avec des promoteurs et experts pour affiner l\'ingénierie financière, sécuriser les aspects réglementaires, et consolider la viabilité technique et commerciale avant de lancer la phase de levée de fonds et d\'exécution.',
    icon: 'Cpu'
  }
];

export const VALUES = [
  {
    title: 'Confiance & Intégrité',
    description: 'La base de tout partenariat financier d\'exception. Nous agissons selon les plus hauts standards de transparence.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Expertise Éditoriale',
    description: 'Une équipe de professionnels de la finance, du droit des affaires et du management pour guider vos choix tactiques.',
    icon: 'Clock'
  },
  {
    title: 'Engagement Local',
    description: 'Ancrés à Yaoundé-Bastos, nous œuvrons pour le rayonnement du Cameroun et le renforcement des chaînes de valeur régionales.',
    icon: 'Coins'
  },
  {
    title: 'Vision Africaine',
    description: 'Persuadés que l\'avenir économique mondial se joue en Afrique, nous finançons aujourd\'hui les champions de demain.',
    icon: 'Globe'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Complexe Agro-Industriel de la Sanaga',
    category: 'participation',
    status: 'en_cours',
    sector: 'Agro-Industrie & Souveraineté Alimentaire',
    location: 'Bassin de la Sanaga, Cameroun',
    description: 'Modernisation des infrastructures de transformation de céréales et optimisation des circuits d\'approvisionnement agricoles locaux.',
    longDescription: 'Ce projet d\'envergure vise à réduire l\'importation de matières premières au Cameroun en renforçant l\'autosuffisance. NOVIS Holding participe au capital à hauteur de 35% pour financer l\'acquisition de lignes de traitement de dernière génération, bénéficiant à plus de 500 coopératives agricoles.',
    maturity: 75,
    date: 'Janvier 2026',
    image: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'proj-2',
    title: 'Centrale Solaire Autonome de Garoua',
    category: 'financement',
    status: 'termine',
    sector: 'Énergies Renouvelables',
    location: 'Garoua, Nord Cameroun',
    description: 'Déploiement d\'une centrale photovoltaïque hybride pour alimenter les zones logistiques et de stockage frigorifique.',
    longDescription: 'Co-financé à hauteur de 40%, cette installation fournit désormais une énergie verte continue à un pôle agro-logistique stratégique dans le Nord. Cela permet de diminuer de 65% l\'empreinte carbone du site et de stabiliser le réseau électrique local.',
    maturity: 100,
    date: 'Mars 2026',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'proj-3',
    title: 'Hub de Mobilité Urbaine et Logistique Bastos',
    category: 'maturation',
    status: 'en_cours',
    sector: 'Infrastructures & Transport Vert',
    location: 'Yaoundé-Bastos, Cameroun',
    description: 'Conception et structuration financière d\'un plateforme logistique de livraison du dernier kilomètre décarbonée.',
    longDescription: 'Ce projet innovant repense la logistique intra-urbaine à Yaoundé en introduisant des véhicules légers électriques de livraison pour désengorger le quartier de Bastos. NOVIS Holding mène la phase complète de maturation : études d\'impact, modélisation financière, et démarches d\'autorisation publique.',
    maturity: 45,
    date: 'Mai 2026',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'proj-4',
    title: 'Éco-Résidence & Matériaux Innovants Yaoundé',
    category: 'participation',
    status: 'en_cours',
    sector: 'Construction Logement Durable',
    location: 'Yaoundé, Cameroun',
    description: 'Developpement d\'appartements résidentiels premium certifiés écologiques utilisant des briques de terre compressées.',
    longDescription: 'Projet immobilier de standing intégrant des techniques bioclimatiques pour réduire la climatisation artificielle. NOVIS apporte un soutien d\'ingénierie et une prise de participation pour positionner ce projet comme la référence immobilière durable à Yaoundé.',
    maturity: 60,
    date: 'Avril 2026',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
  }
];

export const PARTNERS: Partner[] = [
  {
    id: 'part-1',
    name: 'Société Camerounaise de Banque',
    logo: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80',
    type: 'prive',
    description: 'Partenaire financier de premier plan pour le co-financement des facilités de crédit des entreprises du portefeuille.'
  },
  {
    id: 'part-2',
    name: 'Fonds d\'Appui Vert pour l\'Afrique',
    logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80',
    type: 'international',
    description: 'Co-financeur de nos projets à forte composante de durabilité et de transition énergétique.'
  },
  {
    id: 'part-3',
    name: 'Ministère de l\'Économie, du Plan et de l\'Aménagement',
    logo: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=400&q=80',
    type: 'public',
    description: 'Interlocuteur de régulation pour l\'alignement de nos actions sur la stratégie nationale de développement SND30.'
  },
  {
    id: 'part-4',
    name: 'African Capital Alliance',
    logo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80',
    type: 'international',
    description: 'Syndication financière et co-développement de fonds d\'investissement à l\'échelle de la zone CEMAC.'
  }
];

export const ARTICLES: Article[] = [
  {
    slug: 'le-role-des-holdings-financieres-au-cameroun',
    title: 'Le rôle stratégique des holdings financières dans l\'industrialisation du Cameroun',
    category: 'finance',
    date: '25 Mai 2026',
    readingTime: '5 min',
    author: 'EGOLO EFOUDEBE Achille Thierry',
    excerpt: 'Comment les holdings financières de nouvelle génération impulsent une dynamique d\'investissement de long terme au service de la production locale et de l\'entreprenariat OHADA.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    content: `## Les Holdings : Catalysatrices d'Investissement

L'économie camerounaise, dans sa quête d'émergence à travers la stratégie nationale **SND30**, requiert un ancrage de capital fort et des prises de décision stratégiques agiles. Si le secteur bancaire traditionnel finance majoritairement le court terme, les holdings d'investissement jouent un rôle d'accélérateur pour le capital de croissance solide.

### Pourquoi les PME ont besoin de holdings stratégiques ?

Une holding comme NOVIS HOLDING CAMEROUN apporte trois atouts cruciaux :
1. **La pérennité financière** : en investissant directement en fonds propres, nous évitons d'asphyxier l'entreprise par des remboursements financiers immédiats.
2. **La gouvernance modernisée** : l'instauration de comités stratégiques structurés selon le droit OHADA sécurise la croissance de la PME.
3. **Les synergies inter-entreprises** : une holding favorise un écosystème où chaque entreprise bénéficie des réseaux commerciaux et d'expertises de l'autre.

### L'agriculture et l'agro-industrie comme clés de voûte

Le Cameroun dispose d'un bassin agricole d'une richesse exceptionnelle. Financer l'agro-industrie, c'est redonner de la souveraineté alimentaire à l'Afrique centrale et équilibrer notre balance des paiements. NOVIS Holding s'engage fermement dans cette voie à travers des investissements structurants.`
  },
  {
    slug: 'maturation-de-projets-clef-investisseurs',
    title: 'La maturation de projets : la clé de voûte pour attirer les capitaux étrangers',
    category: 'strategie',
    date: '12 Mai 2026',
    readingTime: '4 min',
    author: 'Equipe d\'Analyse NOVIS',
    excerpt: 'Pourquoi la plupart des projets en Afrique ne trouvent pas preneurs, et comment notre méthodologie de maturation transforme des concepts en actifs d\'investissement solides et conformes.',
    image: 'https://images.unsplash.com/photo-1542744173-8e18308e5488?auto=format&fit=crop&w=1200&q=80',
    content: `## Valoriser l'ingénierie financière de pointe

Il est fréquent d'entendre que les capitaux manquent en Afrique. Pourtant, la réalité est inverse : d'immenses fonds mondiaux cherchent des opportunités rentables mais se heurtent à une pénurie de projets **bancables**.

### Les étapes de la maturation selon NOVIS

Notre division de maturation structure l'incubation en quatre étapes incontournables :

1.  **L'Étude d'Impact Socio-Économique** : Garantir la conformité RSE dès la genèse.
2.  **La Structuration Juridique et Fiscale** : Assurer la parfaite sécurité sous l'égide du traité OHADA, protégeant l'investisseur et l'État.
3.  **La Modélisation Financière Avancée** : Réaliser des stress-tests de rentabilité et définir l'optimal Debt-to-Equity Ratio.
4.  **Le Pacte d'Investisseurs** : Négocier des conditions d'entrée et de sortie claires et sereines pour l'ensemble des parties prenantes.`
  },
  {
    slug: 'finance-durable-et-impact-rse',
    title: 'Finance durable : pourquoi les critères RSE redéfinissent l\'investissement africain',
    category: 'rse',
    date: '30 Avril 2026',
    readingTime: '6 min',
    author: 'EGOLO EFOUDEBE Achille Thierry',
    excerpt: 'Intégrer les dimensions sociales et environnementales n\'est plus un luxe, mais un impératif pour sécuriser des partenariats et pérenniser la rentabilité de nos actifs au Cameroun.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    content: `## Au-delà du profit : l'investissement à triple impact

Chez NOVIS HOLDING CAMEROUN, nous croyons que le rendement financier de demain est intrinsèquement lié à la santé écologique et sociale des territoires où nous opérons.

### Appliquer les critères ESG à Yaoundé

Qu'il s'agisse de logements durables ou d'énergie renouvelable, nous passons systématiquement chaque participation financière au peigne fin de notre grille de durabilité :

*   **Environnement** : Réduction carbone, gestion rationnelle de l'eau et utilisation de écomatériaux locaux (ex. brique de terre compressée).
*   **Social** : Emplois décents, couverture médicale des équipes terrain et transfert technologique vers les ingénieurs locaux.
*   **Gouvernance** : Éradication de la corruption, parité et respect absolu des engagements fiscaux de Yaoundé.`
  }
];

export const VIDEOS: VideoItem[] = [
  {
    id: 'vid-1',
    title: 'Présentation de Novis Holding Cameroun - Notre Vision',
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
    category: 'business',
    duration: '2:45'
  },
  {
    id: 'vid-2',
    title: 'L\'Impact de l\'Agro-industrie au Cameroun - Reportage Sanaga',
    thumbnail: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    category: 'rse',
    duration: '5:12'
  },
  {
    id: 'vid-3',
    title: 'Interview Achille Thierry EGOLO - Perspectives Économiques CEMAC',
    thumbnail: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    category: 'interviews',
    duration: '8:30'
  }
];

export const PHOTOS: PhotoItem[] = [
  {
    id: 'photo-1',
    title: 'Siège Social - Yaoundé Bastos',
    category: 'office',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'photo-2',
    title: 'Comité de Direction NOVIS',
    category: 'events',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'photo-3',
    title: 'Inauguration Centrale de Garoua',
    category: 'projets',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'photo-4',
    title: 'Brainstorming - Maturation Hub logistique',
    category: 'office',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'photo-5',
    title: 'Visite Terrain Agro-Sanaga',
    category: 'projets',
    image: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'photo-6',
    title: 'Conférence Partenariats Yaoundé 2026',
    category: 'events',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80'
  }
];

export const FAQS = [
  {
    q: 'Quelle est la forme juridique et le capital de NOVIS HOLDING CAMEROUN ?',
    a: 'NOVIS HOLDING CAMEROUN est une SARL régie par l\'acte uniforme OHADA relatif au droit des sociétés commerciales. Notre structure juridique est dûment enregistrée au RCCM de Yaoundé sous la référence CM-NSI-01-2026-B13-00309, dotée d\'un capital social de 100 000 FCFA issu de fonds propres d\'investisseurs fondateurs.'
  },
  {
    q: 'Où se situe exactement le siége de NOVIS ?',
    a: 'Notre siège social d\'influence internationale est stratégiquement situé à Yaoundé-Bastos, derrière l\'Ambassade de Chine. Ce pôle administratif et commercial d\'exception nous permet d\'être proches des partenaires gouvernementaux, des représentations diplomatiques et des grandes institutions financières.'
  },
  {
    q: 'Quels secteurs d\'activité ciblez-vous en priorité ?',
    a: 'Nous ciblons des infrastructures structurantes et des chaînes de valeur critiques pour l\'Afrique : l\'agro-industrie performante (souveraineté alimentaire), les infrastructures de transition énergétique (énergie solaire hybride), la logistique intelligente métropolitaine, le développement immobilier respectueux des normes d\'éco-construction et les technologies de pointe.'
  },
  {
    q: 'Comment fonctionne la division de maturation de projet ?',
    a: 'Notre service de maturation s\'adresse aux promoteurs internes et externes détenant une idée de rupture. Nous finançons et exécutons l\'ingénierie préliminaire complète : étude de marché exhaustive, validation technique d\'experts, démarches légales OHADA et élaboration d\'un plan financier ultra-crédible pour accélérer la syndication et l\'obtention de capital.'
  },
  {
    q: 'Quel est le rôle d\'EGOLO EFOUDEBE Achille Thierry au sein de la holding ?',
    a: 'M. EGOLO EFOUDEBE Achille Thierry est le gérant fondateur et l\'architecte stratégique de NOVIS HOLDING CAMEROUN SARL. Financier et gestionnaire chevronné, il pilote les investissements, structure les alliances étatiques et supervise personnellement les phases de maturation de chaque projet majeur.'
  }
];
