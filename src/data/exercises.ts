export interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export interface Exercise {
  id: string
  chapterId: string
  lessonId?: string
  title: string
  description: string
  difficulty: 'Facile' | 'Moyen' | 'Difficile'
  questions: Question[]
}

// Exercices avec énoncés (problèmes rédigés)
export interface ProblemHint {
  text: string
  xpPenalty: number
}

export interface ProblemStep {
  question: string
  hints?: ProblemHint[]
  answer: string
  points?: number
}

export interface ProblemExercise {
  id: string
  chapterId: string
  lessonId?: string
  title: string
  context: string
  difficulty: 'Facile' | 'Moyen' | 'Difficile'
  steps: ProblemStep[]
  totalPoints?: number
}

// Annales du Brevet
export interface AnnaleExercise {
  id: string
  year: number
  session: string
  title: string
  theme: string
  points: number
  statement: string
  questions: {
    question: string
    subQuestions?: string[]
  }[]
  correction: string
}

export interface Annale {
  id: string
  year: number
  session: string
  location?: string
  exercises: AnnaleExercise[]
}

export const exercises: Exercise[] = [
  // MATIÈRE - Structure de l'atome
  {
    id: 'ex-1',
    chapterId: 'matiere',
    lessonId: '1',
    title: 'Structure de l\'atome',
    description: 'Composition et structure de l\'atome',
    difficulty: 'Facile',
    questions: [
      {
        id: 'q1-1',
        question: 'Quelles particules trouve-t-on dans le noyau d\'un atome ?',
        options: ['Électrons et neutrons', 'Protons et électrons', 'Protons et neutrons', 'Uniquement des protons'],
        correctAnswer: 2,
        explanation: 'Le noyau contient les protons (charge +) et les neutrons (pas de charge). Les électrons gravitent autour du noyau.'
      },
      {
        id: 'q1-2',
        question: 'Un atome est électriquement neutre car :',
        options: ['Il n\'a pas de charges', 'Le nombre de protons égale le nombre d\'électrons', 'Les neutrons annulent les charges', 'Le noyau est neutre'],
        correctAnswer: 1,
        explanation: 'Un atome neutre possède autant de protons (+) que d\'électrons (-), donc les charges s\'annulent.'
      },
      {
        id: 'q1-3',
        question: 'L\'atome de carbone a pour numéro atomique Z = 6. Combien possède-t-il d\'électrons ?',
        options: ['3', '6', '12', '18'],
        correctAnswer: 1,
        explanation: 'Dans un atome neutre, le nombre d\'électrons = nombre de protons = Z = 6.'
      },
      {
        id: 'q1-4',
        question: 'Quel est l\'ordre de grandeur de la taille d\'un atome ?',
        options: ['10⁻¹⁵ m', '10⁻¹⁰ m', '10⁻⁵ m', '10⁻³ m'],
        correctAnswer: 1,
        explanation: 'Un atome mesure environ 10⁻¹⁰ m, soit 0,1 nanomètre.'
      },
      {
        id: 'q1-5',
        question: 'L\'atome d\'oxygène a 8 protons et 8 neutrons. Quel est son nombre de masse A ?',
        options: ['8', '16', '64', '0'],
        correctAnswer: 1,
        explanation: 'A = nombre de protons + nombre de neutrons = 8 + 8 = 16.'
      }
    ]
  },
  {
    id: 'ex-2',
    chapterId: 'matiere',
    lessonId: '2',
    title: 'Classification périodique',
    description: 'Le tableau périodique des éléments',
    difficulty: 'Moyen',
    questions: [
      {
        id: 'q2-1',
        question: 'Dans le tableau périodique, les éléments sont classés par ordre croissant de :',
        options: ['Masse atomique', 'Numéro atomique', 'Nombre de neutrons', 'Nombre d\'électrons de valence'],
        correctAnswer: 1,
        explanation: 'Les éléments sont classés par numéro atomique Z croissant (nombre de protons).'
      },
      {
        id: 'q2-2',
        question: 'Les éléments d\'une même colonne ont :',
        options: ['Le même nombre d\'électrons', 'La même masse', 'Des propriétés chimiques similaires', 'Le même nombre de neutrons'],
        correctAnswer: 2,
        explanation: 'Les éléments d\'une même colonne (famille) ont des propriétés chimiques similaires car ils ont le même nombre d\'électrons sur leur couche externe.'
      },
      {
        id: 'q2-3',
        question: 'Les gaz nobles (colonne 18) sont :',
        options: ['Très réactifs', 'Très stables et peu réactifs', 'Tous radioactifs', 'Tous métalliques'],
        correctAnswer: 1,
        explanation: 'Les gaz nobles (He, Ne, Ar...) ont une couche externe complète, ce qui les rend très stables et peu réactifs.'
      },
      {
        id: 'q2-4',
        question: 'Qu\'indique la période (ligne) d\'un élément ?',
        options: ['Son nombre de protons', 'Son nombre de couches électroniques', 'Sa réactivité', 'Son nombre de neutrons'],
        correctAnswer: 1,
        explanation: 'La période correspond au nombre de couches électroniques de l\'atome.'
      },
      {
        id: 'q2-5',
        question: 'L\'hydrogène (H) est situé dans la première période. Combien de couches électroniques possède-t-il ?',
        options: ['0', '1', '2', '8'],
        correctAnswer: 1,
        explanation: 'Première période = 1 couche électronique.'
      }
    ]
  },
  {
    id: 'ex-3',
    chapterId: 'matiere',
    lessonId: '3',
    title: 'Ions et molécules',
    description: 'Formation des ions et des molécules',
    difficulty: 'Moyen',
    questions: [
      {
        id: 'q3-1',
        question: 'Un ion positif (cation) est formé quand un atome :',
        options: ['Gagne des électrons', 'Perd des électrons', 'Gagne des protons', 'Perd des protons'],
        correctAnswer: 1,
        explanation: 'Un cation se forme quand un atome perd un ou plusieurs électrons. Il a alors plus de protons que d\'électrons.'
      },
      {
        id: 'q3-2',
        question: 'Quelle est la formule de l\'ion chlorure ?',
        options: ['Cl⁺', 'Cl⁻', 'Cl²⁺', 'Cl²⁻'],
        correctAnswer: 1,
        explanation: 'Le chlore gagne 1 électron pour devenir l\'ion chlorure Cl⁻.'
      },
      {
        id: 'q3-3',
        question: 'La molécule d\'eau H₂O est formée de :',
        options: ['2 atomes d\'hydrogène et 2 d\'oxygène', '1 atome d\'hydrogène et 2 d\'oxygène', '2 atomes d\'hydrogène et 1 d\'oxygène', '2 atomes d\'eau'],
        correctAnswer: 2,
        explanation: 'H₂O signifie 2 atomes H et 1 atome O liés ensemble.'
      },
      {
        id: 'q3-4',
        question: 'Le sel de table est composé d\'ions :',
        options: ['Na⁺ et Cl⁻', 'Na⁻ et Cl⁺', 'K⁺ et Cl⁻', 'Ca²⁺ et Cl⁻'],
        correctAnswer: 0,
        explanation: 'Le sel de table (chlorure de sodium NaCl) est formé d\'ions sodium Na⁺ et chlorure Cl⁻.'
      },
      {
        id: 'q3-5',
        question: 'Combien d\'atomes contient la molécule de dioxyde de carbone CO₂ ?',
        options: ['2', '3', '4', '1'],
        correctAnswer: 1,
        explanation: 'CO₂ = 1 atome C + 2 atomes O = 3 atomes au total.'
      }
    ]
  },
  {
    id: 'ex-4',
    chapterId: 'matiere',
    lessonId: '4',
    title: 'Transformations chimiques',
    description: 'Réactions chimiques et équations',
    difficulty: 'Moyen',
    questions: [
      {
        id: 'q4-1',
        question: 'Lors d\'une transformation chimique :',
        options: ['Les atomes disparaissent', 'Les atomes se réarrangent', 'De nouveaux atomes apparaissent', 'La masse augmente'],
        correctAnswer: 1,
        explanation: 'Dans une réaction chimique, les atomes se réorganisent pour former de nouvelles molécules, mais ils ne disparaissent pas.'
      },
      {
        id: 'q4-2',
        question: 'Comment s\'appelle l\'équation : CH₄ + 2O₂ → CO₂ + 2H₂O ?',
        options: ['Synthèse de l\'eau', 'Combustion du méthane', 'Électrolyse', 'Dissolution'],
        correctAnswer: 1,
        explanation: 'C\'est la combustion du méthane (gaz naturel) qui produit du dioxyde de carbone et de l\'eau.'
      },
      {
        id: 'q4-3',
        question: 'Dans l\'équation 2H₂ + O₂ → 2H₂O, le coefficient "2" devant H₂O signifie :',
        options: ['2 atomes d\'eau', '2 molécules d\'eau', '2 litres d\'eau', '2 grammes d\'eau'],
        correctAnswer: 1,
        explanation: 'Le coefficient devant une formule indique le nombre de molécules de cette espèce.'
      },
      {
        id: 'q4-4',
        question: 'Comment identifier une transformation chimique ?',
        options: ['Il y a changement d\'état', 'Il y a formation de nouvelles substances', 'La température ne change pas', 'Il n\'y a pas de dégagement gazeux'],
        correctAnswer: 1,
        explanation: 'Une transformation chimique produit de nouvelles substances (changement de couleur, dégagement gazeux, précipité...).'
      },
      {
        id: 'q4-5',
        question: 'Les réactifs sont :',
        options: ['Les substances formées', 'Les substances de départ', 'Les catalyseurs', 'Les produits'],
        correctAnswer: 1,
        explanation: 'Les réactifs sont les substances de départ qui sont transformées. Les produits sont les substances formées.'
      }
    ]
  },
  {
    id: 'ex-5',
    chapterId: 'matiere',
    lessonId: '5',
    title: 'Conservation de la masse',
    description: 'Loi de Lavoisier et équilibrage',
    difficulty: 'Difficile',
    questions: [
      {
        id: 'q5-1',
        question: 'La loi de conservation de la masse stipule que :',
        options: ['La masse des réactifs est supérieure à celle des produits', 'La masse totale se conserve lors d\'une réaction', 'Les atomes peuvent être créés', 'La masse dépend de la température'],
        correctAnswer: 1,
        explanation: 'Lavoisier : "Rien ne se perd, rien ne se crée, tout se transforme." La masse totale est conservée.'
      },
      {
        id: 'q5-2',
        question: 'On fait réagir 12 g de carbone avec 32 g de dioxygène. Quelle masse de CO₂ obtient-on ?',
        options: ['20 g', '32 g', '44 g', '64 g'],
        correctAnswer: 2,
        explanation: 'Par conservation de la masse : m(CO₂) = m(C) + m(O₂) = 12 + 32 = 44 g.'
      },
      {
        id: 'q5-3',
        question: 'Pour équilibrer l\'équation _ Fe + _ O₂ → _ Fe₂O₃, les coefficients sont :',
        options: ['1, 1, 1', '2, 3, 2', '4, 3, 2', '2, 1, 1'],
        correctAnswer: 2,
        explanation: '4 Fe + 3 O₂ → 2 Fe₂O₃. On vérifie : 4 Fe à gauche = 4 Fe à droite, 6 O à gauche = 6 O à droite.'
      },
      {
        id: 'q5-4',
        question: 'Lors de la combustion d\'une bougie, la masse semble diminuer car :',
        options: ['La cire disparaît vraiment', 'Les produits sont gazeux et s\'échappent', 'Les atomes sont détruits', 'La chaleur fait perdre de la masse'],
        correctAnswer: 1,
        explanation: 'Les produits (CO₂ et H₂O vapeur) sont gazeux et s\'échappent dans l\'air. Si on pesait tout, la masse serait conservée.'
      },
      {
        id: 'q5-5',
        question: 'Équilibrer : _ N₂ + _ H₂ → _ NH₃',
        options: ['1, 1, 1', '1, 3, 2', '2, 3, 2', '1, 2, 2'],
        correctAnswer: 1,
        explanation: 'N₂ + 3 H₂ → 2 NH₃. Vérification : 2 N et 6 H de chaque côté.'
      }
    ]
  },
  {
    id: 'ex-6',
    chapterId: 'matiere',
    lessonId: '6',
    title: 'Solutions et concentration',
    description: 'Dissolution et concentration massique',
    difficulty: 'Moyen',
    questions: [
      {
        id: 'q6-1',
        question: 'Dans une solution, le soluté est :',
        options: ['Ce qui dissout', 'Ce qui est dissous', 'L\'eau', 'Le récipient'],
        correctAnswer: 1,
        explanation: 'Le soluté est la substance dissoute (ex: le sucre). Le solvant est ce qui dissout (ex: l\'eau).'
      },
      {
        id: 'q6-2',
        question: 'La concentration massique C est calculée par :',
        options: ['C = V/m', 'C = m/V', 'C = m × V', 'C = m + V'],
        correctAnswer: 1,
        explanation: 'C = m/V où m est la masse de soluté (en g) et V le volume de solution (en L). C s\'exprime en g/L.'
      },
      {
        id: 'q6-3',
        question: 'On dissout 20 g de sel dans 500 mL d\'eau. La concentration est :',
        options: ['10 g/L', '20 g/L', '40 g/L', '100 g/L'],
        correctAnswer: 2,
        explanation: 'C = m/V = 20/0,5 = 40 g/L (attention : 500 mL = 0,5 L).'
      },
      {
        id: 'q6-4',
        question: 'Pour diluer une solution, on :',
        options: ['Ajoute du soluté', 'Retire du solvant', 'Ajoute du solvant', 'Chauffe la solution'],
        correctAnswer: 2,
        explanation: 'Diluer = ajouter du solvant. La quantité de soluté reste la même, mais la concentration diminue.'
      },
      {
        id: 'q6-5',
        question: 'Une solution de concentration 60 g/L. Quelle masse de soluté dans 250 mL ?',
        options: ['15 g', '30 g', '60 g', '240 g'],
        correctAnswer: 0,
        explanation: 'm = C × V = 60 × 0,25 = 15 g.'
      }
    ]
  },

  // MOUVEMENTS
  {
    id: 'ex-7',
    chapterId: 'mouvements',
    lessonId: '7',
    title: 'Vitesse et mouvement',
    description: 'Calculs de vitesse et types de mouvement',
    difficulty: 'Facile',
    questions: [
      {
        id: 'q7-1',
        question: 'La formule de la vitesse moyenne est :',
        options: ['v = d × t', 'v = d/t', 'v = t/d', 'v = d + t'],
        correctAnswer: 1,
        explanation: 'v = d/t où d est la distance et t la durée.'
      },
      {
        id: 'q7-2',
        question: 'Un cycliste parcourt 30 km en 1h30. Sa vitesse moyenne est :',
        options: ['15 km/h', '20 km/h', '30 km/h', '45 km/h'],
        correctAnswer: 1,
        explanation: 'v = d/t = 30/1,5 = 20 km/h.'
      },
      {
        id: 'q7-3',
        question: 'Convertir 72 km/h en m/s :',
        options: ['7,2 m/s', '20 m/s', '72 m/s', '259,2 m/s'],
        correctAnswer: 1,
        explanation: '72 km/h ÷ 3,6 = 20 m/s.'
      },
      {
        id: 'q7-4',
        question: 'Un mouvement rectiligne uniforme est un mouvement :',
        options: ['En ligne droite à vitesse variable', 'Circulaire à vitesse constante', 'En ligne droite à vitesse constante', 'Accéléré'],
        correctAnswer: 2,
        explanation: 'Rectiligne = en ligne droite. Uniforme = vitesse constante.'
      },
      {
        id: 'q7-5',
        question: 'Une voiture roule à 90 km/h pendant 2h. Quelle distance parcourt-elle ?',
        options: ['45 km', '90 km', '180 km', '270 km'],
        correctAnswer: 2,
        explanation: 'd = v × t = 90 × 2 = 180 km.'
      }
    ]
  },
  {
    id: 'ex-8',
    chapterId: 'mouvements',
    lessonId: '8',
    title: 'Forces',
    description: 'Caractéristiques et représentation des forces',
    difficulty: 'Moyen',
    questions: [
      {
        id: 'q8-1',
        question: 'L\'unité de mesure de l\'intensité d\'une force est :',
        options: ['Le kilogramme', 'Le mètre', 'Le Newton', 'Le Joule'],
        correctAnswer: 2,
        explanation: 'L\'intensité d\'une force s\'exprime en Newton (N).'
      },
      {
        id: 'q8-2',
        question: 'Une force est caractérisée par :',
        options: ['Sa masse et son volume', 'Son point d\'application, sa direction, son sens et son intensité', 'Sa température et sa pression', 'Sa couleur et sa forme'],
        correctAnswer: 1,
        explanation: 'Une force est un vecteur caractérisé par 4 éléments : point d\'application, direction, sens, intensité.'
      },
      {
        id: 'q8-3',
        question: 'Si la somme des forces sur un objet est nulle, alors l\'objet :',
        options: ['Accélère', 'Tombe', 'Est immobile ou en mouvement rectiligne uniforme', 'Ralentit forcément'],
        correctAnswer: 2,
        explanation: 'Principe d\'inertie : si ΣF = 0, l\'objet est en équilibre (immobile ou MRU).'
      },
      {
        id: 'q8-4',
        question: 'Pour représenter une force de 100 N avec l\'échelle 1 cm = 20 N, la flèche mesure :',
        options: ['2 cm', '5 cm', '20 cm', '100 cm'],
        correctAnswer: 1,
        explanation: 'Longueur = 100/20 = 5 cm.'
      },
      {
        id: 'q8-5',
        question: 'Un objet posé sur une table subit :',
        options: ['Uniquement son poids', 'Son poids et la réaction du support', 'Aucune force', 'Une seule force vers le haut'],
        correctAnswer: 1,
        explanation: 'Il subit son poids (vers le bas) et la réaction normale du support (vers le haut). Ces forces se compensent.'
      }
    ]
  },
  {
    id: 'ex-9',
    chapterId: 'mouvements',
    lessonId: '9',
    title: 'Poids et masse',
    description: 'Relation poids-masse et pesanteur',
    difficulty: 'Facile',
    questions: [
      {
        id: 'q9-1',
        question: 'La masse d\'un objet se mesure avec :',
        options: ['Un dynamomètre', 'Une balance', 'Un thermomètre', 'Un chronomètre'],
        correctAnswer: 1,
        explanation: 'La masse se mesure avec une balance (en kg). Le poids se mesure avec un dynamomètre (en N).'
      },
      {
        id: 'q9-2',
        question: 'La relation entre poids P et masse m est :',
        options: ['P = m/g', 'P = m + g', 'P = m × g', 'P = m - g'],
        correctAnswer: 2,
        explanation: 'P = m × g où g est l\'intensité de la pesanteur (≈ 10 N/kg sur Terre).'
      },
      {
        id: 'q9-3',
        question: 'Un objet de masse 5 kg sur Terre (g = 10 N/kg) a un poids de :',
        options: ['0,5 N', '5 N', '50 N', '500 N'],
        correctAnswer: 2,
        explanation: 'P = m × g = 5 × 10 = 50 N.'
      },
      {
        id: 'q9-4',
        question: 'Sur la Lune (g = 1,6 N/kg), un astronaute de 80 kg pèse :',
        options: ['80 N', '128 N', '800 N', '50 N'],
        correctAnswer: 1,
        explanation: 'P = m × g = 80 × 1,6 = 128 N. Sa masse reste 80 kg.'
      },
      {
        id: 'q9-5',
        question: 'Le poids d\'un objet est toujours dirigé :',
        options: ['Vers le haut', 'Vers le centre de la Terre', 'Horizontalement', 'Vers le Soleil'],
        correctAnswer: 1,
        explanation: 'Le poids est la force d\'attraction terrestre, dirigée vers le centre de la Terre (verticalement vers le bas).'
      }
    ]
  },
  {
    id: 'ex-10',
    chapterId: 'mouvements',
    lessonId: '10',
    title: 'Gravitation',
    description: 'Attraction gravitationnelle universelle',
    difficulty: 'Moyen',
    questions: [
      {
        id: 'q10-1',
        question: 'La gravitation universelle est une force :',
        options: ['Répulsive entre les masses', 'Attractive entre les masses', 'Qui n\'existe qu\'entre la Terre et les objets', 'Électrique'],
        correctAnswer: 1,
        explanation: 'La gravitation est une force attractive entre toutes les masses de l\'univers.'
      },
      {
        id: 'q10-2',
        question: 'La force gravitationnelle entre deux objets dépend de :',
        options: ['Leurs masses uniquement', 'La distance uniquement', 'Leurs masses et la distance entre eux', 'Leurs volumes'],
        correctAnswer: 2,
        explanation: 'F = G × (m₁ × m₂)/d². Elle dépend des masses et est inversement proportionnelle au carré de la distance.'
      },
      {
        id: 'q10-3',
        question: 'Si on double la distance entre deux objets, la force gravitationnelle :',
        options: ['Double', 'Est divisée par 2', 'Est divisée par 4', 'Reste la même'],
        correctAnswer: 2,
        explanation: 'La force est inversement proportionnelle au carré de la distance : si d × 2, alors F ÷ 4.'
      },
      {
        id: 'q10-4',
        question: 'Les planètes restent en orbite autour du Soleil grâce à :',
        options: ['L\'atmosphère', 'La force gravitationnelle du Soleil', 'La rotation de la Terre', 'Le vide spatial'],
        correctAnswer: 1,
        explanation: 'C\'est la force gravitationnelle du Soleil qui maintient les planètes en orbite.'
      },
      {
        id: 'q10-5',
        question: 'Qui a énoncé la loi de la gravitation universelle ?',
        options: ['Galilée', 'Einstein', 'Newton', 'Lavoisier'],
        correctAnswer: 2,
        explanation: 'Isaac Newton a énoncé la loi de la gravitation universelle en 1687.'
      }
    ]
  },

  // ÉNERGIE
  {
    id: 'ex-11',
    chapterId: 'energie',
    lessonId: '11',
    title: 'Formes d\'énergie',
    description: 'Les différentes formes d\'énergie',
    difficulty: 'Facile',
    questions: [
      {
        id: 'q11-1',
        question: 'L\'énergie cinétique est l\'énergie liée :',
        options: ['À la position', 'Au mouvement', 'À la température', 'À la composition chimique'],
        correctAnswer: 1,
        explanation: 'L\'énergie cinétique est l\'énergie que possède un objet en raison de son mouvement.'
      },
      {
        id: 'q11-2',
        question: 'La formule de l\'énergie cinétique est :',
        options: ['Ec = mv', 'Ec = ½mv²', 'Ec = mgh', 'Ec = mv²'],
        correctAnswer: 1,
        explanation: 'Ec = ½mv² où m est la masse et v la vitesse.'
      },
      {
        id: 'q11-3',
        question: 'Si la vitesse d\'un objet double, son énergie cinétique :',
        options: ['Double', 'Triple', 'Quadruple', 'Reste la même'],
        correctAnswer: 2,
        explanation: 'Ec dépend de v². Si v × 2, alors Ec × 4.'
      },
      {
        id: 'q11-4',
        question: 'L\'énergie potentielle de pesanteur dépend de :',
        options: ['La vitesse', 'La hauteur', 'La température', 'La couleur'],
        correctAnswer: 1,
        explanation: 'Epp = mgh. Elle dépend de la masse, de g et de la hauteur h.'
      },
      {
        id: 'q11-5',
        question: 'L\'énergie mécanique est la somme de :',
        options: ['L\'énergie thermique et chimique', 'L\'énergie cinétique et potentielle', 'L\'énergie électrique et lumineuse', 'Toutes les énergies'],
        correctAnswer: 1,
        explanation: 'Em = Ec + Epp (énergie cinétique + énergie potentielle de pesanteur).'
      }
    ]
  },
  {
    id: 'ex-12',
    chapterId: 'energie',
    lessonId: '12',
    title: 'Conversions d\'énergie',
    description: 'Chaînes énergétiques et transformations',
    difficulty: 'Moyen',
    questions: [
      {
        id: 'q12-1',
        question: 'Le principe de conservation de l\'énergie stipule que :',
        options: ['L\'énergie peut être créée', 'L\'énergie peut être détruite', 'L\'énergie se transforme mais ne se crée ni ne se détruit', 'L\'énergie disparaît dans le vide'],
        correctAnswer: 2,
        explanation: 'L\'énergie totale se conserve, elle peut seulement être convertie d\'une forme à une autre.'
      },
      {
        id: 'q12-2',
        question: 'Dans une lampe, l\'énergie électrique est convertie en :',
        options: ['Énergie cinétique uniquement', 'Énergie lumineuse et thermique', 'Énergie chimique', 'Énergie potentielle'],
        correctAnswer: 1,
        explanation: 'Une lampe convertit l\'énergie électrique en lumière (utile) et chaleur (perdue).'
      },
      {
        id: 'q12-3',
        question: 'Une énergie renouvelable est :',
        options: ['Le pétrole', 'Le charbon', 'L\'énergie solaire', 'Le gaz naturel'],
        correctAnswer: 2,
        explanation: 'Les énergies renouvelables (solaire, éolien, hydraulique) se reconstituent naturellement.'
      },
      {
        id: 'q12-4',
        question: 'Dans une centrale nucléaire, quelle conversion principale a lieu ?',
        options: ['Chimique → électrique', 'Nucléaire → thermique → électrique', 'Solaire → électrique', 'Cinétique → électrique'],
        correctAnswer: 1,
        explanation: 'L\'énergie nucléaire chauffe l\'eau (thermique) qui fait tourner une turbine (mécanique) puis un alternateur (électrique).'
      },
      {
        id: 'q12-5',
        question: 'Quelle source d\'énergie n\'est PAS renouvelable ?',
        options: ['Biomasse', 'Éolien', 'Uranium', 'Hydraulique'],
        correctAnswer: 2,
        explanation: 'L\'uranium (énergie nucléaire) est une ressource limitée, donc non renouvelable.'
      }
    ]
  },
  {
    id: 'ex-13',
    chapterId: 'energie',
    lessonId: '13',
    title: 'Puissance et énergie électrique',
    description: 'Calculs de puissance et d\'énergie',
    difficulty: 'Moyen',
    questions: [
      {
        id: 'q13-1',
        question: 'La formule de la puissance électrique est :',
        options: ['P = U/I', 'P = U × I', 'P = U + I', 'P = U - I'],
        correctAnswer: 1,
        explanation: 'P = U × I avec P en Watts, U en Volts, I en Ampères.'
      },
      {
        id: 'q13-2',
        question: 'Un appareil de 2000 W fonctionne sous 230 V. L\'intensité est :',
        options: ['0,087 A', '8,7 A', '87 A', '460000 A'],
        correctAnswer: 1,
        explanation: 'I = P/U = 2000/230 ≈ 8,7 A.'
      },
      {
        id: 'q13-3',
        question: 'L\'énergie électrique se calcule par :',
        options: ['E = P/t', 'E = P × t', 'E = P + t', 'E = P² × t'],
        correctAnswer: 1,
        explanation: 'E = P × t avec E en Joules (ou kWh), P en Watts, t en secondes (ou heures).'
      },
      {
        id: 'q13-4',
        question: 'Un radiateur de 1500 W fonctionne 4 heures. L\'énergie consommée est :',
        options: ['375 Wh', '6 kWh', '6000 kWh', '375 kWh'],
        correctAnswer: 1,
        explanation: 'E = P × t = 1500 × 4 = 6000 Wh = 6 kWh.'
      },
      {
        id: 'q13-5',
        question: '1 kWh équivaut à :',
        options: ['1000 J', '3600 J', '3 600 000 J', '1 000 000 J'],
        correctAnswer: 2,
        explanation: '1 kWh = 1000 W × 3600 s = 3 600 000 J.'
      }
    ]
  },
  {
    id: 'ex-14',
    chapterId: 'energie',
    lessonId: '14',
    title: 'Rendement',
    description: 'Efficacité des convertisseurs d\'énergie',
    difficulty: 'Difficile',
    questions: [
      {
        id: 'q14-1',
        question: 'Le rendement d\'un convertisseur est :',
        options: ['Toujours égal à 100%', 'Le rapport entre énergie utile et énergie fournie', 'Toujours supérieur à 1', 'La puissance divisée par le temps'],
        correctAnswer: 1,
        explanation: 'η = Eutile/Efournie. Il est toujours ≤ 1 (ou ≤ 100%).'
      },
      {
        id: 'q14-2',
        question: 'Un moteur reçoit 500 J et fournit 400 J d\'énergie utile. Son rendement est :',
        options: ['80%', '125%', '20%', '100 J'],
        correctAnswer: 0,
        explanation: 'η = 400/500 = 0,8 = 80%.'
      },
      {
        id: 'q14-3',
        question: 'Pourquoi le rendement est-il toujours inférieur à 100% ?',
        options: ['Car l\'énergie disparaît', 'Car une partie est toujours perdue en chaleur', 'Car les machines sont mal fabriquées', 'Ce n\'est pas vrai, il peut dépasser 100%'],
        correctAnswer: 1,
        explanation: 'Une partie de l\'énergie est toujours dissipée sous forme de chaleur (frottements, effet Joule...).'
      },
      {
        id: 'q14-4',
        question: 'Une lampe LED a un meilleur rendement qu\'une lampe à incandescence car :',
        options: ['Elle est plus chère', 'Elle produit moins de chaleur pour la même lumière', 'Elle est plus grande', 'Elle consomme plus'],
        correctAnswer: 1,
        explanation: 'La LED convertit plus d\'énergie en lumière et moins en chaleur que l\'incandescence.'
      },
      {
        id: 'q14-5',
        question: 'Un appareil de rendement 60% reçoit 1000 J. L\'énergie utile est :',
        options: ['60 J', '600 J', '400 J', '1600 J'],
        correctAnswer: 1,
        explanation: 'Eutile = η × Efournie = 0,6 × 1000 = 600 J.'
      }
    ]
  },

  // SIGNAUX
  {
    id: 'ex-15',
    chapterId: 'signaux',
    lessonId: '15',
    title: 'Lumière',
    description: 'Propagation et vitesse de la lumière',
    difficulty: 'Facile',
    questions: [
      {
        id: 'q15-1',
        question: 'La vitesse de la lumière dans le vide est environ :',
        options: ['340 m/s', '3000 km/s', '300 000 km/s', '3 000 000 km/s'],
        correctAnswer: 2,
        explanation: 'c = 3 × 10⁸ m/s = 300 000 km/s.'
      },
      {
        id: 'q15-2',
        question: 'La lumière du Soleil met environ 8 minutes à nous parvenir. Le Soleil est à environ :',
        options: ['8 millions de km', '150 millions de km', '8 années-lumière', '340 km'],
        correctAnswer: 1,
        explanation: 'd = v × t = 300 000 × (8 × 60) ≈ 150 000 000 km.'
      },
      {
        id: 'q15-3',
        question: 'Une année-lumière est :',
        options: ['Une unité de temps', 'Une unité de vitesse', 'Une unité de distance', 'Une unité d\'énergie'],
        correctAnswer: 2,
        explanation: 'Une année-lumière est la distance parcourue par la lumière en un an (≈ 9,46 × 10¹⁵ m).'
      },
      {
        id: 'q15-4',
        question: 'La lumière blanche est composée de :',
        options: ['Uniquement de blanc', 'Toutes les couleurs du spectre', 'Rouge et bleu uniquement', 'Lumière invisible'],
        correctAnswer: 1,
        explanation: 'La lumière blanche contient toutes les couleurs du spectre visible (arc-en-ciel).'
      },
      {
        id: 'q15-5',
        question: 'Pour décomposer la lumière blanche, on utilise :',
        options: ['Un miroir plan', 'Une loupe', 'Un prisme', 'Une ampoule'],
        correctAnswer: 2,
        explanation: 'Un prisme disperse la lumière blanche en ses différentes couleurs.'
      }
    ]
  },
  {
    id: 'ex-16',
    chapterId: 'signaux',
    lessonId: '16',
    title: 'Lentilles et vision',
    description: 'Optique et fonctionnement de l\'œil',
    difficulty: 'Moyen',
    questions: [
      {
        id: 'q16-1',
        question: 'Une lentille convergente a :',
        options: ['Des bords épais', 'Des bords minces', 'Une forme cylindrique', 'Pas de foyer'],
        correctAnswer: 1,
        explanation: 'Une lentille convergente est plus épaisse au centre qu\'aux bords (bords minces).'
      },
      {
        id: 'q16-2',
        question: 'Le cristallin de l\'œil est :',
        options: ['Une lentille divergente', 'Une lentille convergente', 'Un miroir', 'Opaque'],
        correctAnswer: 1,
        explanation: 'Le cristallin est une lentille convergente qui forme l\'image sur la rétine.'
      },
      {
        id: 'q16-3',
        question: 'L\'accommodation permet :',
        options: ['De voir dans le noir', 'De faire la mise au point', 'De voir les ultraviolets', 'De voir plus loin que l\'horizon'],
        correctAnswer: 1,
        explanation: 'L\'accommodation est la déformation du cristallin pour voir net à différentes distances.'
      },
      {
        id: 'q16-4',
        question: 'Un myope voit flou :',
        options: ['De près', 'De loin', 'Toujours', 'Jamais'],
        correctAnswer: 1,
        explanation: 'Un myope voit flou de loin car l\'image se forme avant la rétine.'
      },
      {
        id: 'q16-5',
        question: 'Pour corriger la myopie, on utilise :',
        options: ['Une lentille convergente', 'Une lentille divergente', 'Un miroir', 'Aucune correction possible'],
        correctAnswer: 1,
        explanation: 'Une lentille divergente compense l\'œil trop convergent du myope.'
      }
    ]
  },
  {
    id: 'ex-17',
    chapterId: 'signaux',
    lessonId: '17',
    title: 'Son',
    description: 'Propagation et caractéristiques du son',
    difficulty: 'Facile',
    questions: [
      {
        id: 'q17-1',
        question: 'Le son est :',
        options: ['Une onde électromagnétique', 'Une vibration qui se propage', 'Un rayon lumineux', 'Un courant électrique'],
        correctAnswer: 1,
        explanation: 'Le son est une vibration mécanique qui se propage dans un milieu matériel.'
      },
      {
        id: 'q17-2',
        question: 'Le son peut se propager dans :',
        options: ['Le vide uniquement', 'L\'air, l\'eau et les solides', 'L\'air uniquement', 'Nulle part'],
        correctAnswer: 1,
        explanation: 'Le son a besoin d\'un milieu matériel pour se propager : air, eau, solides.'
      },
      {
        id: 'q17-3',
        question: 'La vitesse du son dans l\'air est environ :',
        options: ['34 m/s', '340 m/s', '3400 m/s', '340 000 m/s'],
        correctAnswer: 1,
        explanation: 'Le son se propage à environ 340 m/s dans l\'air à 20°C.'
      },
      {
        id: 'q17-4',
        question: 'La fréquence d\'un son s\'exprime en :',
        options: ['Mètres', 'Secondes', 'Hertz', 'Newtons'],
        correctAnswer: 2,
        explanation: 'La fréquence (nombre de vibrations par seconde) s\'exprime en Hertz (Hz).'
      },
      {
        id: 'q17-5',
        question: 'Un son grave a une fréquence :',
        options: ['Élevée', 'Basse', 'Nulle', 'Variable'],
        correctAnswer: 1,
        explanation: 'Son grave = basse fréquence. Son aigu = haute fréquence.'
      }
    ]
  },
  {
    id: 'ex-18',
    chapterId: 'signaux',
    lessonId: '18',
    title: 'Signaux et communication',
    description: 'Signaux analogiques et numériques',
    difficulty: 'Moyen',
    questions: [
      {
        id: 'q18-1',
        question: 'Un signal analogique :',
        options: ['Ne prend que les valeurs 0 et 1', 'Varie de façon continue', 'Est toujours numérique', 'Ne peut pas être converti'],
        correctAnswer: 1,
        explanation: 'Un signal analogique varie de façon continue dans le temps.'
      },
      {
        id: 'q18-2',
        question: 'Un signal numérique :',
        options: ['Varie de façon continue', 'Ne prend que des valeurs discrètes', 'Est toujours analogique', 'Ne peut pas être transmis'],
        correctAnswer: 1,
        explanation: 'Un signal numérique ne prend que des valeurs discrètes (0 et 1 en binaire).'
      },
      {
        id: 'q18-3',
        question: 'Avantage du numérique sur l\'analogique :',
        options: ['Plus cher', 'Se dégrade lors des copies', 'Pas de dégradation lors des copies', 'Plus lent'],
        correctAnswer: 2,
        explanation: 'Le numérique ne se dégrade pas lors des copies, contrairement à l\'analogique.'
      },
      {
        id: 'q18-4',
        question: 'Une fibre optique transmet l\'information par :',
        options: ['Des électrons', 'Des ondes radio', 'Des impulsions lumineuses', 'Des vibrations mécaniques'],
        correctAnswer: 2,
        explanation: 'Une fibre optique transmet des signaux lumineux qui se réfléchissent à l\'intérieur.'
      },
      {
        id: 'q18-5',
        question: 'L\'oreille humaine perçoit les sons de fréquence :',
        options: ['0 à 10 Hz', '20 à 20 000 Hz', '20 000 à 100 000 Hz', 'Toutes les fréquences'],
        correctAnswer: 1,
        explanation: 'L\'oreille humaine entend les sons entre 20 Hz et 20 000 Hz environ.'
      }
    ]
  }
]

// Exercices avec énoncés rédigés
export const problemExercises: ProblemExercise[] = [
  // MATIÈRE
  {
    id: 'prob-1',
    chapterId: 'matiere',
    lessonId: '4',
    title: 'Combustion du butane',
    context: 'Le butane (C₄H₁₀) est un gaz utilisé dans les briquets. Sa combustion complète produit du dioxyde de carbone et de l\'eau.',
    difficulty: 'Moyen',
    totalPoints: 12,
    steps: [
      {
        question: 'Écrire l\'équation non équilibrée de cette combustion.',
        hints: [
          { text: 'Les réactifs sont le butane et le dioxygène (O₂)', xpPenalty: 1 },
          { text: 'Les produits sont CO₂ et H₂O', xpPenalty: 1 }
        ],
        answer: 'C₄H₁₀ + O₂ → CO₂ + H₂O',
        points: 2
      },
      {
        question: 'Équilibrer cette équation chimique.',
        hints: [
          { text: 'Commence par équilibrer les atomes de carbone', xpPenalty: 1 },
          { text: 'Puis les atomes d\'hydrogène, et enfin l\'oxygène', xpPenalty: 2 }
        ],
        answer: '2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O',
        points: 5
      },
      {
        question: 'Si on brûle 58 g de butane, quelle masse de CO₂ est produite ? (M(C)=12, M(H)=1, M(O)=16)',
        hints: [
          { text: 'Calcule d\'abord la masse molaire du butane : M(C₄H₁₀) = 4×12 + 10×1', xpPenalty: 1 },
          { text: 'Utilise la stœchiométrie : 2 mol de butane donnent 8 mol de CO₂', xpPenalty: 2 }
        ],
        answer: 'M(C₄H₁₀) = 58 g/mol. 58 g = 1 mol de butane. D\'après l\'équation, 2 mol butane → 8 mol CO₂, donc 1 mol → 4 mol CO₂. M(CO₂) = 44 g/mol. Masse CO₂ = 4 × 44 = 176 g.',
        points: 5
      }
    ]
  },
  {
    id: 'prob-2',
    chapterId: 'matiere',
    lessonId: '6',
    title: 'Préparation d\'une solution',
    context: 'On souhaite préparer 500 mL d\'une solution de sulfate de cuivre de concentration 20 g/L.',
    difficulty: 'Facile',
    totalPoints: 10,
    steps: [
      {
        question: 'Quelle masse de sulfate de cuivre faut-il peser ?',
        hints: [
          { text: 'Utilise la formule C = m/V', xpPenalty: 1 },
          { text: 'm = C × V, attention aux unités !', xpPenalty: 1 }
        ],
        answer: 'm = C × V = 20 × 0,5 = 10 g de sulfate de cuivre.',
        points: 3
      },
      {
        question: 'Décrire le protocole de préparation.',
        answer: '1) Peser 10 g de sulfate de cuivre. 2) Verser dans une fiole jaugée de 500 mL. 3) Ajouter de l\'eau distillée jusqu\'au 2/3. 4) Agiter pour dissoudre. 5) Compléter jusqu\'au trait de jauge. 6) Homogénéiser.',
        points: 4
      },
      {
        question: 'On prélève 100 mL de cette solution et on ajoute 400 mL d\'eau. Quelle est la nouvelle concentration ?',
        hints: [
          { text: 'La quantité de soluté ne change pas lors d\'une dilution', xpPenalty: 1 },
          { text: 'C₁V₁ = C₂V₂', xpPenalty: 1 }
        ],
        answer: 'C₁V₁ = C₂V₂. 20 × 0,1 = C₂ × 0,5. C₂ = 2/0,5 = 4 g/L.',
        points: 3
      }
    ]
  },

  // MOUVEMENTS
  {
    id: 'prob-3',
    chapterId: 'mouvements',
    lessonId: '7',
    title: 'Course à pied',
    context: 'Un coureur participe à un semi-marathon (21 km). Il parcourt les 10 premiers kilomètres en 50 minutes, puis les 11 km restants en 1h05.',
    difficulty: 'Facile',
    totalPoints: 10,
    steps: [
      {
        question: 'Calculer la vitesse moyenne sur les 10 premiers kilomètres.',
        hints: [
          { text: 'v = d/t, convertis les minutes en heures', xpPenalty: 1 }
        ],
        answer: 'v₁ = 10/(50/60) = 10/0,833 = 12 km/h.',
        points: 3
      },
      {
        question: 'Calculer la vitesse moyenne sur les 11 km restants.',
        answer: 'v₂ = 11/(65/60) = 11/1,083 ≈ 10,15 km/h.',
        points: 3
      },
      {
        question: 'Calculer la vitesse moyenne sur tout le parcours.',
        hints: [
          { text: 'Vitesse moyenne = distance totale / temps total', xpPenalty: 1 }
        ],
        answer: 'Temps total = 50 + 65 = 115 min = 1,917 h. v = 21/1,917 ≈ 10,95 km/h.',
        points: 4
      }
    ]
  },
  {
    id: 'prob-4',
    chapterId: 'mouvements',
    lessonId: '9',
    title: 'L\'astronaute',
    context: 'Un astronaute a une masse de 75 kg. Sur Terre, g = 10 N/kg. Sur la Lune, g = 1,6 N/kg. Sur Mars, g = 3,7 N/kg.',
    difficulty: 'Facile',
    totalPoints: 12,
    steps: [
      {
        question: 'Calculer le poids de l\'astronaute sur Terre.',
        answer: 'P = m × g = 75 × 10 = 750 N.',
        points: 2
      },
      {
        question: 'Calculer son poids sur la Lune.',
        answer: 'P = m × g = 75 × 1,6 = 120 N.',
        points: 2
      },
      {
        question: 'Calculer son poids sur Mars.',
        answer: 'P = m × g = 75 × 3,7 = 277,5 N.',
        points: 2
      },
      {
        question: 'Sa masse change-t-elle selon la planète ? Justifier.',
        answer: 'Non, la masse est une propriété intrinsèque de la matière. Elle reste de 75 kg partout. Seul le poids change car g varie.',
        points: 3
      },
      {
        question: 'Sur quelle planète l\'astronaute sauterait-il le plus haut ? Pourquoi ?',
        answer: 'Sur la Lune, car c\'est là que son poids est le plus faible. Avec la même force musculaire, il pourrait s\'élever plus haut.',
        points: 3
      }
    ]
  },

  // ÉNERGIE
  {
    id: 'prob-5',
    chapterId: 'energie',
    lessonId: '11',
    title: 'Chute d\'une balle',
    context: 'Une balle de tennis de masse 60 g est lâchée sans vitesse initiale d\'une hauteur de 2 m. On prend g = 10 N/kg.',
    difficulty: 'Moyen',
    totalPoints: 14,
    steps: [
      {
        question: 'Calculer l\'énergie potentielle de pesanteur de la balle au départ.',
        hints: [
          { text: 'Epp = m × g × h, attention à convertir la masse en kg', xpPenalty: 1 }
        ],
        answer: 'Epp = m × g × h = 0,06 × 10 × 2 = 1,2 J.',
        points: 3
      },
      {
        question: 'Quelle est l\'énergie cinétique de la balle au départ ?',
        answer: 'Ec = 0 J car la balle est lâchée sans vitesse initiale (v = 0).',
        points: 2
      },
      {
        question: 'Calculer l\'énergie mécanique de la balle au départ.',
        answer: 'Em = Ec + Epp = 0 + 1,2 = 1,2 J.',
        points: 2
      },
      {
        question: 'En négligeant les frottements, quelle est l\'énergie mécanique juste avant le rebond ?',
        hints: [
          { text: 'L\'énergie mécanique se conserve s\'il n\'y a pas de frottements', xpPenalty: 1 }
        ],
        answer: 'Em = 1,2 J (conservation de l\'énergie mécanique).',
        points: 2
      },
      {
        question: 'Calculer la vitesse de la balle juste avant le rebond.',
        hints: [
          { text: 'Au sol, h = 0 donc Epp = 0, toute l\'énergie est cinétique', xpPenalty: 1 },
          { text: 'Ec = ½mv², donc v = √(2Ec/m)', xpPenalty: 2 }
        ],
        answer: 'Au sol : Epp = 0, donc Ec = Em = 1,2 J. Ec = ½mv², donc v = √(2×1,2/0,06) = √40 ≈ 6,3 m/s.',
        points: 5
      }
    ]
  },
  {
    id: 'prob-6',
    chapterId: 'energie',
    lessonId: '13',
    title: 'Facture d\'électricité',
    context: 'Une famille possède les appareils suivants :\n- Un réfrigérateur de 100 W fonctionnant 24h/24\n- Un téléviseur de 150 W utilisé 4h par jour\n- Un four de 2000 W utilisé 30 min par jour\nLe prix du kWh est de 0,20 €.',
    difficulty: 'Moyen',
    totalPoints: 14,
    steps: [
      {
        question: 'Calculer l\'énergie consommée par le réfrigérateur en un jour.',
        answer: 'E = P × t = 100 × 24 = 2400 Wh = 2,4 kWh.',
        points: 2
      },
      {
        question: 'Calculer l\'énergie consommée par le téléviseur en un jour.',
        answer: 'E = P × t = 150 × 4 = 600 Wh = 0,6 kWh.',
        points: 2
      },
      {
        question: 'Calculer l\'énergie consommée par le four en un jour.',
        answer: 'E = P × t = 2000 × 0,5 = 1000 Wh = 1 kWh.',
        points: 2
      },
      {
        question: 'Calculer l\'énergie totale consommée en un jour.',
        answer: 'E_totale = 2,4 + 0,6 + 1 = 4 kWh par jour.',
        points: 2
      },
      {
        question: 'Calculer le coût de l\'électricité pour ces appareils sur un mois (30 jours).',
        answer: 'E_mois = 4 × 30 = 120 kWh. Coût = 120 × 0,20 = 24 €.',
        points: 3
      },
      {
        question: 'Quel appareil consomme le plus ? Proposer une solution pour réduire la facture.',
        answer: 'Le réfrigérateur consomme le plus (2,4 kWh/jour). Pour réduire : choisir un réfrigérateur de classe A+++, ne pas laisser la porte ouverte, le placer loin des sources de chaleur.',
        points: 3
      }
    ]
  },

  // SIGNAUX
  {
    id: 'prob-7',
    chapterId: 'signaux',
    lessonId: '15',
    title: 'L\'orage',
    context: 'Lors d\'un orage, on voit l\'éclair puis on entend le tonnerre 6 secondes plus tard. La vitesse du son dans l\'air est 340 m/s. La vitesse de la lumière est 3 × 10⁸ m/s.',
    difficulty: 'Facile',
    totalPoints: 10,
    steps: [
      {
        question: 'Pourquoi voit-on l\'éclair avant d\'entendre le tonnerre ?',
        answer: 'La lumière se déplace beaucoup plus vite que le son (300 000 km/s contre 340 m/s). Elle nous parvient quasi instantanément.',
        points: 2
      },
      {
        question: 'À quelle distance se trouve l\'orage ?',
        hints: [
          { text: 'On peut négliger le temps de propagation de la lumière', xpPenalty: 1 },
          { text: 'd = v × t pour le son', xpPenalty: 1 }
        ],
        answer: 'd = v × t = 340 × 6 = 2040 m ≈ 2 km.',
        points: 4
      },
      {
        question: 'Combien de temps la lumière met-elle pour parcourir cette distance ?',
        answer: 't = d/v = 2040/(3×10⁸) = 6,8 × 10⁻⁶ s ≈ 7 μs (quasi instantané).',
        points: 4
      }
    ]
  },
  {
    id: 'prob-8',
    chapterId: 'signaux',
    lessonId: '17',
    title: 'Note de musique',
    context: 'Le La du diapason a une fréquence de 440 Hz. La vitesse du son dans l\'air est 340 m/s.',
    difficulty: 'Moyen',
    totalPoints: 12,
    steps: [
      {
        question: 'Calculer la période de cette note.',
        hints: [
          { text: 'T = 1/f', xpPenalty: 1 }
        ],
        answer: 'T = 1/f = 1/440 ≈ 0,00227 s = 2,27 ms.',
        points: 3
      },
      {
        question: 'Calculer la longueur d\'onde de ce son dans l\'air.',
        hints: [
          { text: 'λ = v × T ou λ = v/f', xpPenalty: 1 }
        ],
        answer: 'λ = v/f = 340/440 ≈ 0,77 m = 77 cm.',
        points: 4
      },
      {
        question: 'Le La de l\'octave supérieure a une fréquence double (880 Hz). Quelle est sa longueur d\'onde ?',
        answer: 'λ = v/f = 340/880 ≈ 0,39 m = 39 cm.',
        points: 3
      },
      {
        question: 'Ce son de 440 Hz est-il audible par l\'oreille humaine ?',
        answer: 'Oui, car 440 Hz est compris entre 20 Hz et 20 000 Hz, qui sont les limites de l\'audition humaine.',
        points: 2
      }
    ]
  }
]

// Annales du Brevet
export const annales: Annale[] = [
  {
    id: 'annale-2023-metropole',
    year: 2023,
    session: 'Métropole - Juin',
    exercises: [
      {
        id: 'annale-2023-ex1',
        year: 2023,
        session: 'Métropole',
        title: 'Exercice 1 - Chimie',
        theme: 'Transformations chimiques',
        points: 25,
        statement: 'Le propane (C₃H₈) est un gaz utilisé pour le chauffage. Sa combustion complète nécessite du dioxygène et produit du dioxyde de carbone et de l\'eau.',
        questions: [
          { question: 'Écrire l\'équation de la combustion complète du propane.' },
          { question: 'Équilibrer cette équation.' },
          { question: 'Identifier les réactifs et les produits.' },
          { question: 'Expliquer pourquoi la masse se conserve lors de cette réaction.' }
        ],
        correction: '1. C₃H₈ + O₂ → CO₂ + H₂O\n2. C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O\n3. Réactifs : propane (C₃H₈) et dioxygène (O₂). Produits : dioxyde de carbone (CO₂) et eau (H₂O).\n4. La masse se conserve car les atomes ne sont ni créés ni détruits, ils se réorganisent. Le nombre de chaque type d\'atome est le même avant et après la réaction.'
      },
      {
        id: 'annale-2023-ex2',
        year: 2023,
        session: 'Métropole',
        title: 'Exercice 2 - Mécanique',
        theme: 'Forces et mouvement',
        points: 25,
        statement: 'Un objet de masse 500 g est posé sur une table horizontale. On prend g = 10 N/kg.',
        questions: [
          { question: 'Calculer le poids de l\'objet.' },
          { question: 'L\'objet est immobile. Que peut-on dire de la somme des forces ?' },
          { question: 'Représenter les forces s\'exerçant sur l\'objet avec l\'échelle 1 cm = 1 N.' },
          { question: 'Nommer et caractériser chaque force.' }
        ],
        correction: '1. P = m × g = 0,5 × 10 = 5 N\n2. L\'objet est en équilibre donc la somme des forces est nulle.\n3. Deux vecteurs verticaux de 5 cm chacun : un vers le bas (poids) et un vers le haut (réaction).\n4. Poids : point d\'application au centre de gravité, direction verticale, sens vers le bas, intensité 5 N. Réaction : point d\'application au contact table/objet, direction verticale, sens vers le haut, intensité 5 N.'
      },
      {
        id: 'annale-2023-ex3',
        year: 2023,
        session: 'Métropole',
        title: 'Exercice 3 - Énergie',
        theme: 'Conversions d\'énergie',
        points: 25,
        statement: 'Une éolienne convertit l\'énergie du vent en électricité. Elle fournit une puissance de 2 MW pendant 8 heures.',
        questions: [
          { question: 'Quelle forme d\'énergie possède le vent ?' },
          { question: 'Calculer l\'énergie électrique produite en kWh.' },
          { question: 'Si le rendement est de 40%, quelle énergie cinétique le vent a-t-il fournie ?' },
          { question: 'L\'énergie éolienne est-elle renouvelable ? Justifier.' }
        ],
        correction: '1. Le vent possède de l\'énergie cinétique (due à son mouvement).\n2. E = P × t = 2000 kW × 8 h = 16 000 kWh = 16 MWh\n3. Rendement = E_utile/E_fournie, donc E_fournie = E_utile/η = 16000/0,4 = 40 000 kWh\n4. Oui, l\'énergie éolienne est renouvelable car le vent est un phénomène naturel permanent, lié aux différences de température dans l\'atmosphère.'
      },
      {
        id: 'annale-2023-ex4',
        year: 2023,
        session: 'Métropole',
        title: 'Exercice 4 - Signaux',
        theme: 'Son et lumière',
        points: 25,
        statement: 'Un concert a lieu en plein air. Les spectateurs sont à 170 m de la scène. Vitesse du son : 340 m/s.',
        questions: [
          { question: 'Combien de temps met le son pour atteindre les spectateurs ?' },
          { question: 'Le son produit par un instrument a une fréquence de 440 Hz. Calculer sa période.' },
          { question: 'Ce son est-il audible ? Justifier.' },
          { question: 'Pourquoi le son des écrans géants doit-il être retardé électroniquement ?' }
        ],
        correction: '1. t = d/v = 170/340 = 0,5 s\n2. T = 1/f = 1/440 ≈ 0,00227 s = 2,27 ms\n3. Oui, car 440 Hz est dans la plage audible (20 Hz à 20 000 Hz).\n4. La lumière des écrans arrive quasi instantanément, mais le son direct met 0,5 s. Pour synchroniser image et son, on retarde le son des écrans de 0,5 s.'
      }
    ]
  },
  {
    id: 'annale-2024-metropole',
    year: 2024,
    session: 'Métropole - Juin',
    exercises: [
      {
        id: 'annale-2024-ex1',
        year: 2024,
        session: 'Métropole',
        title: 'Exercice 1 - Atomes et ions',
        theme: 'Structure de la matière',
        points: 20,
        statement: 'L\'atome de sodium (Na) a pour numéro atomique Z = 11 et nombre de masse A = 23.',
        questions: [
          { question: 'Combien de protons, neutrons et électrons possède cet atome ?' },
          { question: 'L\'ion sodium Na⁺ se forme. Expliquer comment.' },
          { question: 'Combien d\'électrons possède l\'ion Na⁺ ?' },
          { question: 'Le chlore forme l\'ion Cl⁻. Expliquer la formation du sel NaCl.' }
        ],
        correction: '1. Protons = Z = 11. Neutrons = A - Z = 23 - 11 = 12. Électrons = 11 (atome neutre).\n2. L\'atome de sodium perd un électron pour devenir plus stable, formant l\'ion Na⁺.\n3. Na⁺ possède 10 électrons (11 - 1 = 10).\n4. Na⁺ (cation) et Cl⁻ (anion) s\'attirent par interaction électrostatique pour former le cristal de NaCl (sel).'
      },
      {
        id: 'annale-2024-ex2',
        year: 2024,
        session: 'Métropole',
        title: 'Exercice 2 - Mouvement et gravitation',
        theme: 'Mécanique',
        points: 25,
        statement: 'Un satellite géostationnaire orbite autour de la Terre à 36 000 km d\'altitude. Le rayon de la Terre est 6 400 km.',
        questions: [
          { question: 'Quelle force maintient le satellite en orbite ?' },
          { question: 'Calculer la distance entre le satellite et le centre de la Terre.' },
          { question: 'Le satellite fait un tour complet en 24h. Calculer sa vitesse en km/h.' },
          { question: 'Pourquoi dit-on qu\'il est "géostationnaire" ?' }
        ],
        correction: '1. La force gravitationnelle (attraction de la Terre sur le satellite).\n2. d = 36 000 + 6 400 = 42 400 km\n3. Circonférence = 2πr = 2 × 3,14 × 42 400 ≈ 266 400 km. v = d/t = 266 400/24 ≈ 11 100 km/h\n4. Il fait un tour en 24h comme la Terre, donc il reste toujours au-dessus du même point terrestre. C\'est utile pour les télécommunications.'
      },
      {
        id: 'annale-2024-ex3',
        year: 2024,
        session: 'Métropole',
        title: 'Exercice 3 - Électricité',
        theme: 'Puissance et énergie',
        points: 30,
        statement: 'Un chauffe-eau électrique de puissance 2000 W chauffe 100 L d\'eau. Le rendement est de 90%. Prix du kWh : 0,18 €.',
        questions: [
          { question: 'Exprimer l\'énergie électrique consommée si le chauffe-eau fonctionne pendant 3h.' },
          { question: 'Calculer l\'énergie réellement utilisée pour chauffer l\'eau.' },
          { question: 'Où est passée l\'énergie "perdue" ?' },
          { question: 'Calculer le coût de cette chauffe.' }
        ],
        correction: '1. E = P × t = 2000 W × 3 h = 6000 Wh = 6 kWh\n2. E_utile = η × E_fournie = 0,9 × 6 = 5,4 kWh\n3. L\'énergie perdue (0,6 kWh) est dissipée dans l\'environnement sous forme de chaleur (isolation imparfaite).\n4. Coût = 6 × 0,18 = 1,08 €'
      },
      {
        id: 'annale-2024-ex4',
        year: 2024,
        session: 'Métropole',
        title: 'Exercice 4 - Optique',
        theme: 'Lumière et vision',
        points: 25,
        statement: 'L\'œil humain fonctionne comme un appareil optique. Le cristallin est une lentille convergente qui forme une image sur la rétine.',
        questions: [
          { question: 'Quelle est la particularité d\'une lentille convergente ?' },
          { question: 'L\'image sur la rétine est-elle droite ou renversée ?' },
          { question: 'Un myope voit flou de loin. Où se forme l\'image dans son œil ?' },
          { question: 'Quel type de lentille corrige la myopie ? Pourquoi ?' }
        ],
        correction: '1. Une lentille convergente concentre les rayons lumineux parallèles en un point (le foyer). Elle est plus épaisse au centre qu\'aux bords.\n2. L\'image sur la rétine est renversée. Le cerveau la remet à l\'endroit.\n3. Chez un myope, l\'image se forme avant la rétine (œil trop long ou trop convergent).\n4. Une lentille divergente, car elle écarte les rayons avant qu\'ils n\'entrent dans l\'œil, compensant l\'excès de convergence.'
      }
    ]
  }
]
