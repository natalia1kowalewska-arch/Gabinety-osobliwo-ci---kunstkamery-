import type { Language } from '../context/LanguageContext';

export interface UiCopy {
  nav: {
    brand: string;
    ariaMain: string;
    links: { href: string; label: string }[];
    switchToLight: string;
    switchToDark: string;
    lightLabel: string;
    darkLabel: string;
    langButtonShort: string;
    langButtonFull: string;
    langButtonAria: string;
  };
  search: {
    ariaLabel: string;
    placeholder: string;
    clearAria: string;
    resultsAria: string;
    noResults: string;
    noResultsHint: string;
    inspectButton: string;
    goToSection: string;
    countLabel: (count: number) => string;
    sectionLabels: {
      paradigm: string;
      earlyCabinets: string;
      timeline: string;
      curiosityDossier: string;
      curiosityExhibit: string;
      commonElement: string;
      specimen: string;
      comparison: string;
      nationalModel: string;
      gallery: string;
      glossary: string;
    };
  };
  hero: {
    eyebrow: string;
    h1Start: string;
    h1Accent: string;
    h1End: string;
    leadPart1: string;
    leadItalic: string;
    leadPart2: string;
    ctaPrimary: string;
    ctaSecondary: string;
    quote: string;
    quoteCaption: string;
    carouselAria: string;
    prevFact: string;
    nextFact: string;
    selectSlideAria: string;
    slideLabelPrefix: string;
  };
  paradigm: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    hint: string;
    tablistAria: string;
    keyFiguresLabel: string;
    shiftLabel: string;
    earlyEyebrow: string;
    earlyTitle: string;
    earlySubtitle: string;
  };
  timeline: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    countLabel: string;
    filterAria: string;
    eraButtons: {
      all: string;
      roots: string;
      cabinet: string;
      museum: string;
    };
    milestoneTag: string;
    accessLabel: string;
    scienceLabel: string;
    chartEyebrow: string;
    chartTitle: string;
    chartDesc: string;
    colEra: string;
    phase1: string;
    phase2: string;
    phase3: string;
    colValues: string;
    chartListAria: string;
    clickRowHint: string;
  };
  curiosities: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    intro: string;
    countBadge: string;
    tablistAria: string;
    dossierPrefix: string;
    preservationPrefix: string;
    hidePlate: string;
    showPlate: string;
    commonEyebrow: string;
    commonTitle: string;
    commonBadge: string;
    provenanceLabel: string;
    collectionLabel: string;
  };
  kunstkamera: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    countSuffix: string;
    tablistAria: string;
    allTabPrefix: string;
    tipLabel: string;
    tipBody: string;
    modeGroupPrefix: string;
    mythButton: string;
    scienceButton: string;
    mythHeading: string;
    scienceHeading: string;
  };
  evolution: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    hideAll: string;
    revealAll: string;
    cabinetHeading: string;
    cabinetShort: string;
    museumHeading: string;
    museumShort: string;
    criterionHeader: string;
    reveal: string;
    hide: string;
    revealPlus: string;
    hideMinus: string;
    modelsEyebrow: string;
    modelsTitle: string;
  };
  archive: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    intro: string;
    hint: string;
  };
  study: {
    eyebrowPrefix: string;
    eyebrowSuffix: string;
    titleStart: string;
    titleAccent: string;
    glossaryEyebrow: string;
    glossaryTitle: string;
    searchLabel: string;
    searchPlaceholder: string;
    noMatchesPrefix: string;
    quizResultEyebrowPrefix: string;
    quizResultEyebrowSuffix: string;
    correctAnswersLabel: string;
    quizSummary: string;
    restartQuiz: string;
    questionOf: (current: number, total: number) => string;
    scoreLabel: (score: number) => string;
    correctFeedback: string;
    wrongFeedback: string;
    nextQuestion: string;
    seeFinalResult: string;
  };
  media: {
    enlargeAriaPrefix: string;
    enlargeCue: string;
  };
  lightbox: {
    accessionPrefix: string;
    catalogueFallback: string;
    closeAria: string;
    closeLabel: string;
    provenanceHeading: string;
  };
  scrollNav: {
    groupAria: string;
    upAria: string;
    downAria: string;
    upTitle: string;
    downTitle: string;
  };
  footer: {
    title: string;
    subtitle: string;
    attribution: string;
  };
}

export const UI_COPY: Record<Language, UiCopy> = {
  pl: {
    nav: {
      brand: 'Muzeologia · Gabinety Osobliwości',
      ariaMain: 'Nawigacja główna',
      links: [
        { href: '#paradygmat', label: 'Paradygmat' },
        { href: '#os-czasu', label: 'Oś czasu' },
        { href: '#kurioza', label: 'Kurioza' },
        { href: '#kunstkamera', label: 'Kunstkamera' },
        { href: '#studium', label: 'Słownik i Quiz' },
      ],
      switchToLight: 'Przełącz na tryb jasny',
      switchToDark: 'Przełącz na tryb ciemny',
      lightLabel: 'Tryb jasny',
      darkLabel: 'Tryb ciemny',
      langButtonShort: 'EN',
      langButtonFull: 'English',
      langButtonAria: 'Przetłumacz stronę na język angielski',
    },
    search: {
      ariaLabel: 'Wyszukaj po nazwie na całej stronie',
      placeholder: 'Szukaj na stronie…',
      clearAria: 'Wyczyść wyszukiwanie',
      resultsAria: 'Wyniki wyszukiwania na stronie',
      noResults: 'Brak wyników dla podanej frazy.',
      noResultsHint:
        'Spróbuj wpisać np. „kołtun”, „Aldrovandi”, „Ambras”, „krokodyl” lub „semiofor”.',
      inspectButton: 'Powiększ',
      goToSection: 'Przejdź',
      countLabel: (count) =>
        count === 1
          ? '1 dopasowanie'
          : count < 5
            ? `${count} dopasowania`
            : `${count} dopasowań`,
      sectionLabels: {
        paradigm: 'Paradygmat',
        earlyCabinets: 'Pierwsze gabinety',
        timeline: 'Oś czasu',
        curiosityDossier: 'Kolekcja kuriozów',
        curiosityExhibit: 'Kuriozum / Eksponat',
        commonElement: 'Element gabinetu',
        specimen: 'Kunstkamera',
        comparison: 'Porównanie',
        nationalModel: 'Model narodowy',
        gallery: 'Galeria ikonograficzna',
        glossary: 'Słownik muzeologa',
      },
    },
    hero: {
      eyebrow: 'Od prehistorii do narodzin Luwru · Studium I. H. Pugacewicz',
      h1Start: 'Zbieracze, ',
      h1Accent: 'Gabinety Osobliwości',
      h1End: ' i Narodziny Muzeum',
      leadPart1:
        'Jak gromadzenie kamyków i muszli w grocie Hieny przed 80 000 lat przekształciło się w renesansowe ',
      leadItalic: 'Wunderkamery',
      leadPart2:
        ' — wizualne encyklopedie świata łączące raczkującą naukę ze światem legend — a następnie w nowoczesne muzea publiczne chroniące wspólne dziedzictwo.',
      ctaPrimary: 'Poznaj słynne kurioza',
      ctaSecondary: 'Otwórz szafę osobliwości',
      quote:
        '„Najdoskonalszą kolekcją wydaje się być muzeum, gdzie znajdują się przedmioty wyłączone z obiegu użytkowego z przeznaczeniem do oglądania, których użyteczność i znaczenie wykluczają się wzajemnie.”',
      quoteCaption: 'Krzysztof Pomian · Teoria semioforów',
      carouselAria: 'Kluczowe fakty z historii muzealnictwa',
      prevFact: 'Poprzedni fakt',
      nextFact: 'Następny fakt',
      selectSlideAria: 'Wybierz slajd',
      slideLabelPrefix: 'Slajd',
    },
    paradigm: {
      eyebrow: '01 · Filozofia zbierania · M. Sommer · K. Pomian',
      titleStart: 'Cztery oblicza ',
      titleAccent: 'pasji zbierackiej',
      hint: 'Wybierz etap, aby prześledzić ewolucję zbiorów',
      tablistAria: 'Etapy historii kolekcjonerstwa',
      keyFiguresLabel: 'Kluczowe postaci i miejsca',
      shiftLabel: 'Przełom kulturowy',
      earlyEyebrow: '01.B · Fundatorzy i prototypy · XVI–XVII wiek',
      earlyTitle: 'Pierwsze znane gabinety i ich twórcy',
      earlySubtitle:
        'Od wiedeńskiego pierwowzoru Ferdynanda I z 1553 roku po uczone kolekcje przyrodników w Bolonii i Kopenhadze.',
    },
    timeline: {
      eyebrow: '02 · Chronologia przemian · 80 000 p.n.e. – 1816',
      titleStart: 'Droga od skarbca do ',
      titleAccent: 'muzeum publicznego',
      countLabel: '8 przełomowych kamieni milowych',
      filterAria: 'Filtruj epoki na osi czasu',
      eraButtons: {
        all: 'Wszystkie epoki (8)',
        roots: 'Korzenie i Renesans',
        cabinet: 'Gabinety XVII w.',
        museum: 'Oświecenie i Muzea',
      },
      milestoneTag: 'Kamień milowy',
      accessLabel: 'Dostępność publiczna',
      scienceLabel: 'Systematyzacja naukowa',
      chartEyebrow: 'Trajektoria demokratyzacji dostępu (1400–1816)',
      chartTitle: 'Luka między nauką a otwartością publiczną',
      chartDesc:
        'W XVII w. naukowa klasyfikacja zbiorów wyprzedzała ich otwartość; dopiero przełom oświeceniowy otworzył galerie dla wszystkich.',
      colEra: 'Epoka / rok',
      phase1: '0–30% · Elitarny skarbiec',
      phase2: '31–70% · Przejście ku nauce',
      phase3: '71–100% · Muzeum publiczne',
      colValues: 'Dostęp / Nauka',
      chartListAria:
        'Porównanie dostępności publicznej i systematyzacji naukowej według epok',
      clickRowHint: 'Kliknij wiersz, aby otworzyć opis epoki',
    },
    curiosities: {
      eyebrow: '03 · Między raczkującą nauką a światem legend i deformacji',
      titleStart: 'Najbardziej niezwykłe i ',
      titleAccent: 'kuriozalne obiekty',
      intro:
        'W gabinetach osobliwości gromadzono eksponaty, w których ówczesna raczkująca nauka mieszała się ze światem legend, wierzeń i ludzkich deformacji. Wybierz kolekcję poniżej, aby poznać najsłynniejsze historyczne kurioza.',
      countBadge: '5 słynnych kolekcji · XVI–XVIII w.',
      tablistAria: 'Słynne kolekcje kuriozów',
      dossierPrefix: 'Dossier',
      preservationPrefix: 'Stan zachowania:',
      hidePlate: 'Ukryj',
      showPlate: 'Rycina',
      commonEyebrow: 'Powszechne elementy dawnych gabinetów osobliwości',
      commonTitle: 'Stały repertuar renesansowej i barokowej wunderkamery',
      commonBadge: '5 ikonicznych grup · Wikimedia Commons',
      provenanceLabel: 'Proweniencja',
      collectionLabel: 'Kolekcja',
    },
    kunstkamera: {
      eyebrow: '04 · Wirtualna szafa dziwów · XVI–XVIII wiek',
      titleStart: 'Eksplorator ',
      titleAccent: 'Kunstkamery',
      titleEnd: ': Mit kontra Nauka',
      countSuffix: 'ilustrowanych eksponatów · 5 kategorii',
      tablistAria: 'Kategorie zbiorów kunstkamery',
      allTabPrefix: 'Wszystkie',
      tipLabel: 'Wskazówka badawcza',
      tipBody:
        'Kliknij fotografię eksponatu, aby powiększyć go w pełnej rozdzielczości, lub przełącz kartę między dawną interpretacją a współczesną wiedzą.',
      modeGroupPrefix: 'Tryb opisu dla',
      mythButton: 'XVI–XVII w. (Mit)',
      scienceButton: 'Współczesna nauka',
      mythHeading: 'Interpretacja dawna',
      scienceHeading: 'Wyjaśnienie naukowe',
    },
    evolution: {
      eyebrow: '05 · Przełom oświeceniowy i geografia mecenatu',
      titleStart: 'Wunderkamera a ',
      titleAccent: 'Nowożytne Muzeum',
      hideAll: 'Zakryj wszystkie',
      revealAll: 'Odsłoń wszystkie',
      cabinetHeading: 'Gabinet osobliwości (XVI–XVII w.)',
      cabinetShort: 'Gabinet osobliwości',
      museumHeading: 'Nowożytne muzeum publiczne (XVIII–XIX w.)',
      museumShort: 'Nowożytne muzeum publiczne',
      criterionHeader: 'Kryterium',
      reveal: 'Odsłoń',
      hide: 'Ukryj',
      revealPlus: 'Odsłoń +',
      hideMinus: 'Ukryj −',
      modelsEyebrow: 'Typologia kulturowa wg Krzysztofa Pomiana',
      modelsTitle: 'Cztery narodowe modele kolekcjonerstwa',
    },
    archive: {
      eyebrow: '06 · Galeria ikonograficzna',
      titleStart: 'Arcydzieła, portrety i ',
      titleAccent: 'gabinety epoki',
      intro:
        'Kluczowe obrazy, ryciny portretowe i widoki architektoniczne ukazujące dzieje kolekcjonerstwa — od renesansowych humanistów i lekarzy-anatomów po XVIII-wieczny wyścig kolekcjonerski koronowanych głów.',
      hint: 'Kliknij tablicę, aby otworzyć opis kuratorski',
    },
    study: {
      eyebrowPrefix: '07 · Indeks pojęć i sprawdzian wiedzy (',
      eyebrowSuffix: 'pytań)',
      titleStart: 'Słownik muzeologa i ',
      titleAccent: 'Quiz kuratorski',
      glossaryEyebrow: 'Słownik kluczowych terminów',
      glossaryTitle: 'Leksykon muzealny',
      searchLabel: 'Wyszukaj pojęcie w słowniku',
      searchPlaceholder: 'Szukaj pojęcia (np. semiofor, baraniec, Monstrorum)...',
      noMatchesPrefix: 'Brak pojęć pasujących do zapytania',
      quizResultEyebrowPrefix: 'Wynik sprawdzianu (',
      quizResultEyebrowSuffix: 'pytań)',
      correctAnswersLabel: 'Poprawne odpowiedzi:',
      quizSummary:
        'Sprawdzian obejmuje najważniejsze fakty, daty, postaci i osobliwości — od groty Hieny, kolekcji Ferdynanda I z 1553 r. i zamku Ambras po Museum Wormianum, Kunstkamerę Piotra I i otwarcie Luwru.',
      restartQuiz: 'Rozwiąż quiz ponownie',
      questionOf: (current, total) => `Pytanie ${current} z ${total}`,
      scoreLabel: (score) => `Wynik: ${score}`,
      correctFeedback: 'Poprawna odpowiedź:',
      wrongFeedback: 'Warto zapamiętać:',
      nextQuestion: 'Następne pytanie',
      seeFinalResult: 'Zobacz wynik końcowy',
    },
    media: {
      enlargeAriaPrefix: 'Powiększ tablicę:',
      enlargeCue: 'Powiększ',
    },
    lightbox: {
      accessionPrefix: 'Nr inw.',
      catalogueFallback: 'Karta katalogowa',
      closeAria: 'Zamknij podgląd obiektu',
      closeLabel: 'Zamknij',
      provenanceHeading: 'Proweniencja i kolekcja',
    },
    scrollNav: {
      groupAria: 'Nawigacja góra-dół po sekcjach strony',
      upAria: 'Przewiń wyżej (poprzednia sekcja)',
      downAria: 'Przewiń niżej (następna sekcja)',
      upTitle: 'Poprzednia sekcja / Góra',
      downTitle: 'Następna sekcja / Dół',
    },
    footer: {
      title: 'Gabinety Osobliwości i Narodziny Muzeów',
      subtitle: '— interaktywny przewodnik muzeologiczny.',
      attribution:
        'Wszystkie materiały pochodzą z wykładu dr hab. prof. ucz. I.H. Pugacewicz. Uniwersytet Warszawski.',
    },
  },

  en: {
    nav: {
      brand: 'Museology · Cabinets of Curiosities',
      ariaMain: 'Main navigation',
      links: [
        { href: '#paradygmat', label: 'Paradigm' },
        { href: '#os-czasu', label: 'Timeline' },
        { href: '#kurioza', label: 'Curiosities' },
        { href: '#kunstkamera', label: 'Kunstkammer' },
        { href: '#studium', label: 'Glossary & Quiz' },
      ],
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      lightLabel: 'Light mode',
      darkLabel: 'Dark mode',
      langButtonShort: 'PL',
      langButtonFull: 'Polski',
      langButtonAria: 'Switch language back to Polish',
    },
    search: {
      ariaLabel: 'Search anything across the page',
      placeholder: 'Search the guide…',
      clearAria: 'Clear search',
      resultsAria: 'Site-wide search results',
      noResults: 'No matching entries found.',
      noResultsHint:
        'Try searching for “Polish plait”, “Aldrovandi”, “Ambras”, “crocodile”, or “semiophore”.',
      inspectButton: 'View',
      goToSection: 'Jump',
      countLabel: (count) =>
        count === 1 ? '1 match' : `${count} matches`,
      sectionLabels: {
        paradigm: 'Paradigm',
        earlyCabinets: 'Early Cabinets',
        timeline: 'Timeline',
        curiosityDossier: 'Curiosity Collection',
        curiosityExhibit: 'Curiosity Exhibit',
        commonElement: 'Cabinet Staple',
        specimen: 'Kunstkammer',
        comparison: 'Comparison',
        nationalModel: 'National Model',
        gallery: 'Iconographic Gallery',
        glossary: 'Museum Lexicon',
      },
    },
    hero: {
      eyebrow:
        'From Prehistory to the Birth of the Louvre · Study by I. H. Pugacewicz',
      h1Start: 'Collectors, ',
      h1Accent: 'Cabinets of Curiosities',
      h1End: ' & the Birth of the Museum',
      leadPart1:
        'How gathering pebbles and fossilised shells in the Hyena Cave 80,000 years ago evolved into Renaissance ',
      leadItalic: 'Wunderkammern',
      leadPart2:
        '—visual encyclopaedias of the world where fledgling science mingled with myth—and eventually into modern public museums safeguarding shared heritage.',
      ctaPrimary: 'Explore famed curiosities',
      ctaSecondary: 'Open the cabinet of wonders',
      quote:
        '“The most consummate collection would appear to be the museum, housing objects withdrawn from everyday use and set aside solely for viewing, in which utility and meaning are mutually exclusive.”',
      quoteCaption: 'Krzysztof Pomian · Theory of Semiophores',
      carouselAria: 'Key milestones in the history of collecting',
      prevFact: 'Previous milestone',
      nextFact: 'Next milestone',
      selectSlideAria: 'Select slide',
      slideLabelPrefix: 'Slide',
    },
    paradigm: {
      eyebrow: '01 · Philosophy of Collecting · M. Sommer · K. Pomian',
      titleStart: 'Four faces of the ',
      titleAccent: 'collecting passion',
      hint: 'Select a stage to trace the evolution of collections',
      tablistAria: 'Stages in the history of collecting',
      keyFiguresLabel: 'Key figures and sites',
      shiftLabel: 'Cultural turning point',
      earlyEyebrow: '01.B · Founders & Prototypes · 16th–17th Century',
      earlyTitle: 'The earliest known cabinets and their founders',
      earlySubtitle:
        'From Ferdinand I’s 1553 Viennese archetype to the scholarly natural-history cabinets of Bologna and Copenhagen.',
    },
    timeline: {
      eyebrow: '02 · Chronology of Transformation · 80,000 BCE – 1816',
      titleStart: 'From princely treasury to ',
      titleAccent: 'public museum',
      countLabel: '8 landmark milestones',
      filterAria: 'Filter timeline eras',
      eraButtons: {
        all: 'All eras (8)',
        roots: 'Origins & Renaissance',
        cabinet: '17th-Century Cabinets',
        museum: 'Enlightenment & Museums',
      },
      milestoneTag: 'Milestone',
      accessLabel: 'Public accessibility',
      scienceLabel: 'Scientific systematisation',
      chartEyebrow: 'Trajectory of democratised access (1400–1816)',
      chartTitle: 'The gap between scholarship and public openness',
      chartDesc:
        'Throughout the 17th century, scientific classification outpaced public access; only the Enlightenment opened princely galleries to all citizens.',
      colEra: 'Era / year',
      phase1: '0–30% · Elite treasury',
      phase2: '31–70% · Shift to science',
      phase3: '71–100% · Public museum',
      colValues: 'Access / Science',
      chartListAria:
        'Comparison of public accessibility and scientific systematisation across eras',
      clickRowHint: 'Click a row to inspect the era',
    },
    curiosities: {
      eyebrow: '03 · Between Fledgling Science, Legend, and Anatomical Marvels',
      titleStart: 'The most extraordinary and ',
      titleAccent: 'bizarre curiosities',
      intro:
        'Cabinets of curiosities assembled specimens where early science intersected with folklore, popular belief, and human anomalies. Choose a collection below to examine its most celebrated marvels.',
      countBadge: '5 famed collections · 16th–18th c.',
      tablistAria: 'Famed curiosity collections',
      dossierPrefix: 'Dossier',
      preservationPrefix: 'Preservation:',
      hidePlate: 'Hide',
      showPlate: 'Plate',
      commonEyebrow: 'Staples of early cabinets of curiosities',
      commonTitle: 'The recurring repertoire of the Renaissance & Baroque Wunderkammer',
      commonBadge: '5 iconic groups · Wikimedia Commons',
      provenanceLabel: 'Provenance',
      collectionLabel: 'Collection',
    },
    kunstkamera: {
      eyebrow: '04 · Virtual Cabinet of Wonders · 16th–18th Century',
      titleStart: 'Explorer of the ',
      titleAccent: 'Kunstkammer',
      titleEnd: ': Myth vs. Science',
      countSuffix: 'illustrated specimens · 5 categories',
      tablistAria: 'Kunstkammer collection categories',
      allTabPrefix: 'All',
      tipLabel: 'Curatorial note',
      tipBody:
        'Click any specimen photograph to inspect it at full resolution, or toggle each card between its early modern lore and modern scientific explanation.',
      modeGroupPrefix: 'Interpretation mode for',
      mythButton: '16th–17th c. (Myth)',
      scienceButton: 'Modern science',
      mythHeading: 'Early modern belief',
      scienceHeading: 'Scientific explanation',
    },
    evolution: {
      eyebrow: '05 · The Enlightenment Shift & Geography of Patronage',
      titleStart: 'Wunderkammer vs. ',
      titleAccent: 'Modern Museum',
      hideAll: 'Conceal all',
      revealAll: 'Reveal all',
      cabinetHeading: 'Cabinet of Curiosities (16th–17th c.)',
      cabinetShort: 'Cabinet of Curiosities',
      museumHeading: 'Modern Public Museum (18th–19th c.)',
      museumShort: 'Modern Public Museum',
      criterionHeader: 'Criterion',
      reveal: 'Reveal',
      hide: 'Hide',
      revealPlus: 'Reveal +',
      hideMinus: 'Hide −',
      modelsEyebrow: 'Cultural typology after Krzysztof Pomian',
      modelsTitle: 'Four national models of collecting',
    },
    archive: {
      eyebrow: '06 · Iconographic Gallery',
      titleStart: 'Masterpieces, portraits, and ',
      titleAccent: 'period cabinets',
      intro:
        'Key paintings, engraved portraits, and architectural views tracing the history of collecting—from Renaissance humanists and anatomists to the 18th-century collecting rivalry among European sovereigns.',
      hint: 'Click any plate to open its curatorial catalogue note',
    },
    study: {
      eyebrowPrefix: '07 · Lexicon & Knowledge Check (',
      eyebrowSuffix: 'questions)',
      titleStart: 'Museological Glossary & ',
      titleAccent: 'Curatorial Quiz',
      glossaryEyebrow: 'Key museological terminology',
      glossaryTitle: 'Museum Lexicon',
      searchLabel: 'Search glossary terms',
      searchPlaceholder: 'Search terms (e.g. semiophore, Barometz, Monstrorum)...',
      noMatchesPrefix: 'No glossary entries match',
      quizResultEyebrowPrefix: 'Assessment Result (',
      quizResultEyebrowSuffix: 'questions)',
      correctAnswersLabel: 'Correct answers:',
      quizSummary:
        'This quiz covers the key milestones, dates, scholars, and marvels—from the Hyena Cave, Ferdinand I’s 1553 collection, and Ambras Castle to the Museum Wormianum, Peter the Great’s Kunstkamera, and the opening of the Louvre.',
      restartQuiz: 'Retake the quiz',
      questionOf: (current, total) => `Question ${current} of ${total}`,
      scoreLabel: (score) => `Score: ${score}`,
      correctFeedback: 'Correct:',
      wrongFeedback: 'Curator’s note:',
      nextQuestion: 'Next question',
      seeFinalResult: 'View final score',
    },
    media: {
      enlargeAriaPrefix: 'Enlarge plate:',
      enlargeCue: 'Enlarge',
    },
    lightbox: {
      accessionPrefix: 'Inv. no.',
      catalogueFallback: 'Catalogue record',
      closeAria: 'Close object viewer',
      closeLabel: 'Close',
      provenanceHeading: 'Provenance & collection',
    },
    scrollNav: {
      groupAria: 'Up and down section navigation',
      upAria: 'Scroll up (previous section)',
      downAria: 'Scroll down (next section)',
      upTitle: 'Previous section / Up',
      downTitle: 'Next section / Down',
    },
    footer: {
      title: 'Cabinets of Curiosities and the Birth of the Museum',
      subtitle: '— an interactive museological guide.',
      attribution:
        'All materials are drawn from the lecture by Prof. I.H. Pugacewicz, PhD, DSc (University Professor), University of Warsaw.',
    },
  },
};
