export interface Lesson {
  id: string
  chapterId: string
  title: string
  duration: number
  objectives: string[]
  content: LessonSection[]
  videoUrl?: string
  videoDuration?: number
  videoCreator?: string
}

export interface QuizQuestion {
  question: string
  options: string[]
  correct: number
  explanation?: string
}

export interface LessonSection {
  type: 'text' | 'definition' | 'theorem' | 'property' | 'formula' | 'example' | 'realworld' | 'method' | 'warning' | 'tip' | 'list' | 'quiz' | 'errors'
  title?: string
  content?: string | string[]
  math?: string
  quizType?: 'pre' | 'post'
  questions?: QuizQuestion[]
}

export const chapters = [
  { id: 'matiere', name: 'Organisation et transformations de la matière', color: 'primary' },
  { id: 'mouvements', name: 'Mouvements et interactions', color: 'teal' },
  { id: 'energie', name: 'L\'énergie et ses conversions', color: 'amber' },
  { id: 'signaux', name: 'Des signaux pour observer et communiquer', color: 'purple' },
]

export const lessons: Lesson[] = [
  // ============= MATIÈRE =============
  {
    id: '1',
    chapterId: 'matiere',
    title: 'Structure de l\'atome',
    duration: 20,
    objectives: [
      'Connaître la structure de l\'atome',
      'Identifier protons, neutrons et électrons',
      'Comprendre la notation symbolique'
    ],
    content: [
      {
        type: 'definition',
        title: 'L\'atome',
        content: 'L\'atome est la plus petite particule de matière qui conserve les propriétés d\'un élément chimique. Il est constitué d\'un noyau central entouré d\'électrons.'
      },
      {
        type: 'property',
        title: 'Composition du noyau',
        content: [
          'Protons : particules chargées positivement (+)',
          'Neutrons : particules sans charge (neutres)',
          'Le nombre de protons définit l\'élément chimique (numéro atomique Z)'
        ]
      },
      {
        type: 'property',
        title: 'Les électrons',
        content: [
          'Particules chargées négativement (-)',
          'Gravitent autour du noyau',
          'Dans un atome neutre : nombre d\'électrons = nombre de protons'
        ]
      },
      {
        type: 'formula',
        title: 'Notation symbolique',
        content: 'Un atome se note avec son symbole, son numéro atomique Z (nombre de protons) et son nombre de masse A (protons + neutrons).',
        math: '^{A}_{Z}X'
      },
      {
        type: 'example',
        title: 'L\'atome de carbone',
        content: 'Le carbone ¹²₆C possède 6 protons, 6 électrons et 6 neutrons (12 - 6 = 6).'
      },
      {
        type: 'realworld',
        title: 'Dans la vie quotidienne',
        content: 'Ton corps est composé principalement d\'atomes de carbone, hydrogène, oxygène et azote. Un cheveu contient des milliards d\'atomes !'
      },
      {
        type: 'quiz',
        quizType: 'post',
        title: 'Vérifie ta compréhension',
        questions: [
          {
            question: 'Quelle particule définit l\'élément chimique ?',
            options: ['L\'électron', 'Le proton', 'Le neutron', 'Le noyau'],
            correct: 1,
            explanation: 'Le nombre de protons (numéro atomique Z) définit l\'élément chimique.'
          },
          {
            question: 'Un atome de sodium ²³₁₁Na possède combien de neutrons ?',
            options: ['11', '12', '23', '34'],
            correct: 1,
            explanation: 'Nombre de neutrons = A - Z = 23 - 11 = 12 neutrons.'
          }
        ]
      }
    ]
  },
  {
    id: '2',
    chapterId: 'matiere',
    title: 'Le tableau périodique',
    duration: 15,
    objectives: [
      'Lire le tableau périodique',
      'Identifier les familles chimiques',
      'Comprendre l\'organisation du tableau'
    ],
    content: [
      {
        type: 'definition',
        title: 'Le tableau périodique',
        content: 'Le tableau périodique classe tous les éléments chimiques par numéro atomique croissant. Les éléments sont organisés en lignes (périodes) et colonnes (familles).'
      },
      {
        type: 'property',
        title: 'Organisation du tableau',
        content: [
          'Les lignes (périodes) : même nombre de couches électroniques',
          'Les colonnes (familles) : mêmes propriétés chimiques',
          'Les éléments d\'une même colonne ont le même nombre d\'électrons sur leur couche externe'
        ]
      },
      {
        type: 'list',
        title: 'Les principales familles',
        content: [
          'Colonne 1 : Alcalins (Li, Na, K...) - très réactifs',
          'Colonne 2 : Alcalino-terreux (Mg, Ca...)',
          'Colonne 17 : Halogènes (F, Cl, Br, I) - très réactifs',
          'Colonne 18 : Gaz nobles (He, Ne, Ar) - très stables'
        ]
      },
      {
        type: 'tip',
        title: 'Astuce pour retenir',
        content: 'Les éléments les plus courants : H (hydrogène), C (carbone), N (azote), O (oxygène). Retiens "HCNO" !'
      },
      {
        type: 'example',
        title: 'Lecture du tableau',
        content: 'Le chlore (Cl) est en période 3 et colonne 17. Il a donc 3 couches électroniques et appartient à la famille des halogènes.'
      }
    ]
  },
  {
    id: '3',
    chapterId: 'matiere',
    title: 'Ions et molécules',
    duration: 20,
    objectives: [
      'Différencier atome, ion et molécule',
      'Écrire des formules chimiques',
      'Comprendre la formation des ions'
    ],
    content: [
      {
        type: 'definition',
        title: 'L\'ion',
        content: 'Un ion est un atome (ou groupe d\'atomes) qui a gagné ou perdu un ou plusieurs électrons. Il porte donc une charge électrique.'
      },
      {
        type: 'property',
        title: 'Types d\'ions',
        content: [
          'Cation : ion positif (perte d\'électrons) - Ex: Na⁺, Ca²⁺',
          'Anion : ion négatif (gain d\'électrons) - Ex: Cl⁻, O²⁻'
        ]
      },
      {
        type: 'definition',
        title: 'La molécule',
        content: 'Une molécule est un assemblage d\'atomes liés entre eux. La formule chimique indique le nombre et le type d\'atomes.'
      },
      {
        type: 'example',
        title: 'Formules de molécules courantes',
        content: [
          'H₂O : eau (2 hydrogènes, 1 oxygène)',
          'CO₂ : dioxyde de carbone (1 carbone, 2 oxygènes)',
          'O₂ : dioxygène (2 oxygènes)',
          'CH₄ : méthane (1 carbone, 4 hydrogènes)'
        ]
      },
      {
        type: 'warning',
        title: 'Attention à la confusion',
        content: 'Ne confonds pas O₂ (molécule de dioxygène) et O²⁻ (ion oxyde). L\'indice indique le nombre d\'atomes, l\'exposant indique la charge.'
      },
      {
        type: 'quiz',
        quizType: 'post',
        questions: [
          {
            question: 'L\'ion chlorure Cl⁻ a...',
            options: ['Perdu un électron', 'Gagné un électron', 'Gagné un proton', 'Perdu un proton'],
            correct: 1,
            explanation: 'L\'ion Cl⁻ est négatif car il a gagné un électron.'
          }
        ]
      }
    ]
  },
  {
    id: '4',
    chapterId: 'matiere',
    title: 'Les transformations chimiques',
    duration: 25,
    objectives: [
      'Identifier une transformation chimique',
      'Écrire une équation chimique',
      'Équilibrer une équation'
    ],
    content: [
      {
        type: 'definition',
        title: 'Transformation chimique',
        content: 'Une transformation chimique est un processus au cours duquel des espèces chimiques (réactifs) disparaissent pour former de nouvelles espèces (produits).'
      },
      {
        type: 'property',
        title: 'Indices d\'une transformation chimique',
        content: [
          'Changement de couleur',
          'Dégagement de gaz (bulles)',
          'Formation d\'un précipité (solide)',
          'Changement de température'
        ]
      },
      {
        type: 'formula',
        title: 'Écriture d\'une équation',
        content: 'Une équation chimique s\'écrit avec les réactifs à gauche et les produits à droite, séparés par une flèche.',
        math: '\\text{Réactifs} \\rightarrow \\text{Produits}'
      },
      {
        type: 'method',
        title: 'Équilibrer une équation',
        content: [
          '1. Écrire les formules des réactifs et produits',
          '2. Compter les atomes de chaque élément',
          '3. Ajuster les coefficients pour avoir le même nombre d\'atomes de chaque côté',
          '4. Ne jamais modifier les indices dans les formules !'
        ]
      },
      {
        type: 'example',
        title: 'Combustion du méthane',
        content: 'CH₄ + 2O₂ → CO₂ + 2H₂O',
        math: 'CH_4 + 2O_2 \\rightarrow CO_2 + 2H_2O'
      },
      {
        type: 'tip',
        title: 'Astuce d\'équilibrage',
        content: 'Commence par équilibrer les atomes qui apparaissent dans le moins d\'espèces, et finis par l\'oxygène et l\'hydrogène.'
      }
    ]
  },
  {
    id: '5',
    chapterId: 'matiere',
    title: 'Conservation de la masse',
    duration: 15,
    objectives: [
      'Énoncer la loi de Lavoisier',
      'Appliquer la conservation de la masse',
      'Calculer des masses dans une réaction'
    ],
    content: [
      {
        type: 'theorem',
        title: 'Loi de Lavoisier',
        content: 'Au cours d\'une transformation chimique, la masse totale des réactifs est égale à la masse totale des produits. "Rien ne se perd, rien ne se crée, tout se transforme."'
      },
      {
        type: 'property',
        title: 'Conservation des atomes',
        content: 'La conservation de la masse s\'explique par la conservation des atomes : les atomes sont réarrangés mais leur nombre total reste constant.'
      },
      {
        type: 'example',
        title: 'Application numérique',
        content: 'Si 16 g de méthane réagissent avec 64 g de dioxygène pour former du dioxyde de carbone et de l\'eau, la masse totale des produits est : 16 + 64 = 80 g'
      },
      {
        type: 'method',
        title: 'Résoudre un problème de masse',
        content: [
          '1. Écrire et équilibrer l\'équation chimique',
          '2. Identifier les masses connues',
          '3. Appliquer m(réactifs) = m(produits)',
          '4. Calculer la masse inconnue'
        ]
      },
      {
        type: 'realworld',
        title: 'Dans la vie quotidienne',
        content: 'Quand du bois brûle, la masse semble diminuer. En réalité, les gaz produits (CO₂, H₂O) s\'échappent dans l\'air, mais la masse totale est conservée !'
      }
    ]
  },
  {
    id: '6',
    chapterId: 'matiere',
    title: 'Solutions et concentration',
    duration: 20,
    objectives: [
      'Définir soluté, solvant et solution',
      'Calculer une concentration massique',
      'Réaliser une dilution'
    ],
    content: [
      {
        type: 'definition',
        title: 'Solution',
        content: 'Une solution est un mélange homogène composé d\'un solvant (liquide majoritaire) et d\'un ou plusieurs solutés (espèces dissoutes).'
      },
      {
        type: 'formula',
        title: 'Concentration massique',
        content: 'La concentration massique (Cm) est la masse de soluté par unité de volume de solution.',
        math: 'C_m = \\frac{m}{V}'
      },
      {
        type: 'property',
        title: 'Unités',
        content: [
          'm en grammes (g)',
          'V en litres (L)',
          'Cm en grammes par litre (g/L)'
        ]
      },
      {
        type: 'example',
        title: 'Calcul de concentration',
        content: 'On dissout 5 g de sel dans 250 mL d\'eau. Cm = 5 / 0,25 = 20 g/L'
      },
      {
        type: 'method',
        title: 'Réaliser une dilution',
        content: [
          'Diluer = ajouter du solvant pour diminuer la concentration',
          'La quantité de soluté reste constante',
          'Cm₁ × V₁ = Cm₂ × V₂'
        ]
      },
      {
        type: 'quiz',
        quizType: 'post',
        questions: [
          {
            question: 'Une solution contient 10 g de sucre dans 500 mL. Quelle est sa concentration ?',
            options: ['5 g/L', '10 g/L', '20 g/L', '50 g/L'],
            correct: 2,
            explanation: 'Cm = m/V = 10/0,5 = 20 g/L'
          }
        ]
      }
    ]
  },

  // ============= MOUVEMENTS =============
  {
    id: '7',
    chapterId: 'mouvements',
    title: 'Vitesse et mouvement',
    duration: 20,
    objectives: [
      'Calculer une vitesse moyenne',
      'Convertir des unités de vitesse',
      'Décrire différents types de mouvements'
    ],
    content: [
      {
        type: 'definition',
        title: 'La vitesse',
        content: 'La vitesse caractérise la rapidité de déplacement d\'un objet. La vitesse moyenne est le rapport entre la distance parcourue et la durée du parcours.'
      },
      {
        type: 'formula',
        title: 'Formule de la vitesse',
        math: 'v = \\frac{d}{t}',
        content: 'Avec v la vitesse (m/s ou km/h), d la distance (m ou km) et t le temps (s ou h).'
      },
      {
        type: 'method',
        title: 'Conversion km/h ↔ m/s',
        content: [
          'Pour convertir km/h en m/s : diviser par 3,6',
          'Pour convertir m/s en km/h : multiplier par 3,6',
          'Exemple : 90 km/h = 90 ÷ 3,6 = 25 m/s'
        ]
      },
      {
        type: 'list',
        title: 'Types de mouvements',
        content: [
          'Mouvement rectiligne : trajectoire en ligne droite',
          'Mouvement circulaire : trajectoire en cercle',
          'Mouvement uniforme : vitesse constante',
          'Mouvement accéléré : vitesse qui augmente',
          'Mouvement ralenti : vitesse qui diminue'
        ]
      },
      {
        type: 'example',
        title: 'Calcul de vitesse',
        content: 'Un cycliste parcourt 15 km en 30 minutes. v = 15 / 0,5 = 30 km/h'
      },
      {
        type: 'realworld',
        title: 'Dans la vie quotidienne',
        content: 'La limitation de vitesse à 130 km/h sur autoroute correspond à environ 36 m/s. À cette vitesse, une voiture parcourt un terrain de foot par seconde !'
      }
    ]
  },
  {
    id: '8',
    chapterId: 'mouvements',
    title: 'Les forces',
    duration: 25,
    objectives: [
      'Identifier les forces exercées sur un objet',
      'Représenter une force par un vecteur',
      'Connaître les caractéristiques d\'une force'
    ],
    content: [
      {
        type: 'definition',
        title: 'La force',
        content: 'Une force est une action mécanique capable de modifier le mouvement d\'un objet ou de le déformer. Elle se mesure en Newton (N).'
      },
      {
        type: 'property',
        title: 'Caractéristiques d\'une force',
        content: [
          'Point d\'application : où la force s\'exerce',
          'Direction : droite le long de laquelle s\'exerce la force',
          'Sens : vers où la force pousse ou tire',
          'Intensité : valeur en Newton (N)'
        ]
      },
      {
        type: 'list',
        title: 'Types de forces',
        content: [
          'Force de pesanteur (poids) : attraction par la Terre',
          'Force de contact : nécessite un contact physique',
          'Force à distance : gravitation, magnétisme',
          'Force de frottement : s\'oppose au mouvement'
        ]
      },
      {
        type: 'method',
        title: 'Représenter une force',
        content: 'Une force se représente par une flèche (vecteur) avec : origine au point d\'application, direction de la force, sens de la force, longueur proportionnelle à l\'intensité.'
      },
      {
        type: 'example',
        title: 'Forces sur un livre posé',
        content: 'Un livre posé sur une table subit : le poids (vers le bas) et la réaction du support (vers le haut). Ces forces se compensent.'
      }
    ]
  },
  {
    id: '9',
    chapterId: 'mouvements',
    title: 'Poids et masse',
    duration: 20,
    objectives: [
      'Différencier poids et masse',
      'Calculer le poids d\'un objet',
      'Comprendre la relation P = m × g'
    ],
    content: [
      {
        type: 'definition',
        title: 'La masse',
        content: 'La masse (m) est une propriété de la matière qui caractérise la quantité de matière. Elle se mesure en kilogramme (kg) et ne change pas selon le lieu.'
      },
      {
        type: 'definition',
        title: 'Le poids',
        content: 'Le poids (P) est la force d\'attraction exercée par la Terre (ou un astre) sur un objet. Il se mesure en Newton (N) et varie selon le lieu.'
      },
      {
        type: 'formula',
        title: 'Relation poids-masse',
        math: 'P = m \\times g',
        content: 'Avec P le poids (N), m la masse (kg) et g l\'intensité de pesanteur (N/kg).'
      },
      {
        type: 'property',
        title: 'Valeurs de g',
        content: [
          'Sur Terre : g ≈ 10 N/kg (ou 9,8 N/kg)',
          'Sur la Lune : g ≈ 1,6 N/kg',
          'Sur Mars : g ≈ 3,7 N/kg'
        ]
      },
      {
        type: 'example',
        title: 'Calcul du poids',
        content: 'Un objet de masse 50 kg sur Terre : P = 50 × 10 = 500 N. Sur la Lune : P = 50 × 1,6 = 80 N.'
      },
      {
        type: 'warning',
        title: 'Erreur courante',
        content: 'On dit souvent "je pèse 60 kg" alors qu\'on devrait dire "ma masse est de 60 kg" ou "je pèse 600 N" !'
      },
      {
        type: 'quiz',
        quizType: 'post',
        questions: [
          {
            question: 'Un astronaute de 80 kg va sur la Lune. Que devient sa masse ?',
            options: ['80 kg', '13 kg', '128 N', '800 N'],
            correct: 0,
            explanation: 'La masse ne change pas ! Seul le poids varie (P = 80 × 1,6 = 128 N).'
          }
        ]
      }
    ]
  },
  {
    id: '10',
    chapterId: 'mouvements',
    title: 'La gravitation universelle',
    duration: 20,
    objectives: [
      'Comprendre la gravitation universelle',
      'Expliquer les marées et les orbites',
      'Identifier l\'action gravitationnelle'
    ],
    content: [
      {
        type: 'definition',
        title: 'La gravitation',
        content: 'La gravitation est une interaction attractive à distance entre tous les objets possédant une masse. Plus les masses sont grandes et proches, plus l\'attraction est forte.'
      },
      {
        type: 'theorem',
        title: 'Loi de la gravitation universelle',
        content: 'Deux corps s\'attirent mutuellement avec une force proportionnelle au produit de leurs masses et inversement proportionnelle au carré de la distance qui les sépare.',
        math: 'F = G \\times \\frac{m_1 \\times m_2}{d^2}'
      },
      {
        type: 'property',
        title: 'Caractéristiques de la force gravitationnelle',
        content: [
          'Toujours attractive (jamais répulsive)',
          'À distance (pas besoin de contact)',
          'Universelle (entre tous les objets massifs)'
        ]
      },
      {
        type: 'example',
        title: 'Applications de la gravitation',
        content: [
          'La Terre attire la Lune qui orbite autour d\'elle',
          'Le Soleil attire les planètes du système solaire',
          'Les marées sont causées par l\'attraction Lune-Terre'
        ]
      },
      {
        type: 'realworld',
        title: 'Dans la vie quotidienne',
        content: 'Quand tu sautes, tu retombes sur Terre à cause de la gravitation. Les satellites restent en orbite grâce à l\'équilibre entre leur vitesse et l\'attraction terrestre.'
      }
    ]
  },

  // ============= ÉNERGIE =============
  {
    id: '11',
    chapterId: 'energie',
    title: 'Les formes d\'énergie',
    duration: 20,
    objectives: [
      'Identifier les différentes formes d\'énergie',
      'Distinguer énergie et puissance',
      'Comprendre les sources d\'énergie'
    ],
    content: [
      {
        type: 'definition',
        title: 'L\'énergie',
        content: 'L\'énergie est une grandeur qui caractérise la capacité d\'un système à produire un effet (mouvement, chaleur, lumière...). Elle se mesure en Joule (J).'
      },
      {
        type: 'list',
        title: 'Formes d\'énergie',
        content: [
          'Énergie cinétique : liée au mouvement',
          'Énergie potentielle : liée à la position (altitude)',
          'Énergie thermique : liée à la température',
          'Énergie électrique : liée au courant électrique',
          'Énergie lumineuse : liée à la lumière',
          'Énergie chimique : stockée dans les liaisons',
          'Énergie nucléaire : dans le noyau des atomes'
        ]
      },
      {
        type: 'property',
        title: 'Sources d\'énergie',
        content: [
          'Renouvelables : solaire, éolien, hydraulique, biomasse',
          'Non renouvelables : pétrole, charbon, gaz, nucléaire (uranium)'
        ]
      },
      {
        type: 'formula',
        title: 'Énergie cinétique',
        math: 'E_c = \\frac{1}{2} \\times m \\times v^2',
        content: 'Avec m la masse (kg) et v la vitesse (m/s).'
      },
      {
        type: 'realworld',
        title: 'Dans la vie quotidienne',
        content: 'Une voiture qui roule possède de l\'énergie cinétique. Plus elle va vite, plus cette énergie est grande !'
      }
    ]
  },
  {
    id: '12',
    chapterId: 'energie',
    title: 'Conversions d\'énergie',
    duration: 20,
    objectives: [
      'Identifier les conversions d\'énergie',
      'Réaliser un diagramme de conversion',
      'Comprendre le principe de conservation'
    ],
    content: [
      {
        type: 'theorem',
        title: 'Conservation de l\'énergie',
        content: 'L\'énergie ne peut être ni créée ni détruite. Elle peut seulement être transférée ou convertie d\'une forme à une autre. L\'énergie totale reste constante.'
      },
      {
        type: 'definition',
        title: 'Chaîne énergétique',
        content: 'Une chaîne énergétique représente les conversions d\'énergie dans un système. Elle montre l\'énergie d\'entrée, les convertisseurs et les énergies de sortie.'
      },
      {
        type: 'list',
        title: 'Exemples de convertisseurs',
        content: [
          'Moteur électrique : électrique → cinétique',
          'Alternateur : cinétique → électrique',
          'Panneau solaire : lumineuse → électrique',
          'Pile : chimique → électrique',
          'Ampoule : électrique → lumineuse + thermique'
        ]
      },
      {
        type: 'example',
        title: 'Chaîne de la centrale thermique',
        content: 'Énergie chimique (charbon) → Énergie thermique (vapeur) → Énergie cinétique (turbine) → Énergie électrique (alternateur)'
      },
      {
        type: 'warning',
        title: 'Pertes par effet Joule',
        content: 'Toute conversion d\'énergie produit de la chaleur (pertes). C\'est pourquoi les appareils chauffent en fonctionnant.'
      }
    ]
  },
  {
    id: '13',
    chapterId: 'energie',
    title: 'Puissance et énergie électrique',
    duration: 25,
    objectives: [
      'Définir la puissance électrique',
      'Calculer l\'énergie consommée',
      'Lire une facture d\'électricité'
    ],
    content: [
      {
        type: 'definition',
        title: 'La puissance',
        content: 'La puissance (P) caractérise la rapidité avec laquelle l\'énergie est transférée ou convertie. Elle se mesure en Watt (W).'
      },
      {
        type: 'formula',
        title: 'Relation puissance-énergie',
        math: 'E = P \\times t',
        content: 'Avec E l\'énergie (J ou Wh), P la puissance (W) et t le temps (s ou h).'
      },
      {
        type: 'property',
        title: 'Unités d\'énergie',
        content: [
          'Joule (J) : unité du système international',
          'Wattheure (Wh) : 1 Wh = 3600 J',
          'Kilowattheure (kWh) : 1 kWh = 1000 Wh = 3 600 000 J'
        ]
      },
      {
        type: 'formula',
        title: 'Puissance électrique',
        math: 'P = U \\times I',
        content: 'Avec U la tension (V) et I l\'intensité (A).'
      },
      {
        type: 'example',
        title: 'Calcul de consommation',
        content: 'Un radiateur de 2000 W fonctionne 3 heures. E = 2000 × 3 = 6000 Wh = 6 kWh. À 0,15 €/kWh, cela coûte 0,90 €.'
      },
      {
        type: 'tip',
        title: 'Lecture des étiquettes',
        content: 'Sur les appareils, regarde la puissance en W. Plus elle est élevée, plus l\'appareil consomme d\'énergie par heure.'
      },
      {
        type: 'quiz',
        quizType: 'post',
        questions: [
          {
            question: 'Une ampoule de 60 W fonctionne 10 h. Quelle énergie consomme-t-elle ?',
            options: ['6 Wh', '60 Wh', '600 Wh', '6000 Wh'],
            correct: 2,
            explanation: 'E = P × t = 60 × 10 = 600 Wh = 0,6 kWh'
          }
        ]
      }
    ]
  },
  {
    id: '14',
    chapterId: 'energie',
    title: 'Rendement énergétique',
    duration: 15,
    objectives: [
      'Définir le rendement',
      'Calculer un rendement',
      'Comparer l\'efficacité des systèmes'
    ],
    content: [
      {
        type: 'definition',
        title: 'Le rendement',
        content: 'Le rendement (η, "êta") est le rapport entre l\'énergie utile (celle qu\'on veut) et l\'énergie totale fournie. Il est toujours inférieur à 1 (ou 100%).'
      },
      {
        type: 'formula',
        title: 'Formule du rendement',
        math: '\\eta = \\frac{E_{utile}}{E_{totale}} = \\frac{P_{utile}}{P_{totale}}',
        content: 'Le rendement s\'exprime sans unité ou en pourcentage.'
      },
      {
        type: 'example',
        title: 'Rendement d\'une ampoule',
        content: 'Une ampoule à incandescence convertit 5% de l\'énergie électrique en lumière, les 95% restants partent en chaleur. Son rendement est de 5% ou 0,05.'
      },
      {
        type: 'list',
        title: 'Rendements typiques',
        content: [
          'Ampoule à incandescence : ≈ 5%',
          'Ampoule LED : ≈ 40%',
          'Moteur thermique : ≈ 30-40%',
          'Moteur électrique : ≈ 90%',
          'Panneau solaire : ≈ 15-20%'
        ]
      },
      {
        type: 'warning',
        title: 'Le rendement parfait n\'existe pas',
        content: 'Le rendement de 100% est impossible à atteindre. Il y a toujours des pertes, notamment par effet Joule (chaleur).'
      }
    ]
  },

  // ============= SIGNAUX =============
  {
    id: '15',
    chapterId: 'signaux',
    title: 'La lumière',
    duration: 20,
    objectives: [
      'Connaître la vitesse de la lumière',
      'Comprendre la propagation rectiligne',
      'Distinguer sources et objets'
    ],
    content: [
      {
        type: 'definition',
        title: 'La lumière',
        content: 'La lumière est un signal qui se propage en ligne droite dans un milieu homogène et transparent. Elle peut traverser certains milieux (transparent) ou non (opaque).'
      },
      {
        type: 'property',
        title: 'Vitesse de la lumière',
        content: 'Dans le vide ou l\'air, la lumière se propage à c = 300 000 km/s (ou 3 × 10⁸ m/s). C\'est la vitesse maximale dans l\'Univers.',
        math: 'c = 3 \\times 10^8 \\text{ m/s}'
      },
      {
        type: 'list',
        title: 'Types de sources',
        content: [
          'Source primaire : émet sa propre lumière (Soleil, lampe)',
          'Source secondaire : renvoie la lumière reçue (Lune, mur)'
        ]
      },
      {
        type: 'example',
        title: 'Calcul de distance',
        content: 'La lumière du Soleil met 8 minutes à nous atteindre. Distance = 3 × 10⁸ × 8 × 60 = 144 × 10⁹ m ≈ 150 millions de km.'
      },
      {
        type: 'definition',
        title: 'L\'année-lumière',
        content: 'L\'année-lumière (a.l.) est la distance parcourue par la lumière en un an. 1 a.l. ≈ 9 500 milliards de km. Elle sert à mesurer les distances astronomiques.'
      },
      {
        type: 'realworld',
        title: 'Dans la vie quotidienne',
        content: 'Quand tu regardes les étoiles, tu vois leur lumière émise il y a des années ! L\'étoile la plus proche (Proxima) est à 4,2 a.l.'
      }
    ]
  },
  {
    id: '16',
    chapterId: 'signaux',
    title: 'Lentilles et vision',
    duration: 25,
    objectives: [
      'Distinguer lentille convergente et divergente',
      'Comprendre la formation des images',
      'Expliquer les défauts de l\'œil'
    ],
    content: [
      {
        type: 'definition',
        title: 'La lentille',
        content: 'Une lentille est un milieu transparent limité par deux surfaces dont l\'une au moins n\'est pas plane. Elle modifie la trajectoire de la lumière.'
      },
      {
        type: 'property',
        title: 'Types de lentilles',
        content: [
          'Lentille convergente : plus épaisse au centre, fait converger la lumière',
          'Lentille divergente : plus fine au centre, fait diverger la lumière'
        ]
      },
      {
        type: 'definition',
        title: 'Foyer et distance focale',
        content: 'Le foyer (F) d\'une lentille convergente est le point où convergent les rayons parallèles à l\'axe optique. La distance focale (f) est la distance entre le centre de la lentille et le foyer.'
      },
      {
        type: 'list',
        title: 'L\'œil comme système optique',
        content: [
          'Cornée et cristallin : lentilles convergentes',
          'Rétine : écran où se forme l\'image',
          'Pupille : diaphragme qui règle la lumière'
        ]
      },
      {
        type: 'property',
        title: 'Défauts de l\'œil',
        content: [
          'Myopie : œil trop long, voit mal de loin → lentille divergente',
          'Hypermétropie : œil trop court, voit mal de près → lentille convergente',
          'Presbytie : cristallin moins souple avec l\'âge'
        ]
      },
      {
        type: 'example',
        title: 'Correction de la myopie',
        content: 'Un myope voit l\'image se former avant la rétine. Des lunettes avec des lentilles divergentes repoussent l\'image sur la rétine.'
      }
    ]
  },
  {
    id: '17',
    chapterId: 'signaux',
    title: 'Le son',
    duration: 20,
    objectives: [
      'Comprendre la nature du son',
      'Connaître les caractéristiques d\'un son',
      'Calculer vitesse, distance ou durée'
    ],
    content: [
      {
        type: 'definition',
        title: 'Le son',
        content: 'Le son est une vibration mécanique qui se propage dans un milieu matériel (solide, liquide ou gaz). Il ne peut pas se propager dans le vide.'
      },
      {
        type: 'property',
        title: 'Vitesse du son',
        content: [
          'Dans l\'air (20°C) : ≈ 340 m/s',
          'Dans l\'eau : ≈ 1500 m/s',
          'Dans l\'acier : ≈ 5000 m/s',
          'Le son va plus vite dans les solides que dans les gaz'
        ]
      },
      {
        type: 'formula',
        title: 'Relation vitesse-distance-temps',
        math: 'v = \\frac{d}{t}',
        content: 'Permet de calculer la distance d\'un orage en comptant les secondes entre l\'éclair et le tonnerre.'
      },
      {
        type: 'property',
        title: 'Caractéristiques d\'un son',
        content: [
          'Fréquence (Hz) : grave (basse) ou aigu (haute)',
          'Amplitude : intensité sonore (volume)',
          'Timbre : permet de distinguer les instruments'
        ]
      },
      {
        type: 'warning',
        title: 'Dangers pour l\'audition',
        content: 'Au-delà de 85 dB, le son peut endommager l\'audition. Un concert peut atteindre 110 dB ! Protège tes oreilles.'
      },
      {
        type: 'example',
        title: 'Distance d\'un orage',
        content: 'Tu vois l\'éclair et entends le tonnerre 6 s plus tard. d = v × t = 340 × 6 = 2040 m ≈ 2 km.'
      }
    ]
  },
  {
    id: '18',
    chapterId: 'signaux',
    title: 'Signaux et communication',
    duration: 20,
    objectives: [
      'Comprendre la notion de signal',
      'Distinguer signal analogique et numérique',
      'Connaître les moyens de communication'
    ],
    content: [
      {
        type: 'definition',
        title: 'Le signal',
        content: 'Un signal est une grandeur physique qui transporte une information. Il peut être lumineux, sonore, électrique ou électromagnétique.'
      },
      {
        type: 'property',
        title: 'Signal analogique vs numérique',
        content: [
          'Analogique : varie de façon continue (ex: vinyle, voix)',
          'Numérique : valeurs discrètes (0 et 1) (ex: CD, fichier MP3)'
        ]
      },
      {
        type: 'list',
        title: 'Moyens de communication',
        content: [
          'Ondes radio : radio, télévision, téléphone portable',
          'Ondes lumineuses : fibre optique, infrarouge',
          'Câble électrique : téléphone fixe, internet',
          'Satellite : GPS, télévision'
        ]
      },
      {
        type: 'property',
        title: 'Avantages du numérique',
        content: [
          'Pas de perte de qualité lors de la copie',
          'Compression possible (moins de stockage)',
          'Transmission sans dégradation',
          'Traitement par ordinateur'
        ]
      },
      {
        type: 'realworld',
        title: 'Dans la vie quotidienne',
        content: 'Ton smartphone utilise des ondes radio pour appeler, du Wi-Fi pour internet, du Bluetooth pour les écouteurs, et le GPS pour te localiser !'
      },
      {
        type: 'quiz',
        quizType: 'post',
        questions: [
          {
            question: 'Un signal numérique utilise...',
            options: ['Des valeurs continues', 'Uniquement 0 et 1', 'Des ondes sonores', 'Des couleurs'],
            correct: 1,
            explanation: 'Un signal numérique est codé en binaire (0 et 1), contrairement au signal analogique qui varie de façon continue.'
          }
        ]
      }
    ]
  }
]
