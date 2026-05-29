/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Program, BlogItem, Partner, Testimonial, TeamMember, ProjectRegion, StatCard } from './types';

export const teamMembers: TeamMember[] = [
  {
    name: 'Adamou Marcelin',
    role: {
      fr: 'Fondateur & Directeur Exécutif',
      en: 'Founder & Executive Director'
    },
    bio: {
      fr: 'Ingénieur en environnement et passionné d’écologie numérique. Fondateur d’ARPE en 2016 pour mobiliser la jeunesse camerounaise face au défi climatique et préserver les forêts du bassin du Congo.',
      en: 'Environmental engineer and digital ecology advocate. Founded ARPE in 2016 to mobilize Cameroonian youth around climate action and preserve the forests of the Congo Basin.'
    },
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    name: 'Dr. Emilie Ngo Massing',
    role: {
      fr: 'Directrice des Programmes Scientifiques',
      en: 'Scientific Programs Director'
    },
    bio: {
      fr: 'Docteur en écologie forestière, experte de la faune sauvage. Elle coordonne nos projets de conservation du pangolin géant et de gouvernance locale.',
      en: 'Doctor in forest ecology, wildlife expert. Coordinates our giant pangolin conservation and local forest governance projects.'
    },
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    name: 'Takam Christian',
    role: {
      fr: 'Coordonnateur de l\'Écologie Numérique (PlanetAR)',
      en: 'Digital Ecology Coordinator (PlanetAR)'
    },
    bio: {
      fr: 'Architecte logiciel, spécialiste en technologies géospatiales. Il déploie nos systèmes de surveillance communautaire par drones et satellites.',
      en: 'Software architect and geospatial technology specialist. Deploys our drone and satellite-based community monitoring systems.'
    },
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=400'
  }
];

export const projectRegions: ProjectRegion[] = [
  {
    id: 'region-center',
    name: { fr: 'Région du Centre (Mpem et Djim)', en: 'Center Region (Mpem & Djim)' },
    lat: 4.8,
    lng: 11.6,
    mainActivities: {
      fr: ['Protection du pangolin géant', 'Patrouilles anti-braconnage', 'Restauration des savanes forestières'],
      en: ['Giant pangolin protection', 'Anti-poaching patrols', 'Forest-savannah restoration']
    },
    impactCount: '25,000 Ha'
  },
  {
    id: 'region-east',
    name: { fr: 'Région de l\'Est (Congo Belts)', en: 'East Region (Congo Belts)' },
    lat: 4.1,
    lng: 13.9,
    mainActivities: {
      fr: ['Gouvernance forestière des peuples Baka', 'Foresterie communautaire', 'Suivi satellite de l\'exploitation forestière'],
      en: ['Baka indigenous forest governance', 'Community forestry', 'Satellite monitoring of logging']
    },
    impactCount: '12 Communities'
  },
  {
    id: 'region-far-north',
    name: { fr: 'Région de l\'Extrême-Nord (Grand Nord)', en: 'Far North Region (Sahel Green)' },
    lat: 10.5,
    lng: 14.3,
    mainActivities: {
      fr: ['Reforestation contre la désertification', 'Foyers améliorés écologiques', 'Sensibilisation scolaire'],
      en: ['Reforestation to halt desertification', 'Eco-cookstoves distribution', 'School green campaigns']
    },
    impactCount: '150,000 Trees'
  },
  {
    id: 'region-littoral',
    name: { fr: 'Région du Littoral & Ouest (Mangroves)', en: 'Littoral & West (Mangroves)' },
    lat: 4.05,
    lng: 9.7,
    mainActivities: {
      fr: ['Restauration des mangroves côtières', 'Écoles Vertes', 'Incubateur d\'éco-innovateurs jeunes'],
      en: ['Coastal mangroves restoration', 'Eco-Schools', 'Youth Eco-Innovators Incubator']
    },
    impactCount: '5,000 Pupils'
  }
];

export const statCards: StatCard[] = [
  {
    id: 'stats-trees',
    value: '280,000+',
    label: { fr: 'Arbres Plantés', en: 'Trees Planted' },
    description: {
      fr: 'Reforestés dans l\'Extrême-Nord sahélien et le bassin forestier du Congo Camerounais.',
      en: 'Re-planted inside the sahelian Far-North and Cameroonian Congo Basin.'
    },
    iconName: 'TreePine'
  },
  {
    id: 'stats-pangolin',
    value: '3,200',
    label: { fr: 'Pangolins Protégés', en: 'Pangolins Protected' },
    description: {
      fr: 'Espèces préservées grâce à la cartographie intelligente et aux patrouilles communautaires.',
      en: 'Species preserved through smart mapping and community-led forest patrols.'
    },
    iconName: 'ShieldAlert'
  },
  {
    id: 'stats-communities',
    value: '45+',
    label: { fr: 'Communautés Engagées', en: 'Communities Engaged' },
    description: {
      fr: 'Bénéficiant de droits fonciers sécurisés, de formation agricole durable et de micro-projets de développement.',
      en: 'Benefiting from secured land rights, sustainable farm training, and development micro-grants.'
    },
    iconName: 'Users'
  },
  {
    id: 'stats-students',
    value: '18,500+',
    label: { fr: 'Élèves Éduqués', en: 'Students Educated' },
    description: {
      fr: 'Formés aux enjeux climatiques via les clubs d’environnement scolaires d’ARPE.',
      en: 'Trained in climate issues through ARPE’s school environmental clubs.'
    },
    iconName: 'GraduationCap'
  }
];

export const partners: Partner[] = [
  { name: 'UN ECOSOC', type: 'un', info: 'Statut Consultatif Spécial depuis 2018 | Special Consultative Status since 2018' },
  { name: 'UNFCCC', type: 'un', info: 'Organisation Observatrice Accréditée | Accredited Observer Organization' },
  { name: 'UNEP / PNUE', type: 'un', info: 'Partenaire d’Éducation et d’Action Environnementale | Environmental Education Partner' },
  { name: 'UICN / IUCN', type: 'intl', info: 'Membre actif du réseau de conservation | Active member of the conservation network' },
  { name: 'Ministère de l\'Environnement (MINEPDED/MINFOF)', type: 'state', info: 'Tutelle gouvernementale camerounaise | Partner Cameroon Ministries' },
  { name: 'Planète Urgence', type: 'intl', info: 'Partenariat stratégique de reforestation et d\'appui local | Reforestation Alliance' },
  { name: 'GEF Small Grants Programme', type: 'foundation', info: 'Soutien aux micro-initiatives communautaires | Support of local micro-initiatives' }
];

export const testimonials: Testimonial[] = [
  {
    name: 'Nnomo Amédée',
    role: { fr: 'Chef de village, Ntui', en: 'Village Chief, Ntui' },
    text: {
      fr: '« Grâce aux patrouilles d’ARPE et à l\'apprentissage des techniques agroforestières, nos jeunes ne braconnent plus. Ils sont maintenant les gardiens de notre forêt Mpem-Djim. »',
      en: '“Thanks to ARPE’s patrols and agroforestry trainings, our youth no longer poach. They are now the guardians of our Mpem-Djim forest.”'
    },
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200&h=200',
    location: 'Ntui, Cameroun'
  },
  {
    name: 'Jeanne Abena',
    role: { fr: 'Institutrice et Présidente Club Planète', en: 'Teacher & Planet Club President' },
    text: {
      fr: '« Le projet PlanetAR a révolutionné ma classe. Les enfants regardent des vidéos immersives sur la biodiversité et s\'engagent fièrement dans la plantation de la cour d\'école. »',
      en: '“The PlanetAR project revolutionized my classroom. The kids watch immersive videos about biodiversity and proudly take part in greening our school yard.”'
    },
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200',
    location: 'Yaoundé, Cameroun'
  }
];

export const programs: Program[] = [
  {
    id: 'pangolin',
    title: { fr: 'Conservation du Pangolin Géant', en: 'Giant Pangolin Conservation' },
    subtitle: { fr: 'Sauver le mammifère le plus braconné au monde', en: 'Saving the world’s most trafficked mammal' },
    summary: {
      fr: 'Patrouilles éco-citoyennes, technologies de piégeage photographique et protection des habitats critiques dans la zone de transition du Cameroun.',
      en: 'Eco-citizen forest patrols, camera trap monitoring and critical habitat protection in Cameroon’s forest-savannah transition zone.'
    },
    description: {
      fr: 'Le pangolin géant (Smutsia gigantea) est menacé d’extinction immédiate. En partenariat avec les communautés locales riveraines des parcs nationaux, ARPE a mis en place des comités de vigilance communautaires. Nous utilisons des applications de cartographie mobile pour géolocaliser les indices de présence et détruire les collets de braconniers tout en sensibilisant les marchés de gibier traditionnels.',
      en: 'The giant pangolin (Smutsia gigantea) faces imminent extinction. In partnership with communities surrounding national parks, ARPE has established community monitoring committees. We leverage open-source mobile mapping apps to geo-locate tracks, eliminate steel-wire traps, and conduct high-impact advocacy workshops in bushmeat transit hubs.'
    },
    heroImage: 'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=1200&h=600', // Forest animal theme
    category: 'biodiversity',
    objectives: {
      fr: [
        'Éliminer le braconnage du pangolin dans 5 zones pilotes clés.',
        'Former 150 patrouilleurs communautaires autonomes.',
        'Mettre en place 40 caméras de surveillance scientifiques infrarouges.'
      ],
      en: [
        'Eradicate pangolin poaching in 5 key pilot forest regions.',
        'Train and equip 150 autonomous community eco-patrollers.',
        'Deploy 40 scientific infrared camera traps to map activity.'
      ]
    },
    impactIndicators: {
      fr: [
        'Plus de 650 pièges métalliques démantelés par an.',
        'Augmentation mesurable des naissances de pangolins observées.',
        'Reconversion de 40 anciens braconniers en guides écotouristiques.'
      ],
      en: [
        'Over 650 wire traps removed and destroyed annually.',
        'Measurable increase in pangolin offspring spotted on camera.',
        'Successful transition of 40 former poachers into eco-guides.'
      ]
    },
    sdgs: [15, 13, 17],
    gallery: [
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=400&h=300',
      'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&q=80&w=400&h=300',
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=400&h=300'
    ],
    timeline: [
      {
        year: '2016',
        title: { fr: 'Premiers inventaires', en: 'Initial Inventories' },
        desc: { fr: 'Premières missions d’exploration dans la réserve de Mpem-Djim.', en: 'First exploration missions in the Mpem-Djim wildlife area.' }
      },
      {
        year: '2019',
        title: { fr: 'Caméras de Surveillance', en: 'Camera Trapping Setup' },
        desc: { fr: 'Collaboration scientifique avec les chercheurs de l’Université d’Anvers.', en: 'Scientific collaboration with Antwerp University researchers.' }
      },
      {
        year: '2023',
        title: { fr: 'Succès National', en: 'National Recognition' },
        desc: { fr: 'Adoption de notre guide communautaire sur le pangolin par le Ministère de la Faune.', en: 'Cameroon Wildlife Ministry adopts our local conservation guide.' }
      }
    ]
  },
  {
    id: 'forest-gov',
    title: { fr: 'Gouvernance Forestière et Droits Autochtones', en: 'Forest Governance & Indigenous Rights' },
    subtitle: { fr: 'Impliquer les communautés pour barrer la route aux coupes illégales', en: 'Involving communities to stop illegal logging' },
    summary: {
      fr: 'Soutien aux populations autochtones Baka de l\'Est Cameroun. Création de forêts communautaires pilotes et dénonciation légale via des alertes mobiles.',
      en: 'Supporting indigenous Baka populations of Eastern Cameroon. Creation of pilot community forests and using mobile mapping to report logging.'
    },
    description: {
      fr: 'La préservation de la forêt vierge passe par la souveraineté de ceux qui l’habitent depuis des millénaires. ARPE accompagne juridiquement et techniquement les populations autochtones de l\'Est à obtenir des concessions de Forêt Communautaire de plein droit. Nous les équipons d\'appareils GPS étanches pour cartographier de manière non-destructrice leurs arbres cultuels, leurs plans de chasse et sécuriser leurs ressources contre les exploitants abusifs.',
      en: 'The preservation of virgin rainforest relies on the empowerment of indigenous stewards. ARPE provides legal advisory and technical tools to help Baka peoples claim official Community Forest blocks. We equip local maps committees with rugged GPS devices to safely audit ancestral territories and log high-value medical trees as protection shields.'
    },
    heroImage: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=1200&h=600', // Canopy
    category: 'forest',
    objectives: {
      fr: [
        'Sécuriser 40 000 hectares de forêts gérées par les communautés.',
        'Former les chefs coutumiers aux notions de droit foncier international et chartes de l’UNPFII.',
        'Établir un cadastre forestier participatif numérisé.'
      ],
      en: [
        'Secure 40,000 hectares of community-managed forest blocks.',
        'Train tribal traditional chiefs on legal land rights and UNPFII guidelines.',
        'Produce digitised tribal maps and spatial zoning catalogs.'
      ]
    },
    impactIndicators: {
      fr: [
        '6 massifs forestiers communautaires définitivement accordés.',
        'Baisse de 70% des incursions d\'exploitants forestiers sauvages recensés.',
        'Intégration systématique des femmes autochtones dans les comités de vote foncier.'
      ],
      en: [
        '6 dedicated community forests successfully gazetted.',
        '70% reduction in illegal logging incursions in targeted zones.',
        'Mandatory integration of indigenous women in community land boards.'
      ]
    },
    sdgs: [15, 10, 16],
    gallery: [
      'https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&q=80&w=400&h=300',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=400&h=300'
    ],
    timeline: [
      {
        year: '2017',
        title: { fr: 'Immersion au cœur des Baka', en: 'Baka Integration' },
        desc: { fr: 'Installation de nos agents de liaison à Lomié pour comprendre les besoins Baka.', en: 'Deployment of ARPE field liaison in Lomié to understand ancestral needs.' }
      },
      {
        year: '2021',
        title: { fr: 'Premier Cadastre Numérique', en: 'First Digital Registry' },
        desc: { fr: 'Publication de la première carte participative à l’échelle nationale.', en: 'Public launch of our first participative map in Yaoundé.' }
      }
    ]
  },
  {
    id: 'reforestation',
    title: { fr: 'Un Million d’Arbres pour l’Extrême-Nord', en: 'Sahel Green: One Million Trees' },
    subtitle: { fr: 'Repousser le désert et recréer des barrières d’agroforesterie', en: 'Halting desertification through agroforestry barriers' },
    summary: {
      fr: 'Lutte contre l’avancée du Sahara dans le lac Tchad. Pépinières locales d’espèces indigènes résistantes comme le Neem et l’Acacia.',
      en: 'Combating Sahara advance near Lake Chad basin. Building community tree nurseries displaying resistant indigenous species like Acacia.'
    },
    description: {
      fr: 'Le Nord du Cameroun est en première ligne du changement climatique. Face à la sécheresse aiguë, ARPE co-conçoit avec les universités régionales et les groupements féministes des banques de semences locales de Moringa, Acacia senegal, et Karité. Nous créons des "ceintures écologiques villageoises" qui augmentent la rétention d’humidité, fertilisent les sols et génèrent des filières de valorisation économique non-ligneuse pour le revenu des foyers ruraux.',
      en: 'Northern Cameroon stands at the direct frontier of climate change. Faced with severe drought, ARPE co-designs native seed banks with regional universities and local women-led cooperatives, selecting Moringa, Acacia, and Shea. We create "village ecological shelterbelts" that raise soil water-table metrics, stimulate nitrogen fixation, and craft secure green non-wood economies.'
    },
    heroImage: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=1200&h=600', // Dry sun trees
    category: 'climate',
    objectives: {
      fr: [
        'Produire 250 000 plants par an dans 10 pépinières communautaires.',
        'Former 3 000 femmes rurales à la récolte durable et transformation du Moringa.',
        'Restaurer la fertilité de 1 200 hectares de terres agricoles érodées.'
      ],
      en: [
        'Produce 250,000 seedlings annually in 10 micro-nurseries.',
        'Train 3,000 rural women in climate-friendly Moringa processing.',
        'Revive organic soil structures across 1,200 hectares of farmland.'
      ]
    },
    impactIndicators: {
      fr: [
        'Survie moyenne de 85% des arbres plantés grâce à la technique hydrogel innovante.',
        'Doublement du revenu moyen des femmes participantes grâce à l\'agroforesterie.',
        'Diminution du transport d’eau longue distance dans les villages reboisés.'
      ],
      en: [
        'High 85% sapling survival average leveraging organic water retention methods.',
        'Average rural household income increase for female partners in cooperative nodes.',
        'Shorter water carriage distances via local micro-climate recharge.'
      ]
    },
    sdgs: [13, 15, 5, 8],
    gallery: [
      'https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?auto=format&fit=crop&q=80&w=400&h=300'
    ],
    timeline: [
      {
        year: '2018',
        title: { fr: 'Soutien des Chefferies', en: 'Sultans Alliances' },
        desc: { fr: 'Établissement de conventions de mise à disposition foncière avec les Lamibés locaux.', en: 'Securing multi-year community soil rights from local Traditional Sultans.' }
      },
      {
        year: '2022',
        title: { fr: 'Prix de l’Innovation Durable', en: 'Green Innovation Prize' },
        desc: { fr: 'Prix décerné par le Programme des Nations Unies de Développement de Maroua.', en: 'Awarded the Sustainable Innovation prize by UN Maroua office.' }
      }
    ]
  },
  {
    id: 'planetar',
    title: { fr: 'PlanetAR: L’Éducation Immersive', en: 'PlanetAR: Virtual Reality for Ecology' },
    subtitle: { fr: 'Amener la forêt équatoriale dans les salles de classe via le numérique', en: 'Bringing the rainforest to schools via immersive VR' },
    summary: {
      fr: 'Une révolution pédagogique : casques VR, portails d’apprentissage mobiles, jeux de simulation d’animaux pour les collèges et écoles.',
      en: 'A pedagogical teaching shift: low-cost mobile VR headsets and environmental gamification kits for African classrooms.'
    },
    description: {
      fr: 'On ne protège que ce que l’on aime, et on n’aime que ce que l’on connaît. Pour des millions de jeunes Camerounais vivant en milieu urbain, la grande forêt du Sud est un mythe distant. PlanetAR brise cette barrière physique en distribuant des kits d’apprentissage de réalité virtuelle et d’éco-design 3D dans les écoles publiques. Les élèves volent virtuellement sur la canopée, se rapprochent des gorilles et apprennent à programmer des capteurs climatiques Arduino.',
      en: 'We only protect what we know, and we only know what we can experience. For millions of urban African youth, the southern national forests are abstract myths. PlanetAR breaks this wall by shipping solar-powered VR headset kits and 3D eco-design applications to public schools. Young, digital students virtually hike the high canopy, learn animal bioscience, and build simple IoT climate loggers.'
    },
    heroImage: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=1200&h=600', // Youth tech
    category: 'education',
    objectives: {
      fr: [
        'Équiper 100 collèges pilotes de packs pédagogiques numériques d’ARPE.',
        'Informer 50 000 jeunes citadins d’ici 2027.',
        'Lancer le premier hackathon vert inter-universitaire de Yaoundé.'
      ],
      en: [
        'Equip 100 pilot public middle schools with ARPE mobile tech kits.',
        'Deliver immersive eco-knowledge to 50,000 urban students by 2027.',
        'Establish the first inter-university green computing hackathon in Yaoundé.'
      ]
    },
    impactIndicators: {
      fr: [
        '94% d’assimilation renforcée des notions climatiques mesurée chez les collégiens.',
        'Création de 42 clubs écologiques scolaires autonomes et actifs.',
        'Sélection de 3 applications écologiques conçues par des écoliers pour des investisseurs.'
      ],
      en: [
        '94% verified rise in climate science testing metrics among pilot classes.',
        'Formation of 42 student-led eco clubs initiating local tree plantings.',
        '3 school-incubated digital projects pitched to green angel pools.'
      ]
    },
    sdgs: [4, 9, 13, 17],
    gallery: [
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400&h=300'
    ],
    timeline: [
      {
        year: '2020',
        title: { fr: 'Lancement du hub mobile', en: 'Tech Caravan Launch' },
        desc: { fr: 'Lancement d\'une caravane d\'animation informatique solaire itinérante.', en: 'Inauguration of Cameroon’s first mobile solar computer science caravan.' }
      },
      {
        year: '2024',
        title: { fr: 'UNESCO Nomination', en: 'UNESCO Project Highlight' },
        desc: { fr: 'Projet cité en exemple lors de la semaine de l’Afrique de l’Ouest pour les TICE.', en: 'Highlighted as a model project for African digital education by UNESCO.' }
      }
    ]
  }
];

export const blogItems: BlogItem[] = [
  {
    id: 'blog-1',
    title: {
      fr: 'Une nouvelle nurserie de Pangolins de Mpem-Djim identifiée grâce à nos éco-gardes',
      en: 'New Giant Pangolin Breeding Site Discovered in Mpem-Djim'
    },
    summary: {
      fr: 'Une avancée herculéenne pour la recherche biologique au Cameroun. Les images captées confirment la présence d’habitats viables.',
      en: 'A historic breakthrough for ecological science in Cameroon. Infrared cameras confirm healthy active mating nests in key dense sectors.'
    },
    content: {
      fr: 'Notre équipe scientifique de terrain, dirigée par la Dr. Ngo Massing, a récupéré le contenu de 15 capteurs photo-pièges dissimulés le mois dernier. Les résultats sont formidables : deux familles entières de Pangolinsgéants ont été documentées en train de se nourrir sur des termitières ancestrales. ARPE va renforcer la zone de protection stricte en accord avec les garde-forestiers de l\'État.',
      en: 'Our dedicated scientific unit, led by Dr. Ngo Massing, successfully compiled imaging data from 15 deep-forest camera traps. The recordings are outstanding: two healthy families of Giant Pangolins were photographed foraging ancestral termite mounds, undisturbed. ARPE is already drafting legal protective buffers with state rangers.'
    },
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&q=80&w=800&h=500', // Wildlife
    date: '2026-05-24',
    category: { fr: 'La Biodiversité d\'Abord', en: 'Biodiversity Action' },
    author: 'Dr. Emilie Ngo Massing',
    type: 'news'
  },
  {
    id: 'blog-2',
    title: {
      fr: 'Rapport Annuel 2025 : Bilan Carbone et Impact Écologique',
      en: '2025 Annual Impact Report: Carbon Audits & Community Ledger'
    },
    summary: {
      fr: 'Retrouvez tous nos indicateurs vérifiés : plantation de puits carbone, taux d’insertion des minorités Baka et bilans audités.',
      en: 'Download our comprehensive metrics: verified forest carbon pools, Baka tribal insertion rates, and independent financial audits.'
    },
    content: {
      fr: 'Pour assoir notre crédibilité internationale auprès de nos bailleurs (PNUD, planètes d’urgence, agences nationales), nous mettons à disposition notre rapport certifié d’impact. En 2025, ARPE a permis de séquestrer l’équivalent de 15 400 tonnes équivalent CO2 grâce à l’agroforesterie saharienne et de structurer la gouvernance foncière de 12 villages clés.',
      en: 'To solidify our standing as an accredited partner for UN bodies, foundations, and state donors, ARPE releases its detailed and certified 2025 Annual Impact Audit. Highlights include a sequestration balance of 15,400 metric tons of CO2 equivalents through Sahelian shelterbelts and community forestry reforms.'
    },
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800&h=500', // High dense forest
    date: '2026-04-18',
    category: { fr: 'Publications d\'Impact', en: 'Performance Audits' },
    author: 'Adamou Marcelin',
    type: 'report',
    downloadUrl: '#'
  },
  {
    id: 'blog-3',
    title: {
      fr: 'Incubateur Éco-Jeunesse : Lancement de l\'Édition Numérique E-Ecolo_2026',
      en: 'Youth Eco-Incubator: Unveiling the E-Ecolo 2026 Cohort'
    },
    summary: {
      fr: 'Dix projets de start-ups écologiques camerounaises recevront notre bourse d\'incubation thématique.',
      en: 'Ten young eco-startups across Douala, Yaoundé, and Garoua rewarded with seed-funding incubation and cloud mentorship.'
    },
    content: {
      fr: 'Le département Digital Innovation d\'ARPE est heureux de dévoiler la liste des lauréats du programme E-Ecolo. De la valorisation des déchets plastiques de Douala en pavés d\'isolation thermique, aux systèmes autonomes de détection d\'incendies de forêt, notre incubateur prouve le génie créatif de la jeunesse africaine. Le projet gagnant recevra un séjour de formation en France financé par notre partenaire Planète Urgence.',
      en: 'ARPE’s Digital Innovation office is thrilled to unlock the newest cohort of our prominent E-Ecolo incubation campaign. From circular plastic upcycling initiatives in Douala thermal tiling to solar-powered forest fire sensor monitors, African youth are leading green solutions. The first place winner of this cohort earns an advanced development training slot in Europe funded by Planète Urgence.'
    },
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800&h=500', // Happy youth
    date: '2026-05-10',
    category: { fr: 'Innovation Verte', en: 'Digital Green Tech' },
    author: 'Takam Christian',
    type: 'press'
  }
];
