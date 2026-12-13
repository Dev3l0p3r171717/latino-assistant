
/*
========================================
 LATIN AI - ANALYZER ENGINE
 Motore di analisi grammaticale
========================================
*/

window.LATIN_ANALYZER = {

  version: "1.0",

  normalize(word) {
    return String(word || "")
      .toLowerCase()
      .replace(/[.,;:!?()[\]{}]/g, "")
      .trim();
  },

  getDictionaryEntry(word) {
    const key = this.normalize(word);

    if (window.searchLatinWord) {
      const result = window.searchLatinWord(key);
      if (result) return result;
    }

    if (window.LEX && window.LEX[key]) {
      return window.LEX[key];
    }

    return null;
  },

  getVerbAnalysis(word) {
    const key = this.normalize(word);

    if (window.analyzeLatinVerb) {
      const result = window.analyzeLatinVerb(key);
      if (result) return result;
    }

    return null;
  },

  analyzeWord(word) {

    const original = String(word || "");
    const key = this.normalize(original);

    if (!key) {
      return {
        word: original,
        status: "empty",
        message: "Nessuna parola da analizzare."
      };
    }

    // 1. DIZIONARIO
    const dictionary = this.getDictionaryEntry(key);

    // 2. VERBI
    const verb = this.getVerbAnalysis(key);

    // 3. PAROLE INVARIABILI
    const invariants = {
      et: "e",
      sed: "ma",
      non: "non",
      neque: "e non",
      quoque: "anche",
      autem: "tuttavia",
      enim: "infatti",
      igitur: "dunque",
      semper: "sempre",
      saepe: "spesso",
      iam: "ormai",
      nunc: "ora",
      tum: "allora",
      etiam: "anche",
      bene: "bene",
      male: "male",
      multum: "molto",
      valde: "molto",
      cur: "perché?",
      ubi: "dove?",
      ibi: "lì",
      unde: "da dove?"
    };

    if (invariants[key]) {
      return {
        word: original,
        lemma: key,
        meaning: invariants[key],
        category: "Parola invariabile",
        morphology: "Invariabile",
        status: "recognized"
      };
    }

    // 4. RISULTATO VERBALE
    if (verb) {
      return {
        word: original,
        lemma: verb.lemma || verb.infinitive || key,
        meaning: verb.meaning || verb.translation || "Significato da verificare",
        category: "Verbo",
        morphology: verb.description || verb.analysis || "Forma verbale riconosciuta",
        tense: verb.tense || null,
        mood: verb.mood || null,
        person: verb.person || null,
        number: verb.number || null,
        voice: verb.voice || null,
        status: "recognized"
      };
    }

    // 5. RISULTATO DAL DIZIONARIO
    if (dictionary) {

      if (typeof dictionary === "string") {
        return {
          word: original,
          lemma: key,
          meaning: dictionary,
          category: "Parola del dizionario",
          morphology: "Forma presente nel dizionario",
          status: "recognized"
        };
      }

      return {
        word: original,
        lemma: dictionary.lemma || dictionary.lemmaForm || key,
        meaning: dictionary.meaning || dictionary.translation || "Significato da verificare",
        category: dictionary.category || dictionary.type || "Parola del dizionario",
        morphology: dictionary.morphology || dictionary.description || "Forma presente nel dizionario",
        status: "recognized"
      };
    }

    // 6. ANALISI MORFOLOGICA PROBABILE
    const possibleForms = this.guessForms(key);

    if (possibleForms.length) {
      return {
        word: original,
        lemma: "Da determinare",
        meaning: "Da verificare sul dizionario",
        category: "Forma grammaticale possibile",
        morphology: "La desinenza suggerisce queste possibilità.",
        possibleForms,
        status: "uncertain"
      };
    }

    // 7. PAROLA NON RICONOSCIUTA
    return {
      word: original,
      lemma: "Non riconosciuto",
      meaning: "Parola non presente nel dizionario attuale.",
      category: "Da verificare",
      morphology: "Aggiungere il lemma al dizionario.",
      status: "unknown"
    };
  },

  // RICONOSCIMENTO DELLE DESINENZE
  guessForms(word) {

    const results = [];

    const endings = [
      {
        ending: "arum",
        declension: "Prima declinazione",
        case: "Genitivo",
        number: "Plurale"
      },
      {
        ending: "ibus",
        declension: "Terza o quarta declinazione",
        case: "Dativo o ablativo",
        number: "Plurale"
      },
      {
        ending: "orum",
        declension: "Seconda declinazione",
        case: "Genitivo",
        number: "Plurale"
      },
      {
        ending: "ium",
        declension: "Terza declinazione",
        case: "Genitivo",
        number: "Plurale"
      },
      {
        ending: "arum",
        declension: "Prima declinazione",
        case: "Genitivo",
        number: "Plurale"
      },
      {
        ending: "ae",
        declension: "Prima declinazione",
        case: "Genitivo, dativo, nominativo o vocativo",
        number: "Singolare o plurale"
      },
      {
        ending: "am",
        declension: "Prima declinazione",
        case: "Accusativo",
        number: "Singolare"
      },
      {
        ending: "as",
        declension: "Prima declinazione",
        case: "Accusativo o nominativo",
        number: "Plurale"
      },
      {
        ending: "is",
        declension: "Terza declinazione o altre forme",
        case: "Dativo o ablativo",
        number: "Plurale o singolare secondo la declinazione"
      },
      {
        ending: "os",
        declension: "Seconda declinazione",
        case: "Accusativo",
        number: "Plurale"
      },
      {
        ending: "us",
        declension: "Seconda o quarta declinazione",
        case: "Nominativo o genitivo",
        number: "Singolare"
      },
      {
        ending: "um",
        declension: "Seconda o terza declinazione",
        case: "Accusativo",
        number: "Singolare"
      },
      {
        ending: "a",
        declension: "Prima o seconda declinazione",
        case: "Nominativo o ablativo singolare; nominativo o accusativo neutro plurale",
        number: "Singolare o plurale"
      },
      {
        ending: "i",
        declension: "Seconda declinazione",
        case: "Genitivo singolare o nominativo plurale",
        number: "Singolare o plurale"
      },
      {
        ending: "e",
        declension: "Seconda declinazione",
        case: "Vocativo",
        number: "Singolare"
      },
      {
        ending: "em",
        declension: "Terza declinazione",
        case: "Accusativo",
        number: "Singolare"
      },
      {
        ending: "es",
        declension: "Terza o quinta declinazione",
        case: "Nominativo o accusativo",
        number: "Plurale"
      },
      {
        ending: "ibus",
        declension: "Terza o quarta declinazione",
        case: "Dativo o ablativo",
        number: "Plurale"
      }
    ];

    for (const item of endings) {
      if (
        word.endsWith(item.ending) &&
        word.length > item.ending.length
      ) {
        results.push({
          ending: item.ending,
          declension: item.declension,
          grammaticalCase: item.case,
          number: item.number
        });
      }
    }

    return results;
  },

  // ANALISI COMPLETA DELLA FRASE
  analyzeSentence(sentence) {

    const text = String(sentence || "").trim();

    if (!text) {
      return {
        sentence: text,
        words: [],
        translation: "",
        status: "empty"
      };
    }

    const tokens = text.match(/[A-Za-zÀ-ÿ]+(?:[-'][A-Za-zÀ-ÿ]+)*|[.,;:!?]/g) || [];

    const words = tokens
      .filter(token => /^[A-Za-zÀ-ÿ]/.test(token))
      .map(token => this.analyzeWord(token));

    const unknownWords = words.filter(
      item => item.status === "unknown"
    );

    const uncertainWords = words.filter(
      item => item.status === "uncertain"
    );

    return {
      sentence: text,
      words,
      translation: this.buildTranslation(words),
      totalWords: words.length,
      recognizedWords: words.filter(
        item => item.status === "recognized"
      ).length,
      uncertainWords: uncertainWords.length,
      unknownWords: unknownWords.length,
      status: unknownWords.length || uncertainWords.length
        ? "partial"
        : "recognized"
    };
  },

  // TRADUZIONE PROVVISORIA PAROLA PER PAROLA
  buildTranslation(words) {

    return words.map(item => {
      if (
        item.status === "recognized" &&
        item.meaning
      ) {
        return item.meaning;
      }

      return "[" + item.word + "]";
    }).join(" ");
  }
};

// FUNZIONI PUBBLICHE
window.analyzeLatinWord = function(word) {
  return window.LATIN_ANALYZER.analyzeWord(word);
};

window.analyzeLatinSentence = function(sentence) {
  return window.LATIN_ANALYZER.analyzeSentence(sentence);
};

console.log("LATIN AI: Analyzer Engine caricato.");
