export interface Flashcard {
  id: string
  chapterId: string
  category: string
  front: string
  back: string
  math?: string
  tip?: string
}

export const flashcards: Flashcard[] = [
  // MATIÈRE - Structure de l'atome
  {
    id: 'fc-1',
    chapterId: 'matiere',
    category: 'Structure de l\'atome',
    front: 'De quoi est constitué un atome ?',
    back: 'Un noyau central (protons + neutrons) et des électrons qui gravitent autour.',
    tip: 'Le noyau est très petit par rapport à l\'atome (100 000 fois plus petit !)'
  },
  {
    id: 'fc-2',
    chapterId: 'matiere',
    category: 'Structure de l\'atome',
    front: 'Quelle est la charge du proton, du neutron et de l\'électron ?',
    back: 'Proton : charge positive (+). Neutron : pas de charge. Électron : charge négative (-).',
    tip: 'Un atome est électriquement neutre : nombre de protons = nombre d\'électrons'
  },
  {
    id: 'fc-3',
    chapterId: 'matiere',
    category: 'Structure de l\'atome',
    front: 'Qu\'est-ce que le numéro atomique Z ?',
    back: 'C\'est le nombre de protons dans le noyau. Il définit l\'élément chimique.',
    math: 'Z = \\text{nombre de protons}',
  },
  {
    id: 'fc-4',
    chapterId: 'matiere',
    category: 'Structure de l\'atome',
    front: 'Qu\'est-ce que le nombre de masse A ?',
    back: 'C\'est le nombre total de nucléons (protons + neutrons) dans le noyau.',
    math: 'A = Z + N',
    tip: 'N = nombre de neutrons'
  },
  {
    id: 'fc-5',
    chapterId: 'matiere',
    category: 'Structure de l\'atome',
    front: 'Quel est l\'ordre de grandeur de la taille d\'un atome ?',
    back: '10⁻¹⁰ mètre, soit 0,1 nanomètre.',
    math: '\\text{Taille atome} \\approx 10^{-10} \\text{ m}',
  },

  // MATIÈRE - Classification périodique
  {
    id: 'fc-6',
    chapterId: 'matiere',
    category: 'Classification périodique',
    front: 'Comment sont classés les éléments dans le tableau périodique ?',
    back: 'Par numéro atomique Z croissant, en lignes (périodes) et colonnes (familles).',
    tip: 'Les éléments d\'une même colonne ont des propriétés chimiques similaires'
  },
  {
    id: 'fc-7',
    chapterId: 'matiere',
    category: 'Classification périodique',
    front: 'Quels éléments trouve-t-on dans la colonne 18 (dernière colonne) ?',
    back: 'Les gaz nobles : hélium, néon, argon... Ils sont très stables et peu réactifs.',
  },
  {
    id: 'fc-8',
    chapterId: 'matiere',
    category: 'Classification périodique',
    front: 'Que représente une période (ligne) du tableau périodique ?',
    back: 'Les éléments d\'une même période ont le même nombre de couches électroniques.',
  },

  // MATIÈRE - Ions et molécules
  {
    id: 'fc-9',
    chapterId: 'matiere',
    category: 'Ions et molécules',
    front: 'Qu\'est-ce qu\'un ion ?',
    back: 'Un atome ou groupe d\'atomes qui a gagné ou perdu un ou plusieurs électrons.',
    tip: 'Perte d\'e⁻ → cation (+). Gain d\'e⁻ → anion (-)'
  },
  {
    id: 'fc-10',
    chapterId: 'matiere',
    category: 'Ions et molécules',
    front: 'Formule de l\'ion sodium et de l\'ion chlorure ?',
    back: 'Ion sodium : Na⁺ (perd 1 e⁻). Ion chlorure : Cl⁻ (gagne 1 e⁻).',
    math: 'Na^+ \\quad Cl^-',
  },
  {
    id: 'fc-11',
    chapterId: 'matiere',
    category: 'Ions et molécules',
    front: 'Qu\'est-ce qu\'une molécule ?',
    back: 'Un assemblage d\'au moins deux atomes liés par des liaisons covalentes.',
    tip: 'Exemple : H₂O est une molécule formée de 2 atomes H et 1 atome O'
  },
  {
    id: 'fc-12',
    chapterId: 'matiere',
    category: 'Ions et molécules',
    front: 'Formule de l\'eau, du dioxyde de carbone et du dioxygène ?',
    back: 'Eau : H₂O. Dioxyde de carbone : CO₂. Dioxygène : O₂.',
    math: 'H_2O \\quad CO_2 \\quad O_2',
  },

  // MATIÈRE - Transformations chimiques
  {
    id: 'fc-13',
    chapterId: 'matiere',
    category: 'Transformations chimiques',
    front: 'Qu\'est-ce qu\'une transformation chimique ?',
    back: 'Une transformation où les espèces chimiques initiales (réactifs) sont transformées en nouvelles espèces (produits).',
    tip: 'Les atomes se réarrangent mais ne disparaissent pas !'
  },
  {
    id: 'fc-14',
    chapterId: 'matiere',
    category: 'Transformations chimiques',
    front: 'Comment équilibrer une équation chimique ?',
    back: 'En ajoutant des coefficients devant les formules pour avoir le même nombre de chaque atome des deux côtés.',
    tip: 'Conservation des atomes : même nombre de chaque élément à gauche et à droite'
  },
  {
    id: 'fc-15',
    chapterId: 'matiere',
    category: 'Transformations chimiques',
    front: 'Équation de combustion du méthane ?',
    back: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O',
    math: 'CH_4 + 2 O_2 \\rightarrow CO_2 + 2 H_2O',
  },
  {
    id: 'fc-16',
    chapterId: 'matiere',
    category: 'Transformations chimiques',
    front: 'Quelle est la loi de conservation de la masse (Lavoisier) ?',
    back: 'La masse totale des réactifs égale la masse totale des produits.',
    math: 'm_{\\text{réactifs}} = m_{\\text{produits}}',
    tip: '"Rien ne se perd, rien ne se crée, tout se transforme"'
  },

  // MATIÈRE - Solutions
  {
    id: 'fc-17',
    chapterId: 'matiere',
    category: 'Solutions',
    front: 'Qu\'est-ce qu\'une solution ?',
    back: 'Un mélange homogène d\'un soluté (ce qui est dissous) dans un solvant (ce qui dissout).',
    tip: 'L\'eau est le solvant le plus courant'
  },
  {
    id: 'fc-18',
    chapterId: 'matiere',
    category: 'Solutions',
    front: 'Formule de la concentration massique ?',
    back: 'C = m/V où m est la masse de soluté et V le volume de solution.',
    math: 'C = \\frac{m}{V} \\quad (\\text{g/L})',
  },
  {
    id: 'fc-19',
    chapterId: 'matiere',
    category: 'Solutions',
    front: 'Comment diluer une solution ?',
    back: 'On ajoute du solvant. La concentration diminue mais la quantité de soluté reste la même.',
    math: 'C_1 V_1 = C_2 V_2',
    tip: 'Toujours verser la solution concentrée dans l\'eau, pas l\'inverse !'
  },
  {
    id: 'fc-20',
    chapterId: 'matiere',
    category: 'Solutions',
    front: 'Qu\'est-ce que le pH ?',
    back: 'Une mesure de l\'acidité d\'une solution. pH < 7 = acide. pH = 7 = neutre. pH > 7 = basique.',
    tip: 'Plus le pH est bas, plus la solution est acide'
  },

  // MOUVEMENTS - Vitesse
  {
    id: 'fc-21',
    chapterId: 'mouvements',
    category: 'Vitesse',
    front: 'Formule de la vitesse moyenne ?',
    back: 'v = d/t où d est la distance parcourue et t la durée du parcours.',
    math: 'v = \\frac{d}{t}',
    tip: 'Unités : m/s ou km/h'
  },
  {
    id: 'fc-22',
    chapterId: 'mouvements',
    category: 'Vitesse',
    front: 'Comment convertir km/h en m/s ?',
    back: 'On divise par 3,6.',
    math: 'v_{m/s} = \\frac{v_{km/h}}{3,6}',
    tip: '1 km/h = 1000 m / 3600 s = 1/3,6 m/s'
  },
  {
    id: 'fc-23',
    chapterId: 'mouvements',
    category: 'Vitesse',
    front: 'Qu\'est-ce qu\'un mouvement uniforme ?',
    back: 'Un mouvement à vitesse constante. La trajectoire est une droite si le mouvement est rectiligne.',
  },
  {
    id: 'fc-24',
    chapterId: 'mouvements',
    category: 'Vitesse',
    front: 'Qu\'est-ce qu\'un mouvement uniformément accéléré ?',
    back: 'Un mouvement où la vitesse augmente régulièrement (accélération constante).',
    tip: 'Exemple : chute libre sans frottements'
  },

  // MOUVEMENTS - Forces
  {
    id: 'fc-25',
    chapterId: 'mouvements',
    category: 'Forces',
    front: 'Qu\'est-ce qu\'une force ?',
    back: 'Une action mécanique qui peut modifier le mouvement ou déformer un objet. Elle est caractérisée par un point d\'application, une direction, un sens et une intensité.',
    tip: 'L\'intensité se mesure en Newton (N)'
  },
  {
    id: 'fc-26',
    chapterId: 'mouvements',
    category: 'Forces',
    front: 'Comment représenter une force par un vecteur ?',
    back: 'Le vecteur a son origine au point d\'application, sa direction et son sens sont ceux de la force, et sa longueur est proportionnelle à l\'intensité.',
  },
  {
    id: 'fc-27',
    chapterId: 'mouvements',
    category: 'Forces',
    front: 'Qu\'est-ce que l\'équilibre des forces ?',
    back: 'Un objet est en équilibre si la somme des forces qui s\'exercent sur lui est nulle.',
    math: '\\sum \\vec{F} = \\vec{0}',
    tip: 'L\'objet est alors immobile ou en mouvement rectiligne uniforme'
  },
  {
    id: 'fc-28',
    chapterId: 'mouvements',
    category: 'Forces',
    front: 'Principe d\'inertie (1ère loi de Newton)',
    back: 'Si la somme des forces est nulle, l\'objet reste immobile ou conserve un mouvement rectiligne uniforme.',
  },

  // MOUVEMENTS - Poids et masse
  {
    id: 'fc-29',
    chapterId: 'mouvements',
    category: 'Poids et masse',
    front: 'Quelle est la différence entre masse et poids ?',
    back: 'La masse (en kg) est une propriété de la matière. Le poids (en N) est la force d\'attraction gravitationnelle.',
    tip: 'La masse ne change pas, le poids dépend de l\'endroit (Terre, Lune...)'
  },
  {
    id: 'fc-30',
    chapterId: 'mouvements',
    category: 'Poids et masse',
    front: 'Relation entre poids et masse ?',
    back: 'P = m × g où g est l\'intensité de la pesanteur (environ 10 N/kg sur Terre).',
    math: 'P = m \\times g',
    tip: 'g ≈ 10 N/kg sur Terre, ≈ 1,6 N/kg sur la Lune'
  },
  {
    id: 'fc-31',
    chapterId: 'mouvements',
    category: 'Poids et masse',
    front: 'Quelles sont les caractéristiques du poids ?',
    back: 'Point d\'application : centre de gravité. Direction : verticale. Sens : vers le bas. Intensité : P = m×g.',
  },

  // MOUVEMENTS - Gravitation
  {
    id: 'fc-32',
    chapterId: 'mouvements',
    category: 'Gravitation',
    front: 'Qu\'est-ce que la gravitation universelle ?',
    back: 'Toute masse attire toute autre masse. L\'intensité dépend des masses et de la distance.',
    tip: 'C\'est Newton qui l\'a découverte en 1687'
  },
  {
    id: 'fc-33',
    chapterId: 'mouvements',
    category: 'Gravitation',
    front: 'De quoi dépend la force gravitationnelle ?',
    back: 'Elle est proportionnelle aux masses et inversement proportionnelle au carré de la distance.',
    math: 'F = G \\frac{m_1 \\times m_2}{d^2}',
  },
  {
    id: 'fc-34',
    chapterId: 'mouvements',
    category: 'Gravitation',
    front: 'Qu\'est-ce qui maintient les planètes en orbite autour du Soleil ?',
    back: 'La force gravitationnelle exercée par le Soleil sur les planètes.',
  },

  // ÉNERGIE - Formes d'énergie
  {
    id: 'fc-35',
    chapterId: 'energie',
    category: 'Formes d\'énergie',
    front: 'Quelles sont les principales formes d\'énergie ?',
    back: 'Cinétique, potentielle (gravitationnelle, élastique), thermique, chimique, nucléaire, électrique, lumineuse.',
  },
  {
    id: 'fc-36',
    chapterId: 'energie',
    category: 'Formes d\'énergie',
    front: 'Qu\'est-ce que l\'énergie cinétique ?',
    back: 'L\'énergie liée au mouvement d\'un objet.',
    math: 'E_c = \\frac{1}{2} m v^2',
    tip: 'Elle dépend de la masse et du carré de la vitesse'
  },
  {
    id: 'fc-37',
    chapterId: 'energie',
    category: 'Formes d\'énergie',
    front: 'Qu\'est-ce que l\'énergie potentielle de pesanteur ?',
    back: 'L\'énergie d\'un objet due à sa position en hauteur.',
    math: 'E_{pp} = m \\times g \\times h',
    tip: 'h = hauteur par rapport à un niveau de référence'
  },
  {
    id: 'fc-38',
    chapterId: 'energie',
    category: 'Formes d\'énergie',
    front: 'Qu\'est-ce que l\'énergie mécanique ?',
    back: 'La somme de l\'énergie cinétique et de l\'énergie potentielle.',
    math: 'E_m = E_c + E_{pp}',
  },

  // ÉNERGIE - Conversions
  {
    id: 'fc-39',
    chapterId: 'energie',
    category: 'Conversions d\'énergie',
    front: 'Qu\'est-ce qu\'une chaîne énergétique ?',
    back: 'Un schéma montrant les conversions d\'énergie dans un système.',
    tip: 'On représente les formes d\'énergie et les convertisseurs'
  },
  {
    id: 'fc-40',
    chapterId: 'energie',
    category: 'Conversions d\'énergie',
    front: 'Principe de conservation de l\'énergie ?',
    back: 'L\'énergie ne peut être ni créée ni détruite, seulement convertie d\'une forme à une autre.',
    tip: 'L\'énergie totale se conserve, mais peut se "perdre" sous forme de chaleur'
  },
  {
    id: 'fc-41',
    chapterId: 'energie',
    category: 'Conversions d\'énergie',
    front: 'Qu\'est-ce qu\'une source d\'énergie renouvelable ?',
    back: 'Une source qui se reconstitue plus vite qu\'elle n\'est consommée : solaire, éolien, hydraulique, biomasse...',
  },
  {
    id: 'fc-42',
    chapterId: 'energie',
    category: 'Conversions d\'énergie',
    front: 'Exemples de sources d\'énergie non renouvelables ?',
    back: 'Charbon, pétrole, gaz naturel (fossiles) et uranium (nucléaire).',
    tip: 'Ces ressources mettent des millions d\'années à se former'
  },

  // ÉNERGIE - Électricité
  {
    id: 'fc-43',
    chapterId: 'energie',
    category: 'Électricité',
    front: 'Formule de la puissance électrique ?',
    back: 'P = U × I où U est la tension et I l\'intensité.',
    math: 'P = U \\times I \\quad (\\text{Watt})',
    tip: 'P en watts (W), U en volts (V), I en ampères (A)'
  },
  {
    id: 'fc-44',
    chapterId: 'energie',
    category: 'Électricité',
    front: 'Formule de l\'énergie électrique ?',
    back: 'E = P × t où P est la puissance et t la durée.',
    math: 'E = P \\times t \\quad (\\text{Joule ou kWh})',
    tip: '1 kWh = 3 600 000 J'
  },
  {
    id: 'fc-45',
    chapterId: 'energie',
    category: 'Électricité',
    front: 'Loi d\'Ohm ?',
    back: 'U = R × I où R est la résistance en ohms (Ω).',
    math: 'U = R \\times I',
    tip: 'Un conducteur ohmique suit cette loi'
  },

  // ÉNERGIE - Rendement
  {
    id: 'fc-46',
    chapterId: 'energie',
    category: 'Rendement',
    front: 'Définition du rendement ?',
    back: 'Rapport entre l\'énergie utile et l\'énergie fournie.',
    math: '\\eta = \\frac{E_{\\text{utile}}}{E_{\\text{fournie}}}',
    tip: 'Le rendement est toujours ≤ 1 (ou ≤ 100%)'
  },
  {
    id: 'fc-47',
    chapterId: 'energie',
    category: 'Rendement',
    front: 'Pourquoi le rendement est-il toujours inférieur à 100% ?',
    back: 'Car une partie de l\'énergie est toujours perdue sous forme de chaleur (frottements, effet Joule...).',
  },

  // SIGNAUX - Lumière
  {
    id: 'fc-48',
    chapterId: 'signaux',
    category: 'Lumière',
    front: 'Quelle est la vitesse de la lumière dans le vide ?',
    back: 'c = 3 × 10⁸ m/s (environ 300 000 km/s).',
    math: 'c = 3 \\times 10^8 \\text{ m/s}',
  },
  {
    id: 'fc-49',
    chapterId: 'signaux',
    category: 'Lumière',
    front: 'Qu\'est-ce que la lumière blanche ?',
    back: 'Un mélange de toutes les couleurs du spectre visible (rouge, orange, jaune, vert, bleu, violet).',
    tip: 'Un prisme peut décomposer la lumière blanche'
  },
  {
    id: 'fc-50',
    chapterId: 'signaux',
    category: 'Lumière',
    front: 'Qu\'est-ce qu\'une année-lumière ?',
    back: 'La distance parcourue par la lumière en un an.',
    math: '1 \\text{ a.l.} \\approx 9,46 \\times 10^{15} \\text{ m}',
    tip: 'C\'est une unité de distance, pas de temps !'
  },

  // SIGNAUX - Lentilles et vision
  {
    id: 'fc-51',
    chapterId: 'signaux',
    category: 'Lentilles',
    front: 'Différence entre lentille convergente et divergente ?',
    back: 'Une lentille convergente concentre les rayons parallèles en un point (foyer). Une lentille divergente les écarte.',
    tip: 'Convergente : bords minces. Divergente : bords épais'
  },
  {
    id: 'fc-52',
    chapterId: 'signaux',
    category: 'Lentilles',
    front: 'Qu\'est-ce que la distance focale ?',
    back: 'La distance entre le centre de la lentille et le foyer. Elle caractérise la puissance de la lentille.',
    math: 'f \\text{ en mètres}',
  },
  {
    id: 'fc-53',
    chapterId: 'signaux',
    category: 'Vision',
    front: 'Comment fonctionne l\'œil humain ?',
    back: 'La cornée et le cristallin (lentille convergente) forment une image renversée sur la rétine.',
    tip: 'Le cerveau remet l\'image à l\'endroit !'
  },
  {
    id: 'fc-54',
    chapterId: 'signaux',
    category: 'Vision',
    front: 'Qu\'est-ce que l\'accommodation ?',
    back: 'La capacité du cristallin à se déformer pour faire la mise au point sur des objets proches ou lointains.',
  },
  {
    id: 'fc-55',
    chapterId: 'signaux',
    category: 'Vision',
    front: 'Myopie et hypermétropie : quelles corrections ?',
    back: 'Myopie : lentille divergente (œil trop convergent). Hypermétropie : lentille convergente (œil pas assez convergent).',
  },

  // SIGNAUX - Son
  {
    id: 'fc-56',
    chapterId: 'signaux',
    category: 'Son',
    front: 'Qu\'est-ce qu\'un son ?',
    back: 'Une vibration qui se propage dans un milieu matériel (air, eau, solide...).',
    tip: 'Le son ne se propage pas dans le vide'
  },
  {
    id: 'fc-57',
    chapterId: 'signaux',
    category: 'Son',
    front: 'Vitesse du son dans l\'air ?',
    back: 'Environ 340 m/s à 20°C.',
    math: 'v_{\\text{son}} \\approx 340 \\text{ m/s}',
    tip: 'Beaucoup plus lente que la lumière !'
  },
  {
    id: 'fc-58',
    chapterId: 'signaux',
    category: 'Son',
    front: 'Qu\'est-ce que la fréquence d\'un son ?',
    back: 'Le nombre de vibrations par seconde, mesurée en Hertz (Hz).',
    math: 'f = \\frac{1}{T}',
    tip: 'Son grave = basse fréquence. Son aigu = haute fréquence'
  },
  {
    id: 'fc-59',
    chapterId: 'signaux',
    category: 'Son',
    front: 'Quelle est la plage de fréquences audibles par l\'homme ?',
    back: 'De 20 Hz à 20 000 Hz.',
    tip: 'En dessous : infrasons. Au-dessus : ultrasons'
  },
  {
    id: 'fc-60',
    chapterId: 'signaux',
    category: 'Son',
    front: 'Relation entre période et fréquence ?',
    back: 'La période T est l\'inverse de la fréquence f.',
    math: 'T = \\frac{1}{f}',
    tip: 'T en secondes, f en Hertz'
  },

  // SIGNAUX - Communication
  {
    id: 'fc-61',
    chapterId: 'signaux',
    category: 'Communication',
    front: 'Qu\'est-ce qu\'un signal analogique ?',
    back: 'Un signal qui varie de façon continue dans le temps (ex: microphone).',
  },
  {
    id: 'fc-62',
    chapterId: 'signaux',
    category: 'Communication',
    front: 'Qu\'est-ce qu\'un signal numérique ?',
    back: 'Un signal qui ne prend que des valeurs discrètes (0 et 1 en binaire).',
    tip: 'Plus facile à stocker et transmettre sans perte'
  },
  {
    id: 'fc-63',
    chapterId: 'signaux',
    category: 'Communication',
    front: 'Avantages du numérique sur l\'analogique ?',
    back: 'Pas de dégradation lors de la copie, compression possible, correction d\'erreurs, stockage facile.',
  },
  {
    id: 'fc-64',
    chapterId: 'signaux',
    category: 'Communication',
    front: 'Comment l\'information se propage-t-elle dans une fibre optique ?',
    back: 'Par des impulsions lumineuses qui se réfléchissent à l\'intérieur de la fibre.',
    tip: 'Très haut débit car la lumière est très rapide'
  },
]
