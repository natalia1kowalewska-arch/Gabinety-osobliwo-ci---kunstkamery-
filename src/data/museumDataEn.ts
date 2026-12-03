import type { Language } from '../context/LanguageContext';
import {
  ARCHIVE_PLATES,
  CATEGORY_META,
  COMMON_CABINET_ELEMENTS,
  COMPARISON_ROWS,
  CURIOSITY_DOSSIERS,
  EARLY_CABINETS,
  GLOSSARY_TERMS,
  KPI_SLIDES,
  NATIONAL_MODELS,
  PARADIGM_STAGES,
  QUIZ_QUESTIONS,
  SPECIMENS,
  TIMELINE_EVENTS,
  type ArchivePlate,
  type CategoryMeta,
  type CommonCabinetElement,
  type ComparisonRow,
  type CuriosityDossier,
  type EarlyCabinetEntry,
  type GlossaryTerm,
  type KpiSlide,
  type NationalModel,
  type ParadigmStage,
  type QuizQuestion,
  type Specimen,
  type SpecimenCategory,
  type TimelineEvent,
} from './museumData';

export const KPI_SLIDES_EN: KpiSlide[] = [
  {
    id: 'oldest',
    label: 'Oldest assemblage',
    value: '80,000 yrs',
    note: 'Fossilised shells and iron pyrite crystals from the Hyena Cave at Arcy-sur-Cure (Elsner & Cardinal).',
  },
  {
    id: 'prototype',
    label: 'Kunstkammer prototype',
    value: '1553',
    note: 'Ferdinand I of Habsburg’s Viennese collection—the archetype for later European cabinets.',
  },
  {
    id: 'aldrovandi',
    label: 'Aldrovandi’s cabinet',
    value: '7,000 specimens',
    note: 'Flora, fauna, minerals, and marvels amassed by the University of Bologna professor.',
  },
  {
    id: 'louvre',
    label: 'Democratic breakthrough',
    value: '1793',
    note: 'Opening of the Grande Galerie of the Louvre to citizens as a “museum for all time”.',
  },
];

export const PARADIGM_STAGES_EN: ParadigmStage[] = [
  {
    id: 'prehistory',
    step: 'Stage 01',
    period: '80,000 yrs ago – 14th c.',
    title: 'Prehistory & the Treasury',
    subtitle:
      'From shells in the Hyena Cave to medieval church relics and princely treasuries.',
    artworkId: 'berry',
    classification: 'Miracula · Sacred Miracles',
    thesis:
      'According to Manfred Sommer, collecting means bringing scattered objects together “for the sake of looking”. In the Middle Ages, churches guarding sacred relics (miracula) and princely chambers—such as those of Charles V the Wise and Jean, Duc de Berry—served as the earliest treasuries.',
    keyFigures: 'Hyena Cave (Arcy-sur-Cure), Charles V the Wise, Jean, Duc de Berry',
    shift: 'Reverence mingled with awe before the divine order of creation',
  },
  {
    id: 'wunderkammer',
    step: 'Stage 02',
    period: '16th – mid-17th c.',
    title: 'Age of Curiosity & the Kunstkammer',
    subtitle:
      'The world in miniature, Italian studioli, and Emperor Rudolf II’s microcosm.',
    artworkId: 'francken',
    classification: 'Mirabilia · Secular Marvels',
    thesis:
      'Overseas voyages sparked a desire to grasp the entire world within a single room. The term Wunderkammer appeared in the Zimmern Chronicle (1564–1566). Cabinets served both prestige and pedagogy—likened to Noah’s Ark and visual encyclopaedias of nature.',
    keyFigures:
      'Ferdinand I, Ferdinand II (Ambras), Rudolf II of Habsburg, Ulisse Aldrovandi',
    shift: 'From sacred miracles (miracula) to secular wonders of nature (mirabilia)',
  },
  {
    id: 'rationalism',
    step: 'Stage 03',
    period: '17th – 18th c.',
    title: 'Rationalism & Cataloguing',
    subtitle:
      'The rise of scholarly critique, scientific taxonomy, and the art auction market.',
    artworkId: 'wormianum',
    classification: 'Science & Catalogue',
    thesis:
      'Although Diderot and d’Alembert still cautioned against “le curieux” disrupting domestic order, empiricists like Ole Worm began separating fact from fable. Printed catalogues and art auctions emerged, and Old Master paintings began eclipsing stuffed crocodiles in value.',
    keyFigures: 'Ole Worm, Athanasius Kircher, Frederik Ruysch, Hubert Goltz',
    shift: 'Empirical verification (debunking the unicorn) and specialisation',
  },
  {
    id: 'museum',
    step: 'Stage 04',
    period: 'Late 18th – 19th c.',
    title: 'Birth of the Public Museum',
    subtitle:
      'Transforming court collections into civic monuments of national memory.',
    artworkId: 'louvre_robert',
    classification: 'Public Semiophore',
    thesis:
      'Royal galleries in Vienna (1780) and Paris (1793) opened their doors to citizens. The museum acquired a dual political and educational mission (A. Lenoir), while in the 19th century industrialists, financiers, and the middle classes joined the aristocracy as major patrons.',
    keyFigures:
      'Maria Theresa, Catherine the Great, Alexandre Lenoir, founders of the Louvre',
    shift: 'Public access, chronological arrangement, and “collective heritage”',
  },
];

export const EARLY_CABINETS_EN: EarlyCabinetEntry[] = [
  {
    id: 'ferdinand-i',
    year: '1553',
    creator: 'Ferdinand I of Habsburg',
    location: 'Vienna',
    role: 'Archetype of the Kunstkammer',
    summary:
      'Founded in 1553, the Viennese collection is regarded as the prototype for many later European Kunstkammern, uniting dynastic treasures, coinage, and natural curiosities.',
    artworkId: 'ferdinand_coin',
  },
  {
    id: 'aldrovandi-early',
    year: '16th c.',
    creator: 'Ulisse Aldrovandi',
    location: 'University of Bologna',
    role: 'Naturalists’ & scholars’ cabinets',
    summary:
      'One of the earliest cabinets of curiosities in the world: the Italian naturalist gathered thousands of specimens of flora, fauna, and minerals on field expeditions while also documenting extraordinary marvels and deformities.',
    artworkId: 'aldrovandi',
  },
  {
    id: 'ferdinand-ii-ambras',
    year: 'Late 16th c.',
    creator: 'Archduke Ferdinand II of Habsburg',
    location: 'Ambras Castle (Innsbruck)',
    role: 'Celebrated early court collection',
    summary:
      'Organised in purpose-built cupboards by material and subject, the Kunstkammer at Ambras Castle became one of Europe’s most renowned and oldest surviving cabinets.',
    artworkId: 'ambras',
  },
  {
    id: 'rudolf-ii',
    year: '1576–1612',
    creator: 'Emperor Rudolf II of Habsburg',
    location: 'Prague Castle (Hradčany)',
    role: 'Imperial microcosm',
    summary:
      'The Emperor’s Prague Kunstkammer gathered paintings, astronomical instruments, alchemists, and exotic specimens as a symbol of the sovereign’s mastery over the entire order of creation.',
    artworkId: 'vertumnus',
  },
  {
    id: 'ole-worm-early',
    year: '17th c.',
    creator: 'Ole Worm (Olaus Wormius)',
    location: 'Copenhagen · Museum Wormianum',
    role: 'The rationalist scholar’s cabinet',
    summary:
      'The famed collection of the Danish physician and antiquarian, recorded in “Musei Wormiani Historia” (1655), set a benchmark for systematic ordering and empirical scrutiny.',
    artworkId: 'wormianum',
  },
];

export const TIMELINE_EVENTS_EN: TimelineEvent[] = [
  {
    id: 'arcy',
    year: 'c. 80,000 BCE',
    chartYear: 1400,
    chartLabel: 'Origins',
    era: 'roots',
    title: 'Hyena Cave (Grotte de l’Hyène) at Arcy-sur-Cure',
    place: 'Burgundy, France',
    artworkId: 'prehistory_fossil',
    access: 10,
    science: 5,
    summary:
      'The earliest known assemblages of non-utilitarian pebbles, fossilised shells, and iron pyrite crystals. John Elsner and Roger Cardinal identify this moment as the dawn of collecting—setting objects apart from everyday utility.',
  },
  {
    id: 'studioli',
    year: '14th–15th c.',
    chartYear: 1460,
    chartLabel: '1460',
    era: 'roots',
    title: 'Princely Treasuries & Italian Studioli',
    place: 'Paris · Urbino · Mantua',
    artworkId: 'berry',
    access: 12,
    science: 20,
    summary:
      'King Charles V the Wise and Jean, Duc de Berry establish dedicated cabinet chambers for precious objects and illuminated manuscripts (including the Limbourg Brothers’ celebrated Book of Hours). In Renaissance Italy, intimate private studioli flourish.',
  },
  {
    id: 'habsburgs',
    year: '1553–1612',
    chartYear: 1580,
    chartLabel: '1580',
    era: 'roots',
    title: 'Habsburg Kunstkammern (Vienna, Ambras, Prague)',
    place: 'Vienna · Innsbruck · Prague',
    artworkId: 'vertumnus',
    access: 18,
    science: 35,
    summary:
      'Ferdinand I’s Viennese treasury (1553) sets the prototype for European Kunstkammern; Archduke Ferdinand II’s Ambras Castle cabinet gathers famed marvels (including a Polish plait), while Rudolf II in Prague strives to encompass the whole world in a microcosm.',
  },
  {
    id: 'aldrovandi',
    year: '1554–1605',
    chartYear: 1602,
    chartLabel: '1602',
    era: 'roots',
    title: 'Ulisse Aldrovandi & Tuscany’s Art Export Ban',
    place: 'Bologna · Florence',
    artworkId: 'aldrovandi',
    access: 32,
    science: 56,
    summary:
      'Aldrovandi assembles c. 7,000 natural-history specimens and founds Bologna’s botanical garden, while still recording dragons and prodigies. In 1602 the Grand Duke of Tuscany prohibits exporting major paintings from Florence (richesse collective).',
  },
  {
    id: 'worm',
    year: '1655',
    chartYear: 1655,
    chartLabel: '1655',
    era: 'cabinet',
    title: 'Museum Wormianum in Copenhagen',
    place: 'Copenhagen, Denmark',
    artworkId: 'wormianum',
    access: 42,
    science: 74,
    summary:
      'Following the death of Danish physician and rationalist Ole Worm, an illustrated catalogue of his cabinet is published. Though famed for the “Vegetable Lamb of Tartary”, Worm scientifically proved unicorns never existed. King Frederick III acquired the collection.',
  },
  {
    id: 'peter',
    year: '1670–1714',
    chartYear: 1714,
    chartLabel: '1714',
    era: 'cabinet',
    title: 'Dr. Ruysch’s Anatomy & Peter the Great’s Kunstkamera',
    place: 'Amsterdam · St Petersburg',
    artworkId: 'kunstkamera_spb',
    access: 62,
    science: 68,
    summary:
      'Frederik Ruysch brings anatomical preservation to unmatched perfection. Tsar Peter the Great opens his St Petersburg Kunstkamera to all social ranks—enticing visitors to view jarring wet specimens with a complimentary glass of aqua vitae.',
  },
  {
    id: 'belvedere',
    year: '1780',
    chartYear: 1780,
    chartLabel: '1780',
    era: 'museum',
    title: 'Maria Theresa’s Imperial Gallery at the Belvedere',
    place: 'Vienna (also Dresden, Sanssouci, Hermitage)',
    artworkId: 'belvedere',
    access: 84,
    science: 88,
    summary:
      'The zenith of 18th-century dynastic rivalry over picture galleries. Vienna’s Belvedere opened free of charge every other day with an art-historical hang of 1,250 paintings, its finest masterpieces marked with an asterisk for visitors.',
  },
  {
    id: 'louvre_lenoir',
    year: '1793–1816',
    chartYear: 1796,
    chartLabel: '1793/96',
    era: 'museum',
    title: 'Opening of the Louvre & Musée des Monuments Français',
    place: 'Paris, France',
    artworkId: 'lenoir_hall',
    access: 98,
    science: 96,
    summary:
      'Echoing La Font de Saint-Yenne’s 1746 appeal, the Louvre opens in 1793 as a national museum. In 1796 Alexandre Lenoir opens the first chronological museum of French sculpture in the Petits-Augustins convent.',
  },
];

export const CURIOSITY_DOSSIERS_EN: CuriosityDossier[] = [
  {
    id: 'ambras-curiosities',
    number: '01',
    title: 'Collection of Archduke Ferdinand II',
    collector: 'Archduke Ferdinand II of Habsburg',
    location: 'Ambras Castle (Innsbruck)',
    period: 'Late 16th century',
    lead: 'The cabinet at Ambras Castle displayed startling oddities prized for their unnatural scale and rarity, exhibited alongside portraits of human prodigies, tournament armour, and dynastic coins.',
    artworkId: 'ambras',
    exhibits: [
      {
        title: 'Skeleton of a stuffed hare standing two metres tall',
        detail:
          'A monumental zoological curiosity displayed as proof of nature’s boundless capacity for whimsical extremes.',
        artworkId: 'horned_hare',
      },
      {
        title: 'An egg allegedly laid by a woman',
        detail:
          'A striking artefact from the pre-scientific borderland of medicine and court rumour, treated in the 16th century as a sensational biological prodigy.',
        artworkId: 'kunstkammer_egg',
      },
      {
        title: 'A Polish plait of extraordinary size',
        detail:
          'Plica polonica—a medical-ethnographic curiosity famous throughout Europe, acquired for the Habsburg Kunstkammer as a chilling anomaly of the human body.',
        artworkId: 'plica_polonica',
      },
    ],
    highlightNote:
      'The Ambras Castle Kunstkammer fused Habsburg dynastic prestige with a Renaissance passion for cataloguing “exceptions to the rule of nature”.',
  },
  {
    id: 'aldrovandi-monsters',
    number: '02',
    title: 'Legends & Monsters of Ulisse Aldrovandi',
    collector: 'Ulisse Aldrovandi (1522–1605)',
    location: 'Bologna · University of Bologna',
    period: '16th century',
    lead: 'The Italian naturalist, professor at Bologna, and author of “Monstrorum historia” gathered specimens that early modern science could not yet explain.',
    artworkId: 'aldrovandi',
    exhibits: [
      {
        title: '“Hermaphroditic human monster with eagle’s legs”',
        detail:
          'Described and illustrated in Aldrovandi’s writings as an awe-inspiring hybrid standing at the crossroads of humanity, the animal kingdom, and divine omens.',
        artworkId: 'aldrovandi_monster',
      },
      {
        title: 'A dragon reputedly kept in his collection',
        detail:
          'The storied 1572 Bolognese dragon drew crowds of curious onlookers—though none of these mythical specimens has survived to the present day.',
        artworkId: 'aldrovandi_dragon',
        statusNote: 'Specimens have not survived to this day',
      },
    ],
    highlightNote:
      'Aldrovandi built one of the earliest museums of natural history with thousands of authentic specimens, yet in his era the boundary between comparative anatomy and the medieval bestiary remained porous.',
  },
  {
    id: 'worm-hybrids',
    number: '03',
    title: 'Plant Hybrids in the Museum Wormianum',
    collector: 'Ole Worm (Olaus Wormius, 1588–1654)',
    location: 'Copenhagen · Museum Wormianum',
    period: '17th century',
    lead: 'The Danish physician and rationalist drew visitors with celebrated curiosities while earning lasting renown as a fearless debunker of natural-history myths.',
    artworkId: 'barometz',
    exhibits: [
      {
        title: '“The Vegetable Lamb of Tartary” (Barometz / Scythian Lamb)',
        detail:
          'Long believed to be a plant-animal hybrid bearing living lambs as fruit. In reality it was the peculiarly shaped, woolly rhizome of a fern whose offshoots mimicked a head, ears, and legs.',
        artworkId: 'barometz',
      },
      {
        title: 'Scientific refutation of the unicorn',
        detail:
          'Worm famously demonstrated on empirical grounds that unicorns never existed—even though “unicorn horns” (actually narwhal tusks) were treasured in Kunstkammern as miraculous medicinal mirabilia.',
        artworkId: 'unicorn_tusk',
      },
    ],
    highlightNote:
      'The Museum Wormianum captures the birth of modern scepticism: within a single cabinet of wonders, age-old legend confronted disciplined empirical method.',
  },
  {
    id: 'kircher-inventions',
    number: '04',
    title: 'Inventions & Marvels of Athanasius Kircher',
    collector: 'Athanasius Kircher SJ (1602–1680)',
    location: 'Rome · Museum Kircherianum (Collegio Romano)',
    period: 'Mid-17th century',
    lead: 'In Rome’s Museum Kircherianum, directed by the Jesuit polymath Athanasius Kircher, natural philosophy blended with a Baroque theatre of mechanical marvels and medical curiosities.',
    artworkId: 'kircher',
    exhibits: [
      {
        title: 'The vomiting eagle',
        detail:
          'A notorious mechanical-hydraulic showpiece and automaton that astounded guests visiting the Roman Jesuit college.',
        artworkId: 'kircher_vomiting_eagle',
      },
      {
        title: 'Perpetual-motion contraption and the endless screw',
        detail:
          'Ingenious magnetic and hydraulic machines designed to demonstrate hidden forces of nature and the ambitions of Baroque mechanics.',
        artworkId: 'kircher_magnes',
      },
      {
        title: 'An array of unusual medical curiosities',
        detail:
          'Pathological specimens, anatomical rarities, and acoustic and optical devices—including early magic-lantern experiments—forming a multisensory research theatre.',
        artworkId: 'kircher_medical_automaton',
      },
    ],
    highlightNote:
      'The Museum Kircherianum became an unmissable stop on the European Grand Tour for travellers visiting Baroque Rome.',
  },
  {
    id: 'peter-macabre',
    number: '05',
    title: 'The Macabre Cabinet of Tsar Peter the Great',
    collector: 'Tsar Peter I the Great',
    location: 'St Petersburg · Kunstkamera',
    period: 'Early 18th century (1714–1727)',
    lead: 'The St Petersburg Kunstkamera was renowned for its stark anatomical displays, human anomalies, and an unconventional incentive to attract visitors from every walk of life.',
    exhibits: [
      {
        title: 'Severed heads of the Empress’s lovers preserved in jars',
        detail:
          'A chilling emblem of autocratic power and a jarring cabinet display, shown alongside jars of human and animal conjoined specimens.',
      },
      {
        title: '“Living exhibits” inside the exhibition halls',
        detail:
          'Dwarfs and people with congenital anomalies and disabilities who walked through the Kunstkamera’s galleries in view of visitors.',
      },
      {
        title: 'A complimentary glass of aqua vitae for every visitor',
        detail:
          'To overcome his subjects’ dread of “devilish prodigies” and boost attendance, the Tsar guaranteed every guest a free glass of aqua vitae (vodka).',
      },
    ],
    highlightNote:
      'Peter the Great’s Kunstkamera combined Frederik Ruysch’s masterly anatomical preparations with a public showcase of nature’s anomalies open to every estate of the empire.',
  },
];

export const COMMON_CABINET_ELEMENTS_EN: CommonCabinetElement[] = [
  {
    title: 'Stuffed crocodiles',
    note: 'The iconic emblem of the Wunderkammer, suspended from the vaulted ceiling (notably in Ferrante Imperato’s Naples cabinet).',
    artworkId: 'stuffed_crocodile',
    provenance: 'Palma de Mallorca, Spain (17th c.)',
    collection: 'Museu d’Art Sacre de Mallorca · Wikimedia Commons',
  },
  {
    title: 'Exotic fish & sea turtles',
    note: 'Pufferfish, porcupinefish, sawfish rostra, and sea-turtle carapaces hung overhead beneath the ceiling.',
    artworkId: 'pufferfish_museum',
    provenance: 'Zoological specimen (Diodon hystrix)',
    collection: 'Natural-history collections · Wikimedia Commons',
  },
  {
    title: 'Preserved conjoined specimens',
    note: 'Human and animal anomalies—such as two-headed calves—displayed in glass jars and glazed showcases.',
    artworkId: 'two_headed_calf',
    provenance: 'Maisons-Alfort, France (18th c.)',
    collection: 'Musée Fragonard · Wikimedia Commons',
  },
  {
    title: 'Bezoar stones',
    note: 'Mounted in gold and jewels as a miraculous antidote guarding princes against poison.',
    artworkId: 'bezoar',
    provenance: 'Spain / Vienna (3rd quarter of the 16th c.)',
    collection: 'Kunstkammer, Kunsthistorisches Museum · Wikimedia Commons',
  },
  {
    title: 'Treasures from distant lands',
    note: 'Chinese porcelain, weaponry, Greenlandic garments, and featherwork bearing witness to the Age of Discovery.',
    artworkId: 'ming_porcelain',
    provenance: 'Jingdezhen, China (1403–1424, Ming dynasty)',
    collection: 'Shanghai Museum · Exotica / Wikimedia Commons',
  },
];

export const CATEGORY_META_EN: Record<SpecimenCategory, CategoryMeta> = {
  all: {
    title: 'Full Inventory of the Cabinet of Wonders (14 Objects)',
    latin: 'Microcosmus Universalis',
    desc: 'Toggle each specimen card to compare how the same object was interpreted in the 16th–17th centuries—through myth and magic—against modern scientific understanding.',
  },
  naturalia: {
    title: 'Naturalia — Works, Enigmas & Anomalies of Nature',
    latin: 'Regnum Naturae',
    desc: 'Shells, gemstones, fossils, corals, taxidermy, and preserved conjoined specimens showcasing both the ingenuity and the caprices of nature.',
  },
  artificialia: {
    title: 'Artificialia — Human Craftsmanship & Numismatics',
    latin: 'Opera Artis',
    desc: 'Classical and Habsburg coinage, medals, cameos, intaglios, small sculptures, and Old Master paintings—works of art that gradually rose to primacy.',
  },
  exotica: {
    title: 'Exotica — Treasures of Overseas Voyages',
    latin: 'Res Exoticae',
    desc: 'Chinese porcelain, tropical plumage, arms, and garments from Asia and the New World—material proof of global trade and exploration.',
  },
  mirabilia: {
    title: 'Mirabilia — Miraculous & Medicinal Marvels',
    latin: 'Merveilles & Curiosa',
    desc: 'Unicorn horns, bezoar stones, vegetable lambs, and red corals: objects straddling nature, medicine, and myth that commanded princely fortunes.',
  },
  scientificalia: {
    title: 'Scientificalia & Instrumentalia — Tools of Knowledge & Anatomy',
    latin: 'Ars Mechanica & Anatomia',
    desc: 'Globes, armillary spheres, telescopes, Kircher’s automata, and wet anatomical preparations—the bridge between the cabinet of wonders and modern science.',
  },
};

export const SPECIMENS_EN: Specimen[] = [
  {
    id: 'sp-two-headed',
    cat: 'naturalia',
    catLabel: 'Naturalia',
    title: 'Preserved conjoined specimen — two-headed calf',
    origin: 'Historical cabinets of curiosities · Musée Fragonard',
    artworkId: 'two_headed_calf',
    myth: 'Conjoined twins and bicephalic animals were read as “monstra” (from Latin monstrare, to point out): ominous portents of war, famine, or divine wrath.',
    science:
      'A congenital developmental condition known as polycephaly (incomplete embryonic splitting). Studying such specimens launched scientific teratology and comparative anatomy.',
  },
  {
    id: 'sp-nautilus',
    cat: 'naturalia',
    catLabel: 'Naturalia',
    title: 'Mounted nautilus cup (Nautilus pompilius)',
    origin: 'Indian Ocean / Dutch goldsmith’s work, c. 1600',
    artworkId: 'nautilus',
    myth: 'Revered as near-magical testimony to the hidden geometry of the deep sea; its gilt mount united a “divine work of nature” with alchemical goldsmithing.',
    science:
      'The shell of the cephalopod Nautilus pompilius forms a logarithmic spiral. The animal controls buoyancy by adjusting gas and fluid in its chambers—a natural submarine.',
  },
  {
    id: 'sp-fossil',
    cat: 'naturalia',
    catLabel: 'Naturalia',
    title: 'Fossilised “Devil’s toenail” shell',
    origin: 'Gryphaea (Jurassic) · Cabinet specimen',
    artworkId: 'fossil_oyster',
    myth: 'Taken for a “sport of nature” (lusus naturae) shaped inside rock by astral forces or left behind by the Biblical Flood; folk medicine credited it with easing joint pain.',
    science:
      'The mineralised shell of an extinct Jurassic bivalve mollusc of the genus Gryphaea that lived on ancient seabeds roughly 180 million years ago.',
  },
  {
    id: 'sp-ferdinand-coin',
    cat: 'artificialia',
    catLabel: 'Artificialia',
    title: 'Habsburg silver thaler of Ferdinand II (1626)',
    origin: 'Habsburg coinage, 1626 · Numismatic collections',
    artworkId: 'ferdinand_coin',
    myth: 'In princely cabinets, laureate portrait coins conveyed the sacred majesty of the Emperor, visually asserting unbroken continuity with the Caesars of ancient Rome.',
    science:
      'A key historical, heraldic, and economic record. Analysing the legends and mint marks allows historians to date 17th-century imperial issues with precision.',
  },
  {
    id: 'sp-coin',
    cat: 'artificialia',
    catLabel: 'Artificialia',
    title: 'Roman sestertius of Emperor Marcus Aurelius',
    origin: 'Rome, 162–163 CE · Circle of Hubert Goltz',
    artworkId: 'roman_coin',
    myth: 'To Renaissance princes, classical coins were a direct “mirror of virtues” of the Roman emperors—owning them conferred legitimacy and dynastic lustre.',
    science:
      'Foundational numismatic and epigraphic evidence. Flemish scholar Hubert Goltz’s travels through European cabinets laid the groundwork for systematic coin cataloguing.',
  },
  {
    id: 'sp-flora',
    cat: 'artificialia',
    catLabel: 'Artificialia',
    title: 'Masterpieces of painting (Titian, “Flora”)',
    origin: 'Venice, c. 1515 · Uffizi Gallery',
    artworkId: 'flora',
    myth: 'In the earliest cabinets, paintings hung side by side with skeletons, corals, and relics, serving primarily as princely ornament.',
    science:
      'From the 17th century onward (Velázquez’s mission, Tuscany’s 1602 decree), painting emancipated itself: “masterpieces of the brush became more precious than a stuffed crocodile”, giving rise to dedicated picture galleries.',
  },
  {
    id: 'sp-ming',
    cat: 'exotica',
    catLabel: 'Exotica',
    title: 'Blue-and-white Ming dynasty porcelain',
    origin: 'Jingdezhen (China), 15th c.',
    artworkId: 'ming_porcelain',
    myth: 'Sixteenth-century Europeans traded rumours that porcelain was made from crushed shells buried underground for a century—and that it shattered upon contact with poison.',
    science:
      'High-fired (c. 1,300 °C) hard-paste ceramic made from kaolin clay and feldspar, decorated with underglaze cobalt oxide. Europe uncovered the formula only in 1708.',
  },
  {
    id: 'sp-paradise',
    cat: 'exotica',
    catLabel: 'Exotica',
    title: 'Footless Bird-of-Paradise (Paradisaea apoda)',
    origin: 'Moluccas · European watercolour, c. 1550',
    artworkId: 'bird_paradise',
    myth: 'Europeans believed this “bird from paradise” had no feet, never touched the earth, bred in mid-air, and subsisted solely on morning dew from heaven.',
    science:
      'Papuan hunters and traders removed the legs when preparing trade skins for shipment. Later naturalists confirmed that birds-of-paradise possess strong, ordinary legs.',
  },
  {
    id: 'sp-unicorn',
    cat: 'mirabilia',
    catLabel: 'Mirabilia',
    title: '“Unicorn horn” (Ainkhürn)',
    origin: 'Gift of Sigismund II Augustus to Ferdinand I (1540)',
    artworkId: 'unicorn_tusk',
    myth: 'Europe’s most coveted mirabilium—the supposed horn of the mythical unicorn, believed to neutralise any poison and ward off plague, valued far above gold.',
    science:
      'By inspecting Arctic skulls in his cabinet, Danish scholar Ole Worm (1588–1654) proved scientifically that it is the spiralled upper incisor of a marine mammal—the narwhal.',
  },
  {
    id: 'sp-barometz',
    cat: 'mirabilia',
    catLabel: 'Mirabilia',
    title: 'The Vegetable Lamb of Tartary (Barometz)',
    origin: 'Famed exhibit of the Museum Wormianum, Copenhagen',
    artworkId: 'barometz',
    myth: 'Travellers claimed that along the Volga grew a “plant-animal” bearing living lambs as fruit, grazing the surrounding grass until its food ran out.',
    science:
      'The peculiarly shaped, silky-haired rhizome of an Asian tree fern (Cibotium barometz) whose natural offshoots resembled a small lamb’s head, ears, and legs.',
  },
  {
    id: 'sp-bezoar',
    cat: 'mirabilia',
    catLabel: 'Mirabilia',
    title: 'Gold-mounted bezoar stone',
    origin: 'Habsburg Kunstkammer, 16th c.',
    artworkId: 'bezoar',
    myth: 'Variously thought to be crystallised stag’s tears or a miraculous calculus from Eastern beasts capable of curing poison, epilepsy, and melancholy when steeped in wine.',
    science:
      'A gastrolith—a compact mass of indigestible plant fibres and mineral salts formed in the stomach of ruminants (wild goats and llamas). It has no antitoxic properties.',
  },
  {
    id: 'sp-formalin',
    cat: 'scientificalia',
    catLabel: 'Scientificalia',
    title: 'Teratological wet specimens in glass jars',
    origin: 'Peter the Great’s Kunstkamera, St Petersburg · Anatomical collections',
    artworkId: 'peter_formalin',
    myth: 'To ordinary Russian subjects they seemed terrifying “monsters” born of evil forces—prompting Tsar Peter I to offer guests aqua vitae to steady their nerves.',
    science:
      'A systematic collection of wet anatomical preparations enabling physicians and naturalists to study rare human congenital conditions free from superstition.',
  },
  {
    id: 'sp-armillary',
    cat: 'scientificalia',
    catLabel: 'Scientificalia',
    title: 'Brass armillary sphere',
    origin: 'Giovanni Paolo Ferreri, Rome 1600',
    artworkId: 'armillary',
    myth: 'In Renaissance cabinets, astronomical instruments often overlapped with court astrology—used to cast horoscopes and uncover secret celestial correspondences.',
    science:
      'A three-dimensional mathematical and astronomical instrument modelling the great circles of the celestial sphere (ecliptic, equator, meridians) to calculate stellar positions.',
  },
  {
    id: 'sp-telescope',
    cat: 'scientificalia',
    catLabel: 'Scientificalia',
    title: 'Galileo’s telescopes & 17th-century optics',
    origin: 'Florence, 1609–1610 · Museo Galileo',
    artworkId: 'telescope',
    myth: 'Initially viewed with suspicion as deceptive tubes distorting the divine image of the heavens—some sceptics famously refused even to look through the eyepiece at Jupiter’s moons.',
    science:
      'A lens system magnifying 14–21× that launched observational astronomy and helped transform princely cabinets of curiosities into empirical laboratories.',
  },
];

export const COMPARISON_ROWS_EN: ComparisonRow[] = [
  {
    id: 'goal',
    criterion: 'Purpose & philosophy',
    cabinet:
      'Creating a “microcosm”—the ruler’s symbolic dominion over nature (as with Rudolf II) and an encyclopaedia of wonders (mirabilia).',
    museum:
      'Public enlightenment, civic education, preservation of historical memory, and national prestige (A. Lenoir, the Louvre).',
  },
  {
    id: 'order',
    criterion: 'Principle of order',
    cabinet:
      'Juxtaposing marvels without strict disciplinary borders: a crocodile suspended above paintings, red coral, conjoined specimens, and clocks.',
    museum:
      'Division by school, period, and discipline: chronological sculpture rooms (Lenoir) and art-historical hangs (Belvedere, 1780).',
  },
  {
    id: 'hierarchy',
    criterion: 'Hierarchy of objects',
    cabinet:
      'Equivalence among natural curiosities, medical anomalies, sacred relics, and decorative arts.',
    museum:
      '“Masterpieces of the brush outweigh the stuffed crocodile”—separation of fine art from natural history.',
  },
  {
    id: 'access',
    criterion: 'Accessibility',
    cabinet:
      'Exclusive: reserved for the sovereign, diplomats, scholars, and select gentleman-travellers (le curieux).',
    museum:
      'Open and free to citizens (Belvedere every other day, the Louvre from 1793, star-rated guidebooks for visitors).',
  },
  {
    id: 'ownership',
    criterion: 'Ownership status',
    cabinet:
      'Private property of a monarch, aristocrat, or scholar, frequently dispersed upon the owner’s death.',
    museum:
      'Richesse collective (collective heritage): export bans on masterpieces (Tuscany, 1602) and inalienable national collections.',
  },
];

export const NATIONAL_MODELS_EN: NationalModel[] = [
  {
    country: 'Early Modern France',
    tag: 'State patronage',
    artworkId: 'louvre_robert',
    desc: 'Here art is an affair of state. Royal, imperial, or republican patronage overshadows private initiative, casting the individual collector as a “poor relation” beside the mighty national museum (the Louvre).',
  },
  {
    country: 'Italy',
    tag: '“The chosen land”',
    artworkId: 'uffizi',
    desc: 'Civic patriotism and political prestige forged through art. As early as 1602, Florence prohibited the export of major paintings, establishing the principle of shared civic heritage (richesse collective).',
  },
  {
    country: 'United States',
    tag: 'Civic benefactor',
    artworkId: 'met',
    desc: 'A strong culture of public philanthropy: the private collector is celebrated as a future founder and builder of civic life who bequeaths personal treasures to public museums.',
  },
  {
    country: 'Poland',
    tag: 'Ark of national memory',
    artworkId: 'sybilla',
    desc: 'During the Partitions, private collectors—led by Princess Izabela Czartoryska at the Temple of the Sibyl in Puławy (1801)—stepped in for a stateless nation, safeguarding historical relics for future generations.',
  },
];

export const ARCHIVE_PLATES_EN: ArchivePlate[] = [
  {
    artworkId: 'erasmus',
    slideTag: '16th–17th c. · Age of Curiosity',
    shortNote:
      'Humanists and scholars (like Erasmus of Rotterdam) were the first circle to compile catalogues, artists’ biographies, and correspondence networks of connoisseurs.',
    objectTop: true,
  },
  {
    artworkId: 'velazquez',
    slideTag: '17th c. · From Curiosity to Enlightenment',
    shortNote:
      'Velázquez’s Italian acquisition journey for the Spanish court marks the moment when Old Master paintings eclipsed natural-history oddities.',
  },
  {
    artworkId: 'ruysch',
    slideTag: '1670 · Anatomical Theatre',
    shortNote:
      'Adriaen Backer’s painting (1670) idealises the body during dissection, celebrating Frederik Ruysch’s unrivalled art of anatomical preservation.',
  },
  {
    artworkId: 'aldrovandi',
    slideTag: '16th c. · Natural History',
    shortNote:
      'The Bolognese naturalist amassed 7,000 specimens and founded a botanical garden, even while mythical dragons still figured in his “Monstrorum historia”.',
    objectTop: true,
  },
  {
    artworkId: 'kircher',
    slideTag: '17th c. · Museum Kircherianum',
    shortNote:
      'Rome’s Museum Kircherianum was a Baroque theatre of mechanics, music, optics, perpetual-motion contraptions, and medical curiosities.',
    objectTop: true,
  },
  {
    artworkId: 'imperato',
    slideTag: '1599 · First Depiction of a Cabinet',
    shortNote:
      'The woodcut from Ferrante Imperato’s treatise (Naples, 1599)—the iconic archetype of the natural-history cabinet with a crocodile suspended overhead.',
  },
  {
    artworkId: 'lenoir_portrait',
    slideTag: '1796–1816 · Chronological Museum',
    shortNote:
      'Founder of the Musée des Monuments Français (1796–1816), who arranged rescued sculptures chronologically, giving each gallery the mood of a distinct century.',
    objectTop: true,
  },
  {
    artworkId: 'hermitage',
    slideTag: '18th c. · Collecting Rivalry',
    shortNote:
      'Catherine the Great acquired the Crozat, Walpole, Brühl, and Tronchin collections wholesale to build the Hermitage—opened to the public in 1866.',
  },
];

export const GLOSSARY_TERMS_EN: GlossaryTerm[] = [
  {
    term: 'Semiophore (Krzysztof Pomian)',
    def: 'An object withdrawn from practical use and reserved purely for viewing, acting as an intermediary between the visible world and the invisible (the past, the sacred, distant lands). Its utility and its meaning are mutually exclusive.',
  },
  {
    term: 'Kunstkammer / Wunderkammer',
    def: 'A “chamber of art” or “cabinet of wonders” popular in the 16th and 17th centuries. The term first appeared in the Zimmern Chronicle (1564–1566), and Ferdinand I of Habsburg’s 1553 Viennese collection stands among its earliest archetypes.',
  },
  {
    term: 'Le curieux (the curious collector / virtuoso)',
    def: 'The early modern term for a lover of curiosities before the word “collector” gained currency in the mid-19th century. Long regarded with suspicion—even Diderot and d’Alembert warned that the passion threatened household and family order.',
  },
  {
    term: 'Miracula vs. Mirabilia',
    def: 'The cultural shift from the Middle Ages to the Renaissance: moving away from awe-inspiring religious miracles and relics (miracula) toward secular wonders and marvels of nature (mirabilia / merveilles).',
  },
  {
    term: 'Studiolo',
    def: 'An intimate Italian Renaissance study room at princely courts (such as Urbino and Mantua), devoted chiefly to artworks, books, coins, and medals.',
  },
  {
    term: 'Richesse collective',
    def: 'The concept of “collective heritage”—a precursor to modern cultural protection. Its milestone was the Grand Duke of Tuscany’s decree of 24 October 1602 banning the export of major paintings from Florence.',
  },
  {
    term: 'Vegetable Lamb of Tartary (Barometz)',
    def: 'A celebrated exhibit in Copenhagen’s Museum Wormianum, famed as a mythical “plant-animal” of Tartary. In reality it was the woolly rhizome of an Asian fern whose shoots resembled a tiny lamb.',
  },
  {
    term: 'Monstrorum historia',
    def: 'The monumental treatise by Italian naturalist Ulisse Aldrovandi devoted to rare deformities, anomalies of nature, and mythical prodigies that fascinated 16th- and 17th-century scholars.',
  },
  {
    term: 'Chronological Museum (A. Lenoir)',
    def: 'The pioneering exhibition concept realised by Alexandre Lenoir at the Musée des Monuments Français (1796–1816), organising galleries into sequential rooms dedicated to individual centuries of art history.',
  },
];

export const QUIZ_QUESTIONS_EN: QuizQuestion[] = [
  {
    q: 'Where were the oldest known assemblages of non-utilitarian pebbles, fossilised shells, and iron pyrite—dating back roughly 80,000 years—discovered?',
    options: [
      'In the Hyena Cave (Grotte de l’Hyène) at Arcy-sur-Cure, France',
      'In the vaults of Ambras Castle in Tyrol',
      'In the ruins of the Petits-Augustins convent in Paris',
      'Near Samara on the Volga River',
    ],
    correct: 0,
    explain:
      'In “The Cultures of Collecting”, John Elsner and Roger Cardinal point to the Hyena Cave at Arcy-sur-Cure as the earliest trace of human collecting.',
  },
  {
    q: 'Which collection founded in 1553 is regarded as the prototype for many later European Kunstkammern?',
    options: [
      'Emperor Ferdinand I of Habsburg’s Viennese collection',
      'The Roman Museum Kircherianum',
      'Tsar Peter the Great’s Kunstkamera in St Petersburg',
      'The Temple of the Sibyl at Puławy',
    ],
    correct: 0,
    explain:
      'Founded in 1553, Ferdinand I of Habsburg’s Viennese collection established the template for later court Kunstkammern, including Ambras Castle and Prague.',
  },
  {
    q: 'How does philosopher Manfred Sommer define the essence of collecting?',
    options: [
      'Solely as a financial investment in precious metals and rare coins',
      'As moving scattered objects together “for the sake of looking”',
      'As a religious obligation rooted in the medieval cult of relics',
      'As a method of modern biological taxonomy',
    ],
    correct: 1,
    explain:
      'Manfred Sommer defines collecting as gathering previously scattered objects into one place specifically for contemplation and viewing.',
  },
  {
    q: 'According to Krzysztof Pomian, what is the defining feature of museum objects (semiophors)?',
    options: [
      'They must possess high bullion value and come from excavations',
      'They are withdrawn from everyday use, so utility and meaning exclude one another',
      'They serve simultaneously as household tools and salon décor',
      'They remain accessible exclusively to the private owner’s family',
    ],
    correct: 1,
    explain:
      'Pomian describes the museum as the consummate collection of objects removed from practical circulation that mediate between the visible and invisible worlds.',
  },
  {
    q: 'What attitude toward “le curieux” (curious collectors) did Encyclopaedists Denis Diderot and Jean le Rond d’Alembert express?',
    options: [
      'They hailed them as the sole true founders of modern science',
      'They warned that they disrupted progress and threatened household and family order',
      'They proposed lifelong state pensions for private collectors',
      'They created a dedicated section for them in the Académie Française',
    ],
    correct: 1,
    explain:
      'For centuries the curious collector attracted distrust; even Diderot and d’Alembert warned that the obsession jeopardised domestic harmony.',
  },
  {
    q: 'When did the modern term “collector” become widespread, replacing the older “le curieux”?',
    options: [
      'In the late 14th century at the court of Charles V',
      'In the mid-16th century in Florence',
      'In the mid-19th century',
      'In the early 20th century in the United States',
    ],
    correct: 2,
    explain:
      'The modern term “collector” became standard in the mid-19th century as collecting spread widely among the bourgeoisie and middle classes.',
  },
  {
    q: 'Which country did Krzysztof Pomian describe as the “chosen land” for collectors owing to civic patriotism and the political role of art?',
    options: ['France', 'Italy', 'Russia', 'England'],
    correct: 1,
    explain:
      'In Pomian’s typology, Italy is the “chosen land” of collecting—birthplace of Renaissance studioli, civic pride, and early heritage legislation.',
  },
  {
    q: 'How did Krzysztof Pomian characterise the private collector’s position in early modern France?',
    options: [
      'As the chief architect of civic philanthropy',
      'As a “poor relation” overshadowed by dominant state patronage and national museums',
      'As the sole custodian of medieval church relics',
      'As the highest officer of the Royal Academy of Painting',
    ],
    correct: 1,
    explain:
      'In France art was treated as a matter of state (king, emperor, republic), leaving private collectors in the shadow of grand public museums.',
  },
  {
    q: 'In which 16th-century chronicle did the term “Wunderkammer” (chamber of wonders) first appear?',
    options: [
      'In the “Zimmern Chronicle” (1564–1566)',
      'In Ulisse Aldrovandi’s “Monstrorum historia”',
      'In Louis XVIII’s royal decree of 1816',
      'In Krzysztof Kluk’s Natural History Dictionary',
    ],
    correct: 0,
    explain:
      'The term Wunderkammer appeared in the Zimmern Chronicle (1564–1566) to describe a chamber housing rare natural objects such as corals.',
  },
  {
    q: 'Which startling curiosities—alongside an enormous Polish plait—were housed in Archduke Ferdinand II’s collection at Ambras Castle?',
    options: [
      'A two-metre stuffed hare skeleton and an egg allegedly laid by a woman',
      'A mechanical vomiting eagle and an endless screw',
      'Severed heads of the Empress’s lovers preserved in jars',
      'The book “Musei Wormiani Historia” and a Tartarian fern rhizome',
    ],
    correct: 0,
    explain:
      'Ferdinand II’s Ambras Castle cabinet was famous for startling anomalies: a two-metre stuffed hare skeleton, an egg supposedly laid by a woman, and a huge Polish plait.',
  },
  {
    q: 'Which legendary beings were linked to the writings and cabinet of Italian naturalist Ulisse Aldrovandi, author of “Monstrorum historia”?',
    options: [
      'A “hermaphroditic human monster with eagle’s legs” and a dragon (which has not survived)',
      'A footless bird of paradise and Arctic narwhal tusks',
      'A two-metre hare and an egg laid by a woman',
      'The Vegetable Lamb of Tartary bearing lambs as fruit',
    ],
    correct: 0,
    explain:
      'While amassing thousands of real specimens, Aldrovandi also described a “hermaphroditic human monster with eagle’s legs” and was reputed to have kept a dragon.',
  },
  {
    q: 'What did the famed “Vegetable Lamb of Tartary” (Barometz) displayed in Ole Worm’s Museum Wormianum actually turn out to be?',
    options: [
      'A mummified lamb brought by merchants from Central Asia',
      'The peculiarly shaped, woolly rhizome of an Asian fern with shoots mimicking a head, ears, and legs',
      'A branch of red coral mounted in gold by Copenhagen goldsmiths',
      'A carved section of narwhal tusk sold as a unicorn horn',
    ],
    correct: 1,
    explain:
      'Long thought to be a plant-animal hybrid bearing lambs as fruit, the Tartarian Lamb was actually the woolly rhizome of the fern Cibotium barometz.',
  },
  {
    q: 'Which unusual inventions and curiosities could visitors view in Rome’s Museum Kircherianum led by Jesuit polymath Athanasius Kircher?',
    options: [
      'A vomiting eagle, a perpetual-motion contraption, an endless screw, and medical oddities',
      'A Polish plait, a two-metre hare skeleton, and tournament armour',
      'Exclusively classical sculptures arranged in chronological period rooms',
      'Living human exhibits paired with a complimentary glass of aqua vitae',
    ],
    correct: 0,
    explain:
      'Rome’s Museum Kircherianum dazzled visitors with its vomiting eagle, perpetual-motion device, endless screw, and array of medical curiosities.',
  },
  {
    q: 'What stark and unconventional features set Tsar Peter the Great’s St Petersburg Kunstkamera apart from other European cabinets?',
    options: [
      'Preserved heads of the Empress’s lovers, “living exhibits” in the halls, and a free glass of aqua vitae for every visitor',
      '1,250 paintings marked with asterisks in Vienna’s Belvedere Palace',
      'A legal export ban on masterpieces issued in 1602',
      'Exclusively astronomical instruments and Galileo’s telescopes',
    ],
    correct: 0,
    explain:
      'Peter I’s Kunstkamera was notorious for preserved heads in jars and “living exhibits” walking the halls; to entice hesitant subjects, the Tsar offered every guest a glass of aqua vitae.',
  },
  {
    q: 'Which 17th-century Danish physician and rationalist proved scientifically that unicorns never existed, despite the steep price of their “horns”?',
    options: [
      'Ole Worm (Olaus Wormius)',
      'Pierre Borel',
      'Adriaen Backer',
      'La Font de Saint-Yenne',
    ],
    correct: 0,
    explain:
      'Ole Worm (Olaus Wormius) dismantled the unicorn myth by demonstrating that prized medicinal “unicorn horns” were actually the tusks of the Arctic narwhal.',
  },
  {
    q: 'Which objects formed the standard, almost obligatory staples of early cabinets of curiosities?',
    options: [
      'Stuffed crocodiles, ceiling-hung exotic fish and sea turtles, preserved conjoined specimens, and bezoars',
      'Exclusively oil portraits of monarchs with no natural-history specimens',
      'Modern light installations and marble sculptures arranged alphabetically',
      'Daguerreotype albums and printed railway maps',
    ],
    correct: 0,
    explain:
      'Alongside singular prodigies, early cabinets routinely featured stuffed crocodiles, ceiling-hung exotic fish and turtles, preserved conjoined specimens, bezoars, and distant exotica.',
  },
  {
    q: 'Which Renaissance monarch sought to “rival the Almighty” by encompassing the entire world in a microcosm at Prague Castle?',
    options: [
      'Emperor Rudolf II of Habsburg (1576–1612)',
      'King Augustus II the Strong in Dresden',
      'King Christian IV of Denmark',
      'King Frederick II of Prussia at Sanssouci',
    ],
    correct: 0,
    explain:
      'Emperor Rudolf II conceived his Prague Kunstkammer as a symbolic microcosm asserting the ruler’s dominion over all creation as a “second God”.',
  },
  {
    q: 'To which of the five classical Kunstkammer categories did unicorn horns, bezoar stones, and red corals belong?',
    options: ['Artificialia', 'Scientificalia', 'Mirabilia', 'Instrumentalia'],
    correct: 2,
    explain:
      'Mirabilia comprised wondrous objects—often credited with miraculous healing or protective powers—such as unicorn horns, bezoars, and corals.',
  },
  {
    q: 'What landmark event took place on 24 October 1602 in Florence under the Grand Duke of Tuscany?',
    options: [
      'The free picture gallery at the Belvedere opened to the public',
      'The export of major paintings from Florence was outlawed, launching the idea of “richesse collective”',
      'The world’s first auction catalogue of Titian’s paintings was printed',
      'Construction of the Louvre’s Grande Galerie was completed',
    ],
    correct: 1,
    explain:
      'The 24 October 1602 decree and its protected-masterworks register inaugurated modern heritage protection based on collective public wealth.',
  },
  {
    q: 'What revolutionary exhibition principle did Alexandre Lenoir introduce at the Musée des Monuments Français (opened in 1796)?',
    options: [
      'Hanging paintings strictly by frame dimensions and background colour',
      'Chronological period rooms, each evoking the atmosphere of a successive century of French sculpture',
      'Marking every masterpiece with a gold star after the Viennese Belvedere model',
      'Mixing church sculptures with taxidermied exotic animals',
    ],
    correct: 1,
    explain:
      'Alexandre Lenoir created a chronological museum at the Petits-Augustins convent (active until Louis XVIII’s 1816 decree), tailoring each hall to the spirit of its century.',
  },
];

export function getMuseumContent(lang: Language) {
  if (lang === 'en') {
    return {
      kpiSlides: KPI_SLIDES_EN,
      paradigmStages: PARADIGM_STAGES_EN,
      earlyCabinets: EARLY_CABINETS_EN,
      timelineEvents: TIMELINE_EVENTS_EN,
      curiosityDossiers: CURIOSITY_DOSSIERS_EN,
      commonCabinetElements: COMMON_CABINET_ELEMENTS_EN,
      categoryMeta: CATEGORY_META_EN,
      specimens: SPECIMENS_EN,
      comparisonRows: COMPARISON_ROWS_EN,
      nationalModels: NATIONAL_MODELS_EN,
      archivePlates: ARCHIVE_PLATES_EN,
      glossaryTerms: GLOSSARY_TERMS_EN,
      quizQuestions: QUIZ_QUESTIONS_EN,
    };
  }
  return {
    kpiSlides: KPI_SLIDES,
    paradigmStages: PARADIGM_STAGES,
    earlyCabinets: EARLY_CABINETS,
    timelineEvents: TIMELINE_EVENTS,
    curiosityDossiers: CURIOSITY_DOSSIERS,
    commonCabinetElements: COMMON_CABINET_ELEMENTS,
    categoryMeta: CATEGORY_META,
    specimens: SPECIMENS,
    comparisonRows: COMPARISON_ROWS,
    nationalModels: NATIONAL_MODELS,
    archivePlates: ARCHIVE_PLATES,
    glossaryTerms: GLOSSARY_TERMS,
    quizQuestions: QUIZ_QUESTIONS,
  };
}
