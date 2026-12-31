import { PositionCode } from '../types/fm';

// Real 2026/2027 club rosters sourced from official ESPN team feeds (updated Dec 2026).
// Tuple format: [name, number, fallbackPosition, age, nationality]
export type RealRosterTuple = [string, number, PositionCode, number, string];

export const REAL_ROSTERS_2027: Record<string, RealRosterTuple[]> = {
  "flamengo": [
    [
      "Agustín Rossi",
      1,
      "GOL",
      31,
      "Argentina"
    ],
    [
      "Andrew",
      42,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Dyogo Alves",
      49,
      "GOL",
      22,
      "Brasil"
    ],
    [
      "Léo Pereira",
      4,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Guillermo Varela",
      2,
      "ZAG",
      33,
      "Uruguai"
    ],
    [
      "Ayrton Lucas",
      6,
      "LE",
      29,
      "Brasil"
    ],
    [
      "Léo Ortiz",
      3,
      "LD",
      30,
      "Brasil"
    ],
    [
      "Danilo",
      13,
      "ZAG",
      35,
      "Brasil"
    ],
    [
      "Emerson Royal",
      22,
      "LD",
      27,
      "Brasil"
    ],
    [
      "Alex Sandro",
      26,
      "LE",
      35,
      "Brasil"
    ],
    [
      "Vitão",
      44,
      "ZAG",
      26,
      "Brasil"
    ],
    [
      "Saúl Ñíguez",
      8,
      "VOL",
      32,
      "Espanha"
    ],
    [
      "Giorgian de Arrascaeta",
      10,
      "MC",
      32,
      "Uruguai"
    ],
    [
      "Erick Pulgar",
      5,
      "MEI",
      32,
      "Chile"
    ],
    [
      "Jorginho",
      21,
      "MC",
      35,
      "Itália"
    ],
    [
      "Jorge Carrascal",
      15,
      "VOL",
      28,
      "Colômbia"
    ],
    [
      "Lucas Paquetá",
      20,
      "MEI",
      29,
      "Brasil"
    ],
    [
      "Nicolás de la Cruz",
      18,
      "MC",
      29,
      "Uruguai"
    ],
    [
      "Luiz Araújo",
      7,
      "ATA",
      30,
      "Brasil"
    ],
    [
      "Pedro",
      9,
      "PE",
      29,
      "Brasil"
    ],
    [
      "Gonzalo Plata",
      19,
      "PD",
      26,
      "Equador"
    ],
    [
      "Anthony Valencia",
      14,
      "ATA",
      23,
      "Equador"
    ],
    [
      "Joaquin Freitas",
      30,
      "PD",
      20,
      "Argentina"
    ],
    [
      "Josmar",
      39,
      "PE",
      18,
      "Brasil"
    ]
  ],
  "palmeiras": [
    [
      "Carlos Miguel",
      1,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Bruno Bertinato",
      21,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Marcelo Lomba",
      14,
      "GOL",
      40,
      "Brasil"
    ],
    [
      "Alexander Barboza",
      2,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Bruno Fuchs",
      3,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Agustín Giay",
      4,
      "LE",
      22,
      "Argentina"
    ],
    [
      "Jefté",
      6,
      "LD",
      23,
      "Brasil"
    ],
    [
      "Gustavo Gómez",
      15,
      "ZAG",
      33,
      "Paraguai"
    ],
    [
      "Joaquín Piquerez",
      22,
      "LD",
      28,
      "Uruguai"
    ],
    [
      "Khellven",
      12,
      "LE",
      25,
      "Brasil"
    ],
    [
      "Murilo",
      26,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Felipe Anderson",
      7,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "Andreas Pereira",
      8,
      "MC",
      30,
      "Brasil"
    ],
    [
      "Jhon Arias",
      11,
      "MEI",
      29,
      "Colômbia"
    ],
    [
      "Marlon Freitas",
      17,
      "MC",
      31,
      "Brasil"
    ],
    [
      "Maurício",
      18,
      "VOL",
      25,
      "Paraguai"
    ],
    [
      "Emiliano Martínez",
      32,
      "MEI",
      27,
      "Uruguai"
    ],
    [
      "Lucas Evangelista",
      30,
      "MC",
      31,
      "Brasil"
    ],
    [
      "Paulinho",
      10,
      "ATA",
      26,
      "Brasil"
    ],
    [
      "Vitor Roque",
      9,
      "PE",
      21,
      "Brasil"
    ],
    [
      "Ramón Sosa",
      19,
      "PD",
      27,
      "Paraguai"
    ],
    [
      "Miguel Bilong",
      29,
      "ATA",
      24,
      "Brasil"
    ],
    [
      "José Manuel López",
      42,
      "PD",
      26,
      "Argentina"
    ],
    [
      "Heittor",
      39,
      "PE",
      19,
      "Brasil"
    ]
  ],
  "atletico_mg": [
    [
      "Gabriel Delfim",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Éverson",
      22,
      "GOL",
      36,
      "Brasil"
    ],
    [
      "Robert",
      31,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Léo Duarte",
      3,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Ruan",
      4,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Natanael",
      2,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Vitor Hugo",
      14,
      "LD",
      35,
      "Brasil"
    ],
    [
      "Lyanco",
      13,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Renan Lodi",
      16,
      "LD",
      28,
      "Brasil"
    ],
    [
      "Ángelo Preciado",
      23,
      "LE",
      28,
      "Equador"
    ],
    [
      "Samuel Barros",
      34,
      "ZAG",
      20,
      "Brasil"
    ],
    [
      "Bernard",
      11,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Fred",
      7,
      "MC",
      33,
      "Brasil"
    ],
    [
      "Gustavo Scarpa",
      10,
      "MEI",
      32,
      "Brasil"
    ],
    [
      "Maycon",
      8,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Alexsander",
      5,
      "VOL",
      23,
      "Brasil"
    ],
    [
      "Alan Franco",
      21,
      "MEI",
      28,
      "Equador"
    ],
    [
      "Igor Gomes",
      17,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Mateo Casierra",
      9,
      "ATA",
      29,
      "Colômbia"
    ],
    [
      "Tomás Cuello",
      28,
      "PE",
      26,
      "Argentina"
    ],
    [
      "Alan Minda",
      27,
      "PD",
      23,
      "Equador"
    ],
    [
      "Wallysson Da Silva",
      26,
      "ATA",
      18,
      "Brasil"
    ],
    [
      "Cauã Soares",
      29,
      "PD",
      18,
      "Brasil"
    ],
    [
      "Ronaldo Gabriel",
      33,
      "PE",
      24,
      "Brasil"
    ]
  ],
  "botafogo": [
    [
      "Gabriel Batista",
      12,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Warleson",
      17,
      "GOL",
      30,
      "Brasil"
    ],
    [
      "Rhyan",
      32,
      "GOL",
      20,
      "Brasil"
    ],
    [
      "Nahuel Ferraresi",
      5,
      "ZAG",
      28,
      "Venezuela"
    ],
    [
      "Vitinho",
      2,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Arthur Chaves",
      3,
      "LE",
      25,
      "Brasil"
    ],
    [
      "Mateo Ponte",
      4,
      "LD",
      23,
      "Uruguai"
    ],
    [
      "Alex Telles",
      13,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Fernando Marçal",
      21,
      "LD",
      37,
      "Brasil"
    ],
    [
      "Kaio",
      31,
      "LE",
      31,
      "Brasil"
    ],
    [
      "Paulo Victor",
      29,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Cristian Medina",
      6,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Álvaro Montoro",
      8,
      "MC",
      19,
      "Argentina"
    ],
    [
      "Allan",
      25,
      "MEI",
      35,
      "Brasil"
    ],
    [
      "Hakim Ziyech",
      22,
      "MC",
      33,
      "Marrocos"
    ],
    [
      "Jordan Barrera",
      14,
      "VOL",
      20,
      "Colômbia"
    ],
    [
      "Danilo Santos",
      35,
      "MEI",
      25,
      "Brasil"
    ],
    [
      "Caio Valle",
      45,
      "MC",
      19,
      "Brasil"
    ],
    [
      "Tiquinho Soares",
      9,
      "ATA",
      35,
      "Brasil"
    ],
    [
      "Júnior Santos",
      7,
      "PE",
      32,
      "Brasil"
    ],
    [
      "Matheus Martins",
      11,
      "PD",
      23,
      "Brasil"
    ],
    [
      "Arthur Cabral",
      19,
      "ATA",
      28,
      "Brasil"
    ],
    [
      "José Kadir",
      37,
      "PD",
      19,
      "Panamá"
    ],
    [
      "Arthur Izaque",
      39,
      "PE",
      19,
      "Brasil"
    ]
  ],
  "corinthians": [
    [
      "Hugo Souza",
      1,
      "GOL",
      27,
      "Brasil"
    ],
    [
      "Felipe Longo",
      40,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Kauê Camargo",
      51,
      "GOL",
      22,
      "Brasil"
    ],
    [
      "André Ramalho",
      5,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Mateuzinho",
      2,
      "ZAG",
      26,
      "Brasil"
    ],
    [
      "Gustavo Henrique",
      13,
      "LE",
      33,
      "Brasil"
    ],
    [
      "Matheus Bidu",
      21,
      "LD",
      27,
      "Brasil"
    ],
    [
      "Pedro Milans",
      20,
      "ZAG",
      24,
      "Uruguai"
    ],
    [
      "Gabriel Paulista",
      3,
      "LD",
      36,
      "Brasil"
    ],
    [
      "Fabrizio Angileri",
      26,
      "LE",
      32,
      "Argentina"
    ],
    [
      "Hugo",
      46,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Rodrigo Garro",
      8,
      "VOL",
      28,
      "Argentina"
    ],
    [
      "Breno Bidon",
      7,
      "MC",
      21,
      "Brasil"
    ],
    [
      "André Carrillo",
      19,
      "MEI",
      35,
      "Peru"
    ],
    [
      "Raniele",
      14,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Charles",
      35,
      "VOL",
      30,
      "Brasil"
    ],
    [
      "Jesse Lingard",
      77,
      "MEI",
      34,
      "Inglaterra"
    ],
    [
      "Alex Santana",
      80,
      "MC",
      31,
      "Brasil"
    ],
    [
      "Memphis Depay",
      10,
      "ATA",
      32,
      "Holanda"
    ],
    [
      "Vitinho",
      11,
      "PE",
      33,
      "Brasil"
    ],
    [
      "Pedro Raúl",
      18,
      "PD",
      30,
      "Brasil"
    ],
    [
      "Kayke Ferrari",
      31,
      "ATA",
      22,
      "Brasil"
    ],
    [
      "Zakaria Labyad",
      52,
      "PD",
      33,
      "Marrocos"
    ],
    [
      "Gui Negão",
      56,
      "PE",
      19,
      "Brasil"
    ]
  ],
  "sao_paulo": [
    [
      "Rafael",
      23,
      "GOL",
      37,
      "Brasil"
    ],
    [
      "Carlos Coronel",
      31,
      "GOL",
      30,
      "Paraguai"
    ],
    [
      "João Pedro",
      41,
      "GOL",
      20,
      "Brasil"
    ],
    [
      "Cédric",
      6,
      "ZAG",
      35,
      "Portugal"
    ],
    [
      "Robert Arboleda",
      5,
      "ZAG",
      35,
      "Equador"
    ],
    [
      "Wendell",
      18,
      "LE",
      33,
      "Brasil"
    ],
    [
      "Lucas Ramon",
      19,
      "LD",
      32,
      "Brasil"
    ],
    [
      "Domingos Duarte",
      22,
      "ZAG",
      31,
      "Portugal"
    ],
    [
      "Buta",
      20,
      "LD",
      29,
      "Portugal"
    ],
    [
      "Enzo Díaz",
      13,
      "LE",
      31,
      "Argentina"
    ],
    [
      "Rafael Tolói",
      2,
      "ZAG",
      36,
      "Itália"
    ],
    [
      "Marcos Antonio",
      8,
      "VOL",
      26,
      "Brasil"
    ],
    [
      "Damián Bobadilla",
      21,
      "MC",
      25,
      "Paraguai"
    ],
    [
      "André Oliveira",
      17,
      "MEI",
      31,
      "Brasil"
    ],
    [
      "Pablo Maia",
      29,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Newton",
      28,
      "VOL",
      26,
      "Brasil"
    ],
    [
      "Danielzinho",
      94,
      "MEI",
      32,
      "Brasil"
    ],
    [
      "Pedro Ferreira",
      46,
      "MC",
      19,
      "Brasil"
    ],
    [
      "Lucas Moura",
      7,
      "ATA",
      34,
      "Brasil"
    ],
    [
      "Jonathan Calleri",
      9,
      "PE",
      33,
      "Argentina"
    ],
    [
      "Luciano",
      10,
      "PD",
      33,
      "Brasil"
    ],
    [
      "Ferreira",
      11,
      "ATA",
      28,
      "Brasil"
    ],
    [
      "Joao Victor",
      27,
      "PD",
      32,
      "Brasil"
    ],
    [
      "Tetê",
      34,
      "PE",
      19,
      "Brasil"
    ]
  ],
  "cruzeiro": [
    [
      "Marcelo",
      24,
      "GOL",
      20,
      "Brasil"
    ],
    [
      "Cássio",
      1,
      "GOL",
      39,
      "Brasil"
    ],
    [
      "Leó Aragão",
      41,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Kauã Moraes Silva",
      2,
      "ZAG",
      20,
      "Brasil"
    ],
    [
      "William",
      12,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Fabrício Bruno",
      15,
      "LE",
      30,
      "Brasil"
    ],
    [
      "Gabriel Rojas",
      27,
      "LD",
      29,
      "Argentina"
    ],
    [
      "Jonathan Jesus",
      34,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "João Marcelo",
      43,
      "LD",
      26,
      "Brasil"
    ],
    [
      "Nicolas Pontes",
      42,
      "LE",
      20,
      "Brasil"
    ],
    [
      "Vitor Hugo",
      64,
      "ZAG",
      18,
      "Brasil"
    ],
    [
      "Gerson",
      8,
      "VOL",
      29,
      "Brasil"
    ],
    [
      "Matheus Pereira",
      10,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Matheus Henrique",
      7,
      "MEI",
      29,
      "Brasil"
    ],
    [
      "Zé Lucas",
      5,
      "MC",
      18,
      "Brasil"
    ],
    [
      "Lucas Silva",
      16,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "Neyser Villareal",
      22,
      "MEI",
      21,
      "Colômbia"
    ],
    [
      "Lucas Romero",
      29,
      "MC",
      24,
      "Paraguai"
    ],
    [
      "Marquinhos",
      3,
      "ATA",
      23,
      "Brasil"
    ],
    [
      "Lucas Villalba",
      25,
      "PE",
      25,
      "Uruguai"
    ],
    [
      "Luis Sinisterra",
      17,
      "PD",
      27,
      "Colômbia"
    ],
    [
      "Kaio Jorge",
      19,
      "ATA",
      24,
      "Brasil"
    ],
    [
      "Wesley Ribeiro",
      20,
      "PD",
      21,
      "Brasil"
    ],
    [
      "Wanderson",
      94,
      "PE",
      32,
      "Brasil"
    ]
  ],
  "fluminense": [
    [
      "Fábio",
      1,
      "GOL",
      46,
      "Brasil"
    ],
    [
      "Marcelo Pitaluga",
      27,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Vitor Eudes",
      98,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "René",
      6,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Ignácio",
      4,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Guilherme Arana",
      13,
      "LE",
      29,
      "Brasil"
    ],
    [
      "Igor Rabello",
      21,
      "LD",
      31,
      "Brasil"
    ],
    [
      "Guga",
      23,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Juan Freytes",
      22,
      "LD",
      26,
      "Argentina"
    ],
    [
      "Thiago Silva",
      3,
      "LE",
      42,
      "Brasil"
    ],
    [
      "Samuel Xavier",
      2,
      "ZAG",
      36,
      "Brasil"
    ],
    [
      "Martinelli",
      8,
      "VOL",
      25,
      "Brasil"
    ],
    [
      "Nonato",
      16,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Luciano Acosta",
      32,
      "MEI",
      32,
      "Argentina"
    ],
    [
      "Hércules",
      35,
      "MC",
      26,
      "Brasil"
    ],
    [
      "Vagno",
      36,
      "VOL",
      19,
      "Brasil"
    ],
    [
      "Ruan Sales",
      41,
      "MEI",
      18,
      "Brasil"
    ],
    [
      "Otávio",
      94,
      "MC",
      32,
      "Brasil"
    ],
    [
      "Jefferson Savarino",
      11,
      "ATA",
      30,
      "Venezuela"
    ],
    [
      "John Kennedy",
      9,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Rodrigo Castillo",
      19,
      "PD",
      27,
      "Argentina"
    ],
    [
      "Agustín Canobbio",
      17,
      "ATA",
      28,
      "Uruguai"
    ],
    [
      "Matheus Reis",
      15,
      "PD",
      19,
      "México"
    ],
    [
      "Hulk",
      7,
      "PE",
      40,
      "Brasil"
    ]
  ],
  "vasco": [
    [
      "Léo Jardim",
      1,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Daniel Fuzato",
      13,
      "GOL",
      29,
      "Brasil"
    ],
    [
      "Phillipe Gabriel",
      40,
      "GOL",
      20,
      "Brasil"
    ],
    [
      "José Luis Rodríguez",
      2,
      "ZAG",
      29,
      "Uruguai"
    ],
    [
      "Lucas Piton",
      6,
      "ZAG",
      26,
      "Itália"
    ],
    [
      "Alan Saldivia",
      4,
      "LE",
      24,
      "Uruguai"
    ],
    [
      "Paulinho",
      29,
      "LD",
      22,
      "Brasil"
    ],
    [
      "Lucas Freitas",
      43,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Paulo Henrique",
      96,
      "LD",
      30,
      "Brasil"
    ],
    [
      "Gabriel Pereira",
      55,
      "LE",
      26,
      "Brasil"
    ],
    [
      "Alison",
      54,
      "ZAG",
      19,
      "Brasil"
    ],
    [
      "Jair",
      8,
      "VOL",
      32,
      "Brasil"
    ],
    [
      "Tchê Tchê",
      3,
      "MC",
      34,
      "Brasil"
    ],
    [
      "Santiago Sosa",
      5,
      "MEI",
      27,
      "Argentina"
    ],
    [
      "Thiago Mendes",
      23,
      "MC",
      34,
      "Brasil"
    ],
    [
      "Nuno Moreira",
      17,
      "VOL",
      27,
      "Portugal"
    ],
    [
      "Alan Lescano",
      22,
      "MEI",
      25,
      "Argentina"
    ],
    [
      "Matheus Carvalho",
      85,
      "MC",
      24,
      "Brasil"
    ],
    [
      "David",
      7,
      "ATA",
      31,
      "Brasil"
    ],
    [
      "Facundo Colidio",
      9,
      "PE",
      26,
      "Argentina"
    ],
    [
      "Andrés Gómez",
      11,
      "PD",
      24,
      "Colômbia"
    ],
    [
      "Brenner",
      20,
      "ATA",
      26,
      "Brasil"
    ],
    [
      "Marino Hinestroza",
      18,
      "PD",
      24,
      "Colômbia"
    ],
    [
      "Bruno Duarte",
      19,
      "PE",
      30,
      "Brasil"
    ]
  ],
  "internacional": [
    [
      "Sergio Rochet",
      1,
      "GOL",
      33,
      "Uruguai"
    ],
    [
      "Matheus Cunha Queiroz",
      23,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Anthoni",
      12,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Guillermo Maripán",
      3,
      "ZAG",
      32,
      "Chile"
    ],
    [
      "Félix Torres",
      4,
      "ZAG",
      29,
      "Equador"
    ],
    [
      "Matheus Bahia",
      6,
      "LE",
      27,
      "Brasil"
    ],
    [
      "Juninho",
      18,
      "LD",
      31,
      "Brasil"
    ],
    [
      "Gabriel Mercado",
      25,
      "ZAG",
      39,
      "Argentina"
    ],
    [
      "Alexander Bernabei",
      26,
      "LD",
      26,
      "Argentina"
    ],
    [
      "Alisson",
      30,
      "LE",
      18,
      "Brasil"
    ],
    [
      "Victor Gabriel",
      41,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "Alan Patrick",
      10,
      "VOL",
      35,
      "Brasil"
    ],
    [
      "Rodrigo Villagra",
      5,
      "MC",
      25,
      "Argentina"
    ],
    [
      "Niclas Eliasson",
      17,
      "MEI",
      31,
      "Suécia"
    ],
    [
      "Ronaldo",
      16,
      "MC",
      30,
      "Brasil"
    ],
    [
      "Bruno Gomes",
      15,
      "VOL",
      25,
      "Brasil"
    ],
    [
      "Bruno Henrique",
      8,
      "MEI",
      37,
      "Brasil"
    ],
    [
      "Thiago Maia",
      29,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Johan Carbonero",
      7,
      "ATA",
      27,
      "Colômbia"
    ],
    [
      "Alerrando",
      9,
      "PE",
      26,
      "Brasil"
    ],
    [
      "Kayky Chagas",
      11,
      "PD",
      23,
      "Brasil"
    ],
    [
      "Antonio Sanabria",
      19,
      "ATA",
      30,
      "Paraguai"
    ],
    [
      "Brian Aguirre",
      35,
      "PD",
      23,
      "Argentina"
    ],
    [
      "Vitinho",
      28,
      "PE",
      27,
      "Brasil"
    ]
  ],
  "gremio": [
    [
      "Gabriel Grando",
      12,
      "GOL",
      26,
      "Brasil"
    ],
    [
      "Thiago Stallbaum",
      24,
      "GOL",
      23,
      "Brasil"
    ],
    [
      "Weverton",
      1,
      "GOL",
      39,
      "Brasil"
    ],
    [
      "Wálter Kannemann",
      4,
      "ZAG",
      35,
      "Argentina"
    ],
    [
      "Fabián Balbuena",
      2,
      "ZAG",
      35,
      "Paraguai"
    ],
    [
      "Gustavo Martins",
      6,
      "LE",
      24,
      "Brasil"
    ],
    [
      "João Pedro",
      18,
      "LD",
      30,
      "Brasil"
    ],
    [
      "Marlon",
      23,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Marcos Rocha",
      14,
      "LD",
      38,
      "Brasil"
    ],
    [
      "Vitor Ramon",
      32,
      "LE",
      18,
      "Brasil"
    ],
    [
      "Luis Eduardo",
      43,
      "ZAG",
      18,
      "Brasil"
    ],
    [
      "Filip Krovinovic",
      10,
      "VOL",
      31,
      "Croácia"
    ],
    [
      "Juan Nardoni",
      5,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Danilo Barbosa",
      15,
      "MEI",
      30,
      "Brasil"
    ],
    [
      "Dodi",
      17,
      "MC",
      30,
      "Brasil"
    ],
    [
      "Mathías Villasanti",
      20,
      "VOL",
      29,
      "Paraguai"
    ],
    [
      "Erick Noriega",
      19,
      "MEI",
      25,
      "Peru"
    ],
    [
      "Tiaguinho",
      39,
      "MC",
      18,
      "Brasil"
    ],
    [
      "Cristian Pavón",
      7,
      "ATA",
      30,
      "Argentina"
    ],
    [
      "Francis Amuzu",
      9,
      "PE",
      27,
      "Gana"
    ],
    [
      "Martin Braithwaite",
      22,
      "PD",
      35,
      "Dinamarca"
    ],
    [
      "Mateus Tetê",
      21,
      "ATA",
      26,
      "Brasil"
    ],
    [
      "Matheus Nascimento",
      30,
      "PD",
      22,
      "Brasil"
    ],
    [
      "Jovane Cabral",
      77,
      "PE",
      28,
      "Cape Verde Islands"
    ]
  ],
  "bahia": [
    [
      "Ronaldo",
      1,
      "GOL",
      30,
      "Brasil"
    ],
    [
      "Guido Herrera",
      17,
      "GOL",
      34,
      "Argentina"
    ],
    [
      "Léo",
      22,
      "GOL",
      36,
      "Brasil"
    ],
    [
      "Kanu",
      4,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Marco Moreno",
      3,
      "ZAG",
      25,
      "Espanha"
    ],
    [
      "David Duarte",
      33,
      "LE",
      31,
      "Brasil"
    ],
    [
      "Román Gómez",
      31,
      "LD",
      22,
      "Argentina"
    ],
    [
      "Marcos Victor",
      44,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Luiz Gustavo",
      43,
      "LD",
      20,
      "Brasil"
    ],
    [
      "Luciano Juba",
      46,
      "LE",
      27,
      "Brasil"
    ],
    [
      "Zé Guilherme",
      66,
      "ZAG",
      21,
      "Brasil"
    ],
    [
      "Rodrigo Nestor",
      11,
      "VOL",
      26,
      "Brasil"
    ],
    [
      "Jean Lucas",
      6,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Caio Alexandre",
      8,
      "MEI",
      27,
      "Brasil"
    ],
    [
      "Michel Araújo",
      15,
      "MC",
      30,
      "Uruguai"
    ],
    [
      "Erick",
      14,
      "VOL",
      29,
      "Brasil"
    ],
    [
      "Éverton Ribeiro",
      10,
      "MEI",
      37,
      "Brasil"
    ],
    [
      "Nicolás Acevedo",
      26,
      "MC",
      27,
      "Uruguai"
    ],
    [
      "Ademir",
      7,
      "ATA",
      31,
      "Brasil"
    ],
    [
      "Alejo Veliz",
      9,
      "PE",
      23,
      "Argentina"
    ],
    [
      "Willian José",
      12,
      "PD",
      35,
      "Brasil"
    ],
    [
      "Erick Pulga",
      16,
      "ATA",
      26,
      "Brasil"
    ],
    [
      "Mateo Sanabria",
      23,
      "PD",
      22,
      "Argentina"
    ],
    [
      "Ruan Pablo",
      77,
      "PE",
      18,
      "Brasil"
    ]
  ],
  "arsenal": [
    [
      "David Raya",
      1,
      "GOL",
      31,
      "Espanha"
    ],
    [
      "Kepa Arrizabalaga",
      13,
      "GOL",
      32,
      "Espanha"
    ],
    [
      "Illan Meslier",
      30,
      "GOL",
      26,
      "França"
    ],
    [
      "Gabriel Magalhães",
      6,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Ben White",
      4,
      "ZAG",
      29,
      "Inglaterra"
    ],
    [
      "William Saliba",
      2,
      "LE",
      25,
      "França"
    ],
    [
      "Piero Hincapié",
      5,
      "LD",
      24,
      "Equador"
    ],
    [
      "Cristhian Mosquera",
      3,
      "ZAG",
      22,
      "Espanha"
    ],
    [
      "Ezri Konsa",
      15,
      "LD",
      29,
      "Inglaterra"
    ],
    [
      "Jurriën Timber",
      12,
      "LE",
      25,
      "Holanda"
    ],
    [
      "Riccardo Calafiori",
      33,
      "ZAG",
      24,
      "Itália"
    ],
    [
      "Martin Ødegaard",
      8,
      "VOL",
      28,
      "Noruega"
    ],
    [
      "Eberechi Eze",
      10,
      "MC",
      28,
      "Inglaterra"
    ],
    [
      "Mikel Merino",
      23,
      "MEI",
      30,
      "Espanha"
    ],
    [
      "Bruno Guimarães",
      39,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Declan Rice",
      41,
      "VOL",
      27,
      "Inglaterra"
    ],
    [
      "Martín Zubimendi",
      36,
      "MEI",
      27,
      "Espanha"
    ],
    [
      "Theo Julienne",
      45,
      "MC",
      18,
      "Inglaterra"
    ],
    [
      "Bukayo Saka",
      7,
      "ATA",
      25,
      "Inglaterra"
    ],
    [
      "Viktor Gyökeres",
      14,
      "PE",
      28,
      "Suécia"
    ],
    [
      "Noni Madueke",
      20,
      "PD",
      24,
      "Inglaterra"
    ],
    [
      "Christos Tzolis",
      17,
      "ATA",
      24,
      "Grécia"
    ],
    [
      "Kai Havertz",
      29,
      "PD",
      27,
      "Alemanha"
    ],
    [
      "Andre Annous",
      43,
      "PE",
      19,
      "Inglaterra"
    ]
  ],
  "chelsea": [
    [
      "Emiliano Martínez",
      1,
      "GOL",
      34,
      "Argentina"
    ],
    [
      "Teddy Sharman-Lowe",
      28,
      "GOL",
      23,
      "Inglaterra"
    ],
    [
      "Gaga Slonina",
      44,
      "GOL",
      22,
      "EUA"
    ],
    [
      "Maxence Lacroix",
      5,
      "ZAG",
      26,
      "França"
    ],
    [
      "Wesley Fofana",
      3,
      "ZAG",
      26,
      "França"
    ],
    [
      "Levi Colwill",
      6,
      "LE",
      23,
      "Inglaterra"
    ],
    [
      "Marco Palestra",
      2,
      "LD",
      21,
      "Itália"
    ],
    [
      "Reece James",
      24,
      "ZAG",
      27,
      "Inglaterra"
    ],
    [
      "Jorrel Hato",
      21,
      "LD",
      20,
      "Holanda"
    ],
    [
      "Pep Chavarría",
      29,
      "LE",
      28,
      "Espanha"
    ],
    [
      "Malo Gusto",
      27,
      "ZAG",
      23,
      "França"
    ],
    [
      "Cole Palmer",
      10,
      "VOL",
      24,
      "Inglaterra"
    ],
    [
      "Valentín Barco",
      4,
      "MC",
      22,
      "Argentina"
    ],
    [
      "Morgan Rogers",
      17,
      "MEI",
      24,
      "Inglaterra"
    ],
    [
      "Moisés Caicedo",
      25,
      "MC",
      25,
      "Equador"
    ],
    [
      "Geovany Quenda",
      23,
      "VOL",
      19,
      "Portugal"
    ],
    [
      "Jordan Henderson",
      14,
      "MEI",
      36,
      "Inglaterra"
    ],
    [
      "Romeo Lavia",
      45,
      "MC",
      22,
      "Bélgica"
    ],
    [
      "Pedro Neto",
      7,
      "ATA",
      26,
      "Portugal"
    ],
    [
      "João Pedro",
      9,
      "PE",
      25,
      "Brasil"
    ],
    [
      "Jamie Gittens",
      11,
      "PD",
      22,
      "Inglaterra"
    ],
    [
      "Emmanuel Emegha",
      22,
      "ATA",
      23,
      "Holanda"
    ],
    [
      "Danny Welbeck",
      18,
      "PD",
      36,
      "Inglaterra"
    ],
    [
      "Estêvão",
      41,
      "PE",
      19,
      "Brasil"
    ]
  ],
  "man_city": [
    [
      "Gianluigi Donnarumma",
      1,
      "GOL",
      27,
      "Itália"
    ],
    [
      "Marcus Bettinelli",
      13,
      "GOL",
      34,
      "Inglaterra"
    ],
    [
      "Gerónimo Rulli",
      28,
      "GOL",
      34,
      "Argentina"
    ],
    [
      "Rúben Dias",
      3,
      "ZAG",
      29,
      "Portugal"
    ],
    [
      "Marc Guéhi",
      6,
      "ZAG",
      26,
      "Inglaterra"
    ],
    [
      "Rayan Aït-Nouri",
      21,
      "LE",
      25,
      "Argélia"
    ],
    [
      "Josko Gvardiol",
      24,
      "LD",
      24,
      "Croácia"
    ],
    [
      "Vitor Reis",
      22,
      "ZAG",
      20,
      "Brasil"
    ],
    [
      "Nico O'Reilly",
      33,
      "LD",
      21,
      "Inglaterra"
    ],
    [
      "Abdukodir Khusanov",
      45,
      "LE",
      22,
      "Uzbequistão"
    ],
    [
      "Rico Lewis",
      82,
      "ZAG",
      22,
      "Inglaterra"
    ],
    [
      "Mateo Kovacic",
      8,
      "VOL",
      32,
      "Croácia"
    ],
    [
      "Elliot Anderson",
      5,
      "MC",
      24,
      "Inglaterra"
    ],
    [
      "Rayan Cherki",
      10,
      "MEI",
      23,
      "França"
    ],
    [
      "Enzo Fernández",
      17,
      "MC",
      25,
      "Argentina"
    ],
    [
      "Matheus Nunes",
      27,
      "VOL",
      28,
      "Portugal"
    ],
    [
      "Ayyoub Bouaddi",
      32,
      "MEI",
      19,
      "Marrocos"
    ],
    [
      "Phil Foden",
      47,
      "MC",
      26,
      "Inglaterra"
    ],
    [
      "Erling Haaland",
      9,
      "ATA",
      26,
      "Noruega"
    ],
    [
      "Iliman Ndiaye",
      7,
      "PE",
      26,
      "Senegal"
    ],
    [
      "Jérémy Doku",
      11,
      "PD",
      24,
      "Bélgica"
    ],
    [
      "Antoine Semenyo",
      42,
      "ATA",
      26,
      "Gana"
    ],
    [
      "Allan Elias",
      37,
      "PD",
      22,
      "Brasil"
    ],
    [
      "Ryan McAidoo",
      56,
      "PE",
      18,
      "Inglaterra"
    ]
  ],
  "liverpool": [
    [
      "Alisson Becker",
      1,
      "GOL",
      34,
      "Brasil"
    ],
    [
      "Giorgi Mamardashvili",
      25,
      "GOL",
      26,
      "Geórgia"
    ],
    [
      "Freddie Woodman",
      28,
      "GOL",
      29,
      "Inglaterra"
    ],
    [
      "Joe Gomez",
      2,
      "ZAG",
      29,
      "Inglaterra"
    ],
    [
      "Virgil van Dijk",
      4,
      "ZAG",
      35,
      "Holanda"
    ],
    [
      "Milos Kerkez",
      6,
      "LE",
      23,
      "Hungria"
    ],
    [
      "Jérémy Jacquet",
      5,
      "LD",
      21,
      "França"
    ],
    [
      "Kostas Tsimikas",
      21,
      "ZAG",
      30,
      "Grécia"
    ],
    [
      "Conor Bradley",
      12,
      "LD",
      23,
      "Irlanda do Norte"
    ],
    [
      "Giovanni Leoni",
      15,
      "LE",
      20,
      "Itália"
    ],
    [
      "Ronald Araujo",
      33,
      "ZAG",
      27,
      "Uruguai"
    ],
    [
      "Wataru Endo",
      3,
      "VOL",
      33,
      "Japão"
    ],
    [
      "Alexis Mac Allister",
      10,
      "MC",
      28,
      "Argentina"
    ],
    [
      "Dominik Szoboszlai",
      8,
      "MEI",
      26,
      "Hungria"
    ],
    [
      "Florian Wirtz",
      7,
      "MC",
      23,
      "Alemanha"
    ],
    [
      "Ryan Gravenberch",
      38,
      "VOL",
      24,
      "Holanda"
    ],
    [
      "Trey Nyoni",
      42,
      "MEI",
      19,
      "Inglaterra"
    ],
    [
      "James McConnell",
      53,
      "MC",
      22,
      "Inglaterra"
    ],
    [
      "Alexander Isak",
      9,
      "ATA",
      27,
      "Suécia"
    ],
    [
      "Federico Chiesa",
      14,
      "PE",
      29,
      "Itália"
    ],
    [
      "Cody Gakpo",
      18,
      "PD",
      27,
      "Holanda"
    ],
    [
      "Hugo Ekitike",
      22,
      "ATA",
      24,
      "França"
    ],
    [
      "Víctor Muñoz",
      23,
      "PD",
      23,
      "Espanha"
    ],
    [
      "Bradley Barcola",
      29,
      "PE",
      24,
      "França"
    ]
  ],
  "tottenham": [
    [
      "Antonín Kinsky",
      31,
      "GOL",
      23,
      "Czechia"
    ],
    [
      "Brandon Austin",
      40,
      "GOL",
      27,
      "Inglaterra"
    ],
    [
      "Martin Dúbravka",
      39,
      "GOL",
      37,
      "Eslováquia"
    ],
    [
      "Andy Robertson",
      3,
      "ZAG",
      32,
      "Escócia"
    ],
    [
      "Tosin Adarabioyo",
      4,
      "ZAG",
      29,
      "Inglaterra"
    ],
    [
      "Marcos Senesi",
      5,
      "LE",
      29,
      "Argentina"
    ],
    [
      "Jan Paul van Hecke",
      6,
      "LD",
      26,
      "Holanda"
    ],
    [
      "Pedro Porro",
      23,
      "ZAG",
      27,
      "Espanha"
    ],
    [
      "Destiny Udogie",
      13,
      "LD",
      24,
      "Itália"
    ],
    [
      "Ben Davies",
      33,
      "LE",
      33,
      "País de Gales"
    ],
    [
      "Micky van de Ven",
      37,
      "ZAG",
      25,
      "Holanda"
    ],
    [
      "James Maddison",
      10,
      "VOL",
      30,
      "Inglaterra"
    ],
    [
      "Conor Gallagher",
      8,
      "MC",
      26,
      "Inglaterra"
    ],
    [
      "Xavi Simons",
      7,
      "MEI",
      23,
      "Holanda"
    ],
    [
      "Sandro Tonali",
      16,
      "MC",
      26,
      "Itália"
    ],
    [
      "Mohammed Kudus",
      20,
      "VOL",
      26,
      "Gana"
    ],
    [
      "Dejan Kulusevski",
      21,
      "MEI",
      26,
      "Suécia"
    ],
    [
      "Archie Gray",
      14,
      "MC",
      20,
      "Inglaterra"
    ],
    [
      "Richarlison",
      9,
      "ATA",
      29,
      "Brasil"
    ],
    [
      "Mathys Tel",
      11,
      "PE",
      21,
      "França"
    ],
    [
      "Dominic Solanke",
      19,
      "PD",
      29,
      "Inglaterra"
    ],
    [
      "Omar Marmoush",
      22,
      "ATA",
      27,
      "Egito"
    ],
    [
      "Sávio",
      17,
      "PD",
      22,
      "Brasil"
    ],
    [
      "Wilson Odobert",
      28,
      "PE",
      22,
      "França"
    ]
  ],
  "man_utd": [
    [
      "Senne Lammens",
      1,
      "GOL",
      24,
      "Bélgica"
    ],
    [
      "Tom Heaton",
      22,
      "GOL",
      40,
      "Inglaterra"
    ],
    [
      "Karl Darlow",
      12,
      "GOL",
      36,
      "País de Gales"
    ],
    [
      "Harry Maguire",
      5,
      "ZAG",
      33,
      "Inglaterra"
    ],
    [
      "Lisandro Martínez",
      6,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Diogo Dalot",
      2,
      "LE",
      27,
      "Portugal"
    ],
    [
      "Matthijs de Ligt",
      4,
      "LD",
      27,
      "Holanda"
    ],
    [
      "Noussair Mazraoui",
      3,
      "ZAG",
      29,
      "Marrocos"
    ],
    [
      "Leny Yoro",
      15,
      "LD",
      21,
      "França"
    ],
    [
      "Patrick Dorgu",
      13,
      "LE",
      22,
      "Dinamarca"
    ],
    [
      "Ayden Heaven",
      26,
      "ZAG",
      20,
      "Inglaterra"
    ],
    [
      "Bruno Fernandes",
      8,
      "VOL",
      32,
      "Portugal"
    ],
    [
      "Mason Mount",
      7,
      "MC",
      27,
      "Inglaterra"
    ],
    [
      "Luke Shaw",
      23,
      "MEI",
      31,
      "Inglaterra"
    ],
    [
      "Youri Tielemans",
      18,
      "MC",
      29,
      "Bélgica"
    ],
    [
      "Manuel Ugarte",
      25,
      "VOL",
      25,
      "Uruguai"
    ],
    [
      "Andrey Santos",
      17,
      "MEI",
      22,
      "Brasil"
    ],
    [
      "Carlos Baleba",
      20,
      "MC",
      22,
      "Camarões"
    ],
    [
      "Marcus Rashford",
      9,
      "ATA",
      29,
      "Inglaterra"
    ],
    [
      "Matheus Cunha",
      10,
      "PE",
      27,
      "Brasil"
    ],
    [
      "Joshua Zirkzee",
      11,
      "PD",
      25,
      "Holanda"
    ],
    [
      "Bryan Mbeumo",
      19,
      "ATA",
      27,
      "Camarões"
    ],
    [
      "Amad Diallo",
      16,
      "PD",
      24,
      "Costa do Marfim"
    ],
    [
      "Benjamin Sesko",
      30,
      "PE",
      23,
      "Eslovênia"
    ]
  ],
  "barcelona": [
    [
      "Joan García",
      1,
      "GOL",
      25,
      "Espanha"
    ],
    [
      "Dominik Livakovic",
      25,
      "GOL",
      31,
      "Croácia"
    ],
    [
      "Wojciech Szczesny",
      13,
      "GOL",
      36,
      "Polônia"
    ],
    [
      "João Cancelo",
      2,
      "ZAG",
      32,
      "Portugal"
    ],
    [
      "Alejandro Balde",
      3,
      "ZAG",
      23,
      "Espanha"
    ],
    [
      "Pau Cubarsí",
      5,
      "LE",
      19,
      "Espanha"
    ],
    [
      "Eric García",
      24,
      "LD",
      25,
      "Espanha"
    ],
    [
      "Andreas Christensen",
      15,
      "ZAG",
      30,
      "Dinamarca"
    ],
    [
      "Jules Koundé",
      23,
      "LD",
      28,
      "França"
    ],
    [
      "Gerard Martín",
      18,
      "LE",
      24,
      "Espanha"
    ],
    [
      "Xavi Espart",
      12,
      "ZAG",
      19,
      "Espanha"
    ],
    [
      "Pedri",
      8,
      "VOL",
      24,
      "Espanha"
    ],
    [
      "Gavi",
      6,
      "MC",
      22,
      "Espanha"
    ],
    [
      "Fermín López",
      7,
      "MEI",
      23,
      "Espanha"
    ],
    [
      "Brian Fariñas",
      4,
      "MC",
      20,
      "Espanha"
    ],
    [
      "Frenkie de Jong",
      21,
      "VOL",
      29,
      "Holanda"
    ],
    [
      "Dani Olmo",
      20,
      "MEI",
      28,
      "Espanha"
    ],
    [
      "Rodri",
      16,
      "MC",
      30,
      "Espanha"
    ],
    [
      "Gabriel Jesus",
      9,
      "ATA",
      29,
      "Brasil"
    ],
    [
      "Raphinha",
      11,
      "PE",
      30,
      "Brasil"
    ],
    [
      "Lamine Yamal",
      10,
      "PD",
      19,
      "Espanha"
    ],
    [
      "Anthony Gordon",
      17,
      "ATA",
      25,
      "Inglaterra"
    ],
    [
      "Karim Adeyemi",
      14,
      "PD",
      24,
      "Alemanha"
    ],
    [
      "Roony Bardghji",
      19,
      "PE",
      21,
      "Suécia"
    ]
  ],
  "real_madrid": [
    [
      "Thibaut Courtois",
      1,
      "GOL",
      34,
      "Bélgica"
    ],
    [
      "Andriy Lunin",
      13,
      "GOL",
      27,
      "Ucrânia"
    ],
    [
      "Javier Navarro",
      31,
      "GOL",
      19,
      "Espanha"
    ],
    [
      "Éder Militão",
      3,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Dean Huijsen",
      4,
      "ZAG",
      21,
      "Espanha"
    ],
    [
      "Raúl Asencio",
      2,
      "LE",
      23,
      "Espanha"
    ],
    [
      "Antonio Rüdiger",
      22,
      "LD",
      33,
      "Alemanha"
    ],
    [
      "Denzel Dumfries",
      24,
      "ZAG",
      30,
      "Holanda"
    ],
    [
      "Ferland Mendy",
      23,
      "LD",
      31,
      "França"
    ],
    [
      "Trent Alexander-Arnold",
      12,
      "LE",
      28,
      "Inglaterra"
    ],
    [
      "Ibrahima Konaté",
      16,
      "ZAG",
      27,
      "França"
    ],
    [
      "Federico Valverde",
      8,
      "VOL",
      28,
      "Uruguai"
    ],
    [
      "Eduardo Camavinga",
      6,
      "MC",
      24,
      "França"
    ],
    [
      "Jude Bellingham",
      5,
      "MEI",
      23,
      "Inglaterra"
    ],
    [
      "Bernardo Silva",
      20,
      "MC",
      32,
      "Portugal"
    ],
    [
      "Brahim Díaz",
      21,
      "VOL",
      27,
      "Marrocos"
    ],
    [
      "Aurélien Tchouaméni",
      14,
      "MEI",
      26,
      "França"
    ],
    [
      "Arda Güler",
      15,
      "MC",
      21,
      "Turquia"
    ],
    [
      "Kylian Mbappé",
      10,
      "ATA",
      28,
      "França"
    ],
    [
      "Vinícius Júnior",
      7,
      "PE",
      26,
      "Brasil"
    ],
    [
      "Rodrygo",
      11,
      "PD",
      25,
      "Brasil"
    ],
    [
      "Endrick",
      9,
      "ATA",
      20,
      "Brasil"
    ],
    [
      "Carlos Espí",
      19,
      "PD",
      21,
      "Espanha"
    ],
    [
      "Yan Diomande",
      25,
      "PE",
      20,
      "Costa do Marfim"
    ]
  ],
  "bayern": [
    [
      "Manuel Neuer",
      1,
      "GOL",
      40,
      "Alemanha"
    ],
    [
      "Jannis Bärtl",
      35,
      "GOL",
      20,
      "Alemanha"
    ],
    [
      "Jonas Urbig",
      40,
      "GOL",
      23,
      "Alemanha"
    ],
    [
      "Nathaniel Brown",
      11,
      "ZAG",
      23,
      "Alemanha"
    ],
    [
      "Kim Min-Jae",
      3,
      "ZAG",
      30,
      "Coreia do Sul"
    ],
    [
      "Jonathan Tah",
      4,
      "LE",
      30,
      "Alemanha"
    ],
    [
      "Dayot Upamecano",
      2,
      "LD",
      28,
      "França"
    ],
    [
      "Hiroki Ito",
      21,
      "ZAG",
      27,
      "Japão"
    ],
    [
      "Alphonso Davies",
      19,
      "LD",
      26,
      "Canadá"
    ],
    [
      "Sacha Boey",
      23,
      "LE",
      26,
      "França"
    ],
    [
      "Cassiano Kiala",
      30,
      "ZAG",
      17,
      "Alemanha"
    ],
    [
      "Joshua Kimmich",
      6,
      "VOL",
      31,
      "Alemanha"
    ],
    [
      "Jamal Musiala",
      10,
      "MC",
      23,
      "Alemanha"
    ],
    [
      "Tom Bischof",
      8,
      "MEI",
      21,
      "Alemanha"
    ],
    [
      "Michael Olise",
      17,
      "MC",
      25,
      "França"
    ],
    [
      "Konrad Laimer",
      27,
      "VOL",
      29,
      "Áustria"
    ],
    [
      "Ismael Saibari",
      34,
      "MEI",
      25,
      "Marrocos"
    ],
    [
      "Aleksandar Pavlovic",
      45,
      "MC",
      22,
      "Alemanha"
    ],
    [
      "Harry Kane",
      9,
      "ATA",
      33,
      "Inglaterra"
    ],
    [
      "Serge Gnabry",
      7,
      "PE",
      31,
      "Alemanha"
    ],
    [
      "Luis Díaz",
      14,
      "PD",
      29,
      "Colômbia"
    ],
    [
      "Noah Codjo-Evora",
      36,
      "ATA",
      24,
      "Alemanha"
    ],
    [
      "Bastian Assomo",
      33,
      "PD",
      16,
      "Alemanha"
    ],
    [
      "Tim Binder",
      46,
      "PE",
      24,
      "Alemanha"
    ]
  ],
  "atletico_madrid": [
    [
      "Juan Musso",
      1,
      "GOL",
      32,
      "Argentina"
    ],
    [
      "Jan Oblak",
      13,
      "GOL",
      33,
      "Eslovênia"
    ],
    [
      "Salvi Esquivel",
      25,
      "GOL",
      21,
      "Espanha"
    ],
    [
      "Cristian Romero",
      21,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Alejandro Grimaldo",
      22,
      "ZAG",
      31,
      "Espanha"
    ],
    [
      "Robin Le Normand",
      24,
      "LE",
      30,
      "Espanha"
    ],
    [
      "Dávid Hancko",
      17,
      "LD",
      29,
      "Eslováquia"
    ],
    [
      "Marc Pubill",
      18,
      "ZAG",
      23,
      "Espanha"
    ],
    [
      "Arnau Solà",
      32,
      "LD",
      23,
      "Espanha"
    ],
    [
      "Jorge Domínguez",
      27,
      "LE",
      17,
      "Espanha"
    ],
    [
      "Daniel Martinez",
      30,
      "ZAG",
      22,
      "Espanha"
    ],
    [
      "Rodrigo Mendoza",
      4,
      "VOL",
      21,
      "Espanha"
    ],
    [
      "Koke",
      6,
      "MC",
      34,
      "Espanha"
    ],
    [
      "Lee Kang-In",
      7,
      "MEI",
      25,
      "Coreia do Sul"
    ],
    [
      "Johnny Cardoso",
      5,
      "MC",
      25,
      "EUA"
    ],
    [
      "Álex Baena",
      10,
      "VOL",
      25,
      "Espanha"
    ],
    [
      "Obed Vargas",
      3,
      "MEI",
      21,
      "México"
    ],
    [
      "Pablo Barrios",
      8,
      "MC",
      23,
      "Espanha"
    ],
    [
      "Alexander Sørloth",
      9,
      "ATA",
      31,
      "Noruega"
    ],
    [
      "Ademola Lookman",
      11,
      "PE",
      29,
      "Nigéria"
    ],
    [
      "Jonathan David",
      15,
      "PD",
      26,
      "Canadá"
    ],
    [
      "Julián Álvarez",
      19,
      "ATA",
      26,
      "Argentina"
    ],
    [
      "Giuliano Simeone",
      20,
      "PD",
      24,
      "Argentina"
    ],
    [
      "Arnau Ortiz",
      16,
      "PE",
      25,
      "Espanha"
    ]
  ],
  "newcastle": [
    [
      "Nick Pope",
      1,
      "GOL",
      34,
      "Inglaterra"
    ],
    [
      "Lukás Hornícek",
      21,
      "GOL",
      24,
      "Czechia"
    ],
    [
      "Ewen Jaouen",
      24,
      "GOL",
      21,
      "França"
    ],
    [
      "Lewis Hall",
      3,
      "ZAG",
      22,
      "Inglaterra"
    ],
    [
      "Fabian Schär",
      5,
      "ZAG",
      35,
      "Suíça"
    ],
    [
      "Sven Botman",
      4,
      "LE",
      26,
      "Holanda"
    ],
    [
      "Tino Livramento",
      2,
      "LD",
      24,
      "Inglaterra"
    ],
    [
      "Malick Thiaw",
      12,
      "ZAG",
      25,
      "Alemanha"
    ],
    [
      "Dan Burn",
      33,
      "LD",
      34,
      "Inglaterra"
    ],
    [
      "Amar Dedic",
      37,
      "LE",
      24,
      "Bósnia"
    ],
    [
      "Miodrag Pivas",
      48,
      "ZAG",
      21,
      "Sérvia"
    ],
    [
      "Joelinton",
      7,
      "VOL",
      30,
      "Brasil"
    ],
    [
      "Harvey Barnes",
      11,
      "MC",
      29,
      "Inglaterra"
    ],
    [
      "Nico González",
      6,
      "MEI",
      24,
      "Espanha"
    ],
    [
      "Aladji Bamba",
      8,
      "MC",
      20,
      "França"
    ],
    [
      "Jacob Murphy",
      23,
      "VOL",
      31,
      "Inglaterra"
    ],
    [
      "Sean Steur",
      14,
      "MEI",
      18,
      "Holanda"
    ],
    [
      "Joe Willock",
      28,
      "MC",
      27,
      "Inglaterra"
    ],
    [
      "Yoane Wissa",
      9,
      "ATA",
      30,
      "Congo DR"
    ],
    [
      "William Osula",
      10,
      "PE",
      23,
      "Dinamarca"
    ],
    [
      "Anthony Elanga",
      19,
      "PD",
      24,
      "Suécia"
    ],
    [
      "Bazoumana Touré",
      17,
      "ATA",
      20,
      "Costa do Marfim"
    ],
    [
      "Matias Fernandez-Pardo",
      20,
      "PD",
      21,
      "Bélgica"
    ],
    [
      "Kyran Thompson",
      44,
      "PE",
      17,
      "Inglaterra"
    ]
  ],
  "aston_villa": [
    [
      "Zion Suzuki",
      1,
      "GOL",
      24,
      "Japão"
    ],
    [
      "Marco Bizot",
      40,
      "GOL",
      35,
      "Holanda"
    ],
    [
      "James Wright",
      42,
      "GOL",
      22,
      "Inglaterra"
    ],
    [
      "Tyrone Mings",
      5,
      "ZAG",
      33,
      "Inglaterra"
    ],
    [
      "Victor Lindelöf",
      3,
      "ZAG",
      32,
      "Suécia"
    ],
    [
      "Matty Cash",
      2,
      "LE",
      29,
      "Polônia"
    ],
    [
      "Taylor Harwood-Bellis",
      4,
      "LD",
      24,
      "Inglaterra"
    ],
    [
      "Pau Torres",
      14,
      "ZAG",
      29,
      "Espanha"
    ],
    [
      "Ian Maatsen",
      22,
      "LD",
      24,
      "Holanda"
    ],
    [
      "Matteo Ruggeri",
      13,
      "LE",
      24,
      "Itália"
    ],
    [
      "Aaron Wan-Bissaka",
      29,
      "ZAG",
      29,
      "Congo DR"
    ],
    [
      "Ross Barkley",
      6,
      "VOL",
      33,
      "Inglaterra"
    ],
    [
      "John McGinn",
      7,
      "MC",
      32,
      "Escócia"
    ],
    [
      "Emiliano Buendía",
      10,
      "MEI",
      30,
      "Argentina"
    ],
    [
      "Boubacar Kamara",
      8,
      "MC",
      27,
      "França"
    ],
    [
      "Amadou Onana",
      24,
      "VOL",
      25,
      "Bélgica"
    ],
    [
      "Leon Goretzka",
      27,
      "MEI",
      31,
      "Alemanha"
    ],
    [
      "João Gomes",
      35,
      "MC",
      25,
      "Brasil"
    ],
    [
      "Nicolas Jackson",
      11,
      "ATA",
      25,
      "Senegal"
    ],
    [
      "Tammy Abraham",
      18,
      "PE",
      29,
      "Inglaterra"
    ],
    [
      "Alejandro Garnacho",
      17,
      "PD",
      22,
      "Argentina"
    ],
    [
      "Ibrahim Mbaye",
      19,
      "ATA",
      18,
      "Senegal"
    ],
    [
      "Brian Madjo",
      39,
      "PD",
      17,
      "Inglaterra"
    ],
    [
      "Alysson",
      47,
      "PE",
      20,
      "Brasil"
    ]
  ],
  "milan": [
    [
      "Mike Maignan",
      16,
      "GOL",
      31,
      "França"
    ],
    [
      "Pietro Terracciano",
      1,
      "GOL",
      36,
      "Itália"
    ],
    [
      "Léo-Paul Bouyer",
      41,
      "GOL",
      18,
      "França"
    ],
    [
      "Pervis Estupiñán",
      2,
      "ZAG",
      28,
      "Equador"
    ],
    [
      "Koni De Winter",
      5,
      "ZAG",
      24,
      "Bélgica"
    ],
    [
      "Fikayo Tomori",
      23,
      "LE",
      29,
      "Inglaterra"
    ],
    [
      "Sankhoun Diawara",
      13,
      "LD",
      20,
      "França"
    ],
    [
      "Strahinja Pavlovic",
      31,
      "ZAG",
      25,
      "Sérvia"
    ],
    [
      "Mario Gila",
      34,
      "LD",
      26,
      "Espanha"
    ],
    [
      "Davide Bartesaghi",
      33,
      "LE",
      21,
      "Itália"
    ],
    [
      "Valeri Vladimirov",
      35,
      "ZAG",
      18,
      "Bulgaria"
    ],
    [
      "Ruben Loftus-Cheek",
      8,
      "VOL",
      30,
      "Inglaterra"
    ],
    [
      "Christian Pulisic",
      11,
      "MC",
      28,
      "EUA"
    ],
    [
      "Adrien Rabiot",
      12,
      "MEI",
      31,
      "França"
    ],
    [
      "Luka Modric",
      14,
      "MC",
      41,
      "Croácia"
    ],
    [
      "Ardon Jashari",
      30,
      "VOL",
      24,
      "Suíça"
    ],
    [
      "Christian Comotto",
      28,
      "MEI",
      18,
      "Itália"
    ],
    [
      "Lorenzo Ossola",
      40,
      "MC",
      24,
      "Itália"
    ],
    [
      "Gonçalo Ramos",
      9,
      "ATA",
      25,
      "Portugal"
    ],
    [
      "Samuel Chukwueze",
      21,
      "PE",
      27,
      "Nigéria"
    ],
    [
      "Omari Hutchinson",
      20,
      "PD",
      23,
      "Inglaterra"
    ],
    [
      "Diego Moreira",
      22,
      "ATA",
      22,
      "Bélgica"
    ],
    [
      "Emanuele Borsani",
      45,
      "PD",
      18,
      "Itália"
    ],
    [
      "Alexis Saelemaekers",
      56,
      "PE",
      27,
      "Bélgica"
    ]
  ],
  "athletico_pr": [
    [
      "Mycael",
      1,
      "GOL",
      22,
      "Brasil"
    ],
    [
      "Matheus Rocha",
      42,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Maksym Voronov",
      76,
      "GOL",
      20,
      "Ucrânia"
    ],
    [
      "Léo",
      3,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Filipinho",
      5,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Carlos Terán",
      13,
      "LE",
      26,
      "Colômbia"
    ],
    [
      "Gilberto",
      12,
      "LD",
      33,
      "Brasil"
    ],
    [
      "Gustavo Veiga",
      15,
      "ZAG",
      20,
      "Brasil"
    ],
    [
      "Alemão",
      2,
      "LD",
      19,
      "Brasil"
    ],
    [
      "Juan Felipe Aguirre",
      33,
      "LE",
      30,
      "Colômbia"
    ],
    [
      "Gastón Benavídez",
      29,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Bruno Zapelli",
      10,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Jádson",
      16,
      "MC",
      33,
      "Brasil"
    ],
    [
      "Kauan Stabelini",
      4,
      "MEI",
      19,
      "Brasil"
    ],
    [
      "Lucas Marezi",
      18,
      "MC",
      20,
      "Brasil"
    ],
    [
      "Luiz Gustavo",
      14,
      "VOL",
      39,
      "Brasil"
    ],
    [
      "Juan Portilla",
      27,
      "MEI",
      28,
      "Colômbia"
    ],
    [
      "Leonardo Cerci",
      39,
      "MC",
      17,
      "Brasil"
    ],
    [
      "Stiven Mendoza",
      7,
      "ATA",
      34,
      "Colômbia"
    ],
    [
      "Kevin Viveros",
      9,
      "PE",
      26,
      "Colômbia"
    ],
    [
      "Kerwin Vargas",
      6,
      "PD",
      24,
      "Colômbia"
    ],
    [
      "Jorge Rivaldo",
      19,
      "ATA",
      23,
      "Colômbia"
    ],
    [
      "Lucas Amorim",
      22,
      "PD",
      20,
      "Brasil"
    ],
    [
      "Leozinho",
      21,
      "PE",
      28,
      "Brasil"
    ]
  ],
  "inter": [
    [
      "Josep Martínez",
      1,
      "GOL",
      28,
      "Espanha"
    ],
    [
      "Raffaele Di Gennaro",
      12,
      "GOL",
      33,
      "Itália"
    ],
    [
      "Alain Taho",
      40,
      "GOL",
      19,
      "Albânia"
    ],
    [
      "John Stones",
      6,
      "ZAG",
      32,
      "Inglaterra"
    ],
    [
      "Manuel Akanji",
      25,
      "ZAG",
      31,
      "Suíça"
    ],
    [
      "Federico Dimarco",
      32,
      "LE",
      29,
      "Itália"
    ],
    [
      "Benjamin Pavard",
      28,
      "LD",
      30,
      "França"
    ],
    [
      "Yann Bisseck",
      31,
      "ZAG",
      26,
      "Alemanha"
    ],
    [
      "Carlos Augusto",
      30,
      "LD",
      27,
      "Brasil"
    ],
    [
      "Francesco Stante",
      45,
      "LE",
      21,
      "Itália"
    ],
    [
      "Alessandro Bastoni",
      95,
      "ZAG",
      27,
      "Itália"
    ],
    [
      "Piotr Zielinski",
      7,
      "VOL",
      32,
      "Polônia"
    ],
    [
      "Aleksandar Stankovic",
      5,
      "MC",
      21,
      "Sérvia"
    ],
    [
      "Petar Sucic",
      8,
      "MEI",
      23,
      "Croácia"
    ],
    [
      "Hakan Çalhanoglu",
      20,
      "MC",
      32,
      "Turquia"
    ],
    [
      "Curtis Jones",
      21,
      "VOL",
      25,
      "Inglaterra"
    ],
    [
      "Nicolò Barella",
      23,
      "MEI",
      29,
      "Itália"
    ],
    [
      "Andy Diouf",
      17,
      "MC",
      23,
      "França"
    ],
    [
      "Marcus Thuram",
      9,
      "ATA",
      29,
      "França"
    ],
    [
      "Lautaro Martínez",
      10,
      "PE",
      29,
      "Argentina"
    ],
    [
      "Luis Henrique",
      11,
      "PD",
      25,
      "Brasil"
    ],
    [
      "Ange-Yoan Bonny",
      14,
      "ATA",
      23,
      "Costa do Marfim"
    ],
    [
      "Pio Esposito",
      94,
      "PD",
      21,
      "Itália"
    ],
    [
      "Matteo Lavelli",
      53,
      "PE",
      20,
      "Itália"
    ]
  ],
  "fortaleza": [
    [
      "Vinicius",
      25,
      "GOL",
      32,
      "Brasil"
    ],
    [
      "João Ricardo",
      1,
      "GOL",
      38,
      "Brasil"
    ],
    [
      "Tomás Cardona",
      6,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Luan",
      4,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Lucas Xavier Gazal",
      3,
      "LE",
      27,
      "Brasil"
    ],
    [
      "Neris",
      23,
      "LD",
      34,
      "Brasil"
    ],
    [
      "Kaio Henrique Diogo Domingos",
      12,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Paulo Ricardo",
      28,
      "LD",
      21,
      "Brasil"
    ],
    [
      "Kaua",
      33,
      "LE",
      19,
      "Brasil"
    ],
    [
      "Cristovam",
      39,
      "ZAG",
      20,
      "Brasil"
    ],
    [
      "Lucas Crispim",
      10,
      "VOL",
      32,
      "Brasil"
    ],
    [
      "Pierre",
      5,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Rodrigo Santos",
      29,
      "MEI",
      26,
      "Brasil"
    ],
    [
      "Bruninho",
      35,
      "MC",
      21,
      "Brasil"
    ],
    [
      "Lucca",
      38,
      "VOL",
      22,
      "Brasil"
    ],
    [
      "Lucas Sasha",
      88,
      "MEI",
      36,
      "Brasil"
    ],
    [
      "Nathan Fogaça",
      17,
      "ATA",
      27,
      "Brasil"
    ],
    [
      "Juan Cantillo",
      21,
      "PE",
      23,
      "Colômbia"
    ],
    [
      "Lucas Emanoel",
      19,
      "PD",
      20,
      "Brasil"
    ],
    [
      "Pedro Henrique",
      16,
      "ATA",
      36,
      "Brasil"
    ],
    [
      "Luiz Fernando",
      32,
      "PD",
      30,
      "Brasil"
    ],
    [
      "Caio Wesley",
      27,
      "PE",
      19,
      "Brasil"
    ],
    [
      "Gabriel Fuentes",
      2,
      "ZAG",
      29,
      "Colômbia"
    ]
  ],
  "psg": [
    [
      "Alessandro Longoni",
      16,
      "GOL",
      18,
      "Itália"
    ],
    [
      "Lucas Chevalier",
      30,
      "GOL",
      25,
      "França"
    ],
    [
      "Matvei Safonov",
      39,
      "GOL",
      27,
      "Rússia"
    ],
    [
      "Marquinhos",
      5,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Achraf Hakimi",
      2,
      "ZAG",
      28,
      "Marrocos"
    ],
    [
      "Illia Zabarnyi",
      6,
      "LE",
      24,
      "Ucrânia"
    ],
    [
      "Lucas Beraldo",
      4,
      "LD",
      23,
      "Brasil"
    ],
    [
      "Lucas Digne",
      12,
      "ZAG",
      33,
      "França"
    ],
    [
      "Lucas Hernández",
      21,
      "LD",
      30,
      "França"
    ],
    [
      "Nuno Mendes",
      25,
      "LE",
      24,
      "Portugal"
    ],
    [
      "David Boly",
      42,
      "ZAG",
      17,
      "França"
    ],
    [
      "Fabián Ruiz",
      8,
      "VOL",
      30,
      "Espanha"
    ],
    [
      "Maghnes Akliouche",
      11,
      "MC",
      24,
      "França"
    ],
    [
      "Vitinha",
      17,
      "MEI",
      26,
      "Portugal"
    ],
    [
      "Senny Mayulu",
      24,
      "MC",
      20,
      "França"
    ],
    [
      "Warren Zaïre-Emery",
      33,
      "VOL",
      20,
      "França"
    ],
    [
      "Dro Fernández",
      27,
      "MEI",
      18,
      "Espanha"
    ],
    [
      "João Neves",
      87,
      "MC",
      22,
      "Portugal"
    ],
    [
      "Ousmane Dembélé",
      10,
      "ATA",
      29,
      "França"
    ],
    [
      "Ferran Torres",
      9,
      "PE",
      26,
      "Espanha"
    ],
    [
      "Khvicha Kvaratskhelia",
      7,
      "PD",
      25,
      "Geórgia"
    ],
    [
      "Désiré Doué",
      14,
      "ATA",
      21,
      "França"
    ],
    [
      "Mika Godts",
      22,
      "PD",
      21,
      "Bélgica"
    ],
    [
      "Quentin Ndjantou",
      47,
      "PE",
      19,
      "França"
    ]
  ],
  "juventus": [
    [
      "Kamil Grabara",
      1,
      "GOL",
      27,
      "Polônia"
    ],
    [
      "Guglielmo Vicario",
      25,
      "GOL",
      30,
      "Itália"
    ],
    [
      "Carlo Pinsoglio",
      23,
      "GOL",
      36,
      "Itália"
    ],
    [
      "Lloyd Kelly",
      6,
      "ZAG",
      28,
      "Inglaterra"
    ],
    [
      "Bremer",
      3,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Zeki Çelik",
      2,
      "LE",
      29,
      "Turquia"
    ],
    [
      "Federico Gatti",
      4,
      "LD",
      28,
      "Itália"
    ],
    [
      "Daniele Rugani",
      24,
      "ZAG",
      32,
      "Itália"
    ],
    [
      "Pierre Kalulu",
      15,
      "LD",
      26,
      "França"
    ],
    [
      "Andrea Cambiaso",
      20,
      "LE",
      26,
      "Itália"
    ],
    [
      "Juan Cabal",
      32,
      "ZAG",
      25,
      "Colômbia"
    ],
    [
      "Manuel Locatelli",
      5,
      "VOL",
      28,
      "Itália"
    ],
    [
      "Teun Koopmeiners",
      8,
      "MC",
      28,
      "Holanda"
    ],
    [
      "Weston McKennie",
      22,
      "MEI",
      28,
      "EUA"
    ],
    [
      "Khéphren Thuram",
      19,
      "MC",
      25,
      "França"
    ],
    [
      "Douglas Luiz",
      12,
      "VOL",
      28,
      "Brasil"
    ],
    [
      "Pape Matar Sarr",
      29,
      "MEI",
      24,
      "Senegal"
    ],
    [
      "Filippo Pagnucco",
      43,
      "MC",
      20,
      "Itália"
    ],
    [
      "Randal Kolo Muani",
      9,
      "ATA",
      28,
      "França"
    ],
    [
      "Edon Zhegrova",
      11,
      "PE",
      27,
      "Kosovo"
    ],
    [
      "Francisco Conceição",
      7,
      "PD",
      24,
      "Portugal"
    ],
    [
      "Kenan Yildiz",
      10,
      "ATA",
      21,
      "Turquia"
    ],
    [
      "Arkadiusz Milik",
      14,
      "PD",
      32,
      "Polônia"
    ],
    [
      "Jérémie Boga",
      13,
      "PE",
      29,
      "Costa do Marfim"
    ]
  ],
  "vitoria": [
    [
      "Lucas Arcanjo",
      1,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Fintelman",
      35,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Yuri Sena",
      71,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Emanuel Britez",
      2,
      "ZAG",
      34,
      "Argentina"
    ],
    [
      "Camutanga",
      4,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Diego Tarzia",
      12,
      "LE",
      23,
      "Argentina"
    ],
    [
      "Edu",
      43,
      "LD",
      26,
      "Brasil"
    ],
    [
      "Matheusinho",
      98,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Gean",
      59,
      "LD",
      19,
      "Brasil"
    ],
    [
      "Wanderson",
      69,
      "LE",
      18,
      "Brasil"
    ],
    [
      "Matheus",
      10,
      "VOL",
      29,
      "Brasil"
    ],
    [
      "Enrique Saverio",
      19,
      "MC",
      27,
      "Equador"
    ],
    [
      "Rúben Ismael",
      16,
      "MEI",
      27,
      "Portugal"
    ],
    [
      "Dudu",
      21,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Emmanuel Martínez",
      32,
      "VOL",
      32,
      "Argentina"
    ],
    [
      "Edenilson",
      26,
      "MEI",
      21,
      "Brasil"
    ],
    [
      "Gabriel Baralhas",
      44,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Erick",
      33,
      "ATA",
      29,
      "Brasil"
    ],
    [
      "Anderson Bispo Dos Santos",
      28,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Renato Kayzer",
      79,
      "PD",
      30,
      "Brasil"
    ],
    [
      "Renê",
      91,
      "ATA",
      23,
      "Brasil"
    ],
    [
      "Alejandro Almaraz",
      46,
      "VOL",
      20,
      "Argentina"
    ],
    [
      "Caique",
      95,
      "VOL",
      31,
      "Brasil"
    ],
    [
      "Eduardo",
      3,
      "MC",
      26,
      "Brasil"
    ]
  ],
  "bragantino": [
    [
      "Cleiton",
      1,
      "GOL",
      29,
      "Brasil"
    ],
    [
      "Fabrício",
      37,
      "GOL",
      26,
      "Brasil"
    ],
    [
      "Gustavo Reis",
      56,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Alix Vinicius",
      4,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Eduardo Santos",
      3,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Guzmán Rodríguez",
      2,
      "LE",
      26,
      "Uruguai"
    ],
    [
      "Agustín Sant'Anna",
      23,
      "LD",
      29,
      "Uruguai"
    ],
    [
      "Vanderlan",
      12,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Gustavo Marques",
      16,
      "LD",
      25,
      "Brasil"
    ],
    [
      "Juninho Capixaba",
      29,
      "LE",
      29,
      "Brasil"
    ],
    [
      "José Hurtado",
      34,
      "ZAG",
      25,
      "Equador"
    ],
    [
      "Gabriel",
      6,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Ramires",
      7,
      "MC",
      26,
      "Brasil"
    ],
    [
      "Fabinho",
      5,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Lucas Barbosa",
      21,
      "MC",
      25,
      "Brasil"
    ],
    [
      "Bruno Conceicão",
      25,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Ignacio Sosa",
      15,
      "MEI",
      23,
      "Uruguai"
    ],
    [
      "Rodriguinho",
      20,
      "MC",
      22,
      "Brasil"
    ],
    [
      "Eduardo Sasha",
      8,
      "ATA",
      34,
      "Brasil"
    ],
    [
      "Fernando",
      11,
      "PE",
      27,
      "Brasil"
    ],
    [
      "Isidro Pitta",
      9,
      "PD",
      27,
      "Paraguai"
    ],
    [
      "Bruno Gonçalves",
      19,
      "ATA",
      23,
      "Brasil"
    ],
    [
      "Vinicinho",
      17,
      "PD",
      22,
      "Brasil"
    ],
    [
      "Henry Mosquera",
      30,
      "PE",
      25,
      "Colômbia"
    ]
  ],
  "mirassol": [
    [
      "Walter",
      22,
      "GOL",
      39,
      "Brasil"
    ],
    [
      "Alex Muralha",
      23,
      "GOL",
      37,
      "Brasil"
    ],
    [
      "Lucas Oliveira",
      2,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Willian Machado",
      3,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Daniel Borges",
      20,
      "LE",
      33,
      "Brasil"
    ],
    [
      "Victor Luis",
      12,
      "LD",
      33,
      "Brasil"
    ],
    [
      "Reinaldo",
      6,
      "ZAG",
      37,
      "Brasil"
    ],
    [
      "Chico",
      10,
      "VOL",
      35,
      "Brasil"
    ],
    [
      "Shaylon",
      7,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Denilson",
      8,
      "MEI",
      25,
      "Brasil"
    ],
    [
      "Gustavo Mosquito",
      19,
      "MC",
      29,
      "Brasil"
    ],
    [
      "José Aldo",
      21,
      "VOL",
      28,
      "Brasil"
    ],
    [
      "Negueba",
      11,
      "ATA",
      27,
      "Brasil"
    ],
    [
      "Fernando",
      17,
      "PE",
      29,
      "Brasil"
    ],
    [
      "Bruno Santos",
      30,
      "PD",
      30,
      "Brasil"
    ],
    [
      "Edson Carioca",
      95,
      "ATA",
      29,
      "Brasil"
    ]
  ],
  "sport": [
    [
      "Halls",
      1,
      "GOL",
      27,
      "Brasil"
    ],
    [
      "Dênis",
      12,
      "GOL",
      39,
      "Brasil"
    ],
    [
      "Thiago Couto",
      26,
      "GOL",
      27,
      "Brasil"
    ],
    [
      "Ze Marcos",
      4,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Marcelo Benevenuto",
      5,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Marcelo",
      3,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Claudinho",
      27,
      "LD",
      26,
      "Brasil"
    ],
    [
      "Habraão",
      28,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Kayky",
      33,
      "LD",
      21,
      "Brasil"
    ],
    [
      "Edson Pereira",
      96,
      "LE",
      26,
      "Brasil"
    ],
    [
      "João Silva",
      2,
      "ZAG",
      27,
      "Portugal"
    ],
    [
      "Carlos De Peña",
      10,
      "VOL",
      34,
      "Uruguai"
    ],
    [
      "Biel",
      6,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Clayson",
      25,
      "MEI",
      31,
      "Brasil"
    ],
    [
      "José Gabriel",
      23,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Fabricio Domínguez",
      7,
      "VOL",
      28,
      "Uruguai"
    ],
    [
      "Pedro",
      48,
      "MEI",
      26,
      "Brasil"
    ],
    [
      "Fábio Matheus",
      47,
      "MC",
      23,
      "Brasil"
    ],
    [
      "Pedro Perotti",
      9,
      "ATA",
      29,
      "Brasil"
    ],
    [
      "Gustavo Maia",
      11,
      "PE",
      25,
      "Brasil"
    ],
    [
      "Diego Hernández",
      20,
      "PD",
      26,
      "Uruguai"
    ],
    [
      "Marlon",
      31,
      "ATA",
      29,
      "Brasil"
    ],
    [
      "Chrystian",
      30,
      "PD",
      25,
      "Brasil"
    ],
    [
      "Iury",
      95,
      "PE",
      31,
      "Brasil"
    ]
  ],
  "santos": [
    [
      "Diogenes",
      1,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "João Paulo",
      34,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Gabriel Brazão",
      77,
      "GOL",
      26,
      "Brasil"
    ],
    [
      "Lucas Verissimo",
      4,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Vinicius Lira",
      3,
      "ZAG",
      19,
      "Brasil"
    ],
    [
      "Rodinei",
      23,
      "LE",
      34,
      "Brasil"
    ],
    [
      "Luan Peres",
      14,
      "LD",
      32,
      "Brasil"
    ],
    [
      "Igor",
      18,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Gonzalo Escobar",
      31,
      "LD",
      29,
      "Argentina"
    ],
    [
      "João Ananias",
      26,
      "LE",
      19,
      "Brasil"
    ],
    [
      "João Alencar",
      42,
      "ZAG",
      19,
      "Brasil"
    ],
    [
      "Philippe Coutinho",
      11,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "João Schmidt",
      5,
      "MC",
      33,
      "Brasil"
    ],
    [
      "Arthur",
      6,
      "MEI",
      30,
      "Brasil"
    ],
    [
      "Gabriel Bontempo",
      8,
      "MC",
      21,
      "Brasil"
    ],
    [
      "Willian Arão",
      15,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Thaciano",
      16,
      "MEI",
      31,
      "Brasil"
    ],
    [
      "Álvaro Barreal",
      22,
      "MC",
      26,
      "Argentina"
    ],
    [
      "Neymar",
      10,
      "ATA",
      34,
      "Brasil"
    ],
    [
      "Everton",
      7,
      "PE",
      30,
      "Brasil"
    ],
    [
      "Rony",
      2,
      "PD",
      31,
      "Brasil"
    ],
    [
      "Gustavo Caballero",
      17,
      "ATA",
      25,
      "Paraguai"
    ],
    [
      "Moisés",
      21,
      "PD",
      30,
      "Brasil"
    ],
    [
      "Benjamín Rollheiser",
      32,
      "PE",
      26,
      "Argentina"
    ]
  ],
  "ceara": [
    [
      "Richard",
      1,
      "GOL",
      35,
      "Brasil"
    ],
    [
      "Matheus Nogueira",
      22,
      "GOL",
      29,
      "Brasil"
    ],
    [
      "Jorge Meurer",
      23,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Rafael Ramos",
      2,
      "ZAG",
      31,
      "Portugal"
    ],
    [
      "Savio",
      6,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Sanchez",
      12,
      "LE",
      31,
      "Brasil"
    ],
    [
      "Júlio César",
      18,
      "LD",
      23,
      "Brasil"
    ],
    [
      "Stanley Boateng",
      19,
      "ZAG",
      21,
      "Gana"
    ],
    [
      "Luiz Otavio",
      13,
      "LD",
      38,
      "Brasil"
    ],
    [
      "Éder",
      33,
      "LE",
      31,
      "Brasil"
    ],
    [
      "Bryan",
      31,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Lucas Mugni",
      11,
      "VOL",
      34,
      "Argentina"
    ],
    [
      "Matheus Andrade",
      8,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Giovanni Confreste",
      21,
      "MEI",
      30,
      "Brasil"
    ],
    [
      "Vinicius",
      29,
      "MC",
      35,
      "Brasil"
    ],
    [
      "Richardson",
      26,
      "VOL",
      35,
      "Brasil"
    ],
    [
      "Gustavo Prado",
      30,
      "MEI",
      21,
      "Brasil"
    ],
    [
      "Melk",
      40,
      "MC",
      20,
      "Brasil"
    ],
    [
      "Renzo López",
      7,
      "ATA",
      32,
      "Uruguai"
    ],
    [
      "Juan Alano",
      10,
      "PE",
      30,
      "Brasil"
    ],
    [
      "Wendel",
      9,
      "PD",
      26,
      "Brasil"
    ],
    [
      "Nicolás Ferreira",
      20,
      "ATA",
      24,
      "Uruguai"
    ],
    [
      "Giulio",
      35,
      "PD",
      21,
      "Brasil"
    ],
    [
      "Lucca",
      3,
      "PE",
      23,
      "Brasil"
    ]
  ],
  "goias": [
    [
      "Tadeu",
      23,
      "GOL",
      34,
      "Brasil"
    ],
    [
      "Ezequiel",
      12,
      "GOL",
      23,
      "Brasil"
    ],
    [
      "Rodrigo",
      2,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Ramon Menezes",
      4,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Luiz Felipe",
      3,
      "LE",
      33,
      "Brasil"
    ],
    [
      "Nicolas",
      6,
      "LD",
      29,
      "Brasil"
    ],
    [
      "Lucas Ribeiro",
      14,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Machado",
      5,
      "VOL",
      30,
      "Brasil"
    ],
    [
      "Assis Assis",
      19,
      "MC",
      17,
      "Brasil"
    ],
    [
      "Jean Carlos Alves Ferreira",
      21,
      "MEI",
      21,
      "Brasil"
    ],
    [
      "Hygor",
      16,
      "MC",
      17,
      "Brasil"
    ],
    [
      "Lucas Lima",
      10,
      "VOL",
      36,
      "Brasil"
    ],
    [
      "Felipe Clemente",
      11,
      "ATA",
      27,
      "Brasil"
    ],
    [
      "Pedrinho",
      17,
      "PE",
      22,
      "Brasil"
    ],
    [
      "Esli Garcia",
      15,
      "PD",
      26,
      "Venezuela"
    ],
    [
      "Cadu",
      18,
      "ATA",
      22,
      "Brasil"
    ]
  ],
  "coritiba": [
    [
      "Pedro Luccas",
      1,
      "GOL",
      22,
      "Brasil"
    ],
    [
      "Pedro Rangel",
      22,
      "GOL",
      26,
      "Brasil"
    ],
    [
      "Tinga",
      2,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Felipe Jonatan",
      6,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Fabricio Bustos",
      14,
      "LE",
      30,
      "Argentina"
    ],
    [
      "Tiago",
      23,
      "LD",
      22,
      "Brasil"
    ],
    [
      "Gabriel Ibson Evangelista Da Silva",
      3,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Nicolás Fonseca",
      5,
      "VOL",
      28,
      "Uruguai"
    ],
    [
      "Thiago Azaf",
      9,
      "MC",
      19,
      "Brasil"
    ],
    [
      "Sebastián Gómez",
      19,
      "MEI",
      30,
      "Colômbia"
    ],
    [
      "Richard",
      25,
      "MC",
      32,
      "Brasil"
    ],
    [
      "Paulo Roberto",
      18,
      "VOL",
      21,
      "Brasil"
    ],
    [
      "Lucas Ronier",
      11,
      "ATA",
      22,
      "Brasil"
    ],
    [
      "Brian Ocampo",
      17,
      "PE",
      27,
      "Uruguai"
    ],
    [
      "Pedro Rocha",
      32,
      "PD",
      32,
      "Brasil"
    ],
    [
      "Fabinho",
      28,
      "ATA",
      27,
      "Brasil"
    ]
  ],
  "cuiaba": [
    [
      "João Carlos",
      1,
      "GOL",
      38,
      "Brasil"
    ],
    [
      "Busatto",
      12,
      "GOL",
      36,
      "Brasil"
    ],
    [
      "Vitor Mendes",
      4,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Joao Basso",
      13,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Eric",
      14,
      "LE",
      26,
      "Brasil"
    ],
    [
      "João Victor",
      26,
      "LD",
      20,
      "Brasil"
    ],
    [
      "Lorenzo",
      36,
      "ZAG",
      19,
      "Brasil"
    ],
    [
      "Igor Maduro De Oliveira",
      2,
      "VOL",
      25,
      "Brasil"
    ],
    [
      "Pepê",
      8,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Calebe",
      5,
      "MEI",
      23,
      "Brasil"
    ],
    [
      "Marcos Júnior",
      23,
      "MC",
      33,
      "Brasil"
    ],
    [
      "David Miguel De Souza Arcanjo",
      20,
      "VOL",
      19,
      "Brasil"
    ],
    [
      "Eliel",
      11,
      "ATA",
      23,
      "Brasil"
    ],
    [
      "Vinicius Peixoto Trindade Da Silva",
      29,
      "PE",
      23,
      "Brasil"
    ],
    [
      "Mansano",
      39,
      "PD",
      19,
      "Brasil"
    ],
    [
      "Pedro",
      96,
      "ATA",
      30,
      "Brasil"
    ]
  ],
  "america_mg": [
    [
      "Cássio",
      27,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Italo Brito",
      52,
      "GOL",
      20,
      "Brasil"
    ],
    [
      "Heitor",
      13,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "Fábio",
      31,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Luidy",
      30,
      "LE",
      18,
      "Brasil"
    ],
    [
      "Gabriel De Oliveira Da Silva",
      61,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Gabriel Domingos",
      6,
      "VOL",
      25,
      "Brasil"
    ],
    [
      "Julio César Leme Do Nascimento",
      37,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Marcos Venicius Santos Miranda",
      1,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Otávio Gonçalves",
      55,
      "MC",
      20,
      "Brasil"
    ],
    [
      "Gabryelo Bica Zaffari D'Agustini",
      2,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Kaique Zizero",
      70,
      "ATA",
      19,
      "Brasil"
    ],
    [
      "Pedro Geovane Paranhos Santos",
      80,
      "PE",
      20,
      "Brasil"
    ],
    [
      "Marcelo Maçola",
      3,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Caio Derek Duarte Dos Santos",
      4,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "juventude": [
    [
      "Pedro",
      12,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Ruan",
      21,
      "GOL",
      36,
      "Brasil"
    ],
    [
      "Messias",
      4,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Raí Ramos",
      2,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Diogo Barbosa",
      16,
      "LE",
      34,
      "Brasil"
    ],
    [
      "Mateus Gabriel Schaffer",
      14,
      "LD",
      19,
      "Brasil"
    ],
    [
      "Titi",
      3,
      "ZAG",
      38,
      "Brasil"
    ],
    [
      "Lucas Mineiro",
      8,
      "VOL",
      30,
      "Brasil"
    ],
    [
      "Gabriel",
      29,
      "MC",
      33,
      "Brasil"
    ],
    [
      "Luis Mandaca",
      44,
      "MEI",
      25,
      "Brasil"
    ],
    [
      "Raí",
      75,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Kaynan Fragoso Azevedo",
      53,
      "VOL",
      20,
      "Brasil"
    ],
    [
      "Fábio Lima",
      11,
      "ATA",
      30,
      "Brasil"
    ],
    [
      "Manuel Castro",
      17,
      "PE",
      31,
      "Uruguai"
    ],
    [
      "Safira",
      25,
      "PD",
      31,
      "Brasil"
    ],
    [
      "Alan Kardec",
      9,
      "ATA",
      37,
      "Brasil"
    ]
  ],
  "atletico_go": [
    [
      "Paulo Henrique",
      1,
      "GOL",
      32,
      "Brasil"
    ],
    [
      "Léo Medeiros",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Kauã Henrique Dos Santos",
      13,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Guilherme Almeida",
      3,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Ewerton",
      4,
      "LE",
      26,
      "Brasil"
    ],
    [
      "Warley",
      5,
      "LD",
      27,
      "Brasil"
    ],
    [
      "Adriano Martins",
      6,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Peixoto",
      8,
      "VOL",
      29,
      "Brasil"
    ],
    [
      "José Domingo Moraes Neto",
      20,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Henrique",
      19,
      "MEI",
      27,
      "Brasil"
    ],
    [
      "Guilherme",
      7,
      "MC",
      35,
      "Brasil"
    ],
    [
      "Leandro Vilela",
      9,
      "VOL",
      31,
      "Brasil"
    ],
    [
      "João Pedro",
      18,
      "ATA",
      30,
      "Guinea-Bissau"
    ],
    [
      "Gustavo Maia",
      22,
      "PE",
      25,
      "Brasil"
    ],
    [
      "Brenno Das Chagas Gomes",
      10,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Isac Niltton Romão Da Silva",
      11,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "chapecoense": [
    [
      "Gabriel Werner",
      14,
      "GOL",
      23,
      "Brasil"
    ],
    [
      "Rafael Santos",
      1,
      "GOL",
      37,
      "Brasil"
    ],
    [
      "Heitor",
      5,
      "ZAG",
      26,
      "Brasil"
    ],
    [
      "João Paulo",
      4,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Mancha",
      6,
      "LE",
      25,
      "Brasil"
    ],
    [
      "Eduardo Doma",
      3,
      "LD",
      28,
      "Brasil"
    ],
    [
      "Rafael Thyere",
      15,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Bruno Matias",
      16,
      "VOL",
      27,
      "Brasil"
    ],
    [
      "Max",
      22,
      "MC",
      25,
      "Brasil"
    ],
    [
      "Vinicius",
      17,
      "MEI",
      27,
      "Brasil"
    ],
    [
      "David David",
      19,
      "MC",
      21,
      "Brasil"
    ],
    [
      "Giovanni Augusto",
      10,
      "VOL",
      37,
      "Brasil"
    ],
    [
      "Marcinho",
      7,
      "ATA",
      31,
      "Brasil"
    ],
    [
      "Robert Santos",
      8,
      "PE",
      23,
      "Brasil"
    ],
    [
      "Túlio Eduardo Silva De Oliveira",
      9,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Bruno",
      20,
      "ATA",
      31,
      "Brasil"
    ]
  ],
  "novorizontino": [
    [
      "João Vitor Indalecio Scapin",
      12,
      "GOL",
      22,
      "Brasil"
    ],
    [
      "César",
      31,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Mádson",
      2,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Patrick",
      4,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Eduardo Brock",
      14,
      "LE",
      35,
      "Brasil"
    ],
    [
      "Carlos Lora",
      24,
      "LD",
      26,
      "Peru"
    ],
    [
      "Sander",
      5,
      "ZAG",
      36,
      "Brasil"
    ],
    [
      "Luis",
      6,
      "VOL",
      29,
      "Brasil"
    ],
    [
      "Diego Galo",
      19,
      "MC",
      21,
      "Brasil"
    ],
    [
      "Matheus Bianqui",
      1,
      "MEI",
      28,
      "Brasil"
    ],
    [
      "Juninho",
      50,
      "MC",
      25,
      "Brasil"
    ],
    [
      "Carlão",
      9,
      "ATA",
      34,
      "Brasil"
    ],
    [
      "Robson",
      11,
      "PE",
      35,
      "Brasil"
    ],
    [
      "Vinicius Paiva",
      16,
      "PD",
      25,
      "Brasil"
    ],
    [
      "Tavinho",
      15,
      "ATA",
      22,
      "Brasil"
    ],
    [
      "Francisco Reidiney Duarte Gomes",
      41,
      "PD",
      24,
      "Brasil"
    ]
  ],
  "vila_nova": [
    [
      "Helton Leite",
      1,
      "GOL",
      36,
      "Brasil"
    ],
    [
      "Gabriel Átila",
      30,
      "GOL",
      23,
      "Brasil"
    ],
    [
      "Douglas Mendes",
      4,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "Higor Luiz De Souza",
      6,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "Igor Cariús",
      16,
      "LE",
      33,
      "Brasil"
    ],
    [
      "Willian Prado Camargo",
      13,
      "LD",
      31,
      "Brasil"
    ],
    [
      "Samuel Lucas De Oliveira Souza",
      14,
      "ZAG",
      19,
      "Brasil"
    ],
    [
      "Willian Maranhão",
      8,
      "VOL",
      31,
      "Brasil"
    ],
    [
      "João Pedro Vieira",
      5,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Higor Matheus Meritão",
      21,
      "MEI",
      32,
      "Brasil"
    ],
    [
      "Rodrigo",
      2,
      "MC",
      18,
      "Brasil"
    ],
    [
      "Dudu",
      15,
      "VOL",
      25,
      "Brasil"
    ],
    [
      "André Luis",
      7,
      "ATA",
      29,
      "Brasil"
    ],
    [
      "Rafael Silva",
      9,
      "PE",
      34,
      "Brasil"
    ],
    [
      "Lincoln",
      3,
      "PD",
      26,
      "Brasil"
    ],
    [
      "Gustavo Puskas Pinheiro Lemos",
      10,
      "ATA",
      18,
      "Brasil"
    ]
  ],
  "criciuma": [
    [
      "Alisson",
      1,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Kauã Moroso",
      12,
      "GOL",
      22,
      "Brasil"
    ],
    [
      "Marcinho",
      6,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Willean Lepu",
      2,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Marcelo Hermes",
      22,
      "LE",
      31,
      "Brasil"
    ],
    [
      "Léo Mana",
      15,
      "LD",
      22,
      "Brasil"
    ],
    [
      "Luciano Castan",
      4,
      "ZAG",
      37,
      "Brasil"
    ],
    [
      "Fellipe Mateus",
      7,
      "VOL",
      35,
      "Brasil"
    ],
    [
      "Eduardo",
      5,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Ronald",
      14,
      "MEI",
      29,
      "Brasil"
    ],
    [
      "Fabricio",
      18,
      "MC",
      20,
      "Brasil"
    ],
    [
      "Gui Lobo",
      25,
      "VOL",
      27,
      "Brasil"
    ],
    [
      "Romarinho",
      11,
      "ATA",
      32,
      "Brasil"
    ],
    [
      "Jhonata Robert",
      10,
      "PE",
      27,
      "Brasil"
    ],
    [
      "João Carlos",
      21,
      "PD",
      25,
      "Brasil"
    ],
    [
      "Nicolás",
      9,
      "ATA",
      37,
      "Brasil"
    ]
  ],
  "avai": [
    [
      "Otávio",
      21,
      "GOL",
      33,
      "Brasil"
    ],
    [
      "Leonardo",
      33,
      "GOL",
      20,
      "Brasil"
    ],
    [
      "Wallison",
      2,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Gabriel Simples",
      4,
      "ZAG",
      21,
      "Brasil"
    ],
    [
      "Kauã Fernandes",
      22,
      "LE",
      20,
      "Brasil"
    ],
    [
      "Allyson",
      3,
      "LD",
      36,
      "Brasil"
    ],
    [
      "Pedro Henrique Franklim Martins",
      35,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "Luiz Henrique",
      8,
      "VOL",
      27,
      "Brasil"
    ],
    [
      "Jean Lucas Figueiredo",
      10,
      "MC",
      31,
      "Brasil"
    ],
    [
      "Del Piage",
      5,
      "MEI",
      26,
      "Brasil"
    ],
    [
      "Vinicius",
      19,
      "MC",
      19,
      "Brasil"
    ],
    [
      "Pedro Cuiabá",
      27,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Léo Chú",
      7,
      "ATA",
      26,
      "Brasil"
    ],
    [
      "Isaías",
      20,
      "PE",
      22,
      "Brasil"
    ],
    [
      "Caio Suassuna",
      1,
      "PD",
      19,
      "Brasil"
    ],
    [
      "Juan Rocha",
      17,
      "ATA",
      22,
      "Brasil"
    ]
  ],
  "operario_pr": [
    [
      "Elias",
      1,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Talles",
      12,
      "GOL",
      29,
      "Brasil"
    ],
    [
      "Juninho",
      6,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Mikael",
      2,
      "ZAG",
      26,
      "Brasil"
    ],
    [
      "José Cuenú",
      22,
      "LE",
      31,
      "Colômbia"
    ],
    [
      "Nicolas Schulz",
      17,
      "LD",
      26,
      "Brasil"
    ],
    [
      "João Gabriel Rodrigues Botao",
      23,
      "ZAG",
      20,
      "Brasil"
    ],
    [
      "Juan Pablo Zuluaga",
      8,
      "VOL",
      33,
      "Colômbia"
    ],
    [
      "Gabriel Boschilia",
      10,
      "MC",
      30,
      "Brasil"
    ],
    [
      "Brenno",
      21,
      "MEI",
      21,
      "Brasil"
    ],
    [
      "Vinícius Diniz",
      20,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Caio Bruno De Vicq Chada Vilela",
      30,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Aylon",
      11,
      "ATA",
      34,
      "Brasil"
    ],
    [
      "Vinicius Mingotti",
      9,
      "PE",
      26,
      "Brasil"
    ],
    [
      "Ángel Quiñones",
      7,
      "PD",
      26,
      "Colômbia"
    ],
    [
      "Germano",
      16,
      "ATA",
      17,
      "Brasil"
    ]
  ],
  "remo": [
    [
      "Alexandre",
      1,
      "GOL",
      20,
      "Brasil"
    ],
    [
      "João Victor",
      30,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Marlon Lopes",
      6,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Léo Andrade",
      5,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Matheus Piauí",
      4,
      "LE",
      28,
      "Brasil"
    ],
    [
      "João",
      2,
      "LD",
      28,
      "Brasil"
    ],
    [
      "Marllon",
      13,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Patrick",
      8,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Yago Pikachu",
      22,
      "MC",
      34,
      "Brasil"
    ],
    [
      "Leonel Picco",
      14,
      "MEI",
      28,
      "Argentina"
    ],
    [
      "José Welison",
      28,
      "MC",
      31,
      "Brasil"
    ],
    [
      "Edson Fernando",
      35,
      "VOL",
      28,
      "Brasil"
    ],
    [
      "Gabriel Poveda",
      9,
      "ATA",
      28,
      "Brasil"
    ],
    [
      "Vitor Bueno",
      15,
      "PE",
      32,
      "Brasil"
    ],
    [
      "Gabriel Taliari",
      19,
      "PD",
      29,
      "Brasil"
    ],
    [
      "Antonio Galeano",
      21,
      "ATA",
      26,
      "Paraguai"
    ]
  ],
  "crb": [
    [
      "Vitor Caetano",
      1,
      "GOL",
      27,
      "Brasil"
    ],
    [
      "Fábio",
      23,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Bressan",
      22,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "João Pedro Salvador Kruger Pin",
      14,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Hereda",
      32,
      "LE",
      28,
      "Brasil"
    ],
    [
      "Lyncon",
      34,
      "LD",
      21,
      "Brasil"
    ],
    [
      "Ruy Marcos Levino De Oliveira",
      31,
      "ZAG",
      20,
      "Brasil"
    ],
    [
      "Danielzinho",
      10,
      "VOL",
      30,
      "Brasil"
    ],
    [
      "Crystopher",
      8,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Pedro Castro",
      21,
      "MEI",
      33,
      "Brasil"
    ],
    [
      "Geovane",
      18,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Cauã Carvalho",
      16,
      "VOL",
      19,
      "Brasil"
    ],
    [
      "Douglas Baggio",
      7,
      "ATA",
      31,
      "Brasil"
    ],
    [
      "Guilherme Pato",
      11,
      "PE",
      25,
      "Brasil"
    ],
    [
      "Joao Neto",
      9,
      "PD",
      23,
      "Brasil"
    ],
    [
      "Luiz Phellype",
      19,
      "ATA",
      33,
      "Brasil"
    ]
  ],
  "paysandu": [
    [
      "Jean Carlos Drosny",
      1,
      "GOL",
      32,
      "Brasil"
    ],
    [
      "Gabriel Mesquita",
      12,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Yefferson Quintana",
      3,
      "ZAG",
      30,
      "Uruguai"
    ],
    [
      "Edílson José Da Silva Júnior",
      2,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Iarley",
      4,
      "LE",
      21,
      "Brasil"
    ],
    [
      "Lucca Carvalho",
      6,
      "LD",
      23,
      "Brasil"
    ],
    [
      "Bruno Bispo",
      14,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Caio Mello",
      8,
      "VOL",
      27,
      "Brasil"
    ],
    [
      "Marcinho",
      10,
      "MC",
      31,
      "Brasil"
    ],
    [
      "Henrico",
      5,
      "MEI",
      21,
      "Brasil"
    ],
    [
      "Henrique Salomoni",
      17,
      "MC",
      21,
      "Brasil"
    ],
    [
      "Brian Macapá",
      23,
      "VOL",
      18,
      "Brasil"
    ],
    [
      "Italo",
      9,
      "ATA",
      30,
      "Brasil"
    ],
    [
      "Thayllon",
      19,
      "PE",
      25,
      "Brasil"
    ],
    [
      "Matheus Cardoso De Souza",
      20,
      "PD",
      20,
      "Brasil"
    ],
    [
      "Miguel Ângelo",
      21,
      "ATA",
      20,
      "Brasil"
    ]
  ],
  "amazonas": [
    [
      "João Lopes",
      1,
      "GOL",
      30,
      "Brasil"
    ],
    [
      "Renan",
      33,
      "GOL",
      37,
      "Brasil"
    ],
    [
      "Léo Coelho",
      3,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Rafael Vitor Santos de Freitas",
      4,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Rafael Tavares",
      10,
      "LE",
      27,
      "Portugal"
    ],
    [
      "Fabiano",
      6,
      "LD",
      36,
      "Brasil"
    ],
    [
      "Italo Henrique Juvino da Silva",
      2,
      "ZAG",
      35,
      "Brasil"
    ],
    [
      "Jhonny Lucas",
      5,
      "VOL",
      26,
      "Brasil"
    ],
    [
      "Fabinho",
      7,
      "MC",
      30,
      "Brasil"
    ],
    [
      "Alison Matheus",
      8,
      "MEI",
      22,
      "Brasil"
    ],
    [
      "Jhan Carlos Arroyo",
      9,
      "MC",
      21,
      "Colômbia"
    ],
    [
      "Ignacio Panzariello",
      11,
      "VOL",
      36,
      "Uruguai"
    ],
    [
      "Ronaldo",
      12,
      "ATA",
      35,
      "Brasil"
    ],
    [
      "Nicolás Schiappacase",
      13,
      "PE",
      27,
      "Uruguai"
    ],
    [
      "Vinícius Leite",
      14,
      "PD",
      33,
      "Brasil"
    ],
    [
      "Victor Jesus",
      15,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "botafogo_sp": [
    [
      "Victor Souza",
      1,
      "GOL",
      34,
      "Brasil"
    ],
    [
      "Jordan",
      12,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Jonathan Lemos",
      2,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Patrick Brey",
      6,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Ericson",
      3,
      "LE",
      27,
      "Brasil"
    ],
    [
      "Vilar",
      4,
      "LD",
      26,
      "Brasil"
    ],
    [
      "Wallace",
      13,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Leandro Maciel",
      5,
      "VOL",
      31,
      "Argentina"
    ],
    [
      "Rafael Gava",
      10,
      "MC",
      33,
      "Brasil"
    ],
    [
      "Everton Morelli",
      8,
      "MEI",
      29,
      "Brasil"
    ],
    [
      "Matheus Sales",
      16,
      "MC",
      31,
      "Brasil"
    ],
    [
      "Yuri",
      20,
      "VOL",
      20,
      "Brasil"
    ],
    [
      "Kelvin",
      7,
      "ATA",
      29,
      "Brasil"
    ],
    [
      "Hygor",
      9,
      "PE",
      34,
      "Brasil"
    ],
    [
      "Jefferson Nem",
      11,
      "PD",
      30,
      "Brasil"
    ],
    [
      "Arthur Caike",
      18,
      "ATA",
      34,
      "Brasil"
    ]
  ],
  "ponte_preta": [
    [
      "Guilherme Viana",
      30,
      "GOL",
      23,
      "Brasil"
    ],
    [
      "Vinicius",
      1,
      "GOL",
      23,
      "Brasil"
    ],
    [
      "Cunha",
      3,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Juan Rodrigues Leopoldino",
      6,
      "ZAG",
      20,
      "Brasil"
    ],
    [
      "Diego Monteiro Leão",
      4,
      "LE",
      21,
      "Brasil"
    ],
    [
      "Danilo Barcelos",
      14,
      "LD",
      35,
      "Brasil"
    ],
    [
      "Sergio Palacios",
      23,
      "ZAG",
      21,
      "Colômbia"
    ],
    [
      "André",
      8,
      "VOL",
      26,
      "Brasil"
    ],
    [
      "Diogo Ribeiro",
      2,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Nicolas Araujo Da Silva",
      7,
      "MEI",
      21,
      "Brasil"
    ],
    [
      "Gabriel Cicala De Andrade Santos",
      5,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Karl",
      16,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "João Victor Damião Dos Santos",
      9,
      "ATA",
      18,
      "Brasil"
    ],
    [
      "Jonathan Cafú",
      19,
      "PE",
      35,
      "Brasil"
    ],
    [
      "David Conceição",
      18,
      "PD",
      26,
      "Brasil"
    ],
    [
      "Cauã Felipi Silva Coelho",
      10,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "athletic_mg": [
    [
      "Glauco",
      1,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Jhonatan",
      2,
      "GOL",
      35,
      "Brasil"
    ],
    [
      "Sidimar",
      3,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Zeca",
      4,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Edson Alves",
      5,
      "LE",
      27,
      "Brasil"
    ],
    [
      "Douglas",
      6,
      "LD",
      27,
      "Brasil"
    ],
    [
      "Rodrigo",
      84,
      "ZAG",
      23,
      "Brasil"
    ],
    [
      "Enzo",
      7,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Fabrício Isidoro",
      8,
      "MC",
      34,
      "Brasil"
    ],
    [
      "Leandro Silva",
      9,
      "MEI",
      27,
      "Brasil"
    ],
    [
      "Ian Luccas",
      10,
      "MC",
      23,
      "Brasil"
    ],
    [
      "Luiz Filipe",
      11,
      "VOL",
      25,
      "Brasil"
    ],
    [
      "Samuel Da Conceição Schirmer",
      12,
      "ATA",
      20,
      "Brasil"
    ],
    [
      "Dixon Vera",
      13,
      "PE",
      23,
      "Equador"
    ],
    [
      "Kauan",
      14,
      "PD",
      21,
      "Brasil"
    ],
    [
      "Ronaldo Tavares",
      15,
      "ATA",
      29,
      "Portugal"
    ]
  ],
  "volta_redonda": [
    [
      "Avelino",
      1,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Heitor",
      2,
      "GOL",
      27,
      "Brasil"
    ],
    [
      "Lucas Adell",
      3,
      "ZAG",
      26,
      "Brasil"
    ],
    [
      "Wellington Silva",
      4,
      "ZAG",
      38,
      "Brasil"
    ],
    [
      "João Gabriel Dos Santos Roza Silva",
      28,
      "LE",
      20,
      "Brasil"
    ],
    [
      "Juninho",
      5,
      "LD",
      27,
      "Brasil"
    ],
    [
      "Vitor Hugo Santos Gonzalez Mendes",
      6,
      "ZAG",
      20,
      "Brasil"
    ],
    [
      "Wagninho",
      17,
      "VOL",
      26,
      "Brasil"
    ],
    [
      "Eduardo",
      23,
      "MC",
      25,
      "Brasil"
    ],
    [
      "Bruno Barra",
      7,
      "MEI",
      40,
      "Brasil"
    ],
    [
      "Wagerson Ramos Dos Santos Júnior",
      30,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Caetano Dias Dotto Breves",
      29,
      "VOL",
      21,
      "Brasil"
    ],
    [
      "Marquinhos",
      8,
      "ATA",
      28,
      "Brasil"
    ],
    [
      "Matheus Régis",
      9,
      "PE",
      27,
      "Brasil"
    ],
    [
      "Wendel",
      10,
      "PD",
      23,
      "Brasil"
    ],
    [
      "Brayan França De Paula",
      11,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "nautico": [
    [
      "Muriel",
      1,
      "GOL",
      39,
      "Brasil"
    ],
    [
      "Léo",
      32,
      "GOL",
      22,
      "Brasil"
    ],
    [
      "Arnaldo",
      2,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Ryan",
      6,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Betão",
      3,
      "LE",
      27,
      "Brasil"
    ],
    [
      "Igor",
      23,
      "LD",
      34,
      "Brasil"
    ],
    [
      "Matheus Ribeiro",
      14,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Auremir",
      5,
      "VOL",
      35,
      "Brasil"
    ],
    [
      "Wenderson",
      8,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Índio",
      15,
      "MEI",
      30,
      "Brasil"
    ],
    [
      "Benjamín Borasi",
      24,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Patricio Núnez",
      22,
      "VOL",
      19,
      "Peru"
    ],
    [
      "Vinícius",
      7,
      "ATA",
      33,
      "Brasil"
    ],
    [
      "Victor Andrade",
      11,
      "PE",
      31,
      "Brasil"
    ],
    [
      "Maranhão",
      19,
      "PD",
      22,
      "Brasil"
    ],
    [
      "Luiz Claudio",
      16,
      "ATA",
      21,
      "Brasil"
    ]
  ],
  "figueirense": [
    [
      "Vavá",
      23,
      "GOL",
      27,
      "Brasil"
    ],
    [
      "Igo Gabriel",
      52,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Leonardo Santos",
      2,
      "ZAG",
      23,
      "Brasil"
    ],
    [
      "Jhonnathan",
      25,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Anderson",
      4,
      "LE",
      37,
      "Brasil"
    ],
    [
      "Ezequiel",
      1,
      "LD",
      33,
      "Brasil"
    ],
    [
      "Vitor Ricardo",
      3,
      "ZAG",
      26,
      "Brasil"
    ],
    [
      "Breno",
      5,
      "VOL",
      26,
      "Brasil"
    ],
    [
      "Wendel",
      20,
      "MC",
      20,
      "Brasil"
    ],
    [
      "Dudu",
      6,
      "MEI",
      28,
      "Brasil"
    ],
    [
      "Luiz Felipe",
      7,
      "MC",
      26,
      "Brasil"
    ],
    [
      "Pajé",
      79,
      "VOL",
      21,
      "Brasil"
    ],
    [
      "Pablo",
      8,
      "ATA",
      34,
      "Brasil"
    ],
    [
      "Hyuri",
      91,
      "PE",
      35,
      "Brasil"
    ],
    [
      "Joao Marcos Marques Carneiro",
      9,
      "PD",
      29,
      "Brasil"
    ],
    [
      "Maiky",
      10,
      "ATA",
      21,
      "Brasil"
    ]
  ],
  "guarani": [
    [
      "Claus",
      1,
      "GOL",
      32,
      "Brasil"
    ],
    [
      "Caíque",
      2,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Matheus Povoa Povoa Gonçalves",
      15,
      "ZAG",
      19,
      "Brasil"
    ],
    [
      "Mauricio Antonio",
      3,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Dudu",
      4,
      "LE",
      29,
      "Brasil"
    ],
    [
      "Ynaiã",
      5,
      "LD",
      27,
      "Brasil"
    ],
    [
      "Yan",
      6,
      "ZAG",
      21,
      "Brasil"
    ],
    [
      "Nathan",
      7,
      "VOL",
      25,
      "Brasil"
    ],
    [
      "João Victor",
      8,
      "MC",
      22,
      "Brasil"
    ],
    [
      "Kaua Matheus Leme Cezar",
      9,
      "MEI",
      18,
      "Brasil"
    ],
    [
      "Luis Otávio Dos Santos Netto",
      10,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Enrico Brandão Fumagalli Marotto",
      11,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Everton Sidnei De Brito",
      12,
      "ATA",
      31,
      "Brasil"
    ],
    [
      "Rafael Freitas",
      13,
      "PE",
      21,
      "Brasil"
    ],
    [
      "Lucca",
      14,
      "PD",
      36,
      "Brasil"
    ],
    [
      "Witinho",
      16,
      "LD",
      19,
      "Brasil"
    ]
  ],
  "tombense": [
    [
      "Thiago",
      1,
      "GOL",
      30,
      "Brasil"
    ],
    [
      "Niccolas De Lima Zardo",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Wesley Augusto Henn Marth",
      3,
      "ZAG",
      26,
      "Brasil"
    ],
    [
      "Gustavo Xavier",
      4,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "Diego Ferreira",
      5,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Breno",
      6,
      "LD",
      26,
      "Brasil"
    ],
    [
      "João Vitor Da Silva Lima",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "David Brall",
      8,
      "VOL",
      23,
      "Brasil"
    ],
    [
      "Emanuel Pereira",
      9,
      "MC",
      23,
      "Brasil"
    ],
    [
      "Keliton",
      10,
      "MEI",
      26,
      "Brasil"
    ],
    [
      "Vitinho",
      11,
      "MC",
      25,
      "Brasil"
    ],
    [
      "Dyego",
      12,
      "VOL",
      23,
      "Brasil"
    ],
    [
      "Felipe Rocha",
      13,
      "ATA",
      24,
      "Brasil"
    ],
    [
      "Kennedy",
      14,
      "PE",
      22,
      "Brasil"
    ],
    [
      "Luiz Felipe",
      15,
      "PD",
      22,
      "Brasil"
    ],
    [
      "Júlio César",
      16,
      "ATA",
      25,
      "Brasil"
    ]
  ],
  "abc": [
    [
      "Rodolfo",
      1,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Vitor",
      2,
      "GOL",
      30,
      "Brasil"
    ],
    [
      "Joao Victor",
      3,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Wellington Carvalho",
      4,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Dudu Mandai",
      5,
      "LE",
      33,
      "Brasil"
    ],
    [
      "Lucas",
      6,
      "LD",
      28,
      "Brasil"
    ],
    [
      "Cayo Tenório",
      7,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Bruno Leite",
      8,
      "VOL",
      31,
      "Portugal"
    ],
    [
      "Régis Potiguar",
      9,
      "MC",
      34,
      "Brasil"
    ],
    [
      "Wellington Rodrigues",
      10,
      "MEI",
      35,
      "Brasil"
    ],
    [
      "João Pedro",
      11,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Geilson",
      12,
      "VOL",
      25,
      "Brasil"
    ],
    [
      "Wallyson",
      13,
      "ATA",
      38,
      "Brasil"
    ],
    [
      "Luiz Fernando",
      14,
      "PE",
      27,
      "Brasil"
    ],
    [
      "Rikelmi",
      15,
      "PD",
      25,
      "Brasil"
    ],
    [
      "Brunão",
      16,
      "ATA",
      28,
      "Brasil"
    ]
  ],
  "csa": [
    [
      "Ravel Pelegrini",
      1,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Michael",
      2,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Leonardo",
      3,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Buiu",
      4,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Kaike",
      5,
      "LE",
      31,
      "Brasil"
    ],
    [
      "Marlon",
      6,
      "LD",
      29,
      "Brasil"
    ],
    [
      "Joaquín Ferreira",
      7,
      "ZAG",
      23,
      "Uruguai"
    ],
    [
      "Ronaldo Mendes",
      8,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Fabricio Silva Costa",
      9,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Juliano Fabro",
      10,
      "MEI",
      27,
      "Brasil"
    ],
    [
      "Fabinho",
      11,
      "MC",
      30,
      "Brasil"
    ],
    [
      "Luiz Guilherme",
      12,
      "VOL",
      20,
      "Brasil"
    ],
    [
      "Sergio Bareiro",
      13,
      "ATA",
      28,
      "Paraguai"
    ],
    [
      "Arthur Da Silva Martins",
      14,
      "PE",
      26,
      "Brasil"
    ],
    [
      "Samuel",
      15,
      "PD",
      21,
      "Brasil"
    ],
    [
      "Victor Eduardo Rocha Da Silva",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "confianca": [
    [
      "Cadu",
      1,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Marcos Cardoso Falkoski",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Evailton de França Rocha",
      3,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Lucas Rocha",
      4,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Dimitry",
      5,
      "LE",
      26,
      "Brasil"
    ],
    [
      "Thomas",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Santiago",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Higor",
      8,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "Kadu",
      9,
      "MC",
      30,
      "Brasil"
    ],
    [
      "Madison",
      10,
      "MEI",
      28,
      "Brasil"
    ],
    [
      "Riquelme",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Pedro Colina",
      12,
      "VOL",
      28,
      "Brasil"
    ],
    [
      "Matheus Vinicius Guimaraes",
      13,
      "ATA",
      24,
      "Brasil"
    ],
    [
      "Giovanni",
      14,
      "PE",
      30,
      "Brasil"
    ],
    [
      "Pedro Gomes Bortoluzo",
      15,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Walter Júnior De Oliveira Lima",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "maringa": [
    [
      "Guilherme da Roza Neto",
      25,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Mateus",
      1,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Thiago Rosa",
      6,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Felipe Cardoso",
      14,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "Keven",
      13,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Jesiel",
      2,
      "LD",
      32,
      "Brasil"
    ],
    [
      "Ronald",
      3,
      "ZAG",
      26,
      "Brasil"
    ],
    [
      "Kelvi",
      5,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Adeilson Maranhão",
      8,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Paulinho",
      23,
      "MEI",
      28,
      "Brasil"
    ],
    [
      "Bruno Cheron",
      20,
      "MC",
      22,
      "Brasil"
    ],
    [
      "Rai",
      29,
      "VOL",
      22,
      "Brasil"
    ],
    [
      "Giovane Gomes",
      9,
      "ATA",
      31,
      "Brasil"
    ],
    [
      "Guilherme Henrique",
      10,
      "PE",
      26,
      "Brasil"
    ],
    [
      "Edison Custódio Dos Santos",
      7,
      "PD",
      26,
      "Brasil"
    ],
    [
      "Ronald Camarão",
      21,
      "ATA",
      26,
      "Brasil"
    ]
  ],
  "ypiranga": [
    [
      "Edu Araújo",
      12,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Dudu",
      20,
      "ZAG",
      23,
      "Brasil"
    ],
    [
      "Wesllen Da Silva Venancio",
      1,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Eduardo De Quadros Simas Ribas",
      2,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Pedro Henrique Berno",
      3,
      "LD",
      24,
      "Brasil"
    ],
    [
      "John John",
      27,
      "VOL",
      32,
      "Brasil"
    ],
    [
      "Kauan Bruno",
      4,
      "MC",
      21,
      "Brasil"
    ],
    [
      "Lucas Bernardo Pitol De Moraes",
      5,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Henrique",
      17,
      "ATA",
      33,
      "Brasil"
    ],
    [
      "Lucas Fogaça",
      21,
      "PE",
      21,
      "Brasil"
    ],
    [
      "Marcelinho",
      80,
      "PD",
      30,
      "Brasil"
    ],
    [
      "Allison",
      6,
      "ATA",
      24,
      "Brasil"
    ],
    [
      "Nathan",
      7,
      "PD",
      21,
      "Brasil"
    ]
  ],
  "londrina": [
    [
      "Luan",
      1,
      "GOL",
      29,
      "Brasil"
    ],
    [
      "Zanella",
      12,
      "GOL",
      22,
      "Brasil"
    ],
    [
      "Rafael Monteiro",
      6,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "Artur",
      22,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "André Dhominique",
      13,
      "LE",
      23,
      "Brasil"
    ],
    [
      "Matheus Henrique Dos Santos",
      21,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Wallace Reis",
      4,
      "ZAG",
      39,
      "Brasil"
    ],
    [
      "João Vitor",
      32,
      "VOL",
      22,
      "Brasil"
    ],
    [
      "Geovane Santana Meurer",
      38,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Chumbinho",
      53,
      "MEI",
      23,
      "Brasil"
    ],
    [
      "Cainã",
      57,
      "MC",
      19,
      "Brasil"
    ],
    [
      "Pablo Dyego",
      19,
      "ATA",
      32,
      "Brasil"
    ],
    [
      "João Coni",
      17,
      "PE",
      20,
      "Brasil"
    ],
    [
      "Asafe",
      2,
      "PD",
      20,
      "Brasil"
    ],
    [
      "Fabricio",
      3,
      "ATA",
      22,
      "Brasil"
    ],
    [
      "Gilberto",
      10,
      "PD",
      37,
      "Brasil"
    ]
  ],
  "sao_bernardo": [
    [
      "Leo Lang",
      22,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Alex Alves",
      1,
      "GOL",
      40,
      "Brasil"
    ],
    [
      "Rodrigo Ferreira",
      2,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Pará",
      6,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Matheus Salustiano",
      5,
      "LE",
      33,
      "Brasil"
    ],
    [
      "Hugo",
      21,
      "LD",
      32,
      "Brasil"
    ],
    [
      "João Pedro",
      16,
      "ZAG",
      21,
      "Brasil"
    ],
    [
      "Foguinho",
      8,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Lino",
      17,
      "MC",
      30,
      "Brasil"
    ],
    [
      "Lucas Lima",
      14,
      "MEI",
      26,
      "Brasil"
    ],
    [
      "Rodrigo Andrade",
      32,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Breno Ruan Melo Almeida",
      30,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Fabrício Daniel",
      10,
      "ATA",
      29,
      "Brasil"
    ],
    [
      "Lucas Rian Santos Oliveira",
      7,
      "PE",
      26,
      "Brasil"
    ],
    [
      "Felipe Garcia",
      9,
      "PD",
      36,
      "Brasil"
    ],
    [
      "Echaporã",
      27,
      "ATA",
      26,
      "Brasil"
    ]
  ],
  "retro": [
    [
      "Darley Torres",
      1,
      "GOL",
      37,
      "Brasil"
    ],
    [
      "Paulo Ricardo",
      2,
      "GOL",
      30,
      "Brasil"
    ],
    [
      "Ricardo Luz",
      3,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Israel Neves de Souza",
      4,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Rayan",
      5,
      "LE",
      30,
      "Brasil"
    ],
    [
      "Guilherme Marques",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Davi Gabriel",
      7,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Diego",
      17,
      "VOL",
      20,
      "Brasil"
    ],
    [
      "Luiz Henrique",
      8,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Aruá",
      9,
      "MEI",
      30,
      "Brasil"
    ],
    [
      "Kady",
      10,
      "MC",
      31,
      "Brasil"
    ],
    [
      "Radsley",
      11,
      "VOL",
      31,
      "Brasil"
    ],
    [
      "Fernandinho",
      12,
      "ATA",
      41,
      "Brasil"
    ],
    [
      "Bruno Marques",
      13,
      "PE",
      27,
      "Brasil"
    ],
    [
      "Thiaguinho",
      14,
      "PD",
      28,
      "Brasil"
    ],
    [
      "Tales",
      15,
      "ATA",
      28,
      "Brasil"
    ]
  ],
  "portuguesa": [
    [
      "Eduardo",
      22,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Ricardo Friedrich",
      1,
      "GOL",
      33,
      "Brasil"
    ],
    [
      "Salomão",
      6,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Eduardo Henrique Biazus",
      4,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Lucas Hipólito",
      16,
      "LE",
      31,
      "Brasil"
    ],
    [
      "Wellington",
      15,
      "LD",
      21,
      "Brasil"
    ],
    [
      "Gustavo Sciencia",
      42,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "Tontini",
      14,
      "VOL",
      31,
      "Brasil"
    ],
    [
      "Franco",
      2,
      "MC",
      33,
      "Brasil"
    ],
    [
      "Wesley Dias",
      3,
      "MEI",
      31,
      "Brasil"
    ],
    [
      "Eduardo Luiz Person",
      5,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Guilherme Maciel Dantas",
      7,
      "VOL",
      28,
      "Brasil"
    ],
    [
      "Cauari",
      11,
      "ATA",
      24,
      "Brasil"
    ],
    [
      "Echaporã",
      8,
      "PE",
      26,
      "Brasil"
    ],
    [
      "Caique Calito",
      9,
      "PD",
      26,
      "Brasil"
    ],
    [
      "Matheus Cadorini",
      10,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "botafogo_pb": [
    [
      "Edílson",
      39,
      "GOL",
      23,
      "Brasil"
    ],
    [
      "Leandro",
      1,
      "GOL",
      22,
      "Brasil"
    ],
    [
      "Leonardo Pereira",
      2,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Itaro Patric",
      3,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Italo Kauan Da Silva Medeiros",
      4,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Thallyson",
      20,
      "VOL",
      30,
      "Brasil"
    ],
    [
      "Daniel Dos Santos Da Cruz",
      5,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Matheus Santos Soares",
      6,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Edemilson De Jesus Invenção Júnior",
      7,
      "MC",
      24,
      "Brasil"
    ],
    [
      "André Coutinho Da Silva",
      8,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Eduardo Hatamoto",
      9,
      "ATA",
      23,
      "Brasil"
    ],
    [
      "Lucas Matheus Alves Da Silva",
      10,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Mateus Sales Martins",
      11,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Igor Maduro De Oliveira",
      12,
      "MC",
      25,
      "Brasil"
    ],
    [
      "Caio Vinicius",
      13,
      "VOL",
      22,
      "Brasil"
    ],
    [
      "Lucas Couto Da Mata Inácio",
      14,
      "VOL",
      24,
      "Brasil"
    ]
  ],
  "ferroviaria": [
    [
      "Rafael Mallmann Lugão",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Pedro Henrique Malacarne Zanette",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Talles Frontino Dos Santos",
      3,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Karlos Henrique Dos Reis Calavort",
      4,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Wesley Dias Santos",
      5,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Lucas Coutinho Tavares",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Gilberto Jesus Dos Santos",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Mariano Matheus Silva Batista",
      8,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Davi Pinheiro De Almeida",
      9,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Kaiki Laranjeiras Dos Santos",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Vinícius Marçal Cunha",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Tiago Cardoso Moura",
      12,
      "ATA",
      24,
      "Brasil"
    ],
    [
      "Júlio Cesar Gomes Romaneli",
      13,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Welker Marçal De Almeida",
      14,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Rodrigo Costa Da Silva",
      15,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "nova_iguacu": [
    [
      "Mota",
      31,
      "GOL",
      41,
      "Brasil"
    ],
    [
      "Matheus Miranda",
      1,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Gilberto",
      2,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Davi",
      3,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Wender",
      4,
      "LE",
      28,
      "Brasil"
    ],
    [
      "Zé Gabriel",
      5,
      "LD",
      23,
      "Brasil"
    ],
    [
      "Daniel Zavoli De Andrade",
      6,
      "ZAG",
      20,
      "Brasil"
    ],
    [
      "João Paulo",
      7,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "Pedro Lucas",
      8,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Pedro Thomaz Menta De Souza",
      9,
      "MEI",
      26,
      "Brasil"
    ],
    [
      "Isaque",
      10,
      "MC",
      22,
      "Brasil"
    ],
    [
      "Alexandre Balbino",
      11,
      "VOL",
      21,
      "Brasil"
    ],
    [
      "Bill",
      12,
      "ATA",
      27,
      "Brasil"
    ],
    [
      "Tchê Tchê",
      13,
      "PE",
      29,
      "Brasil"
    ],
    [
      "Leonardo Muchacho",
      14,
      "PD",
      26,
      "Brasil"
    ],
    [
      "Weverton",
      15,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "joinville": [
    [
      "João Lazzari",
      1,
      "GOL",
      26,
      "Brasil"
    ],
    [
      "Rodrigo da Silva",
      2,
      "GOL",
      23,
      "Brasil"
    ],
    [
      "Guti",
      3,
      "ZAG",
      35,
      "Brasil"
    ],
    [
      "Christofoly Acioly da Silva",
      4,
      "ZAG",
      35,
      "Brasil"
    ],
    [
      "Jean Mineiro",
      5,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Vitão",
      6,
      "LD",
      23,
      "Brasil"
    ],
    [
      "Guilherme Ortega De Brito",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Ítalo Melo",
      8,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "Rickson",
      9,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Pedro Machado",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Alyson",
      11,
      "MC",
      22,
      "Brasil"
    ],
    [
      "Erick Crispim",
      12,
      "VOL",
      20,
      "Brasil"
    ],
    [
      "Mike",
      13,
      "ATA",
      33,
      "Brasil"
    ],
    [
      "Iago",
      14,
      "PE",
      33,
      "Brasil"
    ],
    [
      "Élie Joel",
      15,
      "PD",
      20,
      "Brasil"
    ],
    [
      "Yuri",
      16,
      "ATA",
      22,
      "Brasil"
    ]
  ],
  "jacuipense": [
    [
      "Marcelo",
      1,
      "GOL",
      30,
      "Brasil"
    ],
    [
      "Ítalo Pezão",
      23,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Ruan Nascimento Dos Santos",
      6,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Vincente",
      18,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Hugo Moura",
      22,
      "LE",
      26,
      "Brasil"
    ],
    [
      "Weverton",
      2,
      "LD",
      27,
      "Brasil"
    ],
    [
      "Daniel",
      3,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Gabriel",
      4,
      "VOL",
      29,
      "Brasil"
    ],
    [
      "Guilherme Rend",
      5,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Luan",
      7,
      "MEI",
      30,
      "Brasil"
    ],
    [
      "Amaral",
      8,
      "MC",
      25,
      "Brasil"
    ],
    [
      "Lúcio Fernandes",
      9,
      "VOL",
      30,
      "Brasil"
    ],
    [
      "Thiaguinho",
      21,
      "ATA",
      33,
      "Brasil"
    ],
    [
      "Welder",
      10,
      "PE",
      32,
      "Brasil"
    ],
    [
      "Gianlucas Marques Santos",
      11,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Natan",
      12,
      "ATA",
      26,
      "Brasil"
    ]
  ],
  "america_rn": [
    [
      "William",
      1,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Anthony",
      2,
      "GOL",
      19,
      "Brasil"
    ],
    [
      "Evandro",
      3,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Lucas Mendes",
      4,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Guilherme",
      5,
      "LE",
      32,
      "Brasil"
    ],
    [
      "Renzo",
      6,
      "LD",
      25,
      "Brasil"
    ],
    [
      "Caio César",
      7,
      "ZAG",
      26,
      "Brasil"
    ],
    [
      "Dudú",
      8,
      "VOL",
      35,
      "Brasil"
    ],
    [
      "Carlos Afonso Coppetti",
      9,
      "MC",
      32,
      "Brasil"
    ],
    [
      "Augusto Galvan",
      10,
      "MEI",
      27,
      "Brasil"
    ],
    [
      "Wagner Balotelli",
      11,
      "MC",
      34,
      "Brasil"
    ],
    [
      "Henrique",
      12,
      "VOL",
      21,
      "Brasil"
    ],
    [
      "Leonardo",
      13,
      "ATA",
      30,
      "Brasil"
    ],
    [
      "Denilson",
      14,
      "PE",
      26,
      "Brasil"
    ],
    [
      "Thiago",
      15,
      "PD",
      31,
      "Brasil"
    ],
    [
      "Klayver Chrispim",
      16,
      "ATA",
      23,
      "Brasil"
    ]
  ],
  "manauara": [
    [
      "Matheus",
      1,
      "GOL",
      26,
      "Brasil"
    ],
    [
      "Guilherme Boer",
      2,
      "GOL",
      27,
      "Brasil"
    ],
    [
      "Caio",
      3,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Maicon",
      4,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Arthur",
      5,
      "LE",
      21,
      "Brasil"
    ],
    [
      "Fabrício",
      6,
      "LD",
      29,
      "Brasil"
    ],
    [
      "Ivan",
      7,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Luis Fernando",
      8,
      "VOL",
      28,
      "Brasil"
    ],
    [
      "Pablo Pardal",
      9,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Juninho",
      10,
      "MEI",
      27,
      "Brasil"
    ],
    [
      "Marinho",
      11,
      "MC",
      31,
      "Brasil"
    ],
    [
      "Daniel Neto",
      12,
      "VOL",
      18,
      "Brasil"
    ],
    [
      "Adriano Klein",
      13,
      "ATA",
      26,
      "Brasil"
    ],
    [
      "Dudu",
      14,
      "PE",
      21,
      "Brasil"
    ],
    [
      "Paulo Galvão",
      15,
      "PD",
      21,
      "Brasil"
    ]
  ],
  "independencia_ac": [
    [
      "Rafael Bretas",
      1,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "João Victor Paiva Costa",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Rafael França",
      3,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Diego Brito Pinto",
      4,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Victor Hugo Paiva Souza",
      5,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Leonardo Da Silva Do Nascimento",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Jefferson Da Silva Rodrigues",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Thiago Moreira De Araujo",
      8,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Joel",
      9,
      "MC",
      34,
      "Brasil"
    ],
    [
      "Larusso",
      10,
      "MEI",
      27,
      "Brasil"
    ],
    [
      "Gabriel Ramos",
      11,
      "MC",
      30,
      "Brasil"
    ],
    [
      "Israel Alves De Macêdo",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Cauã Do Quadro De Araújo",
      13,
      "ATA",
      24,
      "Brasil"
    ],
    [
      "Thiago Augusto Leite",
      14,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Christian Xerém De Assis",
      15,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Luiz Fernando Gomes Da Silva",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "aguia_maraba": [
    [
      "Xandão",
      12,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Marcos Daniel",
      1,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Victtor Chaves",
      15,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Bruno Limão",
      2,
      "ZAG",
      37,
      "Brasil"
    ],
    [
      "Paulo Otávio Meira Xavier",
      3,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Diogo",
      4,
      "LD",
      36,
      "Brasil"
    ],
    [
      "Willian Daltro",
      5,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "Kaique",
      19,
      "MC",
      33,
      "Brasil"
    ],
    [
      "Wendell",
      16,
      "MEI",
      30,
      "Brasil"
    ],
    [
      "Diogo Carlos Santos",
      6,
      "MC",
      33,
      "Brasil"
    ],
    [
      "Caíque Rodrigues Rocha",
      7,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Cássio",
      8,
      "ATA",
      31,
      "Brasil"
    ],
    [
      "Rômulo",
      9,
      "PE",
      35,
      "Brasil"
    ],
    [
      "Tony Junior",
      10,
      "PD",
      32,
      "Brasil"
    ],
    [
      "PH",
      11,
      "ATA",
      33,
      "Brasil"
    ]
  ],
  "tuna_luso": [
    [
      "Vinícius",
      1,
      "GOL",
      42,
      "Brasil"
    ],
    [
      "Wesley Raizeman Da Silva Oliveira",
      2,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Ramon",
      3,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Lucão",
      4,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Douglas",
      5,
      "LD",
      30,
      "Brasil"
    ],
    [
      "Rafael Martins Pinho Júnior",
      6,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Tulio",
      7,
      "VOL",
      27,
      "Brasil"
    ],
    [
      "Kauê",
      8,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Darilson",
      9,
      "MEI",
      27,
      "Brasil"
    ],
    [
      "Júlio César Alves Franco Júnior",
      10,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Giovani Ribeiro Tavares",
      11,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Jayme",
      12,
      "ATA",
      33,
      "Brasil"
    ],
    [
      "Jordan Gabriel Da Silva Furtado",
      13,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Gilvan Cristian Da Fonseca Cordeiro",
      14,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Adaílton Ferreira De Souza",
      15,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "asa": [
    [
      "Gabriel",
      1,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "João Guilherme Pestana Lima",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Léo Príncipe",
      3,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Paulinho",
      4,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Alan",
      5,
      "LE",
      25,
      "Brasil"
    ],
    [
      "Renan Carlos",
      6,
      "LD",
      25,
      "Brasil"
    ],
    [
      "Guilherme",
      7,
      "ZAG",
      21,
      "Brasil"
    ],
    [
      "Richard Franco",
      8,
      "VOL",
      34,
      "Paraguai"
    ],
    [
      "Warley Armentano Dos Santos",
      9,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Allef",
      10,
      "MEI",
      32,
      "Brasil"
    ],
    [
      "Vitor Lima",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Sammuel",
      12,
      "VOL",
      25,
      "Brasil"
    ],
    [
      "Michel Douglas Guedes",
      13,
      "ATA",
      34,
      "Brasil"
    ],
    [
      "Gustavo Ramos",
      14,
      "PE",
      30,
      "Brasil"
    ],
    [
      "Yohan",
      15,
      "PD",
      26,
      "Brasil"
    ],
    [
      "Zé Carlos",
      16,
      "ATA",
      23,
      "Brasil"
    ]
  ],
  "maranhao": [
    [
      "Jean",
      1,
      "GOL",
      34,
      "Brasil"
    ],
    [
      "Victor Guilherme Mota De Jesus",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Igor",
      3,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Rodrigo Neguaba",
      4,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Júlio",
      5,
      "LE",
      32,
      "Brasil"
    ],
    [
      "Iran Sidny",
      6,
      "LD",
      31,
      "Brasil"
    ],
    [
      "Edson Fernando Diniz Santos Júnior",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Carlos Eduardo",
      8,
      "VOL",
      30,
      "Brasil"
    ],
    [
      "Maurício",
      9,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Pará",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Jorge Rocha",
      11,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Railson Carvalho Dos Santos",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Fabrício",
      13,
      "ATA",
      28,
      "Brasil"
    ],
    [
      "Clessione",
      14,
      "PE",
      32,
      "Brasil"
    ],
    [
      "Pedro Henrique Oliveira Mouzinho",
      15,
      "PD",
      24,
      "Brasil"
    ],
    [
      "André Luiz Da Conceição Araújo",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "altos": [
    [
      "João Ciriaco",
      1,
      "GOL",
      30,
      "Brasil"
    ],
    [
      "Zé Carlos",
      2,
      "GOL",
      41,
      "Brasil"
    ],
    [
      "Franklin Gomes de Sousa",
      3,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Gabriel Yanno Soares Belisário",
      4,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Tallyson Gabriel Do Vale Chagas",
      5,
      "LE",
      24,
      "Brasil"
    ],
    [
      "João Vitor Marques Matos",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Cauan Valverde Caruso",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "José Alexis Brissantt Nibbering",
      8,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Paulo Victor",
      9,
      "MC",
      32,
      "Brasil"
    ],
    [
      "Gabriel",
      10,
      "MEI",
      25,
      "Brasil"
    ],
    [
      "Samuel Rato",
      11,
      "MC",
      25,
      "Brasil"
    ],
    [
      "Vitório Augusto",
      12,
      "VOL",
      23,
      "Brasil"
    ],
    [
      "Edrean",
      13,
      "ATA",
      30,
      "Brasil"
    ],
    [
      "Adriano Napão",
      14,
      "PE",
      26,
      "Brasil"
    ],
    [
      "Wagner",
      15,
      "PD",
      26,
      "Brasil"
    ],
    [
      "Matheus Freire Da Silva",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "sousa": [
    [
      "Gabriel Souza",
      1,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Lucas Gabriel",
      2,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Dede Dede",
      3,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Iranílson",
      4,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Fernando",
      5,
      "LE",
      31,
      "Brasil"
    ],
    [
      "Gustavinho",
      6,
      "LD",
      22,
      "Brasil"
    ],
    [
      "Luã Niger",
      7,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Jailson",
      8,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Felipe",
      9,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Diego Viana",
      10,
      "MEI",
      31,
      "Brasil"
    ],
    [
      "Henrique Rodrigues Cardoso",
      11,
      "MC",
      23,
      "Brasil"
    ],
    [
      "Carlos Victor Pereira E Pereira",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Léo Bahia",
      13,
      "ATA",
      35,
      "Brasil"
    ],
    [
      "Rhuann Petrick Pereira Costa",
      14,
      "PE",
      31,
      "Brasil"
    ],
    [
      "Estevan",
      15,
      "PD",
      21,
      "Brasil"
    ],
    [
      "Carlos Roberto Da Silva Lopes",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "tocantinopolis": [
    [
      "Heitor",
      1,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Gianluca Castro Lima",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Bruno Moura",
      3,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Daelson",
      4,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Gabriel Apinagé",
      5,
      "LE",
      20,
      "Brasil"
    ],
    [
      "Marcelo Henrique Nunes Dos Santos",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Milton Lucas Dias Pereira",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Kaycky",
      8,
      "VOL",
      25,
      "Brasil"
    ],
    [
      "Pedro Henrique",
      9,
      "MC",
      21,
      "Brasil"
    ],
    [
      "Tiago Bagagem",
      10,
      "MEI",
      32,
      "Brasil"
    ],
    [
      "Renan Vieira Da Silva",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Jackson Pereira Dos Santos",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Matheus",
      13,
      "ATA",
      28,
      "Brasil"
    ],
    [
      "Allan",
      14,
      "PE",
      23,
      "Brasil"
    ],
    [
      "Dhonata",
      15,
      "PD",
      28,
      "Brasil"
    ],
    [
      "Lucas Eduardo Gomes Da Silva",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "maracana_ce": [
    [
      "Vinnicius",
      12,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Redson",
      1,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Geilson Souza",
      4,
      "ZAG",
      23,
      "Brasil"
    ],
    [
      "Pedro Henrique",
      3,
      "ZAG",
      23,
      "Brasil"
    ],
    [
      "Vinicius Oliveira",
      2,
      "LE",
      25,
      "Brasil"
    ],
    [
      "Francisco Flávio Oliveira De Freitas",
      5,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Patuta",
      10,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "Guilherme Barbosa",
      13,
      "MC",
      21,
      "Portugal"
    ],
    [
      "Antonio Robert Souza De Araújo",
      26,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Ronaldo",
      27,
      "MC",
      25,
      "Brasil"
    ],
    [
      "Jeferson Daniel Prill Levkovisz",
      6,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Anildson Luís Da Silva Soares",
      11,
      "ATA",
      35,
      "Brasil"
    ],
    [
      "Luan Lucas",
      7,
      "PE",
      22,
      "Brasil"
    ],
    [
      "Mateus Ramos",
      9,
      "PD",
      33,
      "Brasil"
    ],
    [
      "João Gabriel",
      17,
      "ATA",
      22,
      "Brasil"
    ]
  ],
  "juazeirense": [
    [
      "Pedro Henrique Campanelli da Rocha Santos",
      1,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Luan Santos",
      2,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Charles Da Silva Ferreira",
      3,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Uesles",
      4,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Felipe Vasconcelos",
      5,
      "LE",
      25,
      "Brasil"
    ],
    [
      "Alberte Patricio Gomes",
      6,
      "LD",
      29,
      "Brasil"
    ],
    [
      "Jose Romario Barbosa De Oliveira",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Venâncio De Araújo Silva",
      8,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Rafael Mandacaru",
      9,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Douglas Nathan",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Breno Rayck Da Silva Mendes",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Bruno Ferreira Santos",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Ian Augusto",
      13,
      "ATA",
      31,
      "Brasil"
    ],
    [
      "Wesley Lima Da Silva",
      14,
      "PE",
      29,
      "Brasil"
    ],
    [
      "Ronan Cruz",
      15,
      "PD",
      31,
      "Brasil"
    ],
    [
      "Cleiton Santana Santos",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "ceilandia": [
    [
      "Victor Hugo",
      1,
      "GOL",
      29,
      "Brasil"
    ],
    [
      "Marcelo Felipe Da Costa Cavalcante",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Romario",
      3,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Danrlei",
      4,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Danillo",
      5,
      "LE",
      33,
      "Brasil"
    ],
    [
      "Paulo Ferdinan De Sousa Monteiro",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Savio",
      7,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Wanderson Anunciaçao de Miranda",
      8,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Geidson Silva Da Silva",
      9,
      "MC",
      33,
      "Brasil"
    ],
    [
      "Henrique",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Welington Dos Santos",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Marcos Paulo Da Silva Júnior",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Julen",
      13,
      "ATA",
      32,
      "Brasil"
    ],
    [
      "Danilo Bala",
      14,
      "PE",
      33,
      "Brasil"
    ],
    [
      "Davi Araújo",
      15,
      "PD",
      27,
      "Brasil"
    ],
    [
      "Clesio",
      16,
      "ATA",
      26,
      "Brasil"
    ]
  ],
  "lagarto": [
    [
      "Paulo Roberto Jesus Dos Santos",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Guilherme De Sousa Mendes De Sant'Anna",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Léo Cotia",
      3,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Alessandro",
      4,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Paulo Miranda",
      5,
      "LE",
      25,
      "Brasil"
    ],
    [
      "Davyson Oliveira Bispo",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Gabriel Dias Dos Santos",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "William Oliveira",
      8,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Felipe Recife",
      9,
      "MC",
      35,
      "Brasil"
    ],
    [
      "Anmerson Soares",
      10,
      "MEI",
      29,
      "Brasil"
    ],
    [
      "William Pinheiro De Brito",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Guilherme Vieira Batista",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Bruno Martins",
      13,
      "ATA",
      24,
      "Brasil"
    ],
    [
      "Jefferson Baiano",
      14,
      "PE",
      31,
      "Brasil"
    ],
    [
      "Francisco Gionnotti Silva Lopes",
      15,
      "PD",
      29,
      "Brasil"
    ],
    [
      "Erik Gabriel Oliveira Ribeiro",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "penedense": [
    [
      "João Paulo",
      1,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Enaldo Santos Costa Filho",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "João Max Dos Santos",
      3,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Gleidson Rodrigo Soares Dantas",
      4,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Luciano Dos Santos Barbosa",
      5,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Victor Mateus Da Silva Santos",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Gabriel Santos Antunes",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Darlisson",
      8,
      "VOL",
      26,
      "Brasil"
    ],
    [
      "Carlos Eduardo De Santana Felix",
      9,
      "MC",
      24,
      "Brasil"
    ],
    [
      "João Victor Da Silva Rocha",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Roberto Carlos Santos De Oliveira",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Carlos Rodrigo De Souza Silva",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Marcos André Da Silva Urgiette",
      13,
      "ATA",
      24,
      "Brasil"
    ],
    [
      "Victor Hugo Santos",
      14,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Gerson José Laurentino Júnior",
      15,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Jailson Cauã Pereira Dos Santos",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "mixto": [
    [
      "Lucas",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Gustavo Gomes",
      2,
      "GOL",
      37,
      "Brasil"
    ],
    [
      "Joazio Oliveira da Silva",
      3,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Hulk",
      4,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Guilherme Cerqueira",
      5,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Lucas Amarante Straub",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "José Leandro Gonçalves Almeida",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Gustavo Simon Vertuoso",
      8,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "Filipe",
      9,
      "MC",
      26,
      "Brasil"
    ],
    [
      "Vinicius Asano",
      10,
      "MEI",
      22,
      "Brasil"
    ],
    [
      "Esquerdinha",
      11,
      "MC",
      23,
      "Brasil"
    ],
    [
      "Flávio Henrique",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Jenison",
      13,
      "ATA",
      35,
      "Brasil"
    ],
    [
      "Dionathã da Silva",
      14,
      "PE",
      28,
      "Brasil"
    ],
    [
      "Jeferson Carvalho Da Silva",
      15,
      "PD",
      27,
      "Brasil"
    ],
    [
      "Gabriel Justino",
      16,
      "ATA",
      28,
      "Brasil"
    ]
  ],
  "democrata_gv": [
    [
      "Gabriel Pezão",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Thiago Jesus",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Wanderson",
      3,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Rafael Klein",
      4,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Lucas Evangelista",
      5,
      "LE",
      32,
      "Brasil"
    ],
    [
      "Halls",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Bryan",
      7,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Maurício",
      8,
      "VOL",
      35,
      "Brasil"
    ],
    [
      "Guilherme Guilherme",
      9,
      "MC",
      34,
      "Brasil"
    ],
    [
      "Diego Santander",
      10,
      "MEI",
      21,
      "Argentina"
    ],
    [
      "Luis Felipe",
      11,
      "MC",
      35,
      "Brasil"
    ],
    [
      "Luiz Henrique Lima Da Silva",
      12,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "Marcio Jonatan",
      13,
      "ATA",
      34,
      "Brasil"
    ],
    [
      "Richard",
      14,
      "PE",
      28,
      "Brasil"
    ],
    [
      "Robert Do Nascimento Chaves",
      15,
      "PD",
      25,
      "Brasil"
    ],
    [
      "Bismarck",
      16,
      "ATA",
      25,
      "Brasil"
    ]
  ],
  "pouso_alegre": [
    [
      "Felipe Antonio Szymonek",
      1,
      "GOL",
      22,
      "Brasil"
    ],
    [
      "Lucas Rezende Moreira",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Guilherme Buscarioli",
      25,
      "ZAG",
      20,
      "Brasil"
    ],
    [
      "Samuel Conceição Bastos",
      26,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "Mateus Muller",
      3,
      "LE",
      31,
      "Brasil"
    ],
    [
      "Eduardo Junho Gonçalves Moura",
      4,
      "LD",
      33,
      "Brasil"
    ],
    [
      "Lucas Peres",
      5,
      "ZAG",
      24,
      "Itália"
    ],
    [
      "Biel",
      22,
      "VOL",
      18,
      "Brasil"
    ],
    [
      "Werlisson Cajazeira Bomfim",
      6,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Dener",
      7,
      "MEI",
      31,
      "Brasil"
    ],
    [
      "Italo Henrique dos Santos Soares",
      8,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Ryuta Takahashi",
      9,
      "VOL",
      22,
      "Japão"
    ],
    [
      "Jhonatan Kauan",
      27,
      "ATA",
      22,
      "Brasil"
    ],
    [
      "Vinicius Moreira",
      10,
      "PE",
      28,
      "Brasil"
    ],
    [
      "Fernandinho",
      11,
      "PD",
      23,
      "Brasil"
    ],
    [
      "Adiel Silva",
      12,
      "ATA",
      25,
      "Brasil"
    ]
  ],
  "boavista_rj": [
    [
      "Diego Terra Loureiro",
      1,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Joao Fernando Monteiro Siqueira",
      2,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "André Fausto Prates Rodrigues Júnior",
      3,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Wellington Jesus Cardoso",
      4,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Pedro Vitor",
      5,
      "LE",
      29,
      "Brasil"
    ],
    [
      "Felipe Santos",
      6,
      "LD",
      27,
      "Brasil"
    ],
    [
      "Diogo Correia",
      7,
      "ZAG",
      23,
      "Brasil"
    ],
    [
      "Jeferson Silva dos Santos",
      8,
      "VOL",
      32,
      "Brasil"
    ],
    [
      "Karl",
      9,
      "MC",
      33,
      "Brasil"
    ],
    [
      "Gabriel Tota",
      10,
      "MEI",
      25,
      "Brasil"
    ],
    [
      "Khawhan",
      11,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Felipinho",
      12,
      "VOL",
      23,
      "Brasil"
    ],
    [
      "Matheus Iacovelli",
      13,
      "ATA",
      28,
      "Brasil"
    ],
    [
      "Lucas Silva",
      14,
      "PE",
      28,
      "Brasil"
    ],
    [
      "Vinício",
      15,
      "PD",
      26,
      "Brasil"
    ],
    [
      "Cassiano Bouzon",
      16,
      "ATA",
      25,
      "Brasil"
    ]
  ],
  "itabirito": [
    [
      "Thiago Braga De Souza",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Mateus Renato",
      2,
      "GOL",
      18,
      "Brasil"
    ],
    [
      "Rayne",
      3,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Wallace",
      4,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "Lipe",
      5,
      "LE",
      17,
      "Brasil"
    ],
    [
      "Riquelme",
      6,
      "LD",
      20,
      "Brasil"
    ],
    [
      "Matheus Pereira Silva",
      7,
      "ZAG",
      26,
      "Brasil"
    ],
    [
      "Rogério Seibolt Pereira",
      8,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Pedro Henrique Moreira Soares",
      9,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Diego Cornelio De Azevedo",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Yuri Da Costa Marques",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Cassinho",
      12,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Leilson",
      13,
      "ATA",
      34,
      "Brasil"
    ],
    [
      "Diego Tavares",
      14,
      "PE",
      35,
      "Brasil"
    ],
    [
      "Matheus",
      15,
      "PD",
      30,
      "Brasil"
    ],
    [
      "Fábio Henrique Silva De Souza",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "rio_branco_es": [
    [
      "Alisson Oliveira De Santana",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Hitalo Monteiro Milagre",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Matheus Miguel Guimaraes Alves",
      3,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Ramon",
      4,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Thainler",
      5,
      "LE",
      30,
      "Brasil"
    ],
    [
      "Yuri Dos Santos Da Silva",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Matheus Anunciação Castelo",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Geovane",
      8,
      "VOL",
      28,
      "Brasil"
    ],
    [
      "Alex Galo",
      9,
      "MC",
      31,
      "Brasil"
    ],
    [
      "Álvaro Freitas Dos Santos",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Edmilson Ribeiro",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Ailton Manoel Dos Santos Pedroza",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Alisson Farias",
      13,
      "ATA",
      30,
      "Brasil"
    ],
    [
      "Gui Mendes",
      14,
      "PE",
      26,
      "Brasil"
    ],
    [
      "Rafael Gabriel Fausto Pacheco",
      15,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Luiz Fellipe Maia De Souza Correa",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "portuguesa_rj": [
    [
      "Bruno",
      1,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Victor Hugo",
      2,
      "GOL",
      29,
      "Brasil"
    ],
    [
      "Carlos Henrique",
      3,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Alex Reinaldo",
      4,
      "ZAG",
      35,
      "Brasil"
    ],
    [
      "Jadson",
      5,
      "LE",
      35,
      "Brasil"
    ],
    [
      "Mattheus Camargo",
      6,
      "LD",
      29,
      "Brasil"
    ],
    [
      "Léo Cruz",
      7,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Marcelo Oliveira Pinto",
      8,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Wellington Cézar",
      9,
      "MC",
      33,
      "Brasil"
    ],
    [
      "Anderson",
      10,
      "MEI",
      33,
      "Brasil"
    ],
    [
      "Jorge Pedra",
      11,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Jobert",
      12,
      "VOL",
      21,
      "Brasil"
    ],
    [
      "Lohan",
      19,
      "ATA",
      31,
      "Brasil"
    ],
    [
      "Mateus Anderson",
      13,
      "PE",
      32,
      "Brasil"
    ],
    [
      "Romário Costa Barroso",
      14,
      "PD",
      33,
      "Brasil"
    ],
    [
      "Miguel Vinicius",
      15,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "azuriz": [
    [
      "Vinícius",
      1,
      "GOL",
      29,
      "Brasil"
    ],
    [
      "Brenno Faro Klippel",
      2,
      "GOL",
      23,
      "Brasil"
    ],
    [
      "Denilson",
      3,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Brunao",
      4,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Wesley Costa",
      5,
      "LE",
      22,
      "Brasil"
    ],
    [
      "Caua Pietro Santos Santana",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Antonny Luiz De Assis Martins",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Dener",
      8,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Gabriel Souza",
      9,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Jorginho",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Pedro Ocampos Gomes Xavier",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Igor Amaral Dos Santos Scheis",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Freddy Castañeda",
      13,
      "ATA",
      21,
      "Colômbia"
    ],
    [
      "Marquinhos",
      14,
      "PE",
      21,
      "Brasil"
    ],
    [
      "Cauã Joris Gorgen",
      15,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Lucas Matheus Ferreira Dos Santos",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "operario_ms": [
    [
      "Lucas Caugnari",
      1,
      "GOL",
      35,
      "Brasil"
    ],
    [
      "Cristiano Junior",
      2,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Guilherme Teixeira",
      3,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Titi",
      4,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Einstein",
      5,
      "LE",
      25,
      "Brasil"
    ],
    [
      "Mateus Petri",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Breno",
      7,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "Luisinho",
      8,
      "VOL",
      35,
      "Brasil"
    ],
    [
      "Matheus Galdezani",
      9,
      "MC",
      34,
      "Brasil"
    ],
    [
      "Jonas",
      10,
      "MEI",
      35,
      "Brasil"
    ],
    [
      "Andrés Aguilar",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Cauã De Oliveira Godoy",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Leo Fenga",
      13,
      "ATA",
      24,
      "Brasil"
    ],
    [
      "José Eduardo Bittencourt Da Silva",
      14,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Arthur Manoel Silva Souza",
      15,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Ítalo Leite Gimenes Dos Santos",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "bangu": [
    [
      "Leandro Matheus Dos Anjos Conceição De Oliveira",
      1,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Eduardo José Santos Silva",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Digão",
      3,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Ricardo Sena",
      4,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Patrick Da Silva Ferreira Souza",
      5,
      "LE",
      26,
      "Brasil"
    ],
    [
      "Carlos Eduardo",
      6,
      "LD",
      26,
      "Brasil"
    ],
    [
      "Kawan",
      7,
      "ZAG",
      23,
      "Brasil"
    ],
    [
      "Bruno Mota",
      8,
      "VOL",
      31,
      "Brasil"
    ],
    [
      "Henrique Sanchotene Silva",
      9,
      "MC",
      32,
      "Brasil"
    ],
    [
      "Kauan Guilherme",
      10,
      "MEI",
      21,
      "Brasil"
    ],
    [
      "Dioguinho",
      11,
      "MC",
      25,
      "Brasil"
    ],
    [
      "Matheus Bezerra Lira",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Rafael Maia",
      13,
      "ATA",
      19,
      "Brasil"
    ],
    [
      "Lucas Sibito",
      14,
      "PE",
      29,
      "Brasil"
    ],
    [
      "Marcos Vitor Sá Fonseca",
      15,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Luiz Fernando Machado Da Silva",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "sao_jose_rs": [
    [
      "Fábio José Rampi",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Alex Adrian Peralta Leguizamon",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Danilo Guimarães",
      3,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Bruno Riberio",
      4,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Mateus Pureza Santos",
      5,
      "LE",
      22,
      "Brasil"
    ],
    [
      "Bruno Cardoso",
      6,
      "LD",
      26,
      "Brasil"
    ],
    [
      "Felipe Corbani Prado",
      7,
      "ZAG",
      21,
      "Brasil"
    ],
    [
      "Gustavo Bagatini",
      16,
      "VOL",
      22,
      "Brasil"
    ],
    [
      "João Pedro de Giuli",
      8,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Lucas Ramos",
      9,
      "MEI",
      25,
      "Brasil"
    ],
    [
      "Péricles",
      10,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Orlando Klayvert Amorim Alves",
      11,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Cauã",
      21,
      "ATA",
      22,
      "Brasil"
    ],
    [
      "Tony Junior",
      12,
      "PE",
      32,
      "Brasil"
    ],
    [
      "Abner",
      13,
      "PD",
      29,
      "Brasil"
    ],
    [
      "Rone",
      14,
      "ATA",
      31,
      "Brasil"
    ]
  ],
  "marica": [
    [
      "Yuri",
      1,
      "GOL",
      29,
      "Brasil"
    ],
    [
      "Andrey",
      2,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Victor Santos Pereira",
      3,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Rafael Carioca",
      4,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Felipe Carvalho",
      5,
      "LE",
      33,
      "Uruguai"
    ],
    [
      "Pedro Perlaza",
      6,
      "LD",
      35,
      "Equador"
    ],
    [
      "Marcelinho",
      7,
      "ZAG",
      23,
      "Brasil"
    ],
    [
      "Wellington",
      8,
      "VOL",
      35,
      "Brasil"
    ],
    [
      "Octávio",
      9,
      "MC",
      33,
      "Brasil"
    ],
    [
      "Vinicius Matheus",
      10,
      "MEI",
      32,
      "Brasil"
    ],
    [
      "Matheus Lira",
      11,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Caio Vitor",
      12,
      "VOL",
      26,
      "Brasil"
    ],
    [
      "Matheus Aias",
      13,
      "ATA",
      30,
      "Brasil"
    ],
    [
      "Pablo Thomaz",
      14,
      "PE",
      27,
      "Brasil"
    ],
    [
      "Denilson",
      15,
      "PD",
      26,
      "Brasil"
    ],
    [
      "Diogo Bolt",
      16,
      "ATA",
      25,
      "Brasil"
    ]
  ],
  "madureira": [
    [
      "Yan",
      1,
      "GOL",
      35,
      "Brasil"
    ],
    [
      "Guilherme Cabo",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Anderson Santos",
      3,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Leozao",
      4,
      "ZAG",
      35,
      "Brasil"
    ],
    [
      "Raphinha",
      5,
      "LE",
      27,
      "Brasil"
    ],
    [
      "Cauã Coutinho",
      6,
      "LD",
      22,
      "Brasil"
    ],
    [
      "Bruno Trepte",
      7,
      "ZAG",
      21,
      "Brasil"
    ],
    [
      "Lucas Santos",
      8,
      "VOL",
      27,
      "Brasil"
    ],
    [
      "Bruno Vieira Marques Pereira do Valle",
      9,
      "MC",
      26,
      "Brasil"
    ],
    [
      "Henrique Rocha",
      10,
      "MEI",
      27,
      "Brasil"
    ],
    [
      "João da Silva",
      11,
      "MC",
      23,
      "Brasil"
    ],
    [
      "Dilsinho",
      12,
      "VOL",
      22,
      "Brasil"
    ],
    [
      "Fash",
      22,
      "ATA",
      21,
      "Nigéria"
    ],
    [
      "Rômulo",
      13,
      "PE",
      31,
      "Brasil"
    ],
    [
      "Matheus Taumaturgo",
      14,
      "PD",
      27,
      "Brasil"
    ],
    [
      "Octávio Cruz Manhães",
      15,
      "ATA",
      29,
      "Brasil"
    ]
  ],
  "sampaio_correa_rj": [
    [
      "Jose Miranda",
      1,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Eduardo",
      2,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Renan Diniz",
      3,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Lucas Piauí",
      4,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Luan Gama",
      5,
      "LE",
      28,
      "Brasil"
    ],
    [
      "Guilherme",
      6,
      "LD",
      33,
      "Brasil"
    ],
    [
      "Cauã Araújo Bastos",
      7,
      "ZAG",
      20,
      "Brasil"
    ],
    [
      "Pablo",
      8,
      "VOL",
      29,
      "Brasil"
    ],
    [
      "Caíque Pinheiro Da Silva Almeida",
      9,
      "MC",
      21,
      "Brasil"
    ],
    [
      "Natan",
      10,
      "MEI",
      23,
      "Brasil"
    ],
    [
      "Walber",
      11,
      "MC",
      33,
      "Brasil"
    ],
    [
      "Cristian",
      12,
      "VOL",
      20,
      "Brasil"
    ],
    [
      "Rodrigo Carioca",
      13,
      "ATA",
      27,
      "Brasil"
    ],
    [
      "Paulo Victor",
      14,
      "PE",
      32,
      "Brasil"
    ],
    [
      "Ewerton Da Silva Souza",
      15,
      "PD",
      28,
      "Brasil"
    ],
    [
      "Jorge Nicollas",
      16,
      "ATA",
      21,
      "Brasil"
    ]
  ],
  "betim": [
    [
      "Denivys",
      1,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Victor Hugo",
      2,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Cauã Marangoni Dos Santos",
      18,
      "ZAG",
      22,
      "Brasil"
    ],
    [
      "Alan Santos",
      3,
      "ZAG",
      35,
      "Brasil"
    ],
    [
      "Bryan",
      4,
      "LE",
      34,
      "Brasil"
    ],
    [
      "Mascarenhas",
      5,
      "LD",
      28,
      "Brasil"
    ],
    [
      "João Führ",
      6,
      "ZAG",
      21,
      "Brasil"
    ],
    [
      "Vitinho",
      17,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Danilo dos Santos",
      15,
      "MC",
      23,
      "Brasil"
    ],
    [
      "Riquelmy Araujo",
      7,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Diego",
      8,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Juan Macías",
      9,
      "VOL",
      21,
      "Equador"
    ],
    [
      "Victor Michell",
      10,
      "ATA",
      23,
      "Brasil"
    ],
    [
      "Robert Ferreira Da Silva",
      11,
      "PE",
      21,
      "Brasil"
    ]
  ],
  "avenida_rs": [
    [
      "Ronaldo Zilio",
      1,
      "GOL",
      30,
      "Brasil"
    ],
    [
      "Maicon Wagner",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Vinicius",
      3,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Cristian",
      4,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Zé Pedro",
      5,
      "LE",
      26,
      "Brasil"
    ],
    [
      "Adryel",
      6,
      "LD",
      23,
      "Brasil"
    ],
    [
      "Jô",
      7,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Juan Pablo Ramírez",
      8,
      "VOL",
      29,
      "Colômbia"
    ],
    [
      "Tinga",
      9,
      "MC",
      34,
      "Brasil"
    ],
    [
      "Emerson Junior",
      10,
      "MEI",
      29,
      "Brasil"
    ],
    [
      "Anderson Recife",
      11,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Edmilson",
      12,
      "VOL",
      20,
      "Brasil"
    ],
    [
      "Wesley",
      13,
      "ATA",
      30,
      "Brasil"
    ],
    [
      "Wellisson",
      14,
      "PE",
      30,
      "Brasil"
    ],
    [
      "Matheus",
      15,
      "PD",
      30,
      "Brasil"
    ],
    [
      "Xandy",
      16,
      "ATA",
      26,
      "Brasil"
    ]
  ],
  "uberlandia": [
    [
      "Jefferson",
      1,
      "GOL",
      32,
      "Brasil"
    ],
    [
      "João Victor Almeida De Paula",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Marcelo",
      3,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Nathan Mendes Da Silva",
      4,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Samuel",
      5,
      "LE",
      22,
      "Brasil"
    ],
    [
      "Max Miller",
      6,
      "LD",
      28,
      "Brasil"
    ],
    [
      "Luis Felipe",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Tomás",
      8,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Diego Fumaça",
      9,
      "MC",
      32,
      "Brasil"
    ],
    [
      "Rafinha",
      10,
      "MEI",
      30,
      "Brasil"
    ],
    [
      "Arthur Longatto",
      11,
      "MC",
      21,
      "Brasil"
    ],
    [
      "Nelzi Neto De Oliveira Cardoso",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Marquinhos Calazans",
      13,
      "ATA",
      30,
      "Brasil"
    ],
    [
      "Pablo Thomaz",
      14,
      "PE",
      27,
      "Brasil"
    ],
    [
      "Brayan Diaz",
      15,
      "PD",
      21,
      "Colômbia"
    ],
    [
      "Da Silva",
      16,
      "ATA",
      27,
      "Brasil"
    ]
  ],
  "novo_hamburgo": [
    [
      "Breno Boeno",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Bruno",
      2,
      "GOL",
      19,
      "Brasil"
    ],
    [
      "Rafael Dumas",
      3,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "João Marcus",
      4,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Fredson",
      5,
      "LE",
      35,
      "Brasil"
    ],
    [
      "Josue Da Rosa",
      6,
      "LD",
      25,
      "Brasil"
    ],
    [
      "Barbieri",
      7,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Maicon De Silva Moreira",
      8,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "Gabriel Terra",
      9,
      "MC",
      29,
      "Brasil"
    ],
    [
      "Maurício Oliveira",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "João Victor",
      11,
      "MC",
      25,
      "Brasil"
    ],
    [
      "Kaio Dos Santos Rodrigues Da Silva",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Samuel",
      20,
      "ATA",
      19,
      "Brasil"
    ],
    [
      "Alex Oliveira",
      13,
      "PE",
      27,
      "Brasil"
    ],
    [
      "Yuri Sandi",
      14,
      "PD",
      18,
      "Brasil"
    ],
    [
      "Matheus Dos Santos Batista",
      15,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "guarany_bage": [
    [
      "David",
      1,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Guilherme Schnen",
      2,
      "GOL",
      22,
      "Brasil"
    ],
    [
      "Bruno De Oliveira Martins",
      3,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Jan Pieter",
      4,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Vitor",
      5,
      "LE",
      28,
      "Brasil"
    ],
    [
      "Hiago Lucas Ribeiro",
      6,
      "LD",
      20,
      "Brasil"
    ],
    [
      "Carlos Henrique Da Silva Júnior",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Saymon Da Silva Silva",
      8,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Pedro Augusto Cacho Alves Da Silva",
      9,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Yuri Garcia Da Silva",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Henrique Mendonça Fernandes Hentz",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Otávio Ferreira Nogueira Da Silva",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Marcos Paulo",
      13,
      "ATA",
      32,
      "Brasil"
    ],
    [
      "Daniel",
      14,
      "PE",
      27,
      "Brasil"
    ],
    [
      "Felipe Sales",
      15,
      "PD",
      25,
      "Brasil"
    ],
    [
      "Wesley Silva Viana",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "santa_catarina": [
    [
      "Marcao",
      1,
      "GOL",
      33,
      "Brasil"
    ],
    [
      "Vinícius Machado",
      2,
      "GOL",
      26,
      "Brasil"
    ],
    [
      "Romércio",
      3,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Deivide",
      4,
      "ZAG",
      21,
      "Brasil"
    ],
    [
      "Kauê",
      5,
      "LE",
      22,
      "Brasil"
    ],
    [
      "Piauí",
      6,
      "LD",
      21,
      "Brasil"
    ],
    [
      "Léo Costa",
      7,
      "VOL",
      31,
      "Brasil"
    ],
    [
      "Ruan",
      8,
      "MC",
      26,
      "Brasil"
    ],
    [
      "Cleberson",
      9,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Renan Nunes Dos Santos",
      10,
      "MC",
      23,
      "Brasil"
    ],
    [
      "Breno",
      11,
      "VOL",
      21,
      "Brasil"
    ],
    [
      "Otávio Bruno",
      12,
      "ATA",
      23,
      "Brasil"
    ],
    [
      "Gui Nascimento",
      13,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Pedro Fabrício De Melo Sá",
      14,
      "MEI",
      24,
      "Brasil"
    ]
  ],
  "tirol_ce": [
    [
      "Rayr Miller",
      23,
      "GOL",
      27,
      "Brasil"
    ],
    [
      "Yuri Emerson De Oliveira Lemos",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Lucas Gomes",
      16,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Juninho",
      2,
      "ZAG",
      18,
      "Brasil"
    ],
    [
      "Thauã",
      3,
      "LE",
      26,
      "Brasil"
    ],
    [
      "Gabriel Henrique Marth",
      4,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Rhuan Pedro Da Silva Romeiro",
      5,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "João Rafael",
      21,
      "VOL",
      18,
      "Brasil"
    ],
    [
      "Fernando",
      25,
      "MC",
      19,
      "Brasil"
    ],
    [
      "Janeudo Oliveira Santos",
      20,
      "MEI",
      36,
      "Brasil"
    ],
    [
      "Maycon Lima",
      6,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Vitinho",
      7,
      "VOL",
      18,
      "Brasil"
    ],
    [
      "Marley",
      19,
      "ATA",
      18,
      "Brasil"
    ],
    [
      "Luis Roberto",
      8,
      "PE",
      22,
      "Brasil"
    ],
    [
      "Rafinha",
      9,
      "PD",
      18,
      "Brasil"
    ],
    [
      "Vitor Gabriel Soarez Souza",
      10,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "laguna_rn": [
    [
      "Mário",
      1,
      "GOL",
      21,
      "Brasil"
    ],
    [
      "Guilherme Leite Santana",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Héctor Urrego",
      3,
      "ZAG",
      34,
      "Colômbia"
    ],
    [
      "Anderson Figueiredo Santos Junior",
      4,
      "ZAG",
      35,
      "Brasil"
    ],
    [
      "Emmanuel Fernando Vieira Santos",
      5,
      "LE",
      23,
      "Brasil"
    ],
    [
      "Higor Gabriel Santos Viana",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Samuel Filipi Fidelis Peixoto",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Vinicius",
      8,
      "VOL",
      29,
      "Brasil"
    ],
    [
      "Ferrugem",
      9,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Kayky Da Conceição Silva Viana",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "João Pedro Mateus Silva Barbosa",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Vinicios Gomes Luiz",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Euller",
      13,
      "ATA",
      31,
      "Brasil"
    ],
    [
      "Gustavinho",
      14,
      "PE",
      23,
      "Brasil"
    ],
    [
      "Danilo De Sales",
      15,
      "PD",
      24,
      "Brasil"
    ],
    [
      "João Carlos Andrade Dantas",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "serra_branca": [
    [
      "Gabriel Félix",
      1,
      "GOL",
      31,
      "Brasil"
    ],
    [
      "Thiago Rodrigues Torralba",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Jadson",
      3,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Cesinha",
      4,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Bruno De Oliveira Martins",
      5,
      "LE",
      25,
      "Brasil"
    ],
    [
      "José Diogo Moura Barbosa",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Dione Ribas",
      7,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "José Vitor Dos Santos Barreto",
      8,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Pedro Vitor Barbosa Dos Santos",
      9,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Diego Vieira",
      10,
      "ATA",
      33,
      "Brasil"
    ],
    [
      "Jefferson",
      11,
      "PE",
      29,
      "Brasil"
    ],
    [
      "Lucas Souza",
      12,
      "PD",
      32,
      "Brasil"
    ],
    [
      "Ezequiel Daniel Balbino Neto",
      13,
      "ATA",
      24,
      "Brasil"
    ],
    [
      "Joseilton De Sousa Oliveira",
      14,
      "PD",
      24,
      "Brasil"
    ]
  ],
  "iape": [
    [
      "Claudyson Kennedy De Aguiar Pinheiro",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Lucas Fonseca Gomes Barreto",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Michael Heberth",
      3,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Miguel Nobrega",
      4,
      "ZAG",
      21,
      "Brasil"
    ],
    [
      "Kelson",
      5,
      "LE",
      25,
      "Brasil"
    ],
    [
      "Maurício Pinto",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Luann Douglas Moraes Costa",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Ryan Carlos Pereira Figueredo",
      8,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Marcos Vinicius Marcos Vinicius",
      9,
      "MC",
      32,
      "Brasil"
    ],
    [
      "Willyam",
      10,
      "MEI",
      29,
      "Brasil"
    ],
    [
      "Vitão",
      11,
      "MC",
      26,
      "Brasil"
    ],
    [
      "Sousa Tibiri",
      12,
      "VOL",
      30,
      "Brasil"
    ],
    [
      "Ronald Makalysten",
      13,
      "ATA",
      26,
      "Brasil"
    ],
    [
      "Vitinho",
      14,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Vinicius Henrique Da Costa Almeida",
      15,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Danúbio Dos Santos Ribeiro",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "itabaiana": [
    [
      "Warlen Wilderk Soares De Sales",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Alan Marx Pereira Matos Dos Santos",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Watson",
      3,
      "ZAG",
      32,
      "Brasil"
    ],
    [
      "Raniery Damasceno Pereira",
      4,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Pablo Vinicius Pereira Mendes",
      5,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Vinicius Wilker Silva Balbino",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Matheus Lima Santos",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Mauri",
      8,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "Hebert",
      9,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Guilherme Campana",
      10,
      "MEI",
      31,
      "Brasil"
    ],
    [
      "João Eduardo Almeida Carvalho",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Elias Gomes Cavalcante",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Yan Philippe",
      13,
      "ATA",
      31,
      "Brasil"
    ],
    [
      "Jupi",
      14,
      "PE",
      23,
      "Brasil"
    ],
    [
      "Victor Hugo Menezes Barros",
      15,
      "PD",
      24,
      "Brasil"
    ],
    [
      "David Jhefer Domingues Dos Silva",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "nacional_am": [
    [
      "Igor Rayan",
      1,
      "GOL",
      33,
      "Brasil"
    ],
    [
      "Eugênio",
      2,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Thiago Oliveira Lopes",
      3,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Ryan",
      4,
      "ZAG",
      23,
      "Brasil"
    ],
    [
      "Alison",
      5,
      "LE",
      28,
      "Brasil"
    ],
    [
      "Miliano",
      6,
      "LD",
      31,
      "Brasil"
    ],
    [
      "João Vitor Coppetti",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Erick De Souza Miranda",
      8,
      "VOL",
      30,
      "Brasil"
    ],
    [
      "Rodrigo",
      9,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Hiago Luiz Santos Mendes",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "Andrés Andrade",
      11,
      "MC",
      37,
      "Colômbia"
    ],
    [
      "Renan",
      12,
      "ATA",
      25,
      "Brasil"
    ],
    [
      "Carlos Alberto Cunha Ferreira",
      13,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Max Da Silva Nóbrega",
      14,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Hernane",
      15,
      "ATA",
      40,
      "Brasil"
    ]
  ],
  "gama": [
    [
      "Paulo Henrique Fagundes Dos Anjos",
      1,
      "GOL",
      35,
      "Brasil"
    ],
    [
      "Renan Rinaldi",
      2,
      "GOL",
      34,
      "Brasil"
    ],
    [
      "Wellington Pirulito",
      3,
      "ZAG",
      35,
      "Brasil"
    ],
    [
      "Moisés Ribeiro",
      4,
      "ZAG",
      35,
      "Brasil"
    ],
    [
      "Michel Henrique de Oliveira",
      5,
      "LE",
      31,
      "Brasil"
    ],
    [
      "Lucas Piauí",
      6,
      "LD",
      31,
      "Brasil"
    ],
    [
      "Paulo Vitor Roberto Silva De Oliveira",
      7,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Gabriel Galhardo",
      8,
      "VOL",
      32,
      "Brasil"
    ],
    [
      "Lucas Lourenço",
      9,
      "MC",
      25,
      "Brasil"
    ],
    [
      "Renato",
      10,
      "MEI",
      27,
      "Brasil"
    ],
    [
      "David Lucas",
      11,
      "MC",
      28,
      "Brasil"
    ],
    [
      "Henrique Almeida",
      12,
      "ATA",
      35,
      "Brasil"
    ],
    [
      "Lucas Gonçalves De Paula",
      13,
      "PE",
      27,
      "Brasil"
    ],
    [
      "Daniel Henrique Conceição Da Glória",
      14,
      "PD",
      24,
      "Brasil"
    ]
  ],
  "capital_df": [
    [
      "Jori",
      1,
      "GOL",
      30,
      "Brasil"
    ],
    [
      "Jefferson",
      2,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Richardson",
      3,
      "ZAG",
      34,
      "Brasil"
    ],
    [
      "Ítalo",
      4,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Lucas Mufalo",
      5,
      "LE",
      28,
      "Brasil"
    ],
    [
      "Nicolás Lugano",
      6,
      "LD",
      26,
      "Uruguai"
    ],
    [
      "Genilson",
      7,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Andrey Soares Almeida",
      8,
      "VOL",
      35,
      "Brasil"
    ],
    [
      "Jeremias Everton De Almeida",
      9,
      "MC",
      29,
      "Brasil"
    ],
    [
      "John Mesquita",
      10,
      "MEI",
      26,
      "Brasil"
    ],
    [
      "Zé Mateus",
      11,
      "MC",
      31,
      "Brasil"
    ],
    [
      "Jerry",
      12,
      "VOL",
      33,
      "Brasil"
    ],
    [
      "Ruan",
      13,
      "ATA",
      33,
      "Brasil"
    ],
    [
      "Matheuzinho",
      14,
      "PE",
      33,
      "Brasil"
    ],
    [
      "William Barbio",
      15,
      "PD",
      34,
      "Brasil"
    ],
    [
      "Mateus Anderson",
      16,
      "ATA",
      32,
      "Brasil"
    ]
  ],
  "vitoria_es": [
    [
      "Lucas Arcanjo",
      1,
      "GOL",
      28,
      "Brasil"
    ],
    [
      "Fintelman",
      35,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Emanuel Britez",
      2,
      "ZAG",
      34,
      "Argentina"
    ],
    [
      "Camutanga",
      4,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Diego Tarzia",
      12,
      "LE",
      23,
      "Argentina"
    ],
    [
      "Edu",
      43,
      "LD",
      26,
      "Brasil"
    ],
    [
      "Matheusinho",
      98,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Matheus",
      10,
      "VOL",
      29,
      "Brasil"
    ],
    [
      "Enrique Saverio",
      19,
      "MC",
      27,
      "Equador"
    ],
    [
      "Rúben Ismael",
      16,
      "MEI",
      27,
      "Portugal"
    ],
    [
      "Dudu",
      21,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Emmanuel Martínez",
      32,
      "VOL",
      32,
      "Argentina"
    ],
    [
      "Erick",
      33,
      "ATA",
      29,
      "Brasil"
    ],
    [
      "Anderson Bispo Dos Santos",
      28,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Renato Kayzer",
      79,
      "PD",
      30,
      "Brasil"
    ],
    [
      "Renê",
      91,
      "ATA",
      23,
      "Brasil"
    ]
  ],
  "porto_vitoria": [
    [
      "Leonardo Rodrigues Sales Da Silva",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Francisco Fernandes Santiago Da Costa",
      2,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Samuel Do Nascimento Celestino",
      3,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Davi Da Silva De Oliveira",
      4,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "André Luiz Guthier Salvador",
      5,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Wesllen Patrick Oliveira Reis",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Mauricio Luiz Ribeiro Ramos",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Leonardo",
      8,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Marcelo Gama",
      9,
      "MC",
      31,
      "Brasil"
    ],
    [
      "Henrique Melo Pereira",
      10,
      "MEI",
      22,
      "Brasil"
    ],
    [
      "Erick Rocha Scheletz",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Kayque De Oliveira Cardoso",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Marcos Vinicius",
      13,
      "ATA",
      31,
      "Brasil"
    ],
    [
      "Roberto Oliveira De Souza Junior",
      14,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Davis Almeida Paiva Dos Santos",
      15,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Marcos Vinicius Paulino Gonçalves",
      16,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "fluminense_pi": [
    [
      "Jerfesson",
      1,
      "GOL",
      34,
      "Brasil"
    ],
    [
      "Arthur Gazze",
      2,
      "GOL",
      26,
      "Brasil"
    ],
    [
      "Kelvin",
      3,
      "ZAG",
      26,
      "Brasil"
    ],
    [
      "Lucão",
      4,
      "ZAG",
      35,
      "Brasil"
    ],
    [
      "Marcel Da Silva Lima",
      5,
      "LE",
      26,
      "Brasil"
    ],
    [
      "Wilker Sousa",
      6,
      "LD",
      27,
      "Brasil"
    ],
    [
      "Alysson",
      7,
      "ZAG",
      21,
      "Brasil"
    ],
    [
      "Lucas Gabriel Figueiredo Dos Santos Silva",
      8,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Jari",
      9,
      "MC",
      30,
      "Brasil"
    ],
    [
      "Raimundinho",
      10,
      "MEI",
      30,
      "Brasil"
    ],
    [
      "Danilo Xexéu",
      11,
      "MC",
      30,
      "Brasil"
    ],
    [
      "Gabriel Henrique",
      12,
      "VOL",
      19,
      "Brasil"
    ],
    [
      "Romarinho",
      13,
      "ATA",
      27,
      "Brasil"
    ],
    [
      "Paul Heumo",
      14,
      "PE",
      24,
      "Camarões"
    ],
    [
      "Adson",
      15,
      "PD",
      25,
      "Brasil"
    ],
    [
      "Léo",
      16,
      "ATA",
      20,
      "Brasil"
    ]
  ],
  "galvez_ac": [
    [
      "Marco Antônio Santos Nascimento",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Ruan Antunes Da Silva",
      2,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Joardeson Mendes De Oliveira",
      3,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Juliano Cezar Gadelha Da Silva",
      4,
      "LE",
      24,
      "Brasil"
    ],
    [
      "Antônio Marcos Campos Fonseca Júnior",
      5,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Eduardo Oliveira Da Silva",
      6,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Matheus Da Silva Azeredo Brandão",
      7,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Geovani Silva",
      8,
      "MC",
      32,
      "Brasil"
    ],
    [
      "Marcos Antonio Augusto Junior",
      9,
      "MEI",
      26,
      "Brasil"
    ],
    [
      "Caique",
      10,
      "ATA",
      28,
      "Brasil"
    ],
    [
      "Marcelinho Júnior",
      11,
      "PE",
      24,
      "Brasil"
    ],
    [
      "Igor Loures Lemos Chaves",
      12,
      "PD",
      24,
      "Brasil"
    ],
    [
      "Thalis Nascimento Dos Santos",
      13,
      "ATA",
      24,
      "Brasil"
    ]
  ],
  "ivinhema": [
    [
      "José Roberto Bonini Neto",
      1,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Paulo Mazoti",
      2,
      "GOL",
      26,
      "Brasil"
    ],
    [
      "Matheus",
      3,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Júnior Prego",
      4,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Mina",
      5,
      "LE",
      23,
      "Brasil"
    ],
    [
      "Luan Robert De Oliveira",
      6,
      "LD",
      24,
      "Brasil"
    ],
    [
      "Michel Kaique Ferreira Da Silva",
      7,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Guilherme Malheiro",
      8,
      "VOL",
      23,
      "Brasil"
    ],
    [
      "Ronaldy Gabriel Da Silva Gouveia",
      9,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Júlio César Do Nascimento Oliveira",
      10,
      "MEI",
      24,
      "Brasil"
    ],
    [
      "João Pedro Froes Ferreira",
      11,
      "MC",
      24,
      "Brasil"
    ],
    [
      "Luan Oliveira Da Silva",
      12,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Jonatas Santos Souza",
      13,
      "ATA",
      30,
      "Brasil"
    ],
    [
      "Americano",
      14,
      "PE",
      23,
      "Brasil"
    ],
    [
      "Pedrinho",
      15,
      "PD",
      27,
      "Brasil"
    ],
    [
      "Eliéser Felipe",
      16,
      "ATA",
      35,
      "Brasil"
    ]
  ],
  "river_plate": [
    [
      "Ezequiel Centuríon",
      33,
      "GOL",
      29,
      "Argentina"
    ],
    [
      "Santiago Beltrán",
      41,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Nicolás Otamendi",
      30,
      "ZAG",
      38,
      "Argentina"
    ],
    [
      "Marcos Acuña",
      21,
      "ZAG",
      35,
      "Argentina"
    ],
    [
      "Giovanni González",
      20,
      "LE",
      32,
      "Uruguai"
    ],
    [
      "Lucas Martínez Quarta",
      28,
      "LD",
      30,
      "Argentina"
    ],
    [
      "Gonzalo Montiel",
      29,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Francisco Ortega",
      3,
      "LE",
      27,
      "Argentina"
    ],
    [
      "Juan Carlos Portillo",
      5,
      "VOL",
      35,
      "El Salvador"
    ],
    [
      "Juan Meza",
      24,
      "MC",
      18,
      "Argentina"
    ],
    [
      "Mauro Arambarri",
      8,
      "MEI",
      31,
      "Uruguai"
    ],
    [
      "Thiago Almada",
      23,
      "MC",
      25,
      "Argentina"
    ],
    [
      "Aníbal Moreno",
      6,
      "VOL",
      27,
      "Argentina"
    ],
    [
      "Tomás Galván",
      26,
      "MEI",
      26,
      "Argentina"
    ],
    [
      "Alexis González",
      17,
      "PE",
      22,
      "Argentina"
    ],
    [
      "Sebastián Driussi",
      9,
      "PD",
      30,
      "Argentina"
    ],
    [
      "Ángel Correa",
      10,
      "ATA",
      31,
      "Argentina"
    ],
    [
      "Rafael Borré",
      19,
      "ATA",
      31,
      "Colômbia"
    ]
  ],
  "boca_juniors": [
    [
      "Javier García",
      30,
      "GOL",
      39,
      "Argentina"
    ],
    [
      "Álvaro Montero",
      1,
      "GOL",
      31,
      "Colômbia"
    ],
    [
      "Jorge Figal",
      4,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Ayrton Costa",
      32,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Lautaro Blanco",
      3,
      "LE",
      27,
      "Argentina"
    ],
    [
      "Marco Pellegrino",
      26,
      "LD",
      24,
      "Argentina"
    ],
    [
      "Leandro Lozano",
      17,
      "ZAG",
      28,
      "Uruguai"
    ],
    [
      "Lautaro Di Lollo",
      2,
      "LE",
      22,
      "Argentina"
    ],
    [
      "Camilo Rey",
      38,
      "VOL",
      20,
      "Argentina"
    ],
    [
      "Rodrigo Battaglia",
      6,
      "MC",
      35,
      "Argentina"
    ],
    [
      "Leandro Paredes",
      5,
      "MEI",
      32,
      "Argentina"
    ],
    [
      "Carlos Palacios",
      7,
      "MC",
      26,
      "Chile"
    ],
    [
      "Santiago Ascacibar",
      25,
      "VOL",
      29,
      "Argentina"
    ],
    [
      "Tomás Belmonte",
      8,
      "MEI",
      28,
      "Argentina"
    ],
    [
      "Sebastián Villa",
      22,
      "PE",
      30,
      "Colômbia"
    ],
    [
      "Enner Valencia",
      13,
      "PD",
      37,
      "Equador"
    ],
    [
      "Adam Bareiro",
      28,
      "ATA",
      30,
      "Paraguai"
    ],
    [
      "Miguel Merentiel",
      16,
      "ATA",
      30,
      "Uruguai"
    ]
  ],
  "rosario_central": [
    [
      "Damian Fernandez",
      38,
      "GOL",
      23,
      "Argentina"
    ],
    [
      "Juan Komar",
      6,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Facundo Mallo",
      15,
      "ZAG",
      31,
      "Uruguai"
    ],
    [
      "Emanuel Coronel",
      32,
      "LE",
      29,
      "Argentina"
    ],
    [
      "Sebastian Zaracho",
      2,
      "LD",
      27,
      "Paraguai"
    ],
    [
      "Agustín Sández",
      3,
      "ZAG",
      25,
      "Paraguai"
    ],
    [
      "Juan Giménez",
      24,
      "LE",
      20,
      "Argentina"
    ],
    [
      "Lucas Ramos",
      35,
      "VOL",
      25,
      "Brasil"
    ],
    [
      "Ángel Di María",
      11,
      "MC",
      38,
      "Argentina"
    ],
    [
      "Kevin Gutiérrez",
      43,
      "MEI",
      20,
      "Argentina"
    ],
    [
      "Guillermo Fernández",
      28,
      "MC",
      35,
      "Argentina"
    ],
    [
      "Franco Cervi",
      10,
      "VOL",
      32,
      "Argentina"
    ],
    [
      "Jáminton Campaz",
      8,
      "MEI",
      26,
      "Colômbia"
    ],
    [
      "Marco Ruben",
      29,
      "PE",
      40,
      "Argentina"
    ],
    [
      "Marcelo Cabrera",
      7,
      "PD",
      34,
      "Uruguai"
    ],
    [
      "Enzo Copetti",
      22,
      "ATA",
      30,
      "Argentina"
    ],
    [
      "Tomas Badaloni",
      34,
      "ATA",
      26,
      "Argentina"
    ]
  ],
  "argentinos_jrs": [
    [
      "Gonzalo Siri Payer",
      12,
      "GOL",
      23,
      "Argentina"
    ],
    [
      "Agustín Mangiaut",
      1,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Erik Godoy",
      4,
      "ZAG",
      33,
      "Argentina"
    ],
    [
      "Mateo Mendoza",
      23,
      "ZAG",
      22,
      "Argentina"
    ],
    [
      "Sebastián Prieto",
      20,
      "LE",
      33,
      "Argentina"
    ],
    [
      "Luciano Sánchez",
      3,
      "LD",
      32,
      "Argentina"
    ],
    [
      "Claudio Bravo",
      26,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Francisco Álvarez",
      16,
      "LE",
      26,
      "Argentina"
    ],
    [
      "Federico Mancuello",
      8,
      "VOL",
      37,
      "Argentina"
    ],
    [
      "Facundo Gutiérrez",
      15,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Nicolás Oroz",
      11,
      "MEI",
      32,
      "Argentina"
    ],
    [
      "Gabriel Florentín",
      10,
      "MC",
      27,
      "Argentina"
    ],
    [
      "Joaquin Gho",
      28,
      "VOL",
      23,
      "Argentina"
    ],
    [
      "Emiliano Viveros",
      29,
      "MEI",
      24,
      "Argentina"
    ],
    [
      "Matías Giménez",
      19,
      "PE",
      27,
      "Argentina"
    ],
    [
      "Gastón Verón",
      9,
      "PD",
      25,
      "Argentina"
    ],
    [
      "Diego Porcel",
      7,
      "ATA",
      21,
      "Argentina"
    ],
    [
      "Benjamín Rey",
      45,
      "ATA",
      19,
      "Argentina"
    ]
  ],
  "penarol": [
    [
      "Washington Aguerre",
      29,
      "GOL",
      33,
      "Uruguai"
    ],
    [
      "Sebastian Britos Rodriguez",
      1,
      "GOL",
      38,
      "Uruguai"
    ],
    [
      "Franco Romero",
      4,
      "ZAG",
      31,
      "Uruguai"
    ],
    [
      "Germán Pezzella",
      2,
      "ZAG",
      35,
      "Argentina"
    ],
    [
      "Maximiliano Olivera",
      15,
      "LE",
      34,
      "Uruguai"
    ],
    [
      "Diego Laxalt",
      5,
      "LD",
      33,
      "Uruguai"
    ],
    [
      "Lucas Hernández",
      6,
      "ZAG",
      34,
      "Uruguai"
    ],
    [
      "Mauricio Lemos",
      7,
      "LE",
      31,
      "Uruguai"
    ],
    [
      "Eric Remedi",
      5,
      "VOL",
      31,
      "Argentina"
    ],
    [
      "Leonardo Fernández",
      10,
      "MC",
      28,
      "Uruguai"
    ],
    [
      "Roberto Fernández",
      8,
      "MEI",
      28,
      "Uruguai"
    ],
    [
      "Jesús Trindade",
      21,
      "MC",
      33,
      "Uruguai"
    ],
    [
      "Franco González",
      80,
      "VOL",
      22,
      "Uruguai"
    ],
    [
      "Eduardo Darias",
      13,
      "MEI",
      28,
      "Uruguai"
    ],
    [
      "Jonathan Rodríguez",
      33,
      "PE",
      33,
      "Uruguai"
    ],
    [
      "Abel Hernández",
      99,
      "PD",
      36,
      "Uruguai"
    ],
    [
      "Marcelo Cabrera",
      7,
      "ATA",
      34,
      "Uruguai"
    ],
    [
      "Douglas Arezo",
      19,
      "ATA",
      24,
      "Uruguai"
    ]
  ],
  "olimpia": [
    [
      "Gastón Olveira",
      1,
      "GOL",
      33,
      "Uruguai"
    ],
    [
      "Sebastián Lentinelly",
      12,
      "GOL",
      28,
      "Uruguai"
    ],
    [
      "Mateo Gamarra",
      15,
      "ZAG",
      26,
      "Paraguai"
    ],
    [
      "Gustavo Vargas",
      22,
      "ZAG",
      24,
      "Paraguai"
    ],
    [
      "Bryan Bentaberry",
      2,
      "ZAG",
      29,
      "Uruguai"
    ],
    [
      "Robert Rojas",
      3,
      "ZAG",
      30,
      "Paraguai"
    ],
    [
      "Alan Rodríguez",
      13,
      "LE",
      26,
      "Paraguai"
    ],
    [
      "Raúl Cáceres",
      4,
      "LD",
      35,
      "Paraguai"
    ],
    [
      "Richard Ortiz",
      6,
      "VOL",
      36,
      "Paraguai"
    ],
    [
      "Richard Sánchez",
      16,
      "MC",
      30,
      "Paraguai"
    ],
    [
      "Juan Fernando Alfaro",
      8,
      "MC",
      26,
      "Argentina"
    ],
    [
      "Rubén Lezcano",
      21,
      "MEI",
      22,
      "Paraguai"
    ],
    [
      "Alex Franco",
      18,
      "MC",
      24,
      "Paraguai"
    ],
    [
      "Derlis González",
      10,
      "PD",
      32,
      "Paraguai"
    ],
    [
      "Fernando Cardozo",
      14,
      "PE",
      25,
      "Paraguai"
    ],
    [
      "Iván Leguizamón",
      11,
      "PE",
      24,
      "Paraguai"
    ],
    [
      "Gabriel Ávalos",
      9,
      "ATA",
      36,
      "Paraguai"
    ],
    [
      "Braian Romero",
      19,
      "ATA",
      35,
      "Argentina"
    ]
  ],
  "colo_colo": [
    [
      "Fernando de Paul",
      1,
      "GOL",
      35,
      "Chile"
    ],
    [
      "Vozinha",
      29,
      "GOL",
      40,
      "Cape Verde Islands"
    ],
    [
      "Javier Méndez",
      20,
      "ZAG",
      32,
      "Uruguai"
    ],
    [
      "Erick Wiemberg",
      21,
      "ZAG",
      32,
      "Chile"
    ],
    [
      "Joaquín Sosa",
      4,
      "LE",
      24,
      "Uruguai"
    ],
    [
      "Jeyson Rojas",
      28,
      "LD",
      24,
      "Chile"
    ],
    [
      "Diego Ulloa",
      26,
      "ZAG",
      23,
      "Chile"
    ],
    [
      "Iván Román",
      17,
      "LE",
      20,
      "Chile"
    ],
    [
      "Matías Fernández",
      13,
      "VOL",
      25,
      "Argentina"
    ],
    [
      "Arturo Vidal",
      23,
      "MC",
      39,
      "Chile"
    ],
    [
      "Claudio Aquino",
      22,
      "MEI",
      35,
      "Argentina"
    ],
    [
      "Álvaro Madrid",
      8,
      "MC",
      31,
      "Chile"
    ],
    [
      "Tomás Alarcón",
      6,
      "VOL",
      27,
      "Chile"
    ],
    [
      "Víctor Méndez",
      5,
      "MEI",
      27,
      "Chile"
    ],
    [
      "Nahuel Alejandro Flores",
      99,
      "PE",
      25,
      "Chile"
    ],
    [
      "Matías Moya",
      36,
      "PD",
      28,
      "Argentina"
    ],
    [
      "Marcelo Correa",
      9,
      "ATA",
      34,
      "Argentina"
    ],
    [
      "Marco Bolados",
      11,
      "ATA",
      30,
      "Chile"
    ]
  ],
  "ind_del_valle": [
    [
      "Miguel Peralta",
      70,
      "GOL",
      18,
      "Equador"
    ],
    [
      "Aldair Quintana",
      1,
      "GOL",
      32,
      "Colômbia"
    ],
    [
      "Richard Schunke",
      5,
      "ZAG",
      35,
      "Equador"
    ],
    [
      "Gustavo Cortez",
      15,
      "ZAG",
      29,
      "Equador"
    ],
    [
      "Juan Viacava",
      23,
      "LE",
      27,
      "Uruguai"
    ],
    [
      "Jhon Jairo Espinoza",
      4,
      "LD",
      27,
      "Equador"
    ],
    [
      "Mateo Carabajal",
      14,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Luis Zárate",
      2,
      "LE",
      26,
      "Paraguai"
    ],
    [
      "Junior Sornoza",
      10,
      "VOL",
      32,
      "Equador"
    ],
    [
      "Aníbal Gómez",
      25,
      "MC",
      20,
      "Equador"
    ],
    [
      "Jordy Alcívar",
      6,
      "MEI",
      27,
      "Equador"
    ],
    [
      "Hugo Quintana",
      28,
      "MC",
      25,
      "Paraguai"
    ],
    [
      "Ronald Briones",
      16,
      "VOL",
      26,
      "Equador"
    ],
    [
      "Jean Pierre Arroyo",
      21,
      "MEI",
      23,
      "Equador"
    ],
    [
      "Carlos González",
      9,
      "PE",
      33,
      "Paraguai"
    ],
    [
      "Djorkaeff Reasco",
      99,
      "PD",
      27,
      "Equador"
    ],
    [
      "Arón Rodríguez",
      17,
      "ATA",
      27,
      "Equador"
    ],
    [
      "Matías Perello",
      11,
      "ATA",
      25,
      "Argentina"
    ]
  ],
  "racing": [
    [
      "Francisco Gómez",
      1,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Facundo Cambeses",
      25,
      "GOL",
      29,
      "Argentina"
    ],
    [
      "Thiago De Bellis",
      12,
      "GOL",
      21,
      "Argentina"
    ],
    [
      "Matías Pérez",
      2,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Marco Di Cesare",
      3,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Pacha Espino",
      18,
      "LE",
      34,
      "Uruguai"
    ],
    [
      "Nazareno Colombo",
      23,
      "LD",
      27,
      "Argentina"
    ],
    [
      "Juan Barinaga",
      14,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Gonzalo Escudero",
      43,
      "LD",
      19,
      "Argentina"
    ],
    [
      "Matías Kranevitter",
      5,
      "VOL",
      33,
      "Argentina"
    ],
    [
      "Matías Zaracho",
      11,
      "MC",
      28,
      "Argentina"
    ],
    [
      "Matko Miljevic",
      10,
      "MEI",
      25,
      "EUA"
    ],
    [
      "Alan Forneris",
      8,
      "MC",
      21,
      "Argentina"
    ],
    [
      "Gastón Lodico",
      20,
      "VOL",
      28,
      "Argentina"
    ],
    [
      "Diego Ortegoza",
      16,
      "MEI",
      29,
      "Chile"
    ],
    [
      "Ignacio Agustin Rodríguez",
      19,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Adrián Martínez",
      9,
      "ATA",
      34,
      "Argentina"
    ],
    [
      "Duván Vergara",
      7,
      "PE",
      30,
      "Colômbia"
    ],
    [
      "Tomás Conechny",
      17,
      "PD",
      28,
      "Argentina"
    ],
    [
      "Elías Torres",
      22,
      "ATA",
      25,
      "Argentina"
    ],
    [
      "Lautaro Díaz",
      32,
      "PD",
      28,
      "Argentina"
    ],
    [
      "Leandro Córdoba",
      27,
      "PE",
      21,
      "Argentina"
    ],
    [
      "Benjamín González",
      31,
      "VOL",
      22,
      "Argentina"
    ],
    [
      "Leonel Pérez",
      33,
      "VOL",
      22,
      "Argentina"
    ]
  ],
  "san_lorenzo": [
    [
      "Mateo Clemente",
      1,
      "GOL",
      24,
      "Argentina"
    ],
    [
      "José Devecchi",
      25,
      "GOL",
      31,
      "Argentina"
    ],
    [
      "Facundo Altamirano",
      20,
      "GOL",
      30,
      "Argentina"
    ],
    [
      "Danilo Arboleda",
      2,
      "ZAG",
      31,
      "Colômbia"
    ],
    [
      "Mathías De Ritis",
      6,
      "ZAG",
      23,
      "Uruguai"
    ],
    [
      "Teo Rodríguez",
      3,
      "LE",
      21,
      "Argentina"
    ],
    [
      "Emiliano Amor",
      19,
      "LD",
      31,
      "Syria"
    ],
    [
      "Gastón Hernández",
      23,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Guzmán Corujo",
      16,
      "LD",
      30,
      "Uruguai"
    ],
    [
      "Ezequiel Herrera",
      32,
      "LE",
      23,
      "Argentina"
    ],
    [
      "Oscar Arias",
      30,
      "ZAG",
      21,
      "Argentina"
    ],
    [
      "Carlos Insaurralde",
      8,
      "VOL",
      27,
      "Argentina"
    ],
    [
      "Ignacio Perruzzi",
      5,
      "MC",
      21,
      "Argentina"
    ],
    [
      "Facundo Gulli",
      10,
      "MEI",
      21,
      "Argentina"
    ],
    [
      "Nicolas Tripichio",
      24,
      "MC",
      30,
      "Argentina"
    ],
    [
      "Juan Ignacio Álvarez",
      22,
      "VOL",
      29,
      "Argentina"
    ],
    [
      "Mauricio Cardillo",
      15,
      "MEI",
      23,
      "Argentina"
    ],
    [
      "Juan Rattalino",
      13,
      "MC",
      22,
      "Argentina"
    ],
    [
      "Ezequiel Cerutti",
      7,
      "ATA",
      34,
      "Argentina"
    ],
    [
      "Alexis Cuello",
      9,
      "PE",
      26,
      "Argentina"
    ],
    [
      "Diego Herazo",
      18,
      "PD",
      30,
      "Colômbia"
    ],
    [
      "Gustavo Del Prete",
      21,
      "ATA",
      30,
      "Argentina"
    ],
    [
      "Agustín Ladstatter",
      14,
      "PD",
      21,
      "Argentina"
    ],
    [
      "Branco Salinardi",
      4,
      "PE",
      19,
      "Argentina"
    ]
  ],
  "independiente": [
    [
      "Rodrigo Rey",
      33,
      "GOL",
      35,
      "Argentina"
    ],
    [
      "Santiago Mele",
      1,
      "GOL",
      29,
      "Uruguai"
    ],
    [
      "Joaquín Blázquez",
      2,
      "GOL",
      25,
      "Argentina"
    ],
    [
      "Santiago Arias",
      4,
      "ZAG",
      34,
      "Colômbia"
    ],
    [
      "Jonathan De Irastorza",
      3,
      "ZAG",
      21,
      "Argentina"
    ],
    [
      "Juan Fedorco",
      13,
      "LE",
      26,
      "Argentina"
    ],
    [
      "Facundo Zabala",
      22,
      "LD",
      27,
      "Argentina"
    ],
    [
      "Fernando Closter",
      21,
      "ZAG",
      18,
      "Argentina"
    ],
    [
      "Leonardo Godoy",
      29,
      "LD",
      31,
      "Argentina"
    ],
    [
      "Gonzalo Bordón",
      31,
      "LE",
      21,
      "Argentina"
    ],
    [
      "Juan Migue Arrayago",
      35,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Luciano Cabral",
      10,
      "VOL",
      31,
      "Chile"
    ],
    [
      "Mateo Pérez",
      16,
      "MC",
      20,
      "Argentina"
    ],
    [
      "Lautaro Millán",
      14,
      "MEI",
      21,
      "Chile"
    ],
    [
      "Josias Palais",
      24,
      "MC",
      20,
      "Argentina"
    ],
    [
      "Facundo Lionel Cruz",
      20,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Iván Marcone",
      23,
      "MEI",
      36,
      "Argentina"
    ],
    [
      "Ruben Martinez",
      32,
      "MC",
      22,
      "Argentina"
    ],
    [
      "Maximiliano Meza",
      8,
      "ATA",
      34,
      "Argentina"
    ],
    [
      "Santiago Montiel",
      7,
      "PE",
      26,
      "Argentina"
    ],
    [
      "Imanol Machuca",
      15,
      "PD",
      26,
      "Malaysia"
    ],
    [
      "Matías Abaldo",
      19,
      "ATA",
      22,
      "Uruguai"
    ],
    [
      "Felipe Tempone",
      34,
      "PD",
      20,
      "Argentina"
    ],
    [
      "Chimy Ávila",
      5,
      "PE",
      32,
      "Argentina"
    ]
  ],
  "velez_sarsfield": [
    [
      "Tomás Marchiori",
      1,
      "GOL",
      31,
      "Argentina"
    ],
    [
      "Facundo Sanguinetti",
      23,
      "GOL",
      25,
      "Argentina"
    ],
    [
      "Franco Villalba",
      25,
      "GOL",
      20,
      "Argentina"
    ],
    [
      "Emanuel Mammana",
      2,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Elias Gomez",
      3,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Joaquín García",
      4,
      "LE",
      25,
      "Argentina"
    ],
    [
      "Lisandro Magallán",
      16,
      "LD",
      33,
      "Argentina"
    ],
    [
      "Jano Gordon",
      21,
      "ZAG",
      22,
      "Argentina"
    ],
    [
      "Leo Cristaldo",
      19,
      "LD",
      17,
      "Paraguai"
    ],
    [
      "Simon Escobar",
      18,
      "LE",
      17,
      "Argentina"
    ],
    [
      "Thiago Silvero",
      32,
      "ZAG",
      20,
      "Argentina"
    ],
    [
      "Diego Valdés",
      10,
      "VOL",
      32,
      "Chile"
    ],
    [
      "Claudio Baeza",
      5,
      "MC",
      33,
      "Chile"
    ],
    [
      "Lucas Robertone",
      8,
      "MEI",
      29,
      "Argentina"
    ],
    [
      "Manuel Lanzini",
      22,
      "MC",
      33,
      "Argentina"
    ],
    [
      "Tomás Nosei Cordero",
      20,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Rodrigo Aliendro",
      29,
      "MEI",
      35,
      "Argentina"
    ],
    [
      "Thiago Villalba",
      33,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Matías Pellegrini",
      11,
      "ATA",
      26,
      "Argentina"
    ],
    [
      "Álex Verón",
      17,
      "PE",
      18,
      "Argentina"
    ],
    [
      "Dilan Godoy",
      15,
      "PD",
      20,
      "Argentina"
    ],
    [
      "Matías Arias",
      35,
      "ATA",
      19,
      "Argentina"
    ],
    [
      "Lautaro Piola",
      30,
      "PD",
      24,
      "Argentina"
    ],
    [
      "Simon Prima",
      27,
      "PE",
      24,
      "Argentina"
    ]
  ],
  "estudiantes_lp": [
    [
      "Fabricio Iacovich",
      1,
      "GOL",
      24,
      "Argentina"
    ],
    [
      "Rodrigo Borzone",
      12,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Tiziano Van Der Tuin",
      30,
      "GOL",
      21,
      "Argentina"
    ],
    [
      "Santiago Núñez",
      4,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Máximo Desábato",
      3,
      "ZAG",
      21,
      "Argentina"
    ],
    [
      "Leandro González Pírez",
      14,
      "LE",
      34,
      "Argentina"
    ],
    [
      "Santiago Arzamendia",
      15,
      "LD",
      28,
      "Paraguai"
    ],
    [
      "Eric Meza",
      20,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Gastón Benedetti",
      13,
      "LD",
      25,
      "Argentina"
    ],
    [
      "Tomas Palacios",
      24,
      "LE",
      23,
      "Argentina"
    ],
    [
      "Marcos Rojo",
      5,
      "ZAG",
      36,
      "Argentina"
    ],
    [
      "Gabriel Neves",
      8,
      "VOL",
      29,
      "Uruguai"
    ],
    [
      "Tiago Palacios",
      10,
      "MC",
      25,
      "Uruguai"
    ],
    [
      "Alexis Castro",
      22,
      "MEI",
      32,
      "Argentina"
    ],
    [
      "Ezequiel Piovi",
      21,
      "MC",
      34,
      "Argentina"
    ],
    [
      "Ciro Spalletta",
      25,
      "VOL",
      21,
      "Argentina"
    ],
    [
      "José Sosa",
      7,
      "MEI",
      41,
      "Argentina"
    ],
    [
      "Miguel Monsalve",
      34,
      "MC",
      22,
      "Colômbia"
    ],
    [
      "Guido Carrillo",
      9,
      "ATA",
      35,
      "Argentina"
    ],
    [
      "Edwin Cetre",
      18,
      "PE",
      28,
      "Colômbia"
    ],
    [
      "Adolfo Gaich",
      19,
      "PD",
      27,
      "Argentina"
    ],
    [
      "Joaquín Tobio Burgos",
      17,
      "ATA",
      22,
      "Argentina"
    ],
    [
      "Franco Dominguez",
      23,
      "PD",
      19,
      "Argentina"
    ],
    [
      "Lucas Alario",
      27,
      "PE",
      34,
      "Argentina"
    ]
  ],
  "talleres_cordoba": [
    [
      "Santino Barbi",
      1,
      "GOL",
      21,
      "Argentina"
    ],
    [
      "Jeremías Florentín",
      12,
      "GOL",
      20,
      "Argentina"
    ],
    [
      "Ezequiel Unsain",
      32,
      "GOL",
      31,
      "Argentina"
    ],
    [
      "Matías Catalán",
      4,
      "ZAG",
      34,
      "Chile"
    ],
    [
      "Román Riquelme",
      6,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Alexandro Maidana",
      3,
      "LE",
      21,
      "Paraguai"
    ],
    [
      "Thiago Baroni",
      10,
      "LD",
      24,
      "Argentina"
    ],
    [
      "Gabriel Báez",
      23,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Augusto Schott",
      20,
      "LD",
      26,
      "Argentina"
    ],
    [
      "Valentín Fascendini",
      13,
      "LE",
      23,
      "Argentina"
    ],
    [
      "Joaquín Samuel Salas",
      16,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Federico Fattori",
      8,
      "VOL",
      34,
      "Argentina"
    ],
    [
      "Alejandro Galarza",
      5,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Matias Gomez",
      21,
      "MEI",
      21,
      "Argentina"
    ],
    [
      "Mateo Caceres",
      26,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Jeremías Gallard",
      27,
      "VOL",
      22,
      "Argentina"
    ],
    [
      "Giovanni Baroni",
      30,
      "MEI",
      17,
      "Argentina"
    ],
    [
      "Lautaro Ortiz",
      34,
      "MC",
      18,
      "Argentina"
    ],
    [
      "Valentin Depietri",
      11,
      "ATA",
      26,
      "Argentina"
    ],
    [
      "Agustín Álvarez Martínez",
      9,
      "PE",
      25,
      "Uruguai"
    ],
    [
      "Ignacio Alastra",
      24,
      "PD",
      19,
      "Argentina"
    ],
    [
      "Daniel Ribera",
      29,
      "ATA",
      21,
      "Bolívia"
    ],
    [
      "Rick",
      37,
      "PD",
      27,
      "Brasil"
    ],
    [
      "Emiliano Chiavassa",
      36,
      "PE",
      20,
      "Argentina"
    ]
  ],
  "lanus": [
    [
      "Franco Petroli",
      1,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Evaristo Dieguiz",
      12,
      "GOL",
      21,
      "Argentina"
    ],
    [
      "Nahuel Losada",
      26,
      "GOL",
      33,
      "Argentina"
    ],
    [
      "Gonzalo Pérez",
      4,
      "ZAG",
      25,
      "Uruguai"
    ],
    [
      "Luciano Romero",
      2,
      "ZAG",
      20,
      "Argentina"
    ],
    [
      "Nicolás Morgantini",
      3,
      "LE",
      32,
      "Argentina"
    ],
    [
      "Sasha Marcich",
      6,
      "LD",
      28,
      "Argentina"
    ],
    [
      "José Canale",
      13,
      "ZAG",
      30,
      "Paraguai"
    ],
    [
      "Carlos Izquierdoz",
      24,
      "LD",
      38,
      "Argentina"
    ],
    [
      "Tomás Guidara",
      33,
      "LE",
      30,
      "Argentina"
    ],
    [
      "Ronaldo de Jesus",
      35,
      "ZAG",
      25,
      "Paraguai"
    ],
    [
      "Felipe Peña",
      5,
      "VOL",
      25,
      "Argentina"
    ],
    [
      "Marcelino Moreno",
      10,
      "MC",
      31,
      "Argentina"
    ],
    [
      "Franco Watson",
      8,
      "MEI",
      24,
      "Argentina"
    ],
    [
      "Matías Sepúlveda",
      16,
      "MC",
      27,
      "Chile"
    ],
    [
      "Ramiro Carrera",
      23,
      "VOL",
      33,
      "Argentina"
    ],
    [
      "Raúl Loaiza",
      15,
      "MEI",
      32,
      "Colômbia"
    ],
    [
      "Agustín Medina",
      17,
      "MC",
      20,
      "Argentina"
    ],
    [
      "Alexis Duarte",
      21,
      "ATA",
      19,
      "Paraguai"
    ],
    [
      "Allan Wlk",
      20,
      "PE",
      23,
      "Paraguai"
    ],
    [
      "Jeremías Chavero",
      18,
      "PD",
      20,
      "Argentina"
    ],
    [
      "Yoshan Valois",
      19,
      "ATA",
      22,
      "Colômbia"
    ],
    [
      "Dante Blanco",
      29,
      "PD",
      18,
      "Argentina"
    ],
    [
      "Mateo Peralta",
      44,
      "PE",
      19,
      "Argentina"
    ]
  ],
  "huracan": [
    [
      "Hernán Galíndez",
      1,
      "GOL",
      39,
      "Equador"
    ],
    [
      "Sebastián Meza",
      32,
      "GOL",
      26,
      "Argentina"
    ],
    [
      "Nazareno Durán",
      27,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Lucas Blondel",
      2,
      "ZAG",
      30,
      "Suíça"
    ],
    [
      "Federico Vera",
      4,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Hugo Nervo",
      21,
      "LE",
      35,
      "Argentina"
    ],
    [
      "Cesar Ibañez",
      25,
      "LD",
      27,
      "Argentina"
    ],
    [
      "Daniel Zabala",
      22,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Leandro Lescano",
      19,
      "LD",
      23,
      "Argentina"
    ],
    [
      "Fabio Pereyra",
      6,
      "LE",
      36,
      "Argentina"
    ],
    [
      "Ignacio Campo",
      34,
      "ZAG",
      21,
      "Argentina"
    ],
    [
      "Leonardo Gil",
      8,
      "VOL",
      35,
      "Chile"
    ],
    [
      "Rodrigo Fernández",
      5,
      "MC",
      30,
      "Uruguai"
    ],
    [
      "Óscar Romero",
      10,
      "MEI",
      34,
      "Paraguai"
    ],
    [
      "Thaiel Peralta",
      11,
      "MC",
      18,
      "Argentina"
    ],
    [
      "Emmanuel Ojeda",
      20,
      "VOL",
      29,
      "Argentina"
    ],
    [
      "Facundo Waller",
      15,
      "MEI",
      29,
      "Uruguai"
    ],
    [
      "Facundo Kalinger",
      52,
      "MC",
      21,
      "Argentina"
    ],
    [
      "Jordy Caicedo",
      9,
      "ATA",
      29,
      "Equador"
    ],
    [
      "Oscar Cortés",
      7,
      "PE",
      23,
      "Colômbia"
    ],
    [
      "Ignacio Pussetto",
      23,
      "PD",
      31,
      "Argentina"
    ],
    [
      "Juan Bisanz",
      17,
      "ATA",
      25,
      "Argentina"
    ],
    [
      "Bruno Barticciotto",
      33,
      "PD",
      25,
      "Chile"
    ],
    [
      "Lautaro Mora",
      41,
      "PE",
      21,
      "Argentina"
    ]
  ],
  "belgrano": [
    [
      "Manuel Vincentini",
      23,
      "GOL",
      36,
      "Argentina"
    ],
    [
      "Matías Daniele",
      28,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Santiago Ferez",
      60,
      "GOL",
      21,
      "Argentina"
    ],
    [
      "Adrián Sporle",
      3,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Alexis Maldonado",
      2,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Agustín Griguol",
      4,
      "LE",
      18,
      "Argentina"
    ],
    [
      "Federico Ricca",
      16,
      "LD",
      32,
      "Uruguai"
    ],
    [
      "Leonardo Morales",
      14,
      "ZAG",
      35,
      "Argentina"
    ],
    [
      "Álvaro Ocampo",
      13,
      "LD",
      22,
      "Argentina"
    ],
    [
      "Lisandro López",
      17,
      "LE",
      37,
      "Argentina"
    ],
    [
      "Alcides Benítez",
      26,
      "ZAG",
      24,
      "Paraguai"
    ],
    [
      "Lucas Zelarayán",
      10,
      "VOL",
      34,
      "Armênia"
    ],
    [
      "Francisco Gonzalez Metilli",
      11,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Santiago Longo",
      5,
      "MEI",
      28,
      "Argentina"
    ],
    [
      "Ramiro Hernandes",
      8,
      "MC",
      22,
      "Argentina"
    ],
    [
      "Adrián Sánchez",
      21,
      "VOL",
      27,
      "Argentina"
    ],
    [
      "Emiliano Rigoni",
      24,
      "MEI",
      33,
      "Argentina"
    ],
    [
      "Santino Gatti",
      19,
      "MC",
      21,
      "Argentina"
    ],
    [
      "Lucas Passerini",
      9,
      "ATA",
      32,
      "Argentina"
    ],
    [
      "Nicolás Fernández",
      22,
      "PE",
      30,
      "Argentina"
    ],
    [
      "Gonzalo Zelarayán",
      30,
      "PD",
      22,
      "Argentina"
    ],
    [
      "Lautaro Gutierrez",
      37,
      "ATA",
      20,
      "Argentina"
    ],
    [
      "Juan Velazquez",
      53,
      "PD",
      22,
      "Argentina"
    ],
    [
      "Agustin Melano",
      1,
      "PE",
      22,
      "Argentina"
    ]
  ],
  "union": [
    [
      "Federico Gomes",
      28,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Lucas Meuli",
      40,
      "GOL",
      25,
      "Argentina"
    ],
    [
      "Agustín Chávez",
      41,
      "GOL",
      21,
      "Argentina"
    ],
    [
      "Matías Rocha",
      4,
      "ZAG",
      25,
      "Uruguai"
    ],
    [
      "Bruno Pittón",
      12,
      "ZAG",
      33,
      "Argentina"
    ],
    [
      "Lucas Santiago",
      18,
      "LE",
      24,
      "Argentina"
    ],
    [
      "Tobías Rubio",
      27,
      "LD",
      22,
      "Argentina"
    ],
    [
      "Juan Ludueña",
      26,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Lautaro Vargas",
      35,
      "LD",
      21,
      "Argentina"
    ],
    [
      "Ignacio Isla",
      33,
      "LE",
      24,
      "Argentina"
    ],
    [
      "Nazareno Garcia Fazzi",
      32,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Lucas Menossi",
      5,
      "VOL",
      34,
      "Argentina"
    ],
    [
      "Franco Fragapane",
      7,
      "MC",
      33,
      "Argentina"
    ],
    [
      "Augusto Solari",
      23,
      "MEI",
      34,
      "Argentina"
    ],
    [
      "Braian Cuello",
      22,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Julián Palacios",
      20,
      "VOL",
      27,
      "Argentina"
    ],
    [
      "Joaquín Mosqueira",
      17,
      "MEI",
      22,
      "Argentina"
    ],
    [
      "Lucas Cacciabue",
      16,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Marcelo Estigarribia",
      19,
      "ATA",
      31,
      "Argentina"
    ],
    [
      "Cristian Tarragona",
      25,
      "PE",
      35,
      "Argentina"
    ],
    [
      "Misael Aguirre",
      31,
      "PD",
      19,
      "Argentina"
    ],
    [
      "Ricardo Solbes",
      45,
      "ATA",
      20,
      "Argentina"
    ],
    [
      "Valentín Jesús Cerrudo",
      38,
      "PD",
      24,
      "Argentina"
    ],
    [
      "Eric Ramírez",
      1,
      "PE",
      30,
      "Argentina"
    ]
  ],
  "gimnasia_lp": [
    [
      "Máximo Cabrera",
      1,
      "GOL",
      20,
      "Argentina"
    ],
    [
      "Nelson Insfran",
      23,
      "GOL",
      31,
      "Argentina"
    ],
    [
      "Harlen Castillo",
      15,
      "GOL",
      33,
      "Colômbia"
    ],
    [
      "Enzo Martínez",
      21,
      "ZAG",
      28,
      "Uruguai"
    ],
    [
      "Germán Conti",
      13,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Pedro Silva Torrejón",
      24,
      "LE",
      29,
      "Argentina"
    ],
    [
      "Matías Melluso",
      22,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Gonzalo Errecalde",
      14,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Alejo Gelsomino",
      2,
      "LD",
      21,
      "Argentina"
    ],
    [
      "Bautista Barros Schelotto",
      31,
      "LE",
      26,
      "Argentina"
    ],
    [
      "Juan Cortazzo",
      35,
      "ZAG",
      21,
      "Argentina"
    ],
    [
      "Nicolas Schelotto",
      10,
      "VOL",
      20,
      "Argentina"
    ],
    [
      "Jeremias Merlo",
      11,
      "MC",
      20,
      "Argentina"
    ],
    [
      "Augusto Max",
      16,
      "MEI",
      34,
      "Argentina"
    ],
    [
      "Mateo Seoane",
      18,
      "MC",
      22,
      "Argentina"
    ],
    [
      "Alexis Steimbach",
      25,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Ignacio Fernández",
      8,
      "MEI",
      36,
      "Argentina"
    ],
    [
      "Pablo Aguiar",
      33,
      "MC",
      20,
      "Paraguai"
    ],
    [
      "Manuel Panaro",
      7,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Ivo Mammini",
      9,
      "PE",
      23,
      "Argentina"
    ],
    [
      "Lucas Janson",
      17,
      "PD",
      32,
      "Argentina"
    ],
    [
      "Agustin Colazo",
      19,
      "ATA",
      26,
      "Argentina"
    ],
    [
      "Marcelo Torres",
      32,
      "PD",
      29,
      "Argentina"
    ],
    [
      "Franco Torres",
      26,
      "PE",
      27,
      "Argentina"
    ]
  ],
  "banfield": [
    [
      "Gino Santilli",
      25,
      "GOL",
      25,
      "Argentina"
    ],
    [
      "Joaquín Molina",
      31,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Diego Rodríguez",
      50,
      "GOL",
      37,
      "Argentina"
    ],
    [
      "Nehuén Paz",
      3,
      "ZAG",
      33,
      "Argentina"
    ],
    [
      "Juan Alfaro",
      4,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Nicolás Meriano",
      6,
      "LE",
      26,
      "Argentina"
    ],
    [
      "Lautaro Cano",
      19,
      "LD",
      24,
      "Argentina"
    ],
    [
      "Brandon Oviedo",
      13,
      "ZAG",
      21,
      "Argentina"
    ],
    [
      "Marcos López",
      12,
      "LD",
      20,
      "Argentina"
    ],
    [
      "Luis Abraham",
      27,
      "LE",
      28,
      "Syria"
    ],
    [
      "Santiago Daniele",
      34,
      "ZAG",
      21,
      "Argentina"
    ],
    [
      "Favio Álvarez",
      11,
      "VOL",
      33,
      "Argentina"
    ],
    [
      "Lautaro Ríos",
      8,
      "MC",
      26,
      "Argentina"
    ],
    [
      "Lautaro Gómez",
      10,
      "MEI",
      23,
      "Argentina"
    ],
    [
      "Santiago López Garcia",
      24,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Lautaro Villegas",
      21,
      "VOL",
      23,
      "Argentina"
    ],
    [
      "Tomás Adoryan",
      20,
      "MEI",
      25,
      "Armênia"
    ],
    [
      "Lucas Palavecino",
      23,
      "MC",
      23,
      "Argentina"
    ],
    [
      "Adrián Balboa",
      9,
      "ATA",
      32,
      "Uruguai"
    ],
    [
      "Lisandro Piñero",
      7,
      "PE",
      19,
      "Argentina"
    ],
    [
      "Alexander Machado",
      22,
      "PD",
      24,
      "Uruguai"
    ],
    [
      "Jeremiah Ezekiel Acosta Bobadilla",
      16,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Federico Anselmo",
      30,
      "PD",
      32,
      "Argentina"
    ],
    [
      "Matías Hernández",
      28,
      "PE",
      21,
      "Argentina"
    ]
  ],
  "defensa_justicia": [
    [
      "Matias Borgogno",
      1,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Lautaro Amade",
      36,
      "GOL",
      27,
      "Argentina"
    ],
    [
      "Fernando Román",
      3,
      "ZAG",
      28,
      "Paraguai"
    ],
    [
      "Esteban Lucero",
      2,
      "ZAG",
      21,
      "Argentina"
    ],
    [
      "Ezequiel Burdin Márquez",
      6,
      "LE",
      24,
      "Argentina"
    ],
    [
      "Mateo López",
      13,
      "LD",
      19,
      "Argentina"
    ],
    [
      "Damián Fernández",
      29,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Lucas Souto",
      33,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Nazareno Roselli",
      32,
      "LE",
      20,
      "Argentina"
    ],
    [
      "Valentín Loza",
      28,
      "ZAG",
      19,
      "Argentina"
    ],
    [
      "César Pérez",
      8,
      "VOL",
      24,
      "Chile"
    ],
    [
      "Aaron Molinas",
      10,
      "MC",
      26,
      "Argentina"
    ],
    [
      "David Barbona",
      19,
      "MEI",
      31,
      "Argentina"
    ],
    [
      "Santiago Sosa",
      15,
      "MC",
      27,
      "Argentina"
    ],
    [
      "Ayrton Portillo",
      16,
      "VOL",
      26,
      "Argentina"
    ],
    [
      "Maximiliano Porcel",
      22,
      "MEI",
      20,
      "Argentina"
    ],
    [
      "Mateo Aguiar",
      23,
      "MC",
      19,
      "Argentina"
    ],
    [
      "Leandro Miguel Fernandez",
      9,
      "ATA",
      35,
      "Argentina"
    ],
    [
      "Tomas Perez",
      7,
      "PE",
      20,
      "Argentina"
    ],
    [
      "Tiziano Perrota",
      11,
      "PD",
      20,
      "Argentina"
    ],
    [
      "Juan Gutiérrez",
      24,
      "ATA",
      24,
      "Uruguai"
    ],
    [
      "Agustin Hausch",
      17,
      "PD",
      23,
      "Argentina"
    ],
    [
      "Jeremías Lucco",
      26,
      "PE",
      21,
      "Argentina"
    ],
    [
      "Éver Banega",
      4,
      "VOL",
      38,
      "Argentina"
    ]
  ],
  "newells_old_boys": [
    [
      "Gabriel Arias",
      21,
      "GOL",
      39,
      "Chile"
    ],
    [
      "Josué Reinatti",
      30,
      "GOL",
      23,
      "Argentina"
    ],
    [
      "Francisco Sciarini",
      31,
      "GOL",
      24,
      "Argentina"
    ],
    [
      "Martín Ortega",
      6,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Martín Luciano",
      3,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Ivan Glavinovich",
      2,
      "LE",
      25,
      "Argentina"
    ],
    [
      "Lautaro Giannetti",
      17,
      "LD",
      33,
      "Argentina"
    ],
    [
      "Franco Escobar",
      24,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Saúl Salcedo",
      15,
      "LD",
      29,
      "Paraguai"
    ],
    [
      "Lucas Carrizo",
      16,
      "LE",
      29,
      "Argentina"
    ],
    [
      "Oscar Salómon",
      22,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Alejo Montero",
      4,
      "VOL",
      28,
      "Argentina"
    ],
    [
      "David Sotelo",
      8,
      "MC",
      23,
      "Argentina"
    ],
    [
      "Valentino Acuña",
      10,
      "MEI",
      20,
      "Argentina"
    ],
    [
      "Luca Regiardo",
      5,
      "MC",
      20,
      "Argentina"
    ],
    [
      "Alan Soñora",
      1,
      "VOL",
      28,
      "EUA"
    ],
    [
      "Jerónimo Mattar",
      19,
      "MEI",
      18,
      "Argentina"
    ],
    [
      "Marcelo Esponda",
      29,
      "MC",
      23,
      "Argentina"
    ],
    [
      "Walter Mazzantti",
      7,
      "ATA",
      30,
      "Argentina"
    ],
    [
      "Matías Cóccaro",
      9,
      "PE",
      29,
      "Uruguai"
    ],
    [
      "Facundo Gauch",
      20,
      "PD",
      19,
      "Argentina"
    ],
    [
      "Joaquín Amadio",
      14,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Santiago Solari",
      32,
      "PD",
      28,
      "Argentina"
    ],
    [
      "Walter Núñez",
      33,
      "PE",
      23,
      "Argentina"
    ]
  ],
  "godoy_cruz": [
    [
      "Roberto Ramirez",
      1,
      "GOL",
      30,
      "Argentina"
    ],
    [
      "Santiago Joaquín Correa",
      2,
      "GOL",
      24,
      "Argentina"
    ],
    [
      "Juan Morán",
      3,
      "ZAG",
      20,
      "Argentina"
    ],
    [
      "Leandro Quiroz",
      6,
      "ZAG",
      22,
      "Argentina"
    ],
    [
      "Lucas Arce",
      4,
      "LE",
      29,
      "Argentina"
    ],
    [
      "Tomas Rossi",
      5,
      "LD",
      27,
      "Argentina"
    ],
    [
      "Diego Viera",
      7,
      "ZAG",
      35,
      "Paraguai"
    ],
    [
      "Esteban Burgos",
      8,
      "LD",
      34,
      "Argentina"
    ],
    [
      "Federico Milo",
      9,
      "LE",
      34,
      "Argentina"
    ],
    [
      "Francisco Gerometta",
      10,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Vicente Poggi",
      25,
      "VOL",
      24,
      "Uruguai"
    ],
    [
      "Claudio Valverde",
      14,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Benjamín Rojas Moya",
      15,
      "MEI",
      24,
      "Argentina"
    ],
    [
      "Gastón Gil Romero",
      11,
      "MC",
      33,
      "Argentina"
    ],
    [
      "Juan Andrada",
      12,
      "VOL",
      31,
      "Argentina"
    ],
    [
      "Felipe Cairus",
      13,
      "MEI",
      26,
      "Uruguai"
    ],
    [
      "Benjamín Schamine",
      16,
      "MC",
      23,
      "Argentina"
    ],
    [
      "Silvio Ulariaga",
      17,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Matías Ramírez",
      18,
      "PE",
      27,
      "Argentina"
    ],
    [
      "Martín Pino",
      19,
      "PD",
      28,
      "Argentina"
    ],
    [
      "Juan Bautista Cejas",
      20,
      "ATA",
      28,
      "Argentina"
    ],
    [
      "Fabricio Oviedo",
      21,
      "PD",
      22,
      "Argentina"
    ],
    [
      "Enzo Barrionuevo",
      22,
      "PE",
      21,
      "Argentina"
    ],
    [
      "Nahuel Brunet",
      23,
      "ZAG",
      26,
      "Argentina"
    ]
  ],
  "independiente_rivadavia": [
    [
      "Nicolás Bolcato",
      30,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Fernando Bravo",
      41,
      "GOL",
      20,
      "Argentina"
    ],
    [
      "Kevin Pagliaroli",
      59,
      "GOL",
      18,
      "Argentina"
    ],
    [
      "Leonard Costa",
      2,
      "ZAG",
      28,
      "Uruguai"
    ],
    [
      "Santiago Cena",
      6,
      "ZAG",
      21,
      "Argentina"
    ],
    [
      "Alejo Osella",
      13,
      "LE",
      26,
      "Argentina"
    ],
    [
      "Alex Vigo",
      28,
      "LD",
      27,
      "Argentina"
    ],
    [
      "Ezequiel Bonifacio",
      36,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Ivan Villalba",
      40,
      "LD",
      31,
      "Paraguai"
    ],
    [
      "Sheyko Studer",
      42,
      "LE",
      24,
      "Argentina"
    ],
    [
      "Alexander Lucero",
      67,
      "ZAG",
      18,
      "Argentina"
    ],
    [
      "Matías Fernández",
      10,
      "VOL",
      25,
      "Argentina"
    ],
    [
      "Leonel Bucca",
      8,
      "MC",
      27,
      "Argentina"
    ],
    [
      "Tomás Bottari",
      5,
      "MEI",
      25,
      "Argentina"
    ],
    [
      "Gonzalo Rios",
      11,
      "MC",
      27,
      "Argentina"
    ],
    [
      "José Florentín",
      25,
      "VOL",
      30,
      "Paraguai"
    ],
    [
      "Sebastián Muñoz",
      52,
      "MEI",
      19,
      "Argentina"
    ],
    [
      "Alex Aguado",
      62,
      "MC",
      23,
      "Argentina"
    ],
    [
      "Victorio Ramis",
      7,
      "ATA",
      32,
      "Argentina"
    ],
    [
      "Alex Arce",
      9,
      "PE",
      31,
      "Paraguai"
    ],
    [
      "Maximiliano Salas",
      17,
      "PD",
      29,
      "Argentina"
    ],
    [
      "Luis Díaz",
      23,
      "ATA",
      22,
      "Colômbia"
    ],
    [
      "Fabrizio Sartori Prieto",
      43,
      "PD",
      24,
      "Argentina"
    ],
    [
      "Luciano Sábato",
      45,
      "PE",
      18,
      "Argentina"
    ]
  ],
  "instituto_cordoba": [
    [
      "Marcos Ledesma",
      29,
      "GOL",
      30,
      "Argentina"
    ],
    [
      "Emanuel Sittaro",
      35,
      "GOL",
      27,
      "Argentina"
    ],
    [
      "Diego Sosa",
      3,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Fernando Alarcón",
      6,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Hernán De La Fuente",
      2,
      "LE",
      29,
      "Argentina"
    ],
    [
      "Juan Meli",
      23,
      "LD",
      26,
      "Argentina"
    ],
    [
      "Agustín Massaccesi",
      22,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Iván Erquiaga",
      33,
      "LD",
      27,
      "Argentina"
    ],
    [
      "Giuliano Cerato",
      44,
      "LE",
      28,
      "Argentina"
    ],
    [
      "Genaro Ordóñez",
      70,
      "ZAG",
      19,
      "Argentina"
    ],
    [
      "Alex Luna",
      10,
      "VOL",
      22,
      "Argentina"
    ],
    [
      "Jonás Acevedo",
      8,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Wilder Viera",
      14,
      "MEI",
      24,
      "Paraguai"
    ],
    [
      "Matías Gallardo",
      15,
      "MC",
      23,
      "Argentina"
    ],
    [
      "Jeremías Lázaro",
      21,
      "VOL",
      22,
      "Argentina"
    ],
    [
      "Ignacio Rossi",
      27,
      "MEI",
      23,
      "Argentina"
    ],
    [
      "Augusto Coronel",
      1,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Nicolás Guerra",
      7,
      "ATA",
      27,
      "Chile"
    ],
    [
      "Facundo Suárez",
      9,
      "PE",
      32,
      "Argentina"
    ],
    [
      "Matias Fonseca",
      11,
      "PD",
      25,
      "Uruguai"
    ],
    [
      "Jhon Córdoba",
      20,
      "ATA",
      33,
      "Colômbia"
    ],
    [
      "Matias Tissera",
      17,
      "PD",
      30,
      "Argentina"
    ],
    [
      "Lucas Sanseviero",
      19,
      "PE",
      26,
      "Uruguai"
    ],
    [
      "Lorenzo Albarracín",
      25,
      "ATA",
      19,
      "Argentina"
    ]
  ],
  "atletico_tucuman": [
    [
      "Luis Ingolotti",
      1,
      "GOL",
      26,
      "Argentina"
    ],
    [
      "Tomás Durso",
      25,
      "GOL",
      27,
      "Argentina"
    ],
    [
      "Patricio Albornoz",
      12,
      "GOL",
      26,
      "Argentina"
    ],
    [
      "Maxi Villa",
      3,
      "ZAG",
      29,
      "Uruguai"
    ],
    [
      "Gianluca Ferrari",
      6,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Ramiro Paunero",
      2,
      "LE",
      21,
      "Argentina"
    ],
    [
      "Leonel Di Plácido",
      24,
      "LD",
      32,
      "Argentina"
    ],
    [
      "Gastón Suso",
      20,
      "ZAG",
      35,
      "Argentina"
    ],
    [
      "Juan Rodríguez",
      17,
      "LD",
      32,
      "Argentina"
    ],
    [
      "Moisés Brandán",
      16,
      "LE",
      26,
      "Argentina"
    ],
    [
      "Juan Infante",
      32,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Martín Benítez",
      7,
      "VOL",
      32,
      "Argentina"
    ],
    [
      "Ezequiel Ham",
      8,
      "MC",
      32,
      "Syria"
    ],
    [
      "Renzo Tesuri",
      11,
      "MEI",
      30,
      "Argentina"
    ],
    [
      "Tomás Jung",
      4,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Leonel Vega",
      19,
      "VOL",
      22,
      "Argentina"
    ],
    [
      "Mauro Carrizo",
      34,
      "MEI",
      20,
      "Argentina"
    ],
    [
      "Lautaro Godoy",
      31,
      "MC",
      23,
      "Argentina"
    ],
    [
      "Leandro Díaz",
      9,
      "ATA",
      34,
      "Argentina"
    ],
    [
      "Pedro Canelo",
      14,
      "PE",
      34,
      "Argentina"
    ],
    [
      "Ramiro Ruiz Rodriguez",
      18,
      "PD",
      26,
      "Argentina"
    ],
    [
      "Nicolás Laméndola",
      23,
      "ATA",
      28,
      "Argentina"
    ],
    [
      "Facundo Pimienta",
      22,
      "PD",
      23,
      "Argentina"
    ],
    [
      "Carlos Abeldano",
      35,
      "PE",
      21,
      "Argentina"
    ]
  ],
  "platense": [
    [
      "Brian Bustos",
      1,
      "GOL",
      30,
      "Argentina"
    ],
    [
      "Nicolás Sumavil",
      22,
      "GOL",
      27,
      "Argentina"
    ],
    [
      "Juan Pablo Cozzani",
      30,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Tomas Silva",
      3,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Eugenio Raggio",
      6,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Fabricio Gabriel López",
      8,
      "LE",
      24,
      "Argentina"
    ],
    [
      "Ignacio Vázquez",
      13,
      "LD",
      29,
      "Argentina"
    ],
    [
      "Juan Ignacio Saborido",
      25,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Gonzalo Goñi",
      42,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Celías Ingenthron",
      38,
      "LE",
      18,
      "Argentina"
    ],
    [
      "Agustín Maglione",
      44,
      "ZAG",
      20,
      "Argentina"
    ],
    [
      "Ivan Gomez",
      5,
      "VOL",
      29,
      "Argentina"
    ],
    [
      "Franco Zapiola",
      10,
      "MC",
      25,
      "Argentina"
    ],
    [
      "Felipe Bussio",
      17,
      "MEI",
      22,
      "Argentina"
    ],
    [
      "Franco Minerva",
      29,
      "MC",
      20,
      "Argentina"
    ],
    [
      "Demian Troya",
      35,
      "VOL",
      21,
      "Argentina"
    ],
    [
      "Agustín Funes",
      48,
      "MEI",
      22,
      "Argentina"
    ],
    [
      "Santiago Agustin Bouhet",
      49,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Nico López",
      11,
      "ATA",
      33,
      "Uruguai"
    ],
    [
      "Guido Mainero",
      7,
      "PE",
      31,
      "Argentina"
    ],
    [
      "Augusto Lotti",
      21,
      "PD",
      30,
      "Argentina"
    ],
    [
      "Bautista Merlini",
      18,
      "ATA",
      31,
      "Argentina"
    ],
    [
      "Luciano Giménez",
      20,
      "PD",
      26,
      "Argentina"
    ],
    [
      "Pablo Thomaz",
      26,
      "PE",
      27,
      "Brasil"
    ]
  ],
  "tigre": [
    [
      "Luka Fuster",
      1,
      "GOL",
      20,
      "Argentina"
    ],
    [
      "Felipe Zenobio",
      12,
      "GOL",
      26,
      "Argentina"
    ],
    [
      "Máximo Leguizamón",
      13,
      "GOL",
      19,
      "Argentina"
    ],
    [
      "Valentin Moreno",
      4,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Federico Álvarez",
      24,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Angelo Marchese",
      15,
      "LE",
      22,
      "Argentina"
    ],
    [
      "Joaquín Laso",
      2,
      "LD",
      36,
      "Argentina"
    ],
    [
      "Juan Villalba",
      32,
      "ZAG",
      20,
      "Argentina"
    ],
    [
      "Ramón Arias",
      42,
      "LD",
      34,
      "Uruguai"
    ],
    [
      "Luciano Minniti",
      40,
      "LE",
      21,
      "Argentina"
    ],
    [
      "Bautista Feversani",
      37,
      "ZAG",
      18,
      "Argentina"
    ],
    [
      "Hector Garay",
      8,
      "VOL",
      27,
      "Argentina"
    ],
    [
      "Sebastián Medina",
      21,
      "MC",
      26,
      "Argentina"
    ],
    [
      "Nicolás Dubersarsky",
      16,
      "MEI",
      22,
      "Argentina"
    ],
    [
      "Gonzalo Martínez",
      28,
      "MC",
      33,
      "Argentina"
    ],
    [
      "Santiago González",
      27,
      "VOL",
      23,
      "Argentina"
    ],
    [
      "Nicolás Afonso",
      34,
      "MEI",
      19,
      "Argentina"
    ],
    [
      "Lucian Carracedo",
      36,
      "MC",
      20,
      "Argentina"
    ],
    [
      "Alfio Oviedo",
      19,
      "ATA",
      31,
      "Paraguai"
    ],
    [
      "Ian Subiabre",
      25,
      "PE",
      19,
      "Argentina"
    ],
    [
      "Mauro Méndez",
      33,
      "PD",
      27,
      "Uruguai"
    ],
    [
      "Jerónimo Domina",
      30,
      "ATA",
      21,
      "Argentina"
    ],
    [
      "Jordan Lautaro Andrusisen",
      35,
      "PD",
      24,
      "Argentina"
    ],
    [
      "Benjamín Figueredo",
      43,
      "PE",
      19,
      "Argentina"
    ]
  ],
  "central_cordoba_sde": [
    [
      "Javier Vallejos",
      25,
      "GOL",
      23,
      "Argentina"
    ],
    [
      "Máximo Álvarez",
      12,
      "GOL",
      24,
      "Brasil"
    ],
    [
      "Matias Vera",
      22,
      "GOL",
      20,
      "Paraguai"
    ],
    [
      "Alejandro Maciel",
      2,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Leonardo Marchi",
      3,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Facundo Mansilla",
      6,
      "LE",
      27,
      "Argentina"
    ],
    [
      "Felipe Aguilar",
      21,
      "LD",
      33,
      "Colômbia"
    ],
    [
      "Dario Cáceres",
      23,
      "ZAG",
      28,
      "Paraguai"
    ],
    [
      "Fernando Martínez",
      20,
      "LD",
      26,
      "Argentina"
    ],
    [
      "José Goméz",
      13,
      "LE",
      26,
      "Argentina"
    ],
    [
      "Yuri Casermeiro",
      17,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Fernando Juárez",
      8,
      "VOL",
      28,
      "Argentina"
    ],
    [
      "Marco Iacobellis",
      10,
      "MC",
      27,
      "Argentina"
    ],
    [
      "Thiago Cravero",
      5,
      "MEI",
      24,
      "Argentina"
    ],
    [
      "Federico Rodriguez",
      30,
      "MC",
      18,
      "Argentina"
    ],
    [
      "Iván Ignacio Ávila Vega",
      31,
      "VOL",
      24,
      "Brasil"
    ],
    [
      "Juan Cardozo",
      55,
      "MEI",
      22,
      "Paraguai"
    ],
    [
      "Horacio Tijanovich",
      11,
      "ATA",
      30,
      "Argentina"
    ],
    [
      "Diego Barrera",
      7,
      "PE",
      22,
      "Argentina"
    ],
    [
      "Lucas Varaldo",
      9,
      "PD",
      24,
      "Argentina"
    ],
    [
      "Agustín Romero",
      24,
      "ATA",
      18,
      "Argentina"
    ],
    [
      "Lucas González",
      18,
      "PD",
      29,
      "Argentina"
    ],
    [
      "Ezequiel Naya",
      19,
      "PE",
      25,
      "Argentina"
    ],
    [
      "Facundo Alejandro Roldán",
      15,
      "ZAG",
      24,
      "Brasil"
    ]
  ],
  "gimnasia_mza": [
    [
      "César Rigamonti",
      23,
      "GOL",
      39,
      "Argentina"
    ],
    [
      "Lautaro Petruchi",
      31,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Imanol Gonzalez",
      6,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Diego Mondino",
      2,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Juan Franco",
      22,
      "LE",
      34,
      "Paraguai"
    ],
    [
      "Germán Guiffrey",
      16,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Franco Saavedra",
      24,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Martín Úbeda",
      25,
      "LD",
      22,
      "Argentina"
    ],
    [
      "Ezequiel Muñoz",
      4,
      "LE",
      36,
      "Argentina"
    ],
    [
      "Luciano Paredes",
      32,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Matias Vargas",
      8,
      "VOL",
      29,
      "Argentina"
    ],
    [
      "Matías Recalde",
      3,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Nahuel Barboza",
      5,
      "MEI",
      27,
      "Argentina"
    ],
    [
      "Fermín Antonini",
      21,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Tomás Ortiz",
      20,
      "VOL",
      26,
      "Argentina"
    ],
    [
      "Ulises Sánchez",
      15,
      "MEI",
      28,
      "Argentina"
    ],
    [
      "Julián Ceballos",
      19,
      "MC",
      22,
      "Argentina"
    ],
    [
      "Santiago Rodríguez",
      11,
      "ATA",
      29,
      "Argentina"
    ],
    [
      "Nicolás Romano",
      10,
      "PE",
      27,
      "Argentina"
    ],
    [
      "Luciano Cingolani",
      7,
      "PD",
      25,
      "Argentina"
    ],
    [
      "Ignacio Charparin",
      17,
      "ATA",
      27,
      "Argentina"
    ],
    [
      "Brian Andrada",
      33,
      "PD",
      29,
      "Argentina"
    ],
    [
      "Blas Armoa",
      27,
      "PE",
      26,
      "Paraguai"
    ],
    [
      "Esteban Fernández",
      30,
      "VOL",
      24,
      "Argentina"
    ]
  ],
  "deportivo_riestra": [
    [
      "Ignacio Arce",
      1,
      "GOL",
      34,
      "Argentina"
    ],
    [
      "Marino Arzamendia",
      23,
      "GOL",
      28,
      "Paraguai"
    ],
    [
      "Yaison Murillo",
      4,
      "ZAG",
      33,
      "Colômbia"
    ],
    [
      "Eric Tovo",
      3,
      "ZAG",
      34,
      "Argentina"
    ],
    [
      "Pedro Ramirez",
      5,
      "LE",
      26,
      "Argentina"
    ],
    [
      "Ignacio Gariglio",
      6,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Juan Cruz Randazzo",
      19,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Cristian Paz",
      22,
      "LD",
      31,
      "Argentina"
    ],
    [
      "Nicolás Sansotre",
      15,
      "LE",
      33,
      "Argentina"
    ],
    [
      "Rodrigo Gallo",
      13,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Milton Céliz",
      8,
      "VOL",
      34,
      "Argentina"
    ],
    [
      "Brian Sánchez",
      10,
      "MC",
      33,
      "Argentina"
    ],
    [
      "Ángel Almada",
      17,
      "MEI",
      26,
      "Argentina"
    ],
    [
      "Pablo Monje",
      14,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Thiago Lauro",
      20,
      "VOL",
      21,
      "Argentina"
    ],
    [
      "Benjamín Pérez",
      45,
      "MEI",
      20,
      "Argentina"
    ],
    [
      "Gabriel Obredor",
      40,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Alexander Díaz",
      11,
      "ATA",
      26,
      "Argentina"
    ],
    [
      "Nicolás Benegas",
      9,
      "PE",
      30,
      "Argentina"
    ],
    [
      "Tomás González",
      21,
      "PD",
      23,
      "Argentina"
    ],
    [
      "Miguel Graneros",
      29,
      "ATA",
      30,
      "Argentina"
    ],
    [
      "Ángel Stringa",
      35,
      "PD",
      30,
      "Argentina"
    ],
    [
      "Mauro Smarra",
      31,
      "PE",
      27,
      "Argentina"
    ],
    [
      "Manuel Aiello",
      2,
      "ZAG",
      22,
      "Argentina"
    ]
  ],
  "barracas_central": [
    [
      "Juan Espínola",
      1,
      "GOL",
      32,
      "Paraguai"
    ],
    [
      "Marcelo Miño",
      30,
      "GOL",
      29,
      "Argentina"
    ],
    [
      "Juan Insúa",
      38,
      "GOL",
      21,
      "Argentina"
    ],
    [
      "Rodrigo Insúa",
      6,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Nicolás Capraro",
      2,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Rafael Barrios",
      13,
      "LE",
      33,
      "Argentina"
    ],
    [
      "Yonatthan Rak",
      15,
      "LD",
      33,
      "Uruguai"
    ],
    [
      "Elías Pereyra",
      17,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Kevin Jappert",
      14,
      "LD",
      22,
      "Argentina"
    ],
    [
      "Damián Martínez",
      4,
      "LE",
      36,
      "Argentina"
    ],
    [
      "Nicolás De Martini",
      31,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Iván Tapia",
      10,
      "VOL",
      28,
      "Argentina"
    ],
    [
      "Tomás Porra",
      8,
      "MC",
      22,
      "Argentina"
    ],
    [
      "Yeison Gordillo",
      25,
      "MEI",
      34,
      "Colômbia"
    ],
    [
      "Enzo Taborda",
      24,
      "MC",
      21,
      "Argentina"
    ],
    [
      "Manuel Duarte",
      18,
      "VOL",
      25,
      "Argentina"
    ],
    [
      "Iván Guaraz",
      16,
      "MEI",
      21,
      "Argentina"
    ],
    [
      "Dardo Miloc",
      5,
      "MC",
      36,
      "Argentina"
    ],
    [
      "Javier Morales",
      9,
      "ATA",
      23,
      "Argentina"
    ],
    [
      "Norberto Briasco",
      11,
      "PE",
      30,
      "Armênia"
    ],
    [
      "Juan Ignacio Barbieri",
      7,
      "PD",
      30,
      "Argentina"
    ],
    [
      "Jhonatan Candia",
      20,
      "ATA",
      31,
      "Uruguai"
    ],
    [
      "Wilfredo Rivera",
      23,
      "PD",
      23,
      "Puerto Rico"
    ],
    [
      "Valentino Gandín",
      22,
      "PE",
      19,
      "Argentina"
    ]
  ],
  "sarmiento_junin": [
    [
      "Iván Arboleda",
      1,
      "GOL",
      30,
      "Colômbia"
    ],
    [
      "Thyago Ayala",
      12,
      "GOL",
      25,
      "Argentina"
    ],
    [
      "Lucas Suarez",
      3,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Gastón Arturia",
      6,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Juan Manuel Cabrera",
      4,
      "LE",
      26,
      "Argentina"
    ],
    [
      "Jhon Rentería",
      10,
      "LD",
      20,
      "Colômbia"
    ],
    [
      "Ulises Giménez",
      20,
      "ZAG",
      20,
      "Argentina"
    ],
    [
      "Jeremías Vallejos",
      17,
      "LD",
      23,
      "Argentina"
    ],
    [
      "Juan Insaurralde",
      2,
      "LE",
      42,
      "Argentina"
    ],
    [
      "Thiago Santamaría",
      29,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Manuel Garcia",
      5,
      "VOL",
      27,
      "Argentina"
    ],
    [
      "Mauricio Martínez",
      16,
      "MC",
      33,
      "Argentina"
    ],
    [
      "Agustín Nadruz",
      7,
      "MEI",
      30,
      "Uruguai"
    ],
    [
      "Cristian Zabala",
      15,
      "MC",
      28,
      "Argentina"
    ],
    [
      "Carlos Villalba",
      25,
      "VOL",
      28,
      "Argentina"
    ],
    [
      "Julian Contrera",
      19,
      "MEI",
      23,
      "Argentina"
    ],
    [
      "Osmar Giménez",
      18,
      "MC",
      19,
      "Paraguai"
    ],
    [
      "Santiago Salle",
      8,
      "ATA",
      22,
      "Argentina"
    ],
    [
      "Jonathan Herrera",
      24,
      "PE",
      35,
      "Argentina"
    ],
    [
      "Gastón González",
      22,
      "PD",
      25,
      "Argentina"
    ],
    [
      "Diego Churín",
      9,
      "ATA",
      37,
      "Argentina"
    ],
    [
      "Pablo Magnin",
      11,
      "PD",
      36,
      "Argentina"
    ],
    [
      "Junior Marabel",
      27,
      "PE",
      28,
      "Paraguai"
    ],
    [
      "Julián Mavilla",
      21,
      "VOL",
      26,
      "Argentina"
    ]
  ],
  "deportivo_madryn": [
    [
      "Mauricio Nievas",
      1,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Matias Montero",
      2,
      "GOL",
      29,
      "Argentina"
    ],
    [
      "Roberto Leon",
      3,
      "GOL",
      25,
      "Argentina"
    ],
    [
      "Diego Martínez",
      4,
      "ZAG",
      34,
      "Argentina"
    ],
    [
      "Lucas Diarte",
      5,
      "ZAG",
      33,
      "Argentina"
    ],
    [
      "Alex Cossi",
      6,
      "LE",
      28,
      "Argentina"
    ],
    [
      "Víctor Cabrera",
      7,
      "LD",
      33,
      "Argentina"
    ],
    [
      "Nicolás Ortíz",
      8,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Alejandro Gutiérrez",
      9,
      "LD",
      31,
      "Colômbia"
    ],
    [
      "Franco Godoy",
      10,
      "LE",
      26,
      "Argentina"
    ],
    [
      "Fernando Bersano",
      11,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Marcelo Meli",
      12,
      "VOL",
      34,
      "Argentina"
    ],
    [
      "Facundo Ospitaleche",
      13,
      "MC",
      30,
      "Uruguai"
    ],
    [
      "Nazareno Solis",
      14,
      "MEI",
      32,
      "Argentina"
    ],
    [
      "Federico Recalde",
      15,
      "MC",
      30,
      "Argentina"
    ],
    [
      "Gabriel Gudiño",
      16,
      "VOL",
      34,
      "Argentina"
    ],
    [
      "Camilo Machado",
      17,
      "MEI",
      27,
      "Colômbia"
    ],
    [
      "Álvaro Dionisio",
      18,
      "MC",
      28,
      "Argentina"
    ],
    [
      "Leonardo Marinucci",
      19,
      "ATA",
      33,
      "Argentina"
    ],
    [
      "Ezequiel Montagna",
      20,
      "PE",
      32,
      "Argentina"
    ],
    [
      "Nicolás Servetto",
      21,
      "PD",
      30,
      "Argentina"
    ],
    [
      "Juan Peinipil",
      22,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Yamil García",
      23,
      "PD",
      25,
      "Argentina"
    ],
    [
      "Luis Silba",
      24,
      "PE",
      36,
      "Argentina"
    ]
  ],
  "agropecuario": [
    [
      "Federico Montiel",
      12,
      "GOL",
      24,
      "Argentina"
    ],
    [
      "Luciano Acosta",
      1,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Alan Pérez",
      2,
      "ZAG",
      35,
      "Argentina"
    ],
    [
      "Alan Aguirre",
      3,
      "ZAG",
      33,
      "Argentina"
    ],
    [
      "Matías Molina",
      4,
      "LE",
      32,
      "Argentina"
    ],
    [
      "Milton Gonzalo Ramos",
      5,
      "LD",
      32,
      "Argentina"
    ],
    [
      "Tomas Lecanda",
      6,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Facundo Sanchez",
      7,
      "LD",
      23,
      "Argentina"
    ],
    [
      "Natanael Pereyra",
      8,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Rodrigo Castro",
      9,
      "MC",
      33,
      "Argentina"
    ],
    [
      "Santiago Gallucci",
      10,
      "MEI",
      35,
      "Argentina"
    ],
    [
      "Jorge Valdez",
      11,
      "MC",
      32,
      "Argentina"
    ],
    [
      "Antonio Napolitano",
      13,
      "VOL",
      27,
      "Argentina"
    ],
    [
      "Rodrigo Mosqueira",
      14,
      "MEI",
      31,
      "Argentina"
    ],
    [
      "Marcos Benítez",
      15,
      "ATA",
      25,
      "Argentina"
    ],
    [
      "Carlos Auzqui",
      16,
      "PE",
      35,
      "Argentina"
    ],
    [
      "Oscar Belinetz",
      17,
      "PD",
      32,
      "Argentina"
    ],
    [
      "Brian Blando",
      18,
      "ATA",
      31,
      "Argentina"
    ],
    [
      "Diego Vasquez",
      19,
      "PD",
      26,
      "Argentina"
    ]
  ],
  "aldosivi": [
    [
      "Ignacio Chicco",
      23,
      "GOL",
      30,
      "Argentina"
    ],
    [
      "Sebastian Moyano",
      17,
      "GOL",
      36,
      "Argentina"
    ],
    [
      "Rodrigo González",
      4,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Guillermo Enrique",
      2,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Lucas Rodríguez",
      18,
      "LE",
      33,
      "Argentina"
    ],
    [
      "Néstor Breitenbruch",
      25,
      "LD",
      31,
      "Argentina"
    ],
    [
      "Braian Cufré",
      13,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Elías López",
      14,
      "LD",
      26,
      "Argentina"
    ],
    [
      "Nicolás Linares",
      5,
      "VOL",
      30,
      "Argentina"
    ],
    [
      "Federico Acevedo",
      1,
      "MC",
      33,
      "Uruguai"
    ],
    [
      "Francisco Perruzzi",
      15,
      "MEI",
      25,
      "Argentina"
    ],
    [
      "Nicolás Gaitán",
      10,
      "MC",
      38,
      "Argentina"
    ],
    [
      "Roberto Bochi",
      3,
      "VOL",
      39,
      "Argentina"
    ],
    [
      "Lucas Castro",
      19,
      "MEI",
      37,
      "Argentina"
    ],
    [
      "Nicolás Cordero",
      9,
      "ATA",
      27,
      "Argentina"
    ],
    [
      "Emanuel Guzmán",
      7,
      "PE",
      27,
      "Argentina"
    ],
    [
      "Andrés Chávez",
      6,
      "PD",
      35,
      "Argentina"
    ],
    [
      "Alan Sosa",
      22,
      "ATA",
      23,
      "Argentina"
    ],
    [
      "Matias Godoy",
      21,
      "PD",
      24,
      "Argentina"
    ]
  ],
  "almirante_brown": [
    [
      "Bruno Galván",
      1,
      "GOL",
      32,
      "Argentina"
    ],
    [
      "Augusto Bottini",
      2,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Santiago Villalba",
      19,
      "ZAG",
      22,
      "Argentina"
    ],
    [
      "Leonardo Jara",
      3,
      "ZAG",
      35,
      "Argentina"
    ],
    [
      "Máximo Levi",
      4,
      "LE",
      30,
      "Argentina"
    ],
    [
      "Ulises Abreliano",
      5,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Ramiro Fernández",
      6,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Tomás Villoldo",
      7,
      "LD",
      31,
      "Argentina"
    ],
    [
      "Joaquin Ibañez",
      8,
      "VOL",
      30,
      "Argentina"
    ],
    [
      "Facundo Quignón",
      9,
      "MC",
      33,
      "Argentina"
    ],
    [
      "Gaston Moreyra",
      10,
      "MEI",
      27,
      "Argentina"
    ],
    [
      "Gabriel Altamirano",
      11,
      "MC",
      25,
      "Argentina"
    ],
    [
      "Leandro Iglesias",
      12,
      "VOL",
      25,
      "Argentina"
    ],
    [
      "Pedro Velurtas",
      13,
      "MEI",
      25,
      "Argentina"
    ],
    [
      "Julián López",
      14,
      "ATA",
      29,
      "Argentina"
    ],
    [
      "Facundo Garcia",
      15,
      "PE",
      21,
      "Argentina"
    ],
    [
      "Gonzalo Flores",
      16,
      "PD",
      24,
      "Argentina"
    ],
    [
      "Tobías Zarate",
      17,
      "ATA",
      26,
      "Argentina"
    ],
    [
      "Matías Belloso",
      18,
      "PD",
      26,
      "Argentina"
    ]
  ],
  "all_boys": [
    [
      "Nicolás Carrizo",
      1,
      "GOL",
      35,
      "Argentina"
    ],
    [
      "Juan Pablo Noce",
      12,
      "GOL",
      29,
      "Argentina"
    ],
    [
      "Emiliano Purita",
      4,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Franco Quiroz",
      3,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Alejo Tabares",
      6,
      "LE",
      25,
      "Argentina"
    ],
    [
      "Ivan Zafarana",
      2,
      "LD",
      31,
      "Argentina"
    ],
    [
      "Maximiliano Coronel",
      13,
      "ZAG",
      37,
      "Argentina"
    ],
    [
      "Yago De Vito",
      5,
      "LD",
      25,
      "Argentina"
    ],
    [
      "Matías Rodríguez",
      11,
      "VOL",
      33,
      "Argentina"
    ],
    [
      "Gustavo Turraca",
      7,
      "MC",
      30,
      "Argentina"
    ],
    [
      "Thiago Calone",
      8,
      "MEI",
      25,
      "Argentina"
    ],
    [
      "Alexis Melo",
      9,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Santiago Caseres",
      15,
      "VOL",
      22,
      "Argentina"
    ],
    [
      "Ignacio Palacio",
      16,
      "MEI",
      26,
      "Argentina"
    ],
    [
      "Bruno Medina",
      10,
      "ATA",
      27,
      "Argentina"
    ],
    [
      "Luciano Leguizamón",
      14,
      "PE",
      19,
      "Argentina"
    ],
    [
      "Cristo Lozada Echenique",
      19,
      "PD",
      24,
      "Argentina"
    ],
    [
      "Lucas Cano",
      17,
      "ATA",
      31,
      "Argentina"
    ],
    [
      "Matías Nouet",
      18,
      "PD",
      33,
      "Argentina"
    ]
  ],
  "almagro": [
    [
      "Emiliano Gonzalez",
      1,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Sebastián Anchoverri",
      2,
      "GOL",
      35,
      "Argentina"
    ],
    [
      "Matías Cortave",
      3,
      "ZAG",
      34,
      "Argentina"
    ],
    [
      "Gonzalo Asis",
      4,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Enzo Silcan",
      5,
      "LE",
      26,
      "Argentina"
    ],
    [
      "Nicolás Tolosa",
      11,
      "LD",
      25,
      "Argentina"
    ],
    [
      "Joaquín Flores",
      15,
      "ZAG",
      20,
      "Argentina"
    ],
    [
      "Santiago Chamorro",
      13,
      "LD",
      24,
      "Argentina"
    ],
    [
      "Julián Marchioni",
      6,
      "VOL",
      33,
      "Argentina"
    ],
    [
      "Julián Vitale",
      7,
      "MC",
      31,
      "Argentina"
    ],
    [
      "Franco Bustamante",
      10,
      "MEI",
      27,
      "Argentina"
    ],
    [
      "Tobias Macies",
      17,
      "MC",
      26,
      "Argentina"
    ],
    [
      "Joel Orlando",
      20,
      "VOL",
      21,
      "Argentina"
    ],
    [
      "Matias Laba",
      8,
      "MEI",
      35,
      "Argentina"
    ],
    [
      "Enzo Martínez",
      9,
      "ATA",
      30,
      "Argentina"
    ],
    [
      "Thiago López",
      19,
      "PE",
      22,
      "Argentina"
    ],
    [
      "Claudio Salto",
      12,
      "PD",
      31,
      "Argentina"
    ],
    [
      "Facundo De La Vega",
      14,
      "ATA",
      23,
      "Argentina"
    ],
    [
      "Tiziano Dornell",
      16,
      "PD",
      21,
      "Argentina"
    ]
  ],
  "central_norte_salta": [
    [
      "Enzo Vázquez",
      1,
      "GOL",
      26,
      "Argentina"
    ],
    [
      "Joaquin Hass",
      12,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Arián Pucheta",
      6,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Leonardo Felissia",
      3,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Elías Calderón",
      2,
      "LE",
      25,
      "Argentina"
    ],
    [
      "Pablo Rosales",
      15,
      "LD",
      34,
      "Argentina"
    ],
    [
      "Joaquín Vaquero",
      14,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Ramiro Enríquez",
      13,
      "LD",
      22,
      "Argentina"
    ],
    [
      "Matías Villareal",
      5,
      "VOL",
      34,
      "Argentina"
    ],
    [
      "Gianluca Mancuso",
      8,
      "MC",
      28,
      "Argentina"
    ],
    [
      "Agustín Lamosa",
      4,
      "MEI",
      25,
      "Argentina"
    ],
    [
      "Matías Moravec",
      7,
      "MC",
      25,
      "Argentina"
    ],
    [
      "Pedro Sanz",
      11,
      "VOL",
      26,
      "Argentina"
    ],
    [
      "Maximiliano Alvez",
      18,
      "MEI",
      23,
      "Argentina"
    ],
    [
      "Joaquin Mateo",
      10,
      "ATA",
      29,
      "Argentina"
    ],
    [
      "Francisco Borda",
      9,
      "PE",
      25,
      "Argentina"
    ],
    [
      "Franco Vedoya",
      19,
      "PD",
      25,
      "Argentina"
    ],
    [
      "Sergio Quiroga",
      16,
      "ATA",
      32,
      "Argentina"
    ],
    [
      "Patricio Vidal",
      17,
      "PD",
      34,
      "Argentina"
    ]
  ],
  "chaco_for_ever": [
    [
      "Eduardo Garcete",
      1,
      "GOL",
      27,
      "Argentina"
    ],
    [
      "Gastón Canuto",
      2,
      "GOL",
      38,
      "Argentina"
    ],
    [
      "David Valdez",
      3,
      "ZAG",
      33,
      "Argentina"
    ],
    [
      "Lucas Pruzzo",
      4,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Jorge Zules",
      5,
      "LE",
      35,
      "Colômbia"
    ],
    [
      "Alan Luque",
      6,
      "LD",
      27,
      "Argentina"
    ],
    [
      "Ricardo Garay",
      7,
      "ZAG",
      29,
      "Paraguai"
    ],
    [
      "Bahiano Garcia",
      8,
      "LD",
      26,
      "Argentina"
    ],
    [
      "Federico Moreno",
      9,
      "VOL",
      23,
      "Argentina"
    ],
    [
      "Juan Carrizo",
      10,
      "MC",
      26,
      "Argentina"
    ],
    [
      "Brian Guerra",
      11,
      "MEI",
      30,
      "Argentina"
    ],
    [
      "Enzo Gaggi",
      12,
      "MC",
      28,
      "Argentina"
    ],
    [
      "Andrés Lioi",
      13,
      "VOL",
      29,
      "Argentina"
    ],
    [
      "Brian Nievas",
      14,
      "MEI",
      28,
      "Argentina"
    ],
    [
      "Lisandro Alfonso",
      19,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Mauricio Tévez",
      15,
      "PE",
      30,
      "Argentina"
    ],
    [
      "Leandro Fernandez",
      16,
      "PD",
      31,
      "Argentina"
    ],
    [
      "Juan Cruz Cerrudo",
      17,
      "ATA",
      22,
      "Argentina"
    ],
    [
      "Matías Romero",
      18,
      "PD",
      32,
      "Argentina"
    ]
  ],
  "mitre_sde": [
    [
      "Gastón Unrein",
      12,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Joaquín Ledesma",
      1,
      "GOL",
      37,
      "Argentina"
    ],
    [
      "Daniel Abello",
      6,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Pablo Minissale",
      2,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Luciano Correa",
      3,
      "LE",
      24,
      "Argentina"
    ],
    [
      "Brian Mieres",
      14,
      "LD",
      31,
      "Argentina"
    ],
    [
      "Maximiliano Romero",
      13,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Mateo Maldonado",
      17,
      "LD",
      21,
      "Argentina"
    ],
    [
      "Ramiro Josue Centurion",
      4,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Mateo Montenegro",
      8,
      "MC",
      28,
      "Argentina"
    ],
    [
      "Santiago Rosales",
      10,
      "MEI",
      18,
      "Costa Rica"
    ],
    [
      "Agustín Ramírez",
      7,
      "MC",
      26,
      "Argentina"
    ],
    [
      "Matías Ferrari",
      5,
      "VOL",
      30,
      "Argentina"
    ],
    [
      "Alan López",
      18,
      "MEI",
      24,
      "Argentina"
    ],
    [
      "Marcos Machado",
      9,
      "ATA",
      25,
      "Argentina"
    ],
    [
      "Rodrigo González",
      11,
      "PE",
      26,
      "Argentina"
    ],
    [
      "Enzo Avaro",
      19,
      "PD",
      27,
      "Argentina"
    ],
    [
      "Lautaro Ezequiel Mendoza",
      16,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Máximo Burgos Torres",
      15,
      "PD",
      24,
      "Argentina"
    ]
  ],
  "ferro_carril_oeste": [
    [
      "Lucas Ruiz",
      12,
      "GOL",
      24,
      "Argentina"
    ],
    [
      "Fernando Monetti",
      1,
      "GOL",
      37,
      "Argentina"
    ],
    [
      "Gustavo Canto",
      6,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Nazareno Kihm",
      4,
      "ZAG",
      21,
      "Argentina"
    ],
    [
      "Fernando Torrent",
      18,
      "LE",
      35,
      "Argentina"
    ],
    [
      "Sebastian Corda",
      14,
      "LD",
      31,
      "Argentina"
    ],
    [
      "Misael Taron",
      13,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Juan Orellana",
      2,
      "LD",
      29,
      "Argentina"
    ],
    [
      "Emiliano Ozuna",
      3,
      "VOL",
      30,
      "Argentina"
    ],
    [
      "Matías Kabalin",
      8,
      "MC",
      28,
      "Argentina"
    ],
    [
      "Felipe Obradovich",
      5,
      "MEI",
      20,
      "Argentina"
    ],
    [
      "Laureano Marra",
      20,
      "MC",
      23,
      "Argentina"
    ],
    [
      "Gonzalo Castellani",
      16,
      "VOL",
      39,
      "Argentina"
    ],
    [
      "Santiago García",
      7,
      "MEI",
      24,
      "Argentina"
    ],
    [
      "Ángel González",
      9,
      "ATA",
      32,
      "Argentina"
    ],
    [
      "Lautaro Parisi",
      10,
      "PE",
      32,
      "Argentina"
    ],
    [
      "Jonathan Menéndez",
      19,
      "PD",
      32,
      "Argentina"
    ],
    [
      "Franco Garcia",
      17,
      "ATA",
      28,
      "Uruguai"
    ],
    [
      "Emanuel Dening",
      11,
      "PD",
      38,
      "Argentina"
    ]
  ],
  "gimnasia_jujuy": [
    [
      "Matías Ramos Mingo",
      1,
      "GOL",
      26,
      "Argentina"
    ],
    [
      "Milton Álvarez",
      2,
      "GOL",
      37,
      "Argentina"
    ],
    [
      "Diego Lopez",
      3,
      "ZAG",
      34,
      "Argentina"
    ],
    [
      "Jesús Endrizzi",
      4,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Héctor Varela",
      5,
      "LE",
      29,
      "Argentina"
    ],
    [
      "Delfor Minervino",
      6,
      "LD",
      30,
      "Argentina"
    ],
    [
      "Juan Pablo Córdoba",
      7,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Franco Camargo",
      8,
      "LD",
      26,
      "Argentina"
    ],
    [
      "Claudio Pombo",
      9,
      "VOL",
      32,
      "Argentina"
    ],
    [
      "Agustín Alonso",
      10,
      "MC",
      25,
      "Argentina"
    ],
    [
      "Francisco Maidana",
      11,
      "MEI",
      25,
      "Argentina"
    ],
    [
      "Federico Paradela",
      12,
      "MC",
      25,
      "Argentina"
    ],
    [
      "Héctor Zapatiel",
      13,
      "VOL",
      22,
      "Argentina"
    ],
    [
      "Pablo Toledo",
      14,
      "MEI",
      21,
      "Argentina"
    ],
    [
      "Francisco Molina",
      15,
      "ATA",
      28,
      "Argentina"
    ],
    [
      "Maximiliano Casa",
      16,
      "PE",
      33,
      "Argentina"
    ],
    [
      "Juan Franzoni",
      17,
      "PD",
      27,
      "Argentina"
    ],
    [
      "Pablo Argañaraz",
      18,
      "ATA",
      28,
      "Argentina"
    ],
    [
      "Mauro Daniel Cachi",
      19,
      "PD",
      28,
      "Argentina"
    ]
  ],
  "deportivo_moron": [
    [
      "Joaquin Mancuso",
      12,
      "GOL",
      24,
      "Argentina"
    ],
    [
      "Federico Díaz",
      1,
      "GOL",
      34,
      "Argentina"
    ],
    [
      "Brian Salvareschi",
      2,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Emanuel Iñiguez",
      3,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Francisco Flores",
      4,
      "LE",
      24,
      "Argentina"
    ],
    [
      "Emilio Lazza",
      5,
      "LD",
      32,
      "Argentina"
    ],
    [
      "Leonel Ramírez",
      6,
      "ZAG",
      22,
      "Argentina"
    ],
    [
      "Iván Vaquero",
      7,
      "LD",
      23,
      "Argentina"
    ],
    [
      "Maximiliano González",
      8,
      "VOL",
      32,
      "Argentina"
    ],
    [
      "Emiliano Franco",
      9,
      "MC",
      32,
      "Argentina"
    ],
    [
      "Mauro Burruchaga",
      10,
      "MEI",
      28,
      "Argentina"
    ],
    [
      "Elías Contreras",
      11,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Santiago Kubiszyn",
      13,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Tomás Ramírez",
      14,
      "MEI",
      23,
      "Argentina"
    ],
    [
      "Franco Fagúndez",
      15,
      "ATA",
      26,
      "Uruguai"
    ],
    [
      "Franco Toloza",
      16,
      "PE",
      32,
      "Argentina"
    ],
    [
      "Gonzalo Berterame",
      17,
      "PD",
      30,
      "Argentina"
    ],
    [
      "Mateo Levato",
      18,
      "ATA",
      30,
      "Argentina"
    ],
    [
      "Juan Cruz Esquivel",
      19,
      "PD",
      26,
      "Argentina"
    ]
  ],
  "racing_cordoba": [
    [
      "Brian Olivera",
      1,
      "GOL",
      33,
      "Argentina"
    ],
    [
      "Gonzalo Laborda",
      2,
      "GOL",
      31,
      "Argentina"
    ],
    [
      "Lucas Flores",
      3,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Jonathan Bay",
      4,
      "ZAG",
      33,
      "Argentina"
    ],
    [
      "Emanuel Díaz",
      5,
      "LE",
      24,
      "Argentina"
    ],
    [
      "Gabriel Aranda",
      6,
      "LD",
      25,
      "Argentina"
    ],
    [
      "Matías Sánchez",
      7,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Santiago Rinaudo",
      8,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Joaquin Medina",
      16,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Peter Rood Charleus Camara Moragues",
      18,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Geremias Rivilli",
      9,
      "MEI",
      24,
      "Argentina"
    ],
    [
      "Cristian Vega",
      10,
      "MC",
      33,
      "Argentina"
    ],
    [
      "Gaspar Íñiguez",
      11,
      "VOL",
      32,
      "Argentina"
    ],
    [
      "Gaspar Vega",
      12,
      "MEI",
      34,
      "Argentina"
    ],
    [
      "Ricardo Centurion",
      13,
      "ATA",
      33,
      "Argentina"
    ],
    [
      "Ignacio Valsangiacomo",
      14,
      "PE",
      32,
      "Argentina"
    ],
    [
      "Sergio González",
      15,
      "PD",
      31,
      "Argentina"
    ],
    [
      "Facundo Taborda",
      17,
      "ATA",
      25,
      "Argentina"
    ],
    [
      "Agustín Ortíz",
      19,
      "PD",
      27,
      "Chile"
    ]
  ],
  "patronato": [
    [
      "Franco Rivasseau",
      12,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Matías Caballero",
      1,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Juan Salas",
      8,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Franco Meritello",
      6,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Nahuel Genez",
      14,
      "LE",
      23,
      "Argentina"
    ],
    [
      "Juan Barinaga",
      15,
      "LD",
      26,
      "Argentina"
    ],
    [
      "Fernando Moreyra",
      13,
      "ZAG",
      36,
      "Argentina"
    ],
    [
      "Fernando Evangelista",
      2,
      "LD",
      35,
      "Argentina"
    ],
    [
      "Federico Bravo",
      5,
      "VOL",
      33,
      "Argentina"
    ],
    [
      "Brandon Cortés",
      10,
      "MC",
      25,
      "Chile"
    ],
    [
      "Walter Rueda",
      4,
      "MEI",
      29,
      "Argentina"
    ],
    [
      "Valentín Pereyra",
      11,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Santiago Piccioni",
      3,
      "VOL",
      23,
      "Argentina"
    ],
    [
      "Alejo Miró",
      18,
      "MEI",
      21,
      "Argentina"
    ],
    [
      "Franco Soldano",
      7,
      "ATA",
      32,
      "Argentina"
    ],
    [
      "Facundo Heredia",
      9,
      "PE",
      27,
      "Argentina"
    ],
    [
      "Joaquín Barolín",
      16,
      "PD",
      23,
      "Argentina"
    ],
    [
      "Renzo Reynaga",
      19,
      "ATA",
      27,
      "Argentina"
    ],
    [
      "Hernán Rivero",
      17,
      "PD",
      34,
      "Argentina"
    ]
  ],
  "temperley": [
    [
      "Ezequiel Mastriola",
      1,
      "GOL",
      35,
      "Argentina"
    ],
    [
      "Jerónimo Pourtau",
      2,
      "GOL",
      26,
      "Argentina"
    ],
    [
      "Franco Tirotta",
      14,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Nicolás Molina",
      3,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Rodrigo Mazur",
      4,
      "LE",
      34,
      "Argentina"
    ],
    [
      "Pedro Souto",
      5,
      "LD",
      26,
      "Argentina"
    ],
    [
      "Lucas Angelini",
      6,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Iago Iriarte",
      7,
      "LD",
      26,
      "Argentina"
    ],
    [
      "León Trebotic",
      16,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Luciano Nieto",
      8,
      "MC",
      35,
      "Argentina"
    ],
    [
      "Adrián Arregui",
      9,
      "MEI",
      34,
      "Argentina"
    ],
    [
      "Gerónimo Tomasetti",
      10,
      "MC",
      26,
      "Argentina"
    ],
    [
      "Lucas Richarte",
      11,
      "VOL",
      22,
      "Argentina"
    ],
    [
      "Lorenzo Monti Azpiazu",
      12,
      "MEI",
      28,
      "Argentina"
    ],
    [
      "Nicolás Ávalos",
      13,
      "ATA",
      19,
      "Argentina"
    ],
    [
      "Eduardo Melo",
      15,
      "PE",
      30,
      "Argentina"
    ],
    [
      "Marcos Echeverría",
      17,
      "PD",
      23,
      "Argentina"
    ],
    [
      "Oswaldo Pacheco",
      18,
      "ATA",
      24,
      "Colômbia"
    ],
    [
      "Facundo Krüger",
      19,
      "PD",
      26,
      "Argentina"
    ]
  ],
  "quilmes": [
    [
      "Esteban Glellel",
      1,
      "GOL",
      27,
      "Syria"
    ],
    [
      "Joaquín Canadell",
      12,
      "GOL",
      23,
      "Argentina"
    ],
    [
      "Ariel Kippes",
      2,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Thomas Ortega",
      3,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Martín Vallejos",
      4,
      "LE",
      26,
      "Argentina"
    ],
    [
      "Agustín Ortega",
      14,
      "LD",
      21,
      "Argentina"
    ],
    [
      "Agustín Bindella",
      5,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Joaquín Novillo",
      6,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Ulises Vera",
      11,
      "VOL",
      23,
      "Argentina"
    ],
    [
      "Pedro Paredes",
      17,
      "MC",
      21,
      "Argentina"
    ],
    [
      "Ramiro Martinez",
      16,
      "MEI",
      23,
      "Argentina"
    ],
    [
      "Agustín Lavezzi",
      19,
      "MC",
      30,
      "Argentina"
    ],
    [
      "Federico Mazzurco",
      7,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Mateo Rodríguez",
      8,
      "MEI",
      20,
      "Argentina"
    ],
    [
      "Aaron Spetale",
      9,
      "ATA",
      26,
      "Argentina"
    ],
    [
      "Axel Batista",
      10,
      "PE",
      24,
      "Argentina"
    ],
    [
      "Gabriel Vázquez",
      20,
      "PD",
      18,
      "Argentina"
    ],
    [
      "Juan Aimale",
      13,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Julián Méndez",
      15,
      "PD",
      24,
      "Argentina"
    ]
  ],
  "san_martin_sj": [
    [
      "Sebastián Díaz",
      1,
      "GOL",
      23,
      "Argentina"
    ],
    [
      "Federico Bonansea",
      2,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Federico Murillo",
      3,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Mauro Osores",
      4,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Facundo Nadalín",
      5,
      "LE",
      29,
      "Argentina"
    ],
    [
      "Hernán Zuliani",
      6,
      "LD",
      23,
      "Argentina"
    ],
    [
      "Nicolás Paz",
      7,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Lucas Verón",
      8,
      "LD",
      21,
      "Argentina"
    ],
    [
      "Rodrigo Nieva",
      20,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Leonel Álvarez",
      9,
      "MC",
      31,
      "Argentina"
    ],
    [
      "Sebastián González",
      10,
      "MEI",
      23,
      "Equador"
    ],
    [
      "Leonardo Monje",
      11,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Nicolas Pelaitay",
      12,
      "VOL",
      34,
      "Argentina"
    ],
    [
      "Carlo Lattanzio",
      13,
      "MEI",
      29,
      "Argentina"
    ],
    [
      "Franco Coronel",
      14,
      "ATA",
      33,
      "Argentina"
    ],
    [
      "Genaro Rossi",
      15,
      "PE",
      24,
      "Argentina"
    ],
    [
      "Nazareno Funez",
      16,
      "PD",
      25,
      "Argentina"
    ],
    [
      "Bruno Juncos",
      17,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Lautaro Agüero",
      18,
      "PD",
      24,
      "Argentina"
    ]
  ],
  "atlanta": [
    [
      "Francisco Villafañe",
      12,
      "GOL",
      20,
      "Argentina"
    ],
    [
      "Juan Rago",
      1,
      "GOL",
      38,
      "Argentina"
    ],
    [
      "Rodrigo Moreira",
      2,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Leonel Galeano",
      3,
      "ZAG",
      35,
      "Argentina"
    ],
    [
      "Tomás Rojas",
      4,
      "LE",
      24,
      "Argentina"
    ],
    [
      "Martín García",
      5,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Javier Osatchuk",
      6,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Santino Pasini",
      7,
      "LD",
      21,
      "Argentina"
    ],
    [
      "Francisco Romero",
      8,
      "VOL",
      27,
      "Argentina"
    ],
    [
      "Gustavo Mendoza",
      9,
      "MC",
      31,
      "Argentina"
    ],
    [
      "Kevin Benitez",
      10,
      "MEI",
      24,
      "Argentina"
    ],
    [
      "Braian Rivero",
      11,
      "MC",
      30,
      "Argentina"
    ],
    [
      "Tomás Castro Ponce",
      13,
      "VOL",
      25,
      "Argentina"
    ],
    [
      "Alejo Dramisino",
      14,
      "MEI",
      26,
      "Argentina"
    ],
    [
      "Gabriel Tomás Potense",
      18,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Alejandro Quintana",
      15,
      "PE",
      34,
      "Argentina"
    ],
    [
      "Federico Castro",
      16,
      "PD",
      33,
      "Argentina"
    ],
    [
      "Gonzalo Miranda",
      17,
      "ATA",
      21,
      "Argentina"
    ],
    [
      "Lautaro Fedele",
      19,
      "PD",
      25,
      "Argentina"
    ]
  ],
  "colegiales": [
    [
      "Emilio Di Fulvio",
      1,
      "GOL",
      31,
      "Argentina"
    ],
    [
      "Augusto Alcorcel",
      2,
      "GOL",
      26,
      "Argentina"
    ],
    [
      "Emanuel Insúa",
      3,
      "ZAG",
      35,
      "Argentina"
    ],
    [
      "Ezequiel Aguirre",
      4,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Franco Malagueño",
      5,
      "LE",
      28,
      "Argentina"
    ],
    [
      "Facundo Rivero",
      6,
      "LD",
      33,
      "Argentina"
    ],
    [
      "Franco Hanashiro",
      7,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Leo Ortiz",
      8,
      "LD",
      24,
      "Espanha"
    ],
    [
      "Alejo Alan Acevedo",
      16,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Fernando Miranda",
      9,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Enzo Trinidad",
      10,
      "MEI",
      30,
      "Argentina"
    ],
    [
      "Mateo Ramirez",
      11,
      "MC",
      31,
      "Argentina"
    ],
    [
      "Federico Marín",
      12,
      "VOL",
      28,
      "Argentina"
    ],
    [
      "Tomas Almada",
      13,
      "MEI",
      21,
      "Argentina"
    ],
    [
      "Leonardo Gonzalez",
      14,
      "ATA",
      25,
      "Argentina"
    ],
    [
      "Mateo Jose Mamani",
      15,
      "PE",
      24,
      "Argentina"
    ],
    [
      "Lucio Castillo",
      17,
      "PD",
      24,
      "Argentina"
    ],
    [
      "Rodrigo Monserrat",
      18,
      "ATA",
      26,
      "Argentina"
    ],
    [
      "Tomás Perri",
      19,
      "PD",
      18,
      "Argentina"
    ]
  ],
  "ciudad_bolivar": [
    [
      "Agustín Rufinetti",
      1,
      "GOL",
      26,
      "Argentina"
    ],
    [
      "Enzo Álvarez",
      2,
      "GOL",
      26,
      "Argentina"
    ],
    [
      "Nahuel Yeri",
      3,
      "ZAG",
      35,
      "Argentina"
    ],
    [
      "Nicolás Ihitz",
      4,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Elías Martínez",
      5,
      "LE",
      32,
      "Argentina"
    ],
    [
      "Ezequiel Navarro",
      6,
      "LD",
      25,
      "Argentina"
    ],
    [
      "Axel Carrión",
      7,
      "ZAG",
      22,
      "Argentina"
    ],
    [
      "Facundo Mucignat",
      8,
      "LD",
      27,
      "Argentina"
    ],
    [
      "Álex Díaz",
      9,
      "VOL",
      27,
      "Argentina"
    ],
    [
      "Maximiliano Gutiérrez",
      10,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Tobias Fernandez",
      11,
      "MEI",
      25,
      "Argentina"
    ],
    [
      "Brian Quintana",
      12,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Thiago Rodríguez",
      13,
      "VOL",
      22,
      "Argentina"
    ],
    [
      "Agustín Paredes",
      14,
      "MEI",
      25,
      "Argentina"
    ],
    [
      "Elías Romero",
      15,
      "ATA",
      22,
      "Espanha"
    ],
    [
      "Guillermo Sánchez",
      16,
      "PE",
      31,
      "Argentina"
    ],
    [
      "Camilo García",
      17,
      "PD",
      24,
      "Argentina"
    ],
    [
      "Jonathan Maciel",
      18,
      "ATA",
      32,
      "Argentina"
    ],
    [
      "Braian Duarte",
      19,
      "PD",
      27,
      "Argentina"
    ]
  ],
  "atletico_rafaela": [
    [
      "Mayco Bergia",
      1,
      "GOL",
      25,
      "Argentina"
    ],
    [
      "Máximo Spesso",
      2,
      "GOL",
      21,
      "Argentina"
    ],
    [
      "Gabriel Fernández",
      3,
      "ZAG",
      33,
      "Argentina"
    ],
    [
      "Fernando Ponce",
      4,
      "ZAG",
      34,
      "Argentina"
    ],
    [
      "Roque Ramirez",
      5,
      "LE",
      27,
      "Argentina"
    ],
    [
      "Matias Morello",
      6,
      "LD",
      25,
      "Argentina"
    ],
    [
      "Agustín Solveyra",
      7,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Ariel Gonzalez",
      8,
      "LD",
      21,
      "Argentina"
    ],
    [
      "Leonardo Flores",
      9,
      "VOL",
      31,
      "Venezuela"
    ],
    [
      "Nicolás Ramos",
      10,
      "MC",
      21,
      "Uruguai"
    ],
    [
      "Marcos Fernández",
      11,
      "MEI",
      33,
      "Argentina"
    ],
    [
      "Juan Ignacio Cavallaro",
      12,
      "MC",
      32,
      "Argentina"
    ],
    [
      "Esteban Pepino",
      13,
      "VOL",
      18,
      "Argentina"
    ],
    [
      "Federico Jourdan",
      14,
      "MEI",
      35,
      "Argentina"
    ],
    [
      "Matias Pardo",
      15,
      "ATA",
      31,
      "Argentina"
    ],
    [
      "Lucas Albertengo",
      16,
      "PE",
      35,
      "Argentina"
    ],
    [
      "Cristian Esparza",
      17,
      "PD",
      33,
      "Argentina"
    ],
    [
      "Ijiel Protti",
      18,
      "ATA",
      31,
      "Argentina"
    ],
    [
      "Alexis Rodríguez",
      19,
      "PD",
      30,
      "Argentina"
    ]
  ],
  "colon": [
    [
      "Tomás Giménez",
      12,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Tomás Paredes",
      1,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Mauro Peinipil",
      4,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Sebastián Olmedo",
      6,
      "ZAG",
      25,
      "Paraguai"
    ],
    [
      "Nicolás Thaller",
      18,
      "LE",
      28,
      "Argentina"
    ],
    [
      "Facundo Castet",
      16,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Conrado Ibarra",
      19,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Pier Barrios",
      2,
      "LD",
      36,
      "Argentina"
    ],
    [
      "Matías Muñoz",
      5,
      "VOL",
      30,
      "Argentina"
    ],
    [
      "Ignacio Antonio",
      8,
      "MC",
      31,
      "Argentina"
    ],
    [
      "Agustín Toledo",
      15,
      "MEI",
      26,
      "Argentina"
    ],
    [
      "Zahir Yunis",
      3,
      "MC",
      22,
      "Argentina"
    ],
    [
      "Agustín Giménez",
      7,
      "VOL",
      22,
      "Argentina"
    ],
    [
      "Matías Córdoba",
      9,
      "MEI",
      19,
      "Argentina"
    ],
    [
      "Alan Bonansea",
      10,
      "ATA",
      30,
      "Argentina"
    ],
    [
      "Julián Marcioni",
      11,
      "PE",
      28,
      "Argentina"
    ],
    [
      "Dario Sarmiento",
      13,
      "PD",
      23,
      "Argentina"
    ],
    [
      "Ignacio Lagos",
      14,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Valentino Albornoz",
      20,
      "PD",
      24,
      "Argentina"
    ]
  ],
  "chacarita_juniors": [
    [
      "Federico Losas",
      12,
      "GOL",
      24,
      "Argentina"
    ],
    [
      "Enrique Bologna",
      1,
      "GOL",
      44,
      "Argentina"
    ],
    [
      "Nicolás Chaves",
      3,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Tomás Pérez Serra",
      5,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Francisco Facello",
      4,
      "LE",
      23,
      "Argentina"
    ],
    [
      "Nicolás Pantaleone",
      14,
      "LD",
      33,
      "Argentina"
    ],
    [
      "Milton Leyendeker",
      13,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Brian Calderara",
      2,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Álvaro Cuello",
      8,
      "VOL",
      32,
      "Argentina"
    ],
    [
      "Mario Sanabria",
      10,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Maximiliano Meléndez",
      7,
      "MEI",
      22,
      "Argentina"
    ],
    [
      "Miguel Mellado",
      15,
      "MC",
      33,
      "Argentina"
    ],
    [
      "Lucas Bustos",
      16,
      "VOL",
      21,
      "Argentina"
    ],
    [
      "Juan Cuevas",
      18,
      "MEI",
      38,
      "Argentina"
    ],
    [
      "Misael Jaime",
      19,
      "ATA",
      22,
      "Argentina"
    ],
    [
      "Mauricio Cuero",
      6,
      "PE",
      33,
      "Colômbia"
    ],
    [
      "Alexis Dominguez",
      9,
      "PD",
      30,
      "Argentina"
    ],
    [
      "Pablo Ortiz",
      11,
      "ATA",
      19,
      "Argentina"
    ],
    [
      "Lorenzo Brun",
      17,
      "PD",
      21,
      "Argentina"
    ]
  ],
  "estudiantes_riocuarto": [
    [
      "Lucas Bruera",
      1,
      "GOL",
      29,
      "Argentina"
    ],
    [
      "Francisco Gualtieri",
      12,
      "GOL",
      23,
      "Argentina"
    ],
    [
      "Juan Antonini",
      6,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Alejandro Cabrera",
      5,
      "ZAG",
      34,
      "Argentina"
    ],
    [
      "Gonzalo Maffini",
      2,
      "LE",
      33,
      "Argentina"
    ],
    [
      "Matías Ruiz Díaz",
      21,
      "LD",
      30,
      "Argentina"
    ],
    [
      "Fernando Rodríguez",
      23,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Gonzalo Gonzalez",
      14,
      "LD",
      23,
      "Argentina"
    ],
    [
      "Tomás González",
      10,
      "VOL",
      28,
      "Argentina"
    ],
    [
      "Lautaro Cepeha",
      15,
      "MC",
      22,
      "Argentina"
    ],
    [
      "Tomas Escobar Carranza",
      24,
      "MEI",
      24,
      "Argentina"
    ],
    [
      "Felipe Taborda",
      25,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Alexis Maximiliano Devia",
      34,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Francesco Lo Celso",
      40,
      "MEI",
      26,
      "Argentina"
    ],
    [
      "Javier Ferreira",
      9,
      "ATA",
      34,
      "Paraguai"
    ],
    [
      "Lucas González",
      7,
      "PE",
      29,
      "Argentina"
    ],
    [
      "Martín Garnerone",
      11,
      "PD",
      28,
      "Argentina"
    ],
    [
      "Valentin Fenoglio",
      4,
      "ATA",
      23,
      "Argentina"
    ],
    [
      "Yeison Murillo",
      16,
      "PD",
      29,
      "Colômbia"
    ]
  ],
  "los_andes": [
    [
      "Javier Bustillos",
      1,
      "GOL",
      29,
      "Argentina"
    ],
    [
      "Marko Brey",
      2,
      "GOL",
      21,
      "Argentina"
    ],
    [
      "Julian Rodriguez",
      3,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Daniel Franco",
      4,
      "ZAG",
      35,
      "Argentina"
    ],
    [
      "Julián Navas",
      5,
      "LE",
      33,
      "Argentina"
    ],
    [
      "Gabriel Carrasco",
      6,
      "LD",
      29,
      "Argentina"
    ],
    [
      "Nazareno Fernandez Colombo",
      7,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Brian Leizza",
      8,
      "LD",
      26,
      "Argentina"
    ],
    [
      "Cristian Leonel Gallo Hoogland",
      17,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Tomás Agustín Benardoni",
      9,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Franco Rodríguez",
      10,
      "MEI",
      27,
      "Argentina"
    ],
    [
      "Aaron Sandoval",
      11,
      "MC",
      21,
      "Argentina"
    ],
    [
      "Juan Manuel Vazquez",
      12,
      "VOL",
      32,
      "Argentina"
    ],
    [
      "Gabriel Cañete",
      13,
      "MEI",
      27,
      "Argentina"
    ],
    [
      "Tobías Modlin",
      14,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Alexis González",
      15,
      "PE",
      22,
      "Argentina"
    ],
    [
      "Mauricio Asenjo",
      16,
      "PD",
      32,
      "Argentina"
    ],
    [
      "Tomás Blanco",
      18,
      "ATA",
      27,
      "Argentina"
    ],
    [
      "Facundo Echevarría",
      19,
      "PD",
      24,
      "Argentina"
    ]
  ],
  "estudiantes_ba": [
    [
      "Juan Manuel Lungarzo",
      1,
      "GOL",
      34,
      "Argentina"
    ],
    [
      "Rodrigo Fumo",
      2,
      "GOL",
      25,
      "Argentina"
    ],
    [
      "Andrés Berizovsky",
      13,
      "ZAG",
      22,
      "Argentina"
    ],
    [
      "Iván Bonus",
      15,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Jorge Benítez",
      3,
      "LE",
      32,
      "Argentina"
    ],
    [
      "Nicolás Caro",
      4,
      "LD",
      31,
      "Argentina"
    ],
    [
      "Franco Quinteros",
      5,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Facundo Ardiles",
      6,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Rodrigo Melo",
      7,
      "VOL",
      31,
      "Argentina"
    ],
    [
      "Enzo Acosta",
      8,
      "MC",
      30,
      "Argentina"
    ],
    [
      "Santiago Camacho",
      9,
      "MEI",
      29,
      "Argentina"
    ],
    [
      "Juan Sánchez",
      10,
      "MC",
      27,
      "Argentina"
    ],
    [
      "Matías Núñez",
      11,
      "VOL",
      17,
      "Argentina"
    ],
    [
      "Román Rodríguez",
      12,
      "MEI",
      23,
      "Argentina"
    ],
    [
      "Thiago Ocampo",
      14,
      "ATA",
      18,
      "Argentina"
    ],
    [
      "Jorge Correa",
      16,
      "PE",
      33,
      "Argentina"
    ],
    [
      "Darío Rostagno",
      17,
      "PD",
      25,
      "Argentina"
    ],
    [
      "Ezequiel Almirón",
      18,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Ian Vera",
      19,
      "PD",
      22,
      "Argentina"
    ]
  ],
  "defensores_belgrano": [
    [
      "Alexis Nocetti",
      12,
      "GOL",
      26,
      "Argentina"
    ],
    [
      "Alejandro Medina",
      1,
      "GOL",
      40,
      "Argentina"
    ],
    [
      "Ian Pérez",
      3,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Diego Magallanes",
      4,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Patricio Moyano",
      11,
      "LE",
      23,
      "Argentina"
    ],
    [
      "Nehuen Tomas Fuentes",
      13,
      "LD",
      24,
      "Argentina"
    ],
    [
      "Martín Rodríguez",
      2,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Nicolás Morro",
      5,
      "LD",
      29,
      "Argentina"
    ],
    [
      "Juan De Tomasso",
      6,
      "VOL",
      33,
      "Argentina"
    ],
    [
      "Leandro Ciccollni",
      10,
      "MC",
      31,
      "Argentina"
    ],
    [
      "Agustín Benítez",
      8,
      "MEI",
      27,
      "Argentina"
    ],
    [
      "Ignacio Gutiérrez",
      7,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Sergio Sánchez",
      15,
      "VOL",
      25,
      "Argentina"
    ],
    [
      "Diego Garcia",
      18,
      "MEI",
      40,
      "Argentina"
    ],
    [
      "Brian Gomez",
      17,
      "ATA",
      32,
      "Argentina"
    ],
    [
      "Gonzalo Aquilino",
      20,
      "PE",
      26,
      "Argentina"
    ],
    [
      "Francisco Tcherkaski",
      19,
      "PD",
      21,
      "Argentina"
    ],
    [
      "Enzo González",
      9,
      "ATA",
      26,
      "Argentina"
    ],
    [
      "Joaquín Ardáiz",
      14,
      "PD",
      27,
      "Uruguai"
    ]
  ],
  "deportivo_maipu": [
    [
      "Luciano Peraggini",
      1,
      "GOL",
      24,
      "Argentina"
    ],
    [
      "Nahuel Galardi",
      2,
      "GOL",
      24,
      "Argentina"
    ],
    [
      "Juan De La Reta",
      3,
      "ZAG",
      21,
      "Argentina"
    ],
    [
      "Lucas Faggioli",
      4,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Nicolas Fernandez",
      5,
      "LE",
      24,
      "Argentina"
    ],
    [
      "Mateo Ortale",
      6,
      "LD",
      24,
      "Argentina"
    ],
    [
      "Juan Arno",
      7,
      "ZAG",
      22,
      "Argentina"
    ],
    [
      "Agustín Leiva",
      8,
      "LD",
      21,
      "Argentina"
    ],
    [
      "Ian Sambueza",
      9,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Diego Gaitan",
      10,
      "MC",
      21,
      "Argentina"
    ],
    [
      "Brian Orosco",
      11,
      "MEI",
      28,
      "Argentina"
    ],
    [
      "Matías Viguet",
      12,
      "MC",
      28,
      "Argentina"
    ],
    [
      "Juan Pablo Gobetto",
      13,
      "VOL",
      30,
      "Argentina"
    ],
    [
      "Aron Agüero",
      14,
      "MEI",
      24,
      "Argentina"
    ],
    [
      "Lisandro Cabrera",
      15,
      "ATA",
      28,
      "Argentina"
    ],
    [
      "Tomás Silva",
      16,
      "PE",
      25,
      "Argentina"
    ],
    [
      "Juan Cruz Giacone",
      17,
      "PD",
      22,
      "Argentina"
    ],
    [
      "Luca Landriel",
      18,
      "ATA",
      21,
      "Argentina"
    ]
  ],
  "gimnasia_tiro_salta": [
    [
      "Joaquin Papaleo",
      1,
      "GOL",
      32,
      "Argentina"
    ],
    [
      "Santiago Adrián Nogales Gallardo",
      2,
      "GOL",
      24,
      "Argentina"
    ],
    [
      "Juan Oviedo",
      3,
      "ZAG",
      20,
      "Argentina"
    ],
    [
      "Manuel Guanini",
      4,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Juan Galetto",
      5,
      "LE",
      30,
      "Argentina"
    ],
    [
      "Joel Gordillo",
      6,
      "LD",
      20,
      "Argentina"
    ],
    [
      "Gonzalo Soto",
      7,
      "ZAG",
      36,
      "Argentina"
    ],
    [
      "Gabriel Díaz",
      8,
      "LD",
      37,
      "Argentina"
    ],
    [
      "Felipe Karabulut",
      22,
      "VOL",
      18,
      "Argentina"
    ],
    [
      "Rubén Villarreal",
      9,
      "MC",
      35,
      "Argentina"
    ],
    [
      "Jonás Aguirre",
      10,
      "MEI",
      34,
      "Argentina"
    ],
    [
      "Nicolás Rinaldi",
      11,
      "MC",
      33,
      "Argentina"
    ],
    [
      "Walter Montoya",
      12,
      "VOL",
      33,
      "Argentina"
    ],
    [
      "Ivo Chaves",
      13,
      "MEI",
      33,
      "Argentina"
    ],
    [
      "Leandro Contin",
      14,
      "ATA",
      31,
      "Argentina"
    ],
    [
      "Juan Rocca",
      15,
      "PE",
      26,
      "Argentina"
    ],
    [
      "Fabricio Rojas",
      16,
      "PD",
      26,
      "Argentina"
    ],
    [
      "Juan Capano",
      17,
      "ATA",
      23,
      "Argentina"
    ],
    [
      "Camilo Pantoja",
      18,
      "PD",
      22,
      "Argentina"
    ]
  ],
  "cerro_porteno": [
    [
      "Ángel Martínez",
      12,
      "GOL",
      24,
      "Paraguai"
    ],
    [
      "Matias Vera",
      49,
      "GOL",
      20,
      "Paraguai"
    ],
    [
      "Lucas Merolla",
      6,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Alexis Cañete",
      4,
      "ZAG",
      23,
      "Paraguai"
    ],
    [
      "Axel Gómez",
      1,
      "LE",
      17,
      "Paraguai"
    ],
    [
      "Iván Ramírez",
      16,
      "LD",
      32,
      "Paraguai"
    ],
    [
      "Blas Riveros",
      15,
      "ZAG",
      28,
      "Paraguai"
    ],
    [
      "Lucas Quintana",
      14,
      "LD",
      21,
      "Paraguai"
    ],
    [
      "Emilio Ismael Acosta Vera",
      24,
      "LE",
      24,
      "Paraguai"
    ],
    [
      "Marcelo Chaparro",
      35,
      "ZAG",
      19,
      "Paraguai"
    ],
    [
      "Jorge Morel",
      5,
      "VOL",
      28,
      "Paraguai"
    ],
    [
      "Derlis Rodriguez",
      7,
      "MC",
      29,
      "Paraguai"
    ],
    [
      "Fabricio Domínguez",
      2,
      "MEI",
      28,
      "Uruguai"
    ],
    [
      "Álvaro Espínola",
      3,
      "MC",
      18,
      "Paraguai"
    ],
    [
      "Gabriel Aguayo",
      17,
      "VOL",
      21,
      "Paraguai"
    ],
    [
      "Ariel Gamarra",
      18,
      "MEI",
      23,
      "Paraguai"
    ],
    [
      "Ignacio Aliseda",
      31,
      "MC",
      26,
      "Argentina"
    ],
    [
      "Juan Iturbe",
      11,
      "ATA",
      33,
      "Paraguai"
    ],
    [
      "Pablo Vegetti",
      19,
      "PE",
      38,
      "Argentina"
    ],
    [
      "Enzo González",
      33,
      "PD",
      26,
      "Argentina"
    ],
    [
      "Carlos Franco",
      28,
      "ATA",
      18,
      "Paraguai"
    ],
    [
      "Victor Sánchez",
      37,
      "PD",
      24,
      "Espanha"
    ],
    [
      "Freddy Noguera",
      36,
      "PE",
      22,
      "Paraguai"
    ],
    [
      "Cesar Bobadilla",
      32,
      "VOL",
      20,
      "Paraguai"
    ]
  ],
  "tristan_suarez": [
    [
      "Joaquín Mendive",
      1,
      "GOL",
      30,
      "Argentina"
    ],
    [
      "Joaquín Bigo",
      2,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Alejandro Molina",
      3,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Matías Olguín",
      4,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Mauricio Guzmán",
      5,
      "LE",
      27,
      "Argentina"
    ],
    [
      "Diego Mastrángelo",
      6,
      "LD",
      24,
      "Argentina"
    ],
    [
      "Brian Caraballo",
      7,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Nicolás Fernández",
      8,
      "LD",
      31,
      "Argentina"
    ],
    [
      "Tiziano Lionel Noriega",
      17,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Nicolás Sánchez",
      9,
      "MC",
      34,
      "Argentina"
    ],
    [
      "Diego Becker",
      10,
      "MEI",
      29,
      "Argentina"
    ],
    [
      "Francisco Ramírez",
      11,
      "MC",
      26,
      "Argentina"
    ],
    [
      "Nicolás Del Priore",
      12,
      "VOL",
      30,
      "Argentina"
    ],
    [
      "Agustín Baldi",
      13,
      "MEI",
      24,
      "Argentina"
    ],
    [
      "Maximiliano Álvarez",
      14,
      "ATA",
      30,
      "Argentina"
    ],
    [
      "Renzo Conechny",
      15,
      "PE",
      25,
      "Argentina"
    ],
    [
      "Agustin Gallo",
      16,
      "PD",
      27,
      "Argentina"
    ],
    [
      "Jonathan Berón",
      18,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Santiago Magnotta",
      19,
      "PD",
      23,
      "Argentina"
    ]
  ],
  "san_telmo": [
    [
      "Juan Rial",
      1,
      "GOL",
      22,
      "Argentina"
    ],
    [
      "Joaquín Enrico",
      2,
      "GOL",
      25,
      "Argentina"
    ],
    [
      "Aryan Marco Jazbec",
      14,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Martín González",
      3,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Carlos Casas",
      4,
      "LE",
      22,
      "Argentina"
    ],
    [
      "Juan Motroni",
      5,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Lázaro Britez",
      6,
      "ZAG",
      22,
      "Argentina"
    ],
    [
      "Rodrigo Dinocco",
      7,
      "LD",
      24,
      "Argentina"
    ],
    [
      "Alexis Javier Núñez",
      18,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Valentín Tadeo Matlis",
      8,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Patricio Romero",
      9,
      "MEI",
      24,
      "Chile"
    ],
    [
      "Cristian Núñez",
      10,
      "MC",
      26,
      "Paraguai"
    ],
    [
      "Javier Iritier",
      11,
      "VOL",
      32,
      "Argentina"
    ],
    [
      "Matías Ledesma",
      12,
      "MEI",
      22,
      "Argentina"
    ],
    [
      "Joel Gonzalez",
      13,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Facundo Báez",
      15,
      "PE",
      22,
      "Argentina"
    ],
    [
      "Jeronimo Porto",
      16,
      "PD",
      25,
      "Argentina"
    ],
    [
      "Martín Batallini",
      17,
      "ATA",
      35,
      "Argentina"
    ],
    [
      "Gastón Viera",
      19,
      "PD",
      24,
      "Argentina"
    ]
  ],
  "midland": [
    [
      "Mauro Leguiza",
      1,
      "GOL",
      33,
      "Argentina"
    ],
    [
      "Lucas Escobar",
      2,
      "GOL",
      24,
      "Argentina"
    ],
    [
      "Luciano Recalde",
      3,
      "ZAG",
      31,
      "Argentina"
    ],
    [
      "Emilio Porro",
      4,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Pablo Casarico",
      5,
      "LE",
      25,
      "Argentina"
    ],
    [
      "Isaías Andrada",
      6,
      "LD",
      23,
      "Argentina"
    ],
    [
      "Bautista Lamosa",
      7,
      "ZAG",
      22,
      "Argentina"
    ],
    [
      "Mirko Olavarría",
      8,
      "LD",
      22,
      "Argentina"
    ],
    [
      "Matías Flores",
      9,
      "VOL",
      26,
      "México"
    ],
    [
      "Jesus Camaño",
      10,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Matías Abbruzzese",
      11,
      "MEI",
      25,
      "Argentina"
    ],
    [
      "Lautaro Díaz Laharque",
      12,
      "MC",
      31,
      "Argentina"
    ],
    [
      "Dylan Aguilar",
      13,
      "VOL",
      22,
      "Argentina"
    ],
    [
      "Nicolás Violini",
      14,
      "MEI",
      26,
      "Argentina"
    ],
    [
      "Rodrigo Cao",
      15,
      "ATA",
      25,
      "Argentina"
    ],
    [
      "Amos Perales",
      16,
      "PE",
      26,
      "Argentina"
    ],
    [
      "Marcos Roseti",
      17,
      "PD",
      29,
      "Argentina"
    ],
    [
      "Matteo Cucinotta",
      18,
      "ATA",
      22,
      "Argentina"
    ],
    [
      "Santino Primante",
      19,
      "PD",
      22,
      "Argentina"
    ]
  ],
  "san_martin_tucuman": [
    [
      "Juan Jaime",
      1,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Nahuel Manganelli",
      2,
      "GOL",
      25,
      "Argentina"
    ],
    [
      "Nicolás Ferreyra",
      3,
      "ZAG",
      33,
      "Argentina"
    ],
    [
      "Victor Salazar",
      4,
      "ZAG",
      33,
      "Argentina"
    ],
    [
      "Rodrigo Ayala",
      5,
      "LE",
      32,
      "Argentina"
    ],
    [
      "Nahuel Gallardo",
      6,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Jorge Emanuel Juárez",
      7,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Guillermo Rodríguez",
      8,
      "LD",
      24,
      "Argentina"
    ],
    [
      "Martiniano Altamiranda",
      15,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Aníbal Paz",
      9,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Matías García",
      10,
      "MEI",
      31,
      "Argentina"
    ],
    [
      "Matias Ariel Garcia",
      11,
      "MC",
      35,
      "Argentina"
    ],
    [
      "Leonardo Monroy",
      12,
      "VOL",
      26,
      "Argentina"
    ],
    [
      "Kevin López",
      13,
      "MEI",
      25,
      "Argentina"
    ],
    [
      "Leonel Sir",
      23,
      "ATA",
      18,
      "Argentina"
    ],
    [
      "Diego Diellos",
      14,
      "PE",
      33,
      "Argentina"
    ],
    [
      "Santiago Briñone",
      16,
      "PD",
      30,
      "Argentina"
    ],
    [
      "Álvaro Veliez",
      17,
      "ATA",
      31,
      "Argentina"
    ],
    [
      "Bruno Cabrera",
      18,
      "PD",
      23,
      "Argentina"
    ]
  ],
  "sportivo_ameliano": [
    [
      "Junior Balbuena",
      1,
      "GOL",
      32,
      "Paraguai"
    ],
    [
      "Engel Thiago Steffen Ayala",
      2,
      "GOL",
      24,
      "Paraguai"
    ],
    [
      "Edilson Salinas",
      12,
      "GOL",
      24,
      "Argentina"
    ],
    [
      "Pablo Aranda",
      4,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Francisco Báez",
      3,
      "ZAG",
      35,
      "Paraguai"
    ],
    [
      "Fabián Franco",
      21,
      "LE",
      28,
      "Paraguai"
    ],
    [
      "Abel Paredes",
      19,
      "LD",
      29,
      "Paraguai"
    ],
    [
      "Luca Falabella",
      22,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Miguel Benítez",
      34,
      "LD",
      29,
      "Paraguai"
    ],
    [
      "Julio González",
      26,
      "LE",
      34,
      "Paraguai"
    ],
    [
      "Tomas Lezcano",
      37,
      "ZAG",
      31,
      "Paraguai"
    ],
    [
      "Jonathan Benítez",
      6,
      "VOL",
      25,
      "Paraguai"
    ],
    [
      "Estivel Moreira",
      8,
      "MC",
      27,
      "Paraguai"
    ],
    [
      "Sebastian Fabian Aranda Marin",
      11,
      "MEI",
      19,
      "Paraguai"
    ],
    [
      "Luis Ortiz",
      18,
      "MC",
      26,
      "Paraguai"
    ],
    [
      "Walter Rodríguez",
      15,
      "VOL",
      31,
      "Paraguai"
    ],
    [
      "Valentín Larralde",
      20,
      "MEI",
      26,
      "Argentina"
    ],
    [
      "Ronald Peralta",
      13,
      "MC",
      21,
      "Paraguai"
    ],
    [
      "Fredy Vera",
      7,
      "ATA",
      28,
      "Paraguai"
    ],
    [
      "Cristhian Ocampos",
      9,
      "PE",
      27,
      "Paraguai"
    ],
    [
      "Bruno López",
      25,
      "PD",
      24,
      "Paraguai"
    ],
    [
      "Richard Torales",
      17,
      "ATA",
      25,
      "Paraguai"
    ],
    [
      "Mathias Leon",
      36,
      "PD",
      23,
      "Paraguai"
    ],
    [
      "Alex Servian",
      32,
      "VOL",
      21,
      "Paraguai"
    ]
  ],
  "sportivo_luqueno": [
    [
      "Dante Campisi",
      1,
      "GOL",
      30,
      "Argentina"
    ],
    [
      "Francisco Mongelos",
      12,
      "GOL",
      21,
      "Paraguai"
    ],
    [
      "Angel Espinola",
      40,
      "GOL",
      24,
      "Paraguai"
    ],
    [
      "Jonathan Diaz",
      5,
      "ZAG",
      21,
      "Paraguai"
    ],
    [
      "Miguel Barreto",
      2,
      "ZAG",
      28,
      "Paraguai"
    ],
    [
      "Adrián Brizuela",
      3,
      "LE",
      22,
      "Paraguai"
    ],
    [
      "Facundo Wiechniak",
      6,
      "LD",
      24,
      "Argentina"
    ],
    [
      "Jesús Jeremías Coronel Benítez",
      4,
      "ZAG",
      24,
      "Paraguai"
    ],
    [
      "Santiago Ocampos",
      22,
      "LD",
      24,
      "Paraguai"
    ],
    [
      "Oliver Santiago Miguel López Acosta",
      26,
      "LE",
      24,
      "Paraguai"
    ],
    [
      "Joaquín Paredes Filippini",
      31,
      "ZAG",
      24,
      "Paraguai"
    ],
    [
      "Marcelo Ojeda",
      21,
      "VOL",
      22,
      "Paraguai"
    ],
    [
      "Fernando Benítez",
      14,
      "MC",
      27,
      "Paraguai"
    ],
    [
      "Samuel Beltrán",
      24,
      "MEI",
      22,
      "Argentina"
    ],
    [
      "Jonathan Ramos",
      25,
      "MC",
      19,
      "Paraguai"
    ],
    [
      "Blas Escobar",
      17,
      "VOL",
      22,
      "Paraguai"
    ],
    [
      "Fernando Bobadilla",
      18,
      "MEI",
      22,
      "Espanha"
    ],
    [
      "Carlos Caballero",
      15,
      "MC",
      24,
      "Paraguai"
    ],
    [
      "Óscar Ruiz",
      11,
      "ATA",
      35,
      "Paraguai"
    ],
    [
      "Walter González",
      9,
      "PE",
      31,
      "Paraguai"
    ],
    [
      "Kevin Pereira",
      7,
      "PD",
      22,
      "Paraguai"
    ],
    [
      "Iván Maggi",
      20,
      "ATA",
      27,
      "Argentina"
    ],
    [
      "Walter Nicolas Junior Insfran Gomez",
      8,
      "PD",
      24,
      "Paraguai"
    ],
    [
      "Amín Efren Jara Rojas",
      29,
      "PE",
      24,
      "Paraguai"
    ]
  ],
  "guarani_py": [
    [
      "Gustavo Dionisi",
      12,
      "GOL",
      23,
      "Paraguai"
    ],
    [
      "Aldo Pérez",
      30,
      "GOL",
      26,
      "Paraguai"
    ],
    [
      "Paul Riveros",
      6,
      "ZAG",
      29,
      "Paraguai"
    ],
    [
      "Armando Méndez",
      4,
      "ZAG",
      30,
      "Uruguai"
    ],
    [
      "Alcides Barbotte",
      3,
      "LE",
      24,
      "Paraguai"
    ],
    [
      "Javier Velazquez",
      22,
      "LD",
      21,
      "Paraguai"
    ],
    [
      "Miguel Jacquet",
      23,
      "ZAG",
      31,
      "Paraguai"
    ],
    [
      "René Rodríguez",
      14,
      "LD",
      24,
      "Paraguai"
    ],
    [
      "Leandro Allende",
      33,
      "LE",
      30,
      "Argentina"
    ],
    [
      "Pedro González",
      35,
      "ZAG",
      21,
      "Paraguai"
    ],
    [
      "Jorge Recalde",
      9,
      "VOL",
      34,
      "Paraguai"
    ],
    [
      "Matías López",
      8,
      "MC",
      23,
      "Paraguai"
    ],
    [
      "Maximiliano Añasco",
      10,
      "MEI",
      25,
      "Uruguai"
    ],
    [
      "Jonatan Benítez",
      16,
      "MC",
      19,
      "Paraguai"
    ],
    [
      "Giovanni Gómez",
      25,
      "VOL",
      19,
      "Paraguai"
    ],
    [
      "Jesús Llano",
      29,
      "MEI",
      25,
      "Paraguai"
    ],
    [
      "Martín Maldonado",
      34,
      "MC",
      19,
      "Paraguai"
    ],
    [
      "Juan Manuel García",
      11,
      "ATA",
      34,
      "Argentina"
    ],
    [
      "Victor Cespedes",
      17,
      "PE",
      23,
      "Paraguai"
    ],
    [
      "Ricardo Quiñonez",
      20,
      "PD",
      25,
      "Paraguai"
    ],
    [
      "Elder Alfonzo",
      1,
      "ATA",
      19,
      "Paraguai"
    ],
    [
      "Thiago Romero",
      18,
      "PD",
      20,
      "Argentina"
    ],
    [
      "Nelson Romero",
      28,
      "PE",
      18,
      "Argentina"
    ],
    [
      "Diego Fernández",
      26,
      "ATA",
      24,
      "Paraguai"
    ]
  ],
  "sportivo_trinidense": [
    [
      "Matías Dufour",
      1,
      "GOL",
      27,
      "Uruguai"
    ],
    [
      "Victor Samudio",
      12,
      "GOL",
      39,
      "Paraguai"
    ],
    [
      "David Villalba",
      3,
      "ZAG",
      35,
      "Paraguai"
    ],
    [
      "Luis de la Cruz",
      8,
      "ZAG",
      35,
      "Paraguai"
    ],
    [
      "Armando Ruiz Díaz",
      2,
      "LE",
      33,
      "Paraguai"
    ],
    [
      "Diego Melgarejo",
      4,
      "LD",
      30,
      "Paraguai"
    ],
    [
      "Axel Cañete",
      6,
      "ZAG",
      25,
      "Paraguai"
    ],
    [
      "César Benítez",
      23,
      "LD",
      36,
      "Paraguai"
    ],
    [
      "Maximiliano Centurión",
      27,
      "LE",
      27,
      "Argentina"
    ],
    [
      "Agustin Da Silveira Muñoa",
      40,
      "ZAG",
      26,
      "Uruguai"
    ],
    [
      "Ronaldo Baez",
      11,
      "VOL",
      28,
      "Paraguai"
    ],
    [
      "Luis Abreu",
      5,
      "MC",
      22,
      "Paraguai"
    ],
    [
      "Gustavo Viera",
      21,
      "MEI",
      31,
      "Paraguai"
    ],
    [
      "Sergio Adrián Mendoza Espínola",
      14,
      "MC",
      32,
      "Paraguai"
    ],
    [
      "Alan Esteche",
      19,
      "VOL",
      21,
      "Paraguai"
    ],
    [
      "Randy Báez",
      13,
      "MEI",
      19,
      "Paraguai"
    ],
    [
      "Ronald Cornet",
      30,
      "MC",
      24,
      "Paraguai"
    ],
    [
      "Nicolás Maná",
      10,
      "ATA",
      32,
      "Argentina"
    ],
    [
      "Oscar Guillermo Giménez",
      9,
      "PE",
      36,
      "Paraguai"
    ],
    [
      "Néstor Camacho",
      7,
      "PD",
      39,
      "Paraguai"
    ],
    [
      "Clementino González",
      20,
      "ATA",
      36,
      "Paraguai"
    ],
    [
      "Joel Ramón Román",
      17,
      "PD",
      36,
      "Paraguai"
    ],
    [
      "Tomás Rayer",
      29,
      "PE",
      25,
      "Argentina"
    ],
    [
      "Brahian Leguizamon",
      28,
      "VOL",
      17,
      "Paraguai"
    ]
  ],
  "libertad": [
    [
      "Rodrigo Morínigo",
      12,
      "GOL",
      28,
      "Paraguai"
    ],
    [
      "Victor Rojas",
      29,
      "GOL",
      21,
      "Paraguai"
    ],
    [
      "Gilberto Flores",
      5,
      "ZAG",
      23,
      "Paraguai"
    ],
    [
      "Robert Rojas",
      3,
      "ZAG",
      30,
      "Paraguai"
    ],
    [
      "Néstor Giménez",
      4,
      "LE",
      29,
      "Paraguai"
    ],
    [
      "Nicolás Freire",
      23,
      "LD",
      32,
      "Argentina"
    ],
    [
      "Matías Espinoza",
      17,
      "ZAG",
      29,
      "Paraguai"
    ],
    [
      "Rodrigo Villalba",
      24,
      "LD",
      20,
      "Paraguai"
    ],
    [
      "Alexis Fretes",
      14,
      "LE",
      21,
      "Paraguai"
    ],
    [
      "Elias Diaz",
      35,
      "ZAG",
      17,
      "Paraguai"
    ],
    [
      "Matías Rojas",
      7,
      "VOL",
      31,
      "Paraguai"
    ],
    [
      "Federico Carrizo",
      8,
      "MC",
      35,
      "Argentina"
    ],
    [
      "Agustín Manzur",
      1,
      "MEI",
      26,
      "Palestine"
    ],
    [
      "Elvio Vera",
      11,
      "MC",
      26,
      "Paraguai"
    ],
    [
      "Diego Ruiz",
      9,
      "VOL",
      18,
      "Paraguai"
    ],
    [
      "Hugo Fernández",
      20,
      "MEI",
      29,
      "Paraguai"
    ],
    [
      "Ivan Franco",
      19,
      "MC",
      26,
      "Paraguai"
    ],
    [
      "Ángel González",
      2,
      "ATA",
      32,
      "Argentina"
    ],
    [
      "Gustavo Aguilar",
      6,
      "PE",
      27,
      "Paraguai"
    ],
    [
      "Thiago Fernández",
      31,
      "PD",
      22,
      "Argentina"
    ],
    [
      "Oscar Acuña",
      30,
      "ATA",
      19,
      "Paraguai"
    ],
    [
      "Luciano Nequecaur",
      32,
      "PD",
      34,
      "Argentina"
    ],
    [
      "Fabian Fernandez",
      28,
      "PE",
      25,
      "Paraguai"
    ],
    [
      "Joaquin Bogarin",
      13,
      "VOL",
      19,
      "Paraguai"
    ]
  ],
  "nacional_py": [
    [
      "Gerardo Ortiz",
      1,
      "GOL",
      37,
      "Paraguai"
    ],
    [
      "Santiago Rojas",
      30,
      "GOL",
      30,
      "Paraguai"
    ],
    [
      "Elias Villlar",
      35,
      "GOL",
      22,
      "Paraguai"
    ],
    [
      "Rodrigo Melgarejo",
      2,
      "ZAG",
      24,
      "Paraguai"
    ],
    [
      "Gastón Benítez",
      5,
      "ZAG",
      24,
      "Paraguai"
    ],
    [
      "Mauro Coronel",
      3,
      "LE",
      18,
      "Paraguai"
    ],
    [
      "Carlos Espinola",
      23,
      "LD",
      27,
      "Paraguai"
    ],
    [
      "Rodolfo Arguello",
      20,
      "ZAG",
      23,
      "Paraguai"
    ],
    [
      "Sebastian Vargas",
      29,
      "LD",
      24,
      "Paraguai"
    ],
    [
      "Silvio Torales",
      6,
      "VOL",
      35,
      "Paraguai"
    ],
    [
      "Fabrizio Jara",
      8,
      "MC",
      24,
      "Paraguai"
    ],
    [
      "Roberto Ramírez",
      25,
      "MEI",
      26,
      "Paraguai"
    ],
    [
      "Ángel Cardozo",
      15,
      "MC",
      32,
      "Paraguai"
    ],
    [
      "Leandro Meza",
      13,
      "VOL",
      25,
      "Paraguai"
    ],
    [
      "Francisco Pumpido",
      32,
      "MEI",
      22,
      "México"
    ],
    [
      "Mauricio Cabrera",
      31,
      "MC",
      18,
      "Paraguai"
    ],
    [
      "Ignacio Bailone",
      7,
      "ATA",
      32,
      "Argentina"
    ],
    [
      "Hugo Benítez",
      9,
      "PE",
      23,
      "Paraguai"
    ],
    [
      "Hugo Valdez",
      18,
      "PD",
      31,
      "Paraguai"
    ],
    [
      "Roque Santa Cruz",
      24,
      "ATA",
      45,
      "Paraguai"
    ],
    [
      "Richard Prieto",
      27,
      "PD",
      29,
      "Paraguai"
    ],
    [
      "Alejandro Samudio",
      28,
      "PE",
      27,
      "Paraguai"
    ],
    [
      "Tobías Vega",
      38,
      "ATA",
      21,
      "Paraguai"
    ],
    [
      "Derlis Caballero",
      39,
      "ATA",
      19,
      "Paraguai"
    ]
  ],
  "rubio_nu": [
    [
      "Tomás Canteros",
      1,
      "GOL",
      25,
      "Argentina"
    ],
    [
      "Franco Fragueda",
      25,
      "GOL",
      26,
      "Argentina"
    ],
    [
      "Rodi Ferreria",
      2,
      "ZAG",
      28,
      "Paraguai"
    ],
    [
      "Javier Fleitas",
      3,
      "ZAG",
      22,
      "Paraguai"
    ],
    [
      "Héctor Martínez Aquino",
      4,
      "LE",
      24,
      "Paraguai"
    ],
    [
      "Victor Cabañas",
      13,
      "LD",
      23,
      "Paraguai"
    ],
    [
      "Jorge Daniel González",
      16,
      "ZAG",
      29,
      "Paraguai"
    ],
    [
      "Lucas Peralta",
      24,
      "LD",
      21,
      "Paraguai"
    ],
    [
      "Pedro Álvarez",
      5,
      "VOL",
      25,
      "Venezuela"
    ],
    [
      "Ezequiel Aranda",
      7,
      "MC",
      27,
      "Paraguai"
    ],
    [
      "Elías Daniel Giménez Valdez",
      11,
      "MEI",
      24,
      "Paraguai"
    ],
    [
      "Enzo Ariel Castillo Oviedo",
      6,
      "MC",
      24,
      "Paraguai"
    ],
    [
      "Lucas Gabriel Cañete Torres",
      15,
      "VOL",
      24,
      "Paraguai"
    ],
    [
      "Alan Amin Galeano Canabe",
      8,
      "MEI",
      24,
      "Paraguai"
    ],
    [
      "Pedro Baez",
      9,
      "ATA",
      29,
      "Paraguai"
    ],
    [
      "Rodrigo Ruíz Díaz",
      10,
      "PE",
      27,
      "Paraguai"
    ],
    [
      "Mauricio Roldan",
      12,
      "PD",
      21,
      "Argentina"
    ],
    [
      "Fabrizio Hernán Echeverría Gómez",
      14,
      "ATA",
      24,
      "Paraguai"
    ],
    [
      "Aaron Páez",
      20,
      "PD",
      21,
      "Paraguai"
    ]
  ],
  "2_de_mayo": [
    [
      "Nicolás Rossi",
      1,
      "GOL",
      28,
      "Uruguai"
    ],
    [
      "Miguel Urquiza",
      28,
      "GOL",
      26,
      "Paraguai"
    ],
    [
      "Juan Armoa",
      29,
      "GOL",
      19,
      "Paraguai"
    ],
    [
      "Juan Saiz",
      5,
      "ZAG",
      34,
      "Colômbia"
    ],
    [
      "Ulises Coronel",
      11,
      "ZAG",
      28,
      "Paraguai"
    ],
    [
      "Alexis Villalba",
      3,
      "LE",
      28,
      "Paraguai"
    ],
    [
      "César Ramírez",
      6,
      "LD",
      23,
      "Paraguai"
    ],
    [
      "Pedro Sosa",
      21,
      "ZAG",
      35,
      "Paraguai"
    ],
    [
      "Cesar Castro",
      19,
      "LD",
      33,
      "Paraguai"
    ],
    [
      "Alberto Espínola",
      23,
      "LE",
      35,
      "Paraguai"
    ],
    [
      "Ángel Aguilera",
      8,
      "VOL",
      23,
      "Paraguai"
    ],
    [
      "Oscar Romero",
      24,
      "MC",
      27,
      "Paraguai"
    ],
    [
      "Alfredo Damián Machado Benítez",
      12,
      "MEI",
      24,
      "Paraguai"
    ],
    [
      "Henry Riquelme",
      31,
      "MC",
      19,
      "Paraguai"
    ],
    [
      "Brahian Ayala",
      38,
      "VOL",
      31,
      "Paraguai"
    ],
    [
      "Luis Delgadillo",
      37,
      "MEI",
      19,
      "Paraguai"
    ],
    [
      "Fernando Cáceres",
      7,
      "ATA",
      30,
      "Paraguai"
    ],
    [
      "Ariel Cervera",
      25,
      "PE",
      24,
      "Syria"
    ],
    [
      "Alan Fernandez",
      34,
      "PD",
      28,
      "Paraguai"
    ],
    [
      "Matías Moya",
      27,
      "ATA",
      28,
      "Argentina"
    ],
    [
      "Marcelo González",
      40,
      "PD",
      30,
      "Paraguai"
    ]
  ],
  "sportivo_san_lorenzo": [
    [
      "Federico Cristóforo",
      1,
      "GOL",
      37,
      "Uruguai"
    ],
    [
      "Wilson Quiñónez",
      12,
      "GOL",
      38,
      "Paraguai"
    ],
    [
      "Teodoro Paredes",
      5,
      "ZAG",
      33,
      "Paraguai"
    ],
    [
      "Alexis Doldán",
      4,
      "ZAG",
      29,
      "Paraguai"
    ],
    [
      "Leandro Esteche",
      2,
      "LE",
      25,
      "Paraguai"
    ],
    [
      "Luis Cáceres",
      19,
      "LD",
      30,
      "Paraguai"
    ],
    [
      "Daniel Meza",
      20,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Matías Abel Agüero Salinas",
      24,
      "LD",
      24,
      "Paraguai"
    ],
    [
      "Iván Torres",
      11,
      "VOL",
      35,
      "Paraguai"
    ],
    [
      "Héctor Villamayor",
      6,
      "MC",
      29,
      "Paraguai"
    ],
    [
      "Ángel Benítez",
      16,
      "MEI",
      30,
      "Paraguai"
    ],
    [
      "Kevin González",
      22,
      "MC",
      31,
      "Argentina"
    ],
    [
      "Ignacio Figueroa",
      3,
      "VOL",
      26,
      "Argentina"
    ],
    [
      "Matias Alfonso",
      14,
      "MEI",
      26,
      "Uruguai"
    ],
    [
      "José Barrios",
      9,
      "ATA",
      22,
      "Paraguai"
    ],
    [
      "Álex Álvarez",
      18,
      "PE",
      29,
      "Paraguai"
    ],
    [
      "Marcelo Ferreira",
      23,
      "PD",
      33,
      "Paraguai"
    ],
    [
      "Isaías Juan Alfonso Fretes Aguilera",
      13,
      "ATA",
      24,
      "Paraguai"
    ],
    [
      "Santiago Salcedo",
      7,
      "PD",
      45,
      "Paraguai"
    ]
  ],
  "deportivo_recoleta": [
    [
      "Oscar Toledo",
      13,
      "GOL",
      27,
      "Paraguai"
    ],
    [
      "Brian Bernal",
      40,
      "GOL",
      21,
      "Paraguai"
    ],
    [
      "Octavio Martinez",
      41,
      "GOL",
      24,
      "Paraguai"
    ],
    [
      "Facundo Echeguren",
      2,
      "ZAG",
      23,
      "Paraguai"
    ],
    [
      "José Espínola",
      6,
      "ZAG",
      25,
      "Paraguai"
    ],
    [
      "Marcos Pereira",
      4,
      "LE",
      24,
      "Paraguai"
    ],
    [
      "Pedro Ríos",
      18,
      "LD",
      22,
      "Paraguai"
    ],
    [
      "Dairon Mosquera",
      25,
      "ZAG",
      34,
      "Colômbia"
    ],
    [
      "Renzo Martino",
      1,
      "LD",
      19,
      "Paraguai"
    ],
    [
      "Eliezer Barreto",
      35,
      "LE",
      19,
      "Paraguai"
    ],
    [
      "Iván Piris",
      26,
      "ZAG",
      37,
      "Paraguai"
    ],
    [
      "Ronal Domínguez",
      7,
      "VOL",
      34,
      "Paraguai"
    ],
    [
      "Fernando Galeano",
      8,
      "MC",
      27,
      "Paraguai"
    ],
    [
      "Héctor López",
      19,
      "MEI",
      20,
      "Paraguai"
    ],
    [
      "Carlos Vera",
      16,
      "MC",
      38,
      "Paraguai"
    ],
    [
      "Mathías Masi",
      34,
      "VOL",
      22,
      "Paraguai"
    ],
    [
      "Juan Sanabria",
      3,
      "MEI",
      20,
      "Paraguai"
    ],
    [
      "Juan Franco",
      38,
      "MC",
      24,
      "Paraguai"
    ],
    [
      "Wilfrido Báez",
      17,
      "ATA",
      32,
      "Paraguai"
    ],
    [
      "Thiago Vidal",
      24,
      "PE",
      23,
      "Paraguai"
    ],
    [
      "Paul Charpentier",
      30,
      "PD",
      26,
      "Argentina"
    ],
    [
      "Juan Falcon",
      37,
      "ATA",
      18,
      "Paraguai"
    ],
    [
      "Giuseppe Guggiari",
      39,
      "PD",
      19,
      "Paraguai"
    ]
  ],
  "bolivar": [
    [
      "Luis Hidalgo",
      25,
      "GOL",
      20,
      "Bolívia"
    ],
    [
      "Juan Jose Lopez",
      12,
      "GOL",
      20,
      "Bolívia"
    ],
    [
      "Carlos Lampe",
      1,
      "GOL",
      39,
      "Bolívia"
    ],
    [
      "José Sagredo",
      4,
      "ZAG",
      32,
      "Bolívia"
    ],
    [
      "Xavier Arreaga",
      3,
      "ZAG",
      32,
      "Equador"
    ],
    [
      "Jesús Sagredo",
      2,
      "LE",
      32,
      "Bolívia"
    ],
    [
      "Luiz Fernando Paz",
      8,
      "LD",
      22,
      "Bolívia"
    ],
    [
      "Leonardo Zabala",
      16,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Anderson Ayhuana",
      22,
      "LD",
      20,
      "Bolívia"
    ],
    [
      "Santiago Echeverría",
      5,
      "LE",
      36,
      "Argentina"
    ],
    [
      "Matías Espinoza",
      32,
      "ZAG",
      29,
      "Paraguai"
    ],
    [
      "John García",
      7,
      "VOL",
      26,
      "Bolívia"
    ],
    [
      "Billy Arce",
      10,
      "MC",
      28,
      "Equador"
    ],
    [
      "Ervin Vaca",
      6,
      "MEI",
      22,
      "Bolívia"
    ],
    [
      "Diego Méndez",
      9,
      "MC",
      23,
      "Espanha"
    ],
    [
      "Leonel Justiniano",
      23,
      "VOL",
      34,
      "Bolívia"
    ],
    [
      "Lucas Chávez",
      19,
      "MEI",
      23,
      "Bolívia"
    ],
    [
      "Matias Galindo",
      24,
      "MC",
      20,
      "Bolívia"
    ],
    [
      "Bruno Miranda",
      11,
      "ATA",
      28,
      "Bolívia"
    ],
    [
      "Jhon Velásquez",
      21,
      "PE",
      23,
      "Bolívia"
    ],
    [
      "Ronald Berto Cronenbold Zenteno",
      13,
      "PD",
      24,
      "Bolívia"
    ],
    [
      "Diego Yurend Pérez Pedraza",
      15,
      "ATA",
      24,
      "Bolívia"
    ],
    [
      "Martín Cauteruccio",
      14,
      "PD",
      39,
      "Uruguai"
    ],
    [
      "Patricio Rodríguez",
      17,
      "PE",
      36,
      "Argentina"
    ]
  ],
  "the_strongest": [
    [
      "Luis Banegas",
      1,
      "GOL",
      31,
      "Bolívia"
    ],
    [
      "Diego Valdivia",
      12,
      "GOL",
      25,
      "Bolívia"
    ],
    [
      "Sebastián Arismendi",
      23,
      "GOL",
      21,
      "Bolívia"
    ],
    [
      "Pablo Pedraza",
      3,
      "ZAG",
      31,
      "Bolívia"
    ],
    [
      "Adrián Jusino",
      5,
      "ZAG",
      34,
      "Bolívia"
    ],
    [
      "Martín Chiatti",
      4,
      "LE",
      34,
      "Argentina"
    ],
    [
      "Carlos Roca",
      19,
      "LD",
      29,
      "Bolívia"
    ],
    [
      "Wilden Saucedo",
      22,
      "ZAG",
      29,
      "Bolívia"
    ],
    [
      "Kevin Adin Chacon Arrascayta",
      24,
      "LD",
      24,
      "Bolívia"
    ],
    [
      "Yamil Portuncho",
      29,
      "LE",
      20,
      "Bolívia"
    ],
    [
      "Sergio Jefferson Terrazas González",
      44,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Kevin Salvatierra",
      8,
      "VOL",
      25,
      "Bolívia"
    ],
    [
      "Jovani Welch",
      6,
      "MC",
      27,
      "Panamá"
    ],
    [
      "Kevin Romay",
      7,
      "MEI",
      32,
      "Bolívia"
    ],
    [
      "Santiago Arce",
      15,
      "MC",
      26,
      "Bolívia"
    ],
    [
      "Víctor Cuellar",
      16,
      "VOL",
      26,
      "Bolívia"
    ],
    [
      "Jhosep Michel",
      25,
      "MEI",
      18,
      "Bolívia"
    ],
    [
      "Raúl Castro",
      10,
      "MC",
      37,
      "Bolívia"
    ],
    [
      "Carlos Ventura",
      9,
      "ATA",
      29,
      "Dominican Republic"
    ],
    [
      "Adrián Estacio",
      17,
      "PE",
      28,
      "Colômbia"
    ],
    [
      "Darwin Lom",
      14,
      "PD",
      29,
      "Guatemala"
    ],
    [
      "Fabricio Quaglio",
      21,
      "ATA",
      23,
      "Bolívia"
    ],
    [
      "Gabriel Sotomayor",
      26,
      "PD",
      27,
      "Bolívia"
    ],
    [
      "Hanibal Nelson Arrascaita Iriondo",
      28,
      "PE",
      24,
      "Bolívia"
    ]
  ],
  "nacional_potosi": [
    [
      "Pedro Galindo",
      23,
      "GOL",
      31,
      "Bolívia"
    ],
    [
      "Ronaldiño Saigua",
      12,
      "GOL",
      21,
      "Bolívia"
    ],
    [
      "Elder Arauz",
      1,
      "GOL",
      36,
      "Bolívia"
    ],
    [
      "Sebastian Alvarez",
      5,
      "ZAG",
      25,
      "Bolívia"
    ],
    [
      "Maximiliano Núñez",
      10,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Oscar Baldomar",
      21,
      "LE",
      30,
      "Bolívia"
    ],
    [
      "Juan Orellana",
      25,
      "LD",
      29,
      "Argentina"
    ],
    [
      "Waldo Alessandro Paniagua Mollo",
      13,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Nelson Amarilla",
      3,
      "LD",
      39,
      "Paraguai"
    ],
    [
      "Luis Demiquel",
      33,
      "LE",
      26,
      "Bolívia"
    ],
    [
      "Rodrigo Ávila",
      2,
      "VOL",
      31,
      "Bolívia"
    ],
    [
      "Luis Pavia",
      8,
      "MC",
      27,
      "Bolívia"
    ],
    [
      "Asaf Patzi",
      4,
      "MEI",
      22,
      "Bolívia"
    ],
    [
      "Arnoldo Saavedra Guanaile",
      6,
      "MC",
      24,
      "Bolívia"
    ],
    [
      "Mirko Tomianovic",
      11,
      "VOL",
      25,
      "Bolívia"
    ],
    [
      "Diego Hoyos",
      22,
      "MEI",
      34,
      "Bolívia"
    ],
    [
      "Pedro Azogue",
      18,
      "MC",
      32,
      "Bolívia"
    ],
    [
      "Maicon Solís",
      7,
      "ATA",
      32,
      "Equador"
    ],
    [
      "Wilson Alvarez",
      19,
      "PE",
      31,
      "Bolívia"
    ],
    [
      "Alfredo García",
      17,
      "PD",
      24,
      "Bolívia"
    ],
    [
      "Tommy Tobar",
      9,
      "ATA",
      40,
      "Colômbia"
    ],
    [
      "Weslen Junior",
      29,
      "PD",
      27,
      "Brasil"
    ],
    [
      "Mateo Abastoflor",
      27,
      "PE",
      24,
      "Bolívia"
    ],
    [
      "Andrés Torrico",
      16,
      "VOL",
      22,
      "Bolívia"
    ]
  ],
  "oriente_petrolero": [
    [
      "Alejandro Torres",
      1,
      "GOL",
      28,
      "Bolívia"
    ],
    [
      "Joel Bernal",
      13,
      "GOL",
      23,
      "Bolívia"
    ],
    [
      "Remy Antonio Rivero Ferrufino",
      25,
      "GOL",
      24,
      "Bolívia"
    ],
    [
      "César García",
      3,
      "ZAG",
      33,
      "Dominican Republic"
    ],
    [
      "Manuel Bonilla",
      4,
      "ZAG",
      21,
      "Bolívia"
    ],
    [
      "Jeferson Virreira Cossio",
      5,
      "LE",
      29,
      "Bolívia"
    ],
    [
      "Mizael",
      2,
      "LD",
      26,
      "Brasil"
    ],
    [
      "Dieguito Rodriguez",
      6,
      "ZAG",
      23,
      "Bolívia"
    ],
    [
      "Enrique Taborga",
      14,
      "LD",
      24,
      "Bolívia"
    ],
    [
      "Roberto Diez",
      22,
      "LE",
      24,
      "Colômbia"
    ],
    [
      "Jose Berdecio",
      30,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Omar Siles",
      8,
      "VOL",
      34,
      "Bolívia"
    ],
    [
      "Leonard Vaca",
      11,
      "MC",
      31,
      "Bolívia"
    ],
    [
      "Máximo Mamani",
      10,
      "MEI",
      21,
      "Bolívia"
    ],
    [
      "Fabricio Perez Guzman",
      19,
      "MC",
      24,
      "Bolívia"
    ],
    [
      "Matias Aponte Parada",
      21,
      "VOL",
      24,
      "Bolívia"
    ],
    [
      "Samuel Galindo",
      17,
      "MEI",
      34,
      "Bolívia"
    ],
    [
      "Jorge Lovera",
      20,
      "MC",
      29,
      "Bolívia"
    ],
    [
      "Matías Roskopf",
      9,
      "ATA",
      28,
      "Argentina"
    ],
    [
      "José Flores",
      7,
      "PE",
      23,
      "Bolívia"
    ],
    [
      "Joffre Escobar",
      29,
      "PD",
      30,
      "Equador"
    ],
    [
      "Jenner Guzmán Gómez",
      41,
      "ATA",
      24,
      "Bolívia"
    ],
    [
      "Diego Herasmo Candia Ferrurino",
      43,
      "PD",
      24,
      "Bolívia"
    ],
    [
      "Nahuel Roldán",
      79,
      "PE",
      28,
      "Uruguai"
    ]
  ],
  "always_ready": [
    [
      "Nicolás Salazar Escalante",
      13,
      "GOL",
      24,
      "Bolívia"
    ],
    [
      "Alain Baroja",
      1,
      "GOL",
      37,
      "Venezuela"
    ],
    [
      "Saidt Mustafá",
      12,
      "GOL",
      37,
      "Bolívia"
    ],
    [
      "Nicolás Villarroel",
      4,
      "ZAG",
      19,
      "Bolívia"
    ],
    [
      "Alex Rambal",
      21,
      "ZAG",
      34,
      "Colômbia"
    ],
    [
      "Richet Gómez",
      22,
      "LE",
      28,
      "Bolívia"
    ],
    [
      "Carlitos Rodriguez",
      18,
      "LD",
      22,
      "Bolívia"
    ],
    [
      "Damian Medina",
      14,
      "ZAG",
      21,
      "Bolívia"
    ],
    [
      "José Ojeda",
      27,
      "LD",
      18,
      "Bolívia"
    ],
    [
      "Edisson Restrepo",
      26,
      "LE",
      30,
      "Colômbia"
    ],
    [
      "Kenyhiro Estrada",
      36,
      "ZAG",
      18,
      "Bolívia"
    ],
    [
      "José Herrera",
      2,
      "VOL",
      28,
      "Argentina"
    ],
    [
      "Álvaro Quiroga",
      5,
      "MC",
      31,
      "Bolívia"
    ],
    [
      "Rai Lima",
      6,
      "MEI",
      26,
      "Bolívia"
    ],
    [
      "Javier Uzeda",
      11,
      "MC",
      24,
      "Bolívia"
    ],
    [
      "Jesús Maraude",
      10,
      "VOL",
      18,
      "Bolívia"
    ],
    [
      "Darío Torrico",
      19,
      "MEI",
      26,
      "Bolívia"
    ],
    [
      "Mario Sebastian Romero Ruiz",
      15,
      "MC",
      24,
      "Bolívia"
    ],
    [
      "Carmelo Algarañaz",
      24,
      "ATA",
      30,
      "Bolívia"
    ],
    [
      "Juan Godoy",
      23,
      "PE",
      33,
      "Bolívia"
    ],
    [
      "Enrique Triverio",
      9,
      "PD",
      37,
      "Argentina"
    ],
    [
      "Matías Collazo",
      33,
      "ATA",
      17,
      "Bolívia"
    ],
    [
      "Nicolas Cabrera",
      44,
      "PD",
      17,
      "Bolívia"
    ],
    [
      "Santiago Martin Suárez Arce",
      54,
      "PE",
      24,
      "Bolívia"
    ]
  ],
  "blooming": [
    [
      "Braulio Uraezaña",
      1,
      "GOL",
      31,
      "Bolívia"
    ],
    [
      "Juan Camacho",
      13,
      "GOL",
      21,
      "Bolívia"
    ],
    [
      "Eder Adrián Jiménez Maceda",
      12,
      "GOL",
      24,
      "Bolívia"
    ],
    [
      "Denilson Durán",
      4,
      "ZAG",
      23,
      "Bolívia"
    ],
    [
      "Carlos Jimenez",
      2,
      "ZAG",
      20,
      "Espanha"
    ],
    [
      "Juan Mercado",
      14,
      "LE",
      29,
      "Bolívia"
    ],
    [
      "Diago Giménez",
      17,
      "LD",
      29,
      "Argentina"
    ],
    [
      "Julio Vila",
      22,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Juan Gabriel Valverde",
      3,
      "LD",
      36,
      "Bolívia"
    ],
    [
      "Eduardo Álvarez",
      28,
      "LE",
      23,
      "Bolívia"
    ],
    [
      "Marc Enoumba",
      44,
      "ZAG",
      33,
      "Bolívia"
    ],
    [
      "Moises Villarroel",
      8,
      "VOL",
      28,
      "Bolívia"
    ],
    [
      "Roberto Hinojosa",
      10,
      "MC",
      27,
      "Colômbia"
    ],
    [
      "Richard Spenhay",
      6,
      "MEI",
      29,
      "Bolívia"
    ],
    [
      "Juan Gonzáles",
      18,
      "MC",
      20,
      "Bolívia"
    ],
    [
      "Danny Bejarano",
      16,
      "VOL",
      32,
      "Bolívia"
    ],
    [
      "Matías Abisab",
      19,
      "MEI",
      33,
      "Uruguai"
    ],
    [
      "Roberto Melgar Simoes",
      25,
      "MC",
      20,
      "Bolívia"
    ],
    [
      "César Menacho",
      11,
      "ATA",
      27,
      "Bolívia"
    ],
    [
      "Mauricio Cabral",
      5,
      "PE",
      26,
      "Bolívia"
    ],
    [
      "Miguel Villaroel",
      7,
      "PD",
      23,
      "Bolívia"
    ],
    [
      "Jeyson Chura",
      23,
      "ATA",
      24,
      "Bolívia"
    ],
    [
      "Eduardo Justiniano",
      24,
      "PD",
      21,
      "Bolívia"
    ],
    [
      "Percy Loza",
      20,
      "PE",
      29,
      "Bolívia"
    ]
  ],
  "real_potosi": [
    [
      "Cristián Martínez",
      1,
      "GOL",
      29,
      "Argentina"
    ],
    [
      "Daniel Sandy",
      25,
      "GOL",
      25,
      "Bolívia"
    ],
    [
      "Juan José Carvajal Muñoz",
      29,
      "GOL",
      24,
      "Bolívia"
    ],
    [
      "Bleiner Agrón",
      5,
      "ZAG",
      25,
      "Colômbia"
    ],
    [
      "Gonzalo Añazgo",
      3,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Kevin Alexander Villegas Saldaña",
      4,
      "LE",
      24,
      "Bolívia"
    ],
    [
      "Fran Supayabe",
      22,
      "LD",
      30,
      "Bolívia"
    ],
    [
      "William Arnol Fernández Mamani",
      21,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Williams Wallas Fernandez Von Boeck",
      2,
      "LD",
      24,
      "Bolívia"
    ],
    [
      "Ariel Lino Tomicha",
      24,
      "LE",
      24,
      "Bolívia"
    ],
    [
      "Juan Pablo Rioja",
      6,
      "ZAG",
      38,
      "Bolívia"
    ],
    [
      "Imanol Cárdenas",
      8,
      "VOL",
      26,
      "Bolívia"
    ],
    [
      "Jairo Thomas",
      7,
      "MC",
      26,
      "Bolívia"
    ],
    [
      "Erlan Condori",
      12,
      "MEI",
      29,
      "Bolívia"
    ],
    [
      "Emerson Velásquez",
      14,
      "MC",
      27,
      "Bolívia"
    ],
    [
      "John Choque",
      13,
      "VOL",
      26,
      "Bolívia"
    ],
    [
      "Anderson Milander Brito Peñaranda",
      19,
      "MEI",
      24,
      "Bolívia"
    ],
    [
      "Jose Andres Alipaz",
      30,
      "MC",
      23,
      "Bolívia"
    ],
    [
      "Maxi Gómez",
      11,
      "ATA",
      30,
      "Uruguai"
    ],
    [
      "Fabricio Suárez",
      9,
      "PE",
      23,
      "Bolívia"
    ],
    [
      "Jeferson Rivas",
      18,
      "PD",
      29,
      "Colômbia"
    ],
    [
      "Luis Alí",
      23,
      "ATA",
      32,
      "Bolívia"
    ],
    [
      "Edgar Daniel Cuellar Montero",
      17,
      "PD",
      24,
      "Bolívia"
    ],
    [
      "Vladimir Castellón",
      10,
      "PE",
      37,
      "Bolívia"
    ]
  ],
  "guabira": [
    [
      "Manuel Ferrel",
      1,
      "GOL",
      25,
      "Bolívia"
    ],
    [
      "Jorge Araúz",
      13,
      "GOL",
      32,
      "Bolívia"
    ],
    [
      "Roger Cordano",
      25,
      "GOL",
      22,
      "Bolívia"
    ],
    [
      "Joaquín Barro",
      2,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Jorge Flores",
      19,
      "ZAG",
      32,
      "Bolívia"
    ],
    [
      "Miliciades Portillo",
      21,
      "LE",
      34,
      "Paraguai"
    ],
    [
      "Rafael Corrales",
      27,
      "LD",
      22,
      "Bolívia"
    ],
    [
      "Sergio Gil",
      97,
      "ZAG",
      29,
      "Bolívia"
    ],
    [
      "Carlos Añez",
      6,
      "VOL",
      31,
      "Bolívia"
    ],
    [
      "Andrés Moreno",
      8,
      "MC",
      24,
      "Bolívia"
    ],
    [
      "Juan Carlos Parada",
      14,
      "MEI",
      30,
      "Bolívia"
    ],
    [
      "Rafinha",
      15,
      "MC",
      35,
      "Bolívia"
    ],
    [
      "Milton Maciel",
      17,
      "VOL",
      27,
      "Paraguai"
    ],
    [
      "Pablo Melgar",
      16,
      "MEI",
      20,
      "Bolívia"
    ],
    [
      "Moain Nacif",
      20,
      "MC",
      20,
      "Bolívia"
    ],
    [
      "Samuel Garzón",
      11,
      "ATA",
      27,
      "Bolívia"
    ],
    [
      "Gustavo Peredo",
      7,
      "PE",
      26,
      "Bolívia"
    ],
    [
      "Facundo Alarcón",
      9,
      "PD",
      24,
      "Bolívia"
    ],
    [
      "Makerlo Tellez",
      22,
      "ATA",
      24,
      "Bolívia"
    ],
    [
      "Asiel Paredes",
      30,
      "PD",
      22,
      "Bolívia"
    ],
    [
      "Denilso Fernandez",
      33,
      "PE",
      24,
      "Bolívia"
    ],
    [
      "Matías Aguilera Ortiz",
      18,
      "VOL",
      24,
      "Bolívia"
    ],
    [
      "Nicolas Masskooni",
      29,
      "VOL",
      23,
      "Bolívia"
    ],
    [
      "Dener Da Silva",
      35,
      "ATA",
      21,
      "Bolívia"
    ]
  ],
  "real_tomayapo": [
    [
      "Luis Cárdenas",
      1,
      "GOL",
      35,
      "Bolívia"
    ],
    [
      "Carlos Adorno",
      25,
      "GOL",
      25,
      "Bolívia"
    ],
    [
      "Alexis Sanchez",
      36,
      "GOL",
      21,
      "Bolívia"
    ],
    [
      "David Robles",
      24,
      "ZAG",
      35,
      "Paraguai"
    ],
    [
      "Vladimir Antonio Gálvez Lazcano",
      14,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Marvin Bejarano",
      17,
      "LE",
      38,
      "Bolívia"
    ],
    [
      "Ricardo Suarez Antelo",
      32,
      "LD",
      35,
      "Bolívia"
    ],
    [
      "Kevin Mamani",
      33,
      "ZAG",
      22,
      "Bolívia"
    ],
    [
      "Cliver Rodrigo Gareca Flores",
      42,
      "LD",
      24,
      "Bolívia"
    ],
    [
      "Gino Barbieri",
      55,
      "LE",
      27,
      "Argentina"
    ],
    [
      "Daniel Torrez",
      48,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Josue Mamani",
      8,
      "VOL",
      26,
      "Bolívia"
    ],
    [
      "Lisandro Montenegro",
      5,
      "MC",
      23,
      "Argentina"
    ],
    [
      "Javi Guerra",
      15,
      "MEI",
      23,
      "Espanha"
    ],
    [
      "Juan Ribera",
      12,
      "MC",
      31,
      "Bolívia"
    ],
    [
      "Robson Dos Santos",
      19,
      "VOL",
      34,
      "Brasil"
    ],
    [
      "Ronald Cuellar",
      22,
      "MEI",
      29,
      "Bolívia"
    ],
    [
      "Mario Barbery",
      13,
      "MC",
      24,
      "Bolívia"
    ],
    [
      "Cristhian Árabe",
      7,
      "ATA",
      35,
      "Bolívia"
    ],
    [
      "Francisco Nouet",
      11,
      "PE",
      28,
      "Argentina"
    ],
    [
      "Jorge Nelson Orozco",
      9,
      "PD",
      26,
      "Bolívia"
    ],
    [
      "Ramiro Eguez",
      18,
      "ATA",
      22,
      "Bolívia"
    ],
    [
      "Ruan Costa",
      27,
      "PD",
      25,
      "Brasil"
    ],
    [
      "Leonel Fabricio Alarcon Cavero",
      26,
      "PE",
      24,
      "Bolívia"
    ]
  ],
  "aurora": [
    [
      "Joel Terrazas",
      1,
      "GOL",
      22,
      "Bolívia"
    ],
    [
      "Rùben Cordano",
      12,
      "GOL",
      28,
      "Bolívia"
    ],
    [
      "Christian Chilo Rojas",
      61,
      "GOL",
      32,
      "Bolívia"
    ],
    [
      "Carlos Rey",
      2,
      "ZAG",
      32,
      "Bolívia"
    ],
    [
      "Luis Barboza",
      3,
      "ZAG",
      33,
      "Bolívia"
    ],
    [
      "Miguel Aguada Aguada Tirina",
      4,
      "LE",
      24,
      "Bolívia"
    ],
    [
      "José Manuel Córdova Abasto",
      15,
      "LD",
      24,
      "Bolívia"
    ],
    [
      "Ray Thomas Peña Vaca",
      22,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Miyhel Ortiz",
      21,
      "LD",
      25,
      "Bolívia"
    ],
    [
      "Oscar Vaca",
      5,
      "LE",
      38,
      "Bolívia"
    ],
    [
      "Julian Velázquez",
      6,
      "ZAG",
      36,
      "Argentina"
    ],
    [
      "Alfredo Amarilla",
      7,
      "VOL",
      25,
      "Paraguai"
    ],
    [
      "Erwin Sánchez",
      19,
      "MC",
      34,
      "Bolívia"
    ],
    [
      "Jaime Cornejo",
      17,
      "MEI",
      32,
      "Bolívia"
    ],
    [
      "Diego Barro",
      16,
      "MC",
      23,
      "Argentina"
    ],
    [
      "Iván Vidaurre",
      8,
      "VOL",
      39,
      "Bolívia"
    ],
    [
      "Ariel Flores",
      27,
      "MEI",
      22,
      "Bolívia"
    ],
    [
      "Enrique Troncoso",
      33,
      "MC",
      25,
      "Bolívia"
    ],
    [
      "Michael Rangel",
      9,
      "ATA",
      35,
      "Colômbia"
    ],
    [
      "Leonardo Viviani",
      10,
      "PE",
      19,
      "Bolívia"
    ],
    [
      "Sergio Ferreira",
      18,
      "PD",
      23,
      "Bolívia"
    ],
    [
      "Rodrigo Ramallo",
      11,
      "ATA",
      36,
      "Bolívia"
    ],
    [
      "José Segovia",
      34,
      "PD",
      23,
      "Bolívia"
    ],
    [
      "David Alejandro Villca Coria",
      26,
      "PE",
      24,
      "Bolívia"
    ]
  ],
  "san_antonio_bulo_bulo": [
    [
      "Luca Giossa",
      1,
      "GOL",
      26,
      "Uruguai"
    ],
    [
      "Lucas Galarza",
      22,
      "GOL",
      26,
      "Bolívia"
    ],
    [
      "Leonardo Guzmán",
      12,
      "GOL",
      22,
      "Bolívia"
    ],
    [
      "Wagner Lima Vidal",
      5,
      "ZAG",
      29,
      "Brasil"
    ],
    [
      "Ramiro Ballivian",
      21,
      "ZAG",
      34,
      "Bolívia"
    ],
    [
      "Alonso Sánchez",
      25,
      "LE",
      29,
      "Colômbia"
    ],
    [
      "Marcelo De Lima",
      19,
      "LD",
      21,
      "Bolívia"
    ],
    [
      "Lider Yanarico",
      14,
      "ZAG",
      20,
      "Bolívia"
    ],
    [
      "Ian Rodríguez",
      16,
      "LD",
      17,
      "Bolívia"
    ],
    [
      "Jaime Villamil",
      30,
      "LE",
      34,
      "Bolívia"
    ],
    [
      "César Romero",
      26,
      "ZAG",
      25,
      "Bolívia"
    ],
    [
      "Diego Mercado",
      6,
      "VOL",
      29,
      "Argentina"
    ],
    [
      "Adalid Terrazas",
      10,
      "MC",
      26,
      "Bolívia"
    ],
    [
      "Alejandro Polo",
      2,
      "MEI",
      22,
      "Bolívia"
    ],
    [
      "Kevin Gutiérrez",
      8,
      "MC",
      20,
      "Argentina"
    ],
    [
      "Saulo Guerra",
      17,
      "VOL",
      34,
      "Bolívia"
    ],
    [
      "Cristhian Machado",
      15,
      "MEI",
      36,
      "Bolívia"
    ],
    [
      "Juan Magallanes",
      33,
      "MC",
      23,
      "Bolívia"
    ],
    [
      "Carlos Preciado",
      11,
      "ATA",
      30,
      "Colômbia"
    ],
    [
      "Francisco Rodríguez",
      4,
      "PE",
      32,
      "Bolívia"
    ],
    [
      "Agustín Univaso",
      9,
      "PD",
      25,
      "Uruguai"
    ],
    [
      "Jonathan Perea Hinestroza",
      3,
      "ATA",
      24,
      "Bolívia"
    ],
    [
      "Rodrigo Vargas",
      20,
      "PD",
      32,
      "Bolívia"
    ],
    [
      "Alexi Medina",
      13,
      "PE",
      31,
      "Argentina"
    ]
  ],
  "independiente_petro": [
    [
      "Johan Gutiérrez",
      1,
      "GOL",
      30,
      "Bolívia"
    ],
    [
      "Jhunior Vera",
      12,
      "GOL",
      23,
      "Bolívia"
    ],
    [
      "Leonel Morales",
      40,
      "GOL",
      21,
      "Bolívia"
    ],
    [
      "Luis Palma",
      5,
      "ZAG",
      32,
      "Paraguai"
    ],
    [
      "Luis Rodríguez",
      4,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Lázaro Céspedes",
      3,
      "LE",
      23,
      "Bolívia"
    ],
    [
      "Eduardo Porto",
      25,
      "LD",
      25,
      "Brasil"
    ],
    [
      "Leonardo Montenegro",
      13,
      "ZAG",
      21,
      "Bolívia"
    ],
    [
      "Diego Navarro",
      27,
      "LD",
      34,
      "Bolívia"
    ],
    [
      "Wilfredo Soleto",
      28,
      "LE",
      30,
      "Bolívia"
    ],
    [
      "Pablo Grass",
      39,
      "ZAG",
      21,
      "Bolívia"
    ],
    [
      "Daniel Rojas",
      6,
      "VOL",
      26,
      "Bolívia"
    ],
    [
      "Jose Gutierrez",
      8,
      "MC",
      22,
      "EUA"
    ],
    [
      "Gean Carlos Morais Almeida",
      9,
      "MEI",
      24,
      "Bolívia"
    ],
    [
      "Cristian Jhamil Urdininea",
      14,
      "MC",
      33,
      "Bolívia"
    ],
    [
      "Joel Bejarano",
      15,
      "VOL",
      30,
      "Bolívia"
    ],
    [
      "Alan Mercado",
      20,
      "MEI",
      33,
      "Bolívia"
    ],
    [
      "Raúl Rocabado",
      22,
      "MC",
      22,
      "Bolívia"
    ],
    [
      "Daniel Peña",
      23,
      "ATA",
      21,
      "Bolívia"
    ],
    [
      "Sheylams Moisés",
      17,
      "PE",
      25,
      "Brasil"
    ],
    [
      "Pablo Antonio Hilario Bilbao",
      21,
      "PD",
      24,
      "Bolívia"
    ],
    [
      "Thomaz",
      10,
      "ATA",
      40,
      "Brasil"
    ],
    [
      "Saúl Torres",
      2,
      "PD",
      36,
      "Bolívia"
    ],
    [
      "Dalmiro Chuipa Sevillanos",
      35,
      "PE",
      19,
      "Bolívia"
    ]
  ],
  "fc_universitario": [
    [
      "Bruno Poveda",
      1,
      "GOL",
      23,
      "Bolívia"
    ],
    [
      "Jesús Careaga",
      12,
      "GOL",
      29,
      "Bolívia"
    ],
    [
      "Santiago Rojas",
      2,
      "GOL",
      30,
      "Paraguai"
    ],
    [
      "Brian López",
      4,
      "ZAG",
      35,
      "Dominican Republic"
    ],
    [
      "Gustavo Visalla",
      3,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Carlos Pessoa",
      23,
      "LE",
      20,
      "Bolívia"
    ],
    [
      "Víctor Machaca",
      33,
      "LD",
      33,
      "Bolívia"
    ],
    [
      "Agustin Jara",
      34,
      "ZAG",
      34,
      "Argentina"
    ],
    [
      "Brayan Calderón",
      27,
      "LD",
      17,
      "Costa Rica"
    ],
    [
      "Diego Vargas",
      50,
      "LE",
      24,
      "Bolívia"
    ],
    [
      "Álvaro Cuestas",
      66,
      "ZAG",
      31,
      "Bolívia"
    ],
    [
      "Daniel Camacho",
      8,
      "VOL",
      28,
      "Bolívia"
    ],
    [
      "Hugo Dorrego",
      7,
      "MC",
      33,
      "Uruguai"
    ],
    [
      "Marcos Gómez",
      6,
      "MEI",
      31,
      "Paraguai"
    ],
    [
      "Paolo Alcocer",
      5,
      "MC",
      26,
      "Bolívia"
    ],
    [
      "Gil Antonio Arteaga Orellana",
      14,
      "VOL",
      24,
      "Bolívia"
    ],
    [
      "Hernán Rodríguez",
      24,
      "MEI",
      30,
      "Bolívia"
    ],
    [
      "Andrés Veizaga",
      19,
      "MC",
      30,
      "Bolívia"
    ],
    [
      "Johan Gómez",
      11,
      "ATA",
      32,
      "Colômbia"
    ],
    [
      "Andrés Llano",
      9,
      "PE",
      34,
      "Colômbia"
    ],
    [
      "José Abrego",
      25,
      "PD",
      23,
      "Bolívia"
    ],
    [
      "Pablo Sebastián Postigo Baer",
      15,
      "ATA",
      24,
      "Bolívia"
    ],
    [
      "Samyr Mendoza",
      26,
      "PD",
      19,
      "Bolívia"
    ],
    [
      "Felipe Pasadore",
      32,
      "PE",
      26,
      "Argentina"
    ]
  ],
  "real_oruro": [
    [
      "Israel Pena",
      13,
      "GOL",
      24,
      "Bolívia"
    ],
    [
      "Alex Arancibia",
      1,
      "GOL",
      36,
      "Bolívia"
    ],
    [
      "Juan Kevin Aztete Ajhuacho",
      66,
      "GOL",
      24,
      "Bolívia"
    ],
    [
      "Jhon Villegas",
      23,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Carlos Chore",
      16,
      "ZAG",
      26,
      "Bolívia"
    ],
    [
      "Daniel Castellón",
      15,
      "LE",
      30,
      "Bolívia"
    ],
    [
      "Yamil Vladimir Calle Villca",
      18,
      "LD",
      24,
      "Bolívia"
    ],
    [
      "Leandro Corulo",
      5,
      "ZAG",
      37,
      "Argentina"
    ],
    [
      "Rivaldo Méndez",
      32,
      "LD",
      24,
      "Bolívia"
    ],
    [
      "Reymar José Balceras Cuellar",
      31,
      "LE",
      24,
      "Bolívia"
    ],
    [
      "Jhámil Rodrigo Ari Cruz",
      30,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Ademar Rivera",
      6,
      "VOL",
      30,
      "Bolívia"
    ],
    [
      "Carlos Carrasco",
      2,
      "MC",
      24,
      "Bolívia"
    ],
    [
      "Norman Aderlin Marzana Corrales",
      24,
      "MEI",
      24,
      "Bolívia"
    ],
    [
      "Luis Rey Cartagena",
      17,
      "MC",
      24,
      "Bolívia"
    ],
    [
      "Bryan Ronaldo Puma Alvarez",
      14,
      "VOL",
      24,
      "Bolívia"
    ],
    [
      "Edwin Rivera",
      22,
      "MEI",
      37,
      "Bolívia"
    ],
    [
      "Abdon Jora Colque",
      3,
      "MC",
      24,
      "Bolívia"
    ],
    [
      "Denis Pinto",
      9,
      "ATA",
      31,
      "Bolívia"
    ],
    [
      "Alejandro Barron",
      7,
      "PE",
      27,
      "Bolívia"
    ],
    [
      "Angel Quiñonez",
      10,
      "PD",
      30,
      "Equador"
    ],
    [
      "Yerco René Vallejos",
      19,
      "ATA",
      31,
      "Bolívia"
    ],
    [
      "Anghelo Adrian Jimenez Carrillo",
      28,
      "PD",
      24,
      "Bolívia"
    ],
    [
      "Juan Montenegro",
      50,
      "PE",
      29,
      "Bolívia"
    ]
  ],
  "abb": [
    [
      "Aldair Riascos Ramirez",
      1,
      "GOL",
      24,
      "Bolívia"
    ],
    [
      "Jairo Cuellar",
      25,
      "GOL",
      27,
      "Bolívia"
    ],
    [
      "Rodrigo Huendra Almeida Mendonca",
      23,
      "GOL",
      22,
      "Bolívia"
    ],
    [
      "Sebastián Claure",
      5,
      "ZAG",
      27,
      "Bolívia"
    ],
    [
      "Jean Carlo Riascos Ramírez",
      2,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Carlos Rodrigo Jemio Noriega",
      13,
      "LE",
      24,
      "Bolívia"
    ],
    [
      "Denilson Choque",
      34,
      "LD",
      28,
      "Bolívia"
    ],
    [
      "Fabio Zamora",
      33,
      "ZAG",
      21,
      "Bolívia"
    ],
    [
      "Zinedinne La Fuente",
      42,
      "LD",
      21,
      "Bolívia"
    ],
    [
      "Omar Preciado",
      37,
      "LE",
      27,
      "Colômbia"
    ],
    [
      "Abneet Bharti",
      44,
      "ZAG",
      24,
      "Bolívia"
    ],
    [
      "Alejandro Chumacero",
      3,
      "VOL",
      35,
      "Bolívia"
    ],
    [
      "Andrés Guillermo",
      6,
      "MC",
      20,
      "Bolívia"
    ],
    [
      "Layonel Figueroa",
      7,
      "MEI",
      27,
      "Bolívia"
    ],
    [
      "Emanuel Paniagua",
      10,
      "MC",
      21,
      "Bolívia"
    ],
    [
      "Santiago Paz",
      12,
      "VOL",
      30,
      "Argentina"
    ],
    [
      "Sebastián Reyes",
      22,
      "MEI",
      29,
      "Bolívia"
    ],
    [
      "Pablo Vaca",
      21,
      "MC",
      24,
      "Bolívia"
    ],
    [
      "José Briceño",
      9,
      "ATA",
      24,
      "Bolívia"
    ],
    [
      "Jair Catuy",
      4,
      "PE",
      34,
      "Panamá"
    ],
    [
      "Juan Felipe Fajardo Gallego",
      11,
      "PD",
      24,
      "Bolívia"
    ],
    [
      "Alejandro Camacho",
      19,
      "ATA",
      18,
      "Bolívia"
    ],
    [
      "Gary Rea",
      18,
      "PD",
      23,
      "Bolívia"
    ],
    [
      "Jairo Rojas",
      24,
      "PE",
      20,
      "Bolívia"
    ]
  ],
  "coquimbo_unido": [
    [
      "Cristóbal Dorador",
      21,
      "GOL",
      20,
      "Chile"
    ],
    [
      "Vicente Villegas",
      25,
      "GOL",
      17,
      "Chile"
    ],
    [
      "Diego Sánchez",
      13,
      "GOL",
      39,
      "Chile"
    ],
    [
      "Benjamin Gazzolo",
      2,
      "ZAG",
      29,
      "Chile"
    ],
    [
      "Elvis Hernandez",
      4,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Francisco Salinas",
      17,
      "LE",
      27,
      "Chile"
    ],
    [
      "Joshua Arancibia",
      19,
      "LD",
      22,
      "Chile"
    ],
    [
      "Manuel Fernández",
      3,
      "ZAG",
      37,
      "Uruguai"
    ],
    [
      "Juan Cornejo",
      16,
      "LD",
      36,
      "Chile"
    ],
    [
      "Sebastián Cabrera",
      28,
      "LE",
      28,
      "Chile"
    ],
    [
      "Lukas Soza",
      26,
      "ZAG",
      28,
      "Chile"
    ],
    [
      "Guido Vadalá",
      10,
      "VOL",
      29,
      "Argentina"
    ],
    [
      "Sebastián Galani",
      7,
      "MC",
      29,
      "Chile"
    ],
    [
      "Salvador Cordero",
      14,
      "MEI",
      30,
      "Chile"
    ],
    [
      "Matías Zepeda",
      23,
      "MC",
      22,
      "Chile"
    ],
    [
      "Pablo Rodríguez",
      18,
      "VOL",
      20,
      "Chile"
    ],
    [
      "Alejandro Camargo",
      8,
      "MEI",
      37,
      "Argentina"
    ],
    [
      "Paulo Rojas",
      34,
      "MC",
      18,
      "Chile"
    ],
    [
      "Gonzalo Flores",
      1,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Alejandro Azócar",
      11,
      "PE",
      26,
      "Chile"
    ],
    [
      "Nicolas Johansen",
      9,
      "PD",
      27,
      "Argentina"
    ],
    [
      "Cristian Zavala",
      15,
      "ATA",
      27,
      "Chile"
    ],
    [
      "Martín Barraza",
      20,
      "PD",
      19,
      "Chile"
    ],
    [
      "Lucas Pratto",
      12,
      "PE",
      38,
      "Argentina"
    ]
  ],
  "universidad_catolica_chile": [
    [
      "Vicente Bernedo",
      1,
      "GOL",
      25,
      "Chile"
    ],
    [
      "Francisco Valdés",
      12,
      "GOL",
      20,
      "Chile"
    ],
    [
      "Martín Contreras",
      24,
      "GOL",
      21,
      "Chile"
    ],
    [
      "Daniel Gónzalez",
      2,
      "ZAG",
      24,
      "Chile"
    ],
    [
      "Ignacio Pérez",
      4,
      "ZAG",
      20,
      "Chile"
    ],
    [
      "Sebastián Arancibia",
      6,
      "LE",
      20,
      "Chile"
    ],
    [
      "Agustín García Basso",
      21,
      "LD",
      34,
      "Argentina"
    ],
    [
      "Tomas Astaburuaga",
      23,
      "ZAG",
      30,
      "Chile"
    ],
    [
      "Branco Ampuero",
      19,
      "LD",
      33,
      "Chile"
    ],
    [
      "Eugenio Mena",
      3,
      "LE",
      38,
      "Chile"
    ],
    [
      "Gary Medel",
      17,
      "ZAG",
      39,
      "Chile"
    ],
    [
      "Fernando Zuqui",
      8,
      "VOL",
      35,
      "Argentina"
    ],
    [
      "Justo Giani",
      7,
      "MC",
      27,
      "Argentina"
    ],
    [
      "Matias Palavecino",
      10,
      "MEI",
      28,
      "Argentina"
    ],
    [
      "Cristian Cuevas",
      15,
      "MC",
      31,
      "Chile"
    ],
    [
      "Jimmy Martínez",
      14,
      "VOL",
      29,
      "Chile"
    ],
    [
      "Jhojan Valencia",
      20,
      "MEI",
      30,
      "Colômbia"
    ],
    [
      "Alfred Canales",
      13,
      "MC",
      26,
      "Chile"
    ],
    [
      "Clemente Montes",
      11,
      "ATA",
      25,
      "Chile"
    ],
    [
      "Diego Corral",
      25,
      "PE",
      21,
      "Chile"
    ],
    [
      "Juan Rossel",
      18,
      "PD",
      21,
      "Chile"
    ],
    [
      "Fernando Zampedri",
      9,
      "ATA",
      38,
      "Chile"
    ],
    [
      "Nickolas Pino",
      42,
      "PD",
      20,
      "Chile"
    ],
    [
      "Amaro Pérez",
      43,
      "PE",
      17,
      "Chile"
    ]
  ],
  "universidad_de_chile": [
    [
      "Gabriel Castellón",
      25,
      "GOL",
      33,
      "Chile"
    ],
    [
      "Cristopher Toselli",
      1,
      "GOL",
      38,
      "Chile"
    ],
    [
      "Matías Oteiza",
      38,
      "GOL",
      19,
      "Chile"
    ],
    [
      "Nicolás Ramírez",
      5,
      "ZAG",
      29,
      "Chile"
    ],
    [
      "Igor Lichnovsky",
      3,
      "ZAG",
      32,
      "Chile"
    ],
    [
      "Diego Vargas",
      4,
      "LE",
      24,
      "Bolívia"
    ],
    [
      "Nicolás Fernández",
      6,
      "LD",
      27,
      "Chile"
    ],
    [
      "Agustin Korn",
      2,
      "ZAG",
      19,
      "Chile"
    ],
    [
      "Matías Zaldivia",
      22,
      "LD",
      35,
      "Chile"
    ],
    [
      "Marcelo Morales",
      14,
      "LE",
      23,
      "Chile"
    ],
    [
      "Bianneider Tamayo",
      31,
      "ZAG",
      21,
      "Venezuela"
    ],
    [
      "Israel Poblete",
      8,
      "VOL",
      31,
      "Chile"
    ],
    [
      "Javier Altamirano",
      19,
      "MC",
      27,
      "Chile"
    ],
    [
      "Tobías Reinhart",
      15,
      "MEI",
      26,
      "Argentina"
    ],
    [
      "Jhon Cortes",
      13,
      "MC",
      18,
      "Chile"
    ],
    [
      "Elias Rojas",
      16,
      "VOL",
      19,
      "Chile"
    ],
    [
      "Charles Aránguiz",
      20,
      "MEI",
      37,
      "Chile"
    ],
    [
      "Marcelo Díaz",
      21,
      "MC",
      40,
      "Chile"
    ],
    [
      "Octavio Rivero",
      9,
      "ATA",
      34,
      "Uruguai"
    ],
    [
      "Maximiliano Guerrero",
      7,
      "PE",
      26,
      "Chile"
    ],
    [
      "Juan Martín Lucero",
      18,
      "PD",
      35,
      "Argentina"
    ],
    [
      "Fabian Hormazabal",
      17,
      "ATA",
      30,
      "Chile"
    ],
    [
      "Ignacio Vásquez",
      23,
      "PD",
      20,
      "Chile"
    ],
    [
      "Eduardo Vargas",
      11,
      "PE",
      37,
      "Chile"
    ]
  ],
  "nublense": [
    [
      "Claudio Chandia",
      12,
      "GOL",
      20,
      "Chile"
    ],
    [
      "Nicola Pérez",
      1,
      "GOL",
      36,
      "Uruguai"
    ],
    [
      "Hernán Muñoz",
      25,
      "GOL",
      38,
      "Chile"
    ],
    [
      "Felipe Campos",
      5,
      "ZAG",
      33,
      "Chile"
    ],
    [
      "Carlos Salomón",
      3,
      "ZAG",
      26,
      "Chile"
    ],
    [
      "Pablo Calderón",
      6,
      "LE",
      28,
      "Argentina"
    ],
    [
      "Felipe Reyes",
      2,
      "LD",
      24,
      "Chile"
    ],
    [
      "Lucas Molina",
      11,
      "ZAG",
      22,
      "Chile"
    ],
    [
      "Sebastián Valencia",
      15,
      "LD",
      30,
      "Colômbia"
    ],
    [
      "Diego Sanhueza",
      16,
      "LE",
      24,
      "Chile"
    ],
    [
      "Ignacio Tapia",
      19,
      "ZAG",
      27,
      "Chile"
    ],
    [
      "Osvaldo Bosso",
      4,
      "VOL",
      33,
      "Chile"
    ],
    [
      "Matías Plaza",
      10,
      "MC",
      25,
      "Chile"
    ],
    [
      "Lolo Reyes",
      21,
      "MEI",
      35,
      "Chile"
    ],
    [
      "Giovanni Campusano",
      14,
      "MC",
      33,
      "Chile"
    ],
    [
      "Diego Céspedes",
      18,
      "VOL",
      28,
      "Chile"
    ],
    [
      "Alex Valdés",
      22,
      "MEI",
      24,
      "Chile"
    ],
    [
      "Daniel Saavedra",
      13,
      "MC",
      22,
      "Chile"
    ],
    [
      "Gabriel Graciani",
      8,
      "ATA",
      33,
      "Argentina"
    ],
    [
      "Fernando Ovelar",
      7,
      "PE",
      22,
      "Paraguai"
    ],
    [
      "Franco Rami",
      9,
      "PD",
      23,
      "Argentina"
    ],
    [
      "Joaquin Gonzalez",
      23,
      "ATA",
      25,
      "Chile"
    ],
    [
      "Ignacio Jeraldino",
      20,
      "PD",
      31,
      "Chile"
    ],
    [
      "Giovanny Ávalos",
      29,
      "PE",
      21,
      "Chile"
    ]
  ],
  "palestino": [
    [
      "Sebastián Salas",
      1,
      "GOL",
      25,
      "Chile"
    ],
    [
      "Renato Canto",
      12,
      "GOL",
      20,
      "Chile"
    ],
    [
      "Sebastián Pérez",
      25,
      "GOL",
      36,
      "Chile"
    ],
    [
      "Enzo Roco",
      3,
      "ZAG",
      34,
      "Chile"
    ],
    [
      "Antonio Ceza",
      4,
      "ZAG",
      24,
      "Chile"
    ],
    [
      "Vicente Espinoza",
      2,
      "LE",
      23,
      "Chile"
    ],
    [
      "Jason León",
      23,
      "LD",
      26,
      "Chile"
    ],
    [
      "José Bizama",
      16,
      "ZAG",
      32,
      "Chile"
    ],
    [
      "Simón Pinto",
      22,
      "LD",
      21,
      "Chile"
    ],
    [
      "Dilan Zúñiga",
      28,
      "LE",
      30,
      "Chile"
    ],
    [
      "Ian Gargues",
      29,
      "ZAG",
      21,
      "Chile"
    ],
    [
      "Ariel Martinez",
      10,
      "VOL",
      32,
      "Chile"
    ],
    [
      "Dylan Glaby",
      5,
      "MC",
      30,
      "Argentina"
    ],
    [
      "Nicolás Alonso Meza Muñoz",
      8,
      "MEI",
      24,
      "Chile"
    ],
    [
      "Jonathan Benítez",
      11,
      "MC",
      25,
      "Paraguai"
    ],
    [
      "Sebastian Gallegos",
      18,
      "VOL",
      34,
      "Uruguai"
    ],
    [
      "Joe Abrigo",
      14,
      "MEI",
      31,
      "Chile"
    ],
    [
      "Marcelo Eggel",
      17,
      "MC",
      27,
      "Argentina"
    ],
    [
      "Ronnie Fernández",
      9,
      "ATA",
      35,
      "Chile"
    ],
    [
      "Bryan Carrasco",
      7,
      "PE",
      35,
      "Chile"
    ],
    [
      "Nelson da Silva",
      19,
      "PD",
      30,
      "Argentina"
    ],
    [
      "Gonzalo Tapia",
      20,
      "ATA",
      24,
      "Chile"
    ],
    [
      "Dilan Salgado",
      24,
      "PD",
      23,
      "Chile"
    ],
    [
      "Martín Araya",
      21,
      "PE",
      21,
      "Chile"
    ]
  ],
  "everton_chile": [
    [
      "Lucas Soto",
      8,
      "GOL",
      27,
      "Argentina"
    ],
    [
      "Esteban Kirkman",
      25,
      "GOL",
      24,
      "Chile"
    ],
    [
      "Isaac Esquenazi",
      12,
      "GOL",
      22,
      "Chile"
    ],
    [
      "Hugo Magallanes",
      4,
      "ZAG",
      29,
      "Uruguai"
    ],
    [
      "Vicente Fernández",
      15,
      "ZAG",
      27,
      "Chile"
    ],
    [
      "Diego Oyarzún",
      24,
      "LE",
      33,
      "Chile"
    ],
    [
      "Nicolás Baeza",
      14,
      "LD",
      29,
      "Chile"
    ],
    [
      "Vicente Vega",
      19,
      "ZAG",
      22,
      "Chile"
    ],
    [
      "Martín Guzmán",
      23,
      "LD",
      22,
      "Chile"
    ],
    [
      "Óscar Opazo",
      2,
      "LE",
      36,
      "Chile"
    ],
    [
      "Ramiro González",
      5,
      "ZAG",
      36,
      "Argentina"
    ],
    [
      "Joaquin Moya",
      7,
      "VOL",
      33,
      "Chile"
    ],
    [
      "Alan Medina",
      10,
      "MC",
      28,
      "Uruguai"
    ],
    [
      "Benjamín Berrios",
      21,
      "MEI",
      28,
      "Chile"
    ],
    [
      "Josue Ovalle",
      20,
      "MC",
      26,
      "Chile"
    ],
    [
      "Ricardo Rebolledo",
      16,
      "VOL",
      19,
      "Chile"
    ],
    [
      "Jose Hernandez",
      26,
      "MEI",
      19,
      "Chile"
    ],
    [
      "Amaro Leon",
      28,
      "MC",
      19,
      "Chile"
    ],
    [
      "Julián Alfaro",
      9,
      "ATA",
      25,
      "Chile"
    ],
    [
      "Emiliano Ramos",
      11,
      "PE",
      21,
      "Chile"
    ],
    [
      "Gustavo Charrupi",
      6,
      "PD",
      22,
      "Colômbia"
    ],
    [
      "Cristopher Barrera",
      17,
      "ATA",
      28,
      "Chile"
    ],
    [
      "Jhonny Jesús Gómez Ochoa",
      18,
      "PD",
      24,
      "Chile"
    ],
    [
      "Sebastián Sosa",
      33,
      "PE",
      32,
      "Uruguai"
    ]
  ],
  "cobresal": [
    [
      "Renato González",
      1,
      "GOL",
      17,
      "Chile"
    ],
    [
      "Alejandro Santander",
      12,
      "GOL",
      24,
      "Chile"
    ],
    [
      "Matías Vásquez",
      25,
      "GOL",
      19,
      "Chile"
    ],
    [
      "Rodrigo Sandoval",
      4,
      "ZAG",
      25,
      "Chile"
    ],
    [
      "Axel Fuentes",
      2,
      "ZAG",
      20,
      "Chile"
    ],
    [
      "Benjamín Villarroel",
      3,
      "LE",
      17,
      "Chile"
    ],
    [
      "Franco Bechtholdt",
      16,
      "LD",
      33,
      "Argentina"
    ],
    [
      "Christian Moreno",
      18,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Antonio Castillo",
      15,
      "LD",
      28,
      "Chile"
    ],
    [
      "José Tiznado",
      20,
      "LE",
      32,
      "Chile"
    ],
    [
      "Aaron Astullido",
      22,
      "ZAG",
      26,
      "Venezuela"
    ],
    [
      "Bryan Carvallo",
      10,
      "VOL",
      30,
      "Chile"
    ],
    [
      "Esteban Valencia",
      6,
      "MC",
      27,
      "Chile"
    ],
    [
      "Juan Eduardo Fuentes",
      17,
      "MEI",
      31,
      "Chile"
    ],
    [
      "Benjamin Valenzuela",
      13,
      "MC",
      21,
      "Chile"
    ],
    [
      "Matías Sepúlveda",
      21,
      "VOL",
      27,
      "Chile"
    ],
    [
      "Sergio Carrasco",
      19,
      "MEI",
      27,
      "Espanha"
    ],
    [
      "Matias Contreras",
      35,
      "MC",
      21,
      "Chile"
    ],
    [
      "Julián Brea",
      11,
      "ATA",
      27,
      "Argentina"
    ],
    [
      "Stefan Pino",
      8,
      "PE",
      32,
      "Chile"
    ],
    [
      "César Yanis",
      7,
      "PD",
      30,
      "Panamá"
    ],
    [
      "Yair Guzman",
      9,
      "ATA",
      18,
      "Chile"
    ],
    [
      "Benjamin Ramirez",
      24,
      "PD",
      20,
      "Chile"
    ],
    [
      "Renato Huerta",
      14,
      "PE",
      22,
      "Chile"
    ]
  ],
  "audax_italiano": [
    [
      "Tomás Ahumada",
      1,
      "GOL",
      25,
      "Chile"
    ],
    [
      "Pedro Garrido",
      25,
      "GOL",
      23,
      "Chile"
    ],
    [
      "Cristóbal Piña",
      12,
      "GOL",
      19,
      "Chile"
    ],
    [
      "Cristóbal Muñoz",
      5,
      "ZAG",
      27,
      "Chile"
    ],
    [
      "Felipe Salomoni",
      3,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Martín González",
      2,
      "LE",
      19,
      "Chile"
    ],
    [
      "Enzo Ferrario",
      13,
      "LD",
      26,
      "Chile"
    ],
    [
      "Diego Monreal",
      14,
      "ZAG",
      24,
      "Chile"
    ],
    [
      "Martín Vicente Jiménez Salinas",
      20,
      "LD",
      18,
      "Chile"
    ],
    [
      "Tomás Cayuqueo",
      15,
      "LE",
      20,
      "Chile"
    ],
    [
      "Marcelo Ortiz",
      29,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Mario Sandoval",
      6,
      "VOL",
      35,
      "Chile"
    ],
    [
      "Marco Collao Ramos",
      8,
      "MC",
      28,
      "Chile"
    ],
    [
      "Paolo Guajardo",
      7,
      "MEI",
      23,
      "Chile"
    ],
    [
      "Vicente Zenteno",
      4,
      "MC",
      19,
      "Chile"
    ],
    [
      "Cesar Pinares",
      19,
      "VOL",
      35,
      "Chile"
    ],
    [
      "Oliver Rojas",
      16,
      "MEI",
      26,
      "Chile"
    ],
    [
      "Nicolás Aedo",
      18,
      "MC",
      25,
      "Chile"
    ],
    [
      "Franco Troyansky",
      11,
      "ATA",
      29,
      "Argentina"
    ],
    [
      "Diego Coelho",
      9,
      "PE",
      31,
      "Uruguai"
    ],
    [
      "Rodrigo Cabral",
      10,
      "PD",
      26,
      "Argentina"
    ],
    [
      "Nicolás Orellana",
      24,
      "ATA",
      31,
      "Chile"
    ],
    [
      "Damián Pizarro",
      22,
      "PD",
      21,
      "Chile"
    ],
    [
      "Giovani Chiaverano",
      21,
      "PE",
      21,
      "Argentina"
    ]
  ],
  "huachipato": [
    [
      "Sebastián Mella",
      1,
      "GOL",
      21,
      "Chile"
    ],
    [
      "Christian Bravo",
      12,
      "GOL",
      20,
      "Chile"
    ],
    [
      "Rodrigo Odriozola",
      25,
      "GOL",
      38,
      "Uruguai"
    ],
    [
      "Jose Ignacio Castro",
      4,
      "ZAG",
      25,
      "Chile"
    ],
    [
      "Nelson Guaiquil",
      2,
      "ZAG",
      23,
      "Chile"
    ],
    [
      "Benjamín Mellado",
      3,
      "LE",
      23,
      "Chile"
    ],
    [
      "Cristian Toro",
      20,
      "LD",
      26,
      "Chile"
    ],
    [
      "Maicol León",
      24,
      "ZAG",
      23,
      "Chile"
    ],
    [
      "Rafael Caroca",
      5,
      "LD",
      37,
      "Chile"
    ],
    [
      "Lucas Velásquez",
      27,
      "LE",
      20,
      "Chile"
    ],
    [
      "Benjamín Leiva",
      37,
      "ZAG",
      17,
      "Chile"
    ],
    [
      "Claudio Sepúlveda",
      6,
      "VOL",
      34,
      "Chile"
    ],
    [
      "Martín Cañete",
      10,
      "MC",
      27,
      "Argentina"
    ],
    [
      "Carlos Herrera",
      21,
      "MEI",
      26,
      "Chile"
    ],
    [
      "Nicolás Cárcamo",
      22,
      "MC",
      21,
      "Chile"
    ],
    [
      "Benjamín Ampuero",
      18,
      "VOL",
      20,
      "Chile"
    ],
    [
      "Claudio Torres",
      29,
      "MEI",
      23,
      "Chile"
    ],
    [
      "Harold Antiñirre",
      26,
      "MC",
      24,
      "Chile"
    ],
    [
      "Nicolás Vargas",
      8,
      "ATA",
      20,
      "Costa Rica"
    ],
    [
      "Juan Figueroa",
      11,
      "PE",
      23,
      "Chile"
    ],
    [
      "Lionel Altamirano",
      9,
      "PD",
      34,
      "Argentina"
    ],
    [
      "Mario Briceño",
      7,
      "ATA",
      30,
      "Chile"
    ],
    [
      "Maximiliano Rodríguez",
      15,
      "PD",
      26,
      "Chile"
    ],
    [
      "Cris Martínez",
      23,
      "PE",
      33,
      "Paraguai"
    ]
  ],
  "deportes_la_serena": [
    [
      "Federico Lanzillota",
      1,
      "GOL",
      34,
      "Argentina"
    ],
    [
      "Sebastián Díaz",
      6,
      "GOL",
      23,
      "Argentina"
    ],
    [
      "Eryin Sanhueza",
      22,
      "GOL",
      30,
      "Chile"
    ],
    [
      "Andrés Zanini",
      2,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Lucas Alarcón",
      5,
      "ZAG",
      26,
      "Chile"
    ],
    [
      "Matías Pérez",
      3,
      "LE",
      21,
      "Chile"
    ],
    [
      "Bruno Gutiérrez",
      21,
      "LD",
      24,
      "Chile"
    ],
    [
      "Joaquín Gutierrez",
      16,
      "ZAG",
      24,
      "Chile"
    ],
    [
      "Yahir Salazar",
      17,
      "LD",
      21,
      "Chile"
    ],
    [
      "Matías Pinto",
      29,
      "LE",
      22,
      "Chile"
    ],
    [
      "Ian Rasso",
      34,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Gonzalo Escalante",
      8,
      "VOL",
      33,
      "Argentina"
    ],
    [
      "Francis Mac Allister",
      4,
      "MC",
      31,
      "Argentina"
    ],
    [
      "Felipe Chamorro",
      14,
      "MEI",
      25,
      "Chile"
    ],
    [
      "Matías Marín",
      23,
      "MC",
      27,
      "Chile"
    ],
    [
      "Milovan Velásquez",
      20,
      "VOL",
      19,
      "Chile"
    ],
    [
      "Joan Orellana",
      28,
      "MEI",
      21,
      "Chile"
    ],
    [
      "Martin Zepeda",
      35,
      "MC",
      20,
      "Chile"
    ],
    [
      "Diego Rubio",
      11,
      "ATA",
      33,
      "Chile"
    ],
    [
      "Ángelo Henríquez",
      9,
      "PE",
      32,
      "Chile"
    ],
    [
      "Jeisson Vargas",
      10,
      "PD",
      29,
      "Chile"
    ],
    [
      "Alexander Oroz",
      7,
      "ATA",
      24,
      "Chile"
    ],
    [
      "Gonzalo Figueroa",
      12,
      "PD",
      26,
      "Argentina"
    ],
    [
      "Fabricio Diaz",
      24,
      "PE",
      20,
      "Argentina"
    ]
  ],
  "ohiggins": [
    [
      "Jorge Peña",
      1,
      "GOL",
      26,
      "Chile"
    ],
    [
      "Diego Carreno",
      23,
      "GOL",
      24,
      "Chile"
    ],
    [
      "Omar Carabali",
      31,
      "GOL",
      29,
      "Chile"
    ],
    [
      "Cristián Morales",
      2,
      "ZAG",
      20,
      "Chile"
    ],
    [
      "Luis Pavez",
      6,
      "ZAG",
      31,
      "Chile"
    ],
    [
      "Felipe Faúndez",
      3,
      "LE",
      20,
      "Chile"
    ],
    [
      "Alan Robledo",
      22,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Benjamín Rojas",
      15,
      "ZAG",
      25,
      "Chile"
    ],
    [
      "Nicolás Garrido",
      21,
      "LD",
      24,
      "Chile"
    ],
    [
      "Tomás Avilés",
      17,
      "LE",
      22,
      "Argentina"
    ],
    [
      "Miguel Brizuela",
      33,
      "ZAG",
      29,
      "Argentina"
    ],
    [
      "Bryan Rabello",
      10,
      "VOL",
      32,
      "Chile"
    ],
    [
      "Gabriel Pinto",
      5,
      "MC",
      21,
      "Chile"
    ],
    [
      "Juan Leiva",
      11,
      "MEI",
      33,
      "Chile"
    ],
    [
      "Santiago Toloza",
      7,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Felipe Ogaz",
      8,
      "VOL",
      23,
      "Chile"
    ],
    [
      "Martín Maturana",
      14,
      "MEI",
      22,
      "Chile"
    ],
    [
      "Joaquín Muñoz",
      13,
      "MC",
      17,
      "Chile"
    ],
    [
      "Arnaldo Castillo",
      9,
      "ATA",
      29,
      "Paraguai"
    ],
    [
      "Leandro Díaz",
      20,
      "PE",
      34,
      "Argentina"
    ],
    [
      "Esteban Moreira",
      18,
      "PD",
      24,
      "Chile"
    ],
    [
      "Ignacio Schor",
      25,
      "ATA",
      26,
      "Argentina"
    ],
    [
      "Javier Gutiérrez",
      19,
      "PD",
      18,
      "Chile"
    ],
    [
      "Rodrigo Godoy",
      26,
      "PE",
      21,
      "Chile"
    ]
  ],
  "deportes_concepcion": [
    [
      "Nicolas Araya",
      25,
      "GOL",
      27,
      "Chile"
    ],
    [
      "Nery Veloso",
      12,
      "GOL",
      39,
      "Chile"
    ],
    [
      "Matéo Gonzalez",
      28,
      "GOL",
      21,
      "França"
    ],
    [
      "Diego Carrasco",
      3,
      "ZAG",
      31,
      "Chile"
    ],
    [
      "Ariel Cáceres",
      4,
      "ZAG",
      27,
      "Chile"
    ],
    [
      "Cristian Riquelme",
      23,
      "LE",
      23,
      "Chile"
    ],
    [
      "Norman Rodríguez",
      21,
      "LD",
      28,
      "Uruguai"
    ],
    [
      "Dilan Varas",
      29,
      "ZAG",
      21,
      "Chile"
    ],
    [
      "Fausto Grillo",
      37,
      "LD",
      33,
      "Argentina"
    ],
    [
      "Matías Alonso Bordón Ramirez",
      43,
      "LE",
      24,
      "Chile"
    ],
    [
      "Bryan Vejar",
      11,
      "VOL",
      31,
      "Chile"
    ],
    [
      "Fabrizio Manzo",
      8,
      "MC",
      28,
      "Chile"
    ],
    [
      "Fernando Martínez",
      1,
      "MEI",
      32,
      "Paraguai"
    ],
    [
      "Sebastián Martínez",
      14,
      "MC",
      33,
      "Chile"
    ],
    [
      "Misael Dávila",
      22,
      "VOL",
      35,
      "Chile"
    ],
    [
      "Jorge Henríquez",
      20,
      "MEI",
      32,
      "Chile"
    ],
    [
      "Yonatan Rodríguez",
      18,
      "MC",
      33,
      "Uruguai"
    ],
    [
      "Fernando Romero",
      7,
      "ATA",
      26,
      "Paraguai"
    ],
    [
      "Joaquín Montecinos",
      15,
      "PE",
      31,
      "Chile"
    ],
    [
      "Matías Cavalleri",
      24,
      "PD",
      28,
      "Chile"
    ],
    [
      "Aldrix Jara",
      19,
      "ATA",
      26,
      "Chile"
    ],
    [
      "Carlos Escobar",
      9,
      "PD",
      37,
      "Chile"
    ],
    [
      "Diego Acosta",
      27,
      "PE",
      24,
      "Paraguai"
    ],
    [
      "Ethan Espinoza",
      30,
      "VOL",
      25,
      "Chile"
    ]
  ],
  "deportes_limache": [
    [
      "Matías Borquez",
      1,
      "GOL",
      28,
      "Chile"
    ],
    [
      "César",
      23,
      "GOL",
      34,
      "Brasil"
    ],
    [
      "Martins Smith",
      12,
      "GOL",
      17,
      "Chile"
    ],
    [
      "Carlos Morales",
      7,
      "ZAG",
      26,
      "Chile"
    ],
    [
      "Augosto Aguirre",
      2,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Benjamín Molina",
      3,
      "LE",
      20,
      "Chile"
    ],
    [
      "Axel Alfonzo",
      5,
      "LD",
      22,
      "Paraguai"
    ],
    [
      "Marcelo Flores",
      4,
      "ZAG",
      25,
      "Chile"
    ],
    [
      "Javier Rojas",
      11,
      "LD",
      21,
      "Chile"
    ],
    [
      "Alfonso Parot",
      24,
      "LE",
      37,
      "Chile"
    ],
    [
      "Dylan Escobar",
      33,
      "ZAG",
      26,
      "Chile"
    ],
    [
      "Cesar Fuentes",
      6,
      "VOL",
      33,
      "Chile"
    ],
    [
      "Leonardo Valencia",
      10,
      "MC",
      35,
      "Chile"
    ],
    [
      "Gonzalo Sosa",
      9,
      "MEI",
      21,
      "Argentina"
    ],
    [
      "Hugo Martínez",
      14,
      "MC",
      26,
      "Paraguai"
    ],
    [
      "Jean Meneses",
      16,
      "VOL",
      33,
      "Chile"
    ],
    [
      "Misael Llantén",
      25,
      "MEI",
      27,
      "Chile"
    ],
    [
      "Yerko Gonzalez",
      8,
      "MC",
      25,
      "Chile"
    ],
    [
      "Daniel Castro",
      19,
      "ATA",
      32,
      "Chile"
    ],
    [
      "Vicente Álvarez",
      15,
      "PE",
      20,
      "Chile"
    ],
    [
      "Gonzalo Abán",
      18,
      "PD",
      16,
      "Argentina"
    ],
    [
      "Marcos Arturia",
      26,
      "ATA",
      28,
      "Argentina"
    ],
    [
      "Flavio Moya",
      21,
      "VOL",
      21,
      "Chile"
    ],
    [
      "Dario Martinez",
      31,
      "VOL",
      24,
      "Venezuela"
    ]
  ],
  "millonarios": [
    [
      "James Aguirre",
      12,
      "GOL",
      34,
      "Colômbia"
    ],
    [
      "Javier Burrai",
      1,
      "GOL",
      36,
      "Equador"
    ],
    [
      "Jhostin Orley Diaz Romaña",
      31,
      "GOL",
      24,
      "Colômbia"
    ],
    [
      "Jaine Barreiro",
      4,
      "ZAG",
      32,
      "Colômbia"
    ],
    [
      "Sergio Mosquera",
      6,
      "ZAG",
      32,
      "Colômbia"
    ],
    [
      "Samuel Martín",
      3,
      "LE",
      20,
      "Colômbia"
    ],
    [
      "Jorge Arias",
      17,
      "LD",
      34,
      "Colômbia"
    ],
    [
      "Sebastián Valencia",
      22,
      "ZAG",
      30,
      "Colômbia"
    ],
    [
      "Danovis Banguero",
      20,
      "LD",
      37,
      "Colômbia"
    ],
    [
      "Andres Llinas",
      26,
      "LE",
      29,
      "Colômbia"
    ],
    [
      "Jhomier Guerrero",
      34,
      "ZAG",
      25,
      "Colômbia"
    ],
    [
      "Rodrigo Urena",
      18,
      "VOL",
      33,
      "Chile"
    ],
    [
      "Mateo García",
      19,
      "MC",
      28,
      "Colômbia"
    ],
    [
      "Francisco Chaverra",
      13,
      "MEI",
      26,
      "Colômbia"
    ],
    [
      "Yeiner Romero",
      15,
      "MC",
      18,
      "Colômbia"
    ],
    [
      "Juan Cuadrado",
      7,
      "VOL",
      38,
      "Colômbia"
    ],
    [
      "Sebastián Del Castillo",
      30,
      "MEI",
      22,
      "Equador"
    ],
    [
      "Andrey Estupiñán",
      11,
      "ATA",
      32,
      "Colômbia"
    ],
    [
      "Daniel Ruíz",
      10,
      "PE",
      25,
      "Colômbia"
    ],
    [
      "Leonardo Castro",
      23,
      "PD",
      34,
      "Colômbia"
    ],
    [
      "Rodrigo Contreras",
      27,
      "ATA",
      31,
      "Argentina"
    ],
    [
      "Sebastián Mosquera",
      35,
      "PD",
      20,
      "Colômbia"
    ],
    [
      "Cristian Uparela",
      43,
      "ZAG",
      19,
      "Colômbia"
    ]
  ],
  "independiente_santa_fe": [
    [
      "Andrés Mosquera",
      1,
      "GOL",
      35,
      "Colômbia"
    ],
    [
      "Weibmar Asprilla",
      12,
      "GOL",
      27,
      "Colômbia"
    ],
    [
      "Juan Espitia",
      31,
      "GOL",
      26,
      "Colômbia"
    ],
    [
      "Victor Moreno",
      3,
      "ZAG",
      32,
      "Colômbia"
    ],
    [
      "Mateo Puerta",
      4,
      "ZAG",
      29,
      "Colômbia"
    ],
    [
      "Helibelton Palacios",
      13,
      "LE",
      33,
      "Colômbia"
    ],
    [
      "Jeison Angulo",
      24,
      "LD",
      30,
      "Colômbia"
    ],
    [
      "Yilmar Velázquez",
      20,
      "ZAG",
      27,
      "Colômbia"
    ],
    [
      "Iván Scarpeta",
      15,
      "LD",
      30,
      "Colômbia"
    ],
    [
      "Emanuel Olivera",
      18,
      "LE",
      36,
      "Argentina"
    ],
    [
      "Christian Mafla",
      32,
      "ZAG",
      33,
      "Colômbia"
    ],
    [
      "Alexis Zapata",
      10,
      "VOL",
      31,
      "Colômbia"
    ],
    [
      "Emerson Rodríguez",
      25,
      "MC",
      26,
      "Colômbia"
    ],
    [
      "Daniel Torres",
      16,
      "MEI",
      37,
      "Colômbia"
    ],
    [
      "Jhojan Zúñiga",
      42,
      "MC",
      19,
      "Colômbia"
    ],
    [
      "Cristhian Portocarrero",
      39,
      "VOL",
      19,
      "Colômbia"
    ],
    [
      "Johan Torres",
      7,
      "ATA",
      23,
      "Colômbia"
    ],
    [
      "Omar Fernández",
      8,
      "PE",
      33,
      "Colômbia"
    ],
    [
      "Franco Fagúndez",
      9,
      "PD",
      26,
      "Uruguai"
    ],
    [
      "Kilian Toscano",
      6,
      "ATA",
      22,
      "Colômbia"
    ],
    [
      "Nahuel Bustos",
      19,
      "PD",
      28,
      "Argentina"
    ],
    [
      "Maximiliano Lovera",
      17,
      "PE",
      27,
      "Argentina"
    ],
    [
      "Luis Palacios",
      14,
      "ATA",
      25,
      "Colômbia"
    ],
    [
      "Hugo Rodallega",
      11,
      "ATA",
      41,
      "Colômbia"
    ]
  ],
  "atletico_nacional": [
    [
      "Edimer Zea",
      44,
      "GOL",
      19,
      "Colômbia"
    ],
    [
      "Franco Armani",
      34,
      "GOL",
      40,
      "Argentina"
    ],
    [
      "Andres Román",
      6,
      "ZAG",
      31,
      "Colômbia"
    ],
    [
      "César Haydar",
      4,
      "ZAG",
      25,
      "Colômbia"
    ],
    [
      "Neider Parra",
      3,
      "LE",
      21,
      "Colômbia"
    ],
    [
      "Andrés Reyes",
      15,
      "LD",
      27,
      "Colômbia"
    ],
    [
      "William Tesillo",
      16,
      "ZAG",
      36,
      "Colômbia"
    ],
    [
      "Milton Casco",
      20,
      "LD",
      38,
      "Argentina"
    ],
    [
      "Yaicar Perlaza",
      27,
      "LE",
      23,
      "Colômbia"
    ],
    [
      "Andrés Marín",
      26,
      "ZAG",
      19,
      "Colômbia"
    ],
    [
      "Edwin Cardona",
      10,
      "VOL",
      34,
      "Colômbia"
    ],
    [
      "Mateus Uribe",
      8,
      "MC",
      35,
      "Colômbia"
    ],
    [
      "James Rodríguez",
      23,
      "MEI",
      35,
      "Colômbia"
    ],
    [
      "Jorman Campuzano",
      21,
      "MC",
      30,
      "Colômbia"
    ],
    [
      "Elías Cabrera",
      22,
      "VOL",
      23,
      "Argentina"
    ],
    [
      "Elkin Rivero",
      14,
      "MEI",
      20,
      "Colômbia"
    ],
    [
      "Kevin Parra",
      30,
      "MC",
      23,
      "Colômbia"
    ],
    [
      "Alfredo Morelos",
      9,
      "ATA",
      30,
      "Colômbia"
    ],
    [
      "Marlos Moreno",
      7,
      "PE",
      30,
      "Colômbia"
    ],
    [
      "Juan Manuel Rengifo",
      19,
      "PD",
      21,
      "Colômbia"
    ],
    [
      "Juan Rosa",
      24,
      "ATA",
      19,
      "Colômbia"
    ],
    [
      "Andrés Sarmiento",
      29,
      "PD",
      28,
      "Colômbia"
    ],
    [
      "Emanuel Benitez",
      32,
      "PE",
      24,
      "Colômbia"
    ],
    [
      "Samuel Velásquez",
      33,
      "VOL",
      23,
      "Colômbia"
    ]
  ],
  "junior_barranquilla": [
    [
      "Mauro Silveira",
      1,
      "GOL",
      26,
      "Uruguai"
    ],
    [
      "Jaime Acosta",
      12,
      "GOL",
      25,
      "Colômbia"
    ],
    [
      "Jefersson Martínez",
      30,
      "GOL",
      33,
      "Colômbia"
    ],
    [
      "Edwin Herrera",
      3,
      "ZAG",
      28,
      "Colômbia"
    ],
    [
      "Pablo Ortíz",
      23,
      "ZAG",
      26,
      "Colômbia"
    ],
    [
      "Jean Carlos Pestaña",
      24,
      "LE",
      29,
      "Colômbia"
    ],
    [
      "Carlos Pérez",
      16,
      "LD",
      19,
      "Colômbia"
    ],
    [
      "Jeison Suárez",
      26,
      "ZAG",
      29,
      "Colômbia"
    ],
    [
      "Daniel Socarras",
      34,
      "LD",
      19,
      "Colômbia"
    ],
    [
      "Francisco Calvo",
      2,
      "LE",
      34,
      "Costa Rica"
    ],
    [
      "Junior Hernández",
      4,
      "ZAG",
      27,
      "Colômbia"
    ],
    [
      "Harold Rivera",
      7,
      "VOL",
      33,
      "Colômbia"
    ],
    [
      "Yimmi Chará",
      8,
      "MC",
      35,
      "Colômbia"
    ],
    [
      "Daniel Rivera",
      5,
      "MEI",
      27,
      "Colômbia"
    ],
    [
      "Dilan Villarreal",
      6,
      "MC",
      18,
      "Colômbia"
    ],
    [
      "Juan David Rios",
      14,
      "VOL",
      35,
      "Colômbia"
    ],
    [
      "Jesús Rivas",
      22,
      "MEI",
      29,
      "Colômbia"
    ],
    [
      "Jannenson Sarmiento",
      20,
      "MC",
      27,
      "Colômbia"
    ],
    [
      "Luis Muriel",
      10,
      "ATA",
      35,
      "Colômbia"
    ],
    [
      "Guillermo Paiva",
      9,
      "PE",
      29,
      "Paraguai"
    ],
    [
      "Francisco Fydriszewski",
      19,
      "PD",
      33,
      "Argentina"
    ],
    [
      "Deiber Caicedo",
      25,
      "ATA",
      26,
      "Colômbia"
    ],
    [
      "Kevin Pérez",
      18,
      "PD",
      29,
      "Colômbia"
    ],
    [
      "Joel Canchimbo",
      21,
      "PE",
      21,
      "Colômbia"
    ]
  ],
  "independiente_medellin": [
    [
      "Simón Romero",
      12,
      "GOL",
      20,
      "Colômbia"
    ],
    [
      "Luis Vásquez",
      1,
      "GOL",
      30,
      "Colômbia"
    ],
    [
      "Joaquín Varela",
      5,
      "ZAG",
      28,
      "Uruguai"
    ],
    [
      "Frank Fabra",
      18,
      "ZAG",
      35,
      "Colômbia"
    ],
    [
      "Alfonso Simarra",
      19,
      "LE",
      26,
      "Colômbia"
    ],
    [
      "Jhan Mena",
      13,
      "LD",
      20,
      "Colômbia"
    ],
    [
      "Esneyder Mena",
      26,
      "ZAG",
      29,
      "Colômbia"
    ],
    [
      "Luis Escorcia",
      39,
      "LD",
      22,
      "Colômbia"
    ],
    [
      "Hanser Angulo",
      2,
      "LE",
      23,
      "Colômbia"
    ],
    [
      "Daniel Cataño",
      10,
      "VOL",
      34,
      "Colômbia"
    ],
    [
      "Didier Moreno",
      6,
      "MC",
      35,
      "Colômbia"
    ],
    [
      "Juan Fernando Quintero",
      8,
      "MEI",
      33,
      "Colômbia"
    ],
    [
      "Léider Berrío",
      7,
      "MC",
      28,
      "Colômbia"
    ],
    [
      "Agustín Martegani",
      21,
      "VOL",
      26,
      "Argentina"
    ],
    [
      "Halam Loboa",
      16,
      "MEI",
      20,
      "Colômbia"
    ],
    [
      "Nivaldo Erazo",
      24,
      "MC",
      19,
      "Colômbia"
    ],
    [
      "Yony González",
      11,
      "ATA",
      32,
      "Colômbia"
    ],
    [
      "Jeison Medina",
      9,
      "PE",
      31,
      "Colômbia"
    ],
    [
      "Anderson Murillo",
      3,
      "PD",
      17,
      "Colômbia"
    ],
    [
      "Jackson Arley Martínez Valencia",
      15,
      "ATA",
      24,
      "Colômbia"
    ],
    [
      "Carlos Gonzalez",
      32,
      "PD",
      26,
      "Colômbia"
    ],
    [
      "Andrés Dávila",
      28,
      "PE",
      19,
      "Colômbia"
    ],
    [
      "Diego Moreno",
      31,
      "VOL",
      30,
      "Colômbia"
    ],
    [
      "Keiner Klinger",
      34,
      "VOL",
      19,
      "Colômbia"
    ]
  ],
  "america_cali": [
    [
      "Juan Pablo Montoya",
      12,
      "GOL",
      28,
      "Colômbia"
    ],
    [
      "Alejandro Benítez",
      37,
      "GOL",
      19,
      "Colômbia"
    ],
    [
      "Marlon Torres",
      2,
      "ZAG",
      30,
      "Colômbia"
    ],
    [
      "Nicolás Hernández",
      22,
      "ZAG",
      28,
      "Colômbia"
    ],
    [
      "Brayan Correa",
      16,
      "LE",
      22,
      "Colômbia"
    ],
    [
      "Cristian Tovar",
      24,
      "LD",
      28,
      "Colômbia"
    ],
    [
      "Marcos Mina",
      14,
      "ZAG",
      27,
      "Colômbia"
    ],
    [
      "Mateo Castillo Márquez",
      13,
      "LD",
      23,
      "Colômbia"
    ],
    [
      "Omar Bertel",
      30,
      "LE",
      30,
      "Colômbia"
    ],
    [
      "Brayan Córdoba",
      44,
      "ZAG",
      27,
      "Colômbia"
    ],
    [
      "Yeison Guzmán",
      10,
      "VOL",
      28,
      "Colômbia"
    ],
    [
      "Josen Escobar",
      5,
      "MC",
      22,
      "Colômbia"
    ],
    [
      "José Cavadía",
      6,
      "MEI",
      21,
      "Colômbia"
    ],
    [
      "Rafael Carrascal",
      15,
      "MC",
      34,
      "Colômbia"
    ],
    [
      "Yani Quintero",
      18,
      "VOL",
      24,
      "Colômbia"
    ],
    [
      "Yhorman Hurtado",
      26,
      "MEI",
      30,
      "Colômbia"
    ],
    [
      "Juan Aponzá",
      31,
      "MC",
      18,
      "Colômbia"
    ],
    [
      "Jhon Murillo",
      7,
      "ATA",
      31,
      "Venezuela"
    ],
    [
      "Jorge Valencia",
      9,
      "PE",
      30,
      "Equador"
    ],
    [
      "Jhon Palacios",
      19,
      "PD",
      21,
      "Colômbia"
    ],
    [
      "Luis Quiñones",
      23,
      "ATA",
      35,
      "Colômbia"
    ],
    [
      "Tomás Ángel",
      21,
      "PD",
      23,
      "Colômbia"
    ],
    [
      "Jan Lucumí",
      17,
      "PE",
      22,
      "Colômbia"
    ],
    [
      "Adrián Ramos",
      20,
      "ATA",
      40,
      "Colômbia"
    ]
  ],
  "deportes_tolima": [
    [
      "Neto",
      1,
      "GOL",
      34,
      "Brasil"
    ],
    [
      "Miguel Ortega",
      13,
      "GOL",
      31,
      "México"
    ],
    [
      "Gali Balanta",
      23,
      "GOL",
      24,
      "Colômbia"
    ],
    [
      "Juan Mera",
      5,
      "ZAG",
      24,
      "Colômbia"
    ],
    [
      "Anderson Angulo",
      2,
      "ZAG",
      30,
      "Colômbia"
    ],
    [
      "Jan Angulo",
      3,
      "LE",
      25,
      "Colômbia"
    ],
    [
      "Jherson Mosquera",
      33,
      "LD",
      27,
      "Colômbia"
    ],
    [
      "Shean Barbosa",
      30,
      "ZAG",
      22,
      "Colômbia"
    ],
    [
      "Luis Sánchez",
      10,
      "VOL",
      26,
      "Colômbia"
    ],
    [
      "Cristian Trujillo",
      6,
      "MC",
      28,
      "Colômbia"
    ],
    [
      "Homer Martínez",
      14,
      "MEI",
      29,
      "Colômbia"
    ],
    [
      "Victor Reyes",
      16,
      "MC",
      19,
      "Colômbia"
    ],
    [
      "Sebastián Guzmán",
      32,
      "VOL",
      29,
      "Colômbia"
    ],
    [
      "Yoimar Moreno",
      31,
      "MEI",
      19,
      "Colômbia"
    ],
    [
      "Jader Valencia",
      11,
      "ATA",
      27,
      "Colômbia"
    ],
    [
      "Jorge Cabezas",
      7,
      "PE",
      23,
      "Colômbia"
    ],
    [
      "Sergio Aguayo",
      15,
      "PD",
      24,
      "México"
    ],
    [
      "Santiago Joven",
      19,
      "ATA",
      18,
      "Colômbia"
    ],
    [
      "Edwar López",
      28,
      "PD",
      31,
      "Colômbia"
    ],
    [
      "Néifer Sánchez",
      29,
      "PE",
      19,
      "Colômbia"
    ]
  ],
  "deportivo_pereira": [
    [
      "Juan Betancourth",
      12,
      "GOL",
      22,
      "Colômbia"
    ],
    [
      "Jorge Martínez",
      1,
      "GOL",
      20,
      "Colômbia"
    ],
    [
      "Danilo Ortiz",
      6,
      "ZAG",
      34,
      "Paraguai"
    ],
    [
      "Walmer Pacheco",
      21,
      "ZAG",
      31,
      "Colômbia"
    ],
    [
      "Richard Rentería",
      17,
      "LE",
      30,
      "Colômbia"
    ],
    [
      "Jordy Monroy",
      20,
      "LD",
      30,
      "Armênia"
    ],
    [
      "Fabio Delgado",
      25,
      "ZAG",
      27,
      "Colômbia"
    ],
    [
      "Santiago Aguilar",
      15,
      "LD",
      28,
      "Colômbia"
    ],
    [
      "Eber Moreno",
      16,
      "LE",
      24,
      "Colômbia"
    ],
    [
      "Tobías Bovone",
      23,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Sebastian Acosta",
      10,
      "VOL",
      32,
      "Colômbia"
    ],
    [
      "Jorge Bermúdez",
      5,
      "MC",
      25,
      "Colômbia"
    ],
    [
      "Miguel Palacios",
      24,
      "MEI",
      21,
      "Colômbia"
    ],
    [
      "Ederson Moreno",
      14,
      "MC",
      32,
      "Colômbia"
    ],
    [
      "Miguel Aguirre",
      19,
      "VOL",
      19,
      "Colômbia"
    ],
    [
      "Jhon Montoya",
      26,
      "MEI",
      20,
      "Colômbia"
    ],
    [
      "Luis Moreno",
      37,
      "MC",
      25,
      "Colômbia"
    ],
    [
      "Felipe Mosquera",
      8,
      "ATA",
      24,
      "Colômbia"
    ],
    [
      "Nicolás Rengifo",
      3,
      "PE",
      19,
      "Peru"
    ],
    [
      "Jhon Largacha",
      11,
      "PD",
      25,
      "Colômbia"
    ],
    [
      "Yuber Quiñones",
      13,
      "ATA",
      24,
      "Colômbia"
    ],
    [
      "Anderson Plata",
      7,
      "PD",
      36,
      "Colômbia"
    ],
    [
      "Marco Pérez",
      18,
      "PE",
      36,
      "Colômbia"
    ],
    [
      "Juan Morales",
      27,
      "ATA",
      22,
      "Colômbia"
    ]
  ],
  "atletico_bucaramanga": [
    [
      "Cristopher Fiermarin",
      25,
      "GOL",
      28,
      "Uruguai"
    ],
    [
      "Luis Matheus",
      16,
      "GOL",
      20,
      "Colômbia"
    ],
    [
      "Diego Novoa",
      12,
      "GOL",
      37,
      "Colômbia"
    ],
    [
      "José Daniel García",
      4,
      "ZAG",
      23,
      "Colômbia"
    ],
    [
      "Nilson Castrillón",
      6,
      "ZAG",
      30,
      "Colômbia"
    ],
    [
      "Carlos Romaña",
      23,
      "LE",
      27,
      "Colômbia"
    ],
    [
      "Emmanuel Valencia",
      18,
      "LD",
      24,
      "Colômbia"
    ],
    [
      "Omar Albornoz",
      80,
      "ZAG",
      31,
      "Colômbia"
    ],
    [
      "Edwin Fabri Castro",
      22,
      "VOL",
      34,
      "Colômbia"
    ],
    [
      "José Ortiz",
      24,
      "MC",
      28,
      "Colômbia"
    ],
    [
      "Enmerson Batalla",
      17,
      "MEI",
      25,
      "Colômbia"
    ],
    [
      "Keyson David Quinto Perea",
      13,
      "MC",
      24,
      "Colômbia"
    ],
    [
      "Victor Cantillo",
      30,
      "VOL",
      33,
      "Colômbia"
    ],
    [
      "Leonardo Flores",
      28,
      "MEI",
      31,
      "Venezuela"
    ],
    [
      "Nilzo Ramírez",
      32,
      "MC",
      21,
      "Colômbia"
    ],
    [
      "Fredy Salazar",
      11,
      "ATA",
      31,
      "Colômbia"
    ],
    [
      "Brandon Caicedo",
      9,
      "PE",
      25,
      "Colômbia"
    ],
    [
      "Adrián Murillo",
      5,
      "PD",
      20,
      "Colômbia"
    ],
    [
      "Aldair Zárate",
      20,
      "ATA",
      27,
      "Colômbia"
    ],
    [
      "Luciano Pons",
      27,
      "PD",
      36,
      "Argentina"
    ],
    [
      "Felix Charrupí",
      70,
      "VOL",
      25,
      "Colômbia"
    ]
  ],
  "deportivo_pasto": [
    [
      "Ederson Cabezas",
      1,
      "GOL",
      26,
      "Colômbia"
    ],
    [
      "Cristian Valderrama",
      2,
      "GOL",
      24,
      "Colômbia"
    ],
    [
      "Luis Marquínez",
      24,
      "GOL",
      19,
      "Colômbia"
    ],
    [
      "Juan Carlos David Revollo Sarmiento",
      4,
      "ZAG",
      24,
      "Colômbia"
    ],
    [
      "Heiler Moreno",
      26,
      "ZAG",
      18,
      "Colômbia"
    ],
    [
      "Luis Enrique Medina Lucumi",
      30,
      "LE",
      24,
      "Colômbia"
    ],
    [
      "Michael Steven Mosquera Madrid",
      38,
      "LD",
      24,
      "Colômbia"
    ],
    [
      "Juan Sebastian Arboleda Fajardo",
      41,
      "ZAG",
      24,
      "Colômbia"
    ],
    [
      "Francisco Meza",
      3,
      "LD",
      35,
      "Colômbia"
    ],
    [
      "Mateo Rodas",
      5,
      "LE",
      28,
      "Colômbia"
    ],
    [
      "Miguel Pernía",
      6,
      "ZAG",
      26,
      "Venezuela"
    ],
    [
      "Jonathan Perlaza",
      7,
      "VOL",
      25,
      "Colômbia"
    ],
    [
      "Frank Martínez",
      13,
      "MC",
      19,
      "Colômbia"
    ],
    [
      "Kevin Daniel Santacruz Andrade",
      8,
      "MEI",
      24,
      "Colômbia"
    ],
    [
      "Juan David Quintero Pantoja",
      43,
      "MC",
      24,
      "Colômbia"
    ],
    [
      "Kevin Castro",
      9,
      "VOL",
      27,
      "Colômbia"
    ],
    [
      "Felipe Ordóñez",
      10,
      "MEI",
      22,
      "Colômbia"
    ],
    [
      "Patrick Preciado",
      19,
      "ATA",
      21,
      "Colômbia"
    ],
    [
      "Jose David Solarte Giron",
      22,
      "PE",
      24,
      "Colômbia"
    ],
    [
      "Yinier Perea",
      21,
      "PD",
      24,
      "Colômbia"
    ],
    [
      "Hervin Goyes",
      27,
      "ATA",
      20,
      "Colômbia"
    ],
    [
      "Tomás Blandón Vélez",
      28,
      "PD",
      24,
      "Colômbia"
    ],
    [
      "Edgar Garcia",
      31,
      "PE",
      24,
      "Colômbia"
    ],
    [
      "Didier Chillambo Quiñónez",
      37,
      "ATA",
      24,
      "Colômbia"
    ]
  ],
  "deportivo_cali": [
    [
      "Pedro Gallese",
      1,
      "GOL",
      36,
      "Peru"
    ],
    [
      "Santiago Mondragón",
      32,
      "GOL",
      18,
      "Colômbia"
    ],
    [
      "Alejandro Rodríguez",
      38,
      "GOL",
      25,
      "Colômbia"
    ],
    [
      "José David Moya",
      2,
      "ZAG",
      34,
      "Colômbia"
    ],
    [
      "Fernando Álvarez",
      4,
      "ZAG",
      23,
      "Colômbia"
    ],
    [
      "Ronaldo Pájaro",
      6,
      "LE",
      24,
      "Colômbia"
    ],
    [
      "Leyser Chaverra",
      15,
      "LD",
      29,
      "Colômbia"
    ],
    [
      "José Caldera",
      12,
      "ZAG",
      24,
      "Colômbia"
    ],
    [
      "Kazalan Suárez",
      24,
      "LD",
      24,
      "Colômbia"
    ],
    [
      "Keimer Sandoval",
      16,
      "LE",
      21,
      "Colômbia"
    ],
    [
      "Santiago Vallecilla",
      3,
      "ZAG",
      17,
      "Colômbia"
    ],
    [
      "Daniel Giraldo",
      8,
      "VOL",
      34,
      "Colômbia"
    ],
    [
      "Gustavo Cuéllar",
      5,
      "MC",
      34,
      "Colômbia"
    ],
    [
      "Nicolas Benedetti",
      21,
      "MEI",
      29,
      "Colômbia"
    ],
    [
      "Alexis Castillo Manyoma",
      14,
      "MC",
      23,
      "Colômbia"
    ],
    [
      "Kevin Suárez",
      29,
      "VOL",
      19,
      "Colômbia"
    ],
    [
      "Santiago Martínez",
      43,
      "MEI",
      20,
      "Colômbia"
    ],
    [
      "Miguel Correa",
      36,
      "MC",
      24,
      "Colômbia"
    ],
    [
      "Juan Dinenno",
      9,
      "ATA",
      32,
      "Argentina"
    ],
    [
      "Eduard Bello",
      20,
      "PE",
      31,
      "Venezuela"
    ],
    [
      "Johan Andrés Martínez",
      19,
      "PD",
      24,
      "Colômbia"
    ],
    [
      "Avilés Hurtado",
      18,
      "ATA",
      39,
      "Colômbia"
    ],
    [
      "Matías Botero Ramirez",
      45,
      "PD",
      24,
      "Colômbia"
    ],
    [
      "Carlos Bacca",
      70,
      "PE",
      40,
      "Colômbia"
    ]
  ],
  "once_caldas": [
    [
      "Juan Gallego",
      25,
      "GOL",
      22,
      "Colômbia"
    ],
    [
      "Joan Parra",
      1,
      "GOL",
      26,
      "Colômbia"
    ],
    [
      "Jesús Camargo",
      2,
      "GOL",
      29,
      "Venezuela"
    ],
    [
      "Jorge Cardona",
      3,
      "ZAG",
      27,
      "Colômbia"
    ],
    [
      "Andrés Correa",
      4,
      "ZAG",
      32,
      "Colômbia"
    ],
    [
      "Efraín Navarro",
      5,
      "LE",
      27,
      "Colômbia"
    ],
    [
      "Juan Castano",
      16,
      "LD",
      28,
      "Colômbia"
    ],
    [
      "Juan Patiño",
      33,
      "ZAG",
      28,
      "Colômbia"
    ],
    [
      "Daniel Londoño",
      30,
      "LD",
      31,
      "Colômbia"
    ],
    [
      "Juan Pablo Nieto",
      6,
      "VOL",
      33,
      "Colômbia"
    ],
    [
      "Daniel Alejandro Marmolejo Tejada",
      7,
      "MC",
      24,
      "Colômbia"
    ],
    [
      "Andrés Roa",
      20,
      "MEI",
      33,
      "Colômbia"
    ],
    [
      "Andres Colorado",
      23,
      "MC",
      28,
      "Colômbia"
    ],
    [
      "Jaime Alvarado Hoyos",
      15,
      "VOL",
      27,
      "Colômbia"
    ],
    [
      "Tomas García",
      19,
      "MEI",
      20,
      "Colômbia"
    ],
    [
      "Jefry Zapata",
      14,
      "MC",
      26,
      "Colômbia"
    ],
    [
      "Michael Barrios",
      8,
      "ATA",
      35,
      "Colômbia"
    ],
    [
      "Luis Gómez",
      9,
      "PE",
      27,
      "Colômbia"
    ],
    [
      "Helieyker Guzman",
      21,
      "PD",
      20,
      "Colômbia"
    ],
    [
      "Dayro Moreno",
      17,
      "ATA",
      41,
      "Colômbia"
    ],
    [
      "Edwin Torres",
      29,
      "PD",
      29,
      "Colômbia"
    ],
    [
      "Mateo Zuleta",
      28,
      "VOL",
      24,
      "Colômbia"
    ],
    [
      "Jorman Beltran",
      31,
      "VOL",
      27,
      "Colômbia"
    ],
    [
      "Jader Quiñónes",
      42,
      "MC",
      26,
      "Colômbia"
    ]
  ],
  "internacional_bogota": [
    [
      "Simón Zapata",
      30,
      "GOL",
      20,
      "Colômbia"
    ],
    [
      "Kevin Cataño",
      33,
      "GOL",
      23,
      "Colômbia"
    ],
    [
      "Carlos Vivas",
      2,
      "ZAG",
      24,
      "Venezuela"
    ],
    [
      "Miguel Amaya",
      6,
      "ZAG",
      22,
      "Colômbia"
    ],
    [
      "Yulián Gómez",
      16,
      "LE",
      29,
      "Colômbia"
    ],
    [
      "Agustín Irazoque",
      26,
      "LD",
      27,
      "Argentina"
    ],
    [
      "Larry Vásquez",
      5,
      "VOL",
      35,
      "Colômbia"
    ],
    [
      "Dewar Victoria",
      8,
      "MC",
      25,
      "Colômbia"
    ],
    [
      "Ruben Manjarres",
      24,
      "MEI",
      26,
      "Colômbia"
    ],
    [
      "Fabian Chaverra",
      17,
      "MC",
      23,
      "Colômbia"
    ],
    [
      "Jhon Jaider Steven Palomeque Calvo",
      32,
      "VOL",
      24,
      "Colômbia"
    ],
    [
      "Cristián Dájome",
      11,
      "ATA",
      32,
      "Colômbia"
    ],
    [
      "Facundo Boné",
      10,
      "PE",
      31,
      "Uruguai"
    ],
    [
      "Fabricio Sanguinetti",
      7,
      "PD",
      26,
      "Uruguai"
    ],
    [
      "Johan Caballero",
      23,
      "ATA",
      28,
      "Colômbia"
    ],
    [
      "Ronaldo Julio",
      25,
      "PD",
      21,
      "Colômbia"
    ],
    [
      "Yeider García",
      19,
      "PE",
      24,
      "Colômbia"
    ],
    [
      "Sebastián David Girado Díaz",
      22,
      "ATA",
      24,
      "Colômbia"
    ],
    [
      "Emanuel Fernando Arboleda Hernández",
      18,
      "ATA",
      24,
      "Colômbia"
    ],
    [
      "Emilio Gutiérrez",
      27,
      "PE",
      20,
      "Colômbia"
    ],
    [
      "Jhon Vásquez",
      1,
      "PD",
      31,
      "Colômbia"
    ]
  ],
  "fortaleza_ceif": [
    [
      "Williams Barlasina",
      1,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Cristian Santander",
      12,
      "GOL",
      23,
      "Colômbia"
    ],
    [
      "Michael Barragán",
      22,
      "GOL",
      22,
      "Colômbia"
    ],
    [
      "Edwin Cabezas",
      4,
      "ZAG",
      21,
      "Colômbia"
    ],
    [
      "Jeferson Medina",
      5,
      "ZAG",
      20,
      "Colômbia"
    ],
    [
      "Juan Castillo",
      23,
      "LE",
      24,
      "Colômbia"
    ],
    [
      "Santiago Cuero",
      15,
      "LD",
      22,
      "Colômbia"
    ],
    [
      "Joan Cajares",
      16,
      "ZAG",
      23,
      "Colômbia"
    ],
    [
      "Adrian Mosquera Rentería",
      35,
      "LD",
      24,
      "Colômbia"
    ],
    [
      "Sebastián Navarro",
      8,
      "VOL",
      26,
      "Colômbia"
    ],
    [
      "Jhon Velázquez",
      10,
      "MC",
      31,
      "Colômbia"
    ],
    [
      "Yesid Díaz",
      6,
      "MEI",
      29,
      "Colômbia"
    ],
    [
      "Harold Balanta",
      18,
      "MC",
      28,
      "Colômbia"
    ],
    [
      "Jordan Garcia",
      25,
      "VOL",
      18,
      "Colômbia"
    ],
    [
      "Brandón Mejía",
      13,
      "MEI",
      20,
      "Colômbia"
    ],
    [
      "Mariano Vazquez",
      32,
      "MC",
      34,
      "Argentina"
    ],
    [
      "Juan Sebastian Herrera",
      9,
      "ATA",
      32,
      "Colômbia"
    ],
    [
      "Ítalo Montaño",
      7,
      "PE",
      27,
      "Colômbia"
    ],
    [
      "Jhonier Blanco",
      20,
      "PD",
      26,
      "Colômbia"
    ],
    [
      "Jhonier Salas",
      24,
      "ATA",
      23,
      "Colômbia"
    ],
    [
      "Julio Sinisterra",
      2,
      "PD",
      17,
      "Colômbia"
    ],
    [
      "Teun Wilke",
      29,
      "PE",
      24,
      "México"
    ],
    [
      "Richardson Rivas",
      26,
      "VOL",
      21,
      "Colômbia"
    ],
    [
      "Santiago Vivas",
      28,
      "VOL",
      20,
      "Colômbia"
    ]
  ],
  "cucuta_deportivo": [
    [
      "Juan David Ramírez",
      1,
      "GOL",
      29,
      "Colômbia"
    ],
    [
      "Federico Abadía",
      12,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Diego Munoz",
      24,
      "GOL",
      24,
      "Colômbia"
    ],
    [
      "Hernán Ezequiel Lópes",
      2,
      "ZAG",
      35,
      "Argentina"
    ],
    [
      "Diego Calcaterra",
      3,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Samir Mayo",
      23,
      "LE",
      23,
      "Colômbia"
    ],
    [
      "Leison Ochoa",
      17,
      "LD",
      26,
      "Colômbia"
    ],
    [
      "Tobías Sánchez",
      22,
      "ZAG",
      24,
      "Colômbia"
    ],
    [
      "Brayan Montaño",
      30,
      "LD",
      24,
      "Colômbia"
    ],
    [
      "Mauricio Duarte",
      27,
      "LE",
      34,
      "Colômbia"
    ],
    [
      "Juan Ceballos",
      8,
      "VOL",
      27,
      "Colômbia"
    ],
    [
      "Gustavo Torres",
      11,
      "MC",
      30,
      "Colômbia"
    ],
    [
      "Víctor Mejía",
      5,
      "MEI",
      33,
      "Colômbia"
    ],
    [
      "Leider Berdugo",
      10,
      "MC",
      24,
      "Colômbia"
    ],
    [
      "Jader Manyoma",
      7,
      "VOL",
      22,
      "Colômbia"
    ],
    [
      "Kevin Londoño",
      16,
      "MEI",
      26,
      "Colômbia"
    ],
    [
      "Santiago Vásquez",
      15,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Jhon Quiñónes",
      4,
      "ATA",
      22,
      "Colômbia"
    ],
    [
      "Jaime Peralta",
      9,
      "PE",
      21,
      "Colômbia"
    ],
    [
      "Kevin Tamayo",
      14,
      "PD",
      27,
      "Colômbia"
    ],
    [
      "Dayan Pérez",
      20,
      "ATA",
      18,
      "Colômbia"
    ],
    [
      "Marlon Carabalí",
      21,
      "PD",
      23,
      "Colômbia"
    ],
    [
      "Cristian Camilo Córdoba Palacios",
      18,
      "PE",
      24,
      "Colômbia"
    ],
    [
      "Breyner Rodríguez",
      13,
      "VOL",
      20,
      "Colômbia"
    ]
  ],
  "alianza_fc_col": [
    [
      "Juan Chaverra",
      12,
      "GOL",
      34,
      "Colômbia"
    ],
    [
      "Antonio Simancas",
      13,
      "GOL",
      24,
      "Colômbia"
    ],
    [
      "Eduar Esteban",
      1,
      "GOL",
      26,
      "Colômbia"
    ],
    [
      "Kevin Moreno",
      3,
      "ZAG",
      26,
      "Colômbia"
    ],
    [
      "Pedro Franco",
      5,
      "ZAG",
      35,
      "Colômbia"
    ],
    [
      "Sebastián Quiñones",
      2,
      "LE",
      20,
      "Colômbia"
    ],
    [
      "Eduardo Banguero",
      24,
      "LD",
      25,
      "Colômbia"
    ],
    [
      "Jesús Figueroa",
      22,
      "ZAG",
      30,
      "Colômbia"
    ],
    [
      "Juan Viveros",
      32,
      "LD",
      23,
      "Colômbia"
    ],
    [
      "Jhildrey Lasso",
      33,
      "LE",
      24,
      "Colômbia"
    ],
    [
      "Joseb Mosquera",
      30,
      "ZAG",
      24,
      "Colômbia"
    ],
    [
      "Jair Castillo",
      7,
      "VOL",
      29,
      "Colômbia"
    ],
    [
      "Jesús Muñoz",
      8,
      "MC",
      24,
      "Colômbia"
    ],
    [
      "Fabián Cantillo",
      21,
      "MEI",
      29,
      "Colômbia"
    ],
    [
      "Josy Pérez",
      25,
      "MC",
      27,
      "Colômbia"
    ],
    [
      "Felipe Pardo",
      17,
      "VOL",
      36,
      "Colômbia"
    ],
    [
      "Jean Rojas",
      29,
      "MEI",
      17,
      "Colômbia"
    ],
    [
      "Leyner David Palacios Cordoba",
      88,
      "MC",
      24,
      "Colômbia"
    ],
    [
      "Deiner Quiñónez",
      10,
      "ATA",
      31,
      "Colômbia"
    ],
    [
      "Brayan Stiven Viafara Aponza",
      11,
      "PE",
      24,
      "Colômbia"
    ],
    [
      "Cristian Vergara",
      18,
      "PD",
      27,
      "Colômbia"
    ],
    [
      "Charly Villegas",
      14,
      "ATA",
      21,
      "Colômbia"
    ],
    [
      "Howenn Rada",
      26,
      "PD",
      24,
      "Colômbia"
    ],
    [
      "Misael Martínez",
      77,
      "PE",
      28,
      "Colômbia"
    ]
  ],
  "llaneros_fc": [
    [
      "Juan Loaiza",
      12,
      "GOL",
      24,
      "Colômbia"
    ],
    [
      "Roameth Romaña",
      22,
      "GOL",
      29,
      "Colômbia"
    ],
    [
      "Kleyman Stiwar Ochoa Tabárez",
      77,
      "GOL",
      24,
      "Colômbia"
    ],
    [
      "Víctor Vidal",
      3,
      "ZAG",
      19,
      "Colômbia"
    ],
    [
      "Julián Beltrán",
      30,
      "ZAG",
      18,
      "Colômbia"
    ],
    [
      "Emilio Pardo",
      31,
      "LE",
      20,
      "Colômbia"
    ],
    [
      "Alisson Sánchez",
      36,
      "LD",
      24,
      "Colômbia"
    ],
    [
      "Santiago Norena",
      1,
      "ZAG",
      28,
      "Colômbia"
    ],
    [
      "Julián Rodríguez",
      2,
      "LD",
      23,
      "Colômbia"
    ],
    [
      "Fainer Torijano",
      4,
      "LE",
      38,
      "Colômbia"
    ],
    [
      "Marlon Sierra",
      6,
      "VOL",
      32,
      "Colômbia"
    ],
    [
      "Eyder Restrepo",
      5,
      "MC",
      27,
      "Colômbia"
    ],
    [
      "Juan Pertúz",
      7,
      "MEI",
      22,
      "Colômbia"
    ],
    [
      "Juan Castilla",
      13,
      "MC",
      22,
      "Colômbia"
    ],
    [
      "Daniel Mantilla",
      19,
      "VOL",
      30,
      "Colômbia"
    ],
    [
      "Jhojan Escobar",
      16,
      "MEI",
      26,
      "Colômbia"
    ],
    [
      "Juan Ramírez",
      8,
      "MC",
      24,
      "Colômbia"
    ],
    [
      "Néider Ospina",
      10,
      "ATA",
      23,
      "Colômbia"
    ],
    [
      "Carlos Córdoba",
      24,
      "PE",
      24,
      "Colômbia"
    ],
    [
      "Yorleys Mena",
      17,
      "PD",
      35,
      "Colômbia"
    ],
    [
      "Kevin Rincón",
      14,
      "ATA",
      20,
      "Colômbia"
    ],
    [
      "Anderson Garay",
      34,
      "PD",
      24,
      "Colômbia"
    ],
    [
      "Lucas Farias",
      9,
      "PE",
      32,
      "Argentina"
    ],
    [
      "Yilmar Zamir Celedón Salas",
      11,
      "VOL",
      24,
      "Colômbia"
    ]
  ],
  "aguilas_doradas": [
    [
      "Jorge Soto",
      1,
      "GOL",
      33,
      "Colômbia"
    ],
    [
      "Andrés Salazar",
      12,
      "GOL",
      33,
      "Colômbia"
    ],
    [
      "John Ontaneda",
      3,
      "ZAG",
      30,
      "Equador"
    ],
    [
      "Frank Lozano",
      19,
      "ZAG",
      33,
      "Colômbia"
    ],
    [
      "Alberto Higgins",
      20,
      "LE",
      21,
      "Colômbia"
    ],
    [
      "Emanuel Betancur",
      17,
      "LD",
      24,
      "Colômbia"
    ],
    [
      "Andres Mosquera",
      4,
      "ZAG",
      36,
      "Colômbia"
    ],
    [
      "John Edison García",
      2,
      "LD",
      37,
      "Colômbia"
    ],
    [
      "Nicolás Lara",
      30,
      "LE",
      23,
      "Colômbia"
    ],
    [
      "Sebastián Rodríguez",
      28,
      "ZAG",
      26,
      "Colômbia"
    ],
    [
      "Andrés Ricaurte",
      8,
      "VOL",
      35,
      "Colômbia"
    ],
    [
      "Iván Rojas",
      6,
      "MC",
      29,
      "Colômbia"
    ],
    [
      "Junior Noguera",
      10,
      "MEI",
      24,
      "Paraguai"
    ],
    [
      "Juan Hurtado",
      5,
      "MC",
      28,
      "Colômbia"
    ],
    [
      "Juan Camilo Roa",
      25,
      "VOL",
      32,
      "Colômbia"
    ],
    [
      "Juan Ávalo",
      24,
      "MEI",
      25,
      "Colômbia"
    ],
    [
      "Angel David Cortes Romero",
      14,
      "MC",
      24,
      "Colômbia"
    ],
    [
      "Antony Vásquez",
      9,
      "ATA",
      24,
      "Colômbia"
    ],
    [
      "Eduar Arízalas",
      7,
      "PE",
      25,
      "Colômbia"
    ],
    [
      "Fabián Suárez",
      15,
      "PD",
      22,
      "Colômbia"
    ],
    [
      "Tomás Blandón",
      11,
      "ATA",
      19,
      "Colômbia"
    ],
    [
      "Dylan Lozano",
      26,
      "ZAG",
      24,
      "Colômbia"
    ],
    [
      "Javier Mena",
      32,
      "VOL",
      22,
      "Colômbia"
    ],
    [
      "Carlos Londoño",
      27,
      "VOL",
      19,
      "Colômbia"
    ]
  ],
  "emelec": [
    [
      "Pedro Ortiz",
      12,
      "GOL",
      36,
      "Equador"
    ],
    [
      "Mario Valero",
      33,
      "GOL",
      31,
      "Equador"
    ],
    [
      "Eduardo Bores",
      90,
      "GOL",
      24,
      "Equador"
    ],
    [
      "Aníbal Leguizamón",
      2,
      "ZAG",
      34,
      "Argentina"
    ],
    [
      "Stalin Segura",
      4,
      "ZAG",
      26,
      "Equador"
    ],
    [
      "Ignacio Guerrico",
      3,
      "LE",
      28,
      "Argentina"
    ],
    [
      "Mathias Carabali",
      18,
      "LD",
      20,
      "Equador"
    ],
    [
      "Luis Fernando León",
      27,
      "ZAG",
      33,
      "Equador"
    ],
    [
      "Madison Mina",
      30,
      "LD",
      23,
      "Equador"
    ],
    [
      "Stalin Valencia",
      51,
      "LE",
      23,
      "Equador"
    ],
    [
      "Orlando Herrera",
      80,
      "ZAG",
      22,
      "Equador"
    ],
    [
      "Angelo Mina",
      5,
      "VOL",
      27,
      "Equador"
    ],
    [
      "Gonzalo Napoli",
      8,
      "MC",
      26,
      "Uruguai"
    ],
    [
      "Victor Griffith",
      6,
      "MEI",
      26,
      "Panamá"
    ],
    [
      "Teodoro Arce",
      11,
      "MC",
      26,
      "Paraguai"
    ],
    [
      "Jose Cevallos",
      21,
      "VOL",
      31,
      "Equador"
    ],
    [
      "Sergio Quintero",
      16,
      "MEI",
      27,
      "Equador"
    ],
    [
      "Rafael Narváez",
      25,
      "MC",
      18,
      "Equador"
    ],
    [
      "Francisco Pizzini",
      10,
      "ATA",
      33,
      "Argentina"
    ],
    [
      "Ronie Carrillo",
      9,
      "PE",
      30,
      "Equador"
    ],
    [
      "Luca Klimowicz",
      7,
      "PD",
      22,
      "Argentina"
    ],
    [
      "Luis Gómez",
      13,
      "ATA",
      27,
      "Colômbia"
    ],
    [
      "Andrés Viteri",
      24,
      "PD",
      21,
      "Equador"
    ],
    [
      "Jaime Ayoví",
      17,
      "PE",
      38,
      "Equador"
    ]
  ],
  "barcelona_sc": [
    [
      "José Contreras",
      1,
      "GOL",
      32,
      "Venezuela"
    ],
    [
      "José Angulo",
      13,
      "GOL",
      29,
      "Equador"
    ],
    [
      "José Cevallos",
      22,
      "GOL",
      28,
      "Equador"
    ],
    [
      "Gustavo Vallecilla",
      4,
      "ZAG",
      27,
      "Equador"
    ],
    [
      "Brian Quintero",
      6,
      "ZAG",
      21,
      "Equador"
    ],
    [
      "Alex Rangel",
      14,
      "LE",
      24,
      "Equador"
    ],
    [
      "Bryan Carabalí",
      18,
      "LD",
      29,
      "Equador"
    ],
    [
      "Carlos Medina",
      20,
      "ZAG",
      24,
      "Equador"
    ],
    [
      "Byron Castillo",
      26,
      "LD",
      31,
      "Equador"
    ],
    [
      "Willian Vargas",
      27,
      "LE",
      29,
      "Equador"
    ],
    [
      "Jhonnier Chala",
      44,
      "ZAG",
      26,
      "Equador"
    ],
    [
      "Tomás Martínez",
      23,
      "VOL",
      31,
      "Argentina"
    ],
    [
      "Dixon Gaspar",
      17,
      "MC",
      20,
      "Equador"
    ],
    [
      "Jonathan Perlaza",
      15,
      "MEI",
      25,
      "Colômbia"
    ],
    [
      "Damián Díaz",
      10,
      "MC",
      40,
      "Equador"
    ],
    [
      "Jefferson Intriago",
      35,
      "VOL",
      30,
      "Equador"
    ],
    [
      "Johnny Raul Quiñonez",
      28,
      "MEI",
      28,
      "Equador"
    ],
    [
      "Jordan Medina",
      29,
      "MC",
      26,
      "Equador"
    ],
    [
      "Sergio Diaz",
      8,
      "ATA",
      28,
      "Paraguai"
    ],
    [
      "Tomás Rodríguez",
      11,
      "PE",
      27,
      "Panamá"
    ],
    [
      "Erick Mendoza",
      7,
      "PD",
      24,
      "Equador"
    ],
    [
      "Luis Cano",
      16,
      "ATA",
      27,
      "Equador"
    ],
    [
      "Héctor Villalba",
      21,
      "PD",
      32,
      "Paraguai"
    ],
    [
      "Ronald Perlaza",
      25,
      "PE",
      21,
      "Equador"
    ]
  ],
  "u_catolica_ecu": [
    [
      "Lucas Cueva",
      1,
      "GOL",
      25,
      "Equador"
    ],
    [
      "Johan Lara",
      12,
      "GOL",
      27,
      "Equador"
    ],
    [
      "Samuel Castillo",
      59,
      "GOL",
      25,
      "Equador"
    ],
    [
      "José García",
      3,
      "ZAG",
      30,
      "México"
    ],
    [
      "Jhon Chancellor",
      4,
      "ZAG",
      34,
      "Venezuela"
    ],
    [
      "Diego Palacios",
      6,
      "LE",
      27,
      "Equador"
    ],
    [
      "Jonnathan Mina",
      14,
      "LD",
      31,
      "Equador"
    ],
    [
      "Darwin Nazareno",
      24,
      "ZAG",
      22,
      "Equador"
    ],
    [
      "Luis Moreno",
      15,
      "LD",
      21,
      "Equador"
    ],
    [
      "Luis Canga",
      33,
      "LE",
      31,
      "Equador"
    ],
    [
      "Carlos Medina",
      37,
      "ZAG",
      25,
      "Equador"
    ],
    [
      "Jerónimo Cacciabue",
      5,
      "VOL",
      28,
      "Argentina"
    ],
    [
      "Marcos Sevillano",
      19,
      "MC",
      24,
      "Equador"
    ],
    [
      "Andres Rodríguez",
      23,
      "MEI",
      23,
      "Equador"
    ],
    [
      "Rooney Troya",
      17,
      "MC",
      20,
      "Equador"
    ],
    [
      "Mauricio Alonso",
      32,
      "VOL",
      32,
      "Uruguai"
    ],
    [
      "Eddy Mejía",
      30,
      "MEI",
      26,
      "Equador"
    ],
    [
      "Jordan Yepez",
      60,
      "MC",
      22,
      "Equador"
    ],
    [
      "Facundo Martínez",
      10,
      "ATA",
      18,
      "Uruguai"
    ],
    [
      "Daniel Clavijo",
      8,
      "PE",
      26,
      "Equador"
    ],
    [
      "José Fajardo",
      7,
      "PD",
      33,
      "Panamá"
    ],
    [
      "Azarias Londoño",
      9,
      "ATA",
      25,
      "Panamá"
    ],
    [
      "Jimmy Evans",
      11,
      "PD",
      27,
      "Nigéria"
    ],
    [
      "Byron Palacios",
      18,
      "PE",
      31,
      "Equador"
    ]
  ],
  "ldu_quito": [
    [
      "Gonzalo Valle",
      1,
      "GOL",
      30,
      "Equador"
    ],
    [
      "Alexander Domínguez",
      22,
      "GOL",
      39,
      "Equador"
    ],
    [
      "Richard Mina",
      3,
      "ZAG",
      27,
      "Equador"
    ],
    [
      "Alexis Villalba",
      12,
      "ZAG",
      28,
      "Paraguai"
    ],
    [
      "José Quintero",
      14,
      "LE",
      36,
      "Equador"
    ],
    [
      "Leonel Quiñonez",
      33,
      "LD",
      33,
      "Equador"
    ],
    [
      "Josué Cuero",
      28,
      "ZAG",
      25,
      "Equador"
    ],
    [
      "Gian Franco Allala",
      30,
      "LD",
      29,
      "Uruguai"
    ],
    [
      "Luis Segovia",
      44,
      "LE",
      29,
      "Equador"
    ],
    [
      "Marcelo Weigandt",
      57,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Sebastián González",
      5,
      "VOL",
      23,
      "Equador"
    ],
    [
      "Lucas Rodríguez",
      7,
      "MC",
      29,
      "Argentina"
    ],
    [
      "Jesús Pretell",
      8,
      "MEI",
      27,
      "Peru"
    ],
    [
      "Alexander Alvarado",
      10,
      "MC",
      27,
      "Equador"
    ],
    [
      "Fernando Cornejo",
      20,
      "VOL",
      31,
      "Chile"
    ],
    [
      "Gabriel Villamil",
      15,
      "MEI",
      25,
      "Bolívia"
    ],
    [
      "Patrick Ortiz",
      25,
      "MC",
      21,
      "Equador"
    ],
    [
      "Michael Estrada",
      11,
      "ATA",
      30,
      "Equador"
    ],
    [
      "Janner Corozo",
      13,
      "PE",
      31,
      "Equador"
    ],
    [
      "Yerlin Quiñonez",
      23,
      "PD",
      25,
      "Equador"
    ],
    [
      "Kevin Velasco",
      77,
      "ATA",
      27,
      "Equador"
    ],
    [
      "Ederson Castillo",
      21,
      "VOL",
      18,
      "Equador"
    ],
    [
      "Jandry Calle",
      24,
      "VOL",
      17,
      "Equador"
    ],
    [
      "Washington Olvera",
      18,
      "MC",
      19,
      "Equador"
    ]
  ],
  "mushuc_runa": [
    [
      "Rodrigo Formento",
      25,
      "GOL",
      27,
      "Uruguai"
    ],
    [
      "Felix Collaguazo",
      22,
      "GOL",
      20,
      "Equador"
    ],
    [
      "Wilman Pabón",
      42,
      "GOL",
      31,
      "Equador"
    ],
    [
      "José Flor",
      2,
      "ZAG",
      28,
      "Equador"
    ],
    [
      "Ronny Biojo",
      4,
      "ZAG",
      27,
      "Equador"
    ],
    [
      "Franklin Carabalí",
      12,
      "LE",
      30,
      "Equador"
    ],
    [
      "Kevin Peralta",
      26,
      "LD",
      29,
      "Equador"
    ],
    [
      "José Hernández",
      33,
      "ZAG",
      30,
      "Equador"
    ],
    [
      "José Quiñones",
      37,
      "LD",
      24,
      "Equador"
    ],
    [
      "Cristopher Angulo",
      1,
      "LE",
      26,
      "Equador"
    ],
    [
      "Jeremy Cusme",
      50,
      "ZAG",
      22,
      "Equador"
    ],
    [
      "Esteban Dávila",
      5,
      "VOL",
      30,
      "Equador"
    ],
    [
      "Arnaldo Zambrano",
      8,
      "MC",
      25,
      "Equador"
    ],
    [
      "Renso Aldahir Tufiño Quintero",
      9,
      "MEI",
      24,
      "Equador"
    ],
    [
      "Lucas Lemos",
      23,
      "MC",
      26,
      "Uruguai"
    ],
    [
      "Bryan Corozo",
      19,
      "VOL",
      26,
      "Equador"
    ],
    [
      "Jackson González",
      18,
      "MEI",
      27,
      "Equador"
    ],
    [
      "Miguel Perea",
      28,
      "MC",
      27,
      "Equador"
    ],
    [
      "Nazareno Bazán",
      11,
      "ATA",
      27,
      "Argentina"
    ],
    [
      "Freddy Mina",
      10,
      "PE",
      28,
      "Equador"
    ],
    [
      "Tomson Minda",
      7,
      "PD",
      26,
      "Equador"
    ],
    [
      "Elián Caicedo",
      14,
      "ATA",
      21,
      "Equador"
    ],
    [
      "Renato Ibarra",
      30,
      "PD",
      35,
      "Equador"
    ],
    [
      "Jefferson Caicedo",
      61,
      "PE",
      32,
      "Equador"
    ]
  ],
  "tecnico_universitario": [
    [
      "Santiago Razzeto",
      1,
      "GOL",
      25,
      "Argentina"
    ],
    [
      "Ayrton Morales",
      12,
      "GOL",
      31,
      "Equador"
    ],
    [
      "Erik Viveros",
      32,
      "GOL",
      30,
      "Equador"
    ],
    [
      "Liberman Torres",
      6,
      "ZAG",
      24,
      "Equador"
    ],
    [
      "Luis Cordova",
      4,
      "ZAG",
      23,
      "Equador"
    ],
    [
      "Edwin Mesa",
      23,
      "LE",
      28,
      "Equador"
    ],
    [
      "Julian Anaya",
      13,
      "LD",
      27,
      "Colômbia"
    ],
    [
      "Jonathan Majao",
      33,
      "ZAG",
      24,
      "Equador"
    ],
    [
      "Kener Arce",
      30,
      "LD",
      38,
      "Equador"
    ],
    [
      "Carlos Cuero",
      79,
      "LE",
      30,
      "Equador"
    ],
    [
      "Stiwar Mena",
      2,
      "ZAG",
      32,
      "Colômbia"
    ],
    [
      "Bryan Oña",
      14,
      "VOL",
      33,
      "Equador"
    ],
    [
      "Jose Caicedo",
      16,
      "MC",
      23,
      "Equador"
    ],
    [
      "Felipe Castillo",
      15,
      "MEI",
      19,
      "Equador"
    ],
    [
      "Diego Armas",
      8,
      "MC",
      36,
      "Equador"
    ],
    [
      "Adrián Cela",
      29,
      "VOL",
      29,
      "Equador"
    ],
    [
      "Marco Carrasco",
      67,
      "MEI",
      33,
      "Equador"
    ],
    [
      "Matheo Gómez",
      70,
      "MC",
      27,
      "Colômbia"
    ],
    [
      "Luis Estupiñan",
      7,
      "ATA",
      27,
      "Equador"
    ],
    [
      "Heuyín Guardia",
      9,
      "PE",
      25,
      "Panamá"
    ],
    [
      "Cristopher Arteaga",
      11,
      "PD",
      26,
      "Equador"
    ],
    [
      "Anthony Castilo",
      19,
      "ATA",
      19,
      "Equador"
    ],
    [
      "Santiago Freire",
      60,
      "PD",
      22,
      "Equador"
    ],
    [
      "Elian Carabali",
      3,
      "PE",
      26,
      "Equador"
    ]
  ],
  "macara": [
    [
      "Rodrigo Rodríguez",
      1,
      "GOL",
      31,
      "Uruguai"
    ],
    [
      "Darwin Cuero",
      12,
      "GOL",
      32,
      "Equador"
    ],
    [
      "Marlon Quiñonez",
      55,
      "GOL",
      19,
      "Equador"
    ],
    [
      "John Jiménez",
      4,
      "ZAG",
      31,
      "Equador"
    ],
    [
      "Luis Ayala",
      13,
      "ZAG",
      33,
      "Equador"
    ],
    [
      "Jose Marrufo",
      14,
      "LE",
      30,
      "Venezuela"
    ],
    [
      "Santiago Etchebarne",
      21,
      "LD",
      32,
      "Uruguai"
    ],
    [
      "Marlon Medranda",
      26,
      "ZAG",
      27,
      "Equador"
    ],
    [
      "Jean Carlos Estacio",
      5,
      "VOL",
      29,
      "Equador"
    ],
    [
      "Matías Miranda",
      10,
      "MC",
      26,
      "Argentina"
    ],
    [
      "Gaston Blanc",
      8,
      "MEI",
      30,
      "Argentina"
    ],
    [
      "Leonar Espinoza",
      11,
      "MC",
      30,
      "Equador"
    ],
    [
      "José Cazares",
      16,
      "VOL",
      35,
      "Equador"
    ],
    [
      "Jimmy Bolaños",
      25,
      "MEI",
      26,
      "Equador"
    ],
    [
      "Martín Tello",
      15,
      "MC",
      22,
      "Equador"
    ],
    [
      "Federico Paz",
      7,
      "ATA",
      32,
      "Argentina"
    ],
    [
      "Franco Posse",
      9,
      "PE",
      26,
      "Uruguai"
    ],
    [
      "Luca Ferro",
      22,
      "PD",
      25,
      "Argentina"
    ],
    [
      "Patricio Ramos",
      19,
      "ATA",
      22,
      "Equador"
    ],
    [
      "Nestor Caicedo",
      23,
      "PD",
      23,
      "Equador"
    ],
    [
      "Matias Cabeza",
      18,
      "PE",
      20,
      "Equador"
    ],
    [
      "Mateo Viera",
      20,
      "VOL",
      22,
      "Equador"
    ],
    [
      "Agustín Campana",
      28,
      "VOL",
      28,
      "Argentina"
    ],
    [
      "Tommy Chamba",
      30,
      "MC",
      22,
      "Equador"
    ]
  ],
  "orense": [
    [
      "Rolando Silva",
      12,
      "GOL",
      31,
      "Equador"
    ],
    [
      "Jordy Ortiz",
      22,
      "GOL",
      23,
      "Equador"
    ],
    [
      "Gean Toledo",
      58,
      "GOL",
      19,
      "Equador"
    ],
    [
      "Sixto Mina",
      3,
      "ZAG",
      27,
      "Equador"
    ],
    [
      "Steeven Quiñónez",
      4,
      "ZAG",
      25,
      "Equador"
    ],
    [
      "Bryan Leonardo Quinonez",
      2,
      "LE",
      23,
      "Equador"
    ],
    [
      "Gabriel Achilier",
      24,
      "LD",
      41,
      "Equador"
    ],
    [
      "Bryan Viñán",
      77,
      "ZAG",
      26,
      "Equador"
    ],
    [
      "Johan Guerrero",
      70,
      "LD",
      21,
      "Equador"
    ],
    [
      "Yinsop Bravo",
      52,
      "LE",
      19,
      "Equador"
    ],
    [
      "Renny Jaramillo",
      25,
      "VOL",
      28,
      "Equador"
    ],
    [
      "Erick Pluas",
      14,
      "MC",
      24,
      "Equador"
    ],
    [
      "Wilson Chuchuca",
      23,
      "MEI",
      23,
      "Equador"
    ],
    [
      "Gonzalo Rostagno",
      21,
      "MC",
      25,
      "Argentina"
    ],
    [
      "Valentín Burgoa",
      30,
      "VOL",
      26,
      "Argentina"
    ],
    [
      "Yandry Mosquera",
      39,
      "MEI",
      20,
      "Equador"
    ],
    [
      "Christian Ortíz",
      51,
      "MC",
      18,
      "Equador"
    ],
    [
      "Miguel Parrales",
      10,
      "ATA",
      31,
      "Equador"
    ],
    [
      "Walter Herrera",
      11,
      "PE",
      28,
      "Argentina"
    ],
    [
      "Michael Bermúdez",
      19,
      "PD",
      20,
      "Equador"
    ],
    [
      "David Alejandro Quintero Culma",
      33,
      "ATA",
      24,
      "Equador"
    ],
    [
      "Eddie Hernández",
      50,
      "PD",
      35,
      "Honduras"
    ],
    [
      "Luis Garcés",
      53,
      "PE",
      20,
      "Equador"
    ],
    [
      "Sabino Quiñónez",
      80,
      "VOL",
      20,
      "Equador"
    ]
  ],
  "aucas": [
    [
      "Iván Chaves",
      1,
      "GOL",
      27,
      "Argentina"
    ],
    [
      "Hamilton Piedra Ordonez",
      13,
      "GOL",
      33,
      "Equador"
    ],
    [
      "Jefferson Cabezas",
      12,
      "GOL",
      22,
      "Equador"
    ],
    [
      "Santiago Morales",
      2,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Mateo Burdisso",
      4,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Luis Gustavino",
      16,
      "LE",
      27,
      "Equador"
    ],
    [
      "Byron Carabalí",
      31,
      "LD",
      23,
      "Equador"
    ],
    [
      "Nicolas Velasco",
      36,
      "ZAG",
      17,
      "Equador"
    ],
    [
      "Dario Torres",
      38,
      "LD",
      16,
      "Equador"
    ],
    [
      "Ariel García",
      63,
      "LE",
      26,
      "Equador"
    ],
    [
      "Sleider Mancilla",
      50,
      "ZAG",
      19,
      "Equador"
    ],
    [
      "Thiago Serpa",
      5,
      "VOL",
      27,
      "Equador"
    ],
    [
      "Agostino Spina",
      6,
      "MC",
      25,
      "Argentina"
    ],
    [
      "Stiven Tapiero",
      14,
      "MEI",
      35,
      "Colômbia"
    ],
    [
      "Andrés Mena",
      18,
      "MC",
      26,
      "Equador"
    ],
    [
      "Piero Guzmán",
      21,
      "VOL",
      23,
      "Equador"
    ],
    [
      "Michael Carcelen",
      34,
      "MEI",
      29,
      "Equador"
    ],
    [
      "Robino Quinónez",
      28,
      "MC",
      23,
      "Equador"
    ],
    [
      "José Andrade",
      7,
      "ATA",
      33,
      "Equador"
    ],
    [
      "Rafael Monti",
      9,
      "PE",
      27,
      "Argentina"
    ],
    [
      "Diego Espinosa",
      20,
      "PD",
      23,
      "Equador"
    ],
    [
      "Cristhoper Zambrano",
      17,
      "ATA",
      22,
      "Equador"
    ],
    [
      "Braian Oyola",
      30,
      "PD",
      30,
      "Argentina"
    ],
    [
      "Luis Aldair Arroyo Cabeza",
      29,
      "PE",
      30,
      "Equador"
    ]
  ],
  "deportivo_cuenca": [
    [
      "Facundo Ferrero",
      1,
      "GOL",
      30,
      "Argentina"
    ],
    [
      "Ethan Minda",
      12,
      "GOL",
      22,
      "Equador"
    ],
    [
      "Josué Méndez",
      22,
      "GOL",
      20,
      "Equador"
    ],
    [
      "Gian Nardelli",
      3,
      "ZAG",
      26,
      "Argentina"
    ],
    [
      "Ignacio Mosquera",
      2,
      "ZAG",
      22,
      "Equador"
    ],
    [
      "Santiago Postel",
      6,
      "LE",
      23,
      "Argentina"
    ],
    [
      "Marcos Lopez",
      25,
      "LD",
      33,
      "Equador"
    ],
    [
      "Mateo Piedra",
      18,
      "ZAG",
      26,
      "Equador"
    ],
    [
      "Eddie Guevara",
      23,
      "LD",
      36,
      "Equador"
    ],
    [
      "Patricio Boolsen",
      28,
      "LE",
      28,
      "Argentina"
    ],
    [
      "Yeltzin Erique",
      53,
      "ZAG",
      23,
      "Equador"
    ],
    [
      "Romario Ibarra",
      10,
      "VOL",
      32,
      "Equador"
    ],
    [
      "David Noboa",
      5,
      "MC",
      31,
      "Equador"
    ],
    [
      "Bryan García",
      20,
      "MEI",
      25,
      "Equador"
    ],
    [
      "Jeremy Chacon",
      14,
      "MC",
      23,
      "Equador"
    ],
    [
      "Jeremy Mejía",
      16,
      "VOL",
      20,
      "Equador"
    ],
    [
      "Marcel Alessandro Jiménez Tualongo",
      21,
      "MEI",
      24,
      "Equador"
    ],
    [
      "Édison Vega",
      8,
      "MC",
      36,
      "Equador"
    ],
    [
      "Germán Rivero",
      11,
      "ATA",
      34,
      "Argentina"
    ],
    [
      "Julio Valencia",
      13,
      "PE",
      20,
      "Equador"
    ],
    [
      "Melvin Díaz",
      19,
      "PD",
      25,
      "Equador"
    ],
    [
      "Mathías Solís",
      15,
      "ATA",
      22,
      "Equador"
    ],
    [
      "Lucas Mancinelli",
      7,
      "PD",
      37,
      "Argentina"
    ],
    [
      "Matías Klimowicz",
      29,
      "PE",
      19,
      "Equador"
    ]
  ],
  "universitario_peru": [
    [
      "Diego Romero",
      1,
      "GOL",
      25,
      "Peru"
    ],
    [
      "Miguel Vargas",
      25,
      "GOL",
      30,
      "Chile"
    ],
    [
      "Jhefferson Rodríguez",
      12,
      "GOL",
      20,
      "Peru"
    ],
    [
      "Anderson Santamaría",
      4,
      "ZAG",
      34,
      "Peru"
    ],
    [
      "Williams Riveros",
      3,
      "ZAG",
      34,
      "Paraguai"
    ],
    [
      "Matías Di Bennedetto",
      5,
      "LE",
      34,
      "Argentina"
    ],
    [
      "Cain Fara",
      2,
      "LD",
      32,
      "Argentina"
    ],
    [
      "César Inga",
      33,
      "ZAG",
      24,
      "Peru"
    ],
    [
      "Aldo Corzo",
      29,
      "LD",
      37,
      "Peru"
    ],
    [
      "Jorge Gutiérrez",
      70,
      "LE",
      28,
      "Panamá"
    ],
    [
      "Junior Díaz",
      60,
      "ZAG",
      24,
      "Peru"
    ],
    [
      "Héctor Fertoli",
      8,
      "VOL",
      32,
      "Argentina"
    ],
    [
      "Edison Flores",
      19,
      "MC",
      32,
      "Peru"
    ],
    [
      "Andy Polo",
      24,
      "MEI",
      32,
      "Peru"
    ],
    [
      "Jorge Murrugarra",
      23,
      "MC",
      29,
      "Peru"
    ],
    [
      "Juan Requena",
      15,
      "VOL",
      27,
      "Argentina"
    ],
    [
      "Jordan Guivin",
      21,
      "MEI",
      28,
      "Peru"
    ],
    [
      "Jairo Concha",
      17,
      "MC",
      27,
      "Peru"
    ],
    [
      "José Rivera",
      11,
      "ATA",
      29,
      "Peru"
    ],
    [
      "Alex Valera",
      20,
      "PE",
      30,
      "Peru"
    ],
    [
      "Gianluca Lapadula",
      18,
      "PD",
      36,
      "Peru"
    ],
    [
      "Christopher Loayza",
      34,
      "ATA",
      19,
      "Peru"
    ],
    [
      "Lisandro Alzugaray",
      30,
      "PD",
      36,
      "Argentina"
    ],
    [
      "Bryan Reyna",
      77,
      "PE",
      28,
      "Peru"
    ]
  ],
  "libertad_ecu": [
    [
      "Publio Del Piero Mina Loor",
      1,
      "GOL",
      24,
      "Equador"
    ],
    [
      "David Cabezas",
      12,
      "GOL",
      31,
      "Equador"
    ],
    [
      "Ariel Bao",
      52,
      "GOL",
      20,
      "Equador"
    ],
    [
      "Bryan Caicedo",
      6,
      "ZAG",
      25,
      "Equador"
    ],
    [
      "Rodrigo Morínigo",
      2,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Manuel Lucas",
      25,
      "LE",
      33,
      "Equador"
    ],
    [
      "Orlín Quiñónez",
      19,
      "LD",
      32,
      "Equador"
    ],
    [
      "Jackson Rodriguez",
      20,
      "ZAG",
      28,
      "Equador"
    ],
    [
      "Yermán Quiñonez",
      18,
      "LD",
      20,
      "Equador"
    ],
    [
      "Wagner Bardales",
      54,
      "LE",
      22,
      "Equador"
    ],
    [
      "Gabriel Cortez",
      10,
      "VOL",
      31,
      "Equador"
    ],
    [
      "Carlos Orejela",
      7,
      "MC",
      33,
      "Equador"
    ],
    [
      "Stick Castro",
      8,
      "MEI",
      27,
      "Equador"
    ],
    [
      "Carlos Gruezo",
      5,
      "MC",
      26,
      "Equador"
    ],
    [
      "Jawer Guisamano",
      23,
      "VOL",
      30,
      "Equador"
    ],
    [
      "Jostin Bravo",
      30,
      "MEI",
      25,
      "Equador"
    ],
    [
      "Xavier Pineda",
      80,
      "MC",
      27,
      "Equador"
    ],
    [
      "Hancel Batalla",
      11,
      "ATA",
      29,
      "Equador"
    ],
    [
      "Enrique Caicedo",
      9,
      "PE",
      23,
      "Equador"
    ],
    [
      "Elvis Adan Patta Quintero",
      17,
      "PD",
      36,
      "Equador"
    ],
    [
      "Antony Chére",
      33,
      "ATA",
      30,
      "Equador"
    ],
    [
      "Vilinton Branda",
      70,
      "PD",
      25,
      "Equador"
    ],
    [
      "Dany Coronel",
      49,
      "PE",
      24,
      "Equador"
    ],
    [
      "Cristhian Valencia",
      63,
      "VOL",
      27,
      "Equador"
    ]
  ],
  "leones_ecu": [
    [
      "Jordán Congo",
      1,
      "GOL",
      30,
      "Equador"
    ],
    [
      "Jeferson Arroyo",
      22,
      "GOL",
      23,
      "Equador"
    ],
    [
      "Leonel Nazareno",
      45,
      "GOL",
      32,
      "Equador"
    ],
    [
      "Jordan Moran",
      2,
      "ZAG",
      24,
      "Equador"
    ],
    [
      "Mauro Luque",
      7,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Jonathan Arroyo",
      4,
      "LE",
      24,
      "Equador"
    ],
    [
      "Frixon Vargas",
      3,
      "LD",
      24,
      "Equador"
    ],
    [
      "Juan Arellano",
      18,
      "ZAG",
      18,
      "Equador"
    ],
    [
      "Alexis Nicolás Monserrat",
      23,
      "LD",
      30,
      "Argentina"
    ],
    [
      "Maiky De La Cruz",
      16,
      "LE",
      22,
      "Equador"
    ],
    [
      "Brian Kreiman",
      25,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Charles Vélez",
      8,
      "VOL",
      34,
      "Equador"
    ],
    [
      "Tobías Coppo",
      5,
      "MC",
      26,
      "Argentina"
    ],
    [
      "Martín Caramuto",
      11,
      "MEI",
      26,
      "Argentina"
    ],
    [
      "Emiliano Griffa",
      6,
      "MC",
      27,
      "Argentina"
    ],
    [
      "Óscar Pepinos",
      19,
      "VOL",
      25,
      "Equador"
    ],
    [
      "Jorge Cabeza",
      13,
      "MEI",
      24,
      "Equador"
    ],
    [
      "Ignacio Burneo",
      15,
      "MC",
      18,
      "Equador"
    ],
    [
      "Thomas Amilivia",
      17,
      "ATA",
      28,
      "Argentina"
    ],
    [
      "Juan Luis Anangono",
      40,
      "PE",
      37,
      "Equador"
    ],
    [
      "Anthony Folleco",
      14,
      "ZAG",
      19,
      "Equador"
    ],
    [
      "Segundo Portocarrero",
      34,
      "ZAG",
      30,
      "Equador"
    ],
    [
      "Ariel Aguas",
      32,
      "LE",
      27,
      "Equador"
    ],
    [
      "Gian Franco Padilla Lastra",
      31,
      "LD",
      24,
      "Equador"
    ]
  ],
  "guayaquil_city": [
    [
      "Gilmar Napa",
      1,
      "GOL",
      23,
      "Equador"
    ],
    [
      "Rodrigo Perea",
      12,
      "GOL",
      36,
      "Equador"
    ],
    [
      "Jorge Pinos",
      30,
      "GOL",
      37,
      "Equador"
    ],
    [
      "Erick Ladines",
      4,
      "ZAG",
      24,
      "Equador"
    ],
    [
      "Janvier Rodriguez",
      3,
      "ZAG",
      32,
      "Equador"
    ],
    [
      "Joshué Quiñónez",
      29,
      "LE",
      25,
      "Equador"
    ],
    [
      "Romario Caicedo",
      33,
      "LD",
      36,
      "Equador"
    ],
    [
      "Pablo Mancilla",
      70,
      "ZAG",
      34,
      "Equador"
    ],
    [
      "Esnaider Cabezas",
      51,
      "LD",
      27,
      "Equador"
    ],
    [
      "Roger Arias",
      6,
      "VOL",
      26,
      "Equador"
    ],
    [
      "Edison Mero",
      11,
      "MC",
      28,
      "Equador"
    ],
    [
      "Dixon Arroyo",
      14,
      "MEI",
      34,
      "Equador"
    ],
    [
      "Anderson Naula",
      19,
      "MC",
      28,
      "Equador"
    ],
    [
      "Kevin Sambonino",
      15,
      "VOL",
      26,
      "Equador"
    ],
    [
      "Junior Ayovi",
      17,
      "MEI",
      25,
      "Equador"
    ],
    [
      "Jonathan Ordóñez",
      16,
      "MC",
      25,
      "Equador"
    ],
    [
      "José Caicedo",
      7,
      "ATA",
      27,
      "Equador"
    ],
    [
      "Manuel Palma",
      9,
      "PE",
      28,
      "Equador"
    ],
    [
      "Miller Bolaños",
      23,
      "PD",
      36,
      "Equador"
    ],
    [
      "Janus Vivar",
      28,
      "ATA",
      28,
      "Equador"
    ],
    [
      "Diego Dorregaray",
      2,
      "PD",
      34,
      "Argentina"
    ],
    [
      "Santiago Laurino",
      20,
      "VOL",
      23,
      "Equador"
    ],
    [
      "Frank Alexander Rivadeneira Salgado",
      50,
      "VOL",
      24,
      "Equador"
    ]
  ],
  "melgar": [
    [
      "Carlos Cáceda",
      12,
      "GOL",
      35,
      "Peru"
    ],
    [
      "Jorge Cabezudo",
      21,
      "GOL",
      25,
      "Peru"
    ],
    [
      "Ricardo Farro",
      1,
      "GOL",
      41,
      "Peru"
    ],
    [
      "Leonel González",
      3,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Alec Deneumostier",
      5,
      "ZAG",
      27,
      "Peru"
    ],
    [
      "Juan Escobar",
      23,
      "LE",
      31,
      "Paraguai"
    ],
    [
      "Nelson Cabanillas",
      27,
      "LD",
      26,
      "Peru"
    ],
    [
      "Matías Lazo",
      33,
      "ZAG",
      23,
      "Peru"
    ],
    [
      "Ángel Obando",
      38,
      "LD",
      20,
      "Peru"
    ],
    [
      "Matías Zegarra",
      45,
      "LE",
      20,
      "Peru"
    ],
    [
      "Jesús Alcántar",
      90,
      "ZAG",
      23,
      "México"
    ],
    [
      "Lautaro Guzmán",
      8,
      "VOL",
      25,
      "Argentina"
    ],
    [
      "Kevin Minda",
      25,
      "MC",
      28,
      "Equador"
    ],
    [
      "Walter Tandazo",
      24,
      "MEI",
      26,
      "Peru"
    ],
    [
      "Jefferson Caceres",
      16,
      "MC",
      24,
      "Peru"
    ],
    [
      "Gian García",
      20,
      "VOL",
      21,
      "Peru"
    ],
    [
      "Marcos Portillo",
      26,
      "MEI",
      26,
      "Argentina"
    ],
    [
      "Patricio Núnez",
      36,
      "MC",
      19,
      "Peru"
    ],
    [
      "Jhonny Vidales",
      11,
      "ATA",
      34,
      "Peru"
    ],
    [
      "Cristian Bordacahar",
      7,
      "PE",
      35,
      "Argentina"
    ],
    [
      "Nicolás Quagliata",
      10,
      "PD",
      27,
      "Uruguai"
    ],
    [
      "Bernardo Cuesta",
      9,
      "ATA",
      38,
      "Argentina"
    ],
    [
      "Ryu Yabiku",
      40,
      "PD",
      20,
      "Peru"
    ],
    [
      "Franco Zanelatto",
      77,
      "PE",
      26,
      "Peru"
    ]
  ],
  "alianza_lima": [
    [
      "Alejandro Duarte",
      1,
      "GOL",
      32,
      "Peru"
    ],
    [
      "Ángel De La Cruz",
      12,
      "GOL",
      24,
      "Peru"
    ],
    [
      "Fabrisio Mesías",
      33,
      "GOL",
      19,
      "Peru"
    ],
    [
      "Mateo Antoni",
      3,
      "ZAG",
      23,
      "Uruguai"
    ],
    [
      "Gianfranco Chávez",
      4,
      "ZAG",
      28,
      "Peru"
    ],
    [
      "Renzo Garcés",
      6,
      "LE",
      30,
      "Peru"
    ],
    [
      "Nicolás Diaz",
      2,
      "LD",
      27,
      "Chile"
    ],
    [
      "Antonio Huamán",
      13,
      "ZAG",
      24,
      "Peru"
    ],
    [
      "D'Alessandro Montenegro",
      14,
      "LD",
      23,
      "Peru"
    ],
    [
      "Luis Advíncula",
      17,
      "LE",
      36,
      "Peru"
    ],
    [
      "Cristian Carbajal",
      31,
      "ZAG",
      27,
      "Peru"
    ],
    [
      "Fernando Gaibor",
      7,
      "VOL",
      35,
      "Equador"
    ],
    [
      "Jairo Vélez",
      20,
      "MC",
      31,
      "Peru"
    ],
    [
      "Jesús Castillo",
      15,
      "MEI",
      30,
      "Peru"
    ],
    [
      "Alessandro Burlamaqui",
      18,
      "MC",
      24,
      "Peru"
    ],
    [
      "Cristian Neira",
      22,
      "VOL",
      26,
      "Peru"
    ],
    [
      "Piero Cari",
      21,
      "MEI",
      19,
      "Peru"
    ],
    [
      "Esteban Pavez",
      5,
      "MC",
      36,
      "Chile"
    ],
    [
      "Luis Ramos",
      9,
      "ATA",
      27,
      "Peru"
    ],
    [
      "Erick Castillo",
      8,
      "PE",
      31,
      "Equador"
    ],
    [
      "Alan Cantero",
      11,
      "PD",
      28,
      "Argentina"
    ],
    [
      "Gaspar Gentile",
      25,
      "ATA",
      31,
      "Argentina"
    ],
    [
      "Kevin Quevedo",
      27,
      "PD",
      29,
      "Peru"
    ],
    [
      "Geray Motta",
      30,
      "PE",
      17,
      "Peru"
    ]
  ],
  "cienciano": [
    [
      "Gonzalo Falcón",
      1,
      "GOL",
      30,
      "Uruguai"
    ],
    [
      "Ítalo Espinoza",
      31,
      "GOL",
      30,
      "Peru"
    ],
    [
      "Jean Roncal",
      30,
      "GOL",
      21,
      "Peru"
    ],
    [
      "Maximiliano Amondarain",
      4,
      "ZAG",
      33,
      "Uruguai"
    ],
    [
      "Kevin Becerra",
      3,
      "ZAG",
      30,
      "Equador"
    ],
    [
      "Santiago Arias",
      5,
      "LE",
      34,
      "Colômbia"
    ],
    [
      "Claudio Núñez",
      13,
      "LD",
      31,
      "Paraguai"
    ],
    [
      "Marcos Martinich",
      16,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Carlos Cabello",
      22,
      "LD",
      29,
      "Peru"
    ],
    [
      "Sebastian Cavero",
      14,
      "LE",
      24,
      "Peru"
    ],
    [
      "Renzo Salazar",
      25,
      "ZAG",
      23,
      "Peru"
    ],
    [
      "Alejandro Hohberg",
      10,
      "VOL",
      35,
      "Peru"
    ],
    [
      "Gonzalo Aguirre",
      8,
      "MC",
      23,
      "Peru"
    ],
    [
      "Cristian Souza",
      7,
      "MEI",
      31,
      "Uruguai"
    ],
    [
      "Ademar Robles",
      29,
      "MC",
      32,
      "Peru"
    ],
    [
      "Henry Caparó",
      39,
      "VOL",
      21,
      "Peru"
    ],
    [
      "Gerson Barreto",
      88,
      "MEI",
      31,
      "Peru"
    ],
    [
      "Juan Batista Romagnoli",
      9,
      "ATA",
      30,
      "Argentina"
    ],
    [
      "Ray Sandoval",
      17,
      "PE",
      31,
      "Peru"
    ],
    [
      "Matías Succar",
      19,
      "PD",
      27,
      "Peru"
    ],
    [
      "Didier La Torre",
      18,
      "ATA",
      24,
      "Peru"
    ],
    [
      "Neri Bandiera",
      11,
      "PD",
      37,
      "Argentina"
    ],
    [
      "Carlos Garcés",
      21,
      "PE",
      36,
      "Equador"
    ],
    [
      "Rotceh Aguilar",
      26,
      "ZAG",
      25,
      "Peru"
    ]
  ],
  "cusco_fc": [
    [
      "Rodolfo Anderson",
      1,
      "GOL",
      30,
      "Peru"
    ],
    [
      "Andy Vidal",
      13,
      "GOL",
      32,
      "Peru"
    ],
    [
      "Alessandro Cavagna",
      12,
      "GOL",
      22,
      "Peru"
    ],
    [
      "Carlos Gamarra",
      2,
      "ZAG",
      26,
      "Peru"
    ],
    [
      "Alvaro Ampuero",
      6,
      "ZAG",
      34,
      "Peru"
    ],
    [
      "Aldair Fuentes",
      8,
      "LE",
      28,
      "Peru"
    ],
    [
      "Ricardo Lagos",
      3,
      "LD",
      30,
      "Peru"
    ],
    [
      "Alex Custodio",
      4,
      "ZAG",
      22,
      "Venezuela"
    ],
    [
      "Jose Zevallos",
      21,
      "LD",
      27,
      "Peru"
    ],
    [
      "Marlon Ruidías",
      24,
      "LE",
      27,
      "Peru"
    ],
    [
      "Gu Choi",
      37,
      "ZAG",
      28,
      "Peru"
    ],
    [
      "Iván Colman",
      10,
      "VOL",
      31,
      "Argentina"
    ],
    [
      "Miguel Aucca",
      5,
      "MC",
      28,
      "Peru"
    ],
    [
      "Lucas Colitto",
      22,
      "MEI",
      32,
      "Argentina"
    ],
    [
      "Carlos Diez",
      14,
      "MC",
      30,
      "Peru"
    ],
    [
      "Oswaldo Valenzuela",
      16,
      "VOL",
      26,
      "Peru"
    ],
    [
      "José Alí Gutiérrez",
      17,
      "MEI",
      21,
      "Peru"
    ],
    [
      "Sergio Quillahuaman",
      30,
      "MC",
      19,
      "Peru"
    ],
    [
      "Facundo Callejo",
      9,
      "ATA",
      34,
      "Argentina"
    ],
    [
      "José Manzaneda",
      7,
      "PE",
      32,
      "Peru"
    ],
    [
      "Juan Manuel Tévez",
      11,
      "PD",
      39,
      "Argentina"
    ],
    [
      "Nicolás Silva",
      26,
      "ATA",
      36,
      "Argentina"
    ],
    [
      "Diego Soto",
      88,
      "VOL",
      25,
      "Peru"
    ],
    [
      "Jean Montaño",
      55,
      "VOL",
      27,
      "Equador"
    ]
  ],
  "sport_huancayo": [
    [
      "Massimo Sandi",
      1,
      "GOL",
      24,
      "Peru"
    ],
    [
      "Ángel Zamudio",
      12,
      "GOL",
      29,
      "Peru"
    ],
    [
      "Diego Campos",
      21,
      "GOL",
      30,
      "Peru"
    ],
    [
      "Hugo Angeles",
      2,
      "ZAG",
      33,
      "Peru"
    ],
    [
      "Juan Barreda",
      4,
      "ZAG",
      33,
      "Peru"
    ],
    [
      "Ronaldo Andía",
      24,
      "LE",
      29,
      "Peru"
    ],
    [
      "Jean Franco Falcioní",
      16,
      "LD",
      30,
      "Peru"
    ],
    [
      "Diego Mesones",
      13,
      "ZAG",
      22,
      "Peru"
    ],
    [
      "Juan Giménez",
      17,
      "LD",
      20,
      "Argentina"
    ],
    [
      "Jeremy Rostaing",
      28,
      "LE",
      31,
      "Peru"
    ],
    [
      "Marcelo Gaona",
      26,
      "ZAG",
      27,
      "Peru"
    ],
    [
      "Rick Campodónico",
      7,
      "VOL",
      30,
      "Peru"
    ],
    [
      "Diego Carabaño",
      8,
      "MC",
      29,
      "Peru"
    ],
    [
      "Leonardo Villar",
      6,
      "MEI",
      26,
      "Peru"
    ],
    [
      "Piero Magallanes",
      23,
      "MC",
      25,
      "Peru"
    ],
    [
      "Javier Sanguinetti",
      11,
      "VOL",
      36,
      "Argentina"
    ],
    [
      "Ricardo Salcedo",
      22,
      "MEI",
      36,
      "Peru"
    ],
    [
      "Edu Villar",
      38,
      "MC",
      22,
      "Peru"
    ],
    [
      "Nahuel Luján",
      10,
      "ATA",
      31,
      "Argentina"
    ],
    [
      "Juan Martínez",
      9,
      "PE",
      21,
      "Peru"
    ],
    [
      "Ronal Huacca",
      19,
      "PD",
      33,
      "Peru"
    ],
    [
      "Daniel Porozo",
      97,
      "ATA",
      29,
      "Equador"
    ],
    [
      "Franco Caballero",
      3,
      "PD",
      33,
      "Argentina"
    ],
    [
      "Jonathan Murillo",
      92,
      "VOL",
      34,
      "Colômbia"
    ]
  ],
  "sporting_cristal": [
    [
      "Diego Enriquez",
      1,
      "GOL",
      24,
      "Peru"
    ],
    [
      "Renato Solís",
      12,
      "GOL",
      28,
      "Peru"
    ],
    [
      "César Bautista",
      33,
      "GOL",
      19,
      "Peru"
    ],
    [
      "Rafael Lutiger",
      5,
      "ZAG",
      25,
      "Peru"
    ],
    [
      "Anderson Villacorta",
      4,
      "ZAG",
      21,
      "Peru"
    ],
    [
      "Duham Ballumbrosio",
      2,
      "LE",
      19,
      "Peru"
    ],
    [
      "Juan Cruz González",
      18,
      "LD",
      30,
      "Argentina"
    ],
    [
      "Miguel Araujo",
      20,
      "ZAG",
      32,
      "Peru"
    ],
    [
      "Carlos Salgado",
      17,
      "LD",
      18,
      "Peru"
    ],
    [
      "Leonardo Diaz",
      32,
      "LE",
      22,
      "Peru"
    ],
    [
      "Fabián Lora",
      37,
      "ZAG",
      21,
      "Peru"
    ],
    [
      "Leandro Sosa",
      8,
      "VOL",
      32,
      "Uruguai"
    ],
    [
      "Christofer Gonzáles",
      10,
      "MC",
      34,
      "Peru"
    ],
    [
      "Agustín Álvarez Wallace",
      6,
      "MEI",
      25,
      "Uruguai"
    ],
    [
      "Michael Hoyos",
      22,
      "MC",
      35,
      "Argentina"
    ],
    [
      "Gerald Távara",
      25,
      "VOL",
      27,
      "Peru"
    ],
    [
      "Catriel Cabellos",
      21,
      "MEI",
      22,
      "Peru"
    ],
    [
      "Yoshimar Yotún",
      19,
      "MC",
      36,
      "Peru"
    ],
    [
      "Santiago González",
      7,
      "ATA",
      34,
      "Uruguai"
    ],
    [
      "Cristian Benavente",
      14,
      "PE",
      32,
      "Peru"
    ],
    [
      "Luis Iberico",
      16,
      "PD",
      28,
      "Peru"
    ],
    [
      "Maxloren Castro",
      23,
      "ATA",
      19,
      "Peru"
    ],
    [
      "Irven Ávila",
      11,
      "PD",
      36,
      "Peru"
    ],
    [
      "Jair Moretti",
      40,
      "PE",
      19,
      "Peru"
    ]
  ],
  "atletico_grau": [
    [
      "Patricio Álvarez",
      1,
      "GOL",
      32,
      "Peru"
    ],
    [
      "Aarom Fuentes",
      12,
      "GOL",
      24,
      "Peru"
    ],
    [
      "Breyner Vilela",
      23,
      "GOL",
      19,
      "Peru"
    ],
    [
      "Lucas Acevedo",
      2,
      "ZAG",
      35,
      "Argentina"
    ],
    [
      "Elsar Rodas",
      6,
      "ZAG",
      32,
      "Peru"
    ],
    [
      "Ignacio Tapia",
      3,
      "LE",
      27,
      "Chile"
    ],
    [
      "Christian Vásquez",
      8,
      "LD",
      27,
      "Peru"
    ],
    [
      "Diego Rodríguez",
      4,
      "ZAG",
      24,
      "Peru"
    ],
    [
      "José Ataupillco",
      16,
      "LD",
      25,
      "Peru"
    ],
    [
      "Gabriel Alfaro",
      25,
      "LE",
      23,
      "Peru"
    ],
    [
      "Rodrigo Tapia",
      27,
      "ZAG",
      32,
      "Argentina"
    ],
    [
      "Diego Fabian Barreto",
      7,
      "VOL",
      33,
      "Paraguai"
    ],
    [
      "Rafael Guarderas",
      5,
      "MC",
      33,
      "Peru"
    ],
    [
      "Paulo de la Cruz",
      10,
      "MEI",
      27,
      "Peru"
    ],
    [
      "Cesar Vasquez",
      20,
      "MC",
      23,
      "Peru"
    ],
    [
      "Freddy Oncoy",
      13,
      "VOL",
      26,
      "Peru"
    ],
    [
      "Eslyn Correa",
      21,
      "MEI",
      21,
      "Peru"
    ],
    [
      "Henri Espinoza",
      17,
      "MC",
      19,
      "Peru"
    ],
    [
      "Nicolás Delgadillo",
      11,
      "ATA",
      29,
      "Argentina"
    ],
    [
      "Yamir Ruidiaz",
      24,
      "PE",
      25,
      "Peru"
    ],
    [
      "Raúl Ruidíaz",
      9,
      "PD",
      36,
      "Peru"
    ],
    [
      "Adrian Fernandez",
      14,
      "ATA",
      34,
      "Paraguai"
    ],
    [
      "Mauro Da Luz",
      77,
      "PD",
      32,
      "Uruguai"
    ],
    [
      "Pablo Lavandeira",
      15,
      "VOL",
      36,
      "Uruguai"
    ]
  ],
  "adt": [
    [
      "Juan Valencia",
      30,
      "GOL",
      33,
      "Colômbia"
    ],
    [
      "Enzo Mori",
      35,
      "GOL",
      20,
      "EUA"
    ],
    [
      "Carlos Martín Solís",
      33,
      "GOL",
      36,
      "Peru"
    ],
    [
      "José Rugel",
      3,
      "ZAG",
      25,
      "Peru"
    ],
    [
      "Jhon Narváez",
      23,
      "ZAG",
      35,
      "Equador"
    ],
    [
      "Jerry Navarro",
      31,
      "LE",
      24,
      "Peru"
    ],
    [
      "Jhair Soto",
      28,
      "LD",
      23,
      "Peru"
    ],
    [
      "Horacio Benincasa",
      44,
      "ZAG",
      32,
      "Peru"
    ],
    [
      "Joaquín Pereira",
      1,
      "LD",
      32,
      "Uruguai"
    ],
    [
      "Elías Ramos",
      98,
      "LE",
      28,
      "Peru"
    ],
    [
      "Orlando Nuñez",
      59,
      "ZAG",
      26,
      "Peru"
    ],
    [
      "Angel Ojeda",
      6,
      "VOL",
      34,
      "Peru"
    ],
    [
      "Victor Cedrón",
      10,
      "MC",
      33,
      "Peru"
    ],
    [
      "Jair Reyes",
      2,
      "MEI",
      22,
      "Peru"
    ],
    [
      "Sinclair García",
      25,
      "MC",
      33,
      "Peru"
    ],
    [
      "Luis Pérez",
      16,
      "VOL",
      30,
      "Colômbia"
    ],
    [
      "Aaron Carnero",
      19,
      "MEI",
      27,
      "Peru"
    ],
    [
      "Josué Alvino",
      15,
      "MC",
      23,
      "Peru"
    ],
    [
      "Marco Rodríguez",
      22,
      "ATA",
      32,
      "Peru"
    ],
    [
      "Aylton Mazzo",
      18,
      "PE",
      23,
      "Peru"
    ],
    [
      "Hernan Rengifo",
      9,
      "PD",
      43,
      "Peru"
    ],
    [
      "João Rojas",
      7,
      "ATA",
      37,
      "Equador"
    ],
    [
      "Jonatan Bauman",
      32,
      "PD",
      35,
      "Argentina"
    ],
    [
      "Jhojan Garcilazo",
      26,
      "PE",
      21,
      "Peru"
    ]
  ],
  "deportivo_garcilaso": [
    [
      "Patrick Zubczuk",
      1,
      "GOL",
      31,
      "Peru"
    ],
    [
      "Mallki Marmanillo",
      12,
      "GOL",
      22,
      "Peru"
    ],
    [
      "Juniors Barbieri",
      31,
      "GOL",
      30,
      "Peru"
    ],
    [
      "Héctor Salazar",
      2,
      "ZAG",
      32,
      "Peru"
    ],
    [
      "Agustin Gomez",
      19,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "José Rosell",
      20,
      "LE",
      31,
      "Peru"
    ],
    [
      "Jefferson Portales",
      22,
      "LD",
      29,
      "Peru"
    ],
    [
      "Xavi Moreno",
      23,
      "ZAG",
      23,
      "Peru"
    ],
    [
      "Samir Villacorta",
      33,
      "LD",
      22,
      "Peru"
    ],
    [
      "Erick Canales",
      55,
      "LE",
      25,
      "Peru"
    ],
    [
      "Agustín González",
      8,
      "VOL",
      29,
      "Uruguai"
    ],
    [
      "Kevin Sandoval",
      10,
      "MC",
      29,
      "Peru"
    ],
    [
      "Cesar Manuel Flores Espinoza",
      6,
      "MEI",
      24,
      "Peru"
    ],
    [
      "Lucas Ríos",
      7,
      "MC",
      28,
      "Argentina"
    ],
    [
      "Claudio Torrejón Tineo",
      14,
      "VOL",
      33,
      "Peru"
    ],
    [
      "Carlos Ramos",
      18,
      "MEI",
      27,
      "Venezuela"
    ],
    [
      "Adrián Ascues",
      27,
      "MC",
      24,
      "Peru"
    ],
    [
      "Francisco Arancibia",
      11,
      "ATA",
      30,
      "Chile"
    ],
    [
      "Facundo Castelli",
      9,
      "PE",
      31,
      "Argentina"
    ],
    [
      "Christopher Olivares",
      24,
      "PD",
      27,
      "Peru"
    ],
    [
      "Sharif Ramírez",
      17,
      "ATA",
      23,
      "Peru"
    ],
    [
      "Luiz Da Silva",
      30,
      "PD",
      30,
      "Peru"
    ],
    [
      "Bryan Yupanqui",
      34,
      "PE",
      19,
      "Peru"
    ],
    [
      "Joao Mendoza",
      35,
      "VOL",
      19,
      "Peru"
    ]
  ],
  "alianza_atletico": [
    [
      "Steven Rivadeneyra",
      31,
      "GOL",
      32,
      "Peru"
    ],
    [
      "Jesus Rossi",
      28,
      "GOL",
      23,
      "Peru"
    ],
    [
      "Daniel Prieto",
      95,
      "GOL",
      31,
      "Peru"
    ],
    [
      "José Luján",
      6,
      "ZAG",
      29,
      "Peru"
    ],
    [
      "José Villegas",
      4,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Roman Gaston Suarez",
      2,
      "LE",
      25,
      "Argentina"
    ],
    [
      "Anthony Gordillo",
      24,
      "LD",
      32,
      "Peru"
    ],
    [
      "Jesús Mendieta",
      19,
      "ZAG",
      28,
      "Peru"
    ],
    [
      "Erick Perleche",
      21,
      "LD",
      26,
      "Peru"
    ],
    [
      "Williams Guzmán",
      25,
      "LE",
      26,
      "Peru"
    ],
    [
      "Juan Quiñones",
      40,
      "ZAG",
      25,
      "Peru"
    ],
    [
      "Franchesco Flores",
      8,
      "VOL",
      25,
      "Peru"
    ],
    [
      "Cristian Penilla",
      17,
      "MC",
      35,
      "Equador"
    ],
    [
      "Ariel Muñoz",
      23,
      "MEI",
      26,
      "Argentina"
    ],
    [
      "Jimmy Pérez",
      20,
      "MC",
      25,
      "Peru"
    ],
    [
      "Jorge Del Castillo",
      22,
      "VOL",
      22,
      "Peru"
    ],
    [
      "Stefano Fernández",
      16,
      "MEI",
      24,
      "Peru"
    ],
    [
      "Hernan Lupu",
      15,
      "MC",
      22,
      "Peru"
    ],
    [
      "Gastón Díaz",
      10,
      "ATA",
      30,
      "Argentina"
    ],
    [
      "Guillermo Larios",
      11,
      "PE",
      24,
      "Peru"
    ],
    [
      "Valentín Robaldo",
      9,
      "PD",
      26,
      "Argentina"
    ],
    [
      "Daniel Chilo",
      18,
      "ATA",
      18,
      "Peru"
    ],
    [
      "Jairo Molina",
      29,
      "PD",
      33,
      "Colômbia"
    ],
    [
      "José Ingratti",
      27,
      "PE",
      26,
      "Argentina"
    ]
  ],
  "comerciantes_unidos": [
    [
      "Juan Cubas",
      1,
      "GOL",
      18,
      "Peru"
    ],
    [
      "Alexis Martín Arias",
      4,
      "GOL",
      34,
      "Argentina"
    ],
    [
      "Matías Cordova",
      17,
      "GOL",
      24,
      "Peru"
    ],
    [
      "Juan Rodríguez",
      6,
      "ZAG",
      30,
      "Uruguai"
    ],
    [
      "Alex Cossi",
      15,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Fabio Rojas",
      16,
      "LE",
      27,
      "Peru"
    ],
    [
      "Daniel Lino",
      19,
      "LD",
      24,
      "Bolívia"
    ],
    [
      "Miguel Hilario",
      33,
      "ZAG",
      20,
      "Peru"
    ],
    [
      "Flavio Alcedo",
      40,
      "LD",
      23,
      "Peru"
    ],
    [
      "Paolo Fuentes",
      66,
      "LE",
      30,
      "Peru"
    ],
    [
      "Josuee Herrera",
      11,
      "VOL",
      27,
      "Peru"
    ],
    [
      "Mathias Carpio",
      10,
      "MC",
      24,
      "Peru"
    ],
    [
      "José Parodi",
      20,
      "MEI",
      29,
      "Peru"
    ],
    [
      "Rodrigo Vilca",
      25,
      "MC",
      27,
      "Peru"
    ],
    [
      "Agustín Rodríguez",
      18,
      "VOL",
      26,
      "Uruguai"
    ],
    [
      "Thiago Salinas",
      14,
      "MEI",
      20,
      "Peru"
    ],
    [
      "Piero Guzmán",
      30,
      "MC",
      23,
      "Equador"
    ],
    [
      "Matías Sen",
      9,
      "ATA",
      35,
      "Argentina"
    ],
    [
      "Wilter Ayoví",
      8,
      "PE",
      29,
      "Equador"
    ],
    [
      "Maximiliano Pérez",
      13,
      "PD",
      31,
      "Uruguai"
    ],
    [
      "Marco Guevara",
      24,
      "ATA",
      20,
      "Peru"
    ],
    [
      "Fabrizzio Cubas",
      21,
      "PD",
      19,
      "Peru"
    ],
    [
      "Jhon Sánchez",
      32,
      "PE",
      27,
      "Equador"
    ],
    [
      "Carlos Saavedra",
      29,
      "VOL",
      19,
      "Peru"
    ]
  ],
  "sport_boys": [
    [
      "Diego Melián",
      22,
      "GOL",
      35,
      "Uruguai"
    ],
    [
      "Sebastián Oblitas",
      12,
      "GOL",
      19,
      "Peru"
    ],
    [
      "Jeferson Nolasco",
      61,
      "GOL",
      24,
      "Peru"
    ],
    [
      "Renzo Alfani",
      4,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Luciano Francesco Zambrano Aliaga",
      2,
      "ZAG",
      24,
      "Peru"
    ],
    [
      "Emilio Saba",
      17,
      "LE",
      25,
      "Palestine"
    ],
    [
      "Mathias Llontop",
      13,
      "LD",
      24,
      "Peru"
    ],
    [
      "Nicolás Valencia",
      15,
      "ZAG",
      18,
      "Peru"
    ],
    [
      "Carlos Zambrano",
      3,
      "LD",
      37,
      "Peru"
    ],
    [
      "Hansell Riojas",
      26,
      "LE",
      35,
      "Peru"
    ],
    [
      "Nilson Loyola",
      29,
      "ZAG",
      32,
      "Peru"
    ],
    [
      "Hernan Da Campo",
      8,
      "VOL",
      32,
      "Argentina"
    ],
    [
      "Federico Illanes",
      5,
      "MC",
      32,
      "Argentina"
    ],
    [
      "Leonel Solís",
      6,
      "MEI",
      30,
      "Peru"
    ],
    [
      "Jostin Alarcón",
      10,
      "MC",
      24,
      "Peru"
    ],
    [
      "Oslimg Mora",
      24,
      "VOL",
      27,
      "Peru"
    ],
    [
      "Alexis Huaman",
      21,
      "MEI",
      22,
      "Peru"
    ],
    [
      "Erick Gonzales",
      28,
      "MC",
      30,
      "Peru"
    ],
    [
      "Luis Urruti",
      11,
      "ATA",
      34,
      "Uruguai"
    ],
    [
      "Rolando Diaz",
      14,
      "PE",
      27,
      "Peru"
    ],
    [
      "Adrián Matías Valiente Contreras",
      16,
      "PD",
      24,
      "Peru"
    ],
    [
      "Carlos Liza",
      30,
      "ATA",
      26,
      "Peru"
    ],
    [
      "Pablo Erustes",
      32,
      "PD",
      32,
      "Argentina"
    ],
    [
      "José Davey",
      33,
      "VOL",
      19,
      "Peru"
    ]
  ],
  "deportivo_moquegua": [
    [
      "Carlos Grados",
      1,
      "GOL",
      31,
      "Peru"
    ],
    [
      "William Falcón",
      12,
      "GOL",
      21,
      "Peru"
    ],
    [
      "Renzo Figueroa",
      29,
      "GOL",
      28,
      "Peru"
    ],
    [
      "Aldair Perleche",
      4,
      "ZAG",
      31,
      "Peru"
    ],
    [
      "Cristian Enciso",
      3,
      "ZAG",
      35,
      "Paraguai"
    ],
    [
      "Jimmy Jiménez",
      6,
      "LE",
      23,
      "Peru"
    ],
    [
      "Nicolás Amasifuen",
      15,
      "LD",
      21,
      "Peru"
    ],
    [
      "Eros Montenegro",
      22,
      "ZAG",
      24,
      "Peru"
    ],
    [
      "Diego Ramirez",
      20,
      "LD",
      19,
      "México"
    ],
    [
      "Juan Lojas",
      13,
      "LE",
      37,
      "Peru"
    ],
    [
      "José Granda",
      30,
      "ZAG",
      34,
      "Peru"
    ],
    [
      "Nicolas Chavez",
      10,
      "VOL",
      33,
      "Paraguai"
    ],
    [
      "Cristian Mejía",
      8,
      "MC",
      34,
      "Peru"
    ],
    [
      "Claudio Ramírez",
      14,
      "MEI",
      26,
      "Peru"
    ],
    [
      "Ricardo Chipao",
      25,
      "MC",
      29,
      "Peru"
    ],
    [
      "Edgar Santillán",
      35,
      "VOL",
      30,
      "Peru"
    ],
    [
      "Kevin Ferreyra",
      34,
      "MEI",
      27,
      "Peru"
    ],
    [
      "Brayan Angulo",
      11,
      "ATA",
      31,
      "Equador"
    ],
    [
      "Edgar Lastre",
      7,
      "PE",
      27,
      "Equador"
    ],
    [
      "Marcello Negrón Guerrini",
      9,
      "PD",
      21,
      "Peru"
    ],
    [
      "Alexander Lecaros",
      24,
      "ATA",
      27,
      "Peru"
    ],
    [
      "Yorman Zapata",
      17,
      "PD",
      26,
      "Colômbia"
    ],
    [
      "Allonso Dávila",
      16,
      "PE",
      24,
      "Peru"
    ],
    [
      "Leandro Andreé Rojas Tello",
      28,
      "ATA",
      24,
      "Peru"
    ]
  ],
  "juan_pablo_ii": [
    [
      "Ismael Quispe",
      12,
      "GOL",
      27,
      "Peru"
    ],
    [
      "Jorge Stucchi",
      21,
      "GOL",
      24,
      "Peru"
    ],
    [
      "Matías Vega",
      23,
      "GOL",
      40,
      "Argentina"
    ],
    [
      "José Sánchez",
      3,
      "ZAG",
      23,
      "Peru"
    ],
    [
      "Hugo Ancajima",
      2,
      "ZAG",
      28,
      "Peru"
    ],
    [
      "Paolo Reyna",
      19,
      "LE",
      25,
      "Peru"
    ],
    [
      "Piero Antón",
      16,
      "LD",
      26,
      "Peru"
    ],
    [
      "Bairon Puño",
      13,
      "ZAG",
      17,
      "Peru"
    ],
    [
      "Jorge Toledo",
      31,
      "LD",
      30,
      "Peru"
    ],
    [
      "Matías Almirón",
      33,
      "LE",
      31,
      "Uruguai"
    ],
    [
      "Fabio Agurto",
      26,
      "ZAG",
      21,
      "Peru"
    ],
    [
      "Christian Flores",
      8,
      "VOL",
      25,
      "Peru"
    ],
    [
      "Sthefano Luzquiños",
      4,
      "MC",
      24,
      "Peru"
    ],
    [
      "Hector Bazan",
      20,
      "MEI",
      25,
      "Peru"
    ],
    [
      "Jack Carhuallanqui",
      14,
      "MC",
      22,
      "Peru"
    ],
    [
      "Nilton Ramírez",
      15,
      "VOL",
      21,
      "Peru"
    ],
    [
      "Jack Durán",
      28,
      "MEI",
      35,
      "Peru"
    ],
    [
      "Alvaro Rojas",
      37,
      "MC",
      21,
      "Peru"
    ],
    [
      "Adan Hendricks",
      7,
      "ATA",
      22,
      "Panamá"
    ],
    [
      "Nicolás Leguizamón",
      25,
      "PE",
      31,
      "Argentina"
    ],
    [
      "Erinson Ramirez",
      18,
      "PD",
      28,
      "Peru"
    ],
    [
      "Jean Valle",
      1,
      "ATA",
      22,
      "Peru"
    ],
    [
      "Juan Goicochea",
      79,
      "PD",
      21,
      "Peru"
    ],
    [
      "Jonathan Cespedes",
      67,
      "PE",
      24,
      "Peru"
    ]
  ],
  "los_chankas": [
    [
      "Hairo Camacho",
      1,
      "GOL",
      32,
      "Peru"
    ],
    [
      "Jorge Pretel",
      12,
      "GOL",
      24,
      "Peru"
    ],
    [
      "José Cárdenas",
      37,
      "GOL",
      31,
      "Equador"
    ],
    [
      "Hector González",
      2,
      "ZAG",
      34,
      "Argentina"
    ],
    [
      "Brayan Guevara",
      14,
      "ZAG",
      28,
      "Peru"
    ],
    [
      "Jeizon Chacón",
      16,
      "LE",
      28,
      "Peru"
    ],
    [
      "Gonzalo Rizzo",
      24,
      "LD",
      31,
      "Uruguai"
    ],
    [
      "Marlon Torres",
      20,
      "ZAG",
      30,
      "Colômbia"
    ],
    [
      "Kelvin Sánchez",
      15,
      "LD",
      27,
      "Peru"
    ],
    [
      "David González",
      26,
      "LE",
      29,
      "Peru"
    ],
    [
      "Kenyi Barrios",
      27,
      "ZAG",
      30,
      "Peru"
    ],
    [
      "Abdiel Ayarza",
      6,
      "VOL",
      34,
      "Panamá"
    ],
    [
      "Jorge Palomino",
      5,
      "MC",
      31,
      "Peru"
    ],
    [
      "Christian Velarde",
      17,
      "MEI",
      28,
      "Peru"
    ],
    [
      "André Vásquez",
      13,
      "MC",
      23,
      "Peru"
    ],
    [
      "Sebastian Zarabia",
      22,
      "VOL",
      21,
      "Peru"
    ],
    [
      "Oshiro Takeuchi",
      18,
      "MEI",
      32,
      "Peru"
    ],
    [
      "Franco Torres",
      10,
      "ATA",
      27,
      "Argentina"
    ],
    [
      "Accel Campos",
      4,
      "PE",
      29,
      "Peru"
    ],
    [
      "Juan Ospina",
      7,
      "PD",
      25,
      "Colômbia"
    ],
    [
      "Jarlín Quintero",
      11,
      "ATA",
      33,
      "Colômbia"
    ],
    [
      "Félix Espinoza",
      77,
      "PD",
      27,
      "Peru"
    ],
    [
      "Carlos Pimienta",
      33,
      "ZAG",
      34,
      "Uruguai"
    ],
    [
      "Michel Kaufman",
      30,
      "ZAG",
      24,
      "Peru"
    ]
  ],
  "nacional_uruguay": [
    [
      "Luis Mejía",
      1,
      "GOL",
      35,
      "Panamá"
    ],
    [
      "Alexis Martín Arias",
      22,
      "GOL",
      34,
      "Argentina"
    ],
    [
      "Nicolás Rodríguez",
      7,
      "ZAG",
      35,
      "Uruguai"
    ],
    [
      "Agustin Rogel",
      2,
      "ZAG",
      29,
      "Uruguai"
    ],
    [
      "Camilo Cándido",
      21,
      "LE",
      31,
      "Uruguai"
    ],
    [
      "Emiliano Ancheta",
      13,
      "LD",
      27,
      "Uruguai"
    ],
    [
      "Gastón Martirena",
      15,
      "ZAG",
      26,
      "Uruguai"
    ],
    [
      "Tomas Viera",
      32,
      "LD",
      20,
      "Uruguai"
    ],
    [
      "Federico Pedrouzo",
      33,
      "LE",
      20,
      "Uruguai"
    ],
    [
      "Luciano Rodríguez",
      37,
      "ZAG",
      19,
      "Uruguai"
    ],
    [
      "Luciano Boggio",
      6,
      "VOL",
      27,
      "Uruguai"
    ],
    [
      "Santiago Silva",
      8,
      "MC",
      22,
      "Uruguai"
    ],
    [
      "Agustín Dos Santos",
      10,
      "MEI",
      18,
      "Uruguai"
    ],
    [
      "Lucas Rodríguez",
      23,
      "MC",
      33,
      "Uruguai"
    ],
    [
      "Rubén Botta",
      20,
      "VOL",
      36,
      "Argentina"
    ],
    [
      "Kevin Martínez",
      31,
      "MEI",
      18,
      "Uruguai"
    ],
    [
      "Román Clematte",
      35,
      "MC",
      19,
      "Uruguai"
    ],
    [
      "Maxi Gómez",
      9,
      "ATA",
      30,
      "Uruguai"
    ],
    [
      "Maximiliano Silvera",
      11,
      "PE",
      29,
      "Uruguai"
    ],
    [
      "Tiziano Correa",
      29,
      "PD",
      22,
      "Uruguai"
    ],
    [
      "Nahuel Gelos Álvez Da Cruz",
      77,
      "ATA",
      24,
      "Uruguai"
    ],
    [
      "Bruno Zuculini",
      36,
      "VOL",
      33,
      "Argentina"
    ],
    [
      "Luciano Gonzalez",
      39,
      "VOL",
      18,
      "Uruguai"
    ],
    [
      "Juan García",
      56,
      "MC",
      20,
      "Uruguai"
    ]
  ],
  "defensor_sporting": [
    [
      "Lucas Machado",
      1,
      "GOL",
      28,
      "Uruguai"
    ],
    [
      "Kevin Dawson",
      12,
      "GOL",
      34,
      "Uruguai"
    ],
    [
      "Bruno Simone",
      23,
      "GOL",
      22,
      "Uruguai"
    ],
    [
      "Edgar Elizalde",
      2,
      "ZAG",
      26,
      "Uruguai"
    ],
    [
      "Geanfranco Rodríguez",
      4,
      "ZAG",
      20,
      "Uruguai"
    ],
    [
      "Axel Frugone",
      15,
      "LE",
      21,
      "Uruguai"
    ],
    [
      "Francisco Sorondo",
      14,
      "LD",
      18,
      "Uruguai"
    ],
    [
      "Mateo Caballero",
      20,
      "ZAG",
      19,
      "Uruguai"
    ],
    [
      "Guillermo de los Santos",
      3,
      "LD",
      35,
      "Uruguai"
    ],
    [
      "Daniel Martínez",
      5,
      "LE",
      19,
      "Uruguai"
    ],
    [
      "Lucas Agazzi",
      11,
      "VOL",
      21,
      "Uruguai"
    ],
    [
      "Germán Barrios",
      6,
      "MC",
      22,
      "Uruguai"
    ],
    [
      "Nicolás Wunsch",
      8,
      "MEI",
      23,
      "Uruguai"
    ],
    [
      "Xavier Biscayzacú",
      10,
      "MC",
      21,
      "México"
    ],
    [
      "Bruno Pereira",
      7,
      "VOL",
      24,
      "Uruguai"
    ],
    [
      "Lucas de los Santos",
      24,
      "MEI",
      25,
      "Uruguai"
    ],
    [
      "Diego Abella",
      25,
      "MC",
      19,
      "Uruguai"
    ],
    [
      "Alan Torterolo",
      22,
      "ATA",
      18,
      "Uruguai"
    ],
    [
      "Juan Díaz",
      19,
      "PE",
      20,
      "Uruguai"
    ],
    [
      "Nicolás Scotti",
      21,
      "PD",
      17,
      "Uruguai"
    ],
    [
      "Emiliano Alonso Segura",
      18,
      "ATA",
      24,
      "Uruguai"
    ],
    [
      "Álex Emanuel Perdomo Nebu",
      16,
      "PD",
      24,
      "Uruguai"
    ],
    [
      "Brian Montenegro",
      26,
      "PE",
      33,
      "Paraguai"
    ],
    [
      "Lorenzo Cafaro Fodéré",
      9,
      "VOL",
      24,
      "Uruguai"
    ]
  ],
  "racing_uruguay": [
    [
      "Facundo Machado",
      1,
      "GOL",
      22,
      "Uruguai"
    ],
    [
      "Federico Varese",
      12,
      "GOL",
      23,
      "Uruguai"
    ],
    [
      "Guillermo Cotugno",
      4,
      "ZAG",
      31,
      "Uruguai"
    ],
    [
      "Facundo Parada",
      2,
      "ZAG",
      26,
      "Uruguai"
    ],
    [
      "Ramiro Brazionis",
      3,
      "LE",
      25,
      "Uruguai"
    ],
    [
      "Martín Ferreira",
      17,
      "LD",
      34,
      "Uruguai"
    ],
    [
      "Felipe Álvarez",
      13,
      "ZAG",
      22,
      "Argentina"
    ],
    [
      "Elías Bentancor",
      20,
      "LD",
      20,
      "Uruguai"
    ],
    [
      "Diego Cheuquepal",
      15,
      "LE",
      20,
      "Argentina"
    ],
    [
      "Daniel Monteiro Ferreira",
      14,
      "ZAG",
      24,
      "Uruguai"
    ],
    [
      "Franco Suárez",
      11,
      "VOL",
      23,
      "Uruguai"
    ],
    [
      "Lucca Loprete",
      8,
      "MC",
      20,
      "Uruguai"
    ],
    [
      "Esteban Da Silva",
      10,
      "MEI",
      25,
      "Uruguai"
    ],
    [
      "Juan Bosca",
      5,
      "MC",
      21,
      "Uruguai"
    ],
    [
      "Agustín De La Cuesta",
      34,
      "VOL",
      20,
      "Argentina"
    ],
    [
      "Álex Vázquez",
      39,
      "MEI",
      24,
      "Uruguai"
    ],
    [
      "Elias Pintos",
      36,
      "MC",
      18,
      "Uruguai"
    ],
    [
      "Sebastián Da Silva",
      9,
      "ATA",
      24,
      "Uruguai"
    ],
    [
      "Thiago Fernández",
      22,
      "PE",
      22,
      "Argentina"
    ],
    [
      "Rodrigo Gadea",
      30,
      "PD",
      20,
      "Uruguai"
    ],
    [
      "Juan Guarino Mazzei",
      33,
      "ATA",
      24,
      "Uruguai"
    ],
    [
      "Iván Manzur",
      81,
      "PD",
      21,
      "Argentina"
    ],
    [
      "Matías Unyicio",
      27,
      "ZAG",
      19,
      "Argentina"
    ],
    [
      "Yury Oyarzo",
      37,
      "ZAG",
      19,
      "Uruguai"
    ]
  ],
  "liverpool_uruguay": [
    [
      "Mathias Bernatene",
      1,
      "GOL",
      26,
      "Uruguai"
    ],
    [
      "Rafael Hornos",
      21,
      "GOL",
      22,
      "Uruguai"
    ],
    [
      "Diego Cabrera",
      12,
      "GOL",
      21,
      "Uruguai"
    ],
    [
      "Facundo Perdomo",
      4,
      "ZAG",
      27,
      "Uruguai"
    ],
    [
      "Enzo Castillo",
      23,
      "ZAG",
      26,
      "Uruguai"
    ],
    [
      "Jean Pierre Rosso",
      14,
      "LE",
      29,
      "Uruguai"
    ],
    [
      "Santiago Laquidaín",
      15,
      "LD",
      25,
      "Argentina"
    ],
    [
      "Agustín Cayetano",
      18,
      "ZAG",
      27,
      "Uruguai"
    ],
    [
      "Rafael Haller",
      24,
      "LD",
      26,
      "Uruguai"
    ],
    [
      "Jorge Castillo",
      28,
      "LE",
      20,
      "Uruguai"
    ],
    [
      "Lucas Fraga",
      30,
      "ZAG",
      19,
      "Uruguai"
    ],
    [
      "Matias Mir",
      8,
      "VOL",
      23,
      "Uruguai"
    ],
    [
      "Nicolás Garayalde",
      5,
      "MC",
      27,
      "Argentina"
    ],
    [
      "Santiago Milano",
      6,
      "MEI",
      23,
      "Uruguai"
    ],
    [
      "Lucas Acosta",
      16,
      "MC",
      24,
      "Uruguai"
    ],
    [
      "Diego Zabala",
      22,
      "VOL",
      35,
      "Uruguai"
    ],
    [
      "Gonzalo De Mello",
      17,
      "MEI",
      21,
      "Uruguai"
    ],
    [
      "Pablo Barreiro",
      13,
      "MC",
      17,
      "Uruguai"
    ],
    [
      "Federico Martínez",
      7,
      "ATA",
      30,
      "Uruguai"
    ],
    [
      "Joaquin Nuñez",
      11,
      "PE",
      22,
      "Uruguai"
    ],
    [
      "Renzo Machado",
      9,
      "PD",
      21,
      "Uruguai"
    ],
    [
      "Rubén Betancourt",
      19,
      "ATA",
      33,
      "Uruguai"
    ],
    [
      "Emiliano Domínguez Fidelin",
      20,
      "PD",
      24,
      "Uruguai"
    ],
    [
      "Facundo Barceló",
      31,
      "PE",
      33,
      "Uruguai"
    ]
  ],
  "wanderers_uruguay": [
    [
      "Gerónimo Govea",
      1,
      "GOL",
      18,
      "Bolívia"
    ],
    [
      "Agustín Buffa Pedrouzo",
      33,
      "GOL",
      24,
      "Uruguai"
    ],
    [
      "Paulo Lima",
      2,
      "ZAG",
      34,
      "Uruguai"
    ],
    [
      "Nicolás Cabral",
      3,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Guillermo Borthagaray",
      4,
      "LE",
      21,
      "Uruguai"
    ],
    [
      "Fabricio Formiliano",
      13,
      "LD",
      33,
      "Uruguai"
    ],
    [
      "Alan García",
      17,
      "ZAG",
      27,
      "Uruguai"
    ],
    [
      "Santiago Benítez",
      21,
      "LD",
      23,
      "Uruguai"
    ],
    [
      "Lucas Furtado",
      31,
      "LE",
      28,
      "Uruguai"
    ],
    [
      "Tomás Joaquín Hernández Oliveira",
      28,
      "ZAG",
      24,
      "Uruguai"
    ],
    [
      "Nicolás Queiroz",
      5,
      "VOL",
      30,
      "Uruguai"
    ],
    [
      "Gonzalo Freitas",
      25,
      "MC",
      35,
      "Uruguai"
    ],
    [
      "Santiago Guzmán",
      20,
      "MEI",
      22,
      "Uruguai"
    ],
    [
      "José Alberti",
      16,
      "MC",
      29,
      "Uruguai"
    ],
    [
      "Mateo Martínez",
      26,
      "VOL",
      20,
      "Uruguai"
    ],
    [
      "Lautaro Blengio",
      27,
      "MEI",
      17,
      "Uruguai"
    ],
    [
      "Jonás Luna",
      11,
      "ATA",
      21,
      "Argentina"
    ],
    [
      "Luciano Cosentino",
      10,
      "PE",
      25,
      "Uruguai"
    ],
    [
      "Roque Ricca Gayol",
      19,
      "PD",
      24,
      "Uruguai"
    ],
    [
      "Joaquín Blanco Baladón",
      18,
      "ATA",
      24,
      "Uruguai"
    ],
    [
      "Facundo Labandeira",
      30,
      "PD",
      30,
      "Uruguai"
    ]
  ],
  "montevideo_city_torque": [
    [
      "Martín Almeida",
      25,
      "GOL",
      20,
      "Uruguai"
    ],
    [
      "Mathías Aguiar",
      12,
      "GOL",
      20,
      "Uruguai"
    ],
    [
      "Franco Torgnascioli",
      1,
      "GOL",
      36,
      "Uruguai"
    ],
    [
      "Kevin Silva",
      3,
      "ZAG",
      23,
      "Argentina"
    ],
    [
      "Benjamín García",
      2,
      "ZAG",
      19,
      "Uruguai"
    ],
    [
      "Valentino Würth",
      4,
      "LE",
      19,
      "Uruguai"
    ],
    [
      "Nahuel Leivas",
      6,
      "LD",
      20,
      "Uruguai"
    ],
    [
      "Nicolás Pérez",
      21,
      "ZAG",
      18,
      "Uruguai"
    ],
    [
      "Ezequiel Busquets",
      15,
      "LD",
      26,
      "Uruguai"
    ],
    [
      "Brian Gutiérrez",
      22,
      "LE",
      19,
      "Argentina"
    ],
    [
      "Eduardo Agüero",
      17,
      "ZAG",
      22,
      "Uruguai"
    ],
    [
      "Franco Pizzichillo",
      5,
      "VOL",
      30,
      "Uruguai"
    ],
    [
      "Pablo Siles",
      8,
      "MC",
      29,
      "Uruguai"
    ],
    [
      "Diogo Guzmán",
      19,
      "MEI",
      21,
      "Argentina"
    ],
    [
      "Santiago Zampieri",
      14,
      "MC",
      19,
      "Argentina"
    ],
    [
      "Lucas Duré",
      23,
      "VOL",
      21,
      "Uruguai"
    ],
    [
      "José Tarán",
      27,
      "MEI",
      21,
      "Uruguai"
    ],
    [
      "Ignacio Melián",
      35,
      "MC",
      17,
      "Uruguai"
    ],
    [
      "Alexander Da Silva",
      11,
      "ATA",
      21,
      "Uruguai"
    ],
    [
      "Luka Andrade",
      7,
      "PE",
      19,
      "Argentina"
    ],
    [
      "Ignacio Molina",
      16,
      "PD",
      19,
      "Uruguai"
    ],
    [
      "Ramiro Lecchini",
      18,
      "ATA",
      19,
      "Uruguai"
    ],
    [
      "Facundo Martínez",
      29,
      "PD",
      18,
      "Uruguai"
    ],
    [
      "Alessio Cartagena",
      36,
      "PE",
      16,
      "Uruguai"
    ]
  ],
  "boston_river": [
    [
      "Bruno Antúnez",
      1,
      "GOL",
      23,
      "Uruguai"
    ],
    [
      "Juan Ignacio González",
      12,
      "GOL",
      33,
      "Uruguai"
    ],
    [
      "Jose Torres",
      80,
      "GOL",
      20,
      "Uruguai"
    ],
    [
      "Marco Mancebo",
      3,
      "ZAG",
      25,
      "Uruguai"
    ],
    [
      "Facundo Saravia",
      6,
      "ZAG",
      24,
      "Uruguai"
    ],
    [
      "Ignacio Fernandez",
      4,
      "LE",
      18,
      "Uruguai"
    ],
    [
      "Kevin Rodríguez",
      18,
      "LD",
      21,
      "Uruguai"
    ],
    [
      "Jairo O'Neil",
      24,
      "ZAG",
      25,
      "Uruguai"
    ],
    [
      "Mateo Rivero",
      23,
      "LD",
      22,
      "Uruguai"
    ],
    [
      "Fredy Martínez",
      22,
      "LE",
      25,
      "Uruguai"
    ],
    [
      "Agustín Aguirre",
      25,
      "ZAG",
      22,
      "Argentina"
    ],
    [
      "Leo Suárez",
      8,
      "VOL",
      30,
      "Argentina"
    ],
    [
      "Rodrigo Saravia",
      5,
      "MC",
      26,
      "Uruguai"
    ],
    [
      "Agustín Amado",
      10,
      "MEI",
      25,
      "Uruguai"
    ],
    [
      "Marco Oroná",
      17,
      "MC",
      21,
      "Uruguai"
    ],
    [
      "Marcelo Hornos",
      19,
      "VOL",
      18,
      "Uruguai"
    ],
    [
      "Andy López",
      29,
      "MEI",
      21,
      "Uruguai"
    ],
    [
      "Facundo Muñoa",
      26,
      "MC",
      22,
      "Uruguai"
    ],
    [
      "Francisco Bonfiglio",
      9,
      "ATA",
      24,
      "Argentina"
    ],
    [
      "Felipe Avenatti",
      20,
      "PE",
      33,
      "Uruguai"
    ],
    [
      "Franco Pérez",
      21,
      "PD",
      25,
      "Uruguai"
    ],
    [
      "Facundo Agustín Aristegui Lemos",
      13,
      "ATA",
      24,
      "Uruguai"
    ],
    [
      "Nicolás Siri",
      27,
      "PD",
      22,
      "Uruguai"
    ],
    [
      "Agustín Fernández",
      28,
      "PE",
      19,
      "Uruguai"
    ]
  ],
  "cerro_uruguay": [
    [
      "Darío Denis",
      1,
      "GOL",
      35,
      "Uruguai"
    ],
    [
      "Yonatan Irrazabal",
      12,
      "GOL",
      38,
      "Uruguai"
    ],
    [
      "Diego Capdevila",
      40,
      "GOL",
      23,
      "Uruguai"
    ],
    [
      "Francisco Bregante",
      6,
      "ZAG",
      22,
      "Uruguai"
    ],
    [
      "Facundo Iraola Jaureguiverry",
      2,
      "ZAG",
      24,
      "Uruguai"
    ],
    [
      "Gianni Rodríguez",
      17,
      "LE",
      32,
      "Uruguai"
    ],
    [
      "Nahuel Arena",
      21,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Mauro Villar",
      20,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Damián Suárez",
      22,
      "LD",
      38,
      "Uruguai"
    ],
    [
      "Agustín Miranda",
      8,
      "VOL",
      34,
      "Uruguai"
    ],
    [
      "Emiliano Sosa",
      19,
      "MC",
      28,
      "Uruguai"
    ],
    [
      "Rodolfo Sena",
      18,
      "MEI",
      22,
      "Uruguai"
    ],
    [
      "Brian Agustín Quinteros Curbelo",
      13,
      "MC",
      24,
      "Uruguai"
    ],
    [
      "Jairo Amaro",
      31,
      "VOL",
      23,
      "Uruguai"
    ],
    [
      "Jeison Iván Cubas Tarrillo",
      30,
      "MEI",
      24,
      "Uruguai"
    ],
    [
      "Leonardo Pais",
      70,
      "MC",
      32,
      "Uruguai"
    ],
    [
      "Bruno Daniel Morales Rodríguez",
      9,
      "ATA",
      24,
      "Uruguai"
    ],
    [
      "Emiliano Rodríguez",
      14,
      "PE",
      23,
      "Uruguai"
    ],
    [
      "Alan Guzmán Zamurio Pereyra",
      15,
      "PD",
      24,
      "Uruguai"
    ],
    [
      "Cristian Barros",
      27,
      "ATA",
      26,
      "Uruguai"
    ],
    [
      "Brahian Alemán",
      3,
      "VOL",
      37,
      "Uruguai"
    ]
  ],
  "deportivo_maldonado": [
    [
      "Víctor Felipe Ortíz Ferreira",
      12,
      "GOL",
      24,
      "Uruguai"
    ],
    [
      "Nicolás Forastiero",
      34,
      "GOL",
      28,
      "Argentina"
    ],
    [
      "Guillermo De Amores",
      1,
      "GOL",
      32,
      "Uruguai"
    ],
    [
      "Juan Martín Ginzo",
      4,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Nicolás Fuica",
      2,
      "ZAG",
      22,
      "Uruguai"
    ],
    [
      "Juan Ramos",
      22,
      "LE",
      30,
      "Uruguai"
    ],
    [
      "Benjamín Cavenaghi Gaynor",
      13,
      "LD",
      24,
      "Uruguai"
    ],
    [
      "Hernán Menosse",
      3,
      "ZAG",
      39,
      "Uruguai"
    ],
    [
      "Facundo Tealde",
      19,
      "LD",
      37,
      "Uruguai"
    ],
    [
      "Franco Marino",
      31,
      "LE",
      24,
      "Uruguai"
    ],
    [
      "Joaquín Fernández",
      42,
      "ZAG",
      27,
      "Uruguai"
    ],
    [
      "Gonzalo Larrazabal",
      7,
      "VOL",
      24,
      "Uruguai"
    ],
    [
      "Alis Maximiliano Noble Sequeira",
      10,
      "MC",
      24,
      "Uruguai"
    ],
    [
      "Carlos Núñez",
      23,
      "MEI",
      24,
      "Uruguai"
    ],
    [
      "Camilo Mayada",
      18,
      "MC",
      35,
      "Uruguai"
    ],
    [
      "Sebastián Vicente Tormo Módena",
      20,
      "VOL",
      24,
      "Uruguai"
    ],
    [
      "Gonzalo Sosa",
      27,
      "MEI",
      21,
      "Argentina"
    ],
    [
      "Santiago Cartagena",
      28,
      "MC",
      24,
      "Uruguai"
    ],
    [
      "Cayetano Bolzán",
      9,
      "ATA",
      20,
      "Argentina"
    ],
    [
      "Santiago Ramírez",
      17,
      "PE",
      28,
      "Uruguai"
    ],
    [
      "Renato César",
      16,
      "PD",
      33,
      "Uruguai"
    ],
    [
      "Christian Tabó",
      14,
      "ATA",
      33,
      "Uruguai"
    ],
    [
      "Thiago David Ortega Silva",
      5,
      "PD",
      24,
      "Uruguai"
    ],
    [
      "Thiago Facundo Correa Da Rosa",
      26,
      "VOL",
      24,
      "Uruguai"
    ]
  ],
  "central_espanol": [
    [
      "Emiliano Márquez Fernández",
      1,
      "GOL",
      24,
      "Uruguai"
    ],
    [
      "Federico Pintado",
      12,
      "GOL",
      25,
      "Uruguai"
    ],
    [
      "Rodolfo",
      39,
      "GOL",
      35,
      "Brasil"
    ],
    [
      "Matías González",
      5,
      "ZAG",
      33,
      "Uruguai"
    ],
    [
      "Nacho Rodríguez",
      2,
      "ZAG",
      23,
      "Uruguai"
    ],
    [
      "Mateo Urrutia",
      6,
      "LE",
      23,
      "Uruguai"
    ],
    [
      "Juan Ignacio Dupont Vaz",
      3,
      "LD",
      24,
      "Uruguai"
    ],
    [
      "Lautaro Gandulfo Gómez",
      11,
      "ZAG",
      24,
      "Uruguai"
    ],
    [
      "Logan Francisco Ponce Barboza",
      13,
      "LD",
      24,
      "Uruguai"
    ],
    [
      "Luciano Fernández",
      17,
      "LE",
      24,
      "Uruguai"
    ],
    [
      "Julian Pou",
      15,
      "ZAG",
      23,
      "Uruguai"
    ],
    [
      "Marcos Montiel",
      4,
      "VOL",
      31,
      "Uruguai"
    ],
    [
      "Franco Martín Muñoz Rodríguez",
      7,
      "MC",
      24,
      "Uruguai"
    ],
    [
      "Guill Gandolfo",
      24,
      "MEI",
      24,
      "Uruguai"
    ],
    [
      "Isaac Méndez Bidegaray",
      16,
      "MC",
      24,
      "Uruguai"
    ],
    [
      "Lucas Pino",
      8,
      "VOL",
      21,
      "Uruguai"
    ],
    [
      "Fernando Camarda",
      9,
      "ATA",
      23,
      "Uruguai"
    ],
    [
      "Raúl Andrés Tarragona Lemos",
      10,
      "PE",
      24,
      "Uruguai"
    ],
    [
      "Ignacio Gonella",
      23,
      "PD",
      22,
      "Uruguai"
    ],
    [
      "Jonathan Dellarossa",
      20,
      "ATA",
      26,
      "Argentina"
    ],
    [
      "Santiago Sequeira Leguina",
      19,
      "PD",
      24,
      "Uruguai"
    ],
    [
      "Facundo Yocco Dilazaro",
      18,
      "PE",
      24,
      "Uruguai"
    ],
    [
      "Andrés Madruga",
      25,
      "ZAG",
      22,
      "Uruguai"
    ],
    [
      "Ernesto Aramburu Molina",
      22,
      "ZAG",
      24,
      "Uruguai"
    ]
  ],
  "albion": [
    [
      "Sebastián Jaume Méndez",
      1,
      "GOL",
      24,
      "Uruguai"
    ],
    [
      "Pedro Jorge Ramallo Melo",
      12,
      "GOL",
      24,
      "Uruguai"
    ],
    [
      "Santiago Silva",
      31,
      "GOL",
      27,
      "Uruguai"
    ],
    [
      "Francisco Couture",
      2,
      "ZAG",
      23,
      "Uruguai"
    ],
    [
      "Andrés Romero",
      25,
      "ZAG",
      28,
      "Uruguai"
    ],
    [
      "Matías De los Santos",
      24,
      "LE",
      34,
      "Uruguai"
    ],
    [
      "Pablo Martín Lacoste Icardi",
      13,
      "LD",
      24,
      "Uruguai"
    ],
    [
      "Bautista Pérez Del Castillo Morales",
      23,
      "ZAG",
      24,
      "Uruguai"
    ],
    [
      "Mauro Marichal González",
      17,
      "LD",
      24,
      "Uruguai"
    ],
    [
      "Federico Puente",
      29,
      "LE",
      31,
      "Uruguai"
    ],
    [
      "Agustín Pereira",
      34,
      "ZAG",
      25,
      "Uruguai"
    ],
    [
      "Ignacio Neira",
      8,
      "VOL",
      28,
      "Uruguai"
    ],
    [
      "Hernán Toledo",
      11,
      "MC",
      30,
      "Argentina"
    ],
    [
      "Francisco Ginella",
      5,
      "MEI",
      27,
      "Uruguai"
    ],
    [
      "Carlos Airala",
      10,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Tomás Moschión",
      6,
      "VOL",
      26,
      "Argentina"
    ],
    [
      "José Álvarez",
      16,
      "MEI",
      32,
      "Uruguai"
    ],
    [
      "Briam Acosta",
      18,
      "MC",
      29,
      "Uruguai"
    ],
    [
      "Iker Zufiaurre",
      7,
      "ATA",
      21,
      "Argentina"
    ],
    [
      "Tobías Figueroa",
      32,
      "PE",
      34,
      "Argentina"
    ],
    [
      "Franco Abreu Firenze",
      33,
      "PD",
      24,
      "Uruguai"
    ],
    [
      "Joaquín Iurko Varela Pettorossi",
      3,
      "ATA",
      24,
      "Uruguai"
    ],
    [
      "Pablo Alcoba",
      15,
      "VOL",
      18,
      "Uruguai"
    ],
    [
      "Mateo Alcoba Daguirre",
      14,
      "VOL",
      24,
      "Uruguai"
    ]
  ],
  "juventud_uruguay": [
    [
      "Fabrizio Correa",
      12,
      "GOL",
      25,
      "Uruguai"
    ],
    [
      "Sebastián Sosa",
      1,
      "GOL",
      40,
      "Uruguai"
    ],
    [
      "Nicolás Ruotola",
      33,
      "GOL",
      22,
      "Uruguai"
    ],
    [
      "Kevin Rolon",
      8,
      "ZAG",
      25,
      "Uruguai"
    ],
    [
      "Angel Morosini",
      5,
      "ZAG",
      22,
      "Uruguai"
    ],
    [
      "Lucas Agustín Pérez Álvarez",
      6,
      "LE",
      24,
      "Uruguai"
    ],
    [
      "Renzo Rabino",
      16,
      "LD",
      29,
      "Uruguai"
    ],
    [
      "Ignacio Mujica",
      25,
      "ZAG",
      20,
      "Uruguai"
    ],
    [
      "Mauricio Rodríguez Luján",
      18,
      "LD",
      24,
      "Uruguai"
    ],
    [
      "Emmanuel Más",
      23,
      "LE",
      37,
      "Argentina"
    ],
    [
      "Franco Risso",
      28,
      "ZAG",
      23,
      "Uruguai"
    ],
    [
      "Pablo Lago",
      11,
      "VOL",
      20,
      "Uruguai"
    ],
    [
      "Emanuel Cecchini",
      19,
      "MC",
      30,
      "Argentina"
    ],
    [
      "Rodrigo Chagas",
      22,
      "MEI",
      23,
      "Uruguai"
    ],
    [
      "Gastón Pereiro",
      26,
      "MC",
      31,
      "Uruguai"
    ],
    [
      "Mirko Díaz",
      31,
      "VOL",
      20,
      "Argentina"
    ],
    [
      "Gonzalo Gómez",
      30,
      "MEI",
      22,
      "Uruguai"
    ],
    [
      "Ramiro Peralta",
      37,
      "MC",
      23,
      "Argentina"
    ],
    [
      "Agustín Rodríguez",
      9,
      "ATA",
      28,
      "Uruguai"
    ],
    [
      "Agustín Alaniz",
      7,
      "PE",
      24,
      "Uruguai"
    ],
    [
      "Bruno Larregui",
      10,
      "PD",
      25,
      "Uruguai"
    ],
    [
      "Alejo Cruz Techera",
      15,
      "ATA",
      26,
      "Uruguai"
    ],
    [
      "Bruno Arady",
      20,
      "PD",
      19,
      "Uruguai"
    ],
    [
      "Fernando Mimbacas",
      80,
      "PE",
      24,
      "Uruguai"
    ]
  ],
  "danubio": [
    [
      "Mauro Goicoechea",
      1,
      "GOL",
      38,
      "Uruguai"
    ],
    [
      "Kevin Martínez",
      32,
      "GOL",
      21,
      "Uruguai"
    ],
    [
      "Emiliano Velázquez",
      2,
      "ZAG",
      32,
      "Uruguai"
    ],
    [
      "Gonzalo Rodríguez",
      3,
      "ZAG",
      21,
      "Uruguai"
    ],
    [
      "Mateo Rinaldi",
      4,
      "LE",
      26,
      "Argentina"
    ],
    [
      "Mauro Brasil",
      19,
      "LD",
      27,
      "Uruguai"
    ],
    [
      "Facundo Balatti",
      18,
      "ZAG",
      18,
      "Uruguai"
    ],
    [
      "Felipe Biagio Cabrera Novelli",
      25,
      "LD",
      24,
      "Uruguai"
    ],
    [
      "Leandro Sosa",
      6,
      "VOL",
      32,
      "Uruguai"
    ],
    [
      "Sebastian Rodriguez",
      8,
      "MC",
      34,
      "Uruguai"
    ],
    [
      "Juan Millán",
      5,
      "MEI",
      21,
      "Argentina"
    ],
    [
      "Iván Rossi",
      16,
      "MC",
      33,
      "Argentina"
    ],
    [
      "Axel Montaña",
      22,
      "VOL",
      20,
      "Uruguai"
    ],
    [
      "Alexander Velázquez",
      17,
      "MEI",
      19,
      "Uruguai"
    ],
    [
      "Mateo Peralta",
      10,
      "ATA",
      19,
      "Argentina"
    ],
    [
      "Hugo Silveira",
      9,
      "PE",
      33,
      "Uruguai"
    ],
    [
      "John",
      11,
      "PD",
      26,
      "Brasil"
    ],
    [
      "Enzo Cabrera Mauri",
      7,
      "ATA",
      24,
      "Uruguai"
    ],
    [
      "Bautista Pereira",
      14,
      "PD",
      20,
      "Uruguai"
    ]
  ],
  "progreso_uruguay": [
    [
      "Renzo Bacchia",
      1,
      "GOL",
      27,
      "Uruguai"
    ],
    [
      "Lautaro Nahuel Fernández Cedrés",
      12,
      "GOL",
      24,
      "Uruguai"
    ],
    [
      "Federico Andueza",
      6,
      "ZAG",
      29,
      "Uruguai"
    ],
    [
      "Sebastián Cardozo",
      2,
      "ZAG",
      31,
      "Uruguai"
    ],
    [
      "Marco Saravia",
      3,
      "LE",
      27,
      "Peru"
    ],
    [
      "Federico García Martínez",
      4,
      "LD",
      24,
      "Uruguai"
    ],
    [
      "Emiliano Álvarez",
      24,
      "ZAG",
      25,
      "Uruguai"
    ],
    [
      "Gianfranco Trasante Medina",
      16,
      "LD",
      24,
      "Uruguai"
    ],
    [
      "Lorenzo Couture",
      5,
      "VOL",
      21,
      "Uruguai"
    ],
    [
      "Agustín Pinheiro Goggia",
      7,
      "MC",
      24,
      "Uruguai"
    ],
    [
      "Gonzalo Silva",
      18,
      "MEI",
      27,
      "Argentina"
    ],
    [
      "Facundo De León",
      17,
      "MC",
      22,
      "Uruguai"
    ],
    [
      "Santino Bruschi",
      21,
      "VOL",
      20,
      "Uruguai"
    ],
    [
      "Agustín Daniel Codagnone Puga",
      30,
      "MEI",
      24,
      "Uruguai"
    ],
    [
      "Jonathan Dos Santos",
      9,
      "ATA",
      34,
      "Uruguai"
    ],
    [
      "Nahuel López",
      10,
      "PE",
      19,
      "Uruguai"
    ],
    [
      "Maximiliano Juambeltz",
      8,
      "PD",
      24,
      "Uruguai"
    ],
    [
      "Agustin Paz",
      22,
      "ATA",
      23,
      "Argentina"
    ],
    [
      "Matteo Copelotti",
      23,
      "PD",
      22,
      "Uruguai"
    ]
  ],
  "cerro_largo": [
    [
      "Pedro González",
      12,
      "GOL",
      27,
      "Paraguai"
    ],
    [
      "Lukas Maximiliano González Jackson",
      24,
      "GOL",
      24,
      "Uruguai"
    ],
    [
      "Robert Ergas",
      6,
      "ZAG",
      28,
      "Uruguai"
    ],
    [
      "Jhonatan Alexis Piegas Núñez",
      3,
      "ZAG",
      24,
      "Uruguai"
    ],
    [
      "Lucas Correa",
      14,
      "LE",
      30,
      "Uruguai"
    ],
    [
      "Santiago Franca",
      20,
      "LD",
      24,
      "Uruguai"
    ],
    [
      "Axel Prado",
      19,
      "ZAG",
      24,
      "Uruguai"
    ],
    [
      "Facundo Acosta Moreno",
      16,
      "LD",
      24,
      "Uruguai"
    ],
    [
      "Santiago Marcel",
      5,
      "VOL",
      24,
      "Uruguai"
    ],
    [
      "Alfonso De Luca",
      11,
      "MC",
      21,
      "Uruguai"
    ],
    [
      "Axel Michele Pandiani Quaglia",
      10,
      "MEI",
      24,
      "Uruguai"
    ],
    [
      "Gustavo Viera",
      7,
      "MC",
      31,
      "Paraguai"
    ],
    [
      "Alexander Hernández",
      17,
      "VOL",
      22,
      "Uruguai"
    ],
    [
      "Sebastián Assis",
      15,
      "MEI",
      33,
      "Uruguai"
    ],
    [
      "Lucas Emiliano Píriz Rodríguez",
      9,
      "ATA",
      24,
      "Uruguai"
    ],
    [
      "Borys Barone",
      13,
      "PE",
      32,
      "Uruguai"
    ],
    [
      "Andrés Córdoba",
      23,
      "PD",
      29,
      "Colômbia"
    ],
    [
      "Diego Daguerre Irazabal",
      18,
      "ATA",
      24,
      "Uruguai"
    ],
    [
      "Brian Lozano",
      29,
      "PD",
      32,
      "Uruguai"
    ]
  ],
  "caracas_fc": [
    [
      "Frankarlos Benítez",
      1,
      "GOL",
      22,
      "Venezuela"
    ],
    [
      "Juan Vegas",
      12,
      "GOL",
      21,
      "Venezuela"
    ],
    [
      "Erickson Lira",
      23,
      "GOL",
      19,
      "Venezuela"
    ],
    [
      "Jesus Quintero",
      4,
      "ZAG",
      25,
      "Venezuela"
    ],
    [
      "Eduardo Fereira",
      2,
      "ZAG",
      26,
      "Venezuela"
    ],
    [
      "Nicolás Vaquer",
      6,
      "LE",
      23,
      "Argentina"
    ],
    [
      "Luigi Pagano",
      3,
      "LD",
      18,
      "Venezuela"
    ],
    [
      "Francisco La Mantía",
      14,
      "ZAG",
      30,
      "Venezuela"
    ],
    [
      "Jesús Yendis",
      13,
      "LD",
      28,
      "Venezuela"
    ],
    [
      "Aytor Herrera",
      30,
      "LE",
      19,
      "Venezuela"
    ],
    [
      "Eider Barrios",
      38,
      "ZAG",
      18,
      "Venezuela"
    ],
    [
      "Michael Covea",
      10,
      "VOL",
      33,
      "Venezuela"
    ],
    [
      "Irving Gudiño",
      8,
      "MC",
      26,
      "Panamá"
    ],
    [
      "Miguel Vegas",
      5,
      "MEI",
      20,
      "Venezuela"
    ],
    [
      "Christian Larotonda",
      15,
      "MC",
      27,
      "Venezuela"
    ],
    [
      "Luis Maestre",
      20,
      "VOL",
      21,
      "Venezuela"
    ],
    [
      "Ángel Figueroa",
      22,
      "MEI",
      21,
      "Venezuela"
    ],
    [
      "Wilfred Correa",
      33,
      "MC",
      21,
      "Venezuela"
    ],
    [
      "Robert Hernández",
      7,
      "ATA",
      33,
      "Venezuela"
    ],
    [
      "Jeriel De Santis",
      9,
      "PE",
      24,
      "Venezuela"
    ],
    [
      "Mauricio Márquez",
      11,
      "PD",
      25,
      "Venezuela"
    ],
    [
      "Lucciano Reinoso",
      17,
      "ATA",
      20,
      "Venezuela"
    ],
    [
      "Chris Martinez",
      34,
      "PD",
      19,
      "Venezuela"
    ],
    [
      "Juan Uribe",
      32,
      "PE",
      18,
      "Venezuela"
    ]
  ],
  "deportivo_tachira": [
    [
      "Alejandro Araque",
      1,
      "GOL",
      31,
      "Venezuela"
    ],
    [
      "Edwin Vargas",
      30,
      "GOL",
      21,
      "Venezuela"
    ],
    [
      "Luis Morales",
      40,
      "GOL",
      20,
      "Venezuela"
    ],
    [
      "Guillermo Fratta",
      4,
      "ZAG",
      31,
      "Uruguai"
    ],
    [
      "Lautaro Lusnig",
      3,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Juan Sánchez",
      2,
      "LE",
      21,
      "Venezuela"
    ],
    [
      "Adrían Montañez",
      6,
      "LD",
      26,
      "Venezuela"
    ],
    [
      "Óscar Hernández",
      23,
      "ZAG",
      33,
      "Venezuela"
    ],
    [
      "Emmanuel Chacón",
      18,
      "LD",
      19,
      "Venezuela"
    ],
    [
      "Pablo Camacho",
      13,
      "LE",
      36,
      "Venezuela"
    ],
    [
      "Alexander Boscan",
      26,
      "ZAG",
      20,
      "Venezuela"
    ],
    [
      "Carlos Sosa",
      10,
      "VOL",
      31,
      "Venezuela"
    ],
    [
      "Brayan Palmezano",
      14,
      "MC",
      26,
      "Venezuela"
    ],
    [
      "Carlos Calzadilla",
      20,
      "MEI",
      25,
      "Venezuela"
    ],
    [
      "José Agustin Peréz",
      25,
      "MC",
      26,
      "Uruguai"
    ],
    [
      "Jeferson Caraballo",
      24,
      "VOL",
      24,
      "Venezuela"
    ],
    [
      "Carlos Méndez",
      31,
      "MEI",
      22,
      "Venezuela"
    ],
    [
      "Luis Zúñiga",
      27,
      "MC",
      23,
      "Venezuela"
    ],
    [
      "Adalberto Peñaranda",
      7,
      "ATA",
      29,
      "Venezuela"
    ],
    [
      "Rodrígo Pollero",
      9,
      "PE",
      30,
      "Uruguai"
    ],
    [
      "Alex Woiski",
      11,
      "PD",
      20,
      "Argentina"
    ],
    [
      "José Balza",
      17,
      "ATA",
      29,
      "Venezuela"
    ],
    [
      "Valentin Adamo",
      21,
      "PD",
      24,
      "Uruguai"
    ],
    [
      "Alexander Rondón",
      19,
      "PE",
      27,
      "Venezuela"
    ]
  ],
  "ucv_fc": [
    [
      "Giancarlo Schiavone",
      1,
      "GOL",
      33,
      "Venezuela"
    ],
    [
      "Diego Ochoa",
      22,
      "GOL",
      19,
      "Venezuela"
    ],
    [
      "Carlos González",
      12,
      "GOL",
      27,
      "Venezuela"
    ],
    [
      "Williams Velásquez",
      4,
      "ZAG",
      29,
      "Venezuela"
    ],
    [
      "Kendrys Silva",
      2,
      "ZAG",
      33,
      "Venezuela"
    ],
    [
      "Gonzalo Mottes",
      5,
      "LE",
      28,
      "Argentina"
    ],
    [
      "Steven Pabon",
      3,
      "LD",
      25,
      "Venezuela"
    ],
    [
      "Edwin Peraza",
      13,
      "ZAG",
      33,
      "Venezuela"
    ],
    [
      "Yohan Cumana",
      24,
      "LD",
      30,
      "Venezuela"
    ],
    [
      "Daniel Carrillo",
      27,
      "LE",
      31,
      "Venezuela"
    ],
    [
      "Maicol Ruiz",
      28,
      "ZAG",
      23,
      "Venezuela"
    ],
    [
      "Francisco Solé",
      6,
      "VOL",
      29,
      "Argentina"
    ],
    [
      "Williams Lugo",
      11,
      "MC",
      30,
      "Venezuela"
    ],
    [
      "Vicente Rodríguez",
      21,
      "MEI",
      32,
      "Venezuela"
    ],
    [
      "Aiderson Salazar",
      15,
      "MC",
      24,
      "Venezuela"
    ],
    [
      "Alexsamir Gabriel Hernández Álvarez",
      17,
      "VOL",
      24,
      "Venezuela"
    ],
    [
      "Alexander González",
      30,
      "MEI",
      32,
      "Panamá"
    ],
    [
      "Diego Pena",
      35,
      "MC",
      17,
      "Venezuela"
    ],
    [
      "Juan Alegría",
      9,
      "ATA",
      24,
      "Colômbia"
    ],
    [
      "Juan Zapata",
      8,
      "PE",
      32,
      "Colômbia"
    ],
    [
      "Samuel Sosa",
      10,
      "PD",
      27,
      "Venezuela"
    ],
    [
      "Edwin Mosquera",
      7,
      "ATA",
      25,
      "Colômbia"
    ],
    [
      "Yeiber Murillo",
      14,
      "PD",
      28,
      "Venezuela"
    ],
    [
      "Daniel De Sousa",
      16,
      "PE",
      22,
      "Venezuela"
    ]
  ],
  "monagas_sc": [
    [
      "Thomas Rivero",
      1,
      "GOL",
      25,
      "Venezuela"
    ],
    [
      "Eduardo Lima",
      33,
      "GOL",
      34,
      "Venezuela"
    ],
    [
      "Daniel José Bermúdez Astudillo",
      2,
      "GOL",
      24,
      "Venezuela"
    ],
    [
      "Facundo Queiroz",
      3,
      "ZAG",
      28,
      "Uruguai"
    ],
    [
      "Marcos Maitán",
      4,
      "ZAG",
      18,
      "Venezuela"
    ],
    [
      "Ricardo Rincones",
      5,
      "LE",
      18,
      "Venezuela"
    ],
    [
      "Andrés Romero",
      6,
      "LD",
      28,
      "Uruguai"
    ],
    [
      "Cristian Ramírez",
      8,
      "ZAG",
      32,
      "Equador"
    ],
    [
      "Jesús Vásquez",
      17,
      "LD",
      25,
      "Venezuela"
    ],
    [
      "Alexis Rodas",
      21,
      "LE",
      29,
      "Paraguai"
    ],
    [
      "Elvis Perlaza",
      13,
      "ZAG",
      37,
      "Colômbia"
    ],
    [
      "Bryan Urueña",
      11,
      "VOL",
      34,
      "Colômbia"
    ],
    [
      "Jean Colorado",
      7,
      "MC",
      26,
      "Colômbia"
    ],
    [
      "Luis Camara",
      15,
      "MEI",
      20,
      "Venezuela"
    ],
    [
      "Felipe Jaramillo",
      14,
      "MC",
      30,
      "Colômbia"
    ],
    [
      "Edgar Carrión",
      16,
      "VOL",
      25,
      "Venezuela"
    ],
    [
      "Henrry Diaz",
      20,
      "MEI",
      18,
      "Venezuela"
    ],
    [
      "Saul Herrera",
      24,
      "MC",
      18,
      "Venezuela"
    ],
    [
      "Fernando Basante",
      9,
      "ATA",
      23,
      "Venezuela"
    ],
    [
      "Antonio Romero",
      19,
      "PE",
      29,
      "Venezuela"
    ],
    [
      "Jean Carlos Peraza",
      23,
      "PD",
      24,
      "Venezuela"
    ],
    [
      "Edder Farías",
      27,
      "ATA",
      38,
      "Venezuela"
    ],
    [
      "Rafael Arace",
      70,
      "PD",
      31,
      "Venezuela"
    ],
    [
      "Leandro Rodríguez",
      77,
      "PE",
      21,
      "Venezuela"
    ]
  ],
  "metropolitanos_fc": [
    [
      "Yhonatann Yustiz",
      1,
      "GOL",
      34,
      "Venezuela"
    ],
    [
      "Diego Aranda",
      12,
      "GOL",
      17,
      "Venezuela"
    ],
    [
      "Alan Vazquez",
      25,
      "GOL",
      18,
      "Venezuela"
    ],
    [
      "Daniel Rivillo",
      3,
      "ZAG",
      30,
      "Venezuela"
    ],
    [
      "Francisco Manenti",
      2,
      "ZAG",
      30,
      "Argentina"
    ],
    [
      "Andres Ferro",
      4,
      "LE",
      25,
      "Venezuela"
    ],
    [
      "Yolfran Caricote",
      6,
      "LD",
      27,
      "Venezuela"
    ],
    [
      "Leonardo Pérez",
      14,
      "ZAG",
      23,
      "Venezuela"
    ],
    [
      "Isaac Ramírez",
      19,
      "LD",
      25,
      "Venezuela"
    ],
    [
      "Angel Jaimes",
      24,
      "LE",
      21,
      "Venezuela"
    ],
    [
      "Adrián Andre Viera De Sousa",
      5,
      "ZAG",
      24,
      "Venezuela"
    ],
    [
      "Rafael Sangiovani",
      7,
      "VOL",
      28,
      "Argentina"
    ],
    [
      "George Ayine",
      8,
      "MC",
      28,
      "Gana"
    ],
    [
      "Jesús Lara",
      22,
      "MEI",
      21,
      "México"
    ],
    [
      "David Zalzman",
      15,
      "MC",
      30,
      "Venezuela"
    ],
    [
      "Robert Garcés",
      21,
      "VOL",
      33,
      "Venezuela"
    ],
    [
      "Jesús Vargas",
      18,
      "MEI",
      27,
      "Venezuela"
    ],
    [
      "Ely Valderrey",
      17,
      "MC",
      40,
      "Venezuela"
    ],
    [
      "Jeizon Ramírez",
      10,
      "ATA",
      25,
      "Venezuela"
    ],
    [
      "Kavier Ortiz",
      9,
      "PE",
      24,
      "Equador"
    ],
    [
      "Saimon Ramírez",
      11,
      "PD",
      24,
      "Venezuela"
    ],
    [
      "Javier Gimenez",
      13,
      "ATA",
      21,
      "Venezuela"
    ],
    [
      "José Riasco",
      16,
      "PD",
      22,
      "Venezuela"
    ],
    [
      "Marlon Diaz",
      23,
      "PE",
      22,
      "Venezuela"
    ]
  ],
  "carabobo_fc": [
    [
      "Miguel Silva",
      1,
      "GOL",
      26,
      "Venezuela"
    ],
    [
      "Diego Gil",
      22,
      "GOL",
      25,
      "Venezuela"
    ],
    [
      "Keiber Roa",
      12,
      "GOL",
      23,
      "Venezuela"
    ],
    [
      "Jean Franco Fuentes",
      3,
      "ZAG",
      29,
      "Venezuela"
    ],
    [
      "Marcel Guaramato",
      2,
      "ZAG",
      33,
      "Venezuela"
    ],
    [
      "Leonardo Aponte",
      4,
      "LE",
      32,
      "Venezuela"
    ],
    [
      "José Durán",
      13,
      "LD",
      22,
      "Venezuela"
    ],
    [
      "Alexander González",
      21,
      "ZAG",
      34,
      "Venezuela"
    ],
    [
      "Franyer Oliveros",
      17,
      "LD",
      22,
      "Venezuela"
    ],
    [
      "Jonathan Bilbao",
      28,
      "LE",
      27,
      "Peru"
    ],
    [
      "Ezequiel Neira",
      32,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Yohandry Orozco",
      10,
      "VOL",
      35,
      "Venezuela"
    ],
    [
      "Edson Castillo",
      5,
      "MC",
      32,
      "Venezuela"
    ],
    [
      "Juan Pérez",
      8,
      "MEI",
      28,
      "Venezuela"
    ],
    [
      "Abraham Bahachille",
      6,
      "MC",
      25,
      "Venezuela"
    ],
    [
      "Ángelo Lucena",
      11,
      "VOL",
      23,
      "Venezuela"
    ],
    [
      "Maurice Cova",
      15,
      "MEI",
      34,
      "Venezuela"
    ],
    [
      "Dimas Meza",
      23,
      "MC",
      32,
      "Venezuela"
    ],
    [
      "Darwin Machis",
      7,
      "ATA",
      33,
      "Venezuela"
    ],
    [
      "Bryan Castillo",
      9,
      "PE",
      25,
      "Venezuela"
    ],
    [
      "Eric Ramírez",
      24,
      "PD",
      28,
      "Venezuela"
    ],
    [
      "Exon Arzú",
      20,
      "ATA",
      22,
      "Honduras"
    ],
    [
      "Loureins Martínez",
      19,
      "PD",
      21,
      "Venezuela"
    ],
    [
      "Joshuan Berríos",
      14,
      "PE",
      29,
      "Colômbia"
    ]
  ],
  "deportivo_la_guaira": [
    [
      "Christopher Varela",
      1,
      "GOL",
      27,
      "Venezuela"
    ],
    [
      "Jorge Sánchez",
      12,
      "GOL",
      20,
      "Venezuela"
    ],
    [
      "Abraham Pacheco",
      40,
      "GOL",
      18,
      "Venezuela"
    ],
    [
      "Carlos Rivero",
      4,
      "ZAG",
      34,
      "Venezuela"
    ],
    [
      "Carlos Rojas",
      2,
      "ZAG",
      22,
      "Venezuela"
    ],
    [
      "Guillermo Ortiz",
      24,
      "LE",
      34,
      "Argentina"
    ],
    [
      "Luis Peña",
      16,
      "LD",
      24,
      "Venezuela"
    ],
    [
      "Genderson Ascanio",
      19,
      "ZAG",
      23,
      "Venezuela"
    ],
    [
      "Nelson Hernández",
      33,
      "LD",
      34,
      "Venezuela"
    ],
    [
      "Maike Villero",
      28,
      "LE",
      25,
      "Venezuela"
    ],
    [
      "Matías Orihuela",
      39,
      "ZAG",
      34,
      "Argentina"
    ],
    [
      "Juan Carlos Castellanos",
      10,
      "VOL",
      31,
      "Venezuela"
    ],
    [
      "Juan Perdomo",
      8,
      "MC",
      25,
      "Venezuela"
    ],
    [
      "Rommell Ibarra",
      13,
      "MEI",
      26,
      "Venezuela"
    ],
    [
      "Carlos Faya",
      23,
      "MC",
      24,
      "Venezuela"
    ],
    [
      "César Da Silva",
      14,
      "VOL",
      22,
      "Venezuela"
    ],
    [
      "Miguel González",
      15,
      "MEI",
      22,
      "Venezuela"
    ],
    [
      "José Correa",
      27,
      "MC",
      20,
      "Venezuela"
    ],
    [
      "José Alí Meza",
      7,
      "ATA",
      35,
      "Venezuela"
    ],
    [
      "Manuel Sulbarán",
      22,
      "PE",
      24,
      "Venezuela"
    ],
    [
      "Anthony Uribe",
      9,
      "PD",
      36,
      "Venezuela"
    ],
    [
      "Flabian Londoño",
      36,
      "ATA",
      26,
      "Colômbia"
    ],
    [
      "Mayken González",
      3,
      "PD",
      20,
      "Venezuela"
    ],
    [
      "Jesús Miguel González Montoya",
      5,
      "PE",
      24,
      "Venezuela"
    ]
  ],
  "academia_puerto_cabello": [
    [
      "Joel Graterol",
      1,
      "GOL",
      29,
      "Venezuela"
    ],
    [
      "Eduardo Herrera",
      22,
      "GOL",
      33,
      "Venezuela"
    ],
    [
      "Ángel Pérez",
      25,
      "GOL",
      18,
      "Venezuela"
    ],
    [
      "Fabricio Baptista",
      4,
      "ZAG",
      24,
      "Venezuela"
    ],
    [
      "Keynerth Jesús Díaz Moronta",
      2,
      "ZAG",
      24,
      "Venezuela"
    ],
    [
      "Gerónimo Bortagaray",
      14,
      "LE",
      26,
      "Uruguai"
    ],
    [
      "Luis Eduardo Karbowski Valera",
      23,
      "LD",
      24,
      "Venezuela"
    ],
    [
      "Sema Velázquez",
      3,
      "ZAG",
      36,
      "Venezuela"
    ],
    [
      "Roberto Rosales",
      16,
      "LD",
      38,
      "Venezuela"
    ],
    [
      "Luis Cassiani",
      30,
      "LE",
      25,
      "Venezuela"
    ],
    [
      "Jefre Vargas",
      29,
      "ZAG",
      31,
      "Venezuela"
    ],
    [
      "Gustavo González",
      5,
      "VOL",
      30,
      "Venezuela"
    ],
    [
      "Diogo Leonardo Morales Torrens",
      7,
      "MC",
      24,
      "Venezuela"
    ],
    [
      "Daniel Saggiomo",
      15,
      "MEI",
      28,
      "Venezuela"
    ],
    [
      "Jhon Marchán",
      20,
      "MC",
      28,
      "Venezuela"
    ],
    [
      "Gerardo Padrón",
      21,
      "VOL",
      24,
      "Venezuela"
    ],
    [
      "Jayson Martínez",
      17,
      "MEI",
      25,
      "Venezuela"
    ],
    [
      "Juan David Arenas Suárez",
      6,
      "MC",
      24,
      "Venezuela"
    ],
    [
      "Andrés Ponce",
      9,
      "ATA",
      30,
      "Venezuela"
    ],
    [
      "Edwin Pernía",
      11,
      "PE",
      31,
      "Venezuela"
    ],
    [
      "Jean Castillo",
      19,
      "PD",
      24,
      "Venezuela"
    ],
    [
      "José Hernández",
      31,
      "ATA",
      30,
      "Venezuela"
    ],
    [
      "Rafael Antonio Marín Cabrera",
      34,
      "PD",
      24,
      "Venezuela"
    ],
    [
      "Robinson Flores",
      70,
      "PE",
      28,
      "Venezuela"
    ]
  ],
  "trujillanos_fc": [
    [
      "Víctor Alfonzo López Rincones",
      1,
      "GOL",
      24,
      "Venezuela"
    ],
    [
      "Osnel Nabih García Bayeh",
      12,
      "GOL",
      24,
      "Venezuela"
    ],
    [
      "Germán Bracho",
      45,
      "GOL",
      24,
      "Venezuela"
    ],
    [
      "Jhonny González",
      6,
      "ZAG",
      31,
      "Venezuela"
    ],
    [
      "Ezequiel Martín Gnemmi",
      4,
      "ZAG",
      24,
      "Venezuela"
    ],
    [
      "Abrahan Cañizalez",
      3,
      "LE",
      24,
      "Venezuela"
    ],
    [
      "Luis Dario Cañizalez Avallone",
      2,
      "LD",
      24,
      "Venezuela"
    ],
    [
      "Julio Da Silva",
      21,
      "ZAG",
      25,
      "Venezuela"
    ],
    [
      "Mayker González",
      33,
      "LD",
      38,
      "Venezuela"
    ],
    [
      "José Luis Granados",
      30,
      "LE",
      40,
      "Venezuela"
    ],
    [
      "Manuel Granados",
      5,
      "ZAG",
      37,
      "Venezuela"
    ],
    [
      "Enderson Abreu",
      10,
      "VOL",
      26,
      "Venezuela"
    ],
    [
      "Axel Abet",
      7,
      "MC",
      28,
      "Argentina"
    ],
    [
      "Darvis Rodríguez",
      15,
      "MEI",
      32,
      "Venezuela"
    ],
    [
      "Kevin González",
      22,
      "MC",
      31,
      "Argentina"
    ],
    [
      "Carlos Eduardo Gil Hernández",
      24,
      "VOL",
      24,
      "Venezuela"
    ],
    [
      "Jair Enmanuel Andara García",
      25,
      "MEI",
      24,
      "Venezuela"
    ],
    [
      "Beckham Stohycovic Ortega Carreño",
      8,
      "MC",
      24,
      "Venezuela"
    ],
    [
      "Franklin González",
      9,
      "ATA",
      28,
      "Venezuela"
    ],
    [
      "Júnior Paredes",
      23,
      "PE",
      25,
      "Venezuela"
    ],
    [
      "David Alejandro Linárez Parra",
      90,
      "PD",
      24,
      "Venezuela"
    ],
    [
      "Giordani Javier Parra Carmona",
      77,
      "ATA",
      24,
      "Venezuela"
    ],
    [
      "Christian Santos",
      11,
      "PD",
      38,
      "Venezuela"
    ],
    [
      "Joantony Carmona",
      36,
      "VOL",
      25,
      "Venezuela"
    ]
  ],
  "zamora_fc": [
    [
      "Italo Sulbarán",
      1,
      "GOL",
      21,
      "Venezuela"
    ],
    [
      "Kevin Armesto",
      2,
      "GOL",
      29,
      "Colômbia"
    ],
    [
      "Eduard Paredes",
      3,
      "GOL",
      24,
      "Venezuela"
    ],
    [
      "Jhoander José Guevara Azuaje",
      5,
      "ZAG",
      24,
      "Venezuela"
    ],
    [
      "Anthony Matos",
      13,
      "ZAG",
      31,
      "Venezuela"
    ],
    [
      "Yanniel Hernandez",
      23,
      "LE",
      29,
      "Venezuela"
    ],
    [
      "Armando Rivas",
      18,
      "LD",
      23,
      "Venezuela"
    ],
    [
      "Juan Augusto Mosquera Ortíz",
      25,
      "ZAG",
      24,
      "Venezuela"
    ],
    [
      "Elmer Sebastian Guerrero Quintero",
      22,
      "LD",
      24,
      "Venezuela"
    ],
    [
      "Jean Marcos Exime Villegas",
      28,
      "LE",
      24,
      "Venezuela"
    ],
    [
      "Isaí David Valladares Viera",
      40,
      "ZAG",
      24,
      "Venezuela"
    ],
    [
      "Brayan Rodriguez",
      4,
      "VOL",
      21,
      "Bolívia"
    ],
    [
      "Arles Flores",
      8,
      "MC",
      35,
      "Venezuela"
    ],
    [
      "Cristian Mateo Díaz Moreno",
      6,
      "MEI",
      24,
      "Venezuela"
    ],
    [
      "Ángel Daniel León Paredes",
      7,
      "MC",
      24,
      "Venezuela"
    ],
    [
      "Sergio Sulbarán",
      20,
      "VOL",
      28,
      "Venezuela"
    ],
    [
      "Kevin Alexander Palacios Hernández",
      14,
      "MEI",
      24,
      "Venezuela"
    ],
    [
      "Maikel Leonel Ramírez Guevara",
      17,
      "MC",
      24,
      "Venezuela"
    ],
    [
      "Santiago Gómez",
      9,
      "ATA",
      30,
      "Argentina"
    ],
    [
      "Richard Celis",
      10,
      "PE",
      30,
      "Venezuela"
    ],
    [
      "Erickson Gallardo",
      11,
      "PD",
      30,
      "Venezuela"
    ],
    [
      "Héctor Manrique",
      12,
      "ATA",
      20,
      "Venezuela"
    ],
    [
      "Marco Bustillo",
      15,
      "PD",
      30,
      "Venezuela"
    ],
    [
      "Jean Paul Madera",
      16,
      "PE",
      27,
      "Venezuela"
    ]
  ],
  "rayo_zuliano": [
    [
      "José Camacaro",
      1,
      "GOL",
      24,
      "Venezuela"
    ],
    [
      "Rafael Ramírez",
      12,
      "GOL",
      23,
      "Venezuela"
    ],
    [
      "Joel Enrique Torres Monsalve",
      30,
      "GOL",
      24,
      "Venezuela"
    ],
    [
      "Javier Márquez",
      3,
      "ZAG",
      22,
      "Venezuela"
    ],
    [
      "Andrés Kinsler",
      6,
      "ZAG",
      21,
      "Venezuela"
    ],
    [
      "Frank Chávez",
      2,
      "LE",
      21,
      "Venezuela"
    ],
    [
      "Oscar García",
      4,
      "LD",
      20,
      "Venezuela"
    ],
    [
      "Diego Valencia",
      15,
      "ZAG",
      21,
      "Venezuela"
    ],
    [
      "Edilmer Chacón",
      20,
      "LD",
      29,
      "Venezuela"
    ],
    [
      "Oscar Conde",
      17,
      "LE",
      24,
      "Venezuela"
    ],
    [
      "Samuel Orejuela",
      22,
      "ZAG",
      26,
      "Colômbia"
    ],
    [
      "Johao Martínez",
      5,
      "VOL",
      27,
      "Venezuela"
    ],
    [
      "Joiser Arias",
      10,
      "MC",
      28,
      "Venezuela"
    ],
    [
      "Jhan Velez",
      8,
      "MEI",
      20,
      "Venezuela"
    ],
    [
      "Daniel Franco",
      21,
      "MC",
      21,
      "Venezuela"
    ],
    [
      "Gilmar Martínez",
      19,
      "VOL",
      20,
      "Venezuela"
    ],
    [
      "Jyanni Venancio Osorio Urdaneta",
      13,
      "MEI",
      24,
      "Venezuela"
    ],
    [
      "Efrain Enrique Gomez Villalobos",
      7,
      "MC",
      24,
      "Venezuela"
    ],
    [
      "Cristian Maldonado",
      9,
      "ATA",
      21,
      "Venezuela"
    ],
    [
      "Cristian Romero",
      11,
      "PE",
      21,
      "Venezuela"
    ],
    [
      "Deiber Vásquez",
      14,
      "PD",
      21,
      "Venezuela"
    ],
    [
      "José Ochoa",
      23,
      "ATA",
      28,
      "Venezuela"
    ],
    [
      "Luis Paz",
      18,
      "PD",
      31,
      "Venezuela"
    ],
    [
      "Jhon Mejía",
      27,
      "PE",
      25,
      "Venezuela"
    ]
  ],
  "portuguesa_fc": [
    [
      "Samuel Rodriguez",
      1,
      "GOL",
      23,
      "Venezuela"
    ],
    [
      "Juan Reyes",
      22,
      "GOL",
      31,
      "Venezuela"
    ],
    [
      "Enyerberth Jesús Mendoza Fernández",
      12,
      "GOL",
      24,
      "Venezuela"
    ],
    [
      "Anthony Trujillo",
      6,
      "ZAG",
      28,
      "Venezuela"
    ],
    [
      "Guillermo Benítez",
      2,
      "ZAG",
      27,
      "Panamá"
    ],
    [
      "Germán Aguirre",
      3,
      "LE",
      28,
      "Argentina"
    ],
    [
      "Néstor Alejandro Trejo Briceño",
      4,
      "LD",
      24,
      "Venezuela"
    ],
    [
      "Edduar Camacaro",
      16,
      "ZAG",
      24,
      "Venezuela"
    ],
    [
      "Breiner Castillo",
      28,
      "LD",
      24,
      "Colômbia"
    ],
    [
      "Moises Acuna",
      33,
      "LE",
      30,
      "Venezuela"
    ],
    [
      "Luis Miguel Moreno Quero",
      27,
      "ZAG",
      24,
      "Venezuela"
    ],
    [
      "Johan Moreno",
      11,
      "VOL",
      35,
      "Venezuela"
    ],
    [
      "José Soto",
      5,
      "MC",
      32,
      "Venezuela"
    ],
    [
      "Ricardo José Toussaint Fermín",
      8,
      "MEI",
      24,
      "Venezuela"
    ],
    [
      "Heber García",
      14,
      "MC",
      29,
      "Venezuela"
    ],
    [
      "Christopher Montaña",
      18,
      "VOL",
      27,
      "Venezuela"
    ],
    [
      "Victor Navas",
      13,
      "MEI",
      25,
      "Venezuela"
    ],
    [
      "Ovidio Lopez",
      19,
      "MC",
      24,
      "Panamá"
    ],
    [
      "Rubén Rojas",
      7,
      "ATA",
      34,
      "Venezuela"
    ],
    [
      "Jonathan Cañete",
      9,
      "PE",
      30,
      "Argentina"
    ],
    [
      "Albaro Polo",
      23,
      "PD",
      21,
      "Venezuela"
    ],
    [
      "Robert Mendoza",
      21,
      "ATA",
      22,
      "Venezuela"
    ],
    [
      "José Pérez",
      20,
      "PD",
      24,
      "Venezuela"
    ],
    [
      "Joel Martínez",
      10,
      "PE",
      28,
      "Uruguai"
    ]
  ],
  "everton": [
    [
      "Jordan Pickford",
      1,
      "GOL",
      32,
      "Inglaterra"
    ],
    [
      "Mark Travers",
      12,
      "GOL",
      27,
      "Republic of Ireland"
    ],
    [
      "Michael Keane",
      5,
      "ZAG",
      33,
      "Inglaterra"
    ],
    [
      "James Tarkowski",
      6,
      "ZAG",
      34,
      "Inglaterra"
    ],
    [
      "Jarrad Branthwaite",
      4,
      "LE",
      24,
      "Inglaterra"
    ],
    [
      "Vitaliy Mykolenko",
      16,
      "LD",
      27,
      "Ucrânia"
    ],
    [
      "Jake O'Brien",
      15,
      "ZAG",
      25,
      "Republic of Ireland"
    ],
    [
      "Jack Grealish",
      10,
      "VOL",
      31,
      "Inglaterra"
    ],
    [
      "Ainsley Maitland-Niles",
      2,
      "MC",
      29,
      "Inglaterra"
    ],
    [
      "Kiernan Dewsbury-Hall",
      8,
      "MEI",
      28,
      "Inglaterra"
    ],
    [
      "Christian Nørgaard",
      23,
      "MC",
      32,
      "Dinamarca"
    ],
    [
      "Charly Alcaraz",
      24,
      "VOL",
      24,
      "Argentina"
    ],
    [
      "Thierno Barry",
      11,
      "ATA",
      24,
      "França"
    ],
    [
      "Brennan Johnson",
      22,
      "PE",
      25,
      "País de Gales"
    ],
    [
      "Tyler Dibling",
      20,
      "PD",
      20,
      "Inglaterra"
    ],
    [
      "Tyrique George",
      19,
      "ATA",
      20,
      "Inglaterra"
    ]
  ],
  "coventry": [
    [
      "Daniel Bentley",
      25,
      "GOL",
      33,
      "Inglaterra"
    ],
    [
      "Carl Rushworth",
      19,
      "GOL",
      25,
      "Inglaterra"
    ],
    [
      "Jay Da Silva",
      3,
      "ZAG",
      28,
      "País de Gales"
    ],
    [
      "Ethan Pinnock",
      2,
      "ZAG",
      33,
      "Jamaica"
    ],
    [
      "Bobby Thomas",
      4,
      "LE",
      25,
      "Inglaterra"
    ],
    [
      "Jake Bidwell",
      21,
      "LD",
      33,
      "Inglaterra"
    ],
    [
      "Joel Latibeaudiere",
      22,
      "ZAG",
      26,
      "Jamaica"
    ],
    [
      "Matt Grimes",
      6,
      "VOL",
      31,
      "Inglaterra"
    ],
    [
      "Ephron Mason-Clark",
      10,
      "MC",
      27,
      "Jamaica"
    ],
    [
      "Jack Rudoni",
      5,
      "MEI",
      25,
      "Inglaterra"
    ],
    [
      "Tatsuhiro Sakamoto",
      7,
      "MC",
      30,
      "Japão"
    ],
    [
      "Caleb Yirenkyi",
      8,
      "VOL",
      20,
      "Gana"
    ],
    [
      "Haji Wright",
      11,
      "ATA",
      28,
      "EUA"
    ],
    [
      "Ellis Simms",
      9,
      "PE",
      25,
      "Inglaterra"
    ],
    [
      "Ben Wilson",
      13,
      "PD",
      25,
      "Irlanda do Norte"
    ],
    [
      "Taiwo Awoniyi",
      14,
      "ATA",
      29,
      "Nigéria"
    ]
  ],
  "bournemouth": [
    [
      "Djordje Petrovic",
      1,
      "GOL",
      27,
      "Sérvia"
    ],
    [
      "Michele Di Gregorio",
      20,
      "GOL",
      29,
      "Itália"
    ],
    [
      "James Hill",
      5,
      "ZAG",
      24,
      "Inglaterra"
    ],
    [
      "Julián Araujo",
      2,
      "ZAG",
      25,
      "México"
    ],
    [
      "Adrien Truffert",
      3,
      "LE",
      25,
      "França"
    ],
    [
      "Julio Soler",
      6,
      "LD",
      21,
      "Argentina"
    ],
    [
      "Bafodé Diakité",
      18,
      "ZAG",
      25,
      "França"
    ],
    [
      "David Brooks",
      7,
      "VOL",
      29,
      "País de Gales"
    ],
    [
      "Ryan Christie",
      10,
      "MC",
      31,
      "Escócia"
    ],
    [
      "Lewis Cook",
      4,
      "MEI",
      29,
      "Inglaterra"
    ],
    [
      "Alex Scott",
      8,
      "MC",
      23,
      "Inglaterra"
    ],
    [
      "Tyler Adams",
      12,
      "VOL",
      27,
      "EUA"
    ],
    [
      "Evanilson",
      9,
      "ATA",
      27,
      "Brasil"
    ],
    [
      "Ben Gannon-Doak",
      11,
      "PE",
      21,
      "Escócia"
    ],
    [
      "Justin Kluivert",
      19,
      "PD",
      27,
      "Holanda"
    ],
    [
      "Amine Adli",
      21,
      "ATA",
      26,
      "Marrocos"
    ]
  ],
  "fulham": [
    [
      "Bernd Leno",
      1,
      "GOL",
      34,
      "Alemanha"
    ],
    [
      "Benjamin Lecomte",
      23,
      "GOL",
      35,
      "França"
    ],
    [
      "Kenny Tete",
      2,
      "ZAG",
      31,
      "Holanda"
    ],
    [
      "Joachim Andersen",
      5,
      "ZAG",
      30,
      "Dinamarca"
    ],
    [
      "Jorge Cuenca",
      4,
      "LE",
      27,
      "Espanha"
    ],
    [
      "Calvin Bassey",
      3,
      "LD",
      26,
      "Nigéria"
    ],
    [
      "Timothy Castagne",
      21,
      "ZAG",
      31,
      "Bélgica"
    ],
    [
      "César Palacios",
      8,
      "VOL",
      22,
      "Espanha"
    ],
    [
      "Harrison Reed",
      6,
      "MC",
      31,
      "Inglaterra"
    ],
    [
      "Sander Berge",
      16,
      "MEI",
      28,
      "Noruega"
    ],
    [
      "Oscar Bobb",
      14,
      "MC",
      23,
      "Noruega"
    ],
    [
      "Shea Charles",
      19,
      "VOL",
      23,
      "Irlanda do Norte"
    ],
    [
      "Gonzalo García",
      7,
      "ATA",
      22,
      "Espanha"
    ],
    [
      "Rodrigo Muniz",
      9,
      "PE",
      25,
      "Brasil"
    ],
    [
      "Kevin",
      11,
      "PD",
      23,
      "Brasil"
    ],
    [
      "Alex Iwobi",
      17,
      "ATA",
      30,
      "Nigéria"
    ]
  ],
  "c_palace": [
    [
      "Dean Henderson",
      1,
      "GOL",
      29,
      "Inglaterra"
    ],
    [
      "Remi Matthews",
      31,
      "GOL",
      32,
      "Inglaterra"
    ],
    [
      "Axel Disasi",
      5,
      "ZAG",
      28,
      "França"
    ],
    [
      "Tyrick Mitchell",
      3,
      "ZAG",
      27,
      "Inglaterra"
    ],
    [
      "Chadi Riad",
      4,
      "LE",
      23,
      "Marrocos"
    ],
    [
      "Jaydee Canvot",
      6,
      "LD",
      20,
      "França"
    ],
    [
      "Takehiro Tomiyasu",
      17,
      "ZAG",
      28,
      "Japão"
    ],
    [
      "Jefferson Lerma",
      8,
      "VOL",
      32,
      "Colômbia"
    ],
    [
      "Yéremy Pino",
      10,
      "MC",
      24,
      "Espanha"
    ],
    [
      "Will Hughes",
      19,
      "MEI",
      31,
      "Inglaterra"
    ],
    [
      "Daichi Kamada",
      18,
      "MC",
      30,
      "Japão"
    ],
    [
      "Quinten Timber",
      23,
      "VOL",
      25,
      "Holanda"
    ],
    [
      "Ismaïla Sarr",
      7,
      "ATA",
      28,
      "Senegal"
    ],
    [
      "Eddie Nketiah",
      9,
      "PE",
      27,
      "Inglaterra"
    ],
    [
      "Dwight McNeil",
      11,
      "PD",
      27,
      "Inglaterra"
    ],
    [
      "Jean-Philippe Mateta",
      14,
      "ATA",
      29,
      "França"
    ]
  ],
  "brighton": [
    [
      "Bart Verbruggen",
      1,
      "GOL",
      24,
      "Holanda"
    ],
    [
      "Jason Steele",
      23,
      "GOL",
      36,
      "Inglaterra"
    ],
    [
      "Pascal Struijk",
      4,
      "ZAG",
      27,
      "Holanda"
    ],
    [
      "Jaouen Hadjam",
      3,
      "ZAG",
      23,
      "Argélia"
    ],
    [
      "Olivier Boscagli",
      21,
      "LE",
      29,
      "França"
    ],
    [
      "Ferdi Kadioglu",
      24,
      "LD",
      27,
      "Turquia"
    ],
    [
      "Costinha",
      20,
      "ZAG",
      26,
      "Portugal"
    ],
    [
      "Kaoru Mitoma",
      7,
      "VOL",
      29,
      "Japão"
    ],
    [
      "Jack Hinshelwood",
      8,
      "MC",
      21,
      "Inglaterra"
    ],
    [
      "Diego Gómez",
      25,
      "MEI",
      23,
      "Paraguai"
    ],
    [
      "Chema Andrés",
      14,
      "MC",
      21,
      "Espanha"
    ],
    [
      "Pascal Gross",
      13,
      "VOL",
      35,
      "Alemanha"
    ],
    [
      "Georginio Rutter",
      10,
      "ATA",
      24,
      "França"
    ],
    [
      "Yankuba Minteh",
      11,
      "PE",
      22,
      "Gambia"
    ],
    [
      "Stefanos Tzimas",
      9,
      "PD",
      20,
      "Grécia"
    ],
    [
      "Promise David",
      12,
      "ATA",
      25,
      "Canadá"
    ]
  ],
  "hull": [
    [
      "Jack Butland",
      1,
      "GOL",
      33,
      "Inglaterra"
    ],
    [
      "Dillon Phillips",
      12,
      "GOL",
      31,
      "Inglaterra"
    ],
    [
      "Semi Ajayi",
      6,
      "ZAG",
      33,
      "Nigéria"
    ],
    [
      "Lewie Coyle",
      2,
      "ZAG",
      31,
      "Inglaterra"
    ],
    [
      "Ryan Giles",
      3,
      "LE",
      26,
      "Inglaterra"
    ],
    [
      "Charlie Hughes",
      4,
      "LD",
      18,
      "Inglaterra"
    ],
    [
      "John Egan",
      15,
      "ZAG",
      34,
      "Republic of Ireland"
    ],
    [
      "Hidemasa Morita",
      5,
      "VOL",
      31,
      "Japão"
    ],
    [
      "Eliot Matazo",
      8,
      "MC",
      24,
      "Bélgica"
    ],
    [
      "Matt Crooks",
      25,
      "MEI",
      32,
      "Inglaterra"
    ],
    [
      "Darko Gyabi",
      24,
      "MC",
      22,
      "Inglaterra"
    ],
    [
      "Óscar Zambrano",
      20,
      "VOL",
      22,
      "Equador"
    ],
    [
      "Oliver McBurnie",
      9,
      "ATA",
      30,
      "Escócia"
    ],
    [
      "Sorba Thomas",
      7,
      "PE",
      27,
      "País de Gales"
    ],
    [
      "Joe Gelhardt",
      11,
      "PD",
      24,
      "Inglaterra"
    ],
    [
      "Mohamed Belloumi",
      10,
      "ATA",
      24,
      "Argélia"
    ]
  ],
  "brentford": [
    [
      "Caoimhín Kelleher",
      1,
      "GOL",
      28,
      "Republic of Ireland"
    ],
    [
      "Hákon Valdimarsson",
      12,
      "GOL",
      25,
      "Islândia"
    ],
    [
      "Rico Henry",
      3,
      "ZAG",
      29,
      "Jamaica"
    ],
    [
      "Sepp van den Berg",
      4,
      "ZAG",
      25,
      "Holanda"
    ],
    [
      "Aaron Hickey",
      2,
      "LE",
      24,
      "Escócia"
    ],
    [
      "Kristoffer Ajer",
      20,
      "LD",
      28,
      "Noruega"
    ],
    [
      "Nathan Collins",
      22,
      "ZAG",
      25,
      "Republic of Ireland"
    ],
    [
      "Mathias Jensen",
      8,
      "VOL",
      30,
      "Dinamarca"
    ],
    [
      "Josh Dasilva",
      10,
      "MC",
      28,
      "Inglaterra"
    ],
    [
      "Kevin Schade",
      7,
      "MEI",
      25,
      "Alemanha"
    ],
    [
      "Yehor Yarmoliuk",
      6,
      "MC",
      22,
      "Ucrânia"
    ],
    [
      "Mamadou Sangare",
      18,
      "VOL",
      24,
      "Mali"
    ],
    [
      "Igor Thiago",
      9,
      "ATA",
      25,
      "Brasil"
    ],
    [
      "Dango Ouattara",
      11,
      "PE",
      24,
      "Burkina Faso"
    ],
    [
      "Callum Wilson",
      13,
      "PD",
      34,
      "Inglaterra"
    ],
    [
      "Keane Lewis-Potter",
      23,
      "ATA",
      25,
      "Inglaterra"
    ]
  ],
  "nottm_forest": [
    [
      "John Victor",
      12,
      "GOL",
      30,
      "Brasil"
    ],
    [
      "Matz Sels",
      26,
      "GOL",
      34,
      "Bélgica"
    ],
    [
      "Neco Williams",
      3,
      "ZAG",
      25,
      "País de Gales"
    ],
    [
      "Murillo",
      5,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Ousmane Diomande",
      2,
      "LE",
      23,
      "Costa do Marfim"
    ],
    [
      "Luca Netz",
      25,
      "LD",
      23,
      "Alemanha"
    ],
    [
      "Jair Cunha",
      23,
      "ZAG",
      21,
      "Brasil"
    ],
    [
      "Ibrahim Sangaré",
      6,
      "VOL",
      29,
      "Costa do Marfim"
    ],
    [
      "Morgan Gibbs-White",
      10,
      "MC",
      26,
      "Inglaterra"
    ],
    [
      "Nicolás Domínguez",
      8,
      "MEI",
      28,
      "Argentina"
    ],
    [
      "Xaver Schlager",
      21,
      "MC",
      29,
      "Áustria"
    ],
    [
      "Ryan Yates",
      22,
      "VOL",
      29,
      "Inglaterra"
    ],
    [
      "Callum Hudson-Odoi",
      7,
      "ATA",
      26,
      "Inglaterra"
    ],
    [
      "Igor Jesus",
      11,
      "PE",
      25,
      "Brasil"
    ],
    [
      "Dan Ndoye",
      14,
      "PD",
      26,
      "Suíça"
    ],
    [
      "Arnaud Kalimuendo",
      15,
      "ATA",
      24,
      "França"
    ]
  ],
  "birmingham": [
    [
      "James Beadle",
      1,
      "GOL",
      22,
      "Inglaterra"
    ],
    [
      "Ryan Allsop",
      21,
      "GOL",
      34,
      "Inglaterra"
    ],
    [
      "Phil Neumann",
      5,
      "ZAG",
      29,
      "Alemanha"
    ],
    [
      "Christoph Klarer",
      4,
      "ZAG",
      26,
      "Áustria"
    ],
    [
      "Lee Buchanan",
      3,
      "LE",
      25,
      "Inglaterra"
    ],
    [
      "Ethan Laird",
      2,
      "LD",
      25,
      "Inglaterra"
    ],
    [
      "Paik Seung-Ho",
      8,
      "VOL",
      29,
      "Coreia do Sul"
    ],
    [
      "Patrick Roberts",
      16,
      "MC",
      29,
      "Inglaterra"
    ],
    [
      "Marc Leonard",
      12,
      "MEI",
      25,
      "Escócia"
    ],
    [
      "Max Bird",
      18,
      "MC",
      26,
      "Inglaterra"
    ],
    [
      "Carlos Vicente",
      7,
      "ATA",
      27,
      "Espanha"
    ],
    [
      "Demarai Gray",
      10,
      "PE",
      30,
      "Jamaica"
    ],
    [
      "Scott Wright",
      11,
      "PD",
      29,
      "Escócia"
    ],
    [
      "August Priske",
      9,
      "ATA",
      22,
      "Dinamarca"
    ]
  ],
  "bristol_city": [
    [
      "Sam Tickle",
      1,
      "GOL",
      24,
      "Inglaterra"
    ],
    [
      "Lewis Thomas",
      32,
      "GOL",
      29,
      "País de Gales"
    ],
    [
      "Robert Atkinson",
      5,
      "ZAG",
      28,
      "Inglaterra"
    ],
    [
      "Cameron Pring",
      3,
      "ZAG",
      28,
      "Inglaterra"
    ],
    [
      "Lisav Eissat",
      2,
      "LE",
      21,
      "Romênia"
    ],
    [
      "Joe Williams",
      8,
      "LD",
      30,
      "Inglaterra"
    ],
    [
      "Scott Twine",
      10,
      "VOL",
      27,
      "Inglaterra"
    ],
    [
      "Adam Randell",
      4,
      "MC",
      26,
      "Inglaterra"
    ],
    [
      "Brian De Keersmaecker",
      6,
      "MEI",
      26,
      "Bélgica"
    ],
    [
      "Yu Hirakawa",
      7,
      "MC",
      25,
      "Japão"
    ],
    [
      "Lorent Tolaj",
      9,
      "ATA",
      25,
      "Suíça"
    ],
    [
      "Sam Bell",
      11,
      "PE",
      24,
      "Inglaterra"
    ],
    [
      "Dominic Ballard",
      23,
      "PD",
      21,
      "Inglaterra"
    ],
    [
      "Elijah Adebayo",
      45,
      "ATA",
      28,
      "Inglaterra"
    ]
  ],
  "bolton": [
    [
      "Jack Bonham",
      1,
      "GOL",
      33,
      "Republic of Ireland"
    ],
    [
      "Nathan Broome",
      13,
      "GOL",
      24,
      "Inglaterra"
    ],
    [
      "Ben Davies",
      6,
      "ZAG",
      31,
      "Inglaterra"
    ],
    [
      "Lewis Brunt",
      5,
      "ZAG",
      26,
      "Inglaterra"
    ],
    [
      "Christian Forino Joseph",
      3,
      "LE",
      26,
      "St Lucia"
    ],
    [
      "Akin Famewo",
      14,
      "LD",
      28,
      "Inglaterra"
    ],
    [
      "Josh Sheehan",
      8,
      "VOL",
      31,
      "País de Gales"
    ],
    [
      "Xavier Simons",
      4,
      "MC",
      23,
      "Inglaterra"
    ],
    [
      "David Watson",
      12,
      "MEI",
      21,
      "Escócia"
    ],
    [
      "Ethan Erhahon",
      21,
      "MC",
      25,
      "Escócia"
    ],
    [
      "Sam Dalby",
      10,
      "ATA",
      27,
      "Inglaterra"
    ],
    [
      "Thelonius Bair",
      9,
      "PE",
      27,
      "Canadá"
    ],
    [
      "Thierry Gale",
      11,
      "PD",
      24,
      "Barbados"
    ],
    [
      "Kyliane Dong",
      7,
      "ATA",
      22,
      "França"
    ]
  ],
  "sunderland": [
    [
      "Robin Roefs",
      22,
      "GOL",
      23,
      "Holanda"
    ],
    [
      "Simon Moore",
      21,
      "GOL",
      36,
      "Inglaterra"
    ],
    [
      "Kevin Danso",
      4,
      "ZAG",
      28,
      "Áustria"
    ],
    [
      "Danny Ballard",
      5,
      "ZAG",
      27,
      "Irlanda do Norte"
    ],
    [
      "Dayann Methalie",
      6,
      "LE",
      20,
      "França"
    ],
    [
      "Nordi Mukiele",
      20,
      "LD",
      29,
      "França"
    ],
    [
      "Omar Alderete",
      15,
      "ZAG",
      30,
      "Paraguai"
    ],
    [
      "Alan Browne",
      8,
      "VOL",
      31,
      "Republic of Ireland"
    ],
    [
      "Chris Rigg",
      11,
      "MC",
      19,
      "Inglaterra"
    ],
    [
      "Luke O'Nien",
      13,
      "MEI",
      32,
      "Inglaterra"
    ],
    [
      "Habib Diarra",
      19,
      "MC",
      22,
      "Senegal"
    ],
    [
      "Granit Xhaka",
      34,
      "VOL",
      34,
      "Suíça"
    ],
    [
      "Brian Brobbey",
      9,
      "ATA",
      24,
      "Holanda"
    ],
    [
      "Nilson Angulo",
      10,
      "PE",
      23,
      "Equador"
    ],
    [
      "Chemsdine Talbi",
      7,
      "PD",
      21,
      "Marrocos"
    ],
    [
      "Wilson Isidor",
      18,
      "ATA",
      26,
      "Haiti"
    ]
  ],
  "leeds": [
    [
      "James Trafford",
      1,
      "GOL",
      24,
      "Inglaterra"
    ],
    [
      "Alex Cairns",
      21,
      "GOL",
      33,
      "Inglaterra"
    ],
    [
      "Joe Rodon",
      6,
      "ZAG",
      29,
      "País de Gales"
    ],
    [
      "Jayden Bogle",
      2,
      "ZAG",
      26,
      "Inglaterra"
    ],
    [
      "Gabriel Gudmundsson",
      3,
      "LE",
      27,
      "Suécia"
    ],
    [
      "Tarik Muharemovic",
      5,
      "LD",
      23,
      "Bósnia"
    ],
    [
      "James Justin",
      24,
      "ZAG",
      28,
      "Inglaterra"
    ],
    [
      "Ethan Ampadu",
      4,
      "VOL",
      26,
      "País de Gales"
    ],
    [
      "Sean Longstaff",
      8,
      "MC",
      29,
      "Inglaterra"
    ],
    [
      "Brenden Aaronson",
      11,
      "MEI",
      26,
      "EUA"
    ],
    [
      "Ao Tanaka",
      22,
      "MC",
      28,
      "Japão"
    ],
    [
      "Anton Stach",
      18,
      "VOL",
      28,
      "Alemanha"
    ],
    [
      "Harry Wilson",
      10,
      "ATA",
      29,
      "País de Gales"
    ],
    [
      "Dominic Calvert-Lewin",
      9,
      "PE",
      29,
      "Inglaterra"
    ],
    [
      "Daniel James",
      7,
      "PD",
      29,
      "País de Gales"
    ],
    [
      "Lukas Nmecha",
      14,
      "ATA",
      28,
      "Alemanha"
    ]
  ],
  "blackburn": [
    [
      "Aynsley Pears",
      1,
      "GOL",
      28,
      "Inglaterra"
    ],
    [
      "Balazs Toth",
      22,
      "GOL",
      29,
      "Hungria"
    ],
    [
      "Yuri Ribeiro",
      4,
      "ZAG",
      29,
      "Portugal"
    ],
    [
      "Harry Pickering",
      3,
      "ZAG",
      28,
      "Inglaterra"
    ],
    [
      "Ryan Alebiousu",
      2,
      "LE",
      25,
      "Nigéria"
    ],
    [
      "Tom Atcheson",
      6,
      "LD",
      20,
      "Irlanda do Norte"
    ],
    [
      "Todd Cantwell",
      10,
      "VOL",
      28,
      "Inglaterra"
    ],
    [
      "Ryoya Morishita",
      25,
      "MC",
      29,
      "Japão"
    ],
    [
      "Dion De Neve",
      14,
      "MEI",
      25,
      "Bélgica"
    ],
    [
      "Moussa Baradji",
      24,
      "MC",
      26,
      "França"
    ],
    [
      "Augustus Kargbo",
      7,
      "ATA",
      27,
      "Sierra Leone"
    ],
    [
      "Jayden Fevrier",
      11,
      "PE",
      23,
      "Inglaterra"
    ],
    [
      "Andri Gudjohnsen",
      9,
      "PD",
      24,
      "Islândia"
    ],
    [
      "Oladapo Afolayan",
      21,
      "ATA",
      29,
      "Inglaterra"
    ]
  ],
  "ipswich": [
    [
      "Alex Palmer",
      1,
      "GOL",
      30,
      "Inglaterra"
    ],
    [
      "Christian Walton",
      28,
      "GOL",
      31,
      "Inglaterra"
    ],
    [
      "Darnell Furlong",
      2,
      "ZAG",
      31,
      "Inglaterra"
    ],
    [
      "Issa Diop",
      6,
      "ZAG",
      29,
      "Marrocos"
    ],
    [
      "Cedric Kipre",
      4,
      "LE",
      30,
      "França"
    ],
    [
      "Leif Davis",
      3,
      "LD",
      26,
      "Inglaterra"
    ],
    [
      "Jacob Greaves",
      24,
      "ZAG",
      26,
      "Inglaterra"
    ],
    [
      "Julio Enciso",
      10,
      "VOL",
      22,
      "Paraguai"
    ],
    [
      "Azor Matusiwa",
      5,
      "MC",
      28,
      "Holanda"
    ],
    [
      "Jack Taylor",
      14,
      "MEI",
      28,
      "Inglaterra"
    ],
    [
      "Sasa Lukic",
      23,
      "MC",
      30,
      "Sérvia"
    ],
    [
      "Exequiel Palacios",
      25,
      "VOL",
      28,
      "Argentina"
    ],
    [
      "Zian Flemming",
      9,
      "ATA",
      28,
      "Holanda"
    ],
    [
      "Jaden Philogene",
      11,
      "PE",
      24,
      "Inglaterra"
    ],
    [
      "Fatawu Issahaku",
      7,
      "PD",
      22,
      "Gana"
    ],
    [
      "Sindre Walle Egeli",
      8,
      "ATA",
      20,
      "Noruega"
    ]
  ],
  "charlton": [
    [
      "William Mannion",
      25,
      "GOL",
      28,
      "Inglaterra"
    ],
    [
      "Arthur Okonkwo",
      13,
      "GOL",
      25,
      "Inglaterra"
    ],
    [
      "Lloyd Jones",
      5,
      "ZAG",
      31,
      "Inglaterra"
    ],
    [
      "Reece Burke",
      4,
      "ZAG",
      30,
      "Inglaterra"
    ],
    [
      "Joshua Edwards",
      3,
      "LE",
      26,
      "Escócia"
    ],
    [
      "Kayne Ramsay",
      2,
      "LD",
      26,
      "Inglaterra"
    ],
    [
      "Conor Coventry",
      6,
      "VOL",
      26,
      "Republic of Ireland"
    ],
    [
      "Harvey Knibbs",
      8,
      "MC",
      27,
      "Inglaterra"
    ],
    [
      "Nathaniel Chalobah",
      15,
      "MEI",
      32,
      "Inglaterra"
    ],
    [
      "Sonny Carey",
      14,
      "MC",
      25,
      "Inglaterra"
    ],
    [
      "Karlan Grant",
      9,
      "ATA",
      29,
      "Inglaterra"
    ],
    [
      "Tyreece Campbell",
      7,
      "PE",
      23,
      "Jamaica"
    ],
    [
      "Miles Leaburn",
      11,
      "PD",
      23,
      "Inglaterra"
    ],
    [
      "Charlie Kelman",
      23,
      "ATA",
      25,
      "EUA"
    ]
  ],
  "millwall": [
    [
      "Lukas Jensen",
      1,
      "GOL",
      27,
      "Dinamarca"
    ],
    [
      "Max Crocombe",
      15,
      "GOL",
      33,
      "Nova Zelândia"
    ],
    [
      "Jake Cooper",
      5,
      "ZAG",
      31,
      "Inglaterra"
    ],
    [
      "Jordi Osei-Tutu",
      2,
      "ZAG",
      28,
      "Inglaterra"
    ],
    [
      "Caleb Taylor",
      6,
      "LE",
      23,
      "Inglaterra"
    ],
    [
      "Zak Sturge",
      3,
      "LD",
      22,
      "Inglaterra"
    ],
    [
      "Camiel Neghli",
      10,
      "VOL",
      25,
      "Argélia"
    ],
    [
      "Mathis Servais",
      8,
      "MC",
      22,
      "Bélgica"
    ],
    [
      "Romain Esse",
      11,
      "MEI",
      21,
      "Inglaterra"
    ],
    [
      "Massimo Luongo",
      21,
      "MC",
      34,
      "Austrália"
    ],
    [
      "Taïryk Arconte",
      7,
      "ATA",
      23,
      "Guadeloupe"
    ],
    [
      "Mihailo Ivanovic",
      9,
      "PE",
      22,
      "Sérvia"
    ],
    [
      "Lyndon Dykes",
      13,
      "PD",
      31,
      "Escócia"
    ],
    [
      "Josh Coburn",
      19,
      "ATA",
      24,
      "Inglaterra"
    ]
  ],
  "derby": [
    [
      "Jacob Widell Zetterström",
      1,
      "GOL",
      28,
      "Suécia"
    ],
    [
      "Richard O'Donnell",
      12,
      "GOL",
      38,
      "Inglaterra"
    ],
    [
      "Matthew Clarke",
      5,
      "ZAG",
      30,
      "Inglaterra"
    ],
    [
      "Derry John Murkin",
      2,
      "ZAG",
      27,
      "Inglaterra"
    ],
    [
      "Sondre Langas",
      6,
      "LE",
      25,
      "Noruega"
    ],
    [
      "Shane Duffy",
      25,
      "LD",
      34,
      "Republic of Ireland"
    ],
    [
      "Bobby Clark",
      8,
      "VOL",
      21,
      "Inglaterra"
    ],
    [
      "David Ozoh",
      4,
      "MC",
      21,
      "Inglaterra"
    ],
    [
      "Alex Mowatt",
      20,
      "MEI",
      31,
      "Inglaterra"
    ],
    [
      "Filip Bilbija",
      13,
      "MC",
      26,
      "Alemanha"
    ],
    [
      "Patrick Agyemang",
      7,
      "ATA",
      26,
      "EUA"
    ],
    [
      "Carlton Morris",
      9,
      "PE",
      31,
      "Inglaterra"
    ],
    [
      "Sammie Szmodics",
      11,
      "PD",
      31,
      "Republic of Ireland"
    ],
    [
      "Rhian Brewster",
      10,
      "ATA",
      26,
      "Inglaterra"
    ]
  ],
  "cardiff": [
    [
      "Nathan Trott",
      1,
      "GOL",
      28,
      "Inglaterra"
    ],
    [
      "Harry Tyrer",
      30,
      "GOL",
      25,
      "Inglaterra"
    ],
    [
      "Krystian Bielik",
      5,
      "ZAG",
      28,
      "Polônia"
    ],
    [
      "Gabriel Osho",
      4,
      "ZAG",
      28,
      "Nigéria"
    ],
    [
      "William Fish",
      2,
      "LE",
      23,
      "Inglaterra"
    ],
    [
      "Joel Bagan",
      3,
      "LD",
      25,
      "Inglaterra"
    ],
    [
      "Rubin Colwill",
      10,
      "VOL",
      24,
      "País de Gales"
    ],
    [
      "Jack Moylan",
      8,
      "MC",
      25,
      "Inglaterra"
    ],
    [
      "Chris Willock",
      16,
      "MEI",
      28,
      "Inglaterra"
    ],
    [
      "David Turnbull",
      14,
      "MC",
      27,
      "Escócia"
    ],
    [
      "Ollie Tanner",
      11,
      "ATA",
      24,
      "Inglaterra"
    ],
    [
      "Yousef Salech",
      9,
      "PE",
      24,
      "Dinamarca"
    ],
    [
      "Callum Robinson",
      47,
      "PD",
      31,
      "Republic of Ireland"
    ],
    [
      "Isaak Davies",
      39,
      "ATA",
      25,
      "País de Gales"
    ]
  ],
  "norwich_city": [
    [
      "Vladan Kovacevic",
      1,
      "GOL",
      28,
      "Inglaterra"
    ],
    [
      "Daniel Grimshaw",
      32,
      "GOL",
      28,
      "Inglaterra"
    ],
    [
      "Jack Stacey",
      3,
      "ZAG",
      30,
      "Inglaterra"
    ],
    [
      "Harry Darling",
      6,
      "ZAG",
      27,
      "Inglaterra"
    ],
    [
      "Benjamin Chrisene",
      14,
      "LE",
      22,
      "Inglaterra"
    ],
    [
      "Darlin Yongwa",
      13,
      "LD",
      26,
      "Camarões"
    ],
    [
      "Pelle Mattsson",
      7,
      "VOL",
      25,
      "Dinamarca"
    ],
    [
      "Andre Brooks",
      11,
      "MC",
      23,
      "Jamaica"
    ],
    [
      "Kenny McLean",
      23,
      "MEI",
      34,
      "Escócia"
    ],
    [
      "Paris Maghoma",
      25,
      "MC",
      25,
      "Inglaterra"
    ],
    [
      "Mohamed Toure",
      21,
      "ATA",
      22,
      "Austrália"
    ],
    [
      "Jovon Makama",
      24,
      "PE",
      22,
      "Inglaterra"
    ],
    [
      "Pape Diallo",
      19,
      "PD",
      22,
      "Senegal"
    ],
    [
      "Ante Crnac",
      17,
      "ATA",
      23,
      "Croácia"
    ]
  ],
  "burnley": [
    [
      "Max Weiß",
      1,
      "GOL",
      22,
      "Alemanha"
    ],
    [
      "Ben Amos",
      13,
      "GOL",
      36,
      "Inglaterra"
    ],
    [
      "Bashir Humphreys",
      6,
      "ZAG",
      23,
      "Inglaterra"
    ],
    [
      "Max Alleyne",
      3,
      "ZAG",
      21,
      "Inglaterra"
    ],
    [
      "Murray Campbell",
      5,
      "LE",
      20,
      "Escócia"
    ],
    [
      "Connor Roberts",
      14,
      "LD",
      31,
      "País de Gales"
    ],
    [
      "Reo Hatate",
      2,
      "VOL",
      29,
      "Japão"
    ],
    [
      "Ugo Raghouber",
      8,
      "MC",
      23,
      "França"
    ],
    [
      "Josh Cullen",
      24,
      "MEI",
      30,
      "Republic of Ireland"
    ],
    [
      "Aaron Ramsey",
      21,
      "MC",
      23,
      "Inglaterra"
    ],
    [
      "Marcus Edwards",
      10,
      "ATA",
      28,
      "Inglaterra"
    ],
    [
      "Jacob Bruun Larsen",
      7,
      "PE",
      28,
      "Dinamarca"
    ],
    [
      "Zeki Amdouni",
      11,
      "PD",
      26,
      "Suíça"
    ],
    [
      "Largie Ramazani",
      19,
      "ATA",
      25,
      "Bélgica"
    ]
  ],
  "lincoln_city": [
    [
      "George Wickens",
      1,
      "GOL",
      25,
      "Inglaterra"
    ],
    [
      "James Pardington",
      21,
      "GOL",
      26,
      "Inglaterra"
    ],
    [
      "Ryley Towler",
      6,
      "ZAG",
      24,
      "Inglaterra"
    ],
    [
      "Andrei Coubis",
      4,
      "ZAG",
      23,
      "Romênia"
    ],
    [
      "Callum Elder",
      20,
      "LE",
      31,
      "Austrália"
    ],
    [
      "Thomas Hamer",
      22,
      "LD",
      27,
      "Inglaterra"
    ],
    [
      "Adam Reach",
      3,
      "VOL",
      33,
      "Inglaterra"
    ],
    [
      "Recco Hackett-Fairchild",
      7,
      "MC",
      28,
      "St Lucia"
    ],
    [
      "Tom Bayliss",
      8,
      "MEI",
      27,
      "Inglaterra"
    ],
    [
      "Conor McGrandles",
      14,
      "MC",
      31,
      "Escócia"
    ],
    [
      "Mason Melia",
      10,
      "ATA",
      19,
      "Inglaterra"
    ],
    [
      "Mikkel Ladefoged",
      11,
      "PE",
      23,
      "Dinamarca"
    ],
    [
      "Ben House",
      18,
      "PD",
      27,
      "Escócia"
    ],
    [
      "Isaac Olaofe",
      19,
      "ATA",
      27,
      "Inglaterra"
    ]
  ],
  "boro": [
    [
      "Radek Vítek",
      1,
      "GOL",
      23,
      "Czechia"
    ],
    [
      "Solomon Brynn",
      31,
      "GOL",
      26,
      "Inglaterra"
    ],
    [
      "Sam Byram",
      3,
      "ZAG",
      33,
      "Inglaterra"
    ],
    [
      "Callum Brittain",
      2,
      "ZAG",
      28,
      "Inglaterra"
    ],
    [
      "Alfie Jones",
      5,
      "LE",
      29,
      "Canadá"
    ],
    [
      "Ashley Phillips",
      4,
      "LD",
      21,
      "Inglaterra"
    ],
    [
      "Riley McGree",
      8,
      "VOL",
      28,
      "Austrália"
    ],
    [
      "Aidan Morris",
      10,
      "MC",
      25,
      "EUA"
    ],
    [
      "Sebastian Berhalter",
      6,
      "MEI",
      25,
      "EUA"
    ],
    [
      "Amario Cozier-Duberry",
      11,
      "MC",
      21,
      "Inglaterra"
    ],
    [
      "Tommy Conway",
      9,
      "ATA",
      24,
      "Escócia"
    ],
    [
      "Will Lankshear",
      7,
      "PE",
      21,
      "Inglaterra"
    ],
    [
      "David Strelec",
      13,
      "PD",
      25,
      "Eslováquia"
    ],
    [
      "Kyle Joseph",
      22,
      "ATA",
      25,
      "Escócia"
    ]
  ],
  "qpr": [
    [
      "Pierce Charles",
      1,
      "GOL",
      21,
      "Irlanda do Norte"
    ],
    [
      "Calum Ward",
      13,
      "GOL",
      26,
      "Inglaterra"
    ],
    [
      "Jake Clark-Salter",
      6,
      "ZAG",
      29,
      "Inglaterra"
    ],
    [
      "Liam Morrison",
      4,
      "ZAG",
      23,
      "Escócia"
    ],
    [
      "Jimmy Dunne",
      3,
      "LE",
      29,
      "Republic of Ireland"
    ],
    [
      "Ronnie Edwards",
      5,
      "LD",
      23,
      "Inglaterra"
    ],
    [
      "Ilias Chair",
      10,
      "VOL",
      29,
      "Marrocos"
    ],
    [
      "Karamoko Dembele",
      7,
      "MC",
      23,
      "Inglaterra"
    ],
    [
      "Glen Kamara",
      18,
      "MEI",
      31,
      "Finlândia"
    ],
    [
      "Nicolas Madsen",
      24,
      "MC",
      26,
      "Dinamarca"
    ],
    [
      "Paul Smyth",
      11,
      "ATA",
      29,
      "Irlanda do Norte"
    ],
    [
      "Koki Saito",
      14,
      "PE",
      25,
      "Japão"
    ],
    [
      "Rumarn Burrell",
      16,
      "PD",
      26,
      "Jamaica"
    ],
    [
      "Alfie Lloyd",
      15,
      "ATA",
      23,
      "Inglaterra"
    ]
  ],
  "preston": [
    [
      "Daniel Iversen",
      1,
      "GOL",
      29,
      "Dinamarca"
    ],
    [
      "Lee Nicholls",
      21,
      "GOL",
      34,
      "Inglaterra"
    ],
    [
      "Liam Lindsay",
      6,
      "ZAG",
      31,
      "Escócia"
    ],
    [
      "Andrija Vukcevic",
      3,
      "ZAG",
      30,
      "Montenegro"
    ],
    [
      "Pol Valentín",
      2,
      "LE",
      29,
      "Espanha"
    ],
    [
      "Harrison Clarke",
      4,
      "LD",
      25,
      "Inglaterra"
    ],
    [
      "Greg Docherty",
      5,
      "VOL",
      30,
      "Escócia"
    ],
    [
      "Alistair McCann",
      8,
      "MC",
      27,
      "Irlanda do Norte"
    ],
    [
      "Alfie Devine",
      7,
      "MEI",
      22,
      "Inglaterra"
    ],
    [
      "Jordan Thompson",
      15,
      "MC",
      29,
      "Irlanda do Norte"
    ],
    [
      "Callum Lang",
      10,
      "ATA",
      28,
      "Inglaterra"
    ],
    [
      "Jusef Erabi",
      9,
      "PE",
      23,
      "Suécia"
    ],
    [
      "George Gryba",
      30,
      "PD",
      24,
      "Inglaterra"
    ],
    [
      "Delano Burgzorg",
      37,
      "ATA",
      28,
      "Suriname"
    ]
  ],
  "stoke": [
    [
      "Viktor Johansson",
      1,
      "GOL",
      28,
      "Suécia"
    ],
    [
      "Joshua Griffiths",
      24,
      "GOL",
      25,
      "Inglaterra"
    ],
    [
      "Ben Johnson",
      2,
      "ZAG",
      26,
      "Inglaterra"
    ],
    [
      "Luke Graham",
      5,
      "ZAG",
      22,
      "Escócia"
    ],
    [
      "Ben Gibson",
      23,
      "LE",
      33,
      "Inglaterra"
    ],
    [
      "Ben Wilmot",
      16,
      "LD",
      27,
      "Inglaterra"
    ],
    [
      "Ethan Galbraith",
      8,
      "VOL",
      25,
      "Irlanda do Norte"
    ],
    [
      "Ben Pearson",
      4,
      "MC",
      31,
      "Inglaterra"
    ],
    [
      "Svante Ingelsson",
      6,
      "MEI",
      28,
      "Suécia"
    ],
    [
      "Jack McGlynn",
      7,
      "MC",
      23,
      "EUA"
    ],
    [
      "Lamine Cisse",
      11,
      "ATA",
      23,
      "França"
    ],
    [
      "Róbert Bozeník",
      9,
      "PE",
      27,
      "Eslováquia"
    ],
    [
      "Sam Gallagher",
      20,
      "PD",
      31,
      "Inglaterra"
    ],
    [
      "George Hirst",
      15,
      "ATA",
      27,
      "Escócia"
    ]
  ],
  "southampton": [
    [
      "Daniel Peretz",
      1,
      "GOL",
      26,
      "Israel"
    ],
    [
      "Jack Stephens",
      5,
      "GOL",
      29,
      "Inglaterra"
    ],
    [
      "Mads Roerslev",
      2,
      "ZAG",
      27,
      "Dinamarca"
    ],
    [
      "Ryan Manning",
      3,
      "ZAG",
      30,
      "Republic of Ireland"
    ],
    [
      "Zach Abbott",
      6,
      "LE",
      20,
      "Inglaterra"
    ],
    [
      "James Bree",
      14,
      "LD",
      29,
      "Inglaterra"
    ],
    [
      "Finn Azaz",
      10,
      "VOL",
      26,
      "Republic of Ireland"
    ],
    [
      "Flynn Downes",
      4,
      "MC",
      27,
      "Inglaterra"
    ],
    [
      "Léo Scienza",
      7,
      "MEI",
      28,
      "Brasil"
    ],
    [
      "Caspar Jander",
      8,
      "MC",
      23,
      "Alemanha"
    ],
    [
      "Cyle Larin",
      9,
      "ATA",
      31,
      "Canadá"
    ],
    [
      "Lewis Dobbin",
      11,
      "PE",
      23,
      "Inglaterra"
    ],
    [
      "Divin Mubama",
      28,
      "PD",
      22,
      "Inglaterra"
    ],
    [
      "Princewill Ehibhatiomhan",
      40,
      "ATA",
      21,
      "Inglaterra"
    ]
  ],
  "watford": [
    [
      "Federico Ravaglia",
      1,
      "GOL",
      27,
      "Itália"
    ],
    [
      "Sam Walker",
      24,
      "GOL",
      35,
      "Inglaterra"
    ],
    [
      "Soumaila Coulibaly",
      3,
      "ZAG",
      23,
      "França"
    ],
    [
      "Jeremy Ngakia",
      2,
      "ZAG",
      26,
      "Inglaterra"
    ],
    [
      "Matthew Pollock",
      6,
      "LE",
      25,
      "Inglaterra"
    ],
    [
      "Kévin Keben",
      4,
      "LD",
      22,
      "Camarões"
    ],
    [
      "Hector Kyprianou",
      5,
      "VOL",
      25,
      "Cyprus"
    ],
    [
      "Edoardo Bove",
      8,
      "MC",
      24,
      "Itália"
    ],
    [
      "Krépin Diatta",
      15,
      "MEI",
      27,
      "Senegal"
    ],
    [
      "Martín Payero",
      22,
      "MC",
      28,
      "Argentina"
    ],
    [
      "Myron Boadu",
      10,
      "ATA",
      25,
      "Holanda"
    ],
    [
      "Rocco Vata",
      11,
      "PE",
      21,
      "Republic of Ireland"
    ],
    [
      "Luca Kjerrumgaard",
      9,
      "PD",
      23,
      "Dinamarca"
    ],
    [
      "Othmane Maamma",
      7,
      "ATA",
      21,
      "Marrocos"
    ]
  ],
  "portsmouth": [
    [
      "Nicolas Schmid",
      1,
      "GOL",
      29,
      "Áustria"
    ],
    [
      "Ben Killip",
      30,
      "GOL",
      31,
      "Inglaterra"
    ],
    [
      "Conor Shaughnessy",
      6,
      "ZAG",
      30,
      "Republic of Ireland"
    ],
    [
      "Connor Ogilvie",
      3,
      "ZAG",
      30,
      "Inglaterra"
    ],
    [
      "Regan Poole",
      5,
      "LE",
      28,
      "País de Gales"
    ],
    [
      "Benjamin Arthur",
      2,
      "LD",
      21,
      "Inglaterra"
    ],
    [
      "John Swift",
      8,
      "VOL",
      31,
      "Inglaterra"
    ],
    [
      "Adrian Segecic",
      10,
      "MC",
      22,
      "Croácia"
    ],
    [
      "Josh Murphy",
      23,
      "MEI",
      31,
      "Inglaterra"
    ],
    [
      "Keshi Anderson",
      21,
      "MC",
      31,
      "Inglaterra"
    ],
    [
      "Colby Bishop",
      9,
      "ATA",
      30,
      "Inglaterra"
    ],
    [
      "Abu Kamara",
      11,
      "PE",
      23,
      "Inglaterra"
    ],
    [
      "Tyrese Shade",
      17,
      "PD",
      26,
      "St Kitts and Nevis"
    ],
    [
      "Thomas Waddingham",
      20,
      "ATA",
      21,
      "Austrália"
    ]
  ],
  "swansea": [
    [
      "Andrew Fisher",
      1,
      "GOL",
      28,
      "Inglaterra"
    ],
    [
      "Lawrence Vigouroux",
      22,
      "GOL",
      33,
      "Chile"
    ],
    [
      "Joshua Key",
      2,
      "ZAG",
      27,
      "Inglaterra"
    ],
    [
      "Ben Cabango",
      5,
      "ZAG",
      26,
      "País de Gales"
    ],
    [
      "Jenson Seelt",
      3,
      "LE",
      23,
      "Holanda"
    ],
    [
      "Stephen Welsh",
      23,
      "LD",
      26,
      "Escócia"
    ],
    [
      "Jay Fulton",
      4,
      "VOL",
      32,
      "Escócia"
    ],
    [
      "Marko Stamenic",
      6,
      "MC",
      24,
      "Nova Zelândia"
    ],
    [
      "Melker Widell",
      7,
      "MEI",
      24,
      "Suécia"
    ],
    [
      "Gonçalo Franco",
      17,
      "MC",
      26,
      "Portugal"
    ],
    [
      "Elijah Just",
      8,
      "ATA",
      26,
      "Nova Zelândia"
    ],
    [
      "Eom Ji-Sung",
      10,
      "PE",
      24,
      "Coreia do Sul"
    ],
    [
      "Zan Vipotnik",
      9,
      "PD",
      24,
      "Eslovênia"
    ],
    [
      "Jeremy Monga",
      12,
      "ATA",
      17,
      "Inglaterra"
    ]
  ],
  "sheffield_utd": [
    [
      "Michael Cooper",
      1,
      "GOL",
      27,
      "Inglaterra"
    ],
    [
      "Adam Rhys Davies",
      17,
      "GOL",
      34,
      "País de Gales"
    ],
    [
      "Matt Doherty",
      2,
      "ZAG",
      34,
      "Republic of Ireland"
    ],
    [
      "Japhet Tanganga",
      5,
      "ZAG",
      27,
      "Inglaterra"
    ],
    [
      "Sam McCallum",
      3,
      "LE",
      26,
      "Inglaterra"
    ],
    [
      "Harrison Burrows",
      14,
      "LD",
      24,
      "Inglaterra"
    ],
    [
      "Joe Rothwell",
      7,
      "VOL",
      31,
      "Inglaterra"
    ],
    [
      "Hamza Choudhury",
      8,
      "MC",
      29,
      "Bangladesh"
    ],
    [
      "Oliver Arblaster",
      4,
      "MEI",
      22,
      "Inglaterra"
    ],
    [
      "Romelle Donovan",
      11,
      "MC",
      20,
      "Inglaterra"
    ],
    [
      "Thomas Cannon",
      9,
      "ATA",
      24,
      "Inglaterra"
    ],
    [
      "Tyrese Campbell",
      23,
      "PE",
      27,
      "Inglaterra"
    ],
    [
      "Ben Brereton Díaz",
      22,
      "PD",
      27,
      "Chile"
    ],
    [
      "Tahith Chong",
      19,
      "ATA",
      27,
      "Curaçao"
    ]
  ],
  "west_brom": [
    [
      "Max O'Leary",
      1,
      "GOL",
      30,
      "Inglaterra"
    ],
    [
      "Matt Ingram",
      13,
      "GOL",
      33,
      "Inglaterra"
    ],
    [
      "George Campbell",
      6,
      "ZAG",
      25,
      "EUA"
    ],
    [
      "Callum Styles",
      4,
      "ZAG",
      26,
      "Hungria"
    ],
    [
      "Chris Mepham",
      2,
      "LE",
      29,
      "País de Gales"
    ],
    [
      "Nathaniel Phillips",
      3,
      "LD",
      29,
      "Inglaterra"
    ],
    [
      "Jayson Molumby",
      8,
      "VOL",
      27,
      "Republic of Ireland"
    ],
    [
      "Felix Horn Myhre",
      7,
      "MC",
      27,
      "Noruega"
    ],
    [
      "Ousmane Diakite",
      17,
      "MEI",
      26,
      "Mali"
    ],
    [
      "Toby Collyer",
      15,
      "MC",
      22,
      "Inglaterra"
    ],
    [
      "Michael Johnston",
      10,
      "ATA",
      27,
      "Republic of Ireland"
    ],
    [
      "Jimmy Morgan",
      11,
      "PE",
      20,
      "Inglaterra"
    ],
    [
      "Barney Stewart",
      9,
      "PD",
      22,
      "Escócia"
    ],
    [
      "Aune Heggebo",
      19,
      "ATA",
      25,
      "Noruega"
    ]
  ],
  "alaves": [
    [
      "Antonio Sivera",
      1,
      "GOL",
      30,
      "Espanha"
    ],
    [
      "Adrián Rodríguez",
      13,
      "GOL",
      26,
      "Argentina"
    ],
    [
      "Facundo Garcés",
      5,
      "ZAG",
      27,
      "Malaysia"
    ],
    [
      "Nicolás Valentini",
      2,
      "ZAG",
      25,
      "Argentina"
    ],
    [
      "Ángel Pérez",
      7,
      "LE",
      24,
      "Espanha"
    ],
    [
      "Youssef Lekhedim",
      3,
      "LD",
      21,
      "Marrocos"
    ],
    [
      "Ville Koski",
      16,
      "ZAG",
      24,
      "Finlândia"
    ],
    [
      "Denis Suárez",
      4,
      "VOL",
      32,
      "Espanha"
    ],
    [
      "Carles Aleñá",
      10,
      "MC",
      28,
      "Espanha"
    ],
    [
      "Ander Guevara",
      6,
      "MEI",
      29,
      "Espanha"
    ],
    [
      "Antonio Blanco",
      8,
      "MC",
      26,
      "Espanha"
    ],
    [
      "Pablo Ibáñez",
      19,
      "VOL",
      28,
      "Espanha"
    ],
    [
      "Toni Martínez",
      11,
      "ATA",
      29,
      "Espanha"
    ],
    [
      "Mariano Díaz",
      9,
      "PE",
      33,
      "Dominican Republic"
    ],
    [
      "Miguel Rodríguez",
      22,
      "PD",
      23,
      "Espanha"
    ],
    [
      "Lucas Boyé",
      15,
      "ATA",
      30,
      "Argentina"
    ]
  ],
  "west_ham": [
    [
      "Mads Hermansen",
      1,
      "GOL",
      26,
      "Dinamarca"
    ],
    [
      "Alphonse Areola",
      23,
      "GOL",
      33,
      "França"
    ],
    [
      "Morato",
      5,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Max Kilman",
      3,
      "ZAG",
      29,
      "Inglaterra"
    ],
    [
      "Kyle Walker-Peters",
      2,
      "LE",
      29,
      "Inglaterra"
    ],
    [
      "Konstantinos Mavropanos",
      15,
      "LD",
      29,
      "Grécia"
    ],
    [
      "Edson Álvarez",
      4,
      "VOL",
      29,
      "México"
    ],
    [
      "Arne Engels",
      7,
      "MC",
      23,
      "Bélgica"
    ],
    [
      "Keiber Lamadrid",
      21,
      "MEI",
      23,
      "Venezuela"
    ],
    [
      "Divine Mukasa",
      14,
      "MC",
      19,
      "Inglaterra"
    ],
    [
      "Joël Piroe",
      9,
      "ATA",
      27,
      "Suriname"
    ],
    [
      "Valentín Castellanos",
      11,
      "PE",
      28,
      "Argentina"
    ],
    [
      "Manor Solomon",
      10,
      "PD",
      27,
      "Israel"
    ],
    [
      "Maxwel Cornet",
      22,
      "ATA",
      30,
      "Costa do Marfim"
    ]
  ],
  "wolves": [
    [
      "José Sá",
      1,
      "GOL",
      33,
      "Portugal"
    ],
    [
      "João Virgínia",
      13,
      "GOL",
      27,
      "Portugal"
    ],
    [
      "Hugo Bueno",
      3,
      "ZAG",
      24,
      "Espanha"
    ],
    [
      "Yerson Mosquera",
      15,
      "ZAG",
      25,
      "Colômbia"
    ],
    [
      "Toti Gomes",
      24,
      "LE",
      27,
      "Portugal"
    ],
    [
      "Kieran Trippier",
      2,
      "LD",
      36,
      "Inglaterra"
    ],
    [
      "Jordan James",
      8,
      "VOL",
      22,
      "País de Gales"
    ],
    [
      "Marshall Munetsi",
      5,
      "MC",
      30,
      "Zimbabwe"
    ],
    [
      "André",
      7,
      "MEI",
      25,
      "Brasil"
    ],
    [
      "Boubacar Traoré",
      12,
      "MC",
      25,
      "Mali"
    ],
    [
      "Bertrand Traoré",
      11,
      "ATA",
      31,
      "Burkina Faso"
    ],
    [
      "Adam Armstrong",
      10,
      "PE",
      29,
      "Inglaterra"
    ],
    [
      "Tawanda Chirewa",
      23,
      "PD",
      23,
      "Zimbabwe"
    ],
    [
      "Rafiki Said",
      19,
      "ATA",
      26,
      "Inglaterra"
    ]
  ],
  "celta_vigo": [
    [
      "Altay Bayindir",
      1,
      "GOL",
      28,
      "Turquia"
    ],
    [
      "Andrei Radu",
      13,
      "GOL",
      29,
      "Romênia"
    ],
    [
      "Abdoulaye Faye",
      4,
      "ZAG",
      22,
      "Senegal"
    ],
    [
      "Carl Starfelt",
      2,
      "ZAG",
      31,
      "Suécia"
    ],
    [
      "Sergio Carreira",
      5,
      "LE",
      26,
      "Espanha"
    ],
    [
      "Javi Galán",
      22,
      "LD",
      32,
      "Espanha"
    ],
    [
      "Sebastián Cáceres",
      21,
      "ZAG",
      27,
      "Uruguai"
    ],
    [
      "Ilaix Moriba",
      6,
      "VOL",
      23,
      "Guiné"
    ],
    [
      "Miguel Román",
      8,
      "MC",
      24,
      "Espanha"
    ],
    [
      "Hugo Álvarez",
      23,
      "MEI",
      23,
      "Espanha"
    ],
    [
      "Aleix Febas",
      14,
      "MC",
      30,
      "Espanha"
    ],
    [
      "Andrés Antañón",
      28,
      "VOL",
      19,
      "Espanha"
    ],
    [
      "Pablo Durán",
      11,
      "ATA",
      25,
      "Espanha"
    ],
    [
      "Borja Iglesias",
      7,
      "PE",
      33,
      "Espanha"
    ],
    [
      "Ferran Jutglà",
      9,
      "PD",
      27,
      "Espanha"
    ],
    [
      "Couhaib Driouech",
      24,
      "ATA",
      24,
      "Marrocos"
    ]
  ],
  "deportivo": [
    [
      "Germán Parreño",
      1,
      "GOL",
      33,
      "Espanha"
    ],
    [
      "Álvaro Fernández",
      25,
      "GOL",
      28,
      "Espanha"
    ],
    [
      "Arnau Comas",
      3,
      "ZAG",
      26,
      "Espanha"
    ],
    [
      "Adrià Altimira",
      2,
      "ZAG",
      25,
      "Espanha"
    ],
    [
      "Lucas Noubi",
      4,
      "LE",
      21,
      "Bélgica"
    ],
    [
      "Dani Barcia",
      5,
      "LD",
      23,
      "Espanha"
    ],
    [
      "José María Giménez",
      20,
      "ZAG",
      31,
      "Uruguai"
    ],
    [
      "Diego Villares",
      8,
      "VOL",
      30,
      "Espanha"
    ],
    [
      "Marc Casadó",
      6,
      "MC",
      23,
      "Espanha"
    ],
    [
      "Riki Rodríguez",
      14,
      "MEI",
      29,
      "Espanha"
    ],
    [
      "Mario Soriano Carreno",
      21,
      "MC",
      24,
      "Espanha"
    ],
    [
      "Lorenzo Amatucci",
      16,
      "VOL",
      22,
      "Itália"
    ],
    [
      "Zakaria Eddahchouri",
      9,
      "ATA",
      26,
      "Holanda"
    ],
    [
      "Yeremay Hernández",
      10,
      "PE",
      24,
      "Espanha"
    ],
    [
      "David Mella",
      11,
      "PD",
      21,
      "Espanha"
    ],
    [
      "Adama Traoré",
      24,
      "ATA",
      30,
      "Espanha"
    ]
  ],
  "athletic": [
    [
      "Unai Simón",
      1,
      "GOL",
      29,
      "Espanha"
    ],
    [
      "Álex Padilla",
      13,
      "GOL",
      23,
      "México"
    ],
    [
      "Yeray",
      5,
      "ZAG",
      31,
      "Espanha"
    ],
    [
      "Dani Vivian",
      3,
      "ZAG",
      27,
      "Espanha"
    ],
    [
      "Aitor Paredes",
      4,
      "LE",
      26,
      "Espanha"
    ],
    [
      "Aymeric Laporte",
      14,
      "LD",
      32,
      "Espanha"
    ],
    [
      "Jesús Areso",
      12,
      "ZAG",
      27,
      "Espanha"
    ],
    [
      "Oihan Sancet",
      8,
      "VOL",
      26,
      "Espanha"
    ],
    [
      "Beñat Prados",
      6,
      "MC",
      25,
      "Espanha"
    ],
    [
      "Iñigo Ruiz de Galarreta",
      16,
      "MEI",
      33,
      "Espanha"
    ],
    [
      "Robert Navarro",
      23,
      "MC",
      24,
      "Espanha"
    ],
    [
      "Mikel Jauregizar",
      18,
      "VOL",
      23,
      "Espanha"
    ],
    [
      "Álex Berenguer",
      7,
      "ATA",
      31,
      "Espanha"
    ],
    [
      "Iñaki Williams",
      9,
      "PE",
      32,
      "Gana"
    ],
    [
      "Gorka Guruzeta",
      11,
      "PD",
      30,
      "Espanha"
    ],
    [
      "Nico Williams",
      10,
      "ATA",
      24,
      "Espanha"
    ]
  ],
  "wrexham": [
    [
      "Danny Ward",
      21,
      "GOL",
      33,
      "País de Gales"
    ],
    [
      "Callum Burton",
      25,
      "GOL",
      30,
      "Inglaterra"
    ],
    [
      "Dominic Hyam",
      5,
      "ZAG",
      31,
      "Escócia"
    ],
    [
      "Joe Worrall",
      6,
      "ZAG",
      29,
      "Inglaterra"
    ],
    [
      "Max Cleworth",
      4,
      "LE",
      24,
      "Inglaterra"
    ],
    [
      "Callum Doyle",
      2,
      "LD",
      23,
      "Inglaterra"
    ],
    [
      "Josh Windass",
      10,
      "VOL",
      32,
      "Inglaterra"
    ],
    [
      "Benjamin Whiteman",
      8,
      "MC",
      30,
      "Inglaterra"
    ],
    [
      "Ben Sheaf",
      18,
      "MEI",
      28,
      "Inglaterra"
    ],
    [
      "George Dobson",
      15,
      "MC",
      29,
      "Inglaterra"
    ],
    [
      "Bailey Cadamarteri",
      11,
      "ATA",
      21,
      "Jamaica"
    ],
    [
      "Kieffer Moore",
      19,
      "PE",
      34,
      "País de Gales"
    ],
    [
      "Nathan Broadhead",
      33,
      "PD",
      28,
      "País de Gales"
    ],
    [
      "Sam Smith",
      28,
      "ATA",
      28,
      "Inglaterra"
    ]
  ],
  "rayo": [
    [
      "Daniel Cárdenas",
      1,
      "GOL",
      29,
      "Espanha"
    ],
    [
      "Augusto Batalla",
      13,
      "GOL",
      30,
      "Argentina"
    ],
    [
      "Luiz Felipe",
      5,
      "ZAG",
      29,
      "Itália"
    ],
    [
      "Marash Kumbulla",
      3,
      "ZAG",
      26,
      "Albânia"
    ],
    [
      "Andrei Ratiu",
      2,
      "LE",
      28,
      "Romênia"
    ],
    [
      "Iván Balliu",
      20,
      "LD",
      34,
      "Albânia"
    ],
    [
      "Mujaid Sadick",
      15,
      "ZAG",
      26,
      "Espanha"
    ],
    [
      "Unai López",
      8,
      "VOL",
      31,
      "Espanha"
    ],
    [
      "Pedro Díaz",
      4,
      "MC",
      28,
      "Espanha"
    ],
    [
      "Isi Palazón",
      7,
      "MEI",
      32,
      "Espanha"
    ],
    [
      "Randy Nteka",
      11,
      "MC",
      29,
      "Angola"
    ],
    [
      "Pathé Ciss",
      6,
      "VOL",
      32,
      "Senegal"
    ],
    [
      "Sergio Camello",
      10,
      "ATA",
      25,
      "Espanha"
    ],
    [
      "Alexandre Alemão",
      9,
      "PE",
      28,
      "Brasil"
    ],
    [
      "Jorge de Frutos",
      19,
      "PD",
      29,
      "Espanha"
    ],
    [
      "Giorgi Tsitaishvili",
      14,
      "ATA",
      26,
      "Geórgia"
    ]
  ],
  "malaga": [
    [
      "Alfonso Herrero",
      1,
      "GOL",
      32,
      "Espanha"
    ],
    [
      "Carlos López",
      13,
      "GOL",
      22,
      "Espanha"
    ],
    [
      "Einar Galilea",
      4,
      "ZAG",
      32,
      "Espanha"
    ],
    [
      "Álex Pastor",
      5,
      "ZAG",
      27,
      "Espanha"
    ],
    [
      "Carlos Puga",
      3,
      "LE",
      26,
      "Espanha"
    ],
    [
      "José Salinas",
      12,
      "LD",
      26,
      "Espanha"
    ],
    [
      "Fernando Calero",
      20,
      "ZAG",
      31,
      "Espanha"
    ],
    [
      "Jens Cajuste",
      2,
      "VOL",
      27,
      "Suécia"
    ],
    [
      "Ramón Enríquez",
      6,
      "MC",
      25,
      "Espanha"
    ],
    [
      "Carlos Dotor",
      8,
      "MEI",
      25,
      "Espanha"
    ],
    [
      "Juan Cruz",
      19,
      "MC",
      26,
      "Espanha"
    ],
    [
      "Pablo Martínez",
      18,
      "VOL",
      28,
      "Espanha"
    ],
    [
      "Joaquín Muñoz",
      11,
      "ATA",
      27,
      "Espanha"
    ],
    [
      "David Larrubia",
      10,
      "PE",
      24,
      "Espanha"
    ],
    [
      "Haitam Abaida",
      7,
      "PD",
      24,
      "Marrocos"
    ],
    [
      "Chupete",
      9,
      "ATA",
      22,
      "Espanha"
    ]
  ],
  "osasuna": [
    [
      "Sergio Herrera",
      1,
      "GOL",
      33,
      "Espanha"
    ],
    [
      "Aitor Fernández",
      13,
      "GOL",
      35,
      "Espanha"
    ],
    [
      "Jorge Herrando",
      5,
      "ZAG",
      25,
      "Espanha"
    ],
    [
      "Diego Rico",
      15,
      "ZAG",
      33,
      "Espanha"
    ],
    [
      "Valentin Rosier",
      19,
      "LE",
      30,
      "França"
    ],
    [
      "Alejandro Catena",
      24,
      "LD",
      32,
      "Espanha"
    ],
    [
      "Abel Bretones",
      23,
      "ZAG",
      26,
      "Espanha"
    ],
    [
      "Lucas Torró",
      6,
      "VOL",
      32,
      "Espanha"
    ],
    [
      "Jon Moncayola",
      7,
      "MC",
      28,
      "Espanha"
    ],
    [
      "Aimar Oroz",
      10,
      "MEI",
      25,
      "Espanha"
    ],
    [
      "Iker Muñoz",
      8,
      "MC",
      24,
      "Espanha"
    ],
    [
      "Rubén García",
      14,
      "VOL",
      33,
      "Espanha"
    ],
    [
      "Enrique Barja",
      11,
      "ATA",
      29,
      "Espanha"
    ],
    [
      "Raúl García",
      9,
      "PE",
      26,
      "Espanha"
    ],
    [
      "Moi Gómez",
      16,
      "PD",
      32,
      "Espanha"
    ],
    [
      "Romain Del Castillo",
      20,
      "ATA",
      30,
      "França"
    ]
  ],
  "getafe": [
    [
      "Jirí Letácek",
      1,
      "GOL",
      27,
      "Czechia"
    ],
    [
      "David Soria",
      13,
      "GOL",
      33,
      "Espanha"
    ],
    [
      "Djené",
      2,
      "ZAG",
      34,
      "Togo"
    ],
    [
      "Abdel Abqar",
      5,
      "ZAG",
      27,
      "Marrocos"
    ],
    [
      "Saba Sazonov",
      4,
      "LE",
      24,
      "Geórgia"
    ],
    [
      "Davinchi",
      3,
      "LD",
      19,
      "Espanha"
    ],
    [
      "Dani Carvajal",
      14,
      "ZAG",
      34,
      "Espanha"
    ],
    [
      "Ramón Terrats",
      11,
      "VOL",
      26,
      "Espanha"
    ],
    [
      "Mario Martín",
      6,
      "MC",
      22,
      "Espanha"
    ],
    [
      "Orel Mangala",
      23,
      "MEI",
      28,
      "Bélgica"
    ],
    [
      "Francho Serrano",
      16,
      "MC",
      25,
      "Espanha"
    ],
    [
      "Christantus Uche",
      18,
      "VOL",
      23,
      "Nigéria"
    ],
    [
      "Juanmi",
      7,
      "ATA",
      33,
      "Espanha"
    ],
    [
      "Borja Mayoral",
      9,
      "PE",
      29,
      "Espanha"
    ],
    [
      "Martín Satriano",
      10,
      "PD",
      25,
      "Uruguai"
    ],
    [
      "Enes Ünal",
      19,
      "ATA",
      29,
      "Turquia"
    ]
  ],
  "elche": [
    [
      "Alejandro Iturbe",
      13,
      "GOL",
      23,
      "Espanha"
    ],
    [
      "Matías Dituro",
      1,
      "GOL",
      39,
      "Argentina"
    ],
    [
      "Bambo Diaby",
      4,
      "ZAG",
      29,
      "Espanha"
    ],
    [
      "Roy Revivo",
      3,
      "ZAG",
      23,
      "Israel"
    ],
    [
      "Buba Sangaré",
      2,
      "LE",
      19,
      "Espanha"
    ],
    [
      "Víctor Chust",
      23,
      "LD",
      26,
      "Espanha"
    ],
    [
      "Kevin Lomónaco",
      15,
      "ZAG",
      24,
      "Argentina"
    ],
    [
      "Marc Aguado",
      8,
      "VOL",
      26,
      "Espanha"
    ],
    [
      "Federico Redondo",
      5,
      "MC",
      23,
      "Argentina"
    ],
    [
      "Facundo Buonanotte",
      10,
      "MEI",
      22,
      "Argentina"
    ],
    [
      "Thomas Lemar",
      18,
      "MC",
      31,
      "França"
    ],
    [
      "Gonzalo Villar",
      12,
      "VOL",
      28,
      "Espanha"
    ],
    [
      "Ezequiel Ponce",
      9,
      "ATA",
      29,
      "Argentina"
    ],
    [
      "Germán Valera",
      11,
      "PE",
      24,
      "Espanha"
    ],
    [
      "Yago Alonso",
      7,
      "PD",
      23,
      "Espanha"
    ],
    [
      "Grady Diangana",
      19,
      "ATA",
      28,
      "Congo DR"
    ]
  ],
  "racing_esp": [
    [
      "Simon Eriksson",
      1,
      "GOL",
      20,
      "Suécia"
    ],
    [
      "Julen Agirrezabala",
      13,
      "GOL",
      26,
      "Espanha"
    ],
    [
      "Aarón Martín",
      3,
      "ZAG",
      29,
      "Espanha"
    ],
    [
      "Manu",
      4,
      "ZAG",
      28,
      "Espanha"
    ],
    [
      "Pablo Ramon",
      5,
      "LE",
      25,
      "Espanha"
    ],
    [
      "Alvaro Mantilla",
      2,
      "LD",
      26,
      "Espanha"
    ],
    [
      "Jorge Salinas",
      17,
      "ZAG",
      19,
      "Espanha"
    ],
    [
      "Íñigo Sainz",
      6,
      "VOL",
      28,
      "Espanha"
    ],
    [
      "André Almeida",
      8,
      "MC",
      26,
      "Portugal"
    ],
    [
      "Matteo Prati",
      18,
      "MEI",
      23,
      "Itália"
    ],
    [
      "Iván Martín",
      23,
      "MC",
      27,
      "Espanha"
    ],
    [
      "Maguette Gueye",
      14,
      "VOL",
      24,
      "Senegal"
    ],
    [
      "Andrés Martín",
      11,
      "ATA",
      27,
      "Espanha"
    ],
    [
      "Iñigo Vicente",
      10,
      "PE",
      28,
      "Espanha"
    ],
    [
      "Giorgi Guliashvili",
      7,
      "PD",
      25,
      "Geórgia"
    ],
    [
      "Juan Carlos Arana",
      9,
      "ATA",
      26,
      "Espanha"
    ]
  ],
  "espanyol": [
    [
      "Ángel Fortuño",
      1,
      "GOL",
      25,
      "Espanha"
    ],
    [
      "Marko Dmitrovic",
      13,
      "GOL",
      34,
      "Sérvia"
    ],
    [
      "Andoni Gorosabel",
      2,
      "ZAG",
      30,
      "Espanha"
    ],
    [
      "Clemens Riedel",
      5,
      "ZAG",
      23,
      "Alemanha"
    ],
    [
      "Quilindschy Hartman",
      3,
      "LE",
      25,
      "Holanda"
    ],
    [
      "Unai Núñez",
      14,
      "LD",
      29,
      "Espanha"
    ],
    [
      "Vanja Drkusic",
      16,
      "ZAG",
      27,
      "Eslovênia"
    ],
    [
      "Pere Milla",
      11,
      "VOL",
      34,
      "Espanha"
    ],
    [
      "Edu Expósito",
      8,
      "MC",
      30,
      "Espanha"
    ],
    [
      "Pol Lozano",
      10,
      "MEI",
      27,
      "Espanha"
    ],
    [
      "Urko Gonzalez",
      4,
      "MC",
      25,
      "Espanha"
    ],
    [
      "Cala",
      22,
      "VOL",
      26,
      "Espanha"
    ],
    [
      "Javier Puado",
      7,
      "ATA",
      28,
      "Espanha"
    ],
    [
      "Roberto Fernández",
      9,
      "PE",
      24,
      "Espanha"
    ],
    [
      "Tyrhys Dolan",
      24,
      "PD",
      25,
      "Inglaterra"
    ],
    [
      "Jofre Carreras",
      17,
      "ATA",
      25,
      "Espanha"
    ]
  ],
  "levante": [
    [
      "Pablo Cuñat",
      1,
      "GOL",
      24,
      "Espanha"
    ],
    [
      "Mathew Ryan",
      13,
      "GOL",
      34,
      "Austrália"
    ],
    [
      "Adrián de la Fuente",
      4,
      "ZAG",
      27,
      "Espanha"
    ],
    [
      "Ifeanyi Ndukwe",
      3,
      "ZAG",
      18,
      "Áustria"
    ],
    [
      "Jeremy Toljan",
      22,
      "LE",
      32,
      "Alemanha"
    ],
    [
      "Víctor García",
      17,
      "LD",
      29,
      "Espanha"
    ],
    [
      "Manu Sánchez",
      23,
      "ZAG",
      26,
      "Espanha"
    ],
    [
      "Roger Brugué",
      7,
      "VOL",
      30,
      "Espanha"
    ],
    [
      "Jon Ander Olasagasti",
      8,
      "MC",
      26,
      "Espanha"
    ],
    [
      "Hugo Sotelo",
      5,
      "MEI",
      23,
      "Espanha"
    ],
    [
      "Dani Requena",
      6,
      "MC",
      22,
      "Espanha"
    ],
    [
      "Orio Rey",
      20,
      "VOL",
      28,
      "Espanha"
    ],
    [
      "Iván Romero",
      9,
      "ATA",
      25,
      "Espanha"
    ],
    [
      "Petar Ratkov",
      10,
      "PE",
      23,
      "Sérvia"
    ],
    [
      "Yanis Kasonga Musuayi",
      11,
      "PD",
      24,
      "Espanha"
    ],
    [
      "Thiago Fernández",
      24,
      "ATA",
      22,
      "Argentina"
    ]
  ],
  "sevilla": [
    [
      "Odisseas Vlachodimos",
      1,
      "GOL",
      32,
      "Grécia"
    ],
    [
      "Fran González",
      13,
      "GOL",
      21,
      "Espanha"
    ],
    [
      "Juan Iglesias",
      2,
      "ZAG",
      28,
      "Espanha"
    ],
    [
      "Andrés Castrín",
      5,
      "ZAG",
      23,
      "Espanha"
    ],
    [
      "Enrique Salas",
      4,
      "LE",
      24,
      "Espanha"
    ],
    [
      "Julio Díaz",
      3,
      "LD",
      21,
      "Espanha"
    ],
    [
      "Marcão",
      23,
      "ZAG",
      30,
      "Brasil"
    ],
    [
      "Giorgi Kochorashvili",
      8,
      "VOL",
      27,
      "Geórgia"
    ],
    [
      "Rubén Vargas",
      11,
      "MC",
      28,
      "Suíça"
    ],
    [
      "Lucien Agoumé",
      6,
      "MEI",
      24,
      "França"
    ],
    [
      "Jon Guridi",
      18,
      "MC",
      31,
      "Espanha"
    ],
    [
      "Youssouf Fofana",
      24,
      "VOL",
      27,
      "França"
    ],
    [
      "Alfonso González",
      7,
      "ATA",
      27,
      "Espanha"
    ],
    [
      "Robbie Ure",
      9,
      "PE",
      22,
      "Escócia"
    ],
    [
      "Peque",
      10,
      "PD",
      24,
      "Espanha"
    ],
    [
      "Chidera Ejuke",
      21,
      "ATA",
      28,
      "Nigéria"
    ]
  ],
  "real_sociedad": [
    [
      "Álex Remiro",
      1,
      "GOL",
      31,
      "Espanha"
    ],
    [
      "Unai Marrero",
      13,
      "GOL",
      25,
      "Espanha"
    ],
    [
      "Igor Zubeldia",
      5,
      "ZAG",
      29,
      "Espanha"
    ],
    [
      "Aihen Muñoz",
      3,
      "ZAG",
      29,
      "Espanha"
    ],
    [
      "Jon Aramburu",
      2,
      "LE",
      24,
      "Venezuela"
    ],
    [
      "Jon Martín",
      6,
      "LD",
      20,
      "Espanha"
    ],
    [
      "Álvaro Odriozola",
      20,
      "ZAG",
      31,
      "Espanha"
    ],
    [
      "Beñat Turrientes",
      8,
      "VOL",
      24,
      "Espanha"
    ],
    [
      "Jon Gorrotxategi",
      4,
      "MC",
      24,
      "Espanha"
    ],
    [
      "Carlos Soler",
      18,
      "MEI",
      29,
      "Espanha"
    ],
    [
      "Yangel Herrera",
      21,
      "MC",
      28,
      "Venezuela"
    ],
    [
      "Luka Sucic",
      24,
      "VOL",
      24,
      "Croácia"
    ],
    [
      "Gonçalo Guedes",
      11,
      "ATA",
      30,
      "Portugal"
    ],
    [
      "Mikel Oyarzabal",
      10,
      "PE",
      29,
      "Espanha"
    ],
    [
      "Ander Barrenetxea",
      7,
      "PD",
      25,
      "Espanha"
    ],
    [
      "Orri Óskarsson",
      9,
      "ATA",
      22,
      "Islândia"
    ]
  ],
  "albacete": [
    [
      "Carlos Marín",
      1,
      "GOL",
      29,
      "Espanha"
    ],
    [
      "Diego Mariño",
      13,
      "GOL",
      36,
      "Espanha"
    ],
    [
      "Javier Moreno",
      5,
      "ZAG",
      26,
      "Espanha"
    ],
    [
      "Lorenzo Aguado",
      2,
      "ZAG",
      24,
      "Espanha"
    ],
    [
      "Jesús Vallejo",
      24,
      "LE",
      29,
      "Espanha"
    ],
    [
      "Lluis López",
      22,
      "LD",
      29,
      "Espanha"
    ],
    [
      "Agus Medina",
      4,
      "VOL",
      32,
      "Espanha"
    ],
    [
      "Antonio Pacheco Ruiz",
      6,
      "MC",
      24,
      "Espanha"
    ],
    [
      "Javi Villar",
      8,
      "MEI",
      23,
      "Espanha"
    ],
    [
      "Victor San Bartolomé",
      14,
      "MC",
      27,
      "Espanha"
    ],
    [
      "Antonio Puertas",
      7,
      "ATA",
      34,
      "Espanha"
    ],
    [
      "Mario Soberón",
      9,
      "PE",
      29,
      "Espanha"
    ],
    [
      "Roberto González",
      10,
      "PD",
      25,
      "Espanha"
    ],
    [
      "Víctor Valverde Da Silva",
      11,
      "ATA",
      25,
      "Espanha"
    ]
  ],
  "almeria": [
    [
      "Andrés Fernández",
      1,
      "GOL",
      40,
      "Espanha"
    ],
    [
      "Fernando Martínez",
      13,
      "GOL",
      36,
      "Espanha"
    ],
    [
      "Álex Muñoz",
      3,
      "ZAG",
      32,
      "Espanha"
    ],
    [
      "Marcos Luna Marcos Ruiz",
      2,
      "ZAG",
      23,
      "Espanha"
    ],
    [
      "Rodrigo Ely",
      19,
      "LE",
      33,
      "Brasil"
    ],
    [
      "Chumi",
      21,
      "LD",
      27,
      "Espanha"
    ],
    [
      "Mikel Vesga",
      6,
      "VOL",
      33,
      "Espanha"
    ],
    [
      "Nicolás Melamed",
      10,
      "MC",
      25,
      "Espanha"
    ],
    [
      "Sergio Arribas",
      11,
      "MEI",
      25,
      "Espanha"
    ],
    [
      "Guilherme Borges Guedes",
      8,
      "MC",
      24,
      "Portugal"
    ],
    [
      "Jon Morcillo",
      7,
      "ATA",
      28,
      "Espanha"
    ],
    [
      "Thalys",
      9,
      "PE",
      21,
      "Brasil"
    ],
    [
      "Léo Baptistão",
      12,
      "PD",
      34,
      "Brasil"
    ],
    [
      "Adri Embarba",
      23,
      "ATA",
      34,
      "Espanha"
    ]
  ],
  "betis": [
    [
      "Álvaro Valles",
      1,
      "GOL",
      29,
      "Espanha"
    ],
    [
      "Diego Conde",
      13,
      "GOL",
      28,
      "Espanha"
    ],
    [
      "Héctor Bellerín",
      2,
      "ZAG",
      31,
      "Espanha"
    ],
    [
      "Diego Llorente",
      3,
      "ZAG",
      33,
      "Espanha"
    ],
    [
      "Fran García",
      11,
      "LE",
      27,
      "Espanha"
    ],
    [
      "Natan",
      4,
      "LD",
      25,
      "Brasil"
    ],
    [
      "Junior Firpo",
      23,
      "ZAG",
      30,
      "Dominican Republic"
    ],
    [
      "Pablo Fornals",
      8,
      "VOL",
      30,
      "Espanha"
    ],
    [
      "Facundo Bernal",
      6,
      "MC",
      23,
      "Uruguai"
    ],
    [
      "Rodrigo Riquelme",
      17,
      "MEI",
      26,
      "Espanha"
    ],
    [
      "Isco",
      22,
      "MC",
      34,
      "Espanha"
    ],
    [
      "Dani Ceballos",
      25,
      "VOL",
      30,
      "Espanha"
    ],
    [
      "Antony",
      7,
      "ATA",
      26,
      "Brasil"
    ],
    [
      "Abde Ezzalzouli",
      10,
      "PE",
      25,
      "Marrocos"
    ],
    [
      "Cucho Hernández",
      9,
      "PD",
      27,
      "Colômbia"
    ],
    [
      "Aitor Ruibal",
      24,
      "ATA",
      30,
      "Espanha"
    ]
  ],
  "villarreal": [
    [
      "Luiz Júnior",
      1,
      "GOL",
      25,
      "Brasil"
    ],
    [
      "Rubén Gómez",
      13,
      "GOL",
      24,
      "Espanha"
    ],
    [
      "Juan Foyth",
      8,
      "ZAG",
      28,
      "Argentina"
    ],
    [
      "Alex Freeman",
      3,
      "ZAG",
      22,
      "EUA"
    ],
    [
      "Logan Costa",
      2,
      "LE",
      25,
      "Cape Verde Islands"
    ],
    [
      "Pau Navarro",
      6,
      "LD",
      21,
      "Espanha"
    ],
    [
      "Carlos Romero",
      20,
      "ZAG",
      25,
      "Espanha"
    ],
    [
      "Alberto Moleiro",
      10,
      "VOL",
      23,
      "Espanha"
    ],
    [
      "Alassane Diatta",
      5,
      "MC",
      21,
      "Senegal"
    ],
    [
      "Santi Comesaña",
      14,
      "MEI",
      30,
      "Espanha"
    ],
    [
      "Pape Gueye",
      18,
      "MC",
      27,
      "Senegal"
    ],
    [
      "Nathan Saliba",
      24,
      "VOL",
      22,
      "Canadá"
    ],
    [
      "Gerard Moreno",
      7,
      "ATA",
      34,
      "Espanha"
    ],
    [
      "Georges Mikautadze",
      9,
      "PE",
      26,
      "Geórgia"
    ],
    [
      "Ilias Akhomach",
      11,
      "PD",
      22,
      "Marrocos"
    ],
    [
      "Ayoze Pérez",
      22,
      "ATA",
      33,
      "Espanha"
    ]
  ],
  "valencia": [
    [
      "Stole Dimitrievski",
      1,
      "GOL",
      33,
      "Macedônia do Norte"
    ],
    [
      "Cristian Rivero",
      13,
      "GOL",
      28,
      "Espanha"
    ],
    [
      "Mouctar Diakhaby",
      4,
      "ZAG",
      30,
      "Guiné"
    ],
    [
      "Copete",
      3,
      "ZAG",
      27,
      "Espanha"
    ],
    [
      "César Tárrega",
      5,
      "LE",
      24,
      "Espanha"
    ],
    [
      "Dimitri Foulquier",
      20,
      "LD",
      33,
      "Guadeloupe"
    ],
    [
      "José Gayà",
      14,
      "ZAG",
      31,
      "Espanha"
    ],
    [
      "Javi Guerra",
      8,
      "VOL",
      23,
      "Espanha"
    ],
    [
      "Guido Rodríguez",
      2,
      "MC",
      32,
      "Argentina"
    ],
    [
      "Harvey Elliott",
      10,
      "MEI",
      23,
      "Inglaterra"
    ],
    [
      "Pepelu",
      18,
      "MC",
      28,
      "Espanha"
    ],
    [
      "Aliou Dieng",
      15,
      "VOL",
      29,
      "Mali"
    ],
    [
      "Umar Sadiq",
      6,
      "ATA",
      29,
      "Nigéria"
    ],
    [
      "Arnaut Danjuma",
      7,
      "PE",
      29,
      "Holanda"
    ],
    [
      "Luis Rioja",
      11,
      "PD",
      33,
      "Espanha"
    ],
    [
      "Hugo Duro",
      9,
      "ATA",
      27,
      "Espanha"
    ]
  ],
  "burgos": [
    [
      "Bruno Alemán",
      1,
      "GOL",
      22,
      "Espanha"
    ],
    [
      "Ander Cantero",
      13,
      "GOL",
      31,
      "Espanha"
    ],
    [
      "Gregorio Sierra",
      8,
      "ZAG",
      33,
      "Espanha"
    ],
    [
      "Sergio González",
      6,
      "ZAG",
      29,
      "Espanha"
    ],
    [
      "Ignasi Vilarrasa",
      3,
      "LE",
      27,
      "Espanha"
    ],
    [
      "Álex Lizancos",
      2,
      "LD",
      23,
      "Espanha"
    ],
    [
      "Pablo Galdames",
      4,
      "VOL",
      30,
      "Chile"
    ],
    [
      "Kevin Appin",
      10,
      "MC",
      28,
      "Martinique"
    ],
    [
      "Marcelo Expósito",
      5,
      "MEI",
      23,
      "Espanha"
    ],
    [
      "Curro",
      16,
      "MC",
      30,
      "Espanha"
    ],
    [
      "Victor Mollejo",
      11,
      "ATA",
      25,
      "Espanha"
    ],
    [
      "Jon Karrikaburu",
      7,
      "PE",
      24,
      "Espanha"
    ],
    [
      "Alex Fores",
      9,
      "PD",
      25,
      "Espanha"
    ],
    [
      "Fermín García",
      21,
      "ATA",
      23,
      "Espanha"
    ]
  ],
  "cadiz": [
    [
      "David Gil",
      1,
      "GOL",
      32,
      "Espanha"
    ],
    [
      "Jokin Ezkieta",
      13,
      "GOL",
      30,
      "Espanha"
    ],
    [
      "Javier Castro",
      4,
      "ZAG",
      26,
      "Espanha"
    ],
    [
      "Beñat De Jesús",
      2,
      "ZAG",
      24,
      "Espanha"
    ],
    [
      "Sergio Arribas",
      3,
      "LE",
      23,
      "Espanha"
    ],
    [
      "Manuel Fernández",
      6,
      "LD",
      25,
      "Espanha"
    ],
    [
      "Javi Ontiveros",
      10,
      "VOL",
      29,
      "Espanha"
    ],
    [
      "Marc-Oliver Doué",
      5,
      "MC",
      26,
      "França"
    ],
    [
      "Jandro Orellana",
      18,
      "MEI",
      26,
      "Espanha"
    ],
    [
      "Aimen Moueffek",
      17,
      "MC",
      25,
      "Marrocos"
    ],
    [
      "Iuri Tabatadze",
      7,
      "ATA",
      27,
      "Geórgia"
    ],
    [
      "García Pascual",
      9,
      "PE",
      24,
      "Espanha"
    ],
    [
      "Efe Ugiagbe",
      8,
      "PD",
      22,
      "Nigéria"
    ],
    [
      "Urko Izeta",
      19,
      "ATA",
      27,
      "Espanha"
    ]
  ],
  "castellon": [
    [
      "Amir Saipi",
      1,
      "GOL",
      26,
      "Kosovo"
    ],
    [
      "Romain Matthys",
      13,
      "GOL",
      28,
      "Bélgica"
    ],
    [
      "Federico Ceccherini",
      11,
      "ZAG",
      34,
      "Itália"
    ],
    [
      "Alberto",
      5,
      "ZAG",
      34,
      "Espanha"
    ],
    [
      "Fabrizio Brignani",
      3,
      "LE",
      28,
      "Itália"
    ],
    [
      "Juanjo",
      2,
      "LD",
      32,
      "Espanha"
    ],
    [
      "Diego Hernández Barriuso",
      8,
      "VOL",
      31,
      "Espanha"
    ],
    [
      "Israel Suero",
      10,
      "MC",
      32,
      "Espanha"
    ],
    [
      "Matías Orozco",
      6,
      "MEI",
      19,
      "Colômbia"
    ],
    [
      "Francisco Castillo",
      17,
      "MC",
      29,
      "Espanha"
    ],
    [
      "Raúl Sánchez",
      7,
      "ATA",
      29,
      "Espanha"
    ],
    [
      "Ousmane Camara",
      9,
      "PE",
      25,
      "Guiné"
    ],
    [
      "Adam Jakobsen",
      16,
      "PD",
      27,
      "Dinamarca"
    ],
    [
      "David",
      24,
      "ATA",
      23,
      "Angola"
    ]
  ],
  "cd_sabadell": [
    [
      "Diego Fuoli",
      1,
      "GOL",
      29,
      "Espanha"
    ],
    [
      "Marc Vidal",
      25,
      "GOL",
      26,
      "Espanha"
    ],
    [
      "Edgar González",
      6,
      "ZAG",
      29,
      "Espanha"
    ],
    [
      "Pipa",
      2,
      "ZAG",
      28,
      "Espanha"
    ],
    [
      "Gerard Fornés",
      3,
      "LE",
      26,
      "Espanha"
    ],
    [
      "Miquel Codina",
      4,
      "LD",
      24,
      "Espanha"
    ],
    [
      "Pere Pons",
      8,
      "VOL",
      33,
      "Espanha"
    ],
    [
      "Arthur Bonaldo",
      5,
      "MC",
      30,
      "Brasil"
    ],
    [
      "Javi López",
      11,
      "MEI",
      25,
      "Espanha"
    ],
    [
      "Óscar Sanz",
      14,
      "MC",
      26,
      "Espanha"
    ],
    [
      "Nikolai Óbolo",
      9,
      "ATA",
      29,
      "Rússia"
    ],
    [
      "Ton Ripoll",
      7,
      "PE",
      28,
      "Espanha"
    ],
    [
      "Ángel Baena",
      10,
      "PD",
      26,
      "Espanha"
    ],
    [
      "Yanis Rahmani",
      19,
      "ATA",
      31,
      "França"
    ]
  ],
  "fc_andorra": [
    [
      "Nico Ratti",
      1,
      "GOL",
      33,
      "Argentina"
    ],
    [
      "Jesús Owono",
      25,
      "GOL",
      25,
      "Guiné Equatorial"
    ],
    [
      "Gael Alonso",
      4,
      "ZAG",
      24,
      "Espanha"
    ],
    [
      "Marc Bombardó",
      5,
      "ZAG",
      21,
      "Espanha"
    ],
    [
      "Lautaro Spatz",
      3,
      "LE",
      25,
      "Argentina"
    ],
    [
      "Juan Sebastian Serrano",
      2,
      "LD",
      24,
      "Espanha"
    ],
    [
      "Efe Akman",
      8,
      "VOL",
      20,
      "Turquia"
    ],
    [
      "Hugo Solozabal",
      6,
      "MC",
      23,
      "Espanha"
    ],
    [
      "Pau López",
      13,
      "MEI",
      31,
      "Espanha"
    ],
    [
      "Sergio Molina",
      14,
      "MC",
      30,
      "Espanha"
    ],
    [
      "Marc Domenech",
      10,
      "ATA",
      20,
      "Espanha"
    ],
    [
      "Lautaro De León",
      11,
      "PE",
      25,
      "Uruguai"
    ],
    [
      "Julian Rijkhoff",
      9,
      "PD",
      21,
      "Holanda"
    ],
    [
      "Enes Sali",
      12,
      "ATA",
      20,
      "Romênia"
    ]
  ],
  "ceuta": [
    [
      "Pedro López",
      1,
      "GOL",
      31,
      "Espanha"
    ],
    [
      "Guillermo",
      13,
      "GOL",
      31,
      "Espanha"
    ],
    [
      "Matos",
      3,
      "ZAG",
      31,
      "Espanha"
    ],
    [
      "Adrián Lapeña Ruíz",
      5,
      "ZAG",
      30,
      "Espanha"
    ],
    [
      "José Antonio Abad",
      2,
      "LE",
      30,
      "Espanha"
    ],
    [
      "Capa",
      4,
      "LD",
      28,
      "Espanha"
    ],
    [
      "Kuki Zalazar",
      8,
      "VOL",
      28,
      "Espanha"
    ],
    [
      "Cedric Teguia",
      11,
      "MC",
      25,
      "Espanha"
    ],
    [
      "Marino Illescas",
      10,
      "MEI",
      25,
      "Espanha"
    ],
    [
      "Yann Bodiger",
      14,
      "MC",
      31,
      "França"
    ],
    [
      "Alejandro Camacho",
      7,
      "ATA",
      18,
      "Bolívia"
    ],
    [
      "Jordi Escobar",
      9,
      "PE",
      24,
      "Espanha"
    ],
    [
      "Kialy Kone",
      22,
      "PD",
      29,
      "Espanha"
    ],
    [
      "Omar Sadik",
      29,
      "ATA",
      22,
      "Marrocos"
    ]
  ],
  "eldense": [
    [
      "Ramon Vila",
      1,
      "GOL",
      24,
      "Espanha"
    ],
    [
      "Juan Palomares",
      13,
      "GOL",
      26,
      "Espanha"
    ],
    [
      "Iker Ortega",
      2,
      "ZAG",
      25,
      "Espanha"
    ],
    [
      "Juan Larios",
      3,
      "ZAG",
      22,
      "Espanha"
    ],
    [
      "Floris Smand",
      4,
      "LE",
      23,
      "Holanda"
    ],
    [
      "Álex Serra",
      5,
      "LD",
      24,
      "Espanha"
    ],
    [
      "Marcos Bustillo",
      8,
      "VOL",
      25,
      "Espanha"
    ],
    [
      "Borja Calvo",
      6,
      "MC",
      24,
      "Espanha"
    ],
    [
      "Justin Smith",
      14,
      "MEI",
      23,
      "Canadá"
    ],
    [
      "Javier Martínez",
      24,
      "MC",
      27,
      "Espanha"
    ],
    [
      "Manuel Nieto",
      11,
      "ATA",
      28,
      "Espanha"
    ],
    [
      "Jorge Rastrojo",
      7,
      "PE",
      26,
      "Espanha"
    ],
    [
      "Mariano Carmona",
      9,
      "PD",
      25,
      "Espanha"
    ],
    [
      "Waldo Rubio",
      20,
      "ATA",
      31,
      "Espanha"
    ]
  ],
  "cordoba": [
    [
      "Iker Álvarez",
      1,
      "GOL",
      25,
      "Andorra"
    ],
    [
      "Guilherme Fernandes",
      13,
      "GOL",
      25,
      "Portugal"
    ],
    [
      "Álex Martín",
      4,
      "ZAG",
      28,
      "Espanha"
    ],
    [
      "Diego Bri",
      11,
      "ZAG",
      24,
      "Espanha"
    ],
    [
      "Dani Tasende",
      3,
      "LE",
      26,
      "Espanha"
    ],
    [
      "Juan Gutiérrez",
      5,
      "LD",
      26,
      "Espanha"
    ],
    [
      "Isma Ruiz",
      8,
      "VOL",
      25,
      "Espanha"
    ],
    [
      "Theo Zidane",
      7,
      "MC",
      24,
      "França"
    ],
    [
      "Damián",
      6,
      "MEI",
      23,
      "Espanha"
    ],
    [
      "Youssouf Diarra",
      22,
      "MC",
      28,
      "Mali"
    ],
    [
      "Kevin Villodres",
      10,
      "ATA",
      25,
      "Espanha"
    ],
    [
      "Percan",
      9,
      "PE",
      25,
      "Espanha"
    ],
    [
      "Victor Sánchez",
      15,
      "PD",
      24,
      "Espanha"
    ],
    [
      "Adilson",
      17,
      "ATA",
      29,
      "Portugal"
    ]
  ],
  "eibar": [
    [
      "Luis López",
      1,
      "GOL",
      25,
      "Espanha"
    ],
    [
      "Jon Mikel Magunagoitia",
      13,
      "GOL",
      26,
      "Espanha"
    ],
    [
      "Unai Elgezabel",
      4,
      "ZAG",
      33,
      "Espanha"
    ],
    [
      "Sergio Cubero",
      2,
      "ZAG",
      27,
      "Espanha"
    ],
    [
      "Imanol García de Albéniz",
      3,
      "LE",
      26,
      "Espanha"
    ],
    [
      "Juan Bernat",
      24,
      "LD",
      33,
      "Espanha"
    ],
    [
      "Sergio Álvarez",
      6,
      "VOL",
      34,
      "Espanha"
    ],
    [
      "Peru Nolaskoain",
      5,
      "MC",
      28,
      "Espanha"
    ],
    [
      "Jon Magunacelaya",
      11,
      "MEI",
      25,
      "Espanha"
    ],
    [
      "Ander Madariaga",
      8,
      "MC",
      24,
      "Espanha"
    ],
    [
      "Jon Bautista",
      9,
      "ATA",
      31,
      "Espanha"
    ],
    [
      "Malcom Adu Ares",
      7,
      "PE",
      25,
      "Espanha"
    ],
    [
      "Pejiño",
      17,
      "PD",
      30,
      "Espanha"
    ],
    [
      "Javier Martón",
      20,
      "ATA",
      27,
      "Espanha"
    ]
  ],
  "celta_fortuna": [
    [
      "Coke Carrillo",
      1,
      "GOL",
      24,
      "Espanha"
    ],
    [
      "Caio Albado Barone",
      13,
      "GOL",
      20,
      "Brasil"
    ],
    [
      "Seyni Ndiaye",
      4,
      "ZAG",
      21,
      "Senegal"
    ],
    [
      "Pablo Meixús",
      6,
      "ZAG",
      23,
      "Espanha"
    ],
    [
      "Pablo Gavián Alonso",
      2,
      "LE",
      24,
      "Espanha"
    ],
    [
      "Enrique Ribes",
      3,
      "LD",
      24,
      "Espanha"
    ],
    [
      "Óscar Marcos",
      10,
      "VOL",
      20,
      "Espanha"
    ],
    [
      "Andrés Antañón",
      8,
      "MC",
      19,
      "Espanha"
    ],
    [
      "Hugo Burcio",
      5,
      "MEI",
      20,
      "Espanha"
    ],
    [
      "Stefan Bajcetic",
      22,
      "MC",
      22,
      "Espanha"
    ],
    [
      "Alvaro Marin",
      9,
      "ATA",
      23,
      "Espanha"
    ],
    [
      "Ángel Arcos",
      11,
      "PE",
      20,
      "Espanha"
    ],
    [
      "Bernard Sarppong Somuah",
      7,
      "PD",
      24,
      "Espanha"
    ],
    [
      "Angel Davila Outerelo",
      19,
      "ATA",
      24,
      "Espanha"
    ]
  ],
  "leganes": [
    [
      "Luca Zidane",
      13,
      "GOL",
      28,
      "Argélia"
    ],
    [
      "Raúl Fernández",
      1,
      "GOL",
      38,
      "Espanha"
    ],
    [
      "Gonzalo Aguilar",
      6,
      "ZAG",
      24,
      "Espanha"
    ],
    [
      "Ignasi Miquel",
      5,
      "ZAG",
      34,
      "Espanha"
    ],
    [
      "Francisco Montero",
      3,
      "LE",
      27,
      "Espanha"
    ],
    [
      "Ruben Pulido Peñas",
      4,
      "LD",
      26,
      "Espanha"
    ],
    [
      "Zico Buurmeester",
      10,
      "VOL",
      24,
      "Holanda"
    ],
    [
      "Yassine Kechta",
      8,
      "MC",
      24,
      "Marrocos"
    ],
    [
      "Amadou Diawara",
      24,
      "MEI",
      29,
      "Guiné"
    ],
    [
      "Miguel Atienza",
      20,
      "MC",
      27,
      "Espanha"
    ],
    [
      "Álex Millán",
      9,
      "ATA",
      27,
      "Espanha"
    ],
    [
      "Naim García",
      11,
      "PE",
      24,
      "Espanha"
    ],
    [
      "Álvaro Morata",
      21,
      "PD",
      34,
      "Espanha"
    ],
    [
      "Serge Patrick Njoh",
      19,
      "ATA",
      29,
      "Camarões"
    ]
  ],
  "real_oviedo": [
    [
      "Miguel Narváez",
      1,
      "GOL",
      24,
      "Espanha"
    ],
    [
      "Aarón Escandell",
      13,
      "GOL",
      31,
      "Espanha"
    ],
    [
      "Juan Cruz",
      3,
      "ZAG",
      34,
      "Espanha"
    ],
    [
      "David Costas",
      4,
      "ZAG",
      31,
      "Espanha"
    ],
    [
      "Dani Calvo",
      12,
      "LE",
      32,
      "Espanha"
    ],
    [
      "David Jiménez",
      21,
      "LD",
      22,
      "Espanha"
    ],
    [
      "Alberto Reina",
      10,
      "VOL",
      29,
      "Espanha"
    ],
    [
      "Daniel Villahermosa",
      6,
      "MC",
      25,
      "Espanha"
    ],
    [
      "Youness Lachhab",
      5,
      "MEI",
      27,
      "Marrocos"
    ],
    [
      "Aisar",
      2,
      "MC",
      25,
      "Espanha"
    ],
    [
      "Jacobo González",
      11,
      "ATA",
      29,
      "Espanha"
    ],
    [
      "Chris Ramos",
      9,
      "PE",
      29,
      "Espanha"
    ],
    [
      "Ilyas Chaira",
      7,
      "PD",
      25,
      "Marrocos"
    ],
    [
      "Carlos Fernández",
      14,
      "ATA",
      30,
      "Espanha"
    ]
  ],
  "las_palmas": [
    [
      "Caro",
      13,
      "GOL",
      32,
      "Espanha"
    ],
    [
      "Adri Suárez",
      35,
      "GOL",
      21,
      "Espanha"
    ],
    [
      "Álex Suárez",
      4,
      "ZAG",
      33,
      "Espanha"
    ],
    [
      "Nicholas Opoku",
      3,
      "ZAG",
      29,
      "Gana"
    ],
    [
      "Enrique Clemente",
      5,
      "LE",
      27,
      "Espanha"
    ],
    [
      "Marvin",
      2,
      "LD",
      26,
      "Espanha"
    ],
    [
      "Sergio Ruiz",
      8,
      "VOL",
      32,
      "Espanha"
    ],
    [
      "Iñaki González",
      6,
      "MC",
      22,
      "Espanha"
    ],
    [
      "Jeremía Recoba",
      9,
      "MEI",
      23,
      "Uruguai"
    ],
    [
      "Viti",
      17,
      "MC",
      29,
      "Espanha"
    ],
    [
      "Jesé",
      10,
      "ATA",
      33,
      "Espanha"
    ],
    [
      "Jefté",
      7,
      "PE",
      33,
      "Espanha"
    ],
    [
      "Taisei Miyashiro",
      11,
      "PD",
      26,
      "Japão"
    ],
    [
      "Sandro",
      19,
      "ATA",
      31,
      "Espanha"
    ]
  ],
  "mallorca": [
    [
      "Arnau Tenas",
      1,
      "GOL",
      25,
      "Espanha"
    ],
    [
      "Lucas Bergstrom",
      13,
      "GOL",
      24,
      "Finlândia"
    ],
    [
      "Alberto Moreno",
      5,
      "ZAG",
      24,
      "Espanha"
    ],
    [
      "Toni Lato",
      3,
      "ZAG",
      29,
      "Espanha"
    ],
    [
      "David López",
      4,
      "LE",
      23,
      "Espanha"
    ],
    [
      "Martin Valjent",
      24,
      "LD",
      31,
      "Eslováquia"
    ],
    [
      "Álex Sala",
      7,
      "VOL",
      25,
      "Espanha"
    ],
    [
      "Sergi Darder",
      10,
      "MC",
      33,
      "Espanha"
    ],
    [
      "Manu Morlanes",
      8,
      "MEI",
      27,
      "Espanha"
    ],
    [
      "Antonio Sánchez",
      6,
      "MC",
      29,
      "Espanha"
    ],
    [
      "Abdón Prats",
      9,
      "ATA",
      34,
      "Espanha"
    ],
    [
      "Zito Luvumbo",
      11,
      "PE",
      24,
      "Angola"
    ],
    [
      "Adam Buksa",
      16,
      "PD",
      30,
      "Polônia"
    ],
    [
      "Fuentes",
      18,
      "ATA",
      30,
      "Espanha"
    ]
  ],
  "real_sociedad_ii": [
    [
      "Aitor Fraga",
      1,
      "GOL",
      23,
      "Espanha"
    ],
    [
      "Theo Folgado",
      13,
      "GOL",
      21,
      "Espanha"
    ],
    [
      "Kazunari Kita",
      5,
      "ZAG",
      21,
      "Japão"
    ],
    [
      "Luken Beitia",
      4,
      "ZAG",
      22,
      "Espanha"
    ],
    [
      "Jon Balda",
      3,
      "LE",
      24,
      "Espanha"
    ],
    [
      "Jon Garro",
      2,
      "LD",
      21,
      "Espanha"
    ],
    [
      "Alex Lebarbier",
      6,
      "VOL",
      22,
      "França"
    ],
    [
      "Ibai Aguirre",
      8,
      "MC",
      19,
      "Espanha"
    ],
    [
      "Jon Eceizabarrena",
      21,
      "MEI",
      21,
      "Espanha"
    ],
    [
      "Gorka Gorosabel",
      16,
      "MC",
      20,
      "Espanha"
    ],
    [
      "Daniel Díaz",
      7,
      "ATA",
      20,
      "Espanha"
    ],
    [
      "Ekain Orobengoa",
      9,
      "PE",
      22,
      "Espanha"
    ],
    [
      "Arkaitz Mariezkurrena",
      10,
      "PD",
      21,
      "Espanha"
    ],
    [
      "Alex Marchal",
      11,
      "ATA",
      19,
      "Espanha"
    ]
  ],
  "granada": [
    [
      "Alberto Flores",
      1,
      "GOL",
      23,
      "Espanha"
    ],
    [
      "Raúl Lizoain",
      13,
      "GOL",
      35,
      "Espanha"
    ],
    [
      "Manu Lama",
      5,
      "ZAG",
      25,
      "Espanha"
    ],
    [
      "Pau Casadesús",
      2,
      "ZAG",
      23,
      "Espanha"
    ],
    [
      "Diego Hormigo",
      3,
      "LE",
      23,
      "Espanha"
    ],
    [
      "Sergio López",
      18,
      "LD",
      27,
      "Espanha"
    ],
    [
      "Gerard Gumbau",
      6,
      "VOL",
      32,
      "Espanha"
    ],
    [
      "Pedro Alemañ",
      8,
      "MC",
      24,
      "Espanha"
    ],
    [
      "Rubén Alcaraz",
      4,
      "MEI",
      35,
      "Espanha"
    ],
    [
      "Mario Jiménez Gambin",
      27,
      "MC",
      19,
      "Espanha"
    ],
    [
      "José Arnaiz",
      11,
      "ATA",
      31,
      "Espanha"
    ],
    [
      "Alejandro Marqués",
      9,
      "PE",
      26,
      "Venezuela"
    ],
    [
      "Jorge Pascual Medina",
      10,
      "PD",
      23,
      "Espanha"
    ],
    [
      "Sergio Rodelas",
      7,
      "ATA",
      22,
      "Espanha"
    ]
  ],
  "girona": [
    [
      "Sergi Puig",
      1,
      "GOL",
      28,
      "Espanha"
    ],
    [
      "Paulo Gazzaniga",
      13,
      "GOL",
      34,
      "Argentina"
    ],
    [
      "Álex Moreno",
      11,
      "ZAG",
      33,
      "Espanha"
    ],
    [
      "Abdul Mumin",
      2,
      "ZAG",
      28,
      "Gana"
    ],
    [
      "Mateu Morey",
      3,
      "LE",
      26,
      "Espanha"
    ],
    [
      "Javier Boñar",
      4,
      "LD",
      21,
      "Espanha"
    ],
    [
      "Donny van de Beek",
      6,
      "VOL",
      29,
      "Holanda"
    ],
    [
      "Fran Beltrán",
      8,
      "MC",
      27,
      "Espanha"
    ],
    [
      "Ivan Ruiz Morante",
      14,
      "MEI",
      25,
      "Espanha"
    ],
    [
      "Yáser Asprilla",
      22,
      "MC",
      23,
      "Colômbia"
    ],
    [
      "Portu",
      10,
      "ATA",
      34,
      "Espanha"
    ],
    [
      "Abel Ruiz",
      9,
      "PE",
      26,
      "Espanha"
    ],
    [
      "Carles Pérez",
      23,
      "PD",
      28,
      "Espanha"
    ],
    [
      "Bryan Gil",
      17,
      "ATA",
      25,
      "Espanha"
    ]
  ],
  "cagliari": [
    [
      "Elia Caprile",
      1,
      "GOL",
      25,
      "Itália"
    ],
    [
      "Boris Radunovic",
      23,
      "GOL",
      30,
      "Sérvia"
    ],
    [
      "Zé Pedro",
      2,
      "ZAG",
      29,
      "Portugal"
    ],
    [
      "Riyad Idrissi",
      3,
      "ZAG",
      21,
      "Itália"
    ],
    [
      "Giuseppe Aurelio",
      24,
      "LE",
      26,
      "Itália"
    ],
    [
      "Raphael Kofler",
      22,
      "LD",
      21,
      "Itália"
    ],
    [
      "Juan Rodríguez",
      15,
      "ZAG",
      21,
      "Uruguai"
    ],
    [
      "Alessandro Romano",
      4,
      "VOL",
      20,
      "Suíça"
    ],
    [
      "Harry Winks",
      6,
      "MC",
      30,
      "Inglaterra"
    ],
    [
      "Michel Adopo",
      8,
      "MEI",
      26,
      "França"
    ],
    [
      "Jacopo Fazzini",
      10,
      "MC",
      23,
      "Itália"
    ],
    [
      "Alessandro Deiola",
      14,
      "VOL",
      31,
      "Itália"
    ],
    [
      "Kevin Carlos",
      9,
      "ATA",
      25,
      "Espanha"
    ],
    [
      "M'Bala Nzola",
      18,
      "PE",
      30,
      "Angola"
    ],
    [
      "Mattia Felici",
      17,
      "PD",
      25,
      "Itália"
    ],
    [
      "Riccardo Ciervo",
      20,
      "ATA",
      24,
      "Itália"
    ]
  ],
  "tenerife": [
    [
      "Dani Martín",
      1,
      "GOL",
      28,
      "Espanha"
    ],
    [
      "Jorge Moreno",
      5,
      "GOL",
      22,
      "Guatemala"
    ],
    [
      "José León",
      4,
      "ZAG",
      31,
      "Espanha"
    ],
    [
      "David Rodríguez Ramos",
      2,
      "ZAG",
      26,
      "Espanha"
    ],
    [
      "Roko Jureskin",
      3,
      "LE",
      26,
      "Croácia"
    ],
    [
      "Victor Moreno",
      8,
      "LD",
      32,
      "Colômbia"
    ],
    [
      "Juanjo",
      6,
      "VOL",
      26,
      "Espanha"
    ],
    [
      "Nacho Gil",
      10,
      "MC",
      31,
      "Espanha"
    ],
    [
      "Martin Pecar",
      7,
      "MEI",
      24,
      "Eslovênia"
    ],
    [
      "Jesús Álvarez",
      16,
      "MC",
      27,
      "Espanha"
    ],
    [
      "Jesús De Miguel",
      9,
      "ATA",
      30,
      "Espanha"
    ],
    [
      "Noel López",
      11,
      "PE",
      23,
      "Espanha"
    ],
    [
      "Gerard Valentín",
      14,
      "PD",
      33,
      "Espanha"
    ],
    [
      "Christian Gomis",
      17,
      "ATA",
      26,
      "Senegal"
    ]
  ],
  "bologna": [
    [
      "Massimo Pessina",
      25,
      "GOL",
      19,
      "Itália"
    ],
    [
      "Lukasz Skorupski",
      1,
      "GOL",
      35,
      "Polônia"
    ],
    [
      "Emil Holm",
      2,
      "ZAG",
      26,
      "Suécia"
    ],
    [
      "Arthur Theate",
      3,
      "ZAG",
      26,
      "Bélgica"
    ],
    [
      "Eivind Helland",
      5,
      "LE",
      21,
      "Noruega"
    ],
    [
      "Nicoló Casale",
      16,
      "LD",
      28,
      "Itália"
    ],
    [
      "Torbjørn Heggem",
      14,
      "ZAG",
      27,
      "Noruega"
    ],
    [
      "Nikola Moro",
      6,
      "VOL",
      28,
      "Croácia"
    ],
    [
      "Tommaso Pobega",
      4,
      "MC",
      27,
      "Itália"
    ],
    [
      "Mikel Amondarain",
      8,
      "MEI",
      21,
      "Argentina"
    ],
    [
      "Lewis Ferguson",
      19,
      "MC",
      27,
      "Escócia"
    ],
    [
      "Oussama El Azzouzi",
      17,
      "VOL",
      25,
      "Marrocos"
    ],
    [
      "Federico Bernardeschi",
      10,
      "ATA",
      32,
      "Itália"
    ],
    [
      "Artem Dovbyk",
      9,
      "PE",
      29,
      "Ucrânia"
    ],
    [
      "Riccardo Orsolini",
      7,
      "PD",
      29,
      "Itália"
    ],
    [
      "Samuel Mbangula",
      11,
      "ATA",
      22,
      "Bélgica"
    ]
  ],
  "atalanta": [
    [
      "Thomas Pompei",
      22,
      "GOL",
      24,
      "Itália"
    ],
    [
      "Marco Carnesecchi",
      29,
      "GOL",
      26,
      "Itália"
    ],
    [
      "Odilon Kossounou",
      3,
      "ZAG",
      25,
      "Costa do Marfim"
    ],
    [
      "Isak Hien",
      4,
      "ZAG",
      27,
      "Suécia"
    ],
    [
      "Sead Kolasinac",
      23,
      "LE",
      33,
      "Bósnia"
    ],
    [
      "Raoul Bellanova",
      16,
      "LD",
      26,
      "Itália"
    ],
    [
      "Thomas Kristensen",
      31,
      "ZAG",
      24,
      "Dinamarca"
    ],
    [
      "Mario Pasalic",
      8,
      "VOL",
      31,
      "Croácia"
    ],
    [
      "Lazar Samardzic",
      10,
      "MC",
      24,
      "Sérvia"
    ],
    [
      "Franck Kessié",
      19,
      "MEI",
      30,
      "Costa do Marfim"
    ],
    [
      "Éderson",
      13,
      "MC",
      27,
      "Brasil"
    ],
    [
      "Eljif Elmas",
      1,
      "VOL",
      27,
      "Macedônia do Norte"
    ],
    [
      "Jon Rowe",
      11,
      "ATA",
      23,
      "Inglaterra"
    ],
    [
      "Gianluca Scamacca",
      9,
      "PE",
      27,
      "Itália"
    ],
    [
      "Kamaldeen Sulemana",
      7,
      "PD",
      24,
      "Gana"
    ],
    [
      "Giacomo Raspadori",
      18,
      "ATA",
      26,
      "Itália"
    ]
  ],
  "as_roma": [
    [
      "Levente Kilvinger",
      12,
      "GOL",
      24,
      "Itália"
    ],
    [
      "Devis Vásquez",
      32,
      "GOL",
      28,
      "Colômbia"
    ],
    [
      "Evan Ndicka",
      5,
      "ZAG",
      27,
      "Costa do Marfim"
    ],
    [
      "Devyne Rensch",
      2,
      "ZAG",
      23,
      "Holanda"
    ],
    [
      "Konstantinos Koulierakis",
      3,
      "LE",
      23,
      "Grécia"
    ],
    [
      "Nahuel Molina",
      20,
      "LD",
      28,
      "Argentina"
    ],
    [
      "Gianluca Mancini",
      23,
      "ZAG",
      30,
      "Itália"
    ],
    [
      "Bryan Cristante",
      4,
      "VOL",
      31,
      "Itália"
    ],
    [
      "Lorenzo Pellegrini",
      7,
      "MC",
      30,
      "Itália"
    ],
    [
      "Manu Koné",
      17,
      "MEI",
      25,
      "França"
    ],
    [
      "Marten de Roon",
      15,
      "MC",
      35,
      "Holanda"
    ],
    [
      "Niccolò Pisilli",
      61,
      "VOL",
      22,
      "Itália"
    ],
    [
      "Santiago Castro",
      9,
      "ATA",
      22,
      "Argentina"
    ],
    [
      "Paulo Dybala",
      21,
      "PE",
      33,
      "Argentina"
    ],
    [
      "Donyell Malen",
      14,
      "PD",
      27,
      "Holanda"
    ],
    [
      "Matìas Soulè",
      18,
      "ATA",
      23,
      "Argentina"
    ]
  ],
  "gijon": [
    [
      "Rubén Yáñez",
      1,
      "GOL",
      33,
      "Espanha"
    ],
    [
      "Egoitz Arana",
      13,
      "GOL",
      24,
      "Espanha"
    ],
    [
      "Pablo García",
      3,
      "ZAG",
      26,
      "Espanha"
    ],
    [
      "Emanuel Gularte",
      4,
      "ZAG",
      29,
      "Uruguai"
    ],
    [
      "Guillermo Rosas",
      2,
      "LE",
      26,
      "Espanha"
    ],
    [
      "Diego Sanchez",
      5,
      "LD",
      23,
      "Espanha"
    ],
    [
      "César Gelabert",
      10,
      "VOL",
      26,
      "Espanha"
    ],
    [
      "Konrad De La Fuente",
      11,
      "MC",
      25,
      "EUA"
    ],
    [
      "Gaspar Campos",
      7,
      "MEI",
      26,
      "Espanha"
    ],
    [
      "Manu Rodríguez",
      8,
      "MC",
      21,
      "Espanha"
    ],
    [
      "Andrés Ferrari",
      9,
      "ATA",
      23,
      "Uruguai"
    ],
    [
      "Juan Otero",
      19,
      "PE",
      31,
      "Colômbia"
    ],
    [
      "Nikita Iosifov",
      20,
      "PD",
      25,
      "Rússia"
    ],
    [
      "Antonio Casas",
      17,
      "ATA",
      26,
      "Espanha"
    ]
  ],
  "valladolid": [
    [
      "Álvaro Aceves",
      1,
      "GOL",
      23,
      "Espanha"
    ],
    [
      "Daniel Martín",
      13,
      "GOL",
      21,
      "Espanha"
    ],
    [
      "Homam Ahmed",
      3,
      "ZAG",
      27,
      "Qatar"
    ],
    [
      "Trilli",
      2,
      "ZAG",
      23,
      "Espanha"
    ],
    [
      "Ramón Martínez",
      5,
      "LE",
      24,
      "Espanha"
    ],
    [
      "Guillermo Bueno",
      4,
      "LD",
      24,
      "Espanha"
    ],
    [
      "Ryotaro Ito",
      10,
      "VOL",
      28,
      "Japão"
    ],
    [
      "Mathis Lachuer",
      6,
      "MC",
      26,
      "França"
    ],
    [
      "Thiago Ojeda",
      8,
      "MEI",
      23,
      "Argentina"
    ],
    [
      "Julien Ponceau",
      21,
      "MC",
      26,
      "França"
    ],
    [
      "Luis Rodriguez",
      7,
      "ATA",
      26,
      "Espanha"
    ],
    [
      "Juan Latasa",
      9,
      "PE",
      25,
      "Espanha"
    ],
    [
      "Yeray Cabanzón",
      11,
      "PD",
      23,
      "Espanha"
    ],
    [
      "Iván Alejo",
      14,
      "ATA",
      31,
      "Espanha"
    ]
  ],
  "como": [
    [
      "Jean Butez",
      1,
      "GOL",
      31,
      "França"
    ],
    [
      "Lorenzo Luigi Ginelli",
      12,
      "GOL",
      24,
      "Itália"
    ],
    [
      "Marc-Oliver Kempf",
      2,
      "ZAG",
      31,
      "Alemanha"
    ],
    [
      "Álex Valle",
      3,
      "ZAG",
      22,
      "Espanha"
    ],
    [
      "Jacobo Ramón",
      4,
      "LE",
      21,
      "Espanha"
    ],
    [
      "Edoardo Goldaniga",
      18,
      "LD",
      33,
      "Itália"
    ],
    [
      "Alberto Dossena",
      13,
      "ZAG",
      28,
      "Itália"
    ],
    [
      "Luis Milla",
      6,
      "VOL",
      32,
      "Espanha"
    ],
    [
      "Maxence Caqueret",
      8,
      "MC",
      26,
      "França"
    ],
    [
      "Lucas Da Cunha",
      7,
      "MEI",
      25,
      "França"
    ],
    [
      "Máximo Perrone",
      5,
      "MC",
      23,
      "Argentina"
    ],
    [
      "Nico Paz",
      10,
      "VOL",
      22,
      "Argentina"
    ],
    [
      "Tasos Douvikas",
      9,
      "ATA",
      27,
      "Grécia"
    ],
    [
      "Assane Diao",
      11,
      "PE",
      21,
      "Senegal"
    ],
    [
      "Jesús Rodriguez",
      17,
      "PD",
      21,
      "Espanha"
    ],
    [
      "Moise Kean",
      90,
      "ATA",
      26,
      "Itália"
    ]
  ],
  "fiorentina": [
    [
      "Luca Lezzerini",
      19,
      "GOL",
      31,
      "Itália"
    ],
    [
      "Oliver Christensen",
      53,
      "GOL",
      27,
      "Dinamarca"
    ],
    [
      "Dodô",
      2,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Marin Pongracic",
      5,
      "ZAG",
      29,
      "Croácia"
    ],
    [
      "Luca Ranieri",
      6,
      "LE",
      27,
      "Itália"
    ],
    [
      "Radu Dragusin",
      3,
      "LD",
      24,
      "Romênia"
    ],
    [
      "Joao Victor",
      17,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Marco Brescianini",
      4,
      "VOL",
      26,
      "Itália"
    ],
    [
      "Arthur Atta",
      14,
      "MC",
      23,
      "França"
    ],
    [
      "Pedro Gonçalves",
      28,
      "MEI",
      28,
      "Portugal"
    ],
    [
      "Cher Ndour",
      27,
      "MC",
      22,
      "Itália"
    ],
    [
      "Nicolò Fagioli",
      44,
      "VOL",
      25,
      "Itália"
    ],
    [
      "Beto",
      23,
      "ATA",
      28,
      "Guiné-Bissau"
    ],
    [
      "Alieu Njie",
      25,
      "PE",
      21,
      "Suécia"
    ],
    [
      "Wilfried Gnonto",
      29,
      "PD",
      23,
      "Itália"
    ],
    [
      "Mateo Pellegrino",
      32,
      "ATA",
      25,
      "Argentina"
    ]
  ],
  "lecce": [
    [
      "Marco Bleve",
      1,
      "GOL",
      31,
      "Itália"
    ],
    [
      "Christian Lupo",
      12,
      "GOL",
      17,
      "Itália"
    ],
    [
      "Corrie Ndaba",
      3,
      "ZAG",
      27,
      "Inglaterra"
    ],
    [
      "Jamil Siebert",
      5,
      "ZAG",
      24,
      "Alemanha"
    ],
    [
      "Kialonda Gaspar",
      4,
      "LE",
      29,
      "Angola"
    ],
    [
      "Ali Dembélé",
      2,
      "LD",
      22,
      "França"
    ],
    [
      "Antonino Gallo",
      25,
      "ZAG",
      26,
      "Itália"
    ],
    [
      "Sadik Fofana",
      8,
      "VOL",
      23,
      "Togo"
    ],
    [
      "Medon Berisha",
      10,
      "MC",
      23,
      "Albânia"
    ],
    [
      "Youssef Maleh",
      14,
      "MEI",
      28,
      "Marrocos"
    ],
    [
      "Ivan Ilic",
      20,
      "MC",
      25,
      "Sérvia"
    ],
    [
      "Omri Gandelman",
      16,
      "VOL",
      26,
      "Israel"
    ],
    [
      "Konan N’Dri",
      11,
      "ATA",
      26,
      "Costa do Marfim"
    ],
    [
      "Nikola Stulic",
      9,
      "PE",
      25,
      "Sérvia"
    ],
    [
      "Amar Ahmed",
      7,
      "PD",
      22,
      "Suécia"
    ],
    [
      "Francisco Esteban Sánchez",
      22,
      "ATA",
      24,
      "Itália"
    ]
  ],
  "napoli": [
    [
      "Alex Meret",
      1,
      "GOL",
      29,
      "Itália"
    ],
    [
      "Nikita Contini",
      14,
      "GOL",
      30,
      "Itália"
    ],
    [
      "Alessandro Buongiorno",
      4,
      "ZAG",
      27,
      "Itália"
    ],
    [
      "Benoît Badiashile",
      5,
      "ZAG",
      25,
      "França"
    ],
    [
      "Costantino Favasuli",
      2,
      "LE",
      22,
      "Itália"
    ],
    [
      "Giovanni Di Lorenzo",
      22,
      "LD",
      33,
      "Itália"
    ],
    [
      "Amir Rrahmani",
      13,
      "ZAG",
      32,
      "Kosovo"
    ],
    [
      "Scott McTominay",
      8,
      "VOL",
      30,
      "Escócia"
    ],
    [
      "Billy Gilmour",
      6,
      "MC",
      25,
      "Escócia"
    ],
    [
      "Francisco Baridó",
      18,
      "MEI",
      18,
      "Argentina"
    ],
    [
      "Kevin De Bruyne",
      11,
      "MC",
      35,
      "Bélgica"
    ],
    [
      "Antonio Vergara",
      26,
      "VOL",
      23,
      "Itália"
    ],
    [
      "David Neres",
      7,
      "ATA",
      29,
      "Brasil"
    ],
    [
      "Matteo Politano",
      21,
      "PE",
      33,
      "Itália"
    ],
    [
      "Lorenzo Lucca",
      20,
      "PD",
      26,
      "Itália"
    ],
    [
      "Rasmus Højlund",
      19,
      "ATA",
      23,
      "Dinamarca"
    ]
  ],
  "monza": [
    [
      "Noel Törnqvist",
      1,
      "GOL",
      24,
      "Suécia"
    ],
    [
      "Demba Thiam",
      20,
      "GOL",
      28,
      "Senegal"
    ],
    [
      "Ricardo Mangas",
      7,
      "ZAG",
      28,
      "Portugal"
    ],
    [
      "Valentin Antov",
      6,
      "ZAG",
      26,
      "Bulgária"
    ],
    [
      "Saba Goglichidze",
      2,
      "LE",
      22,
      "Geórgia"
    ],
    [
      "Jan Ziólkowski",
      4,
      "LD",
      21,
      "Polônia"
    ],
    [
      "Lorenzo Lucchesi",
      3,
      "ZAG",
      23,
      "Itália"
    ],
    [
      "Manga Foe Ondoa",
      8,
      "VOL",
      21,
      "França"
    ],
    [
      "Leonardo Colombo",
      21,
      "MC",
      21,
      "Itália"
    ],
    [
      "Ebenezer Akinsanmiro",
      14,
      "MEI",
      22,
      "Nigéria"
    ],
    [
      "Matteo Pessina",
      32,
      "MC",
      29,
      "Itália"
    ],
    [
      "Idrissa Touré",
      27,
      "VOL",
      28,
      "Alemanha"
    ],
    [
      "Patrick Cutrone",
      10,
      "ATA",
      28,
      "Itália"
    ],
    [
      "Omari Forson",
      11,
      "PE",
      22,
      "Inglaterra"
    ],
    [
      "Gustavo Varela",
      9,
      "PD",
      21,
      "Portugal"
    ],
    [
      "Keita Baldé",
      17,
      "ATA",
      31,
      "Senegal"
    ]
  ],
  "parma": [
    [
      "Simone Ghidotti",
      22,
      "GOL",
      26,
      "Itália"
    ],
    [
      "Giovanni Daffara",
      30,
      "GOL",
      22,
      "Itália"
    ],
    [
      "Lautaro Valenti",
      5,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Abdoulaye Ndiaye",
      3,
      "ZAG",
      24,
      "Senegal"
    ],
    [
      "Emanuele Valeri",
      14,
      "LE",
      28,
      "Itália"
    ],
    [
      "Enrico Del Prato",
      15,
      "LD",
      27,
      "Itália"
    ],
    [
      "Diego Carlos",
      34,
      "ZAG",
      33,
      "Brasil"
    ],
    [
      "Vincent Sierro",
      4,
      "VOL",
      31,
      "Suíça"
    ],
    [
      "Adrián Bernabé",
      10,
      "MC",
      25,
      "Espanha"
    ],
    [
      "Benjamin Cremaschi",
      8,
      "MEI",
      21,
      "EUA"
    ],
    [
      "Mandela Keita",
      16,
      "MC",
      24,
      "Bélgica"
    ],
    [
      "Christian Ordoñez",
      32,
      "VOL",
      22,
      "Argentina"
    ],
    [
      "Ousmane Diallo",
      7,
      "ATA",
      19,
      "Espanha"
    ],
    [
      "Pontus Almqvist",
      11,
      "PE",
      27,
      "Suécia"
    ],
    [
      "José Romero",
      9,
      "PD",
      23,
      "Argentina"
    ],
    [
      "El Bilal Toure",
      19,
      "ATA",
      25,
      "Mali"
    ]
  ],
  "genoa": [
    [
      "Justin Bijlow",
      1,
      "GOL",
      28,
      "Holanda"
    ],
    [
      "Daniele Sommariva",
      39,
      "GOL",
      29,
      "Itália"
    ],
    [
      "Kingsley Ehizibue",
      3,
      "ZAG",
      31,
      "Holanda"
    ],
    [
      "Leo Østigard",
      5,
      "ZAG",
      27,
      "Noruega"
    ],
    [
      "Mario Mitaj",
      2,
      "LE",
      23,
      "Albânia"
    ],
    [
      "Stefano Sabelli",
      20,
      "LD",
      33,
      "Itália"
    ],
    [
      "Johan Vásquez",
      22,
      "ZAG",
      28,
      "México"
    ],
    [
      "Tommaso Baldanzi",
      8,
      "VOL",
      23,
      "Itália"
    ],
    [
      "Alexsandro Amorim",
      4,
      "MC",
      21,
      "Brasil"
    ],
    [
      "Ethan Meichtry",
      11,
      "MEI",
      21,
      "Suíça"
    ],
    [
      "Hamed Traoré",
      25,
      "MC",
      26,
      "Costa do Marfim"
    ],
    [
      "Morten Frendrup",
      32,
      "VOL",
      25,
      "Dinamarca"
    ],
    [
      "Vitinha",
      9,
      "ATA",
      26,
      "Portugal"
    ],
    [
      "Milutin Osmajic",
      18,
      "PE",
      27,
      "Montenegro"
    ],
    [
      "Elias Havel",
      17,
      "PD",
      23,
      "Áustria"
    ],
    [
      "Joi Nuredini",
      19,
      "ATA",
      19,
      "Albânia"
    ]
  ],
  "frosinone": [
    [
      "Lorenzo Palmisani",
      22,
      "GOL",
      22,
      "Itália"
    ],
    [
      "Matteo Pisseri",
      12,
      "GOL",
      35,
      "Itália"
    ],
    [
      "Wisdom Amey",
      5,
      "ZAG",
      21,
      "Itália"
    ],
    [
      "Giorgio Cittadini",
      2,
      "ZAG",
      24,
      "Itália"
    ],
    [
      "Gabriele Calvani",
      3,
      "LE",
      22,
      "Itália"
    ],
    [
      "Kevin Akpoguma",
      25,
      "LD",
      31,
      "Nigéria"
    ],
    [
      "Anthony Oyono",
      20,
      "ZAG",
      25,
      "Gabão"
    ],
    [
      "Romano Schmid",
      10,
      "VOL",
      26,
      "Áustria"
    ],
    [
      "Ben Lhassine Kone",
      4,
      "MC",
      26,
      "Costa do Marfim"
    ],
    [
      "Giacomo Calo",
      14,
      "MEI",
      29,
      "Itália"
    ],
    [
      "Matteo Cichella",
      16,
      "MC",
      21,
      "Itália"
    ],
    [
      "Florian Grillitsch",
      27,
      "VOL",
      31,
      "Áustria"
    ],
    [
      "Antonio Raimondo",
      9,
      "ATA",
      22,
      "Itália"
    ],
    [
      "Daniel Birligea",
      11,
      "PE",
      26,
      "Romênia"
    ],
    [
      "Farès Ghedjemis",
      7,
      "PD",
      24,
      "Argélia"
    ],
    [
      "Alessio Zerbin",
      24,
      "ATA",
      27,
      "Itália"
    ]
  ],
  "lazio": [
    [
      "Christos Mandas",
      35,
      "GOL",
      25,
      "Grécia"
    ],
    [
      "Alessio Furlanetto",
      55,
      "GOL",
      24,
      "Itália"
    ],
    [
      "Danilho Doekhi",
      5,
      "ZAG",
      28,
      "Holanda"
    ],
    [
      "Luca Pellegrini",
      3,
      "ZAG",
      27,
      "Itália"
    ],
    [
      "Diogo Leite",
      2,
      "LE",
      27,
      "Portugal"
    ],
    [
      "Alfonso Pedraza",
      23,
      "LD",
      30,
      "Espanha"
    ],
    [
      "Nuno Tavares",
      17,
      "ZAG",
      26,
      "Portugal"
    ],
    [
      "Mattia Zaccagni",
      10,
      "VOL",
      31,
      "Itália"
    ],
    [
      "Nicolò Rovella",
      6,
      "MC",
      25,
      "Itália"
    ],
    [
      "Fisayo Dele-Bashiru",
      7,
      "MEI",
      25,
      "Nigéria"
    ],
    [
      "Bruno Galassi",
      8,
      "MC",
      24,
      "Itália"
    ],
    [
      "Davide Frattesi",
      16,
      "VOL",
      27,
      "Itália"
    ],
    [
      "Andrea Pinamonti",
      9,
      "ATA",
      27,
      "Itália"
    ],
    [
      "Gustav Isaksen",
      11,
      "PE",
      25,
      "Dinamarca"
    ],
    [
      "Matteo Cancellieri",
      22,
      "PD",
      24,
      "Itália"
    ],
    [
      "Tijjani Noslin",
      14,
      "ATA",
      27,
      "Holanda"
    ]
  ],
  "udinese": [
    [
      "Bartosz Mrozek",
      41,
      "GOL",
      26,
      "Polônia"
    ],
    [
      "Maduka Okoye",
      40,
      "GOL",
      27,
      "Nigéria"
    ],
    [
      "David Alaba",
      5,
      "ZAG",
      34,
      "Áustria"
    ],
    [
      "Hassane Kamara",
      11,
      "ZAG",
      32,
      "Costa do Marfim"
    ],
    [
      "Mërgim Vojvoda",
      23,
      "LE",
      31,
      "Kosovo"
    ],
    [
      "Nicolò Bertola",
      13,
      "LD",
      23,
      "Itália"
    ],
    [
      "James Abankwah",
      14,
      "ZAG",
      22,
      "Itália"
    ],
    [
      "Sandi Lovric",
      4,
      "VOL",
      28,
      "Eslovênia"
    ],
    [
      "Jesper Karlström",
      8,
      "MC",
      31,
      "Suécia"
    ],
    [
      "Nicolò Zaniolo",
      10,
      "MEI",
      27,
      "Itália"
    ],
    [
      "Oier Zarraga",
      6,
      "MC",
      27,
      "Espanha"
    ],
    [
      "Jakub Piotrowski",
      24,
      "VOL",
      29,
      "Polônia"
    ],
    [
      "Keinan Davis",
      9,
      "ATA",
      28,
      "Inglaterra"
    ],
    [
      "Idrissa Gueye",
      7,
      "PE",
      20,
      "Senegal"
    ],
    [
      "Bayo Youssouf",
      15,
      "PD",
      29,
      "Costa do Marfim"
    ],
    [
      "Lazar Jovanovic",
      91,
      "ATA",
      20,
      "Sérvia"
    ]
  ],
  "benevento": [
    [
      "Manuel Esposito",
      22,
      "GOL",
      24,
      "Itália"
    ],
    [
      "Gianmarco Vannucchi",
      26,
      "GOL",
      31,
      "Itália"
    ],
    [
      "Stefano Scognamillo",
      14,
      "ZAG",
      32,
      "Itália"
    ],
    [
      "Leonardo Sernicola",
      17,
      "ZAG",
      29,
      "Itália"
    ],
    [
      "Pietro Beruatto",
      20,
      "LE",
      28,
      "Itália"
    ],
    [
      "Raffaele Celia",
      13,
      "LD",
      27,
      "Itália"
    ],
    [
      "Mattia Maita",
      8,
      "VOL",
      32,
      "Itália"
    ],
    [
      "Antonis Siatounis",
      6,
      "MC",
      24,
      "Grécia"
    ],
    [
      "Antonio Prisco",
      4,
      "MEI",
      22,
      "Itália"
    ],
    [
      "Pier Luigi Simonetti",
      18,
      "MC",
      25,
      "Itália"
    ],
    [
      "Francesco Salvemini",
      9,
      "ATA",
      30,
      "Itália"
    ],
    [
      "Davide Lamesta",
      11,
      "PE",
      26,
      "Itália"
    ],
    [
      "Luigi Cherubini",
      10,
      "PD",
      22,
      "Itália"
    ],
    [
      "Marco Giugliano",
      24,
      "ATA",
      24,
      "Itália"
    ]
  ],
  "carrarese": [
    [
      "Semuel Pizzignacco",
      1,
      "GOL",
      25,
      "Itália"
    ],
    [
      "Giovanni Garofani",
      12,
      "GOL",
      24,
      "Itália"
    ],
    [
      "Colin Dagba",
      2,
      "ZAG",
      28,
      "França"
    ],
    [
      "Filippo Oliana",
      6,
      "ZAG",
      27,
      "Itália"
    ],
    [
      "David Vujevic",
      4,
      "LE",
      20,
      "Suíça"
    ],
    [
      "Tommaso Macchioni",
      5,
      "LD",
      20,
      "Itália"
    ],
    [
      "Niccolò Belloni",
      7,
      "VOL",
      32,
      "Itália"
    ],
    [
      "Yanis Khafi",
      8,
      "MC",
      20,
      "França"
    ],
    [
      "Nicholas Schiavi",
      18,
      "MEI",
      31,
      "Argentina"
    ],
    [
      "Matthias Braunöder",
      23,
      "MC",
      24,
      "Áustria"
    ],
    [
      "Moustapha Cissé",
      11,
      "ATA",
      23,
      "Guiné"
    ],
    [
      "Fabio Abiuso",
      9,
      "PE",
      23,
      "Itália"
    ],
    [
      "Tommaso Rubino",
      10,
      "PD",
      20,
      "Itália"
    ],
    [
      "Nicholas Bonfanti",
      21,
      "ATA",
      24,
      "Itália"
    ]
  ],
  "venezia": [
    [
      "Filip Stankovic",
      1,
      "GOL",
      24,
      "Sérvia"
    ],
    [
      "Matteo Grandi",
      23,
      "GOL",
      34,
      "Itália"
    ],
    [
      "Ridgeciano Haps",
      5,
      "ZAG",
      33,
      "Suriname"
    ],
    [
      "Bartol Franjic",
      4,
      "ZAG",
      26,
      "Croácia"
    ],
    [
      "Joel Schingtienne",
      3,
      "LE",
      24,
      "Bélgica"
    ],
    [
      "Thierry Correia",
      14,
      "LD",
      27,
      "Portugal"
    ],
    [
      "Armel Bella-Kotchap",
      17,
      "ZAG",
      25,
      "Alemanha"
    ],
    [
      "Gianluca Busio",
      6,
      "VOL",
      24,
      "EUA"
    ],
    [
      "Lamine Dabo",
      8,
      "MC",
      22,
      "Espanha"
    ],
    [
      "Simon Sohm",
      19,
      "MEI",
      25,
      "Suíça"
    ],
    [
      "Thorir Johann Helgason",
      21,
      "MC",
      26,
      "Islândia"
    ],
    [
      "Alfred Duncan",
      32,
      "VOL",
      33,
      "Gana"
    ],
    [
      "Matías Moreno",
      2,
      "ATA",
      20,
      "Argentina"
    ],
    [
      "John Yeboah",
      10,
      "PE",
      26,
      "Equador"
    ],
    [
      "Andrea Adorante",
      9,
      "PD",
      26,
      "Itália"
    ],
    [
      "Albion Rrahmani",
      7,
      "ATA",
      26,
      "Kosovo"
    ]
  ],
  "sassuolo": [
    [
      "Giacomo Satalino",
      12,
      "GOL",
      27,
      "Itália"
    ],
    [
      "Lorenzo Nyarko",
      22,
      "GOL",
      19,
      "Itália"
    ],
    [
      "Fali Candé",
      5,
      "ZAG",
      28,
      "Guiné-Bissau"
    ],
    [
      "Sebastian Walukiewicz",
      6,
      "ZAG",
      26,
      "Polônia"
    ],
    [
      "Josh Doig",
      3,
      "LE",
      24,
      "Escócia"
    ],
    [
      "Duje Caleta-Car",
      15,
      "LD",
      30,
      "Croácia"
    ],
    [
      "Jay Idzes",
      21,
      "ZAG",
      26,
      "Indonesia"
    ],
    [
      "Andrea Ghion",
      8,
      "VOL",
      26,
      "Itália"
    ],
    [
      "Daniel Boloca",
      11,
      "MC",
      28,
      "Romênia"
    ],
    [
      "Cristian Volpato",
      7,
      "MEI",
      23,
      "Austrália"
    ],
    [
      "Vasilije Adzic",
      17,
      "MC",
      20,
      "Montenegro"
    ],
    [
      "Nemanja Matic",
      18,
      "VOL",
      38,
      "Sérvia"
    ],
    [
      "Domenico Berardi",
      10,
      "ATA",
      32,
      "Itália"
    ],
    [
      "Kieron Bowie",
      9,
      "PE",
      24,
      "Escócia"
    ],
    [
      "Laurs Skjellerup",
      19,
      "PD",
      24,
      "Dinamarca"
    ],
    [
      "Benjamín Domínguez",
      25,
      "ATA",
      23,
      "Argentina"
    ]
  ],
  "ascoli": [
    [
      "Samuele Vitale",
      1,
      "GOL",
      24,
      "Itália"
    ],
    [
      "Rocco Dente",
      12,
      "GOL",
      24,
      "Itália"
    ],
    [
      "Lorenzo Venuti",
      5,
      "ZAG",
      31,
      "Itália"
    ],
    [
      "Manuel Nicoletti",
      3,
      "ZAG",
      28,
      "Itália"
    ],
    [
      "Manuel Alagna",
      23,
      "LE",
      24,
      "Itália"
    ],
    [
      "Abdoul Guiebre",
      19,
      "LD",
      29,
      "Burkina Faso"
    ],
    [
      "Samuele Damiani",
      4,
      "VOL",
      28,
      "Itália"
    ],
    [
      "Giovanni Corradini",
      8,
      "MC",
      24,
      "Itália"
    ],
    [
      "Sergiu Perciun",
      11,
      "MEI",
      20,
      "Moldova"
    ],
    [
      "Antonio Russo",
      16,
      "MC",
      26,
      "Itália"
    ],
    [
      "Andrea Silipo",
      7,
      "ATA",
      25,
      "Itália"
    ],
    [
      "Mohammed Amine Chakir",
      9,
      "PE",
      24,
      "Itália"
    ],
    [
      "Simone D'Uffizi",
      15,
      "PD",
      22,
      "Itália"
    ],
    [
      "Luca Conti",
      24,
      "ATA",
      24,
      "Itália"
    ]
  ],
  "arezzo": [
    [
      "Luca Trombini",
      1,
      "GOL",
      25,
      "Itália"
    ],
    [
      "Alessandro Nunziante",
      14,
      "GOL",
      19,
      "Itália"
    ],
    [
      "Marlon Mena",
      2,
      "ZAG",
      20,
      "Dominican Republic"
    ],
    [
      "Mauro Coppolaro",
      4,
      "ZAG",
      29,
      "Itália"
    ],
    [
      "Julián Illanes",
      5,
      "LE",
      29,
      "Argentina"
    ],
    [
      "Alessandro Renzi",
      6,
      "LD",
      22,
      "Itália"
    ],
    [
      "Shaka Mawuli",
      8,
      "VOL",
      28,
      "Gana"
    ],
    [
      "Kevin Leone",
      7,
      "MC",
      21,
      "Itália"
    ],
    [
      "Mattia Viviani",
      23,
      "MEI",
      26,
      "Itália"
    ],
    [
      "Patrick Moreschini",
      20,
      "MC",
      25,
      "Itália"
    ],
    [
      "Alberto Cerri",
      9,
      "ATA",
      30,
      "Itália"
    ],
    [
      "Leonardo Mancuso",
      11,
      "PE",
      34,
      "Itália"
    ],
    [
      "Emiliano Pattarello",
      10,
      "PD",
      24,
      "Itália"
    ],
    [
      "Camillo Tavernelli",
      21,
      "ATA",
      27,
      "Itália"
    ]
  ],
  "torino": [
    [
      "Lucas Perri",
      20,
      "GOL",
      29,
      "Brasil"
    ],
    [
      "Diego Mascardi",
      26,
      "GOL",
      20,
      "Itália"
    ],
    [
      "Cristiano Biraghi",
      3,
      "ZAG",
      34,
      "Itália"
    ],
    [
      "Eray Cömert",
      5,
      "ZAG",
      28,
      "Suíça"
    ],
    [
      "Nathan Patterson",
      2,
      "LE",
      25,
      "Escócia"
    ],
    [
      "Ricardo Rodríguez",
      13,
      "LD",
      34,
      "Suíça"
    ],
    [
      "Saúl Coco",
      23,
      "ZAG",
      27,
      "Guiné Equatorial"
    ],
    [
      "Nikola Vlasic",
      10,
      "VOL",
      29,
      "Croácia"
    ],
    [
      "Rolando Mandragora",
      8,
      "MC",
      29,
      "Itália"
    ],
    [
      "Gaetano Oristanio",
      11,
      "MEI",
      24,
      "Itália"
    ],
    [
      "Emirhan Ilkhan",
      6,
      "MC",
      22,
      "Turquia"
    ],
    [
      "Daniel Bragança",
      21,
      "VOL",
      27,
      "Portugal"
    ],
    [
      "Pietro Pellegri",
      9,
      "ATA",
      25,
      "Itália"
    ],
    [
      "Zakaria Aboukhlal",
      7,
      "PE",
      26,
      "Marrocos"
    ],
    [
      "Giovanni Simeone",
      18,
      "PD",
      31,
      "Argentina"
    ],
    [
      "Ché Adams",
      19,
      "ATA",
      30,
      "Escócia"
    ]
  ],
  "modena": [
    [
      "Abdullah Laidani",
      25,
      "GOL",
      23,
      "Suíça"
    ],
    [
      "Andrea Maran",
      12,
      "GOL",
      18,
      "Itália"
    ],
    [
      "Folly Nador",
      6,
      "ZAG",
      24,
      "Togo"
    ],
    [
      "Bryant Nieling",
      20,
      "ZAG",
      24,
      "Holanda"
    ],
    [
      "Francesco Folino",
      23,
      "LE",
      24,
      "Itália"
    ],
    [
      "Martino Odero",
      15,
      "LD",
      24,
      "Itália"
    ],
    [
      "Francesco Zampano",
      7,
      "VOL",
      33,
      "Itália"
    ],
    [
      "Simone Santoro",
      8,
      "MC",
      27,
      "Itália"
    ],
    [
      "Alessandro Sersanti",
      5,
      "MEI",
      24,
      "Itália"
    ],
    [
      "Gastón Brugman",
      16,
      "MC",
      34,
      "Uruguai"
    ],
    [
      "Andrea Belotti",
      11,
      "ATA",
      33,
      "Itália"
    ],
    [
      "Guiseppe Caso",
      10,
      "PE",
      28,
      "Itália"
    ],
    [
      "Daniele Montevago",
      9,
      "PD",
      23,
      "Itália"
    ],
    [
      "Kleis Bozhanaj",
      17,
      "ATA",
      25,
      "Albânia"
    ]
  ],
  "empoli": [
    [
      "Samuele Perisan",
      1,
      "GOL",
      29,
      "Itália"
    ],
    [
      "Jacopo Seghetti",
      12,
      "GOL",
      21,
      "Itália"
    ],
    [
      "Joseph Ceesay",
      15,
      "ZAG",
      28,
      "Gambia"
    ],
    [
      "Marco Curto",
      25,
      "ZAG",
      27,
      "Itália"
    ],
    [
      "Samuele Tavanti",
      16,
      "LE",
      24,
      "Itália"
    ],
    [
      "Simone Romagnoli",
      6,
      "LD",
      36,
      "Itália"
    ],
    [
      "Luca Magnino",
      8,
      "VOL",
      29,
      "Itália"
    ],
    [
      "Duccio Degli Innocenti",
      5,
      "MC",
      23,
      "Itália"
    ],
    [
      "Edoardo Saporiti",
      10,
      "MEI",
      25,
      "Itália"
    ],
    [
      "Filippo Bandinelli",
      23,
      "MC",
      31,
      "Itália"
    ],
    [
      "Steven Shpendi",
      11,
      "ATA",
      23,
      "Albânia"
    ],
    [
      "Salvatore Monaco",
      17,
      "PE",
      34,
      "Itália"
    ],
    [
      "Filippo Distefano",
      20,
      "PD",
      23,
      "Itália"
    ],
    [
      "Florijan Mežnar",
      2,
      "ATA",
      24,
      "Itália"
    ]
  ],
  "verona": [
    [
      "Nicola Leali",
      1,
      "GOL",
      33,
      "Itália"
    ],
    [
      "Giacomo Toniolo",
      22,
      "GOL",
      22,
      "Itália"
    ],
    [
      "Martin Frese",
      3,
      "ZAG",
      28,
      "Dinamarca"
    ],
    [
      "Gabriele Zappa",
      4,
      "ZAG",
      27,
      "Itália"
    ],
    [
      "Domagoj Bradaric",
      6,
      "LE",
      27,
      "Croácia"
    ],
    [
      "Andrias Edmundsson",
      5,
      "LD",
      26,
      "Faroe Islands"
    ],
    [
      "Suat Serdar",
      8,
      "VOL",
      29,
      "Alemanha"
    ],
    [
      "Tomás Suslov",
      10,
      "MC",
      24,
      "Eslováquia"
    ],
    [
      "Mattia Compagnon",
      11,
      "MEI",
      25,
      "Itália"
    ],
    [
      "Grigoris Kastanos",
      20,
      "MC",
      28,
      "Cyprus"
    ],
    [
      "Amin Sarr",
      9,
      "ATA",
      25,
      "Suécia"
    ],
    [
      "Daniel Mosquera",
      25,
      "PE",
      27,
      "Colômbia"
    ],
    [
      "Samuele Mulattieri",
      19,
      "PD",
      26,
      "Itália"
    ],
    [
      "Dailon Livramento",
      14,
      "ATA",
      25,
      "Cape Verde Islands"
    ]
  ],
  "juve_stabia": [
    [
      "Ante Vukovic",
      1,
      "GOL",
      22,
      "Croácia"
    ],
    [
      "Pietro Boer",
      23,
      "GOL",
      24,
      "Itália"
    ],
    [
      "Marco Bellich",
      6,
      "ZAG",
      27,
      "Itália"
    ],
    [
      "Manuel Ricciardi",
      2,
      "ZAG",
      26,
      "Itália"
    ],
    [
      "Matteo Baldi",
      4,
      "LE",
      24,
      "Itália"
    ],
    [
      "Terrence Douglas",
      25,
      "LD",
      25,
      "Holanda"
    ],
    [
      "Davide Buglio",
      8,
      "VOL",
      28,
      "Itália"
    ],
    [
      "Thomas Battistella",
      5,
      "MC",
      25,
      "Itália"
    ],
    [
      "Christian Pierobon",
      10,
      "MEI",
      24,
      "Itália"
    ],
    [
      "Nermin Karic",
      17,
      "MC",
      27,
      "Suécia"
    ],
    [
      "Antonio Di Nardo",
      9,
      "ATA",
      28,
      "Itália"
    ],
    [
      "Kevin Piscopo",
      11,
      "PE",
      28,
      "Itália"
    ],
    [
      "Nicola Patanè",
      7,
      "PD",
      22,
      "Itália"
    ],
    [
      "Luigi Caccavo",
      20,
      "ATA",
      22,
      "Itália"
    ]
  ],
  "cesena": [
    [
      "Alessandro Siano",
      1,
      "GOL",
      25,
      "Itália"
    ],
    [
      "Luca Ferretti",
      13,
      "GOL",
      23,
      "Itália"
    ],
    [
      "Gianluca Frabotta",
      7,
      "ZAG",
      27,
      "Itália"
    ],
    [
      "Mark Natta",
      2,
      "ZAG",
      24,
      "Austrália"
    ],
    [
      "Mihajlo Ilic",
      6,
      "LE",
      23,
      "Sérvia"
    ],
    [
      "Antonio David",
      3,
      "LD",
      22,
      "Romênia"
    ],
    [
      "Luca Schirone",
      5,
      "VOL",
      23,
      "Itália"
    ],
    [
      "Matteo Francesconi",
      8,
      "MC",
      22,
      "Itália"
    ],
    [
      "Riccardo Pagano",
      10,
      "MEI",
      22,
      "Itália"
    ],
    [
      "Dimitri Bisoli",
      25,
      "MC",
      32,
      "Itália"
    ],
    [
      "Cristian Shpendi",
      9,
      "ATA",
      23,
      "Albânia"
    ],
    [
      "Maat Caprini",
      11,
      "PE",
      20,
      "Itália"
    ],
    [
      "Luca D'Andrea",
      16,
      "PD",
      22,
      "Itália"
    ],
    [
      "Alessandro Debenedetti",
      91,
      "ATA",
      23,
      "Itália"
    ]
  ],
  "catanzaro": [
    [
      "Christian Marietta",
      1,
      "GOL",
      24,
      "Itália"
    ],
    [
      "Mirko Pigliacelli",
      22,
      "GOL",
      33,
      "Itália"
    ],
    [
      "Matias Antonini Lui",
      4,
      "ZAG",
      28,
      "Brasil"
    ],
    [
      "Marco Imperiale",
      3,
      "ZAG",
      27,
      "Itália"
    ],
    [
      "Nicolò Postiglione",
      6,
      "LE",
      21,
      "Itália"
    ],
    [
      "Marco Ruggero",
      24,
      "LD",
      26,
      "Itália"
    ],
    [
      "Jacopo Petriccione",
      10,
      "VOL",
      31,
      "Itália"
    ],
    [
      "Andrej Pogacar",
      8,
      "MC",
      24,
      "Eslovênia"
    ],
    [
      "Samuel Giovane",
      14,
      "MEI",
      23,
      "Itália"
    ],
    [
      "Simone Pafundi",
      20,
      "MC",
      20,
      "Itália"
    ],
    [
      "Pietro Iemmello",
      9,
      "ATA",
      34,
      "Itália"
    ],
    [
      "Nicoló Buso",
      7,
      "PE",
      26,
      "Itália"
    ],
    [
      "N'Dri Koffi",
      19,
      "PD",
      24,
      "França"
    ],
    [
      "Alejo Garnica",
      18,
      "ATA",
      24,
      "Itália"
    ]
  ],
  "cremonese": [
    [
      "Andrea Fulignati",
      1,
      "GOL",
      32,
      "Itália"
    ],
    [
      "Marco Festa",
      12,
      "GOL",
      34,
      "Itália"
    ],
    [
      "Sebastiano Luperto",
      5,
      "ZAG",
      30,
      "Itália"
    ],
    [
      "Giuseppe Pezzella",
      3,
      "ZAG",
      29,
      "Itália"
    ],
    [
      "Tommaso Barbieri",
      4,
      "LE",
      24,
      "Itália"
    ],
    [
      "Federico Baschirotto",
      6,
      "LD",
      30,
      "Itália"
    ],
    [
      "Morten Thorsby",
      2,
      "VOL",
      30,
      "Noruega"
    ],
    [
      "Adin Licina",
      10,
      "MC",
      19,
      "Alemanha"
    ],
    [
      "Simone Lottici Tessadri",
      8,
      "MEI",
      20,
      "Itália"
    ],
    [
      "Fabio Gerli",
      16,
      "MC",
      30,
      "Itália"
    ],
    [
      "Manuel De Luca",
      9,
      "ATA",
      28,
      "Itália"
    ],
    [
      "David Stuckler",
      7,
      "PE",
      22,
      "Dinamarca"
    ],
    [
      "Marco Nasti",
      19,
      "PD",
      23,
      "Itália"
    ],
    [
      "Adrian Lickunas",
      17,
      "ATA",
      20,
      "Lithuania"
    ]
  ],
  "mantova": [
    [
      "Luca Gemello",
      1,
      "GOL",
      26,
      "Itália"
    ],
    [
      "Francesco Bardi",
      22,
      "GOL",
      34,
      "Itália"
    ],
    [
      "Bodin Tomasevic",
      5,
      "ZAG",
      20,
      "Montenegro"
    ],
    [
      "Andrea Meroni",
      13,
      "ZAG",
      29,
      "Itália"
    ],
    [
      "Nicolò Radaelli",
      17,
      "LE",
      23,
      "Itália"
    ],
    [
      "Stefano Cella",
      29,
      "LD",
      25,
      "Itália"
    ],
    [
      "David Wieser",
      10,
      "VOL",
      24,
      "Itália"
    ],
    [
      "Rares Ilie",
      8,
      "MC",
      23,
      "Romênia"
    ],
    [
      "Jean-Pierre Mboyo",
      6,
      "MEI",
      24,
      "Bélgica"
    ],
    [
      "Ismael Cajazzo",
      11,
      "MC",
      24,
      "Itália"
    ],
    [
      "Ettore Gliozzi",
      9,
      "ATA",
      31,
      "Itália"
    ],
    [
      "Matteo Spinaccè",
      7,
      "PE",
      20,
      "Itália"
    ],
    [
      "Davide Bragantini",
      30,
      "PD",
      23,
      "Itália"
    ],
    [
      "Vanja Vlahovic",
      2,
      "ATA",
      22,
      "Sérvia"
    ]
  ],
  "pisa": [
    [
      "Simone Scuffet",
      1,
      "GOL",
      30,
      "Itália"
    ],
    [
      "Leonardo Loria",
      22,
      "GOL",
      27,
      "Itália"
    ],
    [
      "Simone Canestrelli",
      5,
      "ZAG",
      26,
      "Itália"
    ],
    [
      "Samuele Angori",
      3,
      "ZAG",
      23,
      "Itália"
    ],
    [
      "Rosen Bozhinov",
      2,
      "LE",
      21,
      "Bulgária"
    ],
    [
      "Tomás Esteves",
      19,
      "LD",
      24,
      "Portugal"
    ],
    [
      "Mehdi Léris",
      7,
      "VOL",
      28,
      "Argélia"
    ],
    [
      "Ichem Ferrah",
      11,
      "MC",
      21,
      "França"
    ],
    [
      "Isak Vural",
      21,
      "MEI",
      20,
      "Turquia"
    ],
    [
      "Jacopo Frosali",
      24,
      "MC",
      24,
      "Itália"
    ],
    [
      "Matteo Tramoni",
      10,
      "ATA",
      26,
      "Itália"
    ],
    [
      "Filippo Pittarello",
      8,
      "PE",
      30,
      "Itália"
    ],
    [
      "Emanuele Rao",
      17,
      "PD",
      20,
      "Itália"
    ],
    [
      "Tommaso Marras",
      23,
      "ATA",
      22,
      "Itália"
    ]
  ],
  "avellino": [
    [
      "Jacopo Sassi",
      22,
      "GOL",
      23,
      "Itália"
    ],
    [
      "Antony Iannarilli",
      1,
      "GOL",
      36,
      "Itália"
    ],
    [
      "Marco Sala",
      3,
      "ZAG",
      27,
      "Itália"
    ],
    [
      "Armando Izzo",
      4,
      "ZAG",
      34,
      "Itália"
    ],
    [
      "Filippo Missori",
      2,
      "LE",
      22,
      "Itália"
    ],
    [
      "Alessandro Di Bitonto",
      5,
      "LD",
      24,
      "Itália"
    ],
    [
      "Luca Palmiero",
      6,
      "VOL",
      30,
      "Itália"
    ],
    [
      "Luca Di Maggio",
      8,
      "MC",
      21,
      "Itália"
    ],
    [
      "Dimitris Sounas",
      24,
      "MEI",
      32,
      "Grécia"
    ],
    [
      "Martin Palumbo",
      20,
      "MC",
      24,
      "Noruega"
    ],
    [
      "Luca Pandolfi",
      7,
      "ATA",
      28,
      "Itália"
    ],
    [
      "Walid Cheddira",
      9,
      "PE",
      28,
      "Marrocos"
    ],
    [
      "Daniel Fila",
      11,
      "PD",
      24,
      "Czechia"
    ],
    [
      "Raffaele Russo",
      10,
      "ATA",
      27,
      "Itália"
    ]
  ],
  "padova": [
    [
      "Louis Mouquet",
      1,
      "GOL",
      22,
      "Portugal"
    ],
    [
      "Alessandro Sorrentino",
      22,
      "GOL",
      24,
      "Itália"
    ],
    [
      "Antonio Barreca",
      3,
      "ZAG",
      31,
      "Itália"
    ],
    [
      "Matteo Lovato",
      5,
      "ZAG",
      26,
      "Itália"
    ],
    [
      "Lorenzo Carissoni",
      24,
      "LE",
      29,
      "Itália"
    ],
    [
      "Enrico Silletti",
      18,
      "LD",
      24,
      "Itália"
    ],
    [
      "Giovanni Giunti",
      6,
      "VOL",
      21,
      "Itália"
    ],
    [
      "Kevin Varas Marcillo",
      7,
      "MC",
      33,
      "Equador"
    ],
    [
      "Pietro Fusi",
      8,
      "MEI",
      28,
      "Itália"
    ],
    [
      "Francesco Di Mariano",
      23,
      "MC",
      30,
      "Itália"
    ],
    [
      "Gianluca Caprari",
      10,
      "ATA",
      33,
      "Itália"
    ],
    [
      "Luca Moro",
      9,
      "PE",
      25,
      "Itália"
    ],
    [
      "Alessandro Seghetti",
      11,
      "PD",
      22,
      "Itália"
    ],
    [
      "Kevin Lasagna",
      15,
      "ATA",
      34,
      "Itália"
    ]
  ],
  "sudtirol": [
    [
      "Lukas Ploner",
      1,
      "GOL",
      24,
      "Itália"
    ],
    [
      "Alessandro Plizzari",
      22,
      "GOL",
      26,
      "Itália"
    ],
    [
      "Riccardo Stivanello",
      4,
      "ZAG",
      22,
      "Itália"
    ],
    [
      "Davide Veroli",
      3,
      "ZAG",
      23,
      "Itália"
    ],
    [
      "Simone Davi",
      24,
      "LE",
      27,
      "Itália"
    ],
    [
      "Marco Varnier",
      13,
      "LD",
      28,
      "Itália"
    ],
    [
      "Simone Tronchin",
      5,
      "VOL",
      24,
      "Itália"
    ],
    [
      "Niklas Pyyhtia",
      8,
      "MC",
      23,
      "Finlândia"
    ],
    [
      "Fabio Rispoli",
      10,
      "MEI",
      20,
      "Itália"
    ],
    [
      "Fabian Tait",
      21,
      "MC",
      33,
      "Itália"
    ],
    [
      "Vasco Lopes",
      11,
      "ATA",
      27,
      "Cape Verde Islands"
    ],
    [
      "Rares Burnete",
      9,
      "PE",
      22,
      "Romênia"
    ],
    [
      "Kenny Mixtur",
      25,
      "PD",
      23,
      "Guadeloupe"
    ],
    [
      "Lorenzo Anghelè",
      17,
      "ATA",
      21,
      "Itália"
    ]
  ],
  "sampdoria": [
    [
      "Peter Vindahl Jensen",
      1,
      "GOL",
      28,
      "Dinamarca"
    ],
    [
      "Andrey Krastev",
      12,
      "GOL",
      18,
      "Bulgária"
    ],
    [
      "Stefan Gartenmann",
      3,
      "ZAG",
      29,
      "Suíça"
    ],
    [
      "Mattia Viti",
      2,
      "ZAG",
      24,
      "Itália"
    ],
    [
      "Bjorn Meijer",
      5,
      "LE",
      23,
      "Holanda"
    ],
    [
      "Alex Ferrari",
      25,
      "LD",
      32,
      "Itália"
    ],
    [
      "Liam Henderson",
      6,
      "VOL",
      30,
      "Escócia"
    ],
    [
      "Manuel Cicconi",
      7,
      "MC",
      29,
      "Itália"
    ],
    [
      "Tobias Lauritsen",
      9,
      "MEI",
      22,
      "Dinamarca"
    ],
    [
      "Yari Verschaeren",
      16,
      "MC",
      25,
      "Bélgica"
    ],
    [
      "Tjas Begic",
      11,
      "ATA",
      23,
      "Eslovênia"
    ],
    [
      "Yann Karamoh",
      14,
      "PE",
      28,
      "França"
    ],
    [
      "Danel Sinani",
      20,
      "PD",
      29,
      "Luxemburgo"
    ],
    [
      "Nikola Sekulov",
      18,
      "ATA",
      24,
      "Itália"
    ]
  ],
  "virtus_entella": [
    [
      "Matteo Tassara",
      1,
      "GOL",
      24,
      "Itália"
    ],
    [
      "Federico Del Frate",
      22,
      "GOL",
      31,
      "Itália"
    ],
    [
      "Andrea Tiritiello",
      6,
      "ZAG",
      31,
      "Itália"
    ],
    [
      "Luca Vignali",
      8,
      "ZAG",
      30,
      "Itália"
    ],
    [
      "Nicolas Previtali",
      3,
      "LE",
      31,
      "Argentina"
    ],
    [
      "Luca Parodi",
      23,
      "LD",
      31,
      "Itália"
    ],
    [
      "Niccolò Squizzato",
      5,
      "VOL",
      24,
      "Itália"
    ],
    [
      "Riccardo Turicchia",
      16,
      "MC",
      23,
      "Itália"
    ],
    [
      "Andrea Franzoni",
      24,
      "MEI",
      29,
      "Itália"
    ],
    [
      "Tommaso Annoni",
      18,
      "MC",
      24,
      "Itália"
    ],
    [
      "Luigi Cuppone",
      10,
      "ATA",
      29,
      "Itália"
    ],
    [
      "Bernat Guiu",
      11,
      "PE",
      26,
      "Espanha"
    ],
    [
      "Giacomo Corona",
      9,
      "PD",
      22,
      "Itália"
    ],
    [
      "Mattia Tirelli",
      17,
      "ATA",
      24,
      "Itália"
    ]
  ],
  "vicenza": [
    [
      "Fabrizio Bagheria",
      1,
      "GOL",
      25,
      "Itália"
    ],
    [
      "Mattia Basso",
      2,
      "GOL",
      18,
      "Itália"
    ],
    [
      "Riccardo Marchizza",
      5,
      "ZAG",
      28,
      "Itália"
    ],
    [
      "Maxime Leverbe",
      6,
      "ZAG",
      29,
      "França"
    ],
    [
      "Giuseppe Cuomo",
      14,
      "LE",
      28,
      "Itália"
    ],
    [
      "Tommaso Corazza",
      21,
      "LD",
      22,
      "Itália"
    ],
    [
      "Mattia Valoti",
      10,
      "VOL",
      33,
      "Itália"
    ],
    [
      "Alessandro Bellemo",
      8,
      "MC",
      31,
      "Itália"
    ],
    [
      "Marco Carraro",
      4,
      "MEI",
      28,
      "Itália"
    ],
    [
      "Francesco Catino",
      35,
      "MC",
      24,
      "Itália"
    ],
    [
      "Gabriele Moncini",
      11,
      "ATA",
      30,
      "Itália"
    ],
    [
      "Claudio Morra",
      9,
      "PE",
      31,
      "Itália"
    ],
    [
      "Nicola Rauti",
      7,
      "PD",
      26,
      "Itália"
    ],
    [
      "Filippo Alessio",
      24,
      "ATA",
      22,
      "Itália"
    ]
  ],
  "palermo": [
    [
      "Mattia Perin",
      1,
      "GOL",
      34,
      "Itália"
    ],
    [
      "Manfredi Nespola",
      12,
      "GOL",
      21,
      "Itália"
    ],
    [
      "Emmanuel Gyasi",
      11,
      "ZAG",
      32,
      "Gana"
    ],
    [
      "Tommaso Augello",
      3,
      "ZAG",
      32,
      "Itália"
    ],
    [
      "Mattia Bani",
      13,
      "LE",
      33,
      "Itália"
    ],
    [
      "Pietro Ceccaroni",
      32,
      "LD",
      31,
      "Itália"
    ],
    [
      "Antonio Palumbo",
      5,
      "VOL",
      30,
      "Itália"
    ],
    [
      "Claudio Gomes",
      6,
      "MC",
      26,
      "França"
    ],
    [
      "Filippo Ranocchia",
      10,
      "MEI",
      25,
      "Itália"
    ],
    [
      "Jacopo Segre",
      8,
      "MC",
      29,
      "Itália"
    ],
    [
      "Gabriel Strefezza",
      7,
      "ATA",
      29,
      "Brasil"
    ],
    [
      "Dominic Vavassori",
      9,
      "PE",
      21,
      "Itália"
    ],
    [
      "Joel Pohjanpalo",
      20,
      "PD",
      32,
      "Finlândia"
    ],
    [
      "Dennis Johnsen",
      17,
      "ATA",
      28,
      "Noruega"
    ]
  ],
  "frankfurt": [
    [
      "Noah Atubolu",
      1,
      "GOL",
      24,
      "Alemanha"
    ],
    [
      "Jens Grahl",
      33,
      "GOL",
      38,
      "Alemanha"
    ],
    [
      "Robin Koch",
      4,
      "ZAG",
      30,
      "Alemanha"
    ],
    [
      "Lilian Brassier",
      3,
      "ZAG",
      27,
      "França"
    ],
    [
      "Elias Baum",
      2,
      "LE",
      21,
      "Alemanha"
    ],
    [
      "Otávio",
      5,
      "LD",
      21,
      "Brasil"
    ],
    [
      "Timothy Chandler",
      22,
      "ZAG",
      36,
      "EUA"
    ],
    [
      "Farès Chaïbi",
      8,
      "VOL",
      24,
      "Argélia"
    ],
    [
      "Oscar Højlund",
      6,
      "MC",
      21,
      "Dinamarca"
    ],
    [
      "Ritsu Doan",
      20,
      "MEI",
      28,
      "Japão"
    ],
    [
      "Raphael Onyedika",
      25,
      "MC",
      25,
      "Nigéria"
    ],
    [
      "Noël Aséko",
      15,
      "VOL",
      21,
      "Alemanha"
    ],
    [
      "Jonathan Burkardt",
      9,
      "ATA",
      26,
      "Alemanha"
    ],
    [
      "Ansgar Knauff",
      7,
      "PE",
      24,
      "Alemanha"
    ],
    [
      "Younes Ebnoutalib",
      11,
      "PD",
      23,
      "Alemanha"
    ],
    [
      "Ayoube Amaimouni",
      29,
      "ATA",
      22,
      "Marrocos"
    ]
  ],
  "hamburg": [
    [
      "Daniel Heuer Fernandes",
      1,
      "GOL",
      34,
      "Portugal"
    ],
    [
      "Sander Tangvik",
      12,
      "GOL",
      24,
      "Noruega"
    ],
    [
      "David Møller Wolfe",
      3,
      "ZAG",
      24,
      "Noruega"
    ],
    [
      "Zakaria El Ouahdi",
      7,
      "ZAG",
      24,
      "Marrocos"
    ],
    [
      "Jordan Torunarigha",
      23,
      "LE",
      29,
      "Nigéria"
    ],
    [
      "Warmed Omari",
      17,
      "LD",
      26,
      "França"
    ],
    [
      "Miro Muheim",
      28,
      "ZAG",
      28,
      "Suíça"
    ],
    [
      "Albert Sambi Lokonga",
      6,
      "VOL",
      27,
      "Bélgica"
    ],
    [
      "Immanuel Pherai",
      10,
      "MC",
      25,
      "Suriname"
    ],
    [
      "Albert Grønbaek",
      11,
      "MEI",
      25,
      "Dinamarca"
    ],
    [
      "Bilal Nadir",
      4,
      "MC",
      23,
      "Marrocos"
    ],
    [
      "Martin Adeline",
      5,
      "VOL",
      23,
      "França"
    ],
    [
      "Terem Moffi",
      9,
      "ATA",
      27,
      "Nigéria"
    ],
    [
      "Yussuf Poulsen",
      15,
      "PE",
      32,
      "Dinamarca"
    ],
    [
      "Otto Stange",
      19,
      "PD",
      19,
      "Alemanha"
    ],
    [
      "Patson Daka",
      27,
      "ATA",
      28,
      "Zambia"
    ]
  ],
  "leverkusen": [
    [
      "Mark Flekken",
      1,
      "GOL",
      33,
      "Holanda"
    ],
    [
      "Janis Blaswich",
      28,
      "GOL",
      35,
      "Alemanha"
    ],
    [
      "Facundo Medina",
      2,
      "ZAG",
      27,
      "Argentina"
    ],
    [
      "Miguel Gutiérrez",
      3,
      "ZAG",
      25,
      "Espanha"
    ],
    [
      "Jarell Quansah",
      4,
      "LE",
      23,
      "Inglaterra"
    ],
    [
      "Loïc Badé",
      5,
      "LD",
      26,
      "França"
    ],
    [
      "Edmond Tapsoba",
      12,
      "ZAG",
      27,
      "Burkina Faso"
    ],
    [
      "Jonas Hofmann",
      7,
      "VOL",
      34,
      "Alemanha"
    ],
    [
      "Robert Andrich",
      8,
      "MC",
      32,
      "Alemanha"
    ],
    [
      "Malik Tillman",
      10,
      "MEI",
      24,
      "EUA"
    ],
    [
      "Ezequiel Fernández",
      6,
      "MC",
      24,
      "Argentina"
    ],
    [
      "Aleix García",
      24,
      "VOL",
      29,
      "Espanha"
    ],
    [
      "Martin Terrier",
      11,
      "ATA",
      29,
      "França"
    ],
    [
      "Afonso Moreira",
      9,
      "PE",
      21,
      "Portugal"
    ],
    [
      "Patrik Schick",
      14,
      "PD",
      30,
      "Czechia"
    ],
    [
      "Nathan Tella",
      23,
      "ATA",
      27,
      "Nigéria"
    ]
  ],
  "dortmund": [
    [
      "Gregor Kobel",
      1,
      "GOL",
      29,
      "Suíça"
    ],
    [
      "Patrick Drewes",
      30,
      "GOL",
      33,
      "Alemanha"
    ],
    [
      "Ramy Bensebaini",
      5,
      "ZAG",
      31,
      "Argélia"
    ],
    [
      "Waldemar Anton",
      3,
      "ZAG",
      30,
      "Alemanha"
    ],
    [
      "Nico Schlotterbeck",
      4,
      "LE",
      27,
      "Alemanha"
    ],
    [
      "Daniel Svensson",
      24,
      "LD",
      24,
      "Suécia"
    ],
    [
      "Kouakou Gadou",
      22,
      "ZAG",
      19,
      "França"
    ],
    [
      "Felix Nmecha",
      8,
      "VOL",
      26,
      "Alemanha"
    ],
    [
      "Jobe Bellingham",
      7,
      "MC",
      21,
      "Inglaterra"
    ],
    [
      "Emre Can",
      23,
      "MEI",
      32,
      "Alemanha"
    ],
    [
      "Marcel Sabitzer",
      20,
      "MC",
      32,
      "Áustria"
    ],
    [
      "Joey Veerman",
      25,
      "VOL",
      28,
      "Holanda"
    ],
    [
      "Serhou Guirassy",
      9,
      "ATA",
      30,
      "Guiné"
    ],
    [
      "Maximilian Beier",
      14,
      "PE",
      24,
      "Alemanha"
    ],
    [
      "Fábio Silva",
      21,
      "PD",
      24,
      "Portugal"
    ],
    [
      "Samuele Inácio",
      40,
      "ATA",
      18,
      "Itália"
    ]
  ],
  "gladbach": [
    [
      "Moritz Nicolas",
      1,
      "GOL",
      29,
      "Alemanha"
    ],
    [
      "Jan Olschowsky",
      23,
      "GOL",
      25,
      "Alemanha"
    ],
    [
      "Kevin Diks",
      4,
      "ZAG",
      30,
      "Indonesia"
    ],
    [
      "Kou Itakura",
      6,
      "ZAG",
      29,
      "Japão"
    ],
    [
      "Fabio Chiarodia",
      2,
      "LE",
      21,
      "Itália"
    ],
    [
      "Jan Leszczynski",
      5,
      "LD",
      19,
      "Polônia"
    ],
    [
      "Daiki Hashioka",
      14,
      "ZAG",
      27,
      "Japão"
    ],
    [
      "Kevin Stöger",
      7,
      "VOL",
      33,
      "Áustria"
    ],
    [
      "Franck Honorat",
      9,
      "MC",
      30,
      "França"
    ],
    [
      "Florian Neuhaus",
      10,
      "MEI",
      29,
      "Alemanha"
    ],
    [
      "Enzo Leopold",
      8,
      "MC",
      26,
      "Alemanha"
    ],
    [
      "Robin Hack",
      25,
      "VOL",
      28,
      "Alemanha"
    ],
    [
      "Tim Kleindienst",
      11,
      "ATA",
      31,
      "Alemanha"
    ],
    [
      "Isac Lidberg",
      3,
      "PE",
      28,
      "Suécia"
    ],
    [
      "Nicolas Kühn",
      19,
      "PD",
      26,
      "Alemanha"
    ],
    [
      "Shuto Machino",
      18,
      "ATA",
      27,
      "Japão"
    ]
  ],
  "union_berlin": [
    [
      "Frederik Ronnow",
      1,
      "GOL",
      34,
      "Dinamarca"
    ],
    [
      "Carl Klaus",
      25,
      "GOL",
      32,
      "Alemanha"
    ],
    [
      "Marvin Friedrich",
      5,
      "ZAG",
      31,
      "Alemanha"
    ],
    [
      "Felix Uduokhai",
      2,
      "ZAG",
      29,
      "Alemanha"
    ],
    [
      "Zeno Van Den Bosch",
      4,
      "LE",
      23,
      "Bélgica"
    ],
    [
      "Andrik Markgraf",
      3,
      "LD",
      20,
      "Alemanha"
    ],
    [
      "Josip Juranovic",
      18,
      "ZAG",
      31,
      "Croácia"
    ],
    [
      "Rani Khedira",
      8,
      "VOL",
      32,
      "Tunísia"
    ],
    [
      "Jeong Woo-Yeong",
      11,
      "MC",
      27,
      "Coreia do Sul"
    ],
    [
      "Aljoscha Kemlein",
      6,
      "MEI",
      22,
      "Alemanha"
    ],
    [
      "Janik Haberer",
      19,
      "MC",
      32,
      "Alemanha"
    ],
    [
      "Robert Skov",
      24,
      "VOL",
      30,
      "Dinamarca"
    ],
    [
      "Oliver Burke",
      7,
      "ATA",
      29,
      "Escócia"
    ],
    [
      "Livan Burcu",
      9,
      "PE",
      22,
      "Turquia"
    ],
    [
      "Emmanuel Latte Lath",
      29,
      "PD",
      27,
      "Alemanha"
    ],
    [
      "Marin Ljubicic",
      27,
      "ATA",
      24,
      "Croácia"
    ]
  ],
  "augsburg": [
    [
      "Finn Dahmen",
      1,
      "GOL",
      28,
      "Alemanha"
    ],
    [
      "Nediljko Labrovic",
      22,
      "GOL",
      27,
      "Croácia"
    ],
    [
      "Chrislain Matsima",
      5,
      "ZAG",
      24,
      "França"
    ],
    [
      "Seol Young-Woo",
      7,
      "ZAG",
      28,
      "Coreia do Sul"
    ],
    [
      "Calvin Brackelmann",
      2,
      "LE",
      27,
      "Alemanha"
    ],
    [
      "Hennes Behrens",
      16,
      "LD",
      21,
      "Alemanha"
    ],
    [
      "Jeffrey Gouweleeuw",
      6,
      "ZAG",
      35,
      "Holanda"
    ],
    [
      "Han-Noah Massengo",
      4,
      "VOL",
      25,
      "França"
    ],
    [
      "Mert Kömür",
      10,
      "MC",
      21,
      "Alemanha"
    ],
    [
      "Klaus Suso",
      8,
      "MEI",
      21,
      "Alemanha"
    ],
    [
      "Alexis Claude-Maurice",
      20,
      "MC",
      28,
      "França"
    ],
    [
      "Yannik Keitel",
      14,
      "VOL",
      26,
      "Alemanha"
    ],
    [
      "Michael Gregoritsch",
      11,
      "ATA",
      32,
      "Áustria"
    ],
    [
      "Rodrigo Ribeiro",
      9,
      "PE",
      21,
      "Portugal"
    ],
    [
      "Steve Mounié",
      15,
      "PD",
      32,
      "Benin"
    ],
    [
      "Faik Sakar",
      23,
      "ATA",
      18,
      "Alemanha"
    ]
  ],
  "cologne": [
    [
      "Marvin Schwäbe",
      1,
      "GOL",
      31,
      "Alemanha"
    ],
    [
      "Martin James",
      21,
      "GOL",
      18,
      "França"
    ],
    [
      "Borna Sosa",
      3,
      "ZAG",
      28,
      "Croácia"
    ],
    [
      "Timo Hübers",
      4,
      "ZAG",
      30,
      "Alemanha"
    ],
    [
      "Joel Schmied",
      2,
      "LE",
      28,
      "Suíça"
    ],
    [
      "Luka Lochoshvili",
      24,
      "LD",
      28,
      "Geórgia"
    ],
    [
      "Gideon Mensah",
      14,
      "ZAG",
      28,
      "Gana"
    ],
    [
      "Ellyes Skhiri",
      6,
      "VOL",
      31,
      "Tunísia"
    ],
    [
      "Tom Krauss",
      5,
      "MC",
      25,
      "Alemanha"
    ],
    [
      "Ísak Jóhannesson",
      8,
      "MEI",
      23,
      "Islândia"
    ],
    [
      "Said El Mala",
      10,
      "MC",
      20,
      "Alemanha"
    ],
    [
      "Alessio Castro-Montes",
      17,
      "VOL",
      29,
      "Bélgica"
    ],
    [
      "Luca Waldschmidt",
      7,
      "ATA",
      30,
      "Alemanha"
    ],
    [
      "Ragnar Ache",
      9,
      "PE",
      28,
      "Alemanha"
    ],
    [
      "Reigan Heskey",
      11,
      "PD",
      18,
      "Inglaterra"
    ],
    [
      "Imad Rondic",
      15,
      "ATA",
      27,
      "Alemanha"
    ]
  ],
  "paderborn": [
    [
      "Markus Schubert",
      1,
      "GOL",
      28,
      "Alemanha"
    ],
    [
      "Nahuel Nicolas Noll",
      15,
      "GOL",
      23,
      "Alemanha"
    ],
    [
      "Jonah Sticker",
      3,
      "ZAG",
      22,
      "Alemanha"
    ],
    [
      "Nyamekye Awortwie-Grant",
      4,
      "ZAG",
      26,
      "Alemanha"
    ],
    [
      "Ruben Müller",
      2,
      "LE",
      21,
      "Alemanha"
    ],
    [
      "Felix Götze",
      20,
      "LD",
      28,
      "Alemanha"
    ],
    [
      "Laurin Curda",
      17,
      "ZAG",
      25,
      "Alemanha"
    ],
    [
      "Tom Baack",
      6,
      "VOL",
      27,
      "Alemanha"
    ],
    [
      "Oliver Batista Meier",
      7,
      "MC",
      25,
      "Alemanha"
    ],
    [
      "Santiago Castaneda",
      5,
      "MEI",
      22,
      "EUA"
    ],
    [
      "Luka Djuric",
      8,
      "MC",
      23,
      "Sérvia"
    ],
    [
      "Raphael Obermair",
      23,
      "VOL",
      30,
      "Philippines"
    ],
    [
      "Rayan Philippe",
      9,
      "ATA",
      26,
      "França"
    ],
    [
      "Marvin Pieringer",
      18,
      "PE",
      27,
      "Alemanha"
    ],
    [
      "Albert Millgramm",
      19,
      "PD",
      22,
      "Alemanha"
    ],
    [
      "Sven Michel",
      11,
      "ATA",
      36,
      "Alemanha"
    ]
  ],
  "schalke": [
    [
      "Loris Karius",
      1,
      "GOL",
      33,
      "Alemanha"
    ],
    [
      "Kevin Müller",
      22,
      "GOL",
      35,
      "Alemanha"
    ],
    [
      "Timo Becker",
      5,
      "ZAG",
      29,
      "Alemanha"
    ],
    [
      "Robin Gosens",
      8,
      "ZAG",
      32,
      "Alemanha"
    ],
    [
      "Hasan Kurucay",
      4,
      "LE",
      29,
      "Turquia"
    ],
    [
      "Nikola Katic",
      25,
      "LD",
      30,
      "Bósnia"
    ],
    [
      "Adrian Gantenbein",
      17,
      "ZAG",
      25,
      "Suíça"
    ],
    [
      "Ron Schallenberg",
      6,
      "VOL",
      28,
      "Alemanha"
    ],
    [
      "Janik Bachmann",
      14,
      "MC",
      30,
      "Alemanha"
    ],
    [
      "Dejan Ljubicic",
      21,
      "MEI",
      29,
      "Áustria"
    ],
    [
      "Adil Aouchiche",
      24,
      "MC",
      24,
      "Argélia"
    ],
    [
      "Satoshi Tanaka",
      13,
      "VOL",
      24,
      "Japão"
    ],
    [
      "Moussa Sylla",
      9,
      "ATA",
      27,
      "Mali"
    ],
    [
      "Hwang Hee-Chan",
      7,
      "PE",
      30,
      "Coreia do Sul"
    ],
    [
      "Bryan Lasme",
      11,
      "PD",
      28,
      "França"
    ],
    [
      "Kenan Karaman",
      19,
      "ATA",
      32,
      "Turquia"
    ]
  ],
  "rb_leipzig": [
    [
      "Leopold Zingerle",
      25,
      "GOL",
      32,
      "Alemanha"
    ],
    [
      "Ørjan Nyland",
      1,
      "GOL",
      36,
      "Noruega"
    ],
    [
      "Willi Orbán",
      4,
      "ZAG",
      34,
      "Hungria"
    ],
    [
      "Maxime Estève",
      3,
      "ZAG",
      24,
      "França"
    ],
    [
      "Abdoul Koné",
      2,
      "LE",
      21,
      "França"
    ],
    [
      "Lukas Klostermann",
      16,
      "LD",
      30,
      "Alemanha"
    ],
    [
      "David Raum",
      22,
      "ZAG",
      28,
      "Alemanha"
    ],
    [
      "Antonio Nusa",
      7,
      "VOL",
      21,
      "Noruega"
    ],
    [
      "Ezechiel Banzuzi",
      6,
      "MC",
      21,
      "Holanda"
    ],
    [
      "Assan Ouédraogo",
      8,
      "MEI",
      20,
      "Alemanha"
    ],
    [
      "Toni Stefan Langsteiner",
      5,
      "MC",
      24,
      "Alemanha"
    ],
    [
      "Christoph Baumgartner",
      14,
      "VOL",
      27,
      "Áustria"
    ],
    [
      "Johan Bakayoko",
      11,
      "ATA",
      23,
      "Bélgica"
    ],
    [
      "Brajan Gruda",
      10,
      "PE",
      22,
      "Alemanha"
    ],
    [
      "Marc Guiu",
      9,
      "PD",
      20,
      "Espanha"
    ],
    [
      "Christopher Nkunku",
      28,
      "ATA",
      29,
      "França"
    ]
  ],
  "freiburg": [
    [
      "Mio Backhaus",
      1,
      "GOL",
      22,
      "Alemanha"
    ],
    [
      "Florian Müller",
      21,
      "GOL",
      29,
      "Alemanha"
    ],
    [
      "Philipp Lienhart",
      3,
      "ZAG",
      30,
      "Áustria"
    ],
    [
      "Lukas Kübler",
      17,
      "ZAG",
      34,
      "Alemanha"
    ],
    [
      "Anthony Jung",
      5,
      "LE",
      35,
      "Alemanha"
    ],
    [
      "Matthias Ginter",
      28,
      "LD",
      32,
      "Alemanha"
    ],
    [
      "Christian Günter",
      30,
      "ZAG",
      33,
      "Alemanha"
    ],
    [
      "Maximilian Eggestein",
      8,
      "VOL",
      30,
      "Alemanha"
    ],
    [
      "Patrick Osterhage",
      6,
      "MC",
      26,
      "Alemanha"
    ],
    [
      "Niklas Beste",
      19,
      "MEI",
      27,
      "Alemanha"
    ],
    [
      "Florent Muslija",
      23,
      "MC",
      28,
      "Kosovo"
    ],
    [
      "Yuito Suzuki",
      14,
      "VOL",
      25,
      "Japão"
    ],
    [
      "Lucas Höler",
      9,
      "ATA",
      32,
      "Alemanha"
    ],
    [
      "Derry Scherhant",
      7,
      "PE",
      24,
      "Alemanha"
    ],
    [
      "Cyriaque Irié",
      22,
      "PD",
      21,
      "Burkina Faso"
    ],
    [
      "Igor Matanovic",
      31,
      "ATA",
      23,
      "Croácia"
    ]
  ],
  "mainz": [
    [
      "Alexander Schwolow",
      1,
      "GOL",
      34,
      "Alemanha"
    ],
    [
      "Robin Zentner",
      27,
      "GOL",
      32,
      "Alemanha"
    ],
    [
      "Stefan Posch",
      4,
      "ZAG",
      29,
      "Áustria"
    ],
    [
      "Phillipp Mwene",
      2,
      "ZAG",
      32,
      "Áustria"
    ],
    [
      "Fabio Gruber",
      3,
      "LE",
      24,
      "Peru"
    ],
    [
      "Danny da Costa",
      21,
      "LD",
      33,
      "Alemanha"
    ],
    [
      "Anthony Caci",
      19,
      "ZAG",
      29,
      "França"
    ],
    [
      "Lee Jae-Sung",
      7,
      "VOL",
      34,
      "Coreia do Sul"
    ],
    [
      "Nadiem Amiri",
      10,
      "MC",
      30,
      "Alemanha"
    ],
    [
      "Eric Martel",
      5,
      "MEI",
      24,
      "Alemanha"
    ],
    [
      "Paul Nebel",
      8,
      "MC",
      24,
      "Alemanha"
    ],
    [
      "Kaishu Sano",
      6,
      "VOL",
      26,
      "Japão"
    ],
    [
      "Phillip Tietz",
      9,
      "ATA",
      29,
      "Alemanha"
    ],
    [
      "Ransford-Yeboah Königsdörffer",
      11,
      "PE",
      25,
      "Gana"
    ],
    [
      "Sheraldo Becker",
      23,
      "PD",
      31,
      "Suriname"
    ],
    [
      "Benedict Hollerbach",
      17,
      "ATA",
      25,
      "Alemanha"
    ]
  ],
  "elversberg": [
    [
      "Nicolas Kristof",
      20,
      "GOL",
      27,
      "Áustria"
    ],
    [
      "Elias Etringer",
      12,
      "GOL",
      24,
      "Alemanha"
    ],
    [
      "Florian Le Joncour",
      3,
      "ZAG",
      31,
      "França"
    ],
    [
      "Nicholas Mickelson",
      2,
      "ZAG",
      27,
      "Thailand"
    ],
    [
      "Luis Seifert",
      4,
      "LE",
      22,
      "Alemanha"
    ],
    [
      "Lasse Günther",
      21,
      "LD",
      23,
      "Alemanha"
    ],
    [
      "Lukas Finn Pinckert",
      19,
      "ZAG",
      26,
      "Alemanha"
    ],
    [
      "Amara Conde",
      6,
      "VOL",
      29,
      "Alemanha"
    ],
    [
      "Lukasz Poreba",
      8,
      "MC",
      26,
      "Polônia"
    ],
    [
      "Maurice Krattenmacher",
      7,
      "MEI",
      21,
      "Alemanha"
    ],
    [
      "Noah Darvich",
      10,
      "MC",
      20,
      "Alemanha"
    ],
    [
      "Luca Schnellbacher",
      24,
      "VOL",
      32,
      "Alemanha"
    ],
    [
      "Noel Futkeu",
      9,
      "ATA",
      24,
      "Alemanha"
    ],
    [
      "Luca Pfeiffer",
      16,
      "PE",
      30,
      "Alemanha"
    ],
    [
      "Lukas Petkov",
      25,
      "PD",
      26,
      "Bulgária"
    ],
    [
      "Raif Adam",
      15,
      "ATA",
      21,
      "Alemanha"
    ]
  ],
  "hoffenheim": [
    [
      "Oliver Baumann",
      1,
      "GOL",
      36,
      "Alemanha"
    ],
    [
      "Luca Philipp",
      37,
      "GOL",
      26,
      "Alemanha"
    ],
    [
      "Ozan Kabak",
      5,
      "ZAG",
      26,
      "Turquia"
    ],
    [
      "Robin Hranác",
      2,
      "ZAG",
      26,
      "Czechia"
    ],
    [
      "Sean Dulic",
      4,
      "LE",
      24,
      "Alemanha"
    ],
    [
      "Bernardo",
      13,
      "LD",
      31,
      "Brasil"
    ],
    [
      "Valentin Gendrey",
      15,
      "ZAG",
      26,
      "França"
    ],
    [
      "Patrick Wimmer",
      8,
      "VOL",
      25,
      "Áustria"
    ],
    [
      "Leon Avdullahu",
      7,
      "MC",
      22,
      "Kosovo"
    ],
    [
      "Wouter Burger",
      18,
      "MEI",
      25,
      "Holanda"
    ],
    [
      "Bambasé Conté",
      20,
      "MC",
      23,
      "Alemanha"
    ],
    [
      "Luis Engelns",
      16,
      "VOL",
      19,
      "Alemanha"
    ],
    [
      "Adam Hlozek",
      10,
      "ATA",
      24,
      "Czechia"
    ],
    [
      "Fisnik Asllani",
      11,
      "PE",
      24,
      "Kosovo"
    ],
    [
      "Max Moerstedt",
      9,
      "PD",
      20,
      "Alemanha"
    ],
    [
      "Tim Lemperle",
      19,
      "ATA",
      24,
      "Alemanha"
    ]
  ],
  "stuttgart": [
    [
      "Fabian Bredlow",
      1,
      "GOL",
      31,
      "Alemanha"
    ],
    [
      "Marius Funk",
      33,
      "GOL",
      30,
      "Alemanha"
    ],
    [
      "Maximilian Mittelstädt",
      7,
      "ZAG",
      29,
      "Alemanha"
    ],
    [
      "Josha Vagnoman",
      4,
      "ZAG",
      26,
      "Alemanha"
    ],
    [
      "Ramon Hendriks",
      3,
      "LE",
      25,
      "Holanda"
    ],
    [
      "Ameen Al Dakhil",
      2,
      "LD",
      24,
      "Bélgica"
    ],
    [
      "Dan-Axel Zagadou",
      23,
      "ZAG",
      27,
      "França"
    ],
    [
      "Chris Führich",
      10,
      "VOL",
      28,
      "Alemanha"
    ],
    [
      "Angelo Stiller",
      6,
      "MC",
      25,
      "Alemanha"
    ],
    [
      "Bilal El Khannouss",
      11,
      "MEI",
      22,
      "Marrocos"
    ],
    [
      "Grischa Prömel",
      21,
      "MC",
      31,
      "Alemanha"
    ],
    [
      "Atakan Karazor",
      16,
      "VOL",
      30,
      "Turquia"
    ],
    [
      "Ermedin Demirovic",
      9,
      "ATA",
      28,
      "Bósnia"
    ],
    [
      "Tiago Tomás",
      8,
      "PE",
      24,
      "Portugal"
    ],
    [
      "Jamie Leweling",
      18,
      "PD",
      25,
      "Alemanha"
    ],
    [
      "Dzenan Pejcinovic",
      17,
      "ATA",
      21,
      "Alemanha"
    ]
  ],
  "bremen": [
    [
      "Karl Hein",
      1,
      "GOL",
      24,
      "Estonia"
    ],
    [
      "Markus Kolke",
      25,
      "GOL",
      36,
      "Alemanha"
    ],
    [
      "Mitchell Weiser",
      8,
      "ZAG",
      32,
      "Alemanha"
    ],
    [
      "Niklas Stark",
      4,
      "ZAG",
      31,
      "Alemanha"
    ],
    [
      "Amos Pieper",
      5,
      "LE",
      28,
      "Alemanha"
    ],
    [
      "Olivier Deman",
      2,
      "LD",
      26,
      "Bélgica"
    ],
    [
      "Oskar Wójcik",
      3,
      "ZAG",
      23,
      "Polônia"
    ],
    [
      "Jens Stage",
      6,
      "VOL",
      30,
      "Dinamarca"
    ],
    [
      "Ludovit Reis",
      15,
      "MC",
      26,
      "Holanda"
    ],
    [
      "Senne Lynen",
      14,
      "MEI",
      27,
      "Bélgica"
    ],
    [
      "Chuki",
      20,
      "MC",
      22,
      "Espanha"
    ],
    [
      "Dariusz Stalmach",
      23,
      "VOL",
      21,
      "Polônia"
    ],
    [
      "Niclas Füllkrug",
      10,
      "ATA",
      33,
      "Alemanha"
    ],
    [
      "Keke Topp",
      9,
      "PE",
      22,
      "Alemanha"
    ],
    [
      "Justin Njinmah",
      11,
      "PD",
      26,
      "Alemanha"
    ],
    [
      "Marco Grüll",
      17,
      "ATA",
      28,
      "Áustria"
    ]
  ],
  "magdeburg": [
    [
      "Dominik Reimann",
      1,
      "GOL",
      29,
      "Alemanha"
    ],
    [
      "Noah Kruth",
      30,
      "GOL",
      23,
      "Alemanha"
    ],
    [
      "Tobias Müller",
      5,
      "ZAG",
      32,
      "Alemanha"
    ],
    [
      "Herbert Bockhorn",
      7,
      "ZAG",
      31,
      "Uganda"
    ],
    [
      "Paul Jaeckel",
      6,
      "LE",
      28,
      "Alemanha"
    ],
    [
      "Eldin Dzogovic",
      4,
      "LD",
      23,
      "Luxemburgo"
    ],
    [
      "Moritz-Broni Kwarteng",
      10,
      "VOL",
      28,
      "Alemanha"
    ],
    [
      "Felipe Chávez",
      11,
      "MC",
      19,
      "Peru"
    ],
    [
      "Falko Michel",
      21,
      "MEI",
      25,
      "Alemanha"
    ],
    [
      "Tony Reitz",
      14,
      "MC",
      24,
      "Alemanha"
    ],
    [
      "Emmanuel Iyoha",
      8,
      "ATA",
      29,
      "Alemanha"
    ],
    [
      "Roko Simic",
      9,
      "PE",
      23,
      "Croácia"
    ],
    [
      "Baris Atik",
      23,
      "PD",
      31,
      "Turquia"
    ],
    [
      "Mateusz Zukowski",
      22,
      "ATA",
      25,
      "Polônia"
    ]
  ],
  "d_dresden": [
    [
      "Tim Schreiber",
      1,
      "GOL",
      24,
      "Alemanha"
    ],
    [
      "Lennart Grill",
      22,
      "GOL",
      27,
      "Alemanha"
    ],
    [
      "Kenneth Schmidt",
      4,
      "ZAG",
      24,
      "Alemanha"
    ],
    [
      "Ahmet Muhamedbegovic",
      17,
      "ZAG",
      28,
      "Áustria"
    ],
    [
      "Alexander Rossipal",
      19,
      "LE",
      30,
      "Alemanha"
    ],
    [
      "Brooklyn Ezeh",
      14,
      "LD",
      25,
      "Alemanha"
    ],
    [
      "Nicolai Rapp",
      6,
      "VOL",
      30,
      "Alemanha"
    ],
    [
      "Luca Herrmann",
      8,
      "MC",
      27,
      "Alemanha"
    ],
    [
      "Jakob Lemmer",
      10,
      "MEI",
      26,
      "Alemanha"
    ],
    [
      "Tobias Raschl",
      21,
      "MC",
      26,
      "Alemanha"
    ],
    [
      "Vincent Vermeij",
      9,
      "ATA",
      32,
      "Holanda"
    ],
    [
      "Kennedy Okpala",
      7,
      "PE",
      22,
      "Alemanha"
    ],
    [
      "Kaan Inanoglu",
      11,
      "PD",
      21,
      "EUA"
    ],
    [
      "Nils Froling",
      16,
      "ATA",
      26,
      "Suécia"
    ]
  ],
  "1_fc_nurnberg": [
    [
      "Jan Reichert",
      1,
      "GOL",
      25,
      "Alemanha"
    ],
    [
      "Robin Lisewski",
      13,
      "GOL",
      20,
      "Polônia"
    ],
    [
      "Styopa Mkrtchyan",
      5,
      "ZAG",
      23,
      "Armênia"
    ],
    [
      "Alexios Kalogeropoulos",
      4,
      "ZAG",
      22,
      "Grécia"
    ],
    [
      "Giannis Masouras",
      21,
      "LE",
      30,
      "Grécia"
    ],
    [
      "Mikayil Faye",
      15,
      "LD",
      22,
      "Senegal"
    ],
    [
      "Julian Justvan",
      10,
      "VOL",
      28,
      "Alemanha"
    ],
    [
      "Adam Markhiev",
      6,
      "MC",
      24,
      "Finlândia"
    ],
    [
      "Javier Fernández",
      8,
      "MEI",
      20,
      "Espanha"
    ],
    [
      "Finn Becker",
      22,
      "MC",
      26,
      "Alemanha"
    ],
    [
      "Sigurd Haugen",
      9,
      "ATA",
      29,
      "Noruega"
    ],
    [
      "William Bøving",
      11,
      "PE",
      23,
      "Dinamarca"
    ],
    [
      "Rayan Ghrieb",
      7,
      "PD",
      27,
      "França"
    ],
    [
      "Piet Scobel",
      19,
      "ATA",
      21,
      "Alemanha"
    ]
  ],
  "bielefeld": [
    [
      "Jonas Kersken",
      1,
      "GOL",
      26,
      "Alemanha"
    ],
    [
      "Leo Oppermann",
      18,
      "GOL",
      25,
      "Alemanha"
    ],
    [
      "Maximilian Bauer",
      5,
      "ZAG",
      26,
      "Alemanha"
    ],
    [
      "Joe Felix",
      3,
      "ZAG",
      27,
      "Inglaterra"
    ],
    [
      "Henri Koudossou",
      7,
      "LE",
      27,
      "Alemanha"
    ],
    [
      "Felix Hagmann",
      2,
      "LD",
      22,
      "Alemanha"
    ],
    [
      "Marvin Mehlem",
      6,
      "VOL",
      29,
      "Alemanha"
    ],
    [
      "Sam Schreck",
      8,
      "MC",
      27,
      "Alemanha"
    ],
    [
      "Jannik Rochelt",
      10,
      "MEI",
      28,
      "Alemanha"
    ],
    [
      "Stefano Russo",
      21,
      "MC",
      26,
      "Alemanha"
    ],
    [
      "David Min",
      9,
      "ATA",
      27,
      "Holanda"
    ],
    [
      "Joel Grodowski",
      11,
      "PE",
      29,
      "Alemanha"
    ],
    [
      "Monju Momuluh",
      14,
      "PD",
      24,
      "Alemanha"
    ],
    [
      "Isaiah Young",
      30,
      "ATA",
      28,
      "EUA"
    ]
  ],
  "cottbus": [
    [
      "Marcel Lotka",
      1,
      "GOL",
      25,
      "Polônia"
    ],
    [
      "Kevin Kratzsch",
      29,
      "GOL",
      24,
      "Alemanha"
    ],
    [
      "Tim Campulka",
      4,
      "ZAG",
      27,
      "Alemanha"
    ],
    [
      "Henry Rorig",
      3,
      "ZAG",
      26,
      "Alemanha"
    ],
    [
      "King Manu",
      2,
      "LE",
      23,
      "Alemanha"
    ],
    [
      "Axel Borgmann",
      20,
      "LD",
      32,
      "Alemanha"
    ],
    [
      "Jonas Hofmann",
      6,
      "VOL",
      34,
      "Alemanha"
    ],
    [
      "Tolcay Cigerci",
      10,
      "MC",
      31,
      "Turquia"
    ],
    [
      "Dominik Pelivan",
      5,
      "MEI",
      30,
      "Alemanha"
    ],
    [
      "Lukas Michelbrink",
      8,
      "MC",
      21,
      "Lithuania"
    ],
    [
      "Christian Kinsombi",
      7,
      "ATA",
      27,
      "Alemanha"
    ],
    [
      "Lucas Copado",
      9,
      "PE",
      22,
      "Alemanha"
    ],
    [
      "Moritz Hannemann",
      11,
      "PD",
      28,
      "Alemanha"
    ],
    [
      "Erik Engelhardt",
      18,
      "ATA",
      28,
      "Alemanha"
    ]
  ],
  "heidenheim": [
    [
      "Frank Feller",
      1,
      "GOL",
      22,
      "Alemanha"
    ],
    [
      "Thomas Dähne",
      33,
      "GOL",
      32,
      "Alemanha"
    ],
    [
      "Patrick Mainka",
      6,
      "ZAG",
      32,
      "Alemanha"
    ],
    [
      "Marnon Busch",
      2,
      "ZAG",
      32,
      "Alemanha"
    ],
    [
      "Tim Siersleben",
      4,
      "LE",
      26,
      "Alemanha"
    ],
    [
      "Leart Paqarada",
      23,
      "LD",
      32,
      "Kosovo"
    ],
    [
      "Jan Schöppner",
      3,
      "VOL",
      27,
      "Alemanha"
    ],
    [
      "Paul Hennrich",
      8,
      "MC",
      21,
      "Alemanha"
    ],
    [
      "Julian Niehues",
      16,
      "MEI",
      25,
      "Alemanha"
    ],
    [
      "Luca Kerber",
      20,
      "MC",
      24,
      "Alemanha"
    ],
    [
      "Budu Zivzivadze",
      11,
      "ATA",
      32,
      "Geórgia"
    ],
    [
      "Christian Conteh",
      10,
      "PE",
      27,
      "Alemanha"
    ],
    [
      "Mathias Honsak",
      17,
      "PD",
      30,
      "Áustria"
    ],
    [
      "Marcel Costly",
      24,
      "ATA",
      31,
      "Alemanha"
    ]
  ],
  "hannover": [
    [
      "Pascal Loretz",
      1,
      "GOL",
      23,
      "Suíça"
    ],
    [
      "Leo Weinkauf",
      30,
      "GOL",
      30,
      "Alemanha"
    ],
    [
      "Virgil Ghita",
      5,
      "ZAG",
      28,
      "Romênia"
    ],
    [
      "Boris Tomiak",
      3,
      "ZAG",
      28,
      "Alemanha"
    ],
    [
      "Jean Hugonet",
      4,
      "LE",
      27,
      "França"
    ],
    [
      "Bastian Allgeier",
      17,
      "LD",
      24,
      "Alemanha"
    ],
    [
      "Marcel Hartel",
      10,
      "VOL",
      30,
      "Alemanha"
    ],
    [
      "Waniss Taibi",
      8,
      "MC",
      24,
      "França"
    ],
    [
      "Stefán Teitur Thórdarson",
      23,
      "MEI",
      28,
      "Islândia"
    ],
    [
      "Franz Roggow",
      13,
      "MC",
      24,
      "Alemanha"
    ],
    [
      "Mustapha Bundu",
      7,
      "ATA",
      29,
      "Sierra Leone"
    ],
    [
      "Benjamin Kallman",
      9,
      "PE",
      28,
      "Finlândia"
    ],
    [
      "Benedikt Pichler",
      11,
      "PD",
      29,
      "Áustria"
    ],
    [
      "Husseyn Chakroun",
      14,
      "ATA",
      22,
      "Lebanon"
    ]
  ],
  "st_pauli": [
    [
      "Ben Voll",
      1,
      "GOL",
      26,
      "Alemanha"
    ],
    [
      "Dimitar Mitov",
      33,
      "GOL",
      29,
      "Bulgária"
    ],
    [
      "Marcus Mathiesen",
      6,
      "ZAG",
      30,
      "Dinamarca"
    ],
    [
      "David Nemeth",
      4,
      "ZAG",
      25,
      "Áustria"
    ],
    [
      "Arkadiusz Pyrka",
      11,
      "LE",
      24,
      "Polônia"
    ],
    [
      "Rony Jansson",
      2,
      "LD",
      22,
      "Finlândia"
    ],
    [
      "Eric Smith",
      8,
      "VOL",
      29,
      "Suécia"
    ],
    [
      "Gísli Thórdarson",
      5,
      "MC",
      22,
      "Islândia"
    ],
    [
      "Mathias Rasmussen",
      20,
      "MEI",
      31,
      "Dinamarca"
    ],
    [
      "Connor Metcalfe",
      24,
      "MC",
      27,
      "Austrália"
    ],
    [
      "Branimir Hrgota",
      10,
      "ATA",
      33,
      "Suécia"
    ],
    [
      "Abdoulie Ceesay",
      9,
      "PE",
      22,
      "Gambia"
    ],
    [
      "Youssoupha Niang",
      7,
      "PD",
      20,
      "Alemanha"
    ],
    [
      "Martijn Kaars",
      19,
      "ATA",
      27,
      "Holanda"
    ]
  ],
  "darmstadt": [
    [
      "Marcel Schuhen",
      1,
      "GOL",
      33,
      "Alemanha"
    ],
    [
      "Benedikt Börner",
      24,
      "GOL",
      20,
      "Alemanha"
    ],
    [
      "Patric Pfeiffer",
      6,
      "ZAG",
      27,
      "Gana"
    ],
    [
      "Florian Kleinhansl",
      3,
      "ZAG",
      26,
      "Alemanha"
    ],
    [
      "Grayson Dettoni",
      4,
      "LE",
      21,
      "Itália"
    ],
    [
      "Raoul Petretta",
      18,
      "LD",
      29,
      "Itália"
    ],
    [
      "Marco Richter",
      5,
      "VOL",
      29,
      "Alemanha"
    ],
    [
      "Noah Weißhaupt",
      7,
      "MC",
      25,
      "Alemanha"
    ],
    [
      "Nicolas Verkooijen",
      10,
      "MEI",
      20,
      "Bélgica"
    ],
    [
      "Carlo Sickinger",
      23,
      "MC",
      29,
      "Alemanha"
    ],
    [
      "Luca Marseiler",
      8,
      "ATA",
      29,
      "Alemanha"
    ],
    [
      "Ibrahim El Kadiri",
      11,
      "PE",
      24,
      "Marrocos"
    ],
    [
      "Lee Ho-Jae",
      9,
      "PD",
      26,
      "Alemanha"
    ],
    [
      "Fynn-Luca Lakenmacher",
      19,
      "ATA",
      26,
      "Alemanha"
    ]
  ],
  "karlsruher": [
    [
      "Hans Christian Bernat",
      1,
      "GOL",
      26,
      "Dinamarca"
    ],
    [
      "Ferdinand Gebert",
      18,
      "GOL",
      24,
      "Alemanha"
    ],
    [
      "Helintón",
      4,
      "ZAG",
      31,
      "Brasil"
    ],
    [
      "Deniz Ofli",
      3,
      "ZAG",
      19,
      "Turquia"
    ],
    [
      "Sandro Tremoulet",
      24,
      "LE",
      27,
      "Madagascar"
    ],
    [
      "Paul Scholl",
      15,
      "LD",
      20,
      "Alemanha"
    ],
    [
      "Marvin Wanitzek",
      10,
      "VOL",
      33,
      "Alemanha"
    ],
    [
      "Santeri Vaananen",
      6,
      "MC",
      24,
      "Finlândia"
    ],
    [
      "Kevin Wiethaup",
      7,
      "MEI",
      21,
      "Alemanha"
    ],
    [
      "Noel Eichinger",
      11,
      "MC",
      25,
      "Alemanha"
    ],
    [
      "Moritz Broschinski",
      9,
      "ATA",
      26,
      "Alemanha"
    ],
    [
      "Shio Fukuda",
      13,
      "PE",
      22,
      "Japão"
    ],
    [
      "Eymen Laghrissi",
      17,
      "PD",
      18,
      "Alemanha"
    ],
    [
      "John Davis Meyer",
      27,
      "ATA",
      24,
      "Alemanha"
    ]
  ],
  "kaiserslautern": [
    [
      "Julian Krahl",
      1,
      "GOL",
      26,
      "Alemanha"
    ],
    [
      "Yannick Onohiol",
      34,
      "GOL",
      24,
      "Alemanha"
    ],
    [
      "Simon Asta",
      2,
      "ZAG",
      25,
      "Alemanha"
    ],
    [
      "Maxwell Gyamfi",
      4,
      "ZAG",
      26,
      "Alemanha"
    ],
    [
      "Alex Murphy",
      3,
      "LE",
      22,
      "Republic of Ireland"
    ],
    [
      "Kelven Frees",
      5,
      "LD",
      21,
      "Alemanha"
    ],
    [
      "Marlon Ritter",
      7,
      "VOL",
      32,
      "Alemanha"
    ],
    [
      "Fabian Kunze",
      6,
      "MC",
      28,
      "Alemanha"
    ],
    [
      "Semih Sahin",
      8,
      "MEI",
      27,
      "Alemanha"
    ],
    [
      "Naatan Skyttä",
      15,
      "MC",
      24,
      "Finlândia"
    ],
    [
      "Ivan Prtajin",
      9,
      "ATA",
      30,
      "Croácia"
    ],
    [
      "Ibrahim Kanate",
      11,
      "PE",
      20,
      "Mali"
    ],
    [
      "Mergim Berisha",
      20,
      "PD",
      28,
      "Alemanha"
    ],
    [
      "Erencan Yardimci",
      17,
      "ATA",
      24,
      "Turquia"
    ]
  ],
  "e_braunschweig": [
    [
      "Ron-Thorben Hofmann",
      1,
      "GOL",
      27,
      "Alemanha"
    ],
    [
      "Benjamin Uphoff",
      32,
      "GOL",
      33,
      "Alemanha"
    ],
    [
      "Noah Katterbach",
      3,
      "ZAG",
      25,
      "Alemanha"
    ],
    [
      "Frederik Jakel",
      5,
      "ZAG",
      25,
      "Alemanha"
    ],
    [
      "Andi Hoti",
      4,
      "LE",
      23,
      "Kosovo"
    ],
    [
      "Kevin Ehlers",
      21,
      "LD",
      25,
      "Alemanha"
    ],
    [
      "Florian Flick",
      6,
      "VOL",
      26,
      "Alemanha"
    ],
    [
      "Mehmet Can Aydin",
      8,
      "MC",
      24,
      "Turquia"
    ],
    [
      "Samuele Di Benedetto",
      10,
      "MEI",
      21,
      "Alemanha"
    ],
    [
      "Yann Sturm",
      7,
      "MC",
      21,
      "Alemanha"
    ],
    [
      "Maximilian Entrup",
      9,
      "ATA",
      29,
      "Áustria"
    ],
    [
      "Jovan Mijatovic",
      11,
      "PE",
      21,
      "Sérvia"
    ],
    [
      "Aaron Opoku",
      17,
      "PD",
      27,
      "Alemanha"
    ],
    [
      "Sidi Sané",
      24,
      "ATA",
      23,
      "Alemanha"
    ]
  ],
  "hertha": [
    [
      "Konstantin Heide",
      13,
      "GOL",
      20,
      "Alemanha"
    ],
    [
      "Marius Gersbeck",
      35,
      "GOL",
      31,
      "Alemanha"
    ],
    [
      "Julian Eitscberger",
      2,
      "ZAG",
      22,
      "Alemanha"
    ],
    [
      "Mads Pedersen",
      22,
      "ZAG",
      30,
      "Dinamarca"
    ],
    [
      "Niklas Kolbe",
      27,
      "LE",
      30,
      "Alemanha"
    ],
    [
      "Márton Dárdai",
      31,
      "LD",
      24,
      "Hungria"
    ],
    [
      "Kevin Sessa",
      8,
      "VOL",
      26,
      "Alemanha"
    ],
    [
      "Boris Lum",
      21,
      "MC",
      19,
      "Alemanha"
    ],
    [
      "Paul Seguin",
      30,
      "MEI",
      31,
      "Alemanha"
    ],
    [
      "Soufian Gouram",
      33,
      "MC",
      20,
      "Estonia"
    ],
    [
      "Josip Brekalo",
      7,
      "ATA",
      28,
      "Croácia"
    ],
    [
      "Gustaf Nilsson",
      9,
      "PE",
      29,
      "Suécia"
    ],
    [
      "Sebastian Gronning",
      17,
      "PD",
      29,
      "Dinamarca"
    ],
    [
      "Jon Dagur Thorsteinsson",
      23,
      "ATA",
      28,
      "Islândia"
    ]
  ],
  "holstein_kiel": [
    [
      "Timon Weiner",
      1,
      "GOL",
      27,
      "Alemanha"
    ],
    [
      "Marcel Engelhardt",
      31,
      "GOL",
      33,
      "Alemanha"
    ],
    [
      "Sebastian Schonlau",
      4,
      "ZAG",
      32,
      "Alemanha"
    ],
    [
      "Niko Takahashi",
      3,
      "ZAG",
      21,
      "Japão"
    ],
    [
      "Frederik Roslyng",
      2,
      "LE",
      21,
      "Dinamarca"
    ],
    [
      "Lasse Rosenboom",
      23,
      "LD",
      24,
      "Alemanha"
    ],
    [
      "Guillermo Balzi",
      8,
      "VOL",
      25,
      "Argentina"
    ],
    [
      "Jonas Therkelsen",
      10,
      "MC",
      23,
      "Noruega"
    ],
    [
      "Taisei Abe",
      24,
      "MEI",
      22,
      "Japão"
    ],
    [
      "Kasper Davidsen",
      15,
      "MC",
      21,
      "Dinamarca"
    ],
    [
      "Steven Skrzybski",
      7,
      "ATA",
      34,
      "Alemanha"
    ],
    [
      "Giorgi Kvilitaia",
      9,
      "PE",
      33,
      "Geórgia"
    ],
    [
      "Gyan De Regt",
      11,
      "PD",
      23,
      "Holanda"
    ],
    [
      "Adrian Kapralik",
      20,
      "ATA",
      24,
      "Eslováquia"
    ]
  ],
  "greuther_furth": [
    [
      "Florian Hellstern",
      1,
      "GOL",
      19,
      "Alemanha"
    ],
    [
      "Christian Ortag",
      39,
      "GOL",
      31,
      "Alemanha"
    ],
    [
      "Maxim Dal",
      5,
      "ZAG",
      20,
      "Alemanha"
    ],
    [
      "Elias Benkara",
      4,
      "ZAG",
      19,
      "Argélia"
    ],
    [
      "Lukas Reich",
      2,
      "LE",
      20,
      "Alemanha"
    ],
    [
      "Jannick Dehm",
      23,
      "LD",
      30,
      "Alemanha"
    ],
    [
      "Shinta Appelkamp",
      8,
      "VOL",
      26,
      "Alemanha"
    ],
    [
      "Ole Pohlmann",
      10,
      "MC",
      25,
      "Alemanha"
    ],
    [
      "Aaron Keller",
      11,
      "MEI",
      22,
      "Suíça"
    ],
    [
      "Sacha Bansé",
      6,
      "MC",
      25,
      "Burkina Faso"
    ],
    [
      "Jordan Pefok",
      9,
      "ATA",
      30,
      "EUA"
    ],
    [
      "Dennis Srbeny",
      7,
      "PE",
      32,
      "Alemanha"
    ],
    [
      "Benjamin Zank",
      19,
      "PD",
      22,
      "Alemanha"
    ],
    [
      "Omar Sillah",
      42,
      "ATA",
      23,
      "Alemanha"
    ]
  ],
  "monaco": [
    [
      "Philipp Köhn",
      16,
      "GOL",
      28,
      "Suíça"
    ],
    [
      "Lukas Hradecky",
      1,
      "GOL",
      37,
      "Finlândia"
    ],
    [
      "Jordan Teze",
      4,
      "ZAG",
      27,
      "Holanda"
    ],
    [
      "Vanderson",
      2,
      "ZAG",
      25,
      "Brasil"
    ],
    [
      "Eric Dier",
      15,
      "LE",
      32,
      "Inglaterra"
    ],
    [
      "Mohammed Salisu",
      22,
      "LD",
      27,
      "Gana"
    ],
    [
      "Názinho",
      20,
      "ZAG",
      23,
      "Portugal"
    ],
    [
      "Lamine Camara",
      8,
      "VOL",
      22,
      "Senegal"
    ],
    [
      "Aleksandr Golovin",
      10,
      "MC",
      30,
      "Rússia"
    ],
    [
      "Denis Zakaria",
      6,
      "MEI",
      30,
      "Suíça"
    ],
    [
      "Takumi Minamino",
      18,
      "MC",
      31,
      "Japão"
    ],
    [
      "Stanis Idumbo",
      17,
      "VOL",
      21,
      "Bélgica"
    ],
    [
      "Folarin Balogun",
      9,
      "ATA",
      25,
      "EUA"
    ],
    [
      "Matthis Abline",
      11,
      "PE",
      23,
      "França"
    ],
    [
      "Mathys Detourbet",
      7,
      "PD",
      19,
      "França"
    ],
    [
      "Mika Biereth",
      14,
      "ATA",
      23,
      "Dinamarca"
    ]
  ],
  "angers": [
    [
      "Melvin Zinga",
      16,
      "GOL",
      24,
      "Congo"
    ],
    [
      "Anthony Lopes",
      1,
      "GOL",
      36,
      "Portugal"
    ],
    [
      "Carlens Arcus",
      2,
      "ZAG",
      30,
      "Haiti"
    ],
    [
      "Ousmane Camara",
      4,
      "ZAG",
      23,
      "Mali"
    ],
    [
      "Jordan Lefort",
      21,
      "LE",
      33,
      "Mauritania"
    ],
    [
      "Joseph Kalulu Kyatengwa",
      17,
      "LD",
      22,
      "França"
    ],
    [
      "Marius Louãr",
      20,
      "ZAG",
      19,
      "França"
    ],
    [
      "Branco van den Boomen",
      8,
      "VOL",
      31,
      "Holanda"
    ],
    [
      "Louis Mouton",
      6,
      "MC",
      24,
      "França"
    ],
    [
      "Yassin Belkhdim",
      14,
      "MEI",
      24,
      "Marrocos"
    ],
    [
      "Emmanuel Biumla",
      24,
      "MC",
      21,
      "França"
    ],
    [
      "Anthony Bermont",
      26,
      "VOL",
      21,
      "França"
    ],
    [
      "Mamadou Simbakoli",
      7,
      "ATA",
      25,
      "Central African Republic"
    ],
    [
      "Amine Sbaï",
      10,
      "PE",
      26,
      "Marrocos"
    ],
    [
      "Prosper Peter",
      9,
      "PD",
      19,
      "França"
    ],
    [
      "Harouna Djibirin",
      11,
      "ATA",
      20,
      "Camarões"
    ]
  ],
  "osnabruck": [
    [
      "Niklas Sauter",
      1,
      "GOL",
      23,
      "Alemanha"
    ],
    [
      "Jonas Krumrey",
      32,
      "GOL",
      23,
      "Alemanha"
    ],
    [
      "Joel Abu Hanna",
      4,
      "ZAG",
      28,
      "Israel"
    ],
    [
      "Jannik Müller",
      24,
      "ZAG",
      32,
      "Alemanha"
    ],
    [
      "Niklas Wiemann",
      25,
      "LE",
      27,
      "Alemanha"
    ],
    [
      "Theo Janotta",
      20,
      "LD",
      24,
      "Alemanha"
    ],
    [
      "Bryan Henning",
      6,
      "VOL",
      31,
      "Alemanha"
    ],
    [
      "Daniel-Kofi Kyereh",
      7,
      "MC",
      30,
      "Gana"
    ],
    [
      "Leonhard Munst",
      8,
      "MEI",
      24,
      "Alemanha"
    ],
    [
      "Ismail Badjie",
      10,
      "MC",
      21,
      "Alemanha"
    ],
    [
      "Robin Meißner",
      11,
      "ATA",
      27,
      "Alemanha"
    ],
    [
      "Luca Raimund",
      17,
      "PE",
      21,
      "Alemanha"
    ],
    [
      "Bernd Riesselmann",
      22,
      "PD",
      24,
      "Alemanha"
    ],
    [
      "Jonathan Wensing",
      5,
      "VOL",
      22,
      "Alemanha"
    ]
  ],
  "le_havre_ac": [
    [
      "Arnaud Bodart",
      16,
      "GOL",
      28,
      "Bélgica"
    ],
    [
      "Alex Teixeira",
      40,
      "GOL",
      19,
      "França"
    ],
    [
      "Ahmed Touba",
      5,
      "ZAG",
      28,
      "Argélia"
    ],
    [
      "Ayumu Seko",
      15,
      "ZAG",
      26,
      "Japão"
    ],
    [
      "Elias Jelert",
      12,
      "LE",
      23,
      "Dinamarca"
    ],
    [
      "Djibril Ouziad",
      20,
      "LD",
      24,
      "França"
    ],
    [
      "Vincent Sasso",
      23,
      "ZAG",
      35,
      "França"
    ],
    [
      "Amir Richardson",
      7,
      "VOL",
      24,
      "Marrocos"
    ],
    [
      "Junior Mwanga",
      6,
      "MC",
      23,
      "França"
    ],
    [
      "Rassoul Ndiaye",
      14,
      "MEI",
      25,
      "Senegal"
    ],
    [
      "Mathéo Bodmer",
      21,
      "MC",
      22,
      "França"
    ],
    [
      "Kaito Mizuta",
      17,
      "VOL",
      26,
      "Japão"
    ],
    [
      "Josh Maja",
      9,
      "ATA",
      28,
      "Nigéria"
    ],
    [
      "Félix Mambimbi",
      10,
      "PE",
      25,
      "Suíça"
    ],
    [
      "Hakim Dongopandji",
      11,
      "PD",
      24,
      "França"
    ],
    [
      "Mbwana Samatta",
      25,
      "ATA",
      34,
      "Tanzania"
    ]
  ],
  "bochum": [
    [
      "Timo Horn",
      1,
      "GOL",
      33,
      "Alemanha"
    ],
    [
      "Tino Casali",
      16,
      "GOL",
      31,
      "Áustria"
    ],
    [
      "Sean Klaiber",
      2,
      "ZAG",
      32,
      "Suriname"
    ],
    [
      "Karol Mets",
      5,
      "ZAG",
      33,
      "Estonia"
    ],
    [
      "Jean-Manuel Mbom",
      8,
      "LE",
      26,
      "Alemanha"
    ],
    [
      "Philipp Strompf",
      3,
      "LD",
      28,
      "Alemanha"
    ],
    [
      "Berkan Taz",
      10,
      "VOL",
      28,
      "Alemanha"
    ],
    [
      "Enis Cokaj",
      6,
      "MC",
      27,
      "Albânia"
    ],
    [
      "Koji Miyoshi",
      23,
      "MEI",
      29,
      "Japão"
    ],
    [
      "Mats Pannewig",
      24,
      "MC",
      22,
      "Alemanha"
    ],
    [
      "Christian Rasmussen",
      7,
      "ATA",
      23,
      "Dinamarca"
    ],
    [
      "Gerrit Holtmann",
      17,
      "PE",
      31,
      "Philippines"
    ],
    [
      "Daniel Hanslik",
      19,
      "PD",
      30,
      "Alemanha"
    ],
    [
      "Jarne Steuckers",
      14,
      "ATA",
      24,
      "Bélgica"
    ]
  ],
  "brest": [
    [
      "Egil Selvik",
      1,
      "GOL",
      29,
      "Noruega"
    ],
    [
      "Noé Poillion",
      16,
      "GOL",
      24,
      "França"
    ],
    [
      "Gautier Lloris",
      4,
      "ZAG",
      31,
      "França"
    ],
    [
      "Brendan Chardonnet",
      5,
      "ZAG",
      32,
      "França"
    ],
    [
      "Bradley Locko",
      2,
      "LE",
      24,
      "França"
    ],
    [
      "Luc Zogbe",
      20,
      "LD",
      21,
      "França"
    ],
    [
      "Justin Bourgault",
      18,
      "ZAG",
      21,
      "França"
    ],
    [
      "Hugo Magnetti",
      8,
      "VOL",
      28,
      "França"
    ],
    [
      "Mamady Diambou",
      6,
      "MC",
      24,
      "Mali"
    ],
    [
      "Joseph Nonge",
      7,
      "MEI",
      21,
      "Bélgica"
    ],
    [
      "Joris Chotard",
      13,
      "MC",
      25,
      "França"
    ],
    [
      "Kamory Doumbia",
      23,
      "VOL",
      23,
      "Mali"
    ],
    [
      "Giovani Versini",
      10,
      "ATA",
      22,
      "França"
    ],
    [
      "Pathé Mboup",
      9,
      "PE",
      23,
      "Senegal"
    ],
    [
      "Noah Edjouma",
      11,
      "PD",
      21,
      "França"
    ],
    [
      "Ludovic Ajorque",
      19,
      "ATA",
      32,
      "França"
    ]
  ],
  "auxerre": [
    [
      "Paul Nardi",
      1,
      "GOL",
      32,
      "França"
    ],
    [
      "Mamadou Diop",
      23,
      "GOL",
      26,
      "Mauritania"
    ],
    [
      "Axel Tuanzebe",
      4,
      "ZAG",
      29,
      "Congo DR"
    ],
    [
      "Sinaly Diomande",
      20,
      "ZAG",
      25,
      "Costa do Marfim"
    ],
    [
      "Fredrik Oppegard",
      22,
      "LE",
      24,
      "Noruega"
    ],
    [
      "Bryan Okoh",
      24,
      "LD",
      23,
      "Suíça"
    ],
    [
      "Christ Makosso",
      15,
      "ZAG",
      22,
      "Congo"
    ],
    [
      "Assane Dioussé",
      6,
      "VOL",
      29,
      "Senegal"
    ],
    [
      "Naouirou Ahamada",
      8,
      "MC",
      24,
      "França"
    ],
    [
      "Kévin Danois",
      5,
      "MEI",
      22,
      "França"
    ],
    [
      "Romain Faivre",
      21,
      "MC",
      28,
      "França"
    ],
    [
      "Pierre Ekwah",
      17,
      "VOL",
      24,
      "França"
    ],
    [
      "Danny Namaso",
      10,
      "ATA",
      26,
      "Camarões"
    ],
    [
      "Cameron Archer",
      9,
      "PE",
      25,
      "Inglaterra"
    ],
    [
      "Remy Labeau Lascary",
      3,
      "PD",
      23,
      "França"
    ],
    [
      "Ryan Rodin",
      31,
      "ATA",
      20,
      "França"
    ]
  ],
  "wolfsburg": [
    [
      "Timon Wellenreuther",
      1,
      "GOL",
      31,
      "Alemanha"
    ],
    [
      "Pavao Pervan",
      12,
      "GOL",
      39,
      "Áustria"
    ],
    [
      "Hauke Wahl",
      6,
      "ZAG",
      32,
      "Alemanha"
    ],
    [
      "Kilian Fischer",
      2,
      "ZAG",
      26,
      "Alemanha"
    ],
    [
      "Rogério",
      13,
      "LE",
      28,
      "Brasil"
    ],
    [
      "Joakim Maehle",
      21,
      "LD",
      29,
      "Dinamarca"
    ],
    [
      "Vinicius Souza",
      5,
      "VOL",
      27,
      "Brasil"
    ],
    [
      "Bence Dárdai",
      8,
      "MC",
      20,
      "Hungria"
    ],
    [
      "Muhammed Damar",
      20,
      "MEI",
      22,
      "Alemanha"
    ],
    [
      "Pharell Hensel",
      14,
      "MC",
      19,
      "Alemanha"
    ],
    [
      "Fabian Reese",
      11,
      "ATA",
      29,
      "Alemanha"
    ],
    [
      "Fraser Hornby",
      10,
      "PE",
      27,
      "Escócia"
    ],
    [
      "Kento Shiogai",
      7,
      "PD",
      21,
      "Japão"
    ],
    [
      "Robert Glatzel",
      19,
      "ATA",
      32,
      "Alemanha"
    ]
  ],
  "lorient": [
    [
      "Bingourou Kamara",
      21,
      "GOL",
      30,
      "Senegal"
    ],
    [
      "Benjamin Leroy",
      1,
      "GOL",
      37,
      "França"
    ],
    [
      "Formose Mendy",
      5,
      "ZAG",
      25,
      "Senegal"
    ],
    [
      "Alec Georgen",
      2,
      "ZAG",
      28,
      "França"
    ],
    [
      "Montassar Talbi",
      3,
      "LE",
      28,
      "Tunísia"
    ],
    [
      "Dembo Sylla",
      20,
      "LD",
      24,
      "Guiné"
    ],
    [
      "Srdjan Kuzmic",
      30,
      "ZAG",
      22,
      "Eslovênia"
    ],
    [
      "Bandiougou Fadiga",
      7,
      "VOL",
      25,
      "França"
    ],
    [
      "Noah Cadiou",
      8,
      "MC",
      28,
      "Guadeloupe"
    ],
    [
      "Théo Le Bris",
      11,
      "MEI",
      24,
      "França"
    ],
    [
      "Jean-Victor Makengo",
      17,
      "MC",
      28,
      "França"
    ],
    [
      "Daniel Semedo",
      23,
      "VOL",
      23,
      "Portugal"
    ],
    [
      "Isak Jensen",
      10,
      "ATA",
      23,
      "Dinamarca"
    ],
    [
      "Mohamed Bamba",
      9,
      "PE",
      25,
      "França"
    ],
    [
      "Tosin Aiyegun",
      15,
      "PD",
      28,
      "Benin"
    ],
    [
      "Souleymane Faye",
      19,
      "ATA",
      23,
      "Senegal"
    ]
  ],
  "marseille": [
    [
      "Jeffrey de Lange",
      1,
      "GOL",
      28,
      "Holanda"
    ],
    [
      "Théo Vermot",
      92,
      "GOL",
      29,
      "França"
    ],
    [
      "CJ Egan-Riley",
      4,
      "ZAG",
      23,
      "Inglaterra"
    ],
    [
      "Ulisses Garcia",
      25,
      "ZAG",
      30,
      "Suíça"
    ],
    [
      "Derek Cornelius",
      13,
      "LE",
      29,
      "Canadá"
    ],
    [
      "Nayef Aguerd",
      21,
      "LD",
      30,
      "Marrocos"
    ],
    [
      "Bamo Meïté",
      18,
      "ZAG",
      25,
      "Costa do Marfim"
    ],
    [
      "Angel Gomes",
      7,
      "VOL",
      26,
      "Inglaterra"
    ],
    [
      "Himad Abdelli",
      8,
      "MC",
      27,
      "Argélia"
    ],
    [
      "Tochukwu Nnadi",
      6,
      "MEI",
      23,
      "Nigéria"
    ],
    [
      "Geoffrey Kondogbia",
      19,
      "MC",
      33,
      "Central African Republic"
    ],
    [
      "Pierre-Emile Højbjerg",
      23,
      "VOL",
      31,
      "Dinamarca"
    ],
    [
      "Neal Maupay",
      11,
      "ATA",
      30,
      "França"
    ],
    [
      "Amine Gouiri",
      9,
      "PE",
      26,
      "Argélia"
    ],
    [
      "Timothy Weah",
      22,
      "PD",
      26,
      "EUA"
    ],
    [
      "Igor Paixão",
      14,
      "ATA",
      26,
      "Brasil"
    ]
  ],
  "lyon": [
    [
      "Dominik Greif",
      1,
      "GOL",
      29,
      "Eslováquia"
    ],
    [
      "Justin Bengui Joao",
      25,
      "GOL",
      21,
      "França"
    ],
    [
      "Nicolás Tagliafico",
      3,
      "ZAG",
      34,
      "Argentina"
    ],
    [
      "Moussa Niakhaté",
      19,
      "ZAG",
      30,
      "Senegal"
    ],
    [
      "Clinton Mata",
      22,
      "LE",
      34,
      "Angola"
    ],
    [
      "Abner",
      16,
      "LD",
      26,
      "Brasil"
    ],
    [
      "Ruben Kluivert",
      21,
      "ZAG",
      25,
      "Holanda"
    ],
    [
      "Corentin Tolisso",
      8,
      "VOL",
      32,
      "França"
    ],
    [
      "Mads Bidstrup",
      2,
      "MC",
      25,
      "Dinamarca"
    ],
    [
      "Tanner Tessmann",
      6,
      "MEI",
      25,
      "EUA"
    ],
    [
      "Pavel Sulc",
      10,
      "MC",
      26,
      "Czechia"
    ],
    [
      "Tyler Morton",
      23,
      "VOL",
      24,
      "Inglaterra"
    ],
    [
      "Keito Nakamura",
      11,
      "ATA",
      26,
      "Japão"
    ],
    [
      "Ernest Nuamah",
      7,
      "PE",
      23,
      "Gana"
    ],
    [
      "Loïs Openda",
      17,
      "PD",
      26,
      "Bélgica"
    ],
    [
      "Julien Duranville",
      24,
      "ATA",
      20,
      "Bélgica"
    ]
  ],
  "lens": [
    [
      "Régis Gurtner",
      1,
      "GOL",
      40,
      "França"
    ],
    [
      "Mathieu Gorgelin",
      16,
      "GOL",
      36,
      "França"
    ],
    [
      "Ruben Aguilar",
      2,
      "ZAG",
      33,
      "França"
    ],
    [
      "Maik Nawrocki",
      3,
      "ZAG",
      25,
      "Polônia"
    ],
    [
      "Samson Baidoo",
      6,
      "LE",
      22,
      "Áustria"
    ],
    [
      "Nidal Celik",
      4,
      "LD",
      20,
      "Bósnia"
    ],
    [
      "Jonathan Gradit",
      24,
      "ZAG",
      34,
      "França"
    ],
    [
      "Thorgan Hazard",
      9,
      "VOL",
      33,
      "Bélgica"
    ],
    [
      "Yassine Titraoui",
      8,
      "MC",
      23,
      "Argélia"
    ],
    [
      "Andrija Bulatovic",
      5,
      "MEI",
      20,
      "Montenegro"
    ],
    [
      "Amadou Haidara",
      21,
      "MC",
      28,
      "Mali"
    ],
    [
      "Michaël Cuisance",
      27,
      "VOL",
      27,
      "França"
    ],
    [
      "Florian Thauvin",
      10,
      "ATA",
      33,
      "França"
    ],
    [
      "Odsonne Édouard",
      11,
      "PE",
      28,
      "França"
    ],
    [
      "Michal Skoras",
      22,
      "PD",
      26,
      "Polônia"
    ],
    [
      "Abdallah Sima",
      19,
      "ATA",
      25,
      "Senegal"
    ]
  ],
  "le_mans": [
    [
      "Ewan Hatfout",
      1,
      "GOL",
      26,
      "França"
    ],
    [
      "Nicolas Kocik",
      98,
      "GOL",
      28,
      "França"
    ],
    [
      "Harold Voyer",
      5,
      "ZAG",
      29,
      "Martinique"
    ],
    [
      "Mathis Gaudin",
      2,
      "ZAG",
      24,
      "França"
    ],
    [
      "Djibril Sidibé",
      19,
      "LE",
      34,
      "França"
    ],
    [
      "Lucas Buades",
      18,
      "LD",
      29,
      "França"
    ],
    [
      "Raúl Torrente",
      16,
      "ZAG",
      25,
      "Espanha"
    ],
    [
      "Edwin Quarshie",
      6,
      "VOL",
      31,
      "Gana"
    ],
    [
      "Alexandre Lauray",
      8,
      "MC",
      29,
      "França"
    ],
    [
      "Jean Vercruysse",
      10,
      "MEI",
      26,
      "França"
    ],
    [
      "Adil Bourabaa",
      11,
      "MC",
      22,
      "França"
    ],
    [
      "Daouda Traoré",
      23,
      "VOL",
      20,
      "França"
    ],
    [
      "Antoine Rabillard",
      9,
      "ATA",
      31,
      "França"
    ],
    [
      "Bilal Brahimi",
      7,
      "PE",
      26,
      "Argélia"
    ],
    [
      "Habib Diallo",
      13,
      "PD",
      31,
      "Senegal"
    ],
    [
      "Dame Guèye",
      25,
      "ATA",
      31,
      "Senegal"
    ]
  ],
  "nice": [
    [
      "Yehvann Diouf",
      23,
      "GOL",
      27,
      "Senegal"
    ],
    [
      "Teddy Boulhendi",
      77,
      "GOL",
      25,
      "Argélia"
    ],
    [
      "Mohamed Abdelmoneim",
      5,
      "ZAG",
      27,
      "Egito"
    ],
    [
      "Ali Abdi",
      2,
      "ZAG",
      33,
      "Tunísia"
    ],
    [
      "Abdelhak Ben Idder",
      14,
      "LE",
      24,
      "França"
    ],
    [
      "Niels Nkounkou",
      27,
      "LD",
      26,
      "França"
    ],
    [
      "Antoine Mendy",
      33,
      "ZAG",
      22,
      "Senegal"
    ],
    [
      "Morgan Sanson",
      8,
      "VOL",
      32,
      "França"
    ],
    [
      "Gauthier Hein",
      7,
      "MC",
      30,
      "França"
    ],
    [
      "Sofiane Diop",
      10,
      "MEI",
      26,
      "Marrocos"
    ],
    [
      "Hicham Boudaoui",
      6,
      "MC",
      27,
      "Argélia"
    ],
    [
      "Laurent Abergel",
      19,
      "VOL",
      33,
      "França"
    ],
    [
      "Elye Wahi",
      11,
      "ATA",
      23,
      "Costa do Marfim"
    ],
    [
      "Mohamed Amoura",
      9,
      "PE",
      26,
      "Argélia"
    ],
    [
      "Isak Jansson",
      21,
      "PD",
      24,
      "Suécia"
    ],
    [
      "Nathan N'Goumou",
      29,
      "ATA",
      26,
      "Camarões"
    ]
  ],
  "paris_fc": [
    [
      "Obed Nkambadio",
      16,
      "GOL",
      23,
      "França"
    ],
    [
      "Kevin Trapp",
      1,
      "GOL",
      36,
      "Alemanha"
    ],
    [
      "Moustapha Mbow",
      5,
      "ZAG",
      26,
      "Senegal"
    ],
    [
      "Otavio",
      6,
      "ZAG",
      24,
      "Brasil"
    ],
    [
      "Emmanuel Mbemba",
      3,
      "LE",
      18,
      "França"
    ],
    [
      "Hamari Traoré",
      14,
      "LD",
      34,
      "Mali"
    ],
    [
      "Yoan Koré",
      25,
      "ZAG",
      22,
      "França"
    ],
    [
      "Vincent Marchetti",
      4,
      "VOL",
      29,
      "França"
    ],
    [
      "Ilan Kebbal",
      10,
      "MC",
      28,
      "Argélia"
    ],
    [
      "Zabi Gueu",
      8,
      "MEI",
      20,
      "França"
    ],
    [
      "Maxime López",
      20,
      "MC",
      29,
      "França"
    ],
    [
      "Adama Camara",
      17,
      "VOL",
      30,
      "França"
    ],
    [
      "Jean-Phillipe Krasso",
      11,
      "ATA",
      29,
      "Costa do Marfim"
    ],
    [
      "Lassine Sinayoko",
      9,
      "PE",
      27,
      "Mali"
    ],
    [
      "Pablo Pagis",
      7,
      "PD",
      24,
      "França"
    ],
    [
      "Luca Koleosho",
      15,
      "ATA",
      22,
      "Itália"
    ]
  ],
  "lille": [
    [
      "Berke Özer",
      1,
      "GOL",
      26,
      "Turquia"
    ],
    [
      "Orlando Gill",
      12,
      "GOL",
      26,
      "Paraguai"
    ],
    [
      "Nathan Ngoy",
      3,
      "ZAG",
      23,
      "Bélgica"
    ],
    [
      "Alexsandro",
      4,
      "ZAG",
      27,
      "Brasil"
    ],
    [
      "Loun Srdanovic",
      2,
      "LE",
      20,
      "Suíça"
    ],
    [
      "Calvin Verdonk",
      24,
      "LD",
      29,
      "Indonesia"
    ],
    [
      "Romain Perraud",
      15,
      "ZAG",
      29,
      "França"
    ],
    [
      "Nabil Bentaleb",
      6,
      "VOL",
      32,
      "Argélia"
    ],
    [
      "Hákon Haraldsson",
      10,
      "MC",
      23,
      "Islândia"
    ],
    [
      "Ethan Mbappé",
      8,
      "MEI",
      20,
      "França"
    ],
    [
      "Maurits Kjaergaard",
      14,
      "MC",
      23,
      "Dinamarca"
    ],
    [
      "Ngal'ayel Mukau",
      17,
      "VOL",
      22,
      "Congo DR"
    ],
    [
      "Osame Sahraoui",
      11,
      "ATA",
      25,
      "Marrocos"
    ],
    [
      "Dilane Bakwa",
      7,
      "PE",
      24,
      "França"
    ],
    [
      "Ayase Ueda",
      18,
      "PD",
      28,
      "Japão"
    ],
    [
      "Basar Önal",
      19,
      "ATA",
      22,
      "Turquia"
    ]
  ],
  "rennes": [
    [
      "Nicolas Lemaitre",
      16,
      "GOL",
      29,
      "França"
    ],
    [
      "Brice Samba",
      30,
      "GOL",
      32,
      "França"
    ],
    [
      "Charlie Cresswell",
      4,
      "ZAG",
      24,
      "Inglaterra"
    ],
    [
      "Gonçalo Oliveira",
      5,
      "ZAG",
      20,
      "Portugal"
    ],
    [
      "Bryan Reynolds",
      14,
      "LE",
      25,
      "EUA"
    ],
    [
      "Anthony Rouault",
      24,
      "LD",
      25,
      "França"
    ],
    [
      "Mahamadou Nagida",
      18,
      "ZAG",
      21,
      "Camarões"
    ],
    [
      "Djaoui Cissé",
      6,
      "VOL",
      22,
      "França"
    ],
    [
      "Valentin Rongier",
      21,
      "MC",
      32,
      "França"
    ],
    [
      "Sebastian Szymanski",
      17,
      "MEI",
      27,
      "Polônia"
    ],
    [
      "Adrien Thomasson",
      28,
      "MC",
      33,
      "França"
    ],
    [
      "Przemyslaw Frankowski",
      95,
      "VOL",
      31,
      "Polônia"
    ],
    [
      "Ludovic Blas",
      10,
      "ATA",
      28,
      "França"
    ],
    [
      "Mousa Al-Tamari",
      11,
      "PE",
      29,
      "Jordan"
    ],
    [
      "Esteban Lepaul",
      9,
      "PD",
      26,
      "França"
    ],
    [
      "Boulaye Dia",
      22,
      "ATA",
      30,
      "Senegal"
    ]
  ],
  "nancy": [
    [
      "Enzo Basilio",
      1,
      "GOL",
      32,
      "França"
    ],
    [
      "Geoffrey Lembet",
      30,
      "GOL",
      38,
      "Central African Republic"
    ],
    [
      "Nehemiah Fernandez",
      4,
      "ZAG",
      22,
      "França"
    ],
    [
      "Heliodino Tavares",
      2,
      "ZAG",
      22,
      "França"
    ],
    [
      "Nicholas Saint-Ruf",
      14,
      "LE",
      34,
      "Guadeloupe"
    ],
    [
      "Logan Ndenbe",
      22,
      "LD",
      26,
      "Bélgica"
    ],
    [
      "Jérémy Gelin",
      25,
      "VOL",
      29,
      "França"
    ],
    [
      "Hugo Barbier",
      18,
      "MC",
      22,
      "França"
    ],
    [
      "Lucas Schnepp",
      33,
      "MEI",
      24,
      "França"
    ],
    [
      "Joel-Emmanuel Coulibaly",
      88,
      "MC",
      19,
      "França"
    ],
    [
      "Adrian Dabasse",
      10,
      "ATA",
      33,
      "França"
    ],
    [
      "Sidi Cissé",
      11,
      "PE",
      23,
      "França"
    ],
    [
      "Walid Bouabdelli",
      8,
      "PD",
      26,
      "França"
    ],
    [
      "Ilyes Housni",
      9,
      "ATA",
      21,
      "Marrocos"
    ]
  ],
  "annecy": [
    [
      "Florian Escales",
      1,
      "GOL",
      30,
      "França"
    ],
    [
      "Thomas Callens",
      16,
      "GOL",
      28,
      "França"
    ],
    [
      "Francois Lajugie",
      6,
      "ZAG",
      30,
      "França"
    ],
    [
      "Sacha Lima",
      4,
      "ZAG",
      24,
      "França"
    ],
    [
      "Matteo Veillon",
      23,
      "LE",
      24,
      "França"
    ],
    [
      "Esteban Marre",
      21,
      "LD",
      22,
      "França"
    ],
    [
      "Alexis Casadei",
      8,
      "VOL",
      22,
      "França"
    ],
    [
      "Souleymane Fofana",
      11,
      "MC",
      23,
      "França"
    ],
    [
      "Mohamed Koné",
      14,
      "MEI",
      19,
      "Costa do Marfim"
    ],
    [
      "Pascal Mozie",
      15,
      "MC",
      18,
      "Polônia"
    ],
    [
      "Thibault Rambaud",
      9,
      "ATA",
      29,
      "França"
    ],
    [
      "Alan Mondesir",
      7,
      "PE",
      24,
      "França"
    ],
    [
      "Clément Billemaz",
      22,
      "PD",
      28,
      "França"
    ],
    [
      "Zepiqueno Redmond",
      17,
      "ATA",
      20,
      "Holanda"
    ]
  ],
  "boulogne": [
    [
      "Xavier Lenogue",
      1,
      "GOL",
      30,
      "Martinique"
    ],
    [
      "Demba Thiam",
      18,
      "GOL",
      28,
      "Senegal"
    ],
    [
      "Jonathan Kapenga",
      4,
      "ZAG",
      22,
      "França"
    ],
    [
      "Julien Boyer",
      12,
      "ZAG",
      28,
      "França"
    ],
    [
      "Theo Brusco",
      20,
      "LE",
      27,
      "França"
    ],
    [
      "Adrien Pinot",
      15,
      "LD",
      25,
      "França"
    ],
    [
      "Abdel Hbouch",
      10,
      "VOL",
      27,
      "França"
    ],
    [
      "Aymane Nassiri",
      7,
      "MC",
      21,
      "França"
    ],
    [
      "Joffrey Bultel",
      14,
      "MEI",
      26,
      "França"
    ],
    [
      "Nolan Binet",
      19,
      "MC",
      22,
      "França"
    ],
    [
      "Noah Fatar",
      11,
      "ATA",
      24,
      "França"
    ],
    [
      "Martin Lecolier",
      9,
      "PE",
      23,
      "França"
    ],
    [
      "Ibrahima Koné",
      16,
      "PD",
      27,
      "Mali"
    ],
    [
      "Benjamin Besic",
      17,
      "ATA",
      24,
      "França"
    ]
  ],
  "clermont_foot": [
    [
      "Massamba Ndiaye",
      16,
      "GOL",
      25,
      "Senegal"
    ],
    [
      "Théo Guivarch",
      30,
      "GOL",
      31,
      "França"
    ],
    [
      "Junior Sambia",
      10,
      "ZAG",
      30,
      "França"
    ],
    [
      "Andy Pelmard",
      3,
      "ZAG",
      26,
      "Madagascar"
    ],
    [
      "Ethan Kabeya",
      4,
      "LE",
      20,
      "França"
    ],
    [
      "Yoann Salmier",
      21,
      "LD",
      34,
      "French Guiana"
    ],
    [
      "Abdellah Baallal",
      2,
      "VOL",
      22,
      "Marrocos"
    ],
    [
      "Jean Grillot",
      5,
      "MC",
      21,
      "França"
    ],
    [
      "El Hadj Koné",
      6,
      "MEI",
      20,
      "França"
    ],
    [
      "Adrien Hunou",
      23,
      "MC",
      32,
      "França"
    ],
    [
      "Florian Bianchini",
      7,
      "ATA",
      25,
      "França"
    ],
    [
      "Maidine Douane",
      11,
      "PE",
      24,
      "Argélia"
    ],
    [
      "Luís Semedo",
      9,
      "PD",
      23,
      "Portugal"
    ],
    [
      "Ousmane Diop",
      17,
      "ATA",
      21,
      "Senegal"
    ]
  ],
  "toulouse": [
    [
      "Théo Collin",
      1,
      "GOL",
      24,
      "França"
    ],
    [
      "Guillaume Restes",
      16,
      "GOL",
      21,
      "França"
    ],
    [
      "Mark McKenzie",
      3,
      "ZAG",
      27,
      "EUA"
    ],
    [
      "Rasmus Nicolaisen",
      2,
      "ZAG",
      29,
      "Dinamarca"
    ],
    [
      "Seny Koumbassa",
      5,
      "LE",
      19,
      "França"
    ],
    [
      "David Odogu",
      19,
      "LD",
      20,
      "Alemanha"
    ],
    [
      "Christ Tapé",
      12,
      "ZAG",
      20,
      "França"
    ],
    [
      "Thomas Jørgensen",
      8,
      "VOL",
      21,
      "Dinamarca"
    ],
    [
      "Alexis Vossah",
      6,
      "MC",
      18,
      "França"
    ],
    [
      "Aron Donnum",
      15,
      "MEI",
      28,
      "Noruega"
    ],
    [
      "Cristian Cásseres Jr.",
      23,
      "MC",
      26,
      "Venezuela"
    ],
    [
      "Abu Francis",
      17,
      "VOL",
      25,
      "Gana"
    ],
    [
      "Santiago Hidalgo",
      9,
      "ATA",
      21,
      "Argentina"
    ],
    [
      "Julián Vignolo",
      7,
      "PE",
      20,
      "Argentina"
    ],
    [
      "Sion Oppong",
      11,
      "PD",
      19,
      "Suécia"
    ],
    [
      "Jacen Russell-Rowe",
      13,
      "ATA",
      24,
      "Canadá"
    ]
  ],
  "troyes": [
    [
      "Zacharie Boucher",
      1,
      "GOL",
      34,
      "França"
    ],
    [
      "Patrick Beach",
      33,
      "GOL",
      23,
      "Austrália"
    ],
    [
      "Michel Diaz",
      4,
      "ZAG",
      23,
      "França"
    ],
    [
      "Paolo Gozzi Iweru",
      5,
      "ZAG",
      25,
      "Itália"
    ],
    [
      "Lucas Maronnier",
      2,
      "LE",
      26,
      "França"
    ],
    [
      "Anis Ouzenadji",
      3,
      "LD",
      20,
      "França"
    ],
    [
      "Ismael Boura",
      14,
      "ZAG",
      26,
      "França"
    ],
    [
      "Iron Gomis",
      11,
      "VOL",
      27,
      "França"
    ],
    [
      "Mouhamed Diop",
      8,
      "MC",
      26,
      "Senegal"
    ],
    [
      "Merwan Ifnaoui",
      10,
      "MEI",
      28,
      "França"
    ],
    [
      "Antoine Mille",
      17,
      "MC",
      29,
      "França"
    ],
    [
      "Hugo Picard",
      22,
      "VOL",
      23,
      "França"
    ],
    [
      "Kandet Diawara",
      7,
      "ATA",
      26,
      "Guiné"
    ],
    [
      "Jeremy Le Douaron",
      9,
      "PE",
      28,
      "França"
    ],
    [
      "Renaud Ripart",
      20,
      "PD",
      33,
      "França"
    ],
    [
      "Timothé Nkada",
      23,
      "ATA",
      27,
      "França"
    ]
  ],
  "strasbourg": [
    [
      "Filip Jørgensen",
      1,
      "GOL",
      24,
      "Dinamarca"
    ],
    [
      "Milosz Piekutowski",
      12,
      "GOL",
      20,
      "Polônia"
    ],
    [
      "Ismael Doukoure",
      6,
      "ZAG",
      23,
      "França"
    ],
    [
      "Jeyland Mitchell",
      4,
      "ZAG",
      22,
      "Costa Rica"
    ],
    [
      "Mateo Del Blanco",
      15,
      "LE",
      23,
      "Argentina"
    ],
    [
      "Lucas Høgsberg",
      24,
      "LD",
      20,
      "Dinamarca"
    ],
    [
      "Genesis Antwi",
      16,
      "ZAG",
      19,
      "Suécia"
    ],
    [
      "Giovanni Reyna",
      10,
      "VOL",
      24,
      "EUA"
    ],
    [
      "Sebastian Nanasi",
      11,
      "MC",
      24,
      "Suécia"
    ],
    [
      "Maximillian Oyedele",
      8,
      "MEI",
      22,
      "Polônia"
    ],
    [
      "Dário Essugo",
      14,
      "MC",
      21,
      "Portugal"
    ],
    [
      "Pape Diop",
      21,
      "VOL",
      23,
      "Senegal"
    ],
    [
      "Samuel Amo-Ameyaw",
      7,
      "ATA",
      20,
      "Inglaterra"
    ],
    [
      "Joaquín Panichelli",
      9,
      "PE",
      24,
      "Argentina"
    ],
    [
      "Sékou Mara",
      2,
      "PD",
      24,
      "França"
    ],
    [
      "Martial Godo",
      20,
      "ATA",
      23,
      "Inglaterra"
    ]
  ],
  "nantes": [
    [
      "Maxime Dupé",
      1,
      "GOL",
      33,
      "França"
    ],
    [
      "Patrick Carlgren",
      30,
      "GOL",
      34,
      "Suécia"
    ],
    [
      "Lucas Perrin",
      5,
      "ZAG",
      28,
      "França"
    ],
    [
      "Saïdou Sow",
      4,
      "ZAG",
      24,
      "Guiné"
    ],
    [
      "Frédéric Guilbert",
      24,
      "LE",
      32,
      "França"
    ],
    [
      "Fabien Centonze",
      18,
      "LD",
      30,
      "França"
    ],
    [
      "Johann Lepenant",
      8,
      "VOL",
      24,
      "França"
    ],
    [
      "Mathieu Cafaro",
      20,
      "MC",
      29,
      "França"
    ],
    [
      "Lamine Diack",
      14,
      "MEI",
      26,
      "Senegal"
    ],
    [
      "Wilitty Younoussa",
      23,
      "MC",
      25,
      "Camarões"
    ],
    [
      "Antoine Joujou",
      7,
      "ATA",
      23,
      "Guadeloupe"
    ],
    [
      "Kilian Corredor",
      12,
      "PE",
      26,
      "França"
    ],
    [
      "Thomas Robinet",
      27,
      "PD",
      30,
      "França"
    ],
    [
      "Moustapha Dabo",
      47,
      "ATA",
      19,
      "França"
    ]
  ],
  "montpellier": [
    [
      "Kevin Kamdem Kamgaing",
      16,
      "GOL",
      20,
      "Camarões"
    ],
    [
      "Mathieu Michel",
      1,
      "GOL",
      35,
      "França"
    ],
    [
      "Christopher Jullien",
      6,
      "ZAG",
      33,
      "Guadeloupe"
    ],
    [
      "Julien Laporte",
      15,
      "ZAG",
      33,
      "França"
    ],
    [
      "Théo Sainte-Luce",
      17,
      "LE",
      28,
      "França"
    ],
    [
      "Yael Mouanga",
      23,
      "LD",
      21,
      "França"
    ],
    [
      "Khalil Fayad",
      10,
      "VOL",
      22,
      "França"
    ],
    [
      "Nabil Homssa",
      20,
      "MC",
      24,
      "França"
    ],
    [
      "Téji Savanier",
      11,
      "MEI",
      35,
      "França"
    ],
    [
      "Théo Chennahi",
      44,
      "MC",
      21,
      "França"
    ],
    [
      "Yanis Issoufou",
      8,
      "ATA",
      20,
      "França"
    ],
    [
      "Alexandre Mendy",
      19,
      "PE",
      32,
      "Guiné-Bissau"
    ],
    [
      "Axel Gueguin",
      22,
      "PD",
      21,
      "França"
    ],
    [
      "Nicolas Pays",
      18,
      "ATA",
      23,
      "França"
    ]
  ],
  "grenoble": [
    [
      "Alexandre Olliero",
      20,
      "GOL",
      30,
      "França"
    ],
    [
      "Théo Borne",
      25,
      "GOL",
      24,
      "França"
    ],
    [
      "Clément Vidal",
      5,
      "ZAG",
      26,
      "França"
    ],
    [
      "Farouq Limouri",
      3,
      "ZAG",
      23,
      "Holanda"
    ],
    [
      "Nesta Zahui",
      19,
      "LE",
      23,
      "França"
    ],
    [
      "Ange Loïc N’Gatta",
      22,
      "LD",
      23,
      "França"
    ],
    [
      "Yohann Magnin",
      6,
      "VOL",
      29,
      "França"
    ],
    [
      "Lucas Bernadou",
      8,
      "MC",
      26,
      "França"
    ],
    [
      "Baptiste Mouazan",
      10,
      "MEI",
      25,
      "França"
    ],
    [
      "Mael Corboz",
      14,
      "MC",
      32,
      "EUA"
    ],
    [
      "Moussa Djitté",
      2,
      "ATA",
      27,
      "Senegal"
    ],
    [
      "Arthur Lallias",
      9,
      "PE",
      23,
      "França"
    ],
    [
      "Ugo Bonnet",
      12,
      "PD",
      33,
      "França"
    ],
    [
      "Dillion Hoogerwerf",
      23,
      "ATA",
      23,
      "Holanda"
    ]
  ],
  "pau": [
    [
      "Maxime Adam",
      16,
      "GOL",
      24,
      "França"
    ],
    [
      "Brice Maubleu",
      1,
      "GOL",
      37,
      "França"
    ],
    [
      "Souleymane Basse",
      8,
      "ZAG",
      23,
      "Senegal"
    ],
    [
      "Axel Dodote",
      4,
      "ZAG",
      19,
      "França"
    ],
    [
      "Anthony Briancon",
      23,
      "LE",
      32,
      "França"
    ],
    [
      "Rony Mimb Baheng",
      22,
      "LD",
      21,
      "Camarões"
    ],
    [
      "Cheikh Fall",
      6,
      "VOL",
      22,
      "Senegal"
    ],
    [
      "Lorenzo Rajot",
      5,
      "MC",
      29,
      "França"
    ],
    [
      "Tom Pouilly",
      2,
      "MEI",
      23,
      "França"
    ],
    [
      "Jessy Benet",
      21,
      "MC",
      31,
      "França"
    ],
    [
      "Bilal Brahimi",
      10,
      "ATA",
      26,
      "Argélia"
    ],
    [
      "Alexis Lefebvre",
      11,
      "PE",
      23,
      "França"
    ],
    [
      "Hacène Benali",
      7,
      "PD",
      27,
      "Argélia"
    ],
    [
      "Babacar Leye",
      9,
      "ATA",
      24,
      "França"
    ]
  ],
  "guingamp": [
    [
      "Teddy Bartouche",
      1,
      "GOL",
      29,
      "Guadeloupe"
    ],
    [
      "Adrià Ortolá",
      16,
      "GOL",
      33,
      "Espanha"
    ],
    [
      "Erwin Koffi",
      2,
      "ZAG",
      31,
      "França"
    ],
    [
      "Donatien Gomis",
      7,
      "ZAG",
      32,
      "Senegal"
    ],
    [
      "Tuomas Ollila",
      5,
      "LE",
      26,
      "Finlândia"
    ],
    [
      "Jérémie Matumona",
      3,
      "LD",
      20,
      "França"
    ],
    [
      "Dylan Lousierre",
      4,
      "VOL",
      31,
      "França"
    ],
    [
      "Darly Nlandu",
      6,
      "MC",
      26,
      "França"
    ],
    [
      "Florent Da Silva",
      8,
      "MEI",
      23,
      "França"
    ],
    [
      "Amine Hemia",
      10,
      "MC",
      28,
      "França"
    ],
    [
      "Teddy Averlant",
      11,
      "ATA",
      27,
      "Gabão"
    ],
    [
      "Amadou Samoura",
      17,
      "PE",
      23,
      "França"
    ],
    [
      "Jasser Chamakh",
      23,
      "PD",
      24,
      "França"
    ],
    [
      "Gauthier Ott",
      30,
      "ATA",
      24,
      "França"
    ]
  ],
  "dunkerque": [
    [
      "Maxence Prevot",
      16,
      "GOL",
      29,
      "França"
    ],
    [
      "Moha Ramos",
      73,
      "GOL",
      26,
      "Espanha"
    ],
    [
      "Bram Lagae",
      4,
      "ZAG",
      22,
      "Bélgica"
    ],
    [
      "Ousmane Touré",
      2,
      "ZAG",
      21,
      "França"
    ],
    [
      "Lenny Vallier",
      24,
      "LE",
      27,
      "França"
    ],
    [
      "Victor Mayela",
      22,
      "LD",
      22,
      "França"
    ],
    [
      "Adrien Lebeau",
      10,
      "VOL",
      27,
      "França"
    ],
    [
      "Egor Prutsev",
      11,
      "MC",
      24,
      "Rússia"
    ],
    [
      "Jordan Morel",
      6,
      "MEI",
      23,
      "França"
    ],
    [
      "Souleymane Keita",
      19,
      "MC",
      21,
      "França"
    ],
    [
      "Gaëtan Robail",
      9,
      "ATA",
      32,
      "França"
    ],
    [
      "Khalil Ayari",
      7,
      "PE",
      21,
      "Tunísia"
    ],
    [
      "Arthylio Nade",
      23,
      "PD",
      24,
      "França"
    ],
    [
      "Noah Nemorin",
      33,
      "ATA",
      24,
      "França"
    ]
  ],
  "dijon_fco": [
    [
      "Paul Delecroix",
      16,
      "GOL",
      38,
      "França"
    ],
    [
      "Ylann Marie-Rose",
      46,
      "GOL",
      18,
      "França"
    ],
    [
      "Waly Diouf",
      6,
      "ZAG",
      29,
      "Senegal"
    ],
    [
      "Lenny Lacroix",
      23,
      "ZAG",
      23,
      "França"
    ],
    [
      "Tom Meynadier",
      22,
      "LE",
      26,
      "França"
    ],
    [
      "Axel Bargain",
      15,
      "LD",
      24,
      "França"
    ],
    [
      "Ben-Chayeel Hamada",
      7,
      "VOL",
      23,
      "França"
    ],
    [
      "Paul Bellon",
      8,
      "MC",
      26,
      "França"
    ],
    [
      "Hugo Vargas Ríos",
      20,
      "MEI",
      32,
      "França"
    ],
    [
      "Brandon Nsimba Ndezi",
      18,
      "MC",
      26,
      "França"
    ],
    [
      "Yanis Barka",
      10,
      "ATA",
      28,
      "França"
    ],
    [
      "Tyris Dong",
      9,
      "PE",
      24,
      "França"
    ],
    [
      "Júlio Tavares",
      11,
      "PD",
      38,
      "Cape Verde Islands"
    ],
    [
      "Alexis Ntamack",
      29,
      "ATA",
      22,
      "França"
    ]
  ],
  "metz": [
    [
      "Jonathan Fischer",
      1,
      "GOL",
      25,
      "Dinamarca"
    ],
    [
      "Ousmane Ba",
      40,
      "GOL",
      24,
      "Senegal"
    ],
    [
      "Florian Miguel",
      3,
      "ZAG",
      30,
      "França"
    ],
    [
      "Jean Ruiz",
      5,
      "ZAG",
      28,
      "França"
    ],
    [
      "Urie-Michel Mboula",
      4,
      "LE",
      23,
      "Gabão"
    ],
    [
      "Maxime Colin",
      2,
      "LD",
      35,
      "França"
    ],
    [
      "Nampalys Mendy",
      6,
      "VOL",
      34,
      "Senegal"
    ],
    [
      "Jessy Deminguet",
      8,
      "MC",
      28,
      "França"
    ],
    [
      "Alpha Touré",
      12,
      "MEI",
      20,
      "Senegal"
    ],
    [
      "Téji Savanier",
      10,
      "MC",
      35,
      "França"
    ],
    [
      "Giorgi Abuashvili",
      9,
      "ATA",
      23,
      "Geórgia"
    ],
    [
      "Ibou Sané",
      7,
      "PE",
      21,
      "Senegal"
    ],
    [
      "Pape Fall",
      11,
      "PD",
      22,
      "Senegal"
    ],
    [
      "Diego Duarte",
      23,
      "ATA",
      24,
      "Paraguai"
    ]
  ],
  "reims": [
    [
      "Soumaïla Sylla",
      94,
      "GOL",
      22,
      "Guiné"
    ],
    [
      "Aristide Cornélis",
      1,
      "GOL",
      19,
      "França"
    ],
    [
      "Joseph Okumu",
      2,
      "ZAG",
      29,
      "Kenya"
    ],
    [
      "Maxime Busi",
      4,
      "ZAG",
      27,
      "Bélgica"
    ],
    [
      "Hiroki Sekine",
      3,
      "LE",
      24,
      "Japão"
    ],
    [
      "Sergio Akieme",
      18,
      "LD",
      29,
      "Espanha"
    ],
    [
      "Theo Leoni",
      6,
      "VOL",
      26,
      "Bélgica"
    ],
    [
      "Yaya Fofana",
      8,
      "MC",
      22,
      "Mali"
    ],
    [
      "Mory Gbane",
      24,
      "MEI",
      26,
      "França"
    ],
    [
      "Ansoumana Dansokho",
      19,
      "MC",
      20,
      "França"
    ],
    [
      "Mohamed Daramy",
      9,
      "ATA",
      24,
      "Dinamarca"
    ],
    [
      "Thiemoko Diarra",
      7,
      "PE",
      23,
      "Mali"
    ],
    [
      "Adama Bojang",
      27,
      "PD",
      22,
      "Gambia"
    ],
    [
      "Hafiz Ibrahim",
      85,
      "ATA",
      21,
      "Nigéria"
    ]
  ],
  "sochaux": [
    [
      "Matthis Schübler-Lecart",
      16,
      "GOL",
      19,
      "França"
    ],
    [
      "Alexandre Pierre",
      30,
      "GOL",
      25,
      "Haiti"
    ],
    [
      "Arthur Vitelli",
      4,
      "ZAG",
      26,
      "França"
    ],
    [
      "Dalangunypole Gomis",
      3,
      "ZAG",
      22,
      "França"
    ],
    [
      "Mohamed Toure",
      2,
      "LE",
      21,
      "Guiné"
    ],
    [
      "Benjaloud Youssouf",
      17,
      "LD",
      32,
      "Comoros Islands"
    ],
    [
      "Honoré Bayanginisa",
      8,
      "VOL",
      20,
      "França"
    ],
    [
      "Yohan Demoncy",
      24,
      "MC",
      30,
      "França"
    ],
    [
      "Jonathan Mexique",
      15,
      "MEI",
      31,
      "Martinique"
    ],
    [
      "Julien Masson",
      23,
      "MC",
      28,
      "França"
    ],
    [
      "Boubacar Fofana",
      10,
      "ATA",
      28,
      "França"
    ],
    [
      "Kapitbafan Djoco",
      9,
      "PE",
      31,
      "França"
    ],
    [
      "Samy Baghdadi",
      5,
      "PD",
      29,
      "França"
    ],
    [
      "Benjamin Gomel",
      7,
      "ATA",
      28,
      "França"
    ]
  ],
  "red_star_fc": [
    [
      "Yanis Benchaouch",
      1,
      "GOL",
      20,
      "Marrocos"
    ],
    [
      "Gaetan Poussin",
      16,
      "GOL",
      27,
      "França"
    ],
    [
      "Bradley Danger",
      6,
      "ZAG",
      28,
      "França"
    ],
    [
      "Matthieu Huard",
      3,
      "ZAG",
      28,
      "França"
    ],
    [
      "Théo Magnin",
      2,
      "LE",
      23,
      "Suíça"
    ],
    [
      "Josué Escartin",
      5,
      "LD",
      23,
      "França"
    ],
    [
      "Saif-Eddine Khaoui",
      10,
      "VOL",
      31,
      "Tunísia"
    ],
    [
      "Guilaume Trani",
      8,
      "MC",
      29,
      "França"
    ],
    [
      "Mahamadou Diawara",
      14,
      "MEI",
      21,
      "França"
    ],
    [
      "Samuel Renel",
      17,
      "MC",
      25,
      "Martinique"
    ],
    [
      "Damien Durand",
      7,
      "ATA",
      31,
      "França"
    ],
    [
      "Kémo Cissé",
      11,
      "PE",
      30,
      "França"
    ],
    [
      "Ilija Despotovic",
      9,
      "PD",
      18,
      "Suíça"
    ],
    [
      "Jovany Ikanga",
      23,
      "ATA",
      24,
      "França"
    ]
  ],
  "st_etienne": [
    [
      "Brice Maubleu",
      1,
      "GOL",
      37,
      "França"
    ],
    [
      "Gautier Larsonneur",
      30,
      "GOL",
      29,
      "França"
    ],
    [
      "Dennis Appiah",
      8,
      "ZAG",
      34,
      "França"
    ],
    [
      "Maxime Bernauer",
      6,
      "ZAG",
      28,
      "França"
    ],
    [
      "Mickael Nade",
      3,
      "LE",
      27,
      "França"
    ],
    [
      "Strahinja Stojkovic",
      2,
      "LD",
      19,
      "Sérvia"
    ],
    [
      "Florien Tardieu",
      10,
      "VOL",
      34,
      "França"
    ],
    [
      "Mahmoud Jaber",
      5,
      "MC",
      27,
      "Israel"
    ],
    [
      "Aimen Moueffek",
      29,
      "MEI",
      25,
      "Marrocos"
    ],
    [
      "Igor Miladinovic",
      28,
      "MC",
      23,
      "Sérvia"
    ],
    [
      "Irvin Cardona",
      7,
      "ATA",
      29,
      "Malta"
    ],
    [
      "Ben Old",
      11,
      "PE",
      24,
      "Nova Zelândia"
    ],
    [
      "Lucas Stassin",
      9,
      "PD",
      22,
      "Bélgica"
    ],
    [
      "Zuriko Davitashvili",
      22,
      "ATA",
      25,
      "Geórgia"
    ]
  ],
  "stade_laval": [
    [
      "Mathis Ntessa",
      16,
      "GOL",
      18,
      "Congo"
    ],
    [
      "Lucas Droyaux",
      1,
      "GOL",
      21,
      "França"
    ],
    [
      "Bryan Goncalves",
      4,
      "ZAG",
      30,
      "França"
    ],
    [
      "William Bianda",
      3,
      "ZAG",
      26,
      "França"
    ],
    [
      "Mattéo Commaret",
      2,
      "LE",
      24,
      "França"
    ],
    [
      "Aboubacar Lô",
      18,
      "LD",
      26,
      "Senegal"
    ],
    [
      "Teddy Bouriaud",
      8,
      "VOL",
      29,
      "França"
    ],
    [
      "Sam Sanna",
      6,
      "MC",
      27,
      "França"
    ],
    [
      "Julien Maggiotti",
      5,
      "MEI",
      31,
      "França"
    ],
    [
      "Chafik Gourichy",
      7,
      "MC",
      26,
      "França"
    ],
    [
      "Oumar Konaté",
      9,
      "ATA",
      19,
      "Mali"
    ],
    [
      "Trévis Dago",
      11,
      "PE",
      21,
      "França"
    ],
    [
      "Corentin Fatou",
      17,
      "PD",
      27,
      "França"
    ],
    [
      "Aboubakary Kanté",
      28,
      "ATA",
      32,
      "Gambia"
    ]
  ],
  "rodez_aveyron": [
    [
      "Quentin Braat",
      1,
      "GOL",
      29,
      "França"
    ],
    [
      "Lucas Margueron",
      16,
      "GOL",
      25,
      "França"
    ],
    [
      "Mohamed Sylla",
      5,
      "ZAG",
      22,
      "França"
    ],
    [
      "Mathis Magnin",
      4,
      "ZAG",
      25,
      "Suíça"
    ],
    [
      "Raphael Lipinski",
      3,
      "LE",
      24,
      "França"
    ],
    [
      "Jean Lambert Evans",
      15,
      "LD",
      28,
      "França"
    ],
    [
      "Damjan Pavlovic",
      8,
      "VOL",
      25,
      "Sérvia"
    ],
    [
      "Mathis Saka",
      10,
      "MC",
      20,
      "França"
    ],
    [
      "Jordan Mendes",
      6,
      "MEI",
      22,
      "França"
    ],
    [
      "Octave Joly",
      22,
      "MC",
      24,
      "França"
    ],
    [
      "Kenny Nagera",
      7,
      "ATA",
      24,
      "França"
    ],
    [
      "Nachon Nsingi",
      9,
      "PE",
      25,
      "Bélgica"
    ],
    [
      "Mathis Touho",
      11,
      "PD",
      22,
      "França"
    ],
    [
      "Kelian Nsona",
      21,
      "ATA",
      24,
      "França"
    ]
  ]
};
