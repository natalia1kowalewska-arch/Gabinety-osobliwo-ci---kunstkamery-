import { ARTWORKS, type ArtworkRecord } from './artworks';
import type { Language } from '../context/LanguageContext';

type LocalizedArtworkFields = Pick<
  ArtworkRecord,
  'title' | 'meta' | 'source' | 'desc'
>;

export const ARTWORKS_EN: Record<string, LocalizedArtworkFields> = {
  peter_formalin: {
    title: 'Anatomical and teratological wet specimens in glass jars',
    meta: '18th c. · Teratological collection (tradition of the St Petersburg Kunstkamera)',
    source: 'Anatomical & teratological collections · Public Domain / Wikimedia Commons',
    desc: 'Glass jars containing wet-preserved human conjoined twins and rare congenital anomalies. In Tsar Peter the Great’s St Petersburg Kunstkamera, such collections—partially acquired from the Dutch anatomist Frederik Ruysch—bridged emerging embryology and medicine with the Baroque fascination for “errors of nature”.',
  },
  two_headed_calf: {
    title: 'Preserved conjoined specimen: taxidermied two-headed calf',
    meta: '18th c. · Historical taxidermy mount',
    source: 'Musée Fragonard, Maisons-Alfort · Wikimedia Commons',
    desc: 'A taxidermied bicephalic calf exemplifies the preserved conjoined anomalies that ranked among the most widespread—and arresting—curiosities in early modern cabinets, inspiring both awe and comparative anatomical enquiry.',
  },
  ferdinand_coin: {
    title: 'Habsburg silver thaler of Ferdinand II (1626)',
    meta: '1626 · Silver; obverse with laureate bust in ruff, reverse with double-headed eagle',
    source: 'Numismatic heritage of the House of Habsburg · Wikimedia Commons',
    desc: 'A silver portrait thaler bearing the laureate ruler in a Renaissance ruff and the imperial arms on the reverse. Habsburg coinage and classical medals formed the bedrock of the earliest cabinets of curiosities—from Ferdinand I’s Viennese treasury (1553) to Ambras Castle and Prague Castle.',
  },
  horned_hare: {
    title: 'Zoological curiosities: horned and giant hares in 17th-century iconography',
    meta: '1655 · Jan Jonston, “Historiae naturalis de quadrupedibus” (copperplate engraving)',
    source: 'Historical natural-history library collections · Public Domain / Wikimedia Commons',
    desc: 'A 17th-century plate from Jan Jonston’s natural history depicting anomalous hares, including the storied Lepus cornutus. It captures the Renaissance and Baroque Wunderkammer appetite—epitomised by Archduke Ferdinand II’s cabinet at Ambras Castle—for extraordinary zoological specimens.',
  },
  kunstkammer_egg: {
    title: 'Mounted exotic eggs in gilt-silver Kunstkammer settings',
    meta: '16th–17th c. · Princely Kunstkammer curiosities',
    source: 'Landesmuseum Württemberg, Stuttgart (Germany) · Wikimedia Commons',
    desc: 'In early modern Kunstkammern, rare eggs—whether ostrich eggs or alleged prodigies such as the egg supposedly laid by a woman at Ambras Castle—were mounted in sumptuous goldsmith’s work and displayed alongside jewels and relics.',
  },
  plica_polonica: {
    title: 'Polish plait (Plica polonica) — historical museum specimen',
    meta: 'Medical-ethnographic specimen · Central Medical Library in Warsaw',
    source:
      'Central Medical Library in Warsaw · Photo: Adrian Grycuk (CC BY-SA 3.0 PL, Wikimedia Commons)',
    desc: 'Known across Europe as Plica polonica, the Polish plait was regarded in early modern times as a startling and unsettling anomaly of the human body. Exceptionally large examples entered princely Kunstkammern, including Archduke Ferdinand II’s cabinet at Ambras Castle.',
  },
  aldrovandi_monster: {
    title: 'Ulisse Aldrovandi — “Monstrorum Historia” (hybrids and human prodigies)',
    meta: '1642 · Woodcut, Bologna (printed by Nicola Tebaldini)',
    source: 'University of Bologna Library · Public Domain / Wikimedia Commons',
    desc: 'A plate from Ulisse Aldrovandi’s monumental treatise “Monstrorum Historia”. Alongside rigorous botanical and zoological observations, the Bolognese professor recorded reports of hybrid beings, including a “hermaphroditic human monster with eagle’s legs”.',
  },
  aldrovandi_dragon: {
    title: 'Ulisse Aldrovandi — “Serpentum, et draconum historiae” (the Bolognese dragon)',
    meta: '1640 · Natural-history woodcut, Bologna',
    source: 'Biodiversity Heritage Library · Public Domain / Wikimedia Commons',
    desc: 'A woodcut from Aldrovandi’s treatise on serpents and dragons. According to 16th-century accounts, his Bolognese cabinet housed a dragon captured near Bologna in 1572—though none of these mythical specimens has survived to the present day.',
  },
  kircher_vomiting_eagle: {
    title:
      'Athanasius Kircher — The “Vomiting Eagle” (Fig. IX, hydraulic-mechanical automaton)',
    meta: '17th c. · Copperplate engraving (Fig. IX) · Roman Museum Kircherianum',
    source: 'Engraving from Athanasius Kircher’s treatise · Lecture archive',
    desc: 'Historical engraving (Fig. IX) depicting a crowned double-headed eagle mounted on a pedestal with vertical graduated tubes suspended from both beaks—the celebrated hydraulic-mechanical showpiece of Rome’s Museum Kircherianum known as the “vomiting eagle”.',
  },
  kircher_medical_automaton: {
    title:
      'Athanasius Kircher — Hydraulic Organ Automaton with Articulated Skeleton',
    meta: '1650 · Copperplate engraving from “Musurgia Universalis” · Museum Kircherianum',
    source: 'Engraving from Athanasius Kircher’s treatise · Lecture archive',
    desc: 'Seventeenth-century engraving capturing the Baroque interplay of mechanics, acoustics, and anatomical curiosities in Athanasius Kircher’s circle: a waterwheel-driven pinned cylinder operates organ pipes, hammering smiths, and an articulated skeleton raising its arms.',
  },
  kircher_museum: {
    title: 'Interior of the Roman Museum Kircherianum (Collegio Romano)',
    meta: '1678 · Copperplate engraving from Giorgio de Sepi’s catalogue, Amsterdam',
    source: 'Wellcome Collection, London · Public Domain / Wikimedia Commons',
    desc: 'A celebrated engraving showing the Jesuit polymath Athanasius Kircher’s gallery at the Collegio Romano—filled with obelisks, optical and acoustic instruments, medical curiosities, and ingenious hydraulic-mechanical displays.',
  },
  kircher_magnes: {
    title: 'Athanasius Kircher — “Magnes sive de arte magnetica” (machines & perpetual motion)',
    meta: '1641–1654 · Copperplate engraving, Rome',
    source: 'Rare scientific book collections · Public Domain / Wikimedia Commons',
    desc: 'An engraving from Kircher’s treatise on magnetism and hidden natural forces. The Roman Museum Kircherianum exhibited perpetual-motion-style contraptions, an endless screw, and theatrical Baroque automata.',
  },
  stuffed_crocodile: {
    title: 'Stuffed crocodile (“Drac de na Coca”) — emblem of the early Wunderkammer',
    meta: '17th c. · Historical taxidermied Nile crocodile',
    source: 'Museu d’Art Sacre de Mallorca, Palma de Mallorca (Spain) · Wikimedia Commons',
    desc: 'An authentic 17th-century taxidermied crocodile preserved in Mallorca. Suspended from the ceiling, stuffed crocodiles became the unmistakable hallmark of European cabinets of curiosities—from Ferrante Imperato’s gallery in Naples to learned apothecaries.',
  },
  pufferfish_museum: {
    title: 'Exotic porcupinefish (Diodon hystrix)',
    meta: 'Natural-history specimen · Historical zoological mount',
    source: 'Zoological and natural-history museum collections · Wikimedia Commons',
    desc: 'Dried porcupinefish and pufferfish (Diodon hystrix), sawfish rostra, and sea-turtle carapaces were routinely hung from the ceilings of early Wunderkammern, conjuring an underwater realm beside tropical shells and red coral.',
  },
  remps: {
    title: 'Domenico Remps — Cabinet of Curiosities (Scarabattolo)',
    meta: 'c. 1690 · Oil on canvas',
    source: 'Opificio delle Pietre Dure, Florence',
    desc: 'A celebrated trompe-l’œil painting of a wooden cabinet of wonders with glazed doors ajar. Its shelves and wings juxtapose naturalia (red coral, shells, a human skull, insects), artificialia (miniature landscapes, medals, cameos), and scientific instruments (a globe, pocket watch, and magnifying glass).',
  },
  salle_saisons: {
    title: 'Hubert Robert — The Hall of the Seasons at the Louvre (La Salle des Saisons)',
    meta: 'c. 1802–1803 · Oil on canvas',
    source: 'Musée du Louvre, Paris',
    desc: 'A view of the classical sculpture gallery in the post-revolutionary Louvre. Antiquities once confined to royal apartments here become a civic space where citizens encounter art and history.',
  },
  berry: {
    title: 'The Limbourg Brothers — Celebrated Illuminated Book of Hours Commissioned by the Duc de Berry',
    meta: 'c. 1412–1416 · Illuminated manuscript',
    source: 'Musée Condé, Chantilly',
    desc: 'In the late 14th century, King Charles V the Wise of France and his brother Jean, Duc de Berry, set aside dedicated rooms—cabinets—within their castles to house precious metalwork, illuminated manuscripts, relics, and rare gemstones.',
  },
  francken: {
    title: 'Frans Francken II — A Collector’s Cabinet of Art and Curiosities',
    meta: '1636 · Oil on panel',
    source: 'Kunsthistorisches Museum, Vienna',
    desc: 'A quintessential portrait of a 17th-century Antwerp collector’s chamber. Exotic shells, ancient coins, Chinese porcelain, and miniatures are arrayed across the foreground table, while paintings, reliefs, a dried seahorse, and a pufferfish adorn the walls.',
  },
  wormianum: {
    title: 'Frontispiece of “Musei Wormiani Historia”',
    meta: '1655 · Copperplate engraving, Leiden (Officina Elzeviriana)',
    source: 'Collection of Ole Worm, Copenhagen',
    desc: 'The most iconic visual record of a 17th-century Wunderkammer. Danish physician, rationalist, and antiquarian Ole Worm (1588–1654) arranged labelled shelves of minerals, shells, roots, Greenlandic garments, and skulls—while scientifically debunking the myth of the unicorn.',
  },
  louvre_robert: {
    title: 'Hubert Robert — Project for the Lighting of the Grande Galerie of the Louvre',
    meta: '1796 · Oil on canvas',
    source: 'Musée du Louvre, Paris',
    desc: 'A vision of the modern public museum illuminated by overhead skylights. Opened to the public in 1793 (later the Musée Napoléon), the Louvre set the template for an institution where former royal collections serve public education and copyists.',
  },
  prehistory_fossil: {
    title: 'Pyritised fossil shell — echo of the earliest human collections',
    meta: 'Geology / Palaeontology · Comparative specimen',
    source: 'Hyena Cave (Grotte de l’Hyène) at Arcy-sur-Cure (c. 80,000 years ago)',
    desc: 'In the Hyena Cave at Arcy-sur-Cure, France, archaeologists uncovered clusters of non-utilitarian pebbles, fossilised shells, and glittering iron pyrite dating back tens of thousands of years—the oldest known trace of collecting driven by pure aesthetic wonder.',
  },
  vertumnus: {
    title: 'Giuseppe Arcimboldo — Emperor Rudolf II as Vertumnus',
    meta: '1590–1591 · Oil on panel',
    source: 'Skokloster Castle, Sweden',
    desc: 'An allegorical portrait of Emperor Rudolf II composed of fruits, vegetables, and blossoms from every season. It embodies the ambition of his Prague Kunstkammer: the monarch as a “second God” exercising symbolic dominion over all nature by gathering a microcosm.',
  },
  ambras: {
    title: 'Archduke Ferdinand II’s Kunstkammer at Ambras Castle',
    meta: 'Innsbruck · Inventory of 1596',
    source: 'Schloss Ambras / Kunsthistorisches Museum',
    desc: 'One of Europe’s oldest surviving Kunstkammern (alongside Ferdinand I’s 1553 Viennese collection). Ferdinand II’s cabinet featured portraits of human marvels, a two-metre stuffed hare skeleton, an egg supposedly laid by a woman, and an extraordinarily large Polish plait.',
  },
  aldrovandi: {
    title: 'Ulisse Aldrovandi (1522–1605) — Father of Natural History',
    meta: 'Engraved portrait · Wellcome Collection',
    source: 'Wellcome Collection, London',
    desc: 'The first professor of natural sciences at the University of Bologna. He amassed around 7,000 specimens and founded Bologna’s botanical garden, yet alongside empirical scholarship his “Monstrorum historia” still documented dragons and a “hermaphroditic human monster with eagle’s legs”.',
  },
  kunstkamera_spb: {
    title: 'Tsar Peter the Great’s Kunstkamera in St Petersburg',
    meta: '1719–1727 · Russia’s first public museum',
    source: 'Peter the Great Museum of Anthropology and Ethnography, St Petersburg',
    desc: 'Founded by Peter the Great—incorporating anatomical preparations purchased from Frederik Ruysch—the Kunstkamera was notorious for its jarring wet specimens and “living exhibits”. To overcome public dread and encourage visits, the Tsar offered every visitor a complimentary glass of aqua vitae.',
  },
  belvedere: {
    title: 'Upper Belvedere Palace in Vienna — Imperial Picture Gallery',
    meta: '1780 · Opened to the public by Empress Maria Theresa',
    source: 'Upper Belvedere, Vienna',
    desc: 'A landmark programme displaying 1,250 paintings arranged systematically by school and chronology. Admission was free every other day, and top masterpieces were marked with an asterisk—heralding modern museum tourism.',
  },
  lenoir_hall: {
    title: 'Jean-Lubin Vauzelle — Musée des Monuments Français',
    meta: '1804 · Introductory Hall of Alexandre Lenoir’s museum',
    source: 'Musée Carnavalet, Paris',
    desc: 'Opened on 1 September 1796 in the former Petits-Augustins convent, the museum rescued sculptures and tombs from revolutionary destruction. Alexandre Lenoir pioneered chronological period rooms, each evoking the mood of a single century.',
  },
  lenoir_portrait: {
    title: 'Pierre-Maximilien Delafontaine — Portrait of Alexandre Lenoir',
    meta: '1799 · Oil on canvas',
    source: 'Palace of Versailles',
    desc: 'Alexandre Lenoir (1761–1839), conservator of French monuments, spent three decades shaping a chronological museum of national history until Louis XVIII’s 1816 decree ordered the monuments returned to churches.',
  },
  nautilus: {
    title: 'Gilt-silver mounted nautilus cup (Nautilus pompilius)',
    meta: 'Joachim Hiller, c. 1600 · Nautilus shell, silver-gilt, amethyst',
    source: 'Rijksmuseum, Amsterdam · Naturalia / Artificialia',
    desc: 'The quintessential dialogue between nature and artifice in a Renaissance Kunstkammer: the perfect logarithmic spiral of an exotic nautilus shell mounted by a goldsmith as a fanciful ostrich.',
  },
  fossil_oyster: {
    title: 'Fossilised Gryphaea shell (“Devil’s toenail”)',
    meta: 'Palaeontological specimen (Jurassic) · Portable Antiquities Scheme',
    source: 'Naturalia — stones of enigmatic form',
    desc: 'Fossils provoked fierce debate in early cabinets: scholars variously read them as “sports of nature” (lusus naturae) or relics of the Biblical Flood before geology recognised them as the remains of extinct organisms.',
  },
  roman_coin: {
    title: 'Roman sestertius of Emperor Marcus Aurelius (162–163 CE)',
    meta: 'Bronze · Classical numismatics',
    source: 'Salisbury Museum · Circle of Hubert Goltz',
    desc: 'Classical coins and medals lay at the heart of the earliest humanist collections—exemplified by the Flemish scholar-traveller Hubert Goltz, author of “Medallions of the Roman Emperors”.',
  },
  flora: {
    title: 'Titian — Flora',
    meta: 'c. 1515 · Oil on canvas',
    source: 'Uffizi Gallery, Florence',
    desc: 'Renaissance painting gradually detached itself from mixed cabinets of curiosities. By the 17th century, aristocratic picture galleries (pinacothecae) commanded greater prestige than the rarest zoological marvels.',
  },
  ming_porcelain: {
    title: 'Blue-and-white porcelain vase of the Ming dynasty',
    meta: 'Jingdezhen, 1403–1424 · Underglaze cobalt porcelain',
    source: 'Shanghai Museum · Exotica',
    desc: 'Long before Europe discovered the secret of hard-paste porcelain at Meissen in the 18th century, Chinese vessels imported by trading companies were prized as “white gold” and treasured in royal cabinets.',
  },
  bird_paradise: {
    title: 'Skin of a Greater Bird-of-Paradise (Paradisaea apoda)',
    meta: 'c. 1550 · Watercolour and gouache on paper',
    source: 'Exotica — the legend of the “footless bird of paradise”',
    desc: 'Moluccan traders sold Europeans prepared bird-of-paradise skins with the legs removed. This fostered a lasting Renaissance legend that the birds never landed, gliding perpetually in mid-air on morning dew.',
  },
  unicorn_tusk: {
    title: '“Unicorn horn” (Ainkhürn) — 243-centimetre narwhal tusk',
    meta: '16th c. · Gift of King Sigismund II Augustus to Emperor Ferdinand I (1540)',
    source: 'Imperial Treasury (Weltliche Schatzkammer), Kunsthistorisches Museum, Vienna · Mirabilia',
    desc: 'One of the Habsburg dynasty’s most revered heirlooms, declared inalienable family property. Only in the 17th century did Ole Worm prove, by examining Arctic skulls, that it was the spiralled tusk of a marine mammal—the narwhal.',
  },
  barometz: {
    title: 'The Vegetable Lamb of Tartary (Barometz / Agnus Scythicus)',
    meta: 'Historical botanical illustration · H. Lee (1887)',
    source: 'Mirabilia · Celebrated exhibit of Ole Worm’s Museum Wormianum, Copenhagen',
    desc: 'A fabled plant-animal hybrid of Central Asia thought to bear living lambs as fruit. In reality it was the peculiarly shaped, woolly rhizome of an Asian fern (Cibotium barometz) whose shoots resembled a head, ears, and legs.',
  },
  bezoar: {
    title: 'Bezoar stone in a gold mount set with emeralds and rubies',
    meta: 'Spain, third quarter of the 16th c. · Bezoar, gold, gemstones',
    source: 'Kunstkammer, Kunsthistorisches Museum, Vienna · Mirabilia',
    desc: 'A hardened gastric concretion from wild goats or llamas. Worth more than its weight in gold in the 16th and 17th centuries, it was revered as a miraculous antidote protecting monarchs from poison when dipped into a wine goblet.',
  },
  armillary: {
    title: 'Armillary sphere (Giovanni Paolo Ferreri)',
    meta: 'Rome, 1600 · Engraved brass',
    source: 'Rijksmuseum Boerhaave, Leiden · Scientificalia',
    desc: 'A precision astronomical model of the celestial sphere. In Baroque cabinets, globes, armillary spheres, and mechanical clocks demonstrated the mathematical harmony of the cosmos and the reach of human reason.',
  },
  telescope: {
    title: 'Galileo’s telescopes',
    meta: '1609–1610 · Wood, leather, paper, copper, lenses',
    source: 'Museo Galileo, Florence · Scientificalia',
    desc: 'Optical instruments that ushered in empirical astronomy. The presence of telescopes, microscopes, and mechanical devices (as in the Museum Kircherianum) steadily transformed cabinets of curiosities into scientific laboratories.',
  },
  ruysch: {
    title: 'Adriaen Backer — The Anatomy Lesson of Professor Frederik Ruysch',
    meta: '1670 · Oil on canvas (168 × 244 cm)',
    source: 'Amsterdam Museum, Amsterdam',
    desc: 'The celebrated anatomist who perfected a secret injection technique for preserving anatomical specimens. Unlike Rembrandt’s stark realism in “The Anatomy Lesson of Dr. Nicolaes Tulp”, Backer idealises the cadaver to extol Ruysch’s art of preservation.',
  },
  erasmus: {
    title: 'Hans Holbein the Younger — Portrait of Erasmus of Rotterdam',
    meta: '1523 · Oil and tempera on panel',
    source: 'National Gallery, London',
    desc: 'An emblem of Renaissance humanism and learned collecting. It was within the circle of humanists, physicians, and travellers that the first collection catalogues, cabinet travelogues, and the curiosity market emerged.',
  },
  velazquez: {
    title: 'Diego Velázquez — The Triumph of Bacchus (The Drinkers / Los Borrachos)',
    meta: '1628–1629 · Oil on canvas',
    source: 'Museo del Prado, Madrid',
    desc: 'Velázquez’s Italian buying mission for King Philip IV of Spain marks a decisive turning point: great painting overtakes the stuffed crocodile of the Wunderkammer as the supreme prize of princely collecting.',
  },
  kircher: {
    title: 'Cornelis Bloemaert (attr.) — Portrait of Athanasius Kircher',
    meta: '1664 · Copperplate engraving, Rome',
    source: 'Rome, 1664 · Portrait of the founder of the Museum Kircherianum',
    desc: 'Jesuit polymath, inventor, and founder of Rome’s Museum Kircherianum. His cabinet united musical instruments, perpetual-motion contraptions, an endless screw, medical oddities, and wonders such as the “vomiting eagle”.',
  },
  imperato: {
    title: 'Ferrante Imperato — “Dell’Historia Naturale” (The Naples Cabinet)',
    meta: '1599 · Earliest known illustration of a natural-history cabinet',
    source: 'Naples, 1599 · Public Domain',
    desc: 'The first printed depiction of a natural-history Wunderkammer: above shelves lined with herbaria and mineral drawers hangs the iconic stuffed crocodile, while the proprietor guides astonished visitors.',
  },
  hermitage: {
    title: 'The Winter Palace and Catherine the Great’s Imperial Hermitage',
    meta: '18th c. · Opened to the public in 1866',
    source: 'State Hermitage Museum, St Petersburg',
    desc: 'Empress Catherine II triumphed in the 18th-century collecting “arms race”, purchasing entire European collections wholesale: Crozat (France), Walpole (Britain), Count Brühl (Saxony), and Tronchin (Switzerland).',
  },
  uffizi: {
    title: 'Johann Zoffany — The Tribuna of the Uffizi in Florence',
    meta: '1772–1778 · Oil on canvas',
    source: 'Royal Collection, Windsor · Italian model after K. Pomian',
    desc: 'Krzysztof Pomian called Italy the “chosen land” of collectors. As early as 24 October 1602, the Grand Duke of Tuscany banned the export of major paintings from Florence, defining art as the city’s collective heritage (richesse collective).',
  },
  met: {
    title: 'The Metropolitan Museum of Art, New York',
    meta: 'Founded 1870 · Fifth Avenue façade',
    source: 'New York, USA · American model after K. Pomian',
    desc: 'In the United States, the private collector is widely viewed as a civic benefactor and builder of the social fabric whose treasures ultimately enrich public foundations and museums.',
  },
  sybilla: {
    title: 'Temple of the Sibyl at Puławy — Poland’s first museum',
    meta: '1801 · Founded by Princess Izabela Czartoryska',
    source: 'Puławy, Poland · First museum on Polish soil',
    desc: 'During the Partitions of Poland, private collectors (starting with Izabela Czartoryska at Puławy, followed by the Czartoryski Museum, Kórnik, and Wilanów) assumed the role of an ark of national memory under the motto “The Past to the Future”.',
  },
};

export function getLocalizedArtwork(
  artworkId: string,
  lang: Language
): ArtworkRecord | undefined {
  const base = ARTWORKS[artworkId];
  if (!base) return undefined;
  if (lang === 'pl') return base;
  const en = ARTWORKS_EN[artworkId];
  if (!en) return base;
  return {
    ...base,
    ...en,
  };
}
