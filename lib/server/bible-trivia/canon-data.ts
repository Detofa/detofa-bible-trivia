/**
 * Shared biblical book metadata for general Bible trivia.
 * Uses the widely shared 66-book order (common across many Christian traditions)
 * so questions are not Catholic-specific.
 */

export type BibleSection =
  | "law"
  | "history"
  | "wisdom"
  | "majorProphet"
  | "minorProphet"
  | "gospel"
  | "acts"
  | "pauline"
  | "generalEpistle"
  | "revelation";

export type Testament = "ot" | "nt";

export type CanonBook = {
  key: string;
  chapters: number;
  testament: Testament;
  section: BibleSection;
};

/** Ordered 66-book Bible (shared OT+NT corpus). */
export const BIBLE_CANON: CanonBook[] = [
  { key: "Genesis", chapters: 50, testament: "ot", section: "law" },
  { key: "Exodus", chapters: 40, testament: "ot", section: "law" },
  { key: "Leviticus", chapters: 27, testament: "ot", section: "law" },
  { key: "Numbers", chapters: 36, testament: "ot", section: "law" },
  { key: "Deuteronomy", chapters: 34, testament: "ot", section: "law" },
  { key: "Joshua", chapters: 24, testament: "ot", section: "history" },
  { key: "Judges", chapters: 21, testament: "ot", section: "history" },
  { key: "Ruth", chapters: 4, testament: "ot", section: "history" },
  { key: "1 Samuel", chapters: 31, testament: "ot", section: "history" },
  { key: "2 Samuel", chapters: 24, testament: "ot", section: "history" },
  { key: "1 Kings", chapters: 22, testament: "ot", section: "history" },
  { key: "2 Kings", chapters: 25, testament: "ot", section: "history" },
  { key: "1 Chronicles", chapters: 29, testament: "ot", section: "history" },
  { key: "2 Chronicles", chapters: 36, testament: "ot", section: "history" },
  { key: "Ezra", chapters: 10, testament: "ot", section: "history" },
  { key: "Nehemiah", chapters: 13, testament: "ot", section: "history" },
  { key: "Esther", chapters: 10, testament: "ot", section: "history" },
  { key: "Job", chapters: 42, testament: "ot", section: "wisdom" },
  { key: "Psalms", chapters: 150, testament: "ot", section: "wisdom" },
  { key: "Proverbs", chapters: 31, testament: "ot", section: "wisdom" },
  { key: "Ecclesiastes", chapters: 12, testament: "ot", section: "wisdom" },
  { key: "Song of Songs", chapters: 8, testament: "ot", section: "wisdom" },
  { key: "Isaiah", chapters: 66, testament: "ot", section: "majorProphet" },
  { key: "Jeremiah", chapters: 52, testament: "ot", section: "majorProphet" },
  { key: "Lamentations", chapters: 5, testament: "ot", section: "majorProphet" },
  { key: "Ezekiel", chapters: 48, testament: "ot", section: "majorProphet" },
  { key: "Daniel", chapters: 12, testament: "ot", section: "majorProphet" },
  { key: "Hosea", chapters: 14, testament: "ot", section: "minorProphet" },
  { key: "Joel", chapters: 3, testament: "ot", section: "minorProphet" },
  { key: "Amos", chapters: 9, testament: "ot", section: "minorProphet" },
  { key: "Obadiah", chapters: 1, testament: "ot", section: "minorProphet" },
  { key: "Jonah", chapters: 4, testament: "ot", section: "minorProphet" },
  { key: "Micah", chapters: 7, testament: "ot", section: "minorProphet" },
  { key: "Nahum", chapters: 3, testament: "ot", section: "minorProphet" },
  { key: "Habakkuk", chapters: 3, testament: "ot", section: "minorProphet" },
  { key: "Zephaniah", chapters: 3, testament: "ot", section: "minorProphet" },
  { key: "Haggai", chapters: 2, testament: "ot", section: "minorProphet" },
  { key: "Zechariah", chapters: 14, testament: "ot", section: "minorProphet" },
  { key: "Malachi", chapters: 4, testament: "ot", section: "minorProphet" },
  { key: "Matthew", chapters: 28, testament: "nt", section: "gospel" },
  { key: "Mark", chapters: 16, testament: "nt", section: "gospel" },
  { key: "Luke", chapters: 24, testament: "nt", section: "gospel" },
  { key: "John", chapters: 21, testament: "nt", section: "gospel" },
  { key: "Acts", chapters: 28, testament: "nt", section: "acts" },
  { key: "Romans", chapters: 16, testament: "nt", section: "pauline" },
  { key: "1 Corinthians", chapters: 16, testament: "nt", section: "pauline" },
  { key: "2 Corinthians", chapters: 13, testament: "nt", section: "pauline" },
  { key: "Galatians", chapters: 6, testament: "nt", section: "pauline" },
  { key: "Ephesians", chapters: 6, testament: "nt", section: "pauline" },
  { key: "Philippians", chapters: 4, testament: "nt", section: "pauline" },
  { key: "Colossians", chapters: 4, testament: "nt", section: "pauline" },
  { key: "1 Thessalonians", chapters: 5, testament: "nt", section: "pauline" },
  { key: "2 Thessalonians", chapters: 3, testament: "nt", section: "pauline" },
  { key: "1 Timothy", chapters: 6, testament: "nt", section: "pauline" },
  { key: "2 Timothy", chapters: 4, testament: "nt", section: "pauline" },
  { key: "Titus", chapters: 3, testament: "nt", section: "pauline" },
  { key: "Philemon", chapters: 1, testament: "nt", section: "pauline" },
  { key: "Hebrews", chapters: 13, testament: "nt", section: "generalEpistle" },
  { key: "James", chapters: 5, testament: "nt", section: "generalEpistle" },
  { key: "1 Peter", chapters: 5, testament: "nt", section: "generalEpistle" },
  { key: "2 Peter", chapters: 3, testament: "nt", section: "generalEpistle" },
  { key: "1 John", chapters: 5, testament: "nt", section: "generalEpistle" },
  { key: "2 John", chapters: 1, testament: "nt", section: "generalEpistle" },
  { key: "3 John", chapters: 1, testament: "nt", section: "generalEpistle" },
  { key: "Jude", chapters: 1, testament: "nt", section: "generalEpistle" },
  { key: "Revelation", chapters: 22, testament: "nt", section: "revelation" },
];

export type HardPerson = {
  key: string;
  names: { en: string; fr: string; sw: string };
  book: string;
  role: { en: string; fr: string; sw: string };
  detail: { en: string; fr: string; sw: string };
};

export const HARD_PEOPLE: HardPerson[] = [
  {
    key: "melchizedek",
    names: { en: "Melchizedek", fr: "Melchisédech", sw: "Melkizedeki" },
    book: "Genesis",
    role: { en: "king of Salem and priest", fr: "roi de Salem et prêtre", sw: "mfalme wa Salemu na kuhani" },
    detail: {
      en: "Brought out bread and wine and blessed Abram (Genesis 14).",
      fr: "Apporta le pain et le vin et bénit Abram (Genèse 14).",
      sw: "Alileta mkate na divai akambariki Abramu (Mwanzo 14).",
    },
  },
  {
    key: "jethro",
    names: { en: "Jethro", fr: "Jéthro", sw: "Yethro" },
    book: "Exodus",
    role: { en: "Moses’ Midianite father-in-law", fr: "beau-père madianite de Moïse", sw: "baba mkwe wa Musa wa Midiani" },
    detail: {
      en: "Advised Moses to appoint judges (Exodus 18).",
      fr: "Conseilla Moïse d’établir des juges (Exode 18).",
      sw: "Alimshauri Musa ateue waamuzi (Kutoka 18).",
    },
  },
  {
    key: "bezalel",
    names: { en: "Bezalel", fr: "Betsaléel", sw: "Besaleli" },
    book: "Exodus",
    role: { en: "chief craftsman of the tabernacle", fr: "artisan en chef du tabernacle", sw: "fundi mkuu wa hema takatifu" },
    detail: {
      en: "Filled with the Spirit for the sanctuary work (Exodus 31).",
      fr: "Rempli de l’Esprit pour l’œuvre du sanctuaire (Exode 31).",
      sw: "Amejazwa Roho kwa kazi ya patakatifu (Kutoka 31).",
    },
  },
  {
    key: "caleb",
    names: { en: "Caleb", fr: "Caleb", sw: "Kalebu" },
    book: "Numbers",
    role: { en: "faithful spy from Judah", fr: "espion fidèle de Juda", sw: "jasusi mwaminifu kutoka Yuda" },
    detail: {
      en: "With Joshua, urged Israel to trust God about Canaan (Numbers 13–14).",
      fr: "Avec Josué, exhorta Israël à faire confiance au sujet de Canaan (Nombres 13–14).",
      sw: "Pamoja na Yoshua, aliwahimiza Israeli kumtegemea Mungu kuhusu Kanaani (Hesabu 13–14).",
    },
  },
  {
    key: "deborah",
    names: { en: "Deborah", fr: "Débora", sw: "Debora" },
    book: "Judges",
    role: { en: "prophetess and judge of Israel", fr: "prophétesse et juge d’Israël", sw: "nabii mwanamke na mwamuzi wa Israeli" },
    detail: {
      en: "With Barak defeated Sisera (Judges 4–5).",
      fr: "Avec Barac, vainquit Sisera (Juges 4–5).",
      sw: "Pamoja na Baraka alimshinda Sisera (Waamuzi 4–5).",
    },
  },
  {
    key: "gideon",
    names: { en: "Gideon", fr: "Gédéon", sw: "Gideoni" },
    book: "Judges",
    role: { en: "judge who defeated Midian", fr: "juge qui vainquit Madian", sw: "mwamuzi aliyewashinda Wamidiani" },
    detail: {
      en: "Reduced his army to 300 at God’s command (Judges 7).",
      fr: "Réduisit son armée à 300 sur l’ordre de Dieu (Juges 7).",
      sw: "Alipunguza jeshi lake hadi 300 kwa amri ya Mungu (Waamuzi 7).",
    },
  },
  {
    key: "hannah",
    names: { en: "Hannah", fr: "Anne", sw: "Hana" },
    book: "1 Samuel",
    role: { en: "mother of Samuel", fr: "mère de Samuel", sw: "mama wa Samweli" },
    detail: {
      en: "Vowed her son to the Lord’s service at Shiloh (1 Samuel 1).",
      fr: "Voua son fils au service du Seigneur à Silo (1 Samuel 1).",
      sw: "Aliweka nadhiri ya mwana wake kwa huduma ya Bwana huko Shilo (1 Samweli 1).",
    },
  },
  {
    key: "nathan",
    names: { en: "Nathan", fr: "Nathan", sw: "Nathani" },
    book: "2 Samuel",
    role: { en: "prophet who confronted David", fr: "prophète qui confronta David", sw: "nabii aliyemkabili Daudi" },
    detail: {
      en: "Told the parable of the rich man and the ewe lamb (2 Samuel 12).",
      fr: "Raconta la parabole du riche et de la brebis (2 Samuel 12).",
      sw: "Alisimulia mfano wa tajiri na mwanakondoo (2 Samweli 12).",
    },
  },
  {
    key: "jehoshaphat",
    names: { en: "Jehoshaphat", fr: "Josaphat", sw: "Yehoshafati" },
    book: "2 Chronicles",
    role: { en: "king of Judah who sought the Lord", fr: "roi de Juda qui chercha le Seigneur", sw: "mfalme wa Yuda aliyemtafuta Bwana" },
    detail: {
      en: "Sent teachers of the Law through Judah (2 Chronicles 17).",
      fr: "Envoya des docteurs de la Loi à travers Juda (2 Chroniques 17).",
      sw: "Alituma waalimu wa Sheria katika Yuda (2 Mambo ya Nyakati 17).",
    },
  },
  {
    key: "ezra-scribe",
    names: { en: "Ezra", fr: "Esdras", sw: "Ezra" },
    book: "Ezra",
    role: { en: "priest and scribe", fr: "prêtre et scribe", sw: "kuhani na mwandishi" },
    detail: {
      en: "Led a return and taught the Law in Jerusalem (Ezra 7).",
      fr: "Conduisit un retour et enseigna la Loi à Jérusalem (Esdras 7).",
      sw: "Aliongoza kurudi na kufundisha Sheria Yerusalemu (Ezra 7).",
    },
  },
  {
    key: "nehemiah",
    names: { en: "Nehemiah", fr: "Néhémie", sw: "Nehemia" },
    book: "Nehemiah",
    role: { en: "cupbearer who rebuilt Jerusalem’s walls", fr: "échanson qui reconstruisit les murs", sw: "mnyweshaji aliyejenga kuta za Yerusalemu" },
    detail: {
      en: "Organized the wall rebuilding despite opposition (Nehemiah 2–6).",
      fr: "Organisa la reconstruction malgré l’opposition (Néhémie 2–6).",
      sw: "Alipanga ujenzi wa ukuta licha ya upinzani (Nehemia 2–6).",
    },
  },
  {
    key: "job",
    names: { en: "Job", fr: "Job", sw: "Ayubu" },
    book: "Job",
    role: { en: "blameless sufferer of Uz", fr: "juste souffrant du pays d’Ouç", sw: "mwenye dhiki asiye na lawama wa Utsi" },
    detail: {
      en: "Refused to curse God amid catastrophic loss (Job 1–2).",
      fr: "Refusa de maudire Dieu au milieu du désastre (Job 1–2).",
      sw: "Alikataa kumtukana Mungu katikati ya majanga (Ayubu 1–2).",
    },
  },
  {
    key: "hezekiah",
    names: { en: "Hezekiah", fr: "Ézéchias", sw: "Hezekia" },
    book: "2 Kings",
    role: { en: "reforming king of Judah", fr: "roi réformateur de Juda", sw: "mfalme mrekebishaji wa Yuda" },
    detail: {
      en: "Trusted God when Assyria besieged Jerusalem (2 Kings 18–19).",
      fr: "Fit confiance à Dieu lors du siège assyrien (2 Rois 18–19).",
      sw: "Alimtegemea Mungu Ashuru ilipozingira Yerusalemu (2 Wafalme 18–19).",
    },
  },
  {
    key: "josiah",
    names: { en: "Josiah", fr: "Josias", sw: "Yosia" },
    book: "2 Kings",
    role: { en: "king who found the Book of the Law", fr: "roi qui trouva le livre de la Loi", sw: "mfalme aliyekuta Kitabu cha Sheria" },
    detail: {
      en: "Renewed the covenant after Hilkiah found the scroll (2 Kings 22–23).",
      fr: "Renouvela l’alliance après la découverte du rouleau (2 Rois 22–23).",
      sw: "Alifanya upya agano baada ya Hilkia kukuta hati (2 Wafalme 22–23).",
    },
  },
  {
    key: "amos",
    names: { en: "Amos", fr: "Amos", sw: "Amosi" },
    book: "Amos",
    role: { en: "shepherd-prophet of Tekoa", fr: "berger-prophète de Teqoa", sw: "mchungaji-nabii wa Tekoa" },
    detail: {
      en: "Denounced injustice in the Northern Kingdom (Amos 5).",
      fr: "Dénonça l’injustice dans le royaume du Nord (Amos 5).",
      sw: "Alilaani dhuluma katika Ufalme wa Kaskazini (Amosi 5).",
    },
  },
  {
    key: "hosea",
    names: { en: "Hosea", fr: "Osée", sw: "Hosea" },
    book: "Hosea",
    role: { en: "prophet of God’s faithful love", fr: "prophète de l’amour fidèle de Dieu", sw: "nabii wa upendo mwaminifu wa Mungu" },
    detail: {
      en: "His marriage became a sign of the covenant (Hosea 1–3).",
      fr: "Son mariage fut un signe de l’alliance (Osée 1–3).",
      sw: "Ndoa yake ikawa ishara ya agano (Hosea 1–3).",
    },
  },
  {
    key: "habakkuk",
    names: { en: "Habakkuk", fr: "Habacuc", sw: "Habakuki" },
    book: "Habakkuk",
    role: { en: "prophet who questioned God’s justice", fr: "prophète qui interrogea la justice de Dieu", sw: "nabii aliyeuliza haki ya Mungu" },
    detail: {
      en: "Heard “the righteous shall live by faith” (Habakkuk 2:4).",
      fr: "Entendit « le juste vivra par sa foi » (Habacuc 2:4).",
      sw: "Alisikia “mwenye haki ataishi kwa imani” (Habakuki 2:4).",
    },
  },
  {
    key: "malachi",
    names: { en: "Malachi", fr: "Malachie", sw: "Malaki" },
    book: "Malachi",
    role: { en: "last prophetic book of the Old Testament", fr: "dernier livre prophétique de l’Ancien Testament", sw: "kitabu cha mwisho cha unabii katika Agano la Kale" },
    detail: {
      en: "Announced a messenger preparing the Lord’s way (Malachi 3).",
      fr: "Annonça un messager préparant la voie du Seigneur (Malachie 3).",
      sw: "Alitangaza mjumbe anayeandaa njia ya Bwana (Malaki 3).",
    },
  },
  {
    key: "nicodemus",
    names: { en: "Nicodemus", fr: "Nicodème", sw: "Nikodemo" },
    book: "John",
    role: { en: "Pharisee who came to Jesus by night", fr: "pharisien venu de nuit vers Jésus", sw: "Mfarisayo aliyemjia Yesu usiku" },
    detail: {
      en: "Heard that one must be born again of water and Spirit (John 3).",
      fr: "Entendit qu’il faut naître d’eau et d’Esprit (Jean 3).",
      sw: "Alisikia kwamba mtu lazima azaliwe kwa maji na Roho (Yohana 3).",
    },
  },
  {
    key: "zacchaeus",
    names: { en: "Zacchaeus", fr: "Zachée", sw: "Zakayo" },
    book: "Luke",
    role: { en: "chief tax collector of Jericho", fr: "chef des publicains de Jéricho", sw: "mkuu wa watoza ushuru wa Yeriko" },
    detail: {
      en: "Climbed a sycamore to see Jesus (Luke 19).",
      fr: "Monta sur un sycomore pour voir Jésus (Luc 19).",
      sw: "Alipanda mkuyu ili kumwona Yesu (Luka 19).",
    },
  },
  {
    key: "stephen",
    names: { en: "Stephen", fr: "Étienne", sw: "Stefano" },
    book: "Acts",
    role: { en: "first Christian martyr", fr: "premier martyr chrétien", sw: "shahidi wa kwanza Mkristo" },
    detail: {
      en: "Saw the Son of Man standing at God’s right hand (Acts 7).",
      fr: "Vit le Fils de l’homme debout à la droite de Dieu (Actes 7).",
      sw: "Alimwona Mwana wa Mtu amesimama mkono wa kuume wa Mungu (Matendo 7).",
    },
  },
  {
    key: "barnabas",
    names: { en: "Barnabas", fr: "Barnabé", sw: "Barnaba" },
    book: "Acts",
    role: { en: "Levite companion of Paul", fr: "lévite compagnon de Paul", sw: "Mlawi mwenzake wa Paulo" },
    detail: {
      en: "Sold a field and laid the money at the apostles’ feet (Acts 4).",
      fr: "Vendit un champ et déposa l’argent aux pieds des apôtres (Actes 4).",
      sw: "Aliuza shamba na kuweka fedha miguuni pa mitume (Matendo 4).",
    },
  },
  {
    key: "lydia",
    names: { en: "Lydia", fr: "Lydie", sw: "Lidia" },
    book: "Acts",
    role: { en: "seller of purple from Thyatira", fr: "marchande de pourpre de Thyatire", sw: "muuzaji wa zambarau kutoka Thyatira" },
    detail: {
      en: "First recorded European convert in Acts; hosted Paul (Acts 16).",
      fr: "Première convertie d’Europe dans les Actes ; accueillit Paul (Actes 16).",
      sw: "Mwongofu wa kwanza wa Ulaya katika Matendo; alimkaribisha Paulo (Matendo 16).",
    },
  },
  {
    key: "phoebe",
    names: { en: "Phoebe", fr: "Phœbé", sw: "Foibe" },
    book: "Romans",
    role: { en: "servant of the church at Cenchreae", fr: "servante de l’Église de Cenchrées", sw: "mtumishi wa kanisa Cenkrea" },
    detail: {
      en: "Commended by Paul as a benefactor of many (Romans 16).",
      fr: "Recommandée par Paul comme bienfaitrice de beaucoup (Romains 16).",
      sw: "Amesifiwa na Paulo kama mfadhili wa wengi (Warumi 16).",
    },
  },
  {
    key: "timothy",
    names: { en: "Timothy", fr: "Timothée", sw: "Timotheo" },
    book: "1 Timothy",
    role: { en: "Paul’s coworker in Ephesus", fr: "collaborateur de Paul à Éphèse", sw: "mfanyakazi mwenzake wa Paulo Efeso" },
    detail: {
      en: "Received pastoral letters on teaching and church order.",
      fr: "Reçut des lettres pastorales sur l’enseignement et l’ordre de l’Église.",
      sw: "Alipokea barua za kichungaji kuhusu fundisho na utaratibu wa kanisa.",
    },
  },
  {
    key: "onesimus",
    names: { en: "Onesimus", fr: "Onésime", sw: "Onesimo" },
    book: "Philemon",
    role: { en: "runaway slave become brother in Christ", fr: "esclave fugitif devenu frère dans le Christ", sw: "mtumwa mkimbizi aliyeukuwa ndugu katika Kristo" },
    detail: {
      en: "Paul appealed to Philemon to receive him as a brother (Philemon).",
      fr: "Paul demanda à Philémon de le recevoir comme un frère (Philémon).",
      sw: "Paulo alimsihi Filemoni ampokee kama ndugu (Filemoni).",
    },
  },
  {
    key: "james-jerusalem",
    names: { en: "James of Jerusalem", fr: "Jacques de Jérusalem", sw: "Yakobo wa Yerusalemu" },
    book: "Acts",
    role: { en: "leader of the Jerusalem church", fr: "responsable de l’Église de Jérusalem", sw: "kiongozi wa kanisa la Yerusalemu" },
    detail: {
      en: "Spoke decisively at the Council of Jerusalem (Acts 15).",
      fr: "Intervint de façon décisive au concile de Jérusalem (Actes 15).",
      sw: "Aliongea kwa uamuzi katika Baraza la Yerusalemu (Matendo 15).",
    },
  },
  {
    key: "silas",
    names: { en: "Silas", fr: "Silas", sw: "Sala" },
    book: "Acts",
    role: { en: "prophet who traveled with Paul", fr: "prophète voyageant avec Paul", sw: "nabii aliyesafiri na Paulo" },
    detail: {
      en: "Sang hymns with Paul in the Philippian jail (Acts 16).",
      fr: "Chanta des hymnes avec Paul dans la prison de Philippes (Actes 16).",
      sw: "Aliimba nyimbo pamoja na Paulo gerezani Filipi (Matendo 16).",
    },
  },
];

export type HardEvent = {
  key: string;
  book: string;
  chapter: number;
  titles: { en: string; fr: string; sw: string };
  summaries: { en: string; fr: string; sw: string };
};

export const HARD_EVENTS: HardEvent[] = [
  {
    key: "binding-isaac",
    book: "Genesis",
    chapter: 22,
    titles: {
      en: "the binding of Isaac",
      fr: "la ligature d’Isaac",
      sw: "kufungwa kwa Isaka",
    },
    summaries: {
      en: "Abraham’s test of faith on Mount Moriah.",
      fr: "L’épreuve de foi d’Abraham sur le mont Moriyya.",
      sw: "Jaribio la imani la Ibrahimu juu ya mlima Moria.",
    },
  },
  {
    key: "passover-egypt",
    book: "Exodus",
    chapter: 12,
    titles: {
      en: "the first Passover in Egypt",
      fr: "la première Pâque en Égypte",
      sw: "Pasaka ya kwanza Misri",
    },
    summaries: {
      en: "Israel marked doors with lamb’s blood before the exodus.",
      fr: "Israël marqua les portes du sang de l’agneau avant l’exode.",
      sw: "Israeli waliweka damu ya mwanakondoo milangoni kabla ya kutoka.",
    },
  },
  {
    key: "golden-calf",
    book: "Exodus",
    chapter: 32,
    titles: {
      en: "the golden calf at Sinai",
      fr: "le veau d’or au Sinaï",
      sw: "ndama wa dhahabu Sinai",
    },
    summaries: {
      en: "Israel’s idolatry while Moses was on the mountain.",
      fr: "L’idolâtrie d’Israël pendant que Moïse était sur la montagne.",
      sw: "Ibada ya sanamu ya Israeli Musa alipokuwa mlimani.",
    },
  },
  {
    key: "balam-donkey",
    book: "Numbers",
    chapter: 22,
    titles: {
      en: "Balaam and the speaking donkey",
      fr: "Balaam et l’ânesse qui parle",
      sw: "Balaamu na punda anayesema",
    },
    summaries: {
      en: "God opened the donkey’s mouth to rebuke the prophet.",
      fr: "Dieu ouvrit la bouche de l’ânesse pour reprendre le prophète.",
      sw: "Mungu alifungua kinywa cha punda kumkemea nabii.",
    },
  },
  {
    key: "joshua-jericho",
    book: "Joshua",
    chapter: 6,
    titles: {
      en: "the fall of Jericho",
      fr: "la chute de Jéricho",
      sw: "kuanguka kwa Yeriko",
    },
    summaries: {
      en: "Israel circled the city and the walls fell.",
      fr: "Israël tourna autour de la ville et les murs tombèrent.",
      sw: "Israeli walizunguka mji na kuta zikaanguka.",
    },
  },
  {
    key: "david-census",
    book: "2 Samuel",
    chapter: 24,
    titles: {
      en: "David’s sinful census",
      fr: "le recensement coupable de David",
      sw: "sensa yenye dhambi ya Daudi",
    },
    summaries: {
      en: "Led to plague until an altar was built on Araunah’s threshing floor.",
      fr: "Ammena une peste jusqu’à l’autel sur l’aire d’Arauna.",
      sw: "Iliasababisha tauni hadi madhabahu kujengwa uwanjani pa Arauna.",
    },
  },
  {
    key: "elijah-carmel",
    book: "1 Kings",
    chapter: 18,
    titles: {
      en: "Elijah’s contest on Mount Carmel",
      fr: "le défi d’Élie au mont Carmel",
      sw: "shindano la Eliya mlima Karmeli",
    },
    summaries: {
      en: "Fire from heaven consumed the offering against Baal’s prophets.",
      fr: "Le feu du ciel consuma l’offrande face aux prophètes de Baal.",
      sw: "Moto kutoka mbinguni uliteketeza sadaka dhidi ya manabii wa Baali.",
    },
  },
  {
    key: "exile-586",
    book: "2 Kings",
    chapter: 25,
    titles: {
      en: "the fall of Jerusalem to Babylon",
      fr: "la chute de Jérusalem devant Babylone",
      sw: "kuanguka kwa Yerusalemu mbele ya Babeli",
    },
    summaries: {
      en: "Nebuchadnezzar destroyed the Temple and exiled Judah.",
      fr: "Nabuchodonosor détruisit le Temple et exila Juda.",
      sw: "Nebukadreza aliharibu Hekalu na kuwahamisha Yuda.",
    },
  },
  {
    key: "dry-bones",
    book: "Ezekiel",
    chapter: 37,
    titles: {
      en: "the vision of the dry bones",
      fr: "la vision des ossements desséchés",
      sw: "maono ya mifupa mikavu",
    },
    summaries: {
      en: "God promised to raise Israel as a living people again.",
      fr: "Dieu promit de relever Israël comme un peuple vivant.",
      sw: "Mungu aliahidi kuiinua Israeli tena kama taifa hai.",
    },
  },
  {
    key: "writing-wall",
    book: "Daniel",
    chapter: 5,
    titles: {
      en: "the writing on Belshazzar’s wall",
      fr: "l’écriture sur le mur de Balthazar",
      sw: "uandishi ukutani wa Belshaza",
    },
    summaries: {
      en: "“Mene, Mene, Tekel, Parsin” judged the Babylonian king.",
      fr: "« Mené, Mené, Teqel, Parsin » jugea le roi babylonien.",
      sw: "“Mene, Mene, Tekeli, Parsini” ilimhukumu mfalme wa Babeli.",
    },
  },
  {
    key: "jonah-nineveh",
    book: "Jonah",
    chapter: 3,
    titles: {
      en: "Nineveh’s repentance",
      fr: "la conversion de Ninive",
      sw: "toba ya Ninawi",
    },
    summaries: {
      en: "The whole city fasted after Jonah’s preaching.",
      fr: "Toute la ville jeûna après la prédication de Jonas.",
      sw: "Mji wote ulifunga baada ya mahubiri ya Yona.",
    },
  },
  {
    key: "annunciation",
    book: "Luke",
    chapter: 1,
    titles: {
      en: "the angel’s announcement to Mary",
      fr: "l’annonce de l’ange à Marie",
      sw: "tangazo la malaika kwa Maria",
    },
    summaries: {
      en: "Gabriel announced that she would conceive the Son of God.",
      fr: "Gabriel annonça qu’elle concevrait le Fils de Dieu.",
      sw: "Gabrieli alitangaza kwamba atamzaa Mwana wa Mungu.",
    },
  },
  {
    key: "transfiguration",
    book: "Matthew",
    chapter: 17,
    titles: {
      en: "the Transfiguration",
      fr: "la Transfiguration",
      sw: "Kugeuka sura",
    },
    summaries: {
      en: "Moses and Elijah appeared with the glorified Christ.",
      fr: "Moïse et Élie apparurent avec le Christ glorifié.",
      sw: "Musa na Eliya walionekana pamoja na Kristo aliye tukuzwa.",
    },
  },
  {
    key: "road-emmaus",
    book: "Luke",
    chapter: 24,
    titles: {
      en: "the disciples on the road to Emmaus",
      fr: "les disciples sur le chemin d’Emmaüs",
      sw: "wanafunzi njiani kwenda Emmaus",
    },
    summaries: {
      en: "The risen Jesus was known in the breaking of the bread.",
      fr: "Jésus ressuscité fut reconnu à la fraction du pain.",
      sw: "Yesu mfufuka alitambulika katika kuumega mkate.",
    },
  },
  {
    key: "pentecost-acts",
    book: "Acts",
    chapter: 2,
    titles: {
      en: "Pentecost in Jerusalem",
      fr: "la Pentecôte à Jérusalem",
      sw: "Pentekoste Yerusalemu",
    },
    summaries: {
      en: "The Spirit came with wind and tongues of fire.",
      fr: "L’Esprit vint avec un vent et des langues de feu.",
      sw: "Roho alikuja kwa upepo na ndimi za moto.",
    },
  },
  {
    key: "council-jerusalem",
    book: "Acts",
    chapter: 15,
    titles: {
      en: "the Council of Jerusalem",
      fr: "le concile de Jérusalem",
      sw: "Baraza la Yerusalemu",
    },
    summaries: {
      en: "Decided Gentile believers need not keep the whole Mosaic Law.",
      fr: "Décida que les païens n’avaient pas à garder toute la Loi mosaïque.",
      sw: "Iliahidi waumini wa Mataifa hawahitaji kushika Sheria yote ya Musa.",
    },
  },
  {
    key: "paul-athens",
    book: "Acts",
    chapter: 17,
    titles: {
      en: "Paul’s speech at the Areopagus",
      fr: "le discours de Paul à l’Aréopage",
      sw: "hotuba ya Paulo Areopago",
    },
    summaries: {
      en: "Proclaimed the “unknown god” as the Creator who raised Jesus.",
      fr: "Proclama le « dieu inconnu » comme le Créateur qui a ressuscité Jésus.",
      sw: "Alitangaza “mungu asiyejulikana” kuwa Muumba aliyemfufua Yesu.",
    },
  },
  {
    key: "new-jerusalem",
    book: "Revelation",
    chapter: 21,
    titles: {
      en: "the vision of the New Jerusalem",
      fr: "la vision de la Jérusalem nouvelle",
      sw: "maono ya Yerusalemu Mpya",
    },
    summaries: {
      en: "God dwells with humanity; death and mourning pass away.",
      fr: "Dieu demeure avec l’humanité ; la mort et les larmes disparaissent.",
      sw: "Mungu anakaa na wanadamu; mauti na kilio vinapita.",
    },
  },
];
