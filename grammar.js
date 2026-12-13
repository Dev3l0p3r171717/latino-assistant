
/*
 LATIN AI
 GRAMMAR ENGINE
 Regole grammaticali latine
*/

window.LATIN_GRAMMAR = {

  version: "1.0",

  // I CINQUE CASI E LE LORO FUNZIONI
  cases: {
    nominative: {
      name: "Nominativo",
      question: "Chi? Che cosa?",
      functions: [
        "Soggetto",
        "Nome del predicato",
        "Parte nominale del predicato"
      ]
    },

    genitive: {
      name: "Genitivo",
      question: "Di chi? Di che cosa?",
      functions: [
        "Complemento di specificazione",
        "Complemento di qualità",
        "Complemento partitivo"
      ]
    },

    dative: {
      name: "Dativo",
      question: "A chi? A che cosa?",
      functions: [
        "Complemento di termine",
        "Complemento di vantaggio",
        "Complemento di svantaggio",
        "Dativo di possesso"
      ]
    },

    accusative: {
      name: "Accusativo",
      question: "Chi? Che cosa?",
      functions: [
        "Complemento oggetto",
        "Moto a luogo",
        "Complemento di fine",
        "Estensione nello spazio e nel tempo"
      ]
    },

    vocative: {
      name: "Vocativo",
      question: "O chi?",
      functions: [
        "Complemento di vocazione"
      ]
    },

    ablative: {
      name: "Ablativo",
      question: "Con chi? Con che cosa? Da chi? Da che cosa?",
      functions: [
        "Complemento di mezzo",
        "Complemento di modo",
        "Complemento di causa",
        "Complemento di compagnia",
        "Complemento di unione",
        "Complemento di agente",
        "Complemento di causa efficiente",
        "Complemento di origine",
        "Complemento di allontanamento",
        "Stato in luogo",
        "Moto da luogo",
        "Tempo determinato"
      ]
    }
  },

  // LE CINQUE DECLINAZIONI
  declensions: {

    first: {
      name: "Prima declinazione",
      genitive: "ae",
      gender: "Generalmente femminile",
      endings: {
        singular: {
          nominative: "a",
          genitive: "ae",
          dative: "ae",
          accusative: "am",
          vocative: "a",
          ablative: "a"
        },
        plural: {
          nominative: "ae",
          genitive: "arum",
          dative: "is",
          accusative: "as",
          vocative: "ae",
          ablative: "is"
        }
      }
    },

    second: {
      name: "Seconda declinazione",
      genitive: "i",
      gender: "Maschile e neutro",
      endings: {
        masculine: {
          singular: {
            nominative: "us / er",
            genitive: "i",
            dative: "o",
            accusative: "um",
            vocative: "e / er",
            ablative: "o"
          },
          plural: {
            nominative: "i",
            genitive: "orum",
            dative: "is",
            accusative: "os",
            vocative: "i",
            ablative: "is"
          }
        },
        neuter: {
          singular: {
            nominative: "um",
            genitive: "i",
            dative: "o",
            accusative: "um",
            vocative: "um",
            ablative: "o"
          },
          plural: {
            nominative: "a",
            genitive: "orum",
            dative: "is",
            accusative: "a",
            vocative: "a",
            ablative: "is"
          }
        }
      }
    },

    third: {
      name: "Terza declinazione",
      genitive: "is",
      gender: "Maschile, femminile e neutro",
      endings: {
        singular: {
          genitive: "is",
          dative: "i",
          accusative: "em / variabile",
          ablative: "e / i"
        },
        plural: {
          nominative: "es / a",
          genitive: "um / ium",
          dative: "ibus",
          accusative: "es / a",
          ablative: "ibus"
        }
      },
      note: "Il nominativo singolare è variabile e deve essere imparato con il genitivo."
    },

    fourth: {
      name: "Quarta declinazione",
      genitive: "us",
      gender: "Generalmente maschile; alcuni nomi femminili e neutri",
      endings: {
        singular: {
          nominative: "us",
          genitive: "us",
          dative: "ui",
          accusative: "um",
          vocative: "us",
          ablative: "u"
        },
        plural: {
          nominative: "us",
          genitive: "uum",
          dative: "ibus",
          accusative: "us",
          vocative: "us",
          ablative: "ibus"
        }
      }
    },

    fifth: {
      name: "Quinta declinazione",
      genitive: "ei",
      gender: "Generalmente femminile",
      endings: {
        singular: {
          nominative: "es",
          genitive: "ei",
          dative: "ei",
          accusative: "em",
          vocative: "es",
          ablative: "e"
        },
        plural: {
          nominative: "es",
          genitive: "erum",
          dative: "ebus",
          accusative: "es",
          vocative: "es",
          ablative: "ebus"
        }
      }
    }
  },

  // LE QUATTRO CONIUGAZIONI
  conjugations: {

    first: {
      name: "Prima coniugazione",
      infinitive: "are",
      example: "amo"
    },

    second: {
      name: "Seconda coniugazione",
      infinitive: "ere",
      example: "moneo"
    },

    third: {
      name: "Terza coniugazione",
      infinitive: "ere",
      example: "lego"
    },

    fourth: {
      name: "Quarta coniugazione",
      infinitive: "ire",
      example: "audio"
    },

    third_io: {
      name: "Terza coniugazione in -io",
      infinitive: "ere",
      example: "capio"
    }
  },

  // TEMPI E MODI VERBALI
  verbTenses: {
    indicative: [
      "Presente",
      "Imperfetto",
      "Futuro semplice",
      "Perfetto",
      "Piuccheperfetto",
      "Futuro anteriore"
    ],

    subjunctive: [
      "Presente",
      "Imperfetto",
      "Perfetto",
      "Piuccheperfetto"
    ],

    imperative: [
      "Presente",
      "Futuro"
    ],

    infinitive: [
      "Presente",
      "Perfetto",
      "Futuro"
    ],

    participle: [
      "Presente",
      "Perfetto",
      "Futuro"
    ]
  },

  // PERSONE VERBALI
  persons: [
    "Prima singolare",
    "Seconda singolare",
    "Terza singolare",
    "Prima plurale",
    "Seconda plurale",
    "Terza plurale"
  ],

  // VOCI
  voices: [
    "Attiva",
    "Passiva",
    "Deponente"
  ],

  // AGGETTIVI
  adjectives: {

    firstClass: {
      name: "Aggettivi della prima classe",
      model: "bonus, bona, bonum",
      declension: "Prima e seconda"
    },

    secondClass: {
      name: "Aggettivi della seconda classe",
      models: [
        "acer, acris, acre",
        "fortis, forte",
        "prudens, prudentis"
      ],
      declension: "Terza"
    },

    agreement: [
      "L'aggettivo concorda con il nome in genere, numero e caso.",
      "Nome e aggettivo possono appartenere a declinazioni diverse."
    ]
  },

  // PRONOMI
  pronouns: {
    personal: [
      "ego",
      "tu",
      "nos",
      "vos"
    ],

    demonstrative: [
      "is, ea, id",
      "hic, haec, hoc",
      "ille, illa, illud",
      "iste, ista, istud"
    ],

    relative: [
      "qui, quae, quod"
    ],

    reflexive: [
      "se",
      "sui",
      "sibi"
    ],

    possessive: [
      "meus, mea, meum",
      "tuus, tua, tuum",
      "suus, sua, suum",
      "noster, nostra, nostrum",
      "vester, vestra, vestrum"
    ]
  },

  // COMPLEMENTI LATINI
  complements: {

    agent: {
      name: "Complemento d'agente",
      construction: "a / ab + ablativo",
      meaning: "Indica chi compie l'azione in una frase passiva."
    },

    efficientCause: {
      name: "Complemento di causa efficiente",
      construction: "Ablativo semplice",
      meaning: "Indica la cosa o l'elemento che provoca l'azione passiva."
    },

    means: {
      name: "Complemento di mezzo",
      construction: "Ablativo semplice",
      meaning: "Indica il mezzo utilizzato."
    },

    manner: {
      name: "Complemento di modo",
      construction: "Ablativo, spesso con cum",
      meaning: "Indica il modo in cui si svolge l'azione."
    },

    company: {
      name: "Complemento di compagnia",
      construction: "cum + ablativo",
      meaning: "Indica la persona o l'animale insieme a cui si agisce."
    },

    place: {
      name: "Complemento di stato in luogo",
      construction: "in + ablativo",
      meaning: "Indica il luogo in cui si è."
    },

    motionTo: {
      name: "Complemento di moto a luogo",
      construction: "ad / in + accusativo",
      meaning: "Indica il luogo verso cui ci si dirige."
    },

    motionFrom: {
      name: "Complemento di moto da luogo",
      construction: "a / ab, e / ex, de + ablativo",
      meaning: "Indica il luogo da cui ci si allontana."
    },

    specification: {
      name: "Complemento di specificazione",
      construction: "Genitivo",
      meaning: "Specifica un nome."
    },

    term: {
      name: "Complemento di termine",
      construction: "Dativo",
      meaning: "Indica il destinatario dell'azione."
    },

    object: {
      name: "Complemento oggetto",
      construction: "Accusativo",
      meaning: "Indica ciò che subisce direttamente l'azione."
    }
  },

  // COSTRUZIONI PARTICOLARI
  constructions: {

    dativePossession: {
      name: "Dativo di possesso",
      rule: "Dativo + sum",
      translation: "A qualcuno c'è qualcosa = qualcuno ha qualcosa."
    },

    ablativeAbsolute: {
      name: "Ablativo assoluto",
      rule: "Nome o pronome + participio in ablativo",
      translation: "Dopo che, mentre, poiché..."
    },

    accusativeInfinitive: {
      name: "Accusativo con infinito",
      rule: "Accusativo + infinito",
      translation: "Che..."
    },

    gerund: {
      name: "Gerundio",
      rule: "Forma nominale del verbo",
      translation: "Di fare, al fare, facendo secondo il contesto."
    },

    supine: {
      name: "Supino",
      rule: "Forma nominale del verbo",
      translation: "Indica soprattutto fine o scopo."
    }
  },

  // REGOLE DI SINTASSI
  syntaxRules: [
    "Il verbo concorda con il soggetto in persona e numero.",
    "Il soggetto è normalmente espresso al nominativo.",
    "Il complemento oggetto è normalmente espresso all'accusativo.",
    "Il genitivo esprime spesso specificazione.",
    "Il dativo indica frequentemente il termine.",
    "L'ablativo può esprimere diversi complementi.",
    "Con in + ablativo si indica normalmente stato in luogo.",
    "Con in + accusativo si indica normalmente moto a luogo.",
    "Il verbo passivo può avere il complemento d'agente.",
    "L'aggettivo concorda con il nome in genere, numero e caso."
  ]

};

// FUNZIONI DI CONSULTAZIONE
window.getLatinCase = function(name) {
  const key = name.toLowerCase();
  return window.LATIN_GRAMMAR.cases[key] || null;
};

window.getLatinDeclension = function(number) {
  const keys = [
    "first",
    "second",
    "third",
    "fourth",
    "fifth"
  ];

  return window.LATIN_GRAMMAR.declensions[
    keys[number - 1]
  ] || null;
};

window.getLatinConjugation = function(number) {
  const keys = [
    "first",
    "second",
    "third",
    "fourth"
  ];

  return window.LATIN_GRAMMAR.conjugations[
    keys[number - 1]
  ] || null;
};

window.getLatinComplement = function(name) {
  return window.LATIN_GRAMMAR.complements[name] || null;
};

console.log("LATIN AI: motore grammaticale caricato");
