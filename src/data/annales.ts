/**
 * Annales du Brevet de Physique-Chimie
 * Chaque annale contient plusieurs exercices avec questions
 */

export interface AnnaleQuestion {
  id: string
  text: string
  math?: string
  points: number
  subQuestions?: Array<{
    id: string
    text: string
    math?: string
    points: number
  }>
  image?: string
}

export interface AnnaleExercise {
  id: string
  title: string
  context?: string
  totalPoints: number
  questions: AnnaleQuestion[]
}

export interface Annale {
  id: string
  year: number
  session: string // "Métropole", "Polynésie", etc.
  date: string
  totalPoints: number
  duration: number // en minutes
  exercises: AnnaleExercise[]
}

export const annales: Annale[] = [
  {
    id: 'metropole-2024',
    year: 2024,
    session: 'Métropole',
    date: '2024-06-27',
    totalPoints: 50,
    duration: 30,
    exercises: [
      {
        id: 'ex1-2024',
        title: 'Exercice 1 - Structure de la matière',
        context: "L'atome de fer (Fe) a pour numéro atomique Z = 26 et pour nombre de masse A = 56.",
        totalPoints: 12,
        questions: [
          {
            id: 'q1-1',
            text: "Déterminer le nombre de protons, de neutrons et d'électrons de l'atome de fer.",
            points: 4
          },
          {
            id: 'q1-2',
            text: "L'ion fer II a pour formule Fe²⁺. Expliquer comment il s'est formé à partir de l'atome de fer.",
            points: 4
          },
          {
            id: 'q1-3',
            text: "Donner le nombre d'électrons de l'ion Fe²⁺.",
            points: 4
          }
        ]
      },
      {
        id: 'ex2-2024',
        title: 'Exercice 2 - Transformations chimiques',
        context: "La combustion du méthane (CH₄) est utilisée pour le chauffage. Elle produit du dioxyde de carbone et de l'eau.",
        totalPoints: 14,
        questions: [
          {
            id: 'q2-1',
            text: "Écrire l'équation de réaction non équilibrée de la combustion du méthane.",
            points: 3
          },
          {
            id: 'q2-2',
            text: "Équilibrer cette équation de réaction.",
            math: "CH_4 + O_2 \\rightarrow CO_2 + H_2O",
            points: 4
          },
          {
            id: 'q2-3',
            text: "Identifier les réactifs et les produits de cette transformation.",
            points: 3
          },
          {
            id: 'q2-4',
            text: "Expliquer pourquoi la masse totale se conserve lors de cette réaction.",
            points: 4
          }
        ]
      },
      {
        id: 'ex3-2024',
        title: 'Exercice 3 - Énergie et puissance',
        context: "Un radiateur électrique de puissance 1500 W fonctionne pendant 4 heures. Le prix du kWh est de 0,20 €.",
        totalPoints: 12,
        questions: [
          {
            id: 'q3-1',
            text: "Calculer l'énergie électrique consommée par le radiateur en kWh.",
            math: "E = P \\times t",
            points: 4
          },
          {
            id: 'q3-2',
            text: "Calculer le coût de cette consommation.",
            points: 4
          },
          {
            id: 'q3-3',
            text: "Quelle est la principale conversion d'énergie qui a lieu dans ce radiateur ?",
            points: 4
          }
        ]
      },
      {
        id: 'ex4-2024',
        title: 'Exercice 4 - Son et signaux',
        context: "Un son a une fréquence de 680 Hz. La vitesse du son dans l'air est de 340 m/s.",
        totalPoints: 12,
        questions: [
          {
            id: 'q4-1',
            text: "Ce son est-il audible par l'oreille humaine ? Justifier.",
            points: 3
          },
          {
            id: 'q4-2',
            text: "Calculer la période de ce son.",
            math: "T = \\frac{1}{f}",
            points: 4
          },
          {
            id: 'q4-3',
            text: "Calculer la longueur d'onde de ce son dans l'air.",
            math: "\\lambda = v \\times T",
            points: 5
          }
        ]
      }
    ]
  },
  {
    id: 'metropole-2023',
    year: 2023,
    session: 'Métropole',
    date: '2023-06-26',
    totalPoints: 50,
    duration: 30,
    exercises: [
      {
        id: 'ex1-2023',
        title: 'Exercice 1 - Mouvement et forces',
        context: "Un objet de masse 2 kg est posé sur une table horizontale. On prend g = 10 N/kg.",
        totalPoints: 14,
        questions: [
          {
            id: 'q1-2023-1',
            text: "Calculer le poids de l'objet.",
            math: "P = m \\times g",
            points: 4
          },
          {
            id: 'q1-2023-2',
            text: "L'objet est immobile. Que peut-on dire de la somme des forces qui s'exercent sur lui ?",
            points: 3
          },
          {
            id: 'q1-2023-3',
            text: "Nommer les forces s'exerçant sur l'objet et donner leurs caractéristiques.",
            points: 4
          },
          {
            id: 'q1-2023-4',
            text: "Représenter ces forces à l'échelle 1 cm = 5 N.",
            points: 3
          }
        ]
      },
      {
        id: 'ex2-2023',
        title: 'Exercice 2 - Solutions et concentration',
        context: "On prépare 500 mL d'une solution de chlorure de sodium de concentration 40 g/L.",
        totalPoints: 12,
        questions: [
          {
            id: 'q2-2023-1',
            text: "Quelle masse de chlorure de sodium faut-il peser ?",
            math: "C = \\frac{m}{V}",
            points: 4
          },
          {
            id: 'q2-2023-2',
            text: "Décrire le protocole de préparation de cette solution.",
            points: 4
          },
          {
            id: 'q2-2023-3',
            text: "On dilue cette solution en ajoutant 500 mL d'eau. Calculer la nouvelle concentration.",
            points: 4
          }
        ]
      },
      {
        id: 'ex3-2023',
        title: 'Exercice 3 - Énergie cinétique',
        context: "Une voiture de masse 1200 kg roule à 90 km/h.",
        totalPoints: 12,
        questions: [
          {
            id: 'q3-2023-1',
            text: "Convertir la vitesse en m/s.",
            points: 3
          },
          {
            id: 'q3-2023-2',
            text: "Calculer l'énergie cinétique de la voiture.",
            math: "E_c = \\frac{1}{2} m v^2",
            points: 5
          },
          {
            id: 'q3-2023-3',
            text: "Si la vitesse double, comment varie l'énergie cinétique ? Justifier.",
            points: 4
          }
        ]
      },
      {
        id: 'ex4-2023',
        title: 'Exercice 4 - Lumière',
        context: "La lumière du Soleil met environ 8 minutes pour nous parvenir. La vitesse de la lumière est c = 3 × 10⁸ m/s.",
        totalPoints: 12,
        questions: [
          {
            id: 'q4-2023-1',
            text: "Convertir 8 minutes en secondes.",
            points: 2
          },
          {
            id: 'q4-2023-2',
            text: "Calculer la distance Terre-Soleil.",
            math: "d = v \\times t",
            points: 5
          },
          {
            id: 'q4-2023-3',
            text: "L'étoile la plus proche (Proxima du Centaure) est à 4,2 années-lumière. Expliquer ce que signifie cette unité.",
            points: 5
          }
        ]
      }
    ]
  },
  {
    id: 'polynesie-2024',
    year: 2024,
    session: 'Polynésie',
    date: '2024-06-17',
    totalPoints: 50,
    duration: 30,
    exercises: [
      {
        id: 'ex1-poly-2024',
        title: 'Exercice 1 - Atomes et classification',
        context: "On considère l'atome d'aluminium (Al) de numéro atomique Z = 13.",
        totalPoints: 12,
        questions: [
          {
            id: 'q1-poly-1',
            text: "Donner la composition de l'atome d'aluminium (protons, neutrons si A = 27, électrons).",
            points: 4
          },
          {
            id: 'q1-poly-2',
            text: "Dans quelle période et quelle colonne du tableau périodique se trouve l'aluminium ?",
            points: 4
          },
          {
            id: 'q1-poly-3',
            text: "L'ion aluminium a pour formule Al³⁺. Combien d'électrons a-t-il perdus ?",
            points: 4
          }
        ]
      },
      {
        id: 'ex2-poly-2024',
        title: 'Exercice 2 - Gravitation',
        context: "Un objet a une masse de 60 kg. Sur Terre, g = 10 N/kg. Sur Mars, g = 3,7 N/kg.",
        totalPoints: 14,
        questions: [
          {
            id: 'q2-poly-1',
            text: "Calculer le poids de l'objet sur Terre.",
            points: 3
          },
          {
            id: 'q2-poly-2',
            text: "Calculer le poids de l'objet sur Mars.",
            points: 3
          },
          {
            id: 'q2-poly-3',
            text: "La masse de l'objet change-t-elle ? Justifier.",
            points: 4
          },
          {
            id: 'q2-poly-4',
            text: "Quelle force maintient les satellites en orbite autour de Mars ?",
            points: 4
          }
        ]
      },
      {
        id: 'ex3-poly-2024',
        title: 'Exercice 3 - Rendement énergétique',
        context: "Une centrale électrique reçoit 1000 MJ d'énergie chimique (combustion) et produit 400 MJ d'énergie électrique.",
        totalPoints: 12,
        questions: [
          {
            id: 'q3-poly-1',
            text: "Calculer le rendement de la centrale.",
            math: "\\eta = \\frac{E_{utile}}{E_{fournie}}",
            points: 4
          },
          {
            id: 'q3-poly-2',
            text: "Sous quelle forme est dissipée l'énergie non convertie en électricité ?",
            points: 4
          },
          {
            id: 'q3-poly-3',
            text: "Citer deux sources d'énergie renouvelables utilisées pour produire de l'électricité.",
            points: 4
          }
        ]
      },
      {
        id: 'ex4-poly-2024',
        title: 'Exercice 4 - Optique',
        context: "L'œil humain possède un cristallin qui est une lentille convergente.",
        totalPoints: 12,
        questions: [
          {
            id: 'q4-poly-1',
            text: "Quelle est la caractéristique d'une lentille convergente (forme, effet sur les rayons) ?",
            points: 4
          },
          {
            id: 'q4-poly-2',
            text: "Un myope voit flou de loin. Où se forme l'image dans son œil par rapport à la rétine ?",
            points: 4
          },
          {
            id: 'q4-poly-3',
            text: "Quel type de verre correcteur utilise-t-on pour corriger la myopie ?",
            points: 4
          }
        ]
      }
    ]
  }
]

export function getAnnaleById(id: string): Annale | undefined {
  return annales.find(a => a.id === id)
}

export function getAnnalesByYear(year: number): Annale[] {
  return annales.filter(a => a.year === year)
}

export function getAllYears(): number[] {
  const years = Array.from(new Set(annales.map(a => a.year)))
  return years.sort((a, b) => b - a)
}
