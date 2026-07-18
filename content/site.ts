/**
 * Contenu éditorial du site — TOUT le texte visible est centralisé ici.
 * Pour modifier le site sans toucher au code, éditez uniquement ce fichier.
 *
 * TODO client : remplacer l'email générique par une adresse professionnelle
 * (contact@psycho-assess.ga) et compléter les URL LinkedIn / Facebook réelles.
 *
 * PHOTOS — état actuel
 * Les images de public/images/ sont de vraies photographies (source : Pexels,
 * licence libre, usage commercial autorisé sans attribution). Ce ne sont PAS
 * des photos de missions Psycho-Assess ni du Gabon : elles servent de visuels
 * d'attente. Les textes alternatifs décrivent donc ce qu'on voit réellement,
 * sans affirmer qu'il s'agit du Gabon.
 * TODO client : remplacer par les photos de terrain du cabinet — les textes
 * alternatifs devront alors être réécrits pour mentionner les lieux réels.
 */

export type Cta = { label: string; href: string }

export type Img = { src: string; alt: string; caption?: string }

export type Service = {
  num: string
  /** Nom de l'icône lucide — voir components/sections/services.tsx */
  icon: 'ClipboardList' | 'Database' | 'Compass' | 'Megaphone'
  title: string
  desc: string
  image: Img
}

export type Stat = {
  value: number
  suffix: string
  display: string
  label: string
  animate: boolean
}

export type Project = {
  icon: 'Droplets' | 'GraduationCap' | 'HeartPulse' | 'Sun' | 'Coins' | 'HardHat'
  title: string
  desc: string
  /** Numéros d'ODD — voir lib/sdg.ts pour les couleurs officielles ONU */
  sdgs: number[]
  image: Img
}

export type Sector = {
  icon: string
  label: string
  image: Img
}

export const site = {
  /* ---------------------------------------------------------------- Global */
  brand: {
    name: 'Psycho-Assess',
    full: 'Psycho-Assess Consulting',
    tagline: 'Data production for sustainable development',
    location: 'Libreville · Gabon',
    founded: 2021,
  },

  nav: {
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Approche', href: '#approche' },
      { label: 'Impact', href: '#impact' },
      { label: 'Équipe', href: '#equipe' },
      { label: 'Contact', href: '#contact' },
    ] satisfies Cta[],
    cta: { label: 'Demander une étude', href: '#contact' } satisfies Cta,
  },

  /* ------------------------------------------------------------------ Hero */
  hero: {
    eyebrow: 'Études d’impact social & environnemental · Gabon',
    titleLead: 'Transformer la donnée en',
    titleAccent: 'développement durable',
    subtitle:
      'Nous produisons pour les entreprises et les administrations une base de données objective sur leur environnement physique et social — un outil d’aide à la décision pour évaluer les risques et comprendre les attentes des communautés.',
    primary: { label: 'Demander une étude', href: '#contact' } satisfies Cta,
    secondary: { label: 'Découvrir nos services', href: '#services' } satisfies Cta,
    meta: 'Fondé en 2021 · Libreville',
    badges: ['Lauréate WIA 2022', 'Registre ONU (DESA)'],
    /** Image de fond plein cadre. TODO client : photo de mission du cabinet. */
    image: {
      src: '/images/hero-foret.jpg',
      alt: 'Vue aérienne d’une rivière serpentant à travers une forêt tropicale dense',
    },
  },

  /* -------------------------------------------------------------- TrustBar */
  trust: [
    'Lauréate Women in Africa 2022',
    'Registre du Programme des Nations Unies (DESA)',
    'Aligné sur les 17 ODD',
    '+6 projets communautaires réalisés',
  ],

  /* ------------------------------------------------------- ProblemSolution */
  problemSolution: {
    eyebrow: 'Le constat',
    title: 'Sans donnée, la RSE reste une intention.',
    image: {
      src: '/images/risque-environnemental.jpg',
      alt: 'Technicien en combinaison de protection relevant des observations sur un site de déchets',
    },
    problem: {
      label: 'Le problème',
      lead: 'Les opérateurs économiques avancent à l’aveugle.',
      points: [
        'Ils manquent d’informations fiables sur les attentes sociales des communautés riveraines.',
        'Ils peinent à évaluer précisément les risques environnementaux de leurs activités.',
        'Leur politique RSE se construit sans base objective — et perd en crédibilité.',
      ],
    },
    solution: {
      label: 'Notre réponse',
      lead: 'Une chaîne complète, de l’enquête à la décision.',
      points: [
        'Des études descriptives de l’environnement physique et social, menées sur le terrain.',
        'Une base de données structurée et géoréférencée, actualisable dans le temps.',
        'Un accompagnement RSE qui transforme cette donnée en décisions et en actions.',
      ],
    },
  },

  /* -------------------------------------------------------------- Services */
  services: {
    eyebrow: 'Nos services',
    title: 'Quatre expertises, une même exigence de rigueur.',
    intro:
      'De la collecte de terrain à la valorisation de votre engagement, nous couvrons l’ensemble du cycle.',
    items: [
      {
        num: '01',
        icon: 'ClipboardList',
        title: 'Études d’impact social & environnemental',
        desc: 'Évaluation complète des effets d’un projet sur son milieu — avant sa mise en œuvre comme après, pour en mesurer les résultats réels.',
        image: {
          src: '/images/service-etudes.jpg',
          alt: 'Trois personnes en gilets de sécurité orange progressant dans une forêt',
        },
      },
      {
        num: '02',
        icon: 'Database',
        title: 'Conception d’outils d’analyse',
        desc: 'Bases de données sur mesure et cartographie géoréférencée, pensées pour rester exploitables et actualisables dans la durée.',
        image: {
          src: '/images/service-cartographie.jpg',
          alt: 'Ordinateur portable affichant une carte parcellaire, utilisé en extérieur',
        },
      },
      {
        num: '03',
        icon: 'Compass',
        title: 'Conseil en politique RSE',
        desc: 'Conception et mise en œuvre de votre politique de responsabilité sociétale, ancrée dans les réalités locales et alignée sur les ODD.',
        image: {
          src: '/images/service-rse.jpg',
          alt: 'Quatre professionnels en discussion debout dans un bureau',
        },
      },
      {
        num: '04',
        icon: 'Megaphone',
        title: 'Communication & branding',
        desc: 'Valorisation de votre image et de votre engagement RSE auprès des communautés, des autorités et de vos partenaires.',
        image: {
          src: '/images/service-communication.jpg',
          alt: 'Femmes réunies autour d’une table de travail lors d’une session d’équipe',
        },
      },
    ] satisfies Service[],
  },

  /* -------------------------------------------------------------- Approach */
  approach: {
    eyebrow: 'Notre approche',
    title: 'Trois étapes, une méthode continue.',
    intro:
      'Chaque étape alimente la suivante. La donnée collectée sur le terrain devient un actif durable pour votre organisation.',
    /** TODO client : photo d'une enquête menée par les équipes du cabinet. */
    image: {
      src: '/images/enquete-terrain.jpg',
      alt: 'Une femme prend des notes dans un carnet lors d’une session de travail collective',
      caption: 'La collecte de terrain, point de départ de chaque étude.',
    },
    steps: [
      {
        num: '01',
        title: 'Études descriptives',
        desc: 'Enquêtes de terrain auprès des communautés et relevés de l’environnement physique. Nous documentons ce qui existe, sans présupposé.',
      },
      {
        num: '02',
        title: 'Base de données',
        desc: 'Structuration et géoréférencement des données collectées. L’information devient consultable, comparable et actualisable.',
      },
      {
        num: '03',
        title: 'Politique RSE',
        desc: 'Traduction de la donnée en décisions : priorités d’action, indicateurs de suivi et mise en œuvre concrète sur le terrain.',
      },
    ],
  },

  /* ---------------------------------------------------------------- Impact */
  impact: {
    eyebrow: 'Impact · Projets réalisés',
    title: 'Des études qui deviennent des réalités de terrain.',
    intro:
      'Chaque projet contribue directement à un ou plusieurs Objectifs de Développement Durable des Nations Unies.',
    /** TODO client : photo d'un des projets d'hydraulique villageoise réalisés. */
    image: {
      src: '/images/acces-eau.jpg',
      alt: 'Des habitants remplissent des seaux et des bidons à un point d’eau communautaire',
    },
    projects: [
      {
        icon: 'Droplets',
        title: 'Hydraulique villageoise',
        desc: 'Installation de pompes hydrauliques dans les villages de Luagna, Botosso, Moundjaï et Ngatebe (région de Moanda) pour l’accès à l’eau potable.',
        sdgs: [6, 3, 10],
        image: {
          src: '/images/acces-eau.jpg',
          alt: 'Des habitants remplissent des seaux et des bidons à un point d’eau communautaire',
        },
      },
      {
        icon: 'GraduationCap',
        title: 'Éducation préscolaire',
        desc: 'Structures d’éducation et d’accueil de la petite enfance en zones rurales, là où l’offre publique est absente.',
        sdgs: [4],
        image: {
          src: '/images/projet-education.jpg',
          alt: 'Groupe d’enfants assis lors d’une activité scolaire',
        },
      },
      {
        icon: 'HeartPulse',
        title: 'Unité mobile de santé & d’action sociale',
        desc: 'SAMU Social mobile allant vers les personnes isolées, âgées, en situation de handicap et les femmes rurales.',
        sdgs: [3],
        image: {
          src: '/images/projet-sante.jpg',
          alt: 'Deux soignantes en blouse blanche examinent un homme âgé lors d’une consultation en plein air',
        },
      },
      {
        icon: 'Sun',
        title: 'Électrification rurale solaire',
        desc: 'Panneaux solaires pour les localités non raccordées au réseau électrique national.',
        sdgs: [7],
        image: {
          src: '/images/projet-solaire.jpg',
          alt: 'Panneau solaire installé sur un toit de tôle ondulée, entouré de végétation',
        },
      },
      {
        icon: 'Coins',
        title: 'Inclusion financière des femmes rurales',
        desc: 'Dispositifs de microfinance et d’autonomisation économique des femmes en milieu rural.',
        sdgs: [5, 10],
        image: {
          src: '/images/projet-inclusion.jpg',
          alt: 'Deux commerçantes derrière leur étal de farine sur un marché',
        },
      },
      {
        icon: 'HardHat',
        title: 'Formation aux métiers miniers',
        desc: 'Formation des femmes rurales dans l’Ogooué-Ivindo, le Haut-Ogooué et la Nyanga.',
        sdgs: [5, 8],
        image: {
          src: '/images/projet-mines.jpg',
          alt: 'Paroi d’une mine à ciel ouvert parcourue de pistes en lacets',
        },
      },
    ] satisfies Project[],
  },

  /* --------------------------------------------------------------- SdgGrid */
  sdg: {
    eyebrow: 'Alignement',
    title: 'Les 17 Objectifs de Développement Durable comme cadre de travail.',
    body: 'Nos études et nos projets sont systématiquement rattachés aux ODD adoptés par les Nations Unies. Ce cadre commun rend votre engagement lisible par vos partenaires, vos financeurs et les autorités — et comparable dans le temps.',
    /** ODD sur lesquels le cabinet est déjà intervenu — mis en avant dans la mosaïque */
    highlighted: [3, 4, 5, 6, 7, 8, 10],
    note: 'Objectifs déjà couverts par nos projets.',
  },

  /* ------------------------------------------------------------ Advantages */
  advantages: {
    eyebrow: 'Pourquoi nous',
    title: 'Ce qui nous distingue.',
    items: [
      {
        title: 'Ancrage communautaire',
        desc: 'Nos équipes parlent aux communautés avant de parler chiffres. Cette connaissance du terrain rend nos données justes et nos recommandations applicables.',
      },
      {
        title: 'Maîtrise des outils RSE',
        desc: 'Méthodologies d’enquête, bases de données géoréférencées et référentiels ODD : nous maîtrisons la chaîne technique de bout en bout.',
      },
      {
        title: 'Offre intégrée de communication',
        desc: 'L’étude ne s’arrête pas au rapport. Nous vous aidons à porter vos résultats auprès de vos parties prenantes.',
      },
    ],
  },

  /* --------------------------------------------------------- TargetClients */
  clients: {
    eyebrow: 'Ils nous consultent',
    title: 'Des secteurs où l’impact se mesure.',
    items: [
      {
        icon: 'Fuel',
        label: 'Pétrole & gaz',
        image: {
          src: '/images/secteur-petrole.jpg',
          alt: 'Torchères et colonnes de distillation d’une raffinerie au crépuscule',
        },
      },
      {
        icon: 'Pickaxe',
        label: 'Mines',
        image: {
          src: '/images/secteur-mines.jpg',
          alt: 'Vue aérienne des gradins et des pistes d’une mine à ciel ouvert',
        },
      },
      {
        icon: 'TreePine',
        label: 'Exploitation forestière',
        image: {
          src: '/images/secteur-foret.jpg',
          alt: 'Grumes de bois empilées en forêt',
        },
      },
      {
        icon: 'Factory',
        label: 'Industries de transformation',
        image: {
          src: '/images/secteur-industrie.jpg',
          alt: 'Ouvrier casqué de dos dans un hall industriel',
        },
      },
      {
        icon: 'Landmark',
        label: 'Administrations publiques',
        image: {
          src: '/images/secteur-administration.jpg',
          alt: 'Façade d’un bâtiment institutionnel vue en contre-plongée',
        },
      },
      {
        icon: 'HandHeart',
        label: 'ONG & associations',
        image: {
          src: '/images/secteur-ong.jpg',
          alt: 'Bénévoles préparant des colis de dons autour d’une table',
        },
      },
    ] satisfies Sector[],
  },

  /* ----------------------------------------------------------------- Stats */
  stats: {
    /** Bandeau chiffres sur image de fond. */
    image: {
      src: '/images/bandeau-canopee.jpg',
      alt: '',
    },
    /**
     * `animate: false` affiche `display` tel quel (valeur non numérique).
     * `animate: true` fait défiler le compteur de 0 jusqu'à `value`.
     */
    items: [
      { value: 2021, suffix: '', display: '2021', label: 'Année de création', animate: true },
      { value: 6, suffix: '+', display: '6+', label: 'Projets communautaires', animate: true },
      { value: 17, suffix: '', display: '17', label: 'ODD comme référentiel', animate: true },
      { value: 0, suffix: '', display: 'Plusieurs', label: 'Provinces couvertes', animate: false },
    ] satisfies Stat[],
  },

  /* ------------------------------------------------------------------ Team */
  team: {
    eyebrow: 'L’équipe',
    title: 'Trois expertises complémentaires.',
    intro:
      'Psychosociologie, géographie et droit communautaire : la combinaison nécessaire pour lire un territoire dans toutes ses dimensions.',
    /**
     * POUR AJOUTER UN PORTRAIT — une seule ligne suffit :
     * déposez le fichier dans public/images/team/ puis ajoutez à la personne
     *   photo: { src: '/images/team/avalyna.jpg', alt: 'Portrait d’Avalyna Moundziegou' },
     * Le monogramme est remplacé automatiquement. Format conseillé : portrait
     * cadré buste, ratio 4/5, 800×1000 px minimum.
     *
     * Ces portraits ne peuvent PAS être des photos de banque d'images : ces
     * personnes sont réelles et identifiables, et un visage d'emprunt sous
     * leur nom tromperait le visiteur (c'est aussi hors licence Pexels).
     */
    members: [
      {
        name: 'Avalyna Moundziegou',
        role: 'Fondatrice & Directrice Générale',
        expertise: 'Psychosociologue',
        initials: 'AM',
        photo: undefined as Img | undefined,
      },
      {
        name: 'Davy Moutsinga',
        role: 'Expert Environnemental',
        expertise: 'Géographe',
        initials: 'DM',
        photo: undefined as Img | undefined,
      },
      {
        name: 'Joannie Mahinou',
        role: 'Juriste & Experte Communautaire',
        expertise: 'Droit et relations communautaires',
        initials: 'JM',
        photo: undefined as Img | undefined,
      },
    ],
    photoNote: 'Portraits en cours de production.',
  },

  /* ----------------------------------------------------------------- About */
  about: {
    eyebrow: 'La fondatrice',
    title: 'Avalyna Moundziegou',
    lead: 'Entrepreneure gabonaise engagée, elle a fondé Psycho-Assess Consulting avec une conviction simple : une donnée objective est la première étape d’un développement réellement durable.',
    facts: [
      {
        icon: 'Building2',
        text: 'Sept années dans l’administration publique, dont Conseillère Technique du Ministre des Affaires Sociales et des Droits de la Femme.',
      },
      { icon: 'Award', text: 'Lauréate Women in Africa (WIA) 2022.' },
      {
        icon: 'GraduationCap',
        text: 'Master en Psychologie Sociale et MBA — Université de New Delhi, dans le cadre de la coopération Gabon-Inde.',
      },
    ] as const,
    /**
     * Volontairement une image de contexte, et non un portrait : mettre une
     * photo d'inconnue sous le nom de la fondatrice serait trompeur.
     * TODO client : remplacer par le portrait officiel d'Avalyna Moundziegou
     * et adapter le texte alternatif.
     */
    image: {
      src: '/images/consultation-communautaire.jpg',
      alt: 'Assemblée villageoise réunie en plein air sous un grand arbre',
      caption: 'La consultation des communautés est au cœur de la méthode.',
    },
  },

  /* ------------------------------------------------------------- ContactCta */
  contact: {
    eyebrow: 'Contact',
    title: 'Construisons un impact durable ensemble.',
    intro:
      'Parlez-nous de votre projet, de votre site d’exploitation ou de votre politique RSE. Nous revenons vers vous sous 48 heures.',
    channels: [
      {
        icon: 'Mail',
        label: 'Email',
        // TODO client : basculer sur une adresse professionnelle (contact@psycho-assess.ga)
        value: 'cpsychoassess@gmail.com',
        href: 'mailto:cpsychoassess@gmail.com',
      },
      {
        icon: 'MessageCircle',
        label: 'WhatsApp',
        value: '077 014 761',
        href: 'https://wa.me/24177014761',
      },
      {
        icon: 'Linkedin',
        label: 'LinkedIn',
        value: 'Kapy Moundziegou',
        // TODO client : remplacer par l'URL exacte du profil
        href: 'https://www.linkedin.com/search/results/all/?keywords=Kapy%20Moundziegou',
      },
      {
        icon: 'Facebook',
        label: 'Facebook',
        value: 'PsychoAssess Consulting',
        // TODO client : remplacer par l'URL exacte de la page
        href: 'https://www.facebook.com/search/top?q=PsychoAssess%20Consulting',
      },
    ] as const,
  },

  /* ---------------------------------------------------------------- Footer */
  footer: {
    tagline: 'Data production for sustainable development',
    copyright: '© 2025 Psycho-Assess Consulting. Tous droits réservés.',
  },
}
