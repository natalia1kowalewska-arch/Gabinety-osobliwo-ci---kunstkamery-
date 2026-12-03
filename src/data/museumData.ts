export interface KpiSlide {
  id: string;
  label: string;
  value: string;
  note: string;
}

export interface ParadigmStage {
  id: string;
  step: string;
  period: string;
  title: string;
  subtitle: string;
  artworkId: string;
  classification: string;
  thesis: string;
  keyFigures: string;
  shift: string;
}

export interface EarlyCabinetEntry {
  id: string;
  year: string;
  creator: string;
  location: string;
  role: string;
  summary: string;
  artworkId: string;
}

export type EraFilter = 'all' | 'roots' | 'cabinet' | 'museum';

export interface TimelineEvent {
  id: string;
  year: string;
  chartYear: number;
  chartLabel: string;
  era: Exclude<EraFilter, 'all'>;
  title: string;
  place: string;
  artworkId: string;
  access: number;
  science: number;
  summary: string;
}

export interface CuriosityExhibit {
  title: string;
  detail: string;
  artworkId?: string;
  statusNote?: string;
}

export interface CuriosityDossier {
  id: string;
  number: string;
  title: string;
  collector: string;
  location: string;
  period: string;
  lead: string;
  artworkId?: string;
  exhibits: CuriosityExhibit[];
  highlightNote: string;
}

export interface CommonCabinetElement {
  title: string;
  note: string;
  artworkId: string;
  provenance: string;
  collection: string;
}

export type SpecimenCategory =
  | 'all'
  | 'naturalia'
  | 'artificialia'
  | 'exotica'
  | 'mirabilia'
  | 'scientificalia';

export interface CategoryMeta {
  title: string;
  latin: string;
  desc: string;
}

export interface Specimen {
  id: string;
  cat: Exclude<SpecimenCategory, 'all'>;
  catLabel: string;
  title: string;
  origin: string;
  artworkId: string;
  myth: string;
  science: string;
}

export interface ComparisonRow {
  id: string;
  criterion: string;
  cabinet: string;
  museum: string;
}

export interface NationalModel {
  country: string;
  tag: string;
  artworkId: string;
  desc: string;
}

export interface ArchivePlate {
  artworkId: string;
  slideTag: string;
  shortNote: string;
  objectTop?: boolean;
}

export interface GlossaryTerm {
  term: string;
  def: string;
}

export interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
  explain: string;
}

export const KPI_SLIDES: KpiSlide[] = [
  {
    id: 'oldest',
    label: 'Najstarszy zbiór',
    value: '80 000 lat',
    note: 'Muszle i kryształy pirytu z groty Hieny w Arcy-sur-Cure (Elsner & Cardinal).',
  },
  {
    id: 'prototype',
    label: 'Pierwowzór kunstkamery',
    value: '1553 r.',
    note: 'Wiedeńska kolekcja Ferdynanda I Habsburga — wzorzec dla późniejszych gabinetów Europy.',
  },
  {
    id: 'aldrovandi',
    label: 'Gabinet Aldrovandiego',
    value: '7 000 okazów',
    note: 'Zbiory flory, fauny, minerałów i kuriozów profesora Uniwersytetu Bolońskiego.',
  },
  {
    id: 'louvre',
    label: 'Przełom demokratyczny',
    value: '1793 r.',
    note: 'Otwarcie Wielkiej Galerii Luwru dla obywateli jako „muzeum wszech czasów”.',
  },
];

export const PARADIGM_STAGES: ParadigmStage[] = [
  {
    id: 'prehistory',
    step: 'Etap 01',
    period: '80 000 lat temu – XIV w.',
    title: 'Prehistoria i Skarbiec',
    subtitle: 'Od muszli w grocie Hieny po średniowieczne relikwie i skarbce książęce.',
    artworkId: 'berry',
    classification: 'Miracula · Cuda',
    thesis:
      'Według Manfreda Sommera zbieranie polega na poruszeniu rozproszonych przedmiotów ku byciu razem „gwoli oglądania”. W średniowieczu rolę pierwszych skarbców pełniły kościoły przechowujące relikwie (miracula) oraz prywatne gabinety władców, takich jak Karol V Mądry i książę Jan de Berry.',
    keyFigures: 'Grota Hieny (Arcy-sur-Cure), Karol V Mądry, książę Jan de Berry',
    shift: 'Admiracja połączona z lękiem wobec boskiego porządku świata',
  },
  {
    id: 'wunderkammer',
    step: 'Etap 02',
    period: 'XVI – poł. XVII w.',
    title: 'Epoka Ciekawości i Kunstkamera',
    subtitle: 'Świat w pigułce, włoskie studioli i mikrokosmos cesarza Rudolfa II.',
    artworkId: 'francken',
    classification: 'Mirabilia · Cudowności',
    thesis:
      'Odkrycia geograficzne rozbudziły pragnienie zrozumienia całego świata w jednym pokoju. Nazwa Wunderkammer pojawiła się w Kronice hrabiów von Zimmern (1564–1566). Gabinety pełniły funkcję reprezentacyjną i edukacyjną — porównywano je do Arki Noego oraz wizualnej encyklopedii natury.',
    keyFigures: 'Ferdynand I, Ferdynand II (Ambras), Rudolf II Habsburg, Ulisse Aldrovandi',
    shift: 'Od kościelnych cudów (miracula) ku świeckim dziwom natury (mirabilia)',
  },
  {
    id: 'rationalism',
    step: 'Etap 03',
    period: 'XVII – XVIII w.',
    title: 'Racjonalizm i Katalogowanie',
    subtitle: 'Narodziny krytyki, naukowej taksonomii oraz rynku sztuki i aukcji.',
    artworkId: 'wormianum',
    classification: 'Nauka i Katalog',
    thesis:
      'Choć Diderot i d’Alembert wciąż przestrzegali przed „curieux” zakłócającymi porządek domu, metodycy tacy jak Ole Worm zaczęli oddzielać fakty od legend. Pojawiły się drukowane katalogi, pierwsze aukcje sztuki, a malarstwo mistrzów zaczęło przewyższać wartością wypchane krokodyle.',
    keyFigures: 'Ole Worm, Athanasius Kircher, Frederik Ruysch, Hubert Goltz',
    shift: 'Weryfikacja mitów (obalenie jednorożca) i specjalizacja zbiorów',
  },
  {
    id: 'museum',
    step: 'Etap 04',
    period: 'Koniec XVIII – XIX w.',
    title: 'Narodziny Muzeum Publicznego',
    subtitle: 'Przekształcenie kolekcji dworskich w pomniki pamięci narodowej.',
    artworkId: 'louvre_robert',
    classification: 'Semiofor Publiczny',
    thesis:
      'Królewskie galerie w Wiedniu (1780) i Paryżu (1793) otworzyły drzwi przed obywatelami. Muzeum stało się instytucją o dwóch celach — politycznym i oświeceniowym (A. Lenoir), a w XIX wieku obok arystokracji ważnymi mecenasami stali się przemysłowcy, finansiści i klasa średnia.',
    keyFigures: 'Maria Teresa, Katarzyna II, Alexandre Lenoir, twórcy Luwru',
    shift: 'Dostępność dla ogółu, układ chronologiczny i „wspólne bogactwo”',
  },
];

export const EARLY_CABINETS: EarlyCabinetEntry[] = [
  {
    id: 'ferdinand-i',
    year: '1553',
    creator: 'Ferdynand I Habsburg',
    location: 'Wiedeń',
    role: 'Pierwowzór kunstkamer',
    summary:
      'Wiedeńska kolekcja założona w 1553 roku uchodzi za pierwowzór dla wielu późniejszych europejskich kunstkamer, łącząc precjoza dynastyczne, numizmaty i osobliwości natury.',
    artworkId: 'ferdinand_coin',
  },
  {
    id: 'aldrovandi-early',
    year: 'XVI w.',
    creator: 'Ulisse Aldrovandi',
    location: 'Uniwersytet Boloński',
    role: 'Zbiory przyrodników i uczonych',
    summary:
      'Jeden z pierwszych gabinetów osobliwości na świecie: włoski naturalista gromadził podczas wypraw badawczych tysiące okazów flory, fauny i minerałów, opisując zarazem niezwykłe kurioza i deformacje.',
    artworkId: 'aldrovandi',
  },
  {
    id: 'ferdinand-ii-ambras',
    year: '2. poł. XVI w.',
    creator: 'Ferdynand II Habsburg',
    location: 'Zamek Ambras (Innsbruck)',
    role: 'Słynna wczesna kolekcja dworska',
    summary:
      'Zorganizowana w specjalnych szafach według materiałów i tematyki kunstkamera na zamku Ambras stała się jednym z najsłynniejszych i najstarszych zachowanych gabinetów Europy.',
    artworkId: 'ambras',
  },
  {
    id: 'rudolf-ii',
    year: '1576–1612',
    creator: 'Rudolf II Habsburg',
    location: 'Hradczany w Pradze',
    role: 'Cesarski mikrokosmos',
    summary:
      'Praska kunstkamera cesarza gromadziła malarstwo, instrumenty astronomiczne, alchemików i okazy egzotyczne jako symbol panowania władcy nad całym porządkiem stworzenia.',
    artworkId: 'vertumnus',
  },
  {
    id: 'ole-worm-early',
    year: 'XVII w.',
    creator: 'Ole Worm (Olaus Wormius)',
    location: 'Kopenhaga · Museum Wormianum',
    role: 'Gabinet uczonego i racjonalisty',
    summary:
      'Słynna kolekcja duńskiego lekarza i antykwariusza, udokumentowana w dziele „Musei Wormiani Historia” (1655), wyznaczyła standard naukowego porządkowania i weryfikacji zbiorów.',
    artworkId: 'wormianum',
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'arcy',
    year: 'ok. 80 000 p.n.e.',
    chartYear: 1400,
    chartLabel: 'Korzenie',
    era: 'roots',
    title: 'Grota Hieny w Arcy-sur-Cure',
    place: 'Francja (Burgundia)',
    artworkId: 'prehistory_fossil',
    access: 10,
    science: 5,
    summary:
      'Najstarsze znane zbiory nieużytkowych kamyków, skamieniałych muszli i kryształów pirytu. John Elsner i Roger Cardinal wskazują ten moment jako narodziny kolekcjonerstwa pojętego jako gromadzenie rzeczy wyłączonych z codziennej użyteczności.',
  },
  {
    id: 'studioli',
    year: 'XIV–XV w.',
    chartYear: 1460,
    chartLabel: '1460',
    era: 'roots',
    title: 'Skarbce książęce i włoskie studioli',
    place: 'Paryż · Urbino · Mantua',
    artworkId: 'berry',
    access: 12,
    science: 20,
    summary:
      'Karol V Mądry i książę Jan de Berry tworzą osobne komnaty-gabinety na precjoza i rękopisy (w tym słynny kodeks miniatur braci Limbourg). W renesansowych Włoszech powstają pierwsze nowożytne prywatne kolekcje — kameralne studioli.',
  },
  {
    id: 'habsburgs',
    year: '1553–1612',
    chartYear: 1580,
    chartLabel: '1580',
    era: 'roots',
    title: 'Kunstkamery Habsburgów (Wiedeń, Ambras, Praga)',
    place: 'Wiedeń · Innsbruck · Hradczany',
    artworkId: 'vertumnus',
    access: 18,
    science: 35,
    summary:
      'Wiedeńska kolekcja Ferdynanda I (1553) staje się pierwowzorem kunstkamer, zamek Ambras Ferdynanda II gromadzi słynne kurioza (w tym kołtun z Polski), a cesarz Rudolf II w Pradze pragnie posiąść cały świat w mikrokosmosie.',
  },
  {
    id: 'aldrovandi',
    year: '1554–1605',
    chartYear: 1602,
    chartLabel: '1602',
    era: 'roots',
    title: 'Ulisse Aldrovandi i zakaz wywozu w Toskanii',
    place: 'Bolonia · Florencja',
    artworkId: 'aldrovandi',
    access: 32,
    science: 56,
    summary:
      'Aldrovandi gromadzi ok. 7 000 okazów historii naturalnej i zakłada ogród botaniczny w Bolonii, ale wciąż kolekcjonuje też opisy smoków i potworów. W 1602 r. wielki książę Toskanii zakazuje wywozu wybitnych obrazów poza Florencję (richesse collective).',
  },
  {
    id: 'worm',
    year: '1655',
    chartYear: 1655,
    chartLabel: '1655',
    era: 'cabinet',
    title: 'Museum Wormianum w Kopenhadze',
    place: 'Kopenhaga, Dania',
    artworkId: 'wormianum',
    access: 42,
    science: 74,
    summary:
      'Po śmierci duńskiego lekarza i racjonalisty Olego Worma ukazuje się ilustrowany katalog jego gabinetu. Choć słynął z „roślinnej owieczki z Tartarii”, Worm naukowo wykazał, że jednorożce nie istniały. Zbiór zakupił król Fryderyk III.',
  },
  {
    id: 'peter',
    year: '1670–1714',
    chartYear: 1714,
    chartLabel: '1714',
    era: 'cabinet',
    title: 'Anatomia dr. Ruyscha i Kunstkamera Piotra I',
    place: 'Amsterdam · Petersburg',
    artworkId: 'kunstkamera_spb',
    access: 62,
    science: 68,
    summary:
      'Frederik Ruysch doprowadza sztukę preparacji anatomicznej do perfekcji. Car Piotr I otwiera swoją petersburską Kunstkamerę dla wszystkich stanów — przyciągając zwiedzających drastycznymi preparatami w formalinie oraz obietnicą szklanicy okowity.',
  },
  {
    id: 'belvedere',
    year: '1780',
    chartYear: 1780,
    chartLabel: '1780',
    era: 'museum',
    title: 'Galeria Cesarska Marii Teresy w Belwederze',
    place: 'Wiedeń (oraz Drezno, Sanssouci, Ermitaż)',
    artworkId: 'belvedere',
    access: 84,
    science: 88,
    summary:
      'Szczyt XVIII-wiecznej rywalizacji władców o galerie obrazów. Wiedeński Belweder udostępniono bezpłatnie co drugi dzień według świadomego programu historii sztuki, a najcenniejsze spośród 1250 obrazów oznaczono gwiazdką dla zwiedzających.',
  },
  {
    id: 'louvre_lenoir',
    year: '1793–1816',
    chartYear: 1796,
    chartLabel: '1793/96',
    era: 'museum',
    title: 'Otwarcie Luwru i Musée des Monuments Français',
    place: 'Paryż, Francja',
    artworkId: 'lenoir_hall',
    access: 98,
    science: 96,
    summary:
      'Po apelu La Font de Saint-Yenne (1746) w 1793 r. Luwr zostaje otwarty jako muzeum narodowe. W 1796 r. Alexandre Lenoir udostępnia w Petits-Augustins pierwsze chronologiczne muzeum rzeźby francuskiej.',
  },
];

export const CURIOSITY_DOSSIERS: CuriosityDossier[] = [
  {
    id: 'ambras-curiosities',
    number: '01',
    title: 'Zbiory Ferdynanda II Habsburga',
    collector: 'Arcyksiążę Ferdynand II Habsburg',
    location: 'Zamek Ambras (Innsbruck)',
    period: '2. poł. XVI wieku',
    lead: 'W kolekcji na zamku Ambras znajdowały się kurioza budzące zdumienie swoją nienaturalnością, zestawiane obok portretów dziwów natury, zbroi i dynastycznych numizmatów.',
    artworkId: 'ambras',
    exhibits: [
      {
        title: 'Szkielet wypchanego zająca o wysokości aż dwóch metrów',
        detail:
          'Monumentalne kuriozum zoologiczne prezentowane jako dowód nieograniczonej skali kaprysów natury.',
        artworkId: 'horned_hare',
      },
      {
        title: 'Jajo rzekomo zniesione przez kobietę',
        detail:
          'Przykład przednaukowego pogranicza medycyny i plotki dworskiej, które w XVI wieku traktowano jako sensacyjny fenomen biologiczny.',
        artworkId: 'kunstkammer_egg',
      },
      {
        title: 'Kołtun z Polski o niezwykłych rozmiarach',
        detail:
          'Plica polonica — słynny w całej Europie okaz medyczno-etnograficzny, który trafił do habsburskich zbiorów jako przerażająca osobliwość ludzkiego ciała.',
        artworkId: 'plica_polonica',
      },
    ],
    highlightNote:
      'Kolekcja na zamku Ambras łączyła renesansowy prestiż Habsburgów z obsesją gromadzenia „wyjątków od reguły natury”.',
  },
  {
    id: 'aldrovandi-monsters',
    number: '02',
    title: 'Legendy i potwory Ulisse Aldrovandiego',
    collector: 'Ulisse Aldrovandi (1522–1605)',
    location: 'Bolonia · Uniwersytet Boloński',
    period: 'XVI wiek',
    lead: 'Włoski przyrodnik, profesor z Bolonii i autor dzieła „Monstrorum historia”, gromadził okazy, których ówczesna nauka nie potrafiła wytłumaczyć.',
    artworkId: 'aldrovandi',
    exhibits: [
      {
        title: '„Obupłciowy potwór człowieczy o orlich nogach”',
        detail:
          'Opisywany i ilustrowany w pismach Aldrovandiego jako przykład przerażającej hybrydy stojącej na granicy świata ludzi, zwierząt i znaków opatrzności.',
        artworkId: 'aldrovandi_monster',
      },
      {
        title: 'Smok, który według przekazów miał znajdować się w jego zbiorach',
        detail:
          'Sławny okaz rzekomego bolońskiego smoka z 1572 roku przyciągał rzesze ciekawskich — żaden z tych mitycznych eksponatów nie przetrwał jednak do dzisiejszych czasów.',
        artworkId: 'aldrovandi_dragon',
        statusNote: 'Okazy nie zachowały się do dziś',
      },
    ],
    highlightNote:
      'Aldrovandi stworzył jedno z pierwszych muzeów historii naturalnej z tysiącami rzetelnych okazów, lecz w jego epoce granica między anatomią porównawczą a bestiariuszem wciąż pozostawała płynna.',
  },
  {
    id: 'worm-hybrids',
    number: '03',
    title: 'Roślinne hybrydy w Museum Wormianum',
    collector: 'Ole Worm (Olaus Wormius, 1588–1654)',
    location: 'Kopenhaga · Museum Wormianum',
    period: 'XVII wiek',
    lead: 'Duński lekarz i racjonalista przyciągał zwiedzających słynnymi osobliwościami, a jednocześnie zapisał się w historii nauki jako bezkompromisowy weryfikator mitów.',
    artworkId: 'barometz',
    exhibits: [
      {
        title: '„Roślinna owieczka z Tartarii” (Ziołozwierz / baranek tatarski)',
        detail:
          'Okaz uważany za hybrydę rośliny i zwierzęcia, która miała rodzić młode jako owoce. W rzeczywistości był to osobliwie uformowany, pokryty puchem odziomek korzenia paproci, którego wyrostki przypominały głowę, uszy i nogi.',
        artworkId: 'barometz',
      },
      {
        title: 'Naukowe obalenie istnienia jednorożców',
        detail:
          'Sam Worm zasłynął tym, że wykazał naukowo, iż jednorożce w rzeczywistości nie istniały — mimo że „rogi jednorożców” (w istocie kły narwala) uchodziły w kunstkamerach za cenione przedmioty cudowne (mirabilia) o właściwościach leczniczych.',
        artworkId: 'unicorn_tusk',
      },
    ],
    highlightNote:
      'Museum Wormianum pokazuje moment narodzin nowoczesnego krytycyzmu: w tej samej komnacie dziwów legenda spotykała się już z bezwzględną metodą empiryczną.',
  },
  {
    id: 'kircher-inventions',
    number: '04',
    title: 'Wynalazki i osobliwości Athanasiusa Kirchera',
    collector: 'Athanasius Kircher SJ (1602–1680)',
    location: 'Rzym · Museum Kircherianum (Collegio Romano)',
    period: 'Połowa XVII wieku',
    lead: 'W rzymskim Museum Kircherianum prowadzonym przez jezuitę i polihistora Atanazjusza Kirchera nauka splatała się z barokowym teatrem cudownych machin i medycyny.',
    artworkId: 'kircher',
    exhibits: [
      {
        title: 'Wymiotujący orzeł',
        detail:
          'Słynny osobliwy eksponat-automat oraz pokaz hydrauliczno-mechaniczny budzący sensację wśród gości rzymskiego kolegium.',
        artworkId: 'kircher_vomiting_eagle',
      },
      {
        title: 'Urządzenie w rodzaju perpetuum mobile oraz śruba o nieprzerwanym gwincie',
        detail:
          'Konstrukcje inżynieryjne i magnetyczno-hydrauliczne mające demonstrować ukryte siły natury i granice barokowej mechaniki.',
        artworkId: 'kircher_magnes',
      },
      {
        title: 'Szereg nietypowych medycznych osobliwości',
        detail:
          'Preparaty, okazy patologiczne, instrumenty akustyczne i optyczne (m.in. wczesne konstrukcje latarni magicznej) tworzące wielozmysłowy gabinet badawczy.',
        artworkId: 'kircher_medical_automaton',
      },
    ],
    highlightNote:
      'Museum Kircherianum stało się obowiązkowym punktem przystankowym na trasie europejskich podróżników (Grand Tour) odwiedzających barokowy Rzym.',
  },
  {
    id: 'peter-macabre',
    number: '05',
    title: 'Makabryczne zbiory cara Piotra I',
    collector: 'Car Piotr I Wielki',
    location: 'Petersburg · Kunstkamera',
    period: 'Początek XVIII wieku (1714–1727)',
    lead: 'Kunstkamera w Petersburgu słynęła z drastycznych eksponatów anatomicznych, deformacji i niezwykłej strategii przyciągania zwiedzających ze wszystkich stanów.',
    exhibits: [
      {
        title: 'Głowy kochanków carycy zakonserwowane w formalinie',
        detail:
          'Makabryczny symbol absolutnej władzy i zarazem drastyczny eksponat gabinetu, prezentowany obok słojów z preparatami ludzkich i zwierzęcych zroślaków.',
      },
      {
        title: '„Żywe eksponaty” na salach ekspozycyjnych',
        detail:
          'Karły oraz ludzie z różnymi deformacjami i kalectwami, którzy przechadzali się po salach ekspozycyjnych Kunstkamery na oczach odwiedzających.',
      },
      {
        title: 'Szklanica okowity dla każdego zwiedzającego',
        detail:
          'Aby przełamać strach poddanych przed „diabelskimi osobliwościami” i zachęcić do odwiedzin, car gwarantował każdemu gościowi darmową szklanicę okowity.',
      },
    ],
    highlightNote:
      'Zbiory petersburskiej Kunstkamery połączyły zakupione preparaty anatoma Frederika Ruyscha z pokazem anomalii przyrody otwartym dla wszystkich stanów carstwa.',
  },
];

export const COMMON_CABINET_ELEMENTS: CommonCabinetElement[] = [
  {
    title: 'Wypchane krokodyle',
    note: 'Ikoniczny symbol wunderkamery podwieszany pod sklepieniem (m.in. w Neapolu u F. Imperato).',
    artworkId: 'stuffed_crocodile',
    provenance: 'Palma de Mallorca, Hiszpania (XVII w.)',
    collection: 'Museu d’Art Sacre de Mallorca · Wikimedia Commons',
  },
  {
    title: 'Egzotyczne ryby i żółwie',
    note: 'Podwieszane pod sufitami ryby kolcobrzuchy, piły i pancerze morskich żółwi.',
    artworkId: 'pufferfish_museum',
    provenance: 'Okaz zoologiczny (Diodon hystrix)',
    collection: 'Zbiory historii naturalnej · Wikimedia Commons',
  },
  {
    title: 'Preparowane zroślaki',
    note: 'Ludzkie i zwierzęce deformacje (jak dwugłowe cielęta) w słojach oraz gablotach.',
    artworkId: 'two_headed_calf',
    provenance: 'Maisons-Alfort, Francja (XVIII w.)',
    collection: 'Musée Fragonard · Wikimedia Commons',
  },
  {
    title: 'Kamienie bezoarowe',
    note: 'Oprawiane w złoto jako cudowne antidotum chroniące władców przed trucizną.',
    artworkId: 'bezoar',
    provenance: 'Hiszpania / Wiedeń (3. ćwierć XVI w.)',
    collection: 'Kunstkammer, Kunsthistorisches Museum · Wikimedia Commons',
  },
  {
    title: 'Przedmioty z odległych krain',
    note: 'Porcelana, broń, stroje grenlandzkie i pióropusze świadczące o zasięgu epoki odkryć.',
    artworkId: 'ming_porcelain',
    provenance: 'Jingdezhen, Chiny (1403–1424, dynastia Ming)',
    collection: 'Muzeum Szanghajskie · Exotica / Wikimedia Commons',
  },
];

export const CATEGORY_META: Record<SpecimenCategory, CategoryMeta> = {
  all: {
    title: 'Pełny inwentarz szafy osobliwości (14 obiektów)',
    latin: 'Microcosmus Universalis',
    desc: 'Przełączaj tryb opisu na każdej karcie, aby porównać, jak ten sam obiekt interpretowano w XVI–XVII wieku (przez pryzmat legend i magii), a jak wyjaśniła go nowoczesna nauka.',
  },
  naturalia: {
    title: 'Naturalia — Dzieła, zagadki i anomalie przyrody',
    latin: 'Regnum Naturae',
    desc: 'Muszle, kamienie szlachetne, skamieniałości, korale, wypchane zwierzęta oraz preparowane zroślaki. Miały ukazywać nieskończoną pomysłowość — i kaprysy — natury.',
  },
  artificialia: {
    title: 'Artificialia — Kunszt ludzkich rąk i numizmatyka',
    latin: 'Opera Artis',
    desc: 'Monety antyczne i habsburskie, medale, kamee, gemmy, drobna plastyka oraz obrazy mistrzów. Stopniowo to właśnie dzieła sztuki wysunęły się na pierwszy plan kolekcji.',
  },
  exotica: {
    title: 'Exotica — Skarby zamorskich wypraw',
    latin: 'Res Exoticae',
    desc: 'Chińska porcelana, pióra egzotycznych ptaków, broń i stroje z Nowego Świata i Azji. Dowód globalnych sieci handlowych i podróży odkrywców.',
  },
  mirabilia: {
    title: 'Mirabilia — Przedmioty cudowne i lecznicze',
    latin: 'Merveilles & Curiosa',
    desc: 'Rogi jednorożców, kamienie bezoarowe, roślinne owieczki i korale. Obiekty z pogranicza natury, medycyny i mitologii, za które płacono fortuny.',
  },
  scientificalia: {
    title: 'Scientificalia i Instrumentalia — Narzędzia poznania i anatomia',
    latin: 'Ars Mechanica & Anatomia',
    desc: 'Globusy, sfery armilarne, lunety, mechaniczne automaty Kirchera oraz preparaty anatomiczne w formalinie — pomost między gabinetem dziwów a nowoczesną nauką.',
  },
};

export const SPECIMENS: Specimen[] = [
  {
    id: 'sp-two-headed',
    cat: 'naturalia',
    catLabel: 'Naturalia',
    title: 'Preparowane zroślaki — dwugłowe cielę',
    origin: 'Historyczne gabinety osobliwości · Musée Fragonard',
    artworkId: 'two_headed_calf',
    myth: 'Zroślaki i dwugłowe zwierzęta odczytywano jako „monstra” (od łac. monstrare — wskazywać): złowieszcze znaki niebios, ostrzeżenia przed wojną lub wyraz gniewu bożego.',
    science: 'Wrodzona wada rozwojowa zwana policefalią (niepełny podział zarodka). Badanie takich okazów dało początek naukowej teratologii i anatomii porównawczej.',
  },
  {
    id: 'sp-nautilus',
    cat: 'naturalia',
    catLabel: 'Naturalia',
    title: 'Puchar z muszli łodzika (Nautilus)',
    origin: 'Ocean Indyjski / Złotnictwo niderlandzkie, ok. 1600',
    artworkId: 'nautilus',
    myth: 'Postrzegany jako niemal magiczny dowód doskonałej geometrii morskiej głębiny; złocona oprawa miała godnie połączyć „boskie dzieło natury” z kunsztem alchemicznego rzemiosła.',
    science: 'Muszla głowonoga Nautilus pompilius tworzy spiralę logarytmiczną. Zwierzę reguluje pływalność, wypełniając komory gazem i cieczą — to naturalny odpowiednik okrętu podwodnego.',
  },
  {
    id: 'sp-fossil',
    cat: 'naturalia',
    catLabel: 'Naturalia',
    title: 'Skamieniała muszla „diabelski paznokieć”',
    origin: 'Gryphaea (Jura) · Okaz gabinetowy',
    artworkId: 'fossil_oyster',
    myth: 'Uznawana za „igraszkę natury” (lusus naturae) uformowaną w skale przez siły astralne lub za pamiątkę biblijnego potopu; wierzono, że leczy bóle stawów i reumatyzm.',
    science: 'Zmineralizowana skorupa wymarłego jurajskiego małża z rodzaju Gryphaea, żyjącego na dnie dawnych mórz przed ok. 180 milionami lat.',
  },
  {
    id: 'sp-ferdinand-coin',
    cat: 'artificialia',
    catLabel: 'Artificialia',
    title: 'Srebrny talar habsburski Ferdynanda II (1626)',
    origin: 'Mennictwo Habsburgów, 1626 · Zbiory numizmatyczne',
    artworkId: 'ferdinand_coin',
    myth: 'W gabinetach władców monety portretowe z wieńcem laurowym były nośnikiem sakralnego majestatu cesarza — nawiązywały wprost do potęgi rzymskich cezarów i ciągłości imperium.',
    science: 'Cenne świadectwo historyczne, heraldyczne i ekonomiczne. Analiza legendy otokowej oraz znaków menniczych pozwala precyzyjnie datować XVII-wieczne emisje cesarskie.',
  },
  {
    id: 'sp-coin',
    cat: 'artificialia',
    catLabel: 'Artificialia',
    title: 'Rzymski sesterc cesarza Marka Aureliusza',
    origin: 'Rzym, 162–163 n.e. · Krąg Huberta Goltza',
    artworkId: 'roman_coin',
    myth: 'Dla renesansowych władców monety antyczne były bezpośrednim „lustrem cnót” cesarzy Rzymu — ich posiadanie legitymizowało ciągłość władzy i prestiż rodu.',
    science: 'Fundamentalny materiał numizmatyczny i epigraficzny. Podróże Huberta Goltza po gabinetach Europy dały początek naukowej klasyfikacji i inwentaryzacji monet antycznych.',
  },
  {
    id: 'sp-flora',
    cat: 'artificialia',
    catLabel: 'Artificialia',
    title: 'Arcydzieła malarstwa (Tycjan, „Flora”)',
    origin: 'Wenecja, ok. 1515 · Galeria Uffizi',
    artworkId: 'flora',
    myth: 'W najstarszych gabinetach obrazy sąsiadowały na równi ze szkieletami, koralami i relikwiami, służąc głównie jako reprezentacyjny dekor gabinetu księcia.',
    science: 'Od XVII wieku (m.in. misja Velázqueza, dekret Toskanii z 1602 r.) nastąpiła emancypacja sztuki: „arcydzieła pędzla stały się cenniejsze od wypchanego krokodyla”, tworząc pinakoteki.',
  },
  {
    id: 'sp-ming',
    cat: 'exotica',
    catLabel: 'Exotica',
    title: 'Niebiesko-biała porcelana dynastii Ming',
    origin: 'Jingdezhen (Chiny), XV w.',
    artworkId: 'ming_porcelain',
    myth: 'W XVI-wiecznej Europie krążyły opowieści, że porcelanę wyrabia się ze zmielonych muszli zakopywanych w ziemi na sto lat oraz że pęka w zetknięciu z zatrutym napojem.',
    science: 'Wypalana w wysokiej temperaturze (ok. 1300°C) biała ceramika z glinki kaolinowej i skalenia, zdobiona podszkliwnym tlenkiem kobaltu. Europejską technologię odkryto dopiero w 1708 r.',
  },
  {
    id: 'sp-paradise',
    cat: 'exotica',
    catLabel: 'Exotica',
    title: 'Rajski ptak bez nóg (Paradisaea apoda)',
    origin: 'Moluki · Akwarela europejska, ok. 1550',
    artworkId: 'bird_paradise',
    myth: 'Europejczycy wierzyli, że to „ptak z raju”, który nie posiada nóg, nigdy nie dotyka ziemi, rozmnaża się w locie i żywi wyłącznie poranną rosą z nieba.',
    science: 'Papuascy myśliwi i kupcy usuwali nogi podczas preparowania skór do transportu. Dopiero wyprawy przyrodnicze potwierdziły, że ptaki rajskie mają normalne, silne kończyny.',
  },
  {
    id: 'sp-unicorn',
    cat: 'mirabilia',
    catLabel: 'Mirabilia',
    title: '„Róg jednorożca” (Ainkhürn)',
    origin: 'Dar Zygmunta II Augusta dla Ferdynanda I (1540)',
    artworkId: 'unicorn_tusk',
    myth: 'Najbardziej pożądane mirabilium Europy — rzekomy róg mitycznego jednorożca, mający neutralizować każdą truciznę i leczyć dżumę. Ceniony wielokrotnie wyżej niż złoto.',
    science: 'Duński uczony Ole Worm (1588–1654), analizując arktyczne czaszki w swym gabinecie, udowodnił naukowo, że jest to spiralnie skręcony górny siekacz morskiego ssaka — narwala.',
  },
  {
    id: 'sp-barometz',
    cat: 'mirabilia',
    catLabel: 'Mirabilia',
    title: 'Roślinna owieczka z Tartarii (Baraniec)',
    origin: 'Sławny eksponat z Museum Wormianum w Kopenhadze',
    artworkId: 'barometz',
    myth: 'Wierzono, że nad Wołgą rośnie „ziołozwierz” — pół roślina, pół baranek mający rodzić młode jako owoce, zjadający okoliczną trawę aż do wyczerpania pożywienia.',
    science: 'Osobliwie uformowany, pokryty jedwabistym puchem odziomek korzenia azjatyckiej paproci (Cibotium barometz), którego wyrostki przypominały głowę, uszy i nogi.',
  },
  {
    id: 'sp-bezoar',
    cat: 'mirabilia',
    catLabel: 'Mirabilia',
    title: 'Kamień bezoarowy w złotej oprawie',
    origin: 'Kunstkamera Habsburgów, XVI w.',
    artworkId: 'bezoar',
    myth: 'Uważany za zastygłe łzy jelenia lub cudowny kamień z wnętrzności wschodnich zwierząt, chroniący przed trucizną, epilepsją i melancholią po zanurzeniu w kielichu wina.',
    science: 'Gastrolit — zbita kula niestrawionych włókien roślinnych i soli mineralnych powstająca w przewodzie pokarmowym przeżuwaczy (kóz bezoarowych i lam). Nie ma właściwości odtruwających.',
  },
  {
    id: 'sp-formalin',
    cat: 'scientificalia',
    catLabel: 'Scientificalia',
    title: 'Preparaty teratologiczne w słojach z formaliną',
    origin: 'Kunstkamera cara Piotra I, Petersburg · Zbiory anatomiczne',
    artworkId: 'peter_formalin',
    myth: 'Dla prostych poddanych carstwa były przerażającymi „potworami” i dziełem nieczystych mocy — car Piotr I wręczał gościom okowitę, by odważyli się wejść na salę.',
    science: 'Systematyczny zbiór mokrych preparatów anatomicznych służący lekarzom i przyrodnikom do badania rzadkich wad rozwojowych człowieka bez przesądów i demonologii.',
  },
  {
    id: 'sp-armillary',
    cat: 'scientificalia',
    catLabel: 'Scientificalia',
    title: 'Mosiężna sfera armilarna',
    origin: 'Giovanni Paolo Ferreri, Rzym 1600',
    artworkId: 'armillary',
    myth: 'W renesansowych gabinetach instrumenty astronomiczne często łączono z astrologią dworską — służyły do układania horoskopów i poszukiwania tajemnych korespondencji w kosmosie.',
    science: 'Trójwymiarowy przyrząd matematyczno-astronomiczny odwzorowujący koła wielkie sfery niebieskiej (ekliptykę, równik, południki) do obliczania położeń gwiazd i planet.',
  },
  {
    id: 'sp-telescope',
    cat: 'scientificalia',
    catLabel: 'Scientificalia',
    title: 'Lunety Galileusza i optyka XVII wieku',
    origin: 'Florencja, 1609–1610 · Museo Galileo',
    artworkId: 'telescope',
    myth: 'Początkowo budziły podejrzliwość jako magiczne tuby zniekształcające boski obraz nieba — wielu przeciwników odmawiało wręcz spojrzenia przez okular na księżyce Jowisza.',
    science: 'System soczewek powiększających 14–21× zapoczątkował empiryczną astronomię obserwacyjną i sprawił, że gabinety osobliwości zaczęły przekształcać się w pracownie naukowe.',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'goal',
    criterion: 'Cel i filozofia',
    cabinet:
      'Stworzenie „mikrokosmosu” — symbolicznej dominacji władcy nad naturą (jak Rudolf II) i encyklopedii cudów (mirabilia).',
    museum:
      'Oświecenie publiczne, edukacja narodu, zachowanie pamięci historycznej i prestiż państwa (A. Lenoir, Luwr).',
  },
  {
    id: 'order',
    criterion: 'Zasada porządku',
    cabinet:
      'Zestawianie dziwów bez ścisłego podziału dyscyplin: krokodyl pod sufitem obok obrazu, korala, zroślaka i zegara.',
    museum:
      'Podział na szkoły, epoki i dyscypliny: chronologiczne sale rzeźby (Lenoir) i naukowa historia sztuki (Belweder 1780).',
  },
  {
    id: 'hierarchy',
    criterion: 'Hierarchia obiektów',
    cabinet:
      'Równorzędność kuriozów natury, osobliwości medycznych, relikwii i rzemiosła artystycznego.',
    museum:
      '„Arcydzieła pędzla cenniejsze od wypchanego krokodyla” — oddzielenie sztuki wysokiej od historii naturalnej.',
  },
  {
    id: 'access',
    criterion: 'Dostępność',
    cabinet: 'Elitarna: dla władcy, dyplomatów, uczonych i wybranych podróżników (curieux).',
    museum:
      'Powszechna i bezpłatna (Belweder co drugi dzień, Luwr od 1793 r., przewodniki z gwiazdkami dla turystów).',
  },
  {
    id: 'ownership',
    criterion: 'Status własności',
    cabinet:
      'Prywatny majątek monarchy, magnata lub uczonego, często rozpraszany po śmierci właściciela.',
    museum:
      'Richesse collective (wspólne bogactwo): zakaz wywozu dzieł (Toskania 1602) i niezbywalne zbiory narodowe.',
  },
];

export const NATIONAL_MODELS: NationalModel[] = [
  {
    country: 'Francja nowożytna',
    tag: 'Mecenat państwa',
    artworkId: 'louvre_robert',
    desc: 'Sztuka jest tu sprawą państwową. Mecenat króla, cesarza lub republiki dominuje nad prywatnym, a indywidualny kolekcjoner bywa traktowany jako „ubogi krewny” wobec potężnego muzeum narodowego (Luwr).',
  },
  {
    country: 'Włochy',
    tag: '„Ziemia wybrana”',
    artworkId: 'uffizi',
    desc: 'Patriotyzm miejski i budowanie wpływów politycznych przez sztukę. Już w 1602 r. Florencja wprowadziła prawny zakaz wywozu wybitnych obrazów, tworząc pojęcie wspólnego dziedzictwa (richesse collective).',
  },
  {
    country: 'Stany Zjednoczone',
    tag: 'Dobroczyńca społeczny',
    artworkId: 'met',
    desc: 'Silna świadomość kulturowej roli filantropii: prywatny kolekcjoner postrzegany jest jako potencjalny fundator i współtwórca tkanki społecznej, który przekazuje swe skarby publicznym muzeom.',
  },
  {
    country: 'Polska',
    tag: 'Arka pamięci narodowej',
    artworkId: 'sybilla',
    desc: 'W epoce zaborów prywatni kolekcjonerzy (jak Izabela Czartoryska w Świątyni Sybilli w Puławach z 1801 r.) zastępowali nieistniejące państwo, ratując pamiątki narodowe dla przyszłych pokoleń.',
  },
];

export const ARCHIVE_PLATES: ArchivePlate[] = [
  {
    artworkId: 'erasmus',
    slideTag: 'XVI–XVII w. · Epoka ciekawości',
    shortNote:
      'Humaniści i uczeni (jak Erazm z Rotterdamu) stali się pierwszą grupą tworzącą katalogi, biografie artystów i korespondencyjną sieć znawców.',
    objectTop: true,
  },
  {
    artworkId: 'velazquez',
    slideTag: 'XVII w. · Od ciekawości do oświecenia',
    shortNote:
      'Włoska misja Velázqueza dla dworu hiszpańskiego symbolizuje moment, w którym arcydzieła malarstwa zdominowały dawne kurioza przyrodnicze.',
  },
  {
    artworkId: 'ruysch',
    slideTag: '1670 · Teatr anatomiczny',
    shortNote:
      'Obraz Adriaena Backera (1670) idealizuje ciało podczas sekcji, eksponując słynną sztukę konserwacji preparatów Frederika Ruyscha.',
  },
  {
    artworkId: 'aldrovandi',
    slideTag: 'XVI w. · Historia naturalna',
    shortNote:
      'Boloński naturalista zgromadził 7 000 okazów i założył ogród botaniczny, choć w jego „Monstrorum historia” figurowały jeszcze mityczne smoki.',
    objectTop: true,
  },
  {
    artworkId: 'kircher',
    slideTag: 'XVII w. · Museum Kircherianum',
    shortNote:
      'Museum Kircherianum w Rzymie było barokowym teatrem mechaniki, muzyki, optyki, perpetuum mobile i niezwykłych osobliwości medycznych.',
    objectTop: true,
  },
  {
    artworkId: 'imperato',
    slideTag: '1599 · Pierwszy wizerunek gabinetu',
    shortNote:
      'Drzeworyt z dzieła Ferrante Imperato (Neapol, 1599) — ikoniczny pierwowzór gabinetu historii naturalnej z krokodylem pod sklepieniem.',
  },
  {
    artworkId: 'lenoir_portrait',
    slideTag: '1796–1816 · Muzeum chronologiczne',
    shortNote:
      'Twórca Musée des Monuments Français (1796–1816) ułożył uratowane rzeźby chronologicznie, nadając każdej sali klimat osobnego stulecia.',
    objectTop: true,
  },
  {
    artworkId: 'hermitage',
    slideTag: 'XVIII w. · Rywalizacja na kolekcje',
    shortNote:
      'Katarzyna II wykupiła kolekcje Crozata, Walpole’a, Brühla i Tronchina, tworząc Ermitaż — otwarty dla ogółu w 1866 roku.',
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Semiofor (Krzysztof Pomian)',
    def: 'Przedmiot wyłączony z obiegu użytkowego i przeznaczony wyłącznie do oglądania, który stanowi pośrednika między światem widzialnym a niewidzialnym (przeszłością, sacrum, obcymi krainami). Jego użyteczność i znaczenie wzajemnie się wykluczają.',
  },
  {
    term: 'Kunstkamera / Wunderkammer',
    def: '„Komnata sztuki” lub „gabinet osobliwości” (szafa dziwów) popularna w XVI i XVII wieku. Termin pojawił się w Kronice hrabiów von Zimmern (1564–1566), a za jeden z pierwowzorów uchodzi wiedeńska kolekcja Ferdynanda I Habsburga z 1553 r.',
  },
  {
    term: 'Le curieux (ciekawski / zbieracz)',
    def: 'Dawne określenie miłośnika osobliwości przed upowszechnieniem terminu „kolekcjoner” (poł. XIX w.). Przez wieki budził nieufność — jeszcze Diderot i d’Alembert ostrzegali, że pasja zbieracza może zagrażać porządkowi domu i rodziny.',
  },
  {
    term: 'Miracula vs Mirabilia',
    def: 'Przejście światopoglądowe między średniowieczem a renesansem: od religijnych cudów i relikwii budzących lęk (miracula) ku świeckim cudownościom i zadziwiającym dziwom natury (mirabilia / merveilles).',
  },
  {
    term: 'Studiolo',
    def: 'Włoski renesansowy gabinet studyjny na dworach książęcych (np. w Urbino i Mantui), skupiony przede wszystkim na zbiorach artystycznych, księgach i medalach.',
  },
  {
    term: 'Richesse collective',
    def: 'Koncepcja „wspólnego bogactwa” — zwiastun nowoczesnej ochrony dziedzictwa. Jej przełomem był dekret wielkiego księcia Toskanii z 24 października 1602 roku zakazujący wywożenia wybitnych obrazów poza Florencję.',
  },
  {
    term: 'Baraniec (Roślinna owieczka / Barometz)',
    def: 'Sławny eksponat z Museum Wormianum w Kopenhadze, opisywany jako mityczny „ziołozwierz” z Tartarii. W rzeczywistości puszysty odziomek korzenia azjatyckiej paproci przypominający kształtem małego baranka.',
  },
  {
    term: 'Monstrorum historia',
    def: 'Monumentalne dzieło włoskiego naturalisty Ulisse Aldrovandiego poświęcone rzadkim deformacjom, anomaliom przyrody oraz mitycznym potworom, które fascynowały uczonych XVI i XVII wieku.',
  },
  {
    term: 'Muzeum chronologiczne (A. Lenoir)',
    def: 'Koncepcja wdrożona przez Aleksandra Lenoira w Musée des Monuments Français (1796–1816), polegająca na dzieleniu ekspozycji na sale odpowiadające kolejnym stuleciom historii sztuki.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    q: 'Gdzie odnaleziono najstarsze znane zbiory nieużytkowych kamyków, muszelek i pirytu sprzed ok. 80 000 lat?',
    options: [
      'W grocie Hieny w Arcy-sur-Cure we Francji',
      'W podziemiach zamku Ambras w Tyrolu',
      'W ruinach klasztoru Petits-Augustins w Paryżu',
      'W pobliżu Samary nad Wołgą',
    ],
    correct: 0,
    explain:
      'John Elsner i Roger Cardinal w „The Cultures of Collecting” wskazują zbiór z groty Hieny w Arcy-sur-Cure jako najdawniejszy ślad kolekcjonerstwa.',
  },
  {
    q: 'Która kolekcja założona w 1553 roku uznawana jest za pierwowzór dla wielu późniejszych europejskich kunstkamer?',
    options: [
      'Wiedeńska kolekcja Ferdynanda I Habsburga',
      'Rzymskie Museum Kircherianum',
      'Petersburska Kunstkamera cara Piotra I',
      'Świątynia Sybilli w Puławach',
    ],
    correct: 0,
    explain:
      'Założona w 1553 roku wiedeńska kolekcja Ferdynanda I Habsburga wyznaczyła wzorzec dla późniejszych kunstkamer dworskich, m.in. na zamku Ambras i w Pradze.',
  },
  {
    q: 'Jak Manfred Sommer w dziele „Zbieranie. Próba filozoficznego ujęcia” definiuje istotę zbierania?',
    options: [
      'Jako wyłącznie inwestycję kapitałową w rzadkie kruszce i monety',
      'Jako poruszenie rozproszonych przedmiotów ku byciu razem „gwoli oglądania”',
      'Jako obowiązek religijny wynikający ze średniowiecznego kultu relikwii',
      'Jako metodę naukowej klasyfikacji gatunków roślin i zwierząt',
    ],
    correct: 1,
    explain:
      'Według Manfreda Sommera zbieranie polega na poruszeniu wcześniej rozproszonych przedmiotów tak, aby znajdowały się razem z przeznaczeniem do oglądania.',
  },
  {
    q: 'Co według Krzysztofa Pomiana stanowi najważniejszą cechę przedmiotów muzealnych (semioforów)?',
    options: [
      'Muszą mieć wysoką wartość materialną i pochodzić z wykopalisk',
      'Są wyłączone z obiegu użytkowego, a ich użyteczność i znaczenie wzajemnie się wykluczają',
      'Służą jednocześnie do codziennego użytku oraz do dekoracji salonów',
      'Są dostępne wyłącznie dla właściciela kolekcji i jego rodziny',
    ],
    correct: 1,
    explain:
      'Krzysztof Pomian określa muzeum jako najdoskonalszą kolekcję przedmiotów wyłączonych z obiegu użytkowego, które tworzą więź między tym, co widzialne, a tym, co niewidzialne.',
  },
  {
    q: 'Jaki stosunek do „le curieux” (ciekawskich zbieraczy) wyrażali encyklopedyści Denis Diderot i Jean le Rond d’Alembert?',
    options: [
      'Uznawali ich za jedynych prawdziwych fundatorów nowoczesnej nauki',
      'Ostrzegali, że zakłócają rozwój epoki oraz zagrażają porządkowi domu i rodziny',
      'Postulowali przyznanie im dożywotnich pensji państwowych',
      'Stworzyli dla nich osobny wydział w Akademii Francuskiej',
    ],
    correct: 1,
    explain:
      'Przez długi czas zbieracz (le curieux) budził nieufność; jeszcze Diderot i d’Alembert zarzucali kolekcjonerstwu, że zakłóca porządek domu i rodziny.',
  },
  {
    q: 'Kiedy upowszechniło się współczesne pojęcie „kolekcjoner” (zastępujące dawne określenie „le curieux”)?',
    options: [
      'Pod koniec XIV wieku na dworze Karola V',
      'W połowie XVI wieku we Florencji',
      'W połowie XIX wieku',
      'Na początku XX wieku w Stanach Zjednoczonych',
    ],
    correct: 2,
    explain:
      'Pojęcie „kolekcjoner” upowszechniło się w połowie XIX wieku, kiedy pasja zbieractwa stała się zjawiskiem powszechnym również wśród klas średnich i burżuazji.',
  },
  {
    q: 'Który kraj Krzysztof Pomian określił jako „ziemię wybraną” dla zbieraczy ze względu na patriotyzm miejski i rolę sztuki w polityce?',
    options: ['Francję', 'Włochy', 'Rosję', 'Anglię'],
    correct: 1,
    explain:
      'W typologii Pomiana Włochy są „ziemią wybraną” dla zbieraczy — miejscem narodzin renesansowych studioli, patriotyzmu miejskiego oraz wczesnej ochrony dziedzictwa.',
  },
  {
    q: 'Jak Krzysztof Pomian scharakteryzował pozycję prywatnego kolekcjonera w nowożytnej Francji?',
    options: [
      'Jako głównego twórcę tkanki społecznej i najważniejszego dobroczyńcę',
      'Jako „ubogiego krewnego” wobec dominującego mecenatu państwa i muzeum',
      'Jako wyłącznego strażnika średniowiecznych relikwii kościelnych',
      'Jako najwyższego urzędnika Królewskiej Akademii Malarstwa',
    ],
    correct: 1,
    explain:
      'We Francji sztuka była sprawą państwową (króla, cesarza, republiki), przez co prywatny kolekcjoner pozostawał w cieniu wielkich muzeów publicznych.',
  },
  {
    q: 'W jakiej XVI-wiecznej kronice po raz pierwszy pojawił się termin „Wunderkammer” (komnata cudów)?',
    options: [
      'W „Kronice hrabiów von Zimmern” (1564–1566)',
      'W „Monstrorum historia” Ulisse Aldrovandiego',
      'W dekrecie Ludwika XVIII z 1816 roku',
      'W „Dykcyonarzu historyi naturalney”',
    ],
    correct: 0,
    explain:
      'Termin Wunderkammer pojawił się w Kronice hrabiów von Zimmern (1564–1566) na oznaczenie pomieszczenia z rzadkimi obiektami naturalnymi, takimi jak korale.',
  },
  {
    q: 'Które niezwykłe kurioza (obok pokaźnego kołtuna z Polski) zgromadzono w kolekcji Ferdynanda II Habsburga na zamku Ambras?',
    options: [
      'Szkielet wypchanego zająca o wysokości dwóch metrów oraz jajo rzekomo zniesione przez kobietę',
      'Mechanicznego wymiotującego orła oraz śrubę o nieprzerwanym gwincie',
      'Głowy kochanków carycy zakonserwowane w formalinie',
      'Księgę „Musei Wormiani Historia” i korzeń paproci z Tartarii',
    ],
    correct: 0,
    explain:
      'W zbiorach Ferdynanda II Habsburga na zamku Ambras znajdowały się kurioza budzące zdumienie swą nienaturalnością: dwumetrowy szkielet wypchanego zająca, jajo rzekomo zniesione przez kobietę i niezwykłych rozmiarów kołtun z Polski.',
  },
  {
    q: 'Jakie legendarne istoty przypisywano zbiorom i pismom włoskiego przyrodnika Ulisse Aldrovandiego, autora „Monstrorum historia”?',
    options: [
      '„Obupłciowego potwora człowieczego o orlich nogach” oraz smoka (który nie przetrwał do naszych czasów)',
      'Beznogiego ptaka rajskiego oraz kły narwala z Arktyki',
      'Dwumetrowego zająca oraz jajo zniesione przez kobietę',
      'Roślinną owieczkę z Tartarii rodzącą młode jako owoce',
    ],
    correct: 0,
    explain:
      'Ulisse Aldrovandi gromadził tysiące okazów flory, fauny i minerałów, ale w „Monstrorum historia” opisywał także „obupłciowego potwora człowieczego o orlich nogach”, a według przekazów miał posiadać nawet smoka.',
  },
  {
    q: 'Czym w rzeczywistości okazała się słynna „roślinna owieczka z Tartarii” (Ziołozwierz) prezentowana w Museum Wormianum Olego Worma?',
    options: [
      'Zmumifikowanym barankiem przywiezionym przez kupców z Azji Środkowej',
      'Osobliwie uformowanym, pokrytym puchem odziomkiem korzenia paproci o wyrostkach przypominających głowę, uszy i nogi',
      'Kłębem korala czerwonego oprawionym w złoto przez złotników z Kopenhagi',
      'Rzeźbionym fragmentem kła narwala uchodzącym za róg jednorożca',
    ],
    correct: 1,
    explain:
      'Ziołozwierz (baranek tatarski), uważany za hybrydę rośliny i zwierzęcia rodzącą młode jako owoce, był w rzeczywistości pokrytym puchem odziomkiem korzenia paproci.',
  },
  {
    q: 'Jakie nietypowe wynalazki i osobliwości można było oglądać w rzymskim Museum Kircherianum prowadzonym przez jezuitę Atanazjusza Kirchera?',
    options: [
      'Wymiotującego orła, urządzenie w rodzaju perpetuum mobile, śrubę o nieprzerwanym gwincie i osobliwości medyczne',
      'Kołtun z Polski, dwumetrowy szkielet zająca i kolekcję zbroi turniejowych',
      'Wyłącznie antyczne rzeźby ustawione w chronologicznych salach stuleci',
      'Żywe eksponaty ludzkie oraz bezpłatną szklanicę okowity dla każdego gościa',
    ],
    correct: 0,
    explain:
      'Rzymskie Museum Kircherianum słynęło z zadziwiających machin i kuriozów: wymiotującego orła, urządzenia typu perpetuum mobile, śruby o nieprzerwanym gwincie oraz szeregu nietypowych osobliwości medycznych.',
  },
  {
    q: 'Jakie drastyczne i niezwykłe elementy wyróżniały petersburską Kunstkamerę cara Piotra I na tle innych europejskich gabinetów?',
    options: [
      'Głowy kochanków carycy zakonserwowane w formalinie, „żywe eksponaty” na salach oraz szklanica okowity dla każdego gościa',
      'Zbiór 1250 obrazów oznaczonych gwiazdką w wiedeńskim Belwederze',
      'Zakaz wywozu wybitnych dzieł sztuki wprowadzony w 1602 roku',
      'Wyłącznie instrumenty astronomiczne i lunety Galileusza',
    ],
    correct: 0,
    explain:
      'Kunstkamera cara Piotra I słynęła z głów kochanków carycy w formalinie oraz „żywych eksponatów” — karłów i osób z deformacjami przechadzających się po salach; aby zachęcić do odwiedzin, car gwarantował każdemu zwiedzającemu szklanicę okowity.',
  },
  {
    q: 'Który XVII-wieczny duński lekarz i racjonalista wykazał naukowo, że jednorożce w rzeczywistości nie istniały, mimo wysokiej ceny ich „rogów”?',
    options: ['Ole Worm (Olaus Wormius)', 'Pierre Borel', 'Adriaen Backer', 'La Font de Saint-Yenne'],
    correct: 0,
    explain:
      'Ole Worm (Olaus Wormius) obalił wiarę w istnienie jednorożców, dowodząc, że cenione jako lecznicze mirabilia „rogi” są w rzeczywistości kłami arktycznego narwala.',
  },
  {
    q: 'Jakie przedmioty należały do powszechnych, niemal obowiązkowych elementów dawnych gabinetów osobliwości?',
    options: [
      'Wypchane krokodyle, podwieszane pod sufitami egzotyczne ryby i żółwie, preparowane zroślaki oraz bezoary',
      'Wyłącznie olejne portrety władców bez żadnych okazów przyrodniczych',
      'Współczesne instalacje świetlne i rzeźby marmurowe w układzie alfabetycznym',
      'Zbiory fotografii dagerotypowych oraz drukowanych map kolejowych',
    ],
    correct: 0,
    explain:
      'Oprócz słynnych jednostkowych kuriozów stałym elementem gabinetów były wypchane krokodyle, podwieszane pod sufitami egzotyczne ryby i żółwie, preparowane zroślaki, bezoary i obiekty z odległych krain.',
  },
  {
    q: 'Który renesansowy monarcha pragnął „dorównać Najwyższemu” i posiąść cały świat w mikrokosmosie na zamku na Hradczanach?',
    options: [
      'Cesarz Rudolf II Habsburg (1576–1612)',
      'Król August II Mocny w Dreźnie',
      'Król Danii Chrystian IV',
      'Król Prus Fryderyk II w Sanssouci',
    ],
    correct: 0,
    explain:
      'Cesarz Rudolf II traktował swoją praską kunstkamerę jako symboliczne panowanie nad naturą i mikrokosmos czyniący władcę „drugim Bogiem”.',
  },
  {
    q: 'Do której z pięciu klasycznych kategorii zbiorów kunstkamery zaliczano rogi jednorożców, kamienie bezoarowe i korale?',
    options: ['Artificialia', 'Scientificalia', 'Mirabilia', 'Instrumentalia'],
    correct: 2,
    explain:
      'Mirabilia obejmowały przedmioty cudowne, często o przypisywanych właściwościach leczniczych i ochronnych — takie jak rogi jednorożców, bezoary czy korale.',
  },
  {
    q: 'Co przełomowego wydarzyło się 24 października 1602 roku we Florencji z inicjatywy wielkiego księcia Toskanii?',
    options: [
      'Otwarto bezpłatną galerię obrazów w Belwederze',
      'Zakazano wywożenia wybitnych obrazów poza Florencję, tworząc ideę „richesse collective”',
      'Opublikowano pierwszy na świecie katalog aukcyjny dzieł Tycjana',
      'Zakończono budowę Wielkiej Galerii Luwru',
    ],
    correct: 1,
    explain:
      'Dekret z 24 października 1602 r. oraz sporządzenie listy dzieł chronionych zapoczątkowały nowoczesne myślenie o sztuce jako o wspólnym bogactwie społeczeństwa.',
  },
  {
    q: 'Jaką rewolucyjną zasadę ekspozycji wprowadził Alexandre Lenoir w otwartym w 1796 roku Musée des Monuments Français?',
    options: [
      'Wieszanie obrazów wyłącznie według formatu ram i koloru tła',
      'Podział na chronologiczne sale, z których każda oddawała charakter kolejnego stulecia rzeźby francuskiej',
      'Oznaczanie wszystkich dzieł złotą gwiazdką wzorem galerii wiedeńskiej',
      'Łączenie rzeźb kościelnych z wypchanymi zwierzętami egzotycznymi',
    ],
    correct: 1,
    explain:
      'Alexandre Lenoir stworzył historyczno-chronologiczne muzeum w Petits-Augustins (działające do dekretu Ludwika XVIII z 1816 r.), nadając każdej sali klimat danego wieku.',
  },
];
