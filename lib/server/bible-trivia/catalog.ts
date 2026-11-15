import { AgeBand } from "../age-band";
import { Language } from "../language";

export type BibleTriviaLocale = {
  question: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanation: string;
};

export type BibleTriviaSeed = {
  key: string;
  ageBand: AgeBand | "both";
  texts: Record<Language, BibleTriviaLocale>;
};

/**
 * Curated general Bible trivia from across Scripture (not limited to the
 * day's Gospel). Questions are shuffled per request.
 */
export const BIBLE_TRIVIA_CATALOG: BibleTriviaSeed[] = [
  {
    key: "genesis-creator",
    ageBand: "both",
    texts: {
      en: {
        question: "According to Genesis, who created the heavens and the earth?",
        options: ["God", "Moses", "Noah", "Abraham"],
        correctAnswer: "God",
        explanation: "Genesis 1:1 — “In the beginning God created the heaven and the earth.”",
      },
      fr: {
        question: "Selon la Genèse, qui a créé le ciel et la terre ?",
        options: ["Dieu", "Moïse", "Noé", "Abraham"],
        correctAnswer: "Dieu",
        explanation: "Genèse 1:1 — « Au commencement, Dieu créa le ciel et la terre. »",
      },
      sw: {
        question: "Kulingana na Mwanzo, nani aliumba mbingu na nchi?",
        options: ["Mungu", "Musa", "Noa", "Ibrahimu"],
        correctAnswer: "Mungu",
        explanation: "Mwanzo 1:1 — “Hapo mwanzo Mungu aliziumba mbingu na nchi.”",
      },
    },
  },
  {
    key: "noah-ark",
    ageBand: "both",
    texts: {
      en: {
        question: "Who built the ark to survive the flood?",
        options: ["Noah", "Jonah", "David", "Joseph"],
        correctAnswer: "Noah",
        explanation: "Genesis 6–9 recounts Noah building the ark at God’s command.",
      },
      fr: {
        question: "Qui a construit l’arche pour survivre au déluge ?",
        options: ["Noé", "Jonas", "David", "Joseph"],
        correctAnswer: "Noé",
        explanation: "Genèse 6–9 raconte Noé construisant l’arche sur l’ordre de Dieu.",
      },
      sw: {
        question: "Nani alijenga safina ili kuokoka gharika?",
        options: ["Noa", "Yona", "Daudi", "Yusufu"],
        correctAnswer: "Noa",
        explanation: "Mwanzo 6–9 inaeleza Noa akijenga safina kwa amri ya Mungu.",
      },
    },
  },
  {
    key: "moses-exodus",
    ageBand: "both",
    texts: {
      en: {
        question: "Whom did God call to lead Israel out of Egypt?",
        options: ["Moses", "Joshua", "Aaron only", "Samuel"],
        correctAnswer: "Moses",
        explanation: "Exodus tells how God called Moses at the burning bush to free Israel.",
      },
      fr: {
        question: "Qui Dieu a-t-il appelé pour faire sortir Israël d’Égypte ?",
        options: ["Moïse", "Josué", "Aaron seulement", "Samuel"],
        correctAnswer: "Moïse",
        explanation: "L’Exode raconte l’appel de Moïse au buisson ardent.",
      },
      sw: {
        question: "Mungu alimwita nani aweongoze Israeli kutoka Misri?",
        options: ["Musa", "Yoshua", "Haruni pekee", "Samweli"],
        correctAnswer: "Musa",
        explanation: "Kutoka inaeleza Mungu akimwita Musa kwenye kichaka kinachowaka.",
      },
    },
  },
  {
    key: "ten-commandments",
    ageBand: "both",
    texts: {
      en: {
        question: "Where did Moses receive the Ten Commandments?",
        options: ["Mount Sinai", "Mount Carmel", "Mount Zion", "Mount of Olives"],
        correctAnswer: "Mount Sinai",
        explanation: "Exodus 19–20 places the giving of the Law at Mount Sinai.",
      },
      fr: {
        question: "Où Moïse a-t-il reçu les Dix Commandements ?",
        options: ["Le mont Sinaï", "Le mont Carmel", "Le mont Sion", "Le mont des Oliviers"],
        correctAnswer: "Le mont Sinaï",
        explanation: "Exode 19–20 situe le don de la Loi au mont Sinaï.",
      },
      sw: {
        question: "Musa alipokea Amri Kumi wapi?",
        options: ["Mlima Sinai", "Mlima Karmeli", "Mlima Sayuni", "Mlima wa Zeituni"],
        correctAnswer: "Mlima Sinai",
        explanation: "Kutoka 19–20 inaonyesha Sheria ikitolewa kwenye mlima Sinai.",
      },
    },
  },
  {
    key: "david-goliath",
    ageBand: "both",
    texts: {
      en: {
        question: "Which young shepherd defeated the giant Goliath?",
        options: ["David", "Saul", "Solomon", "Samson"],
        correctAnswer: "David",
        explanation: "1 Samuel 17 — David trusts the Lord and defeats Goliath.",
      },
      fr: {
        question: "Quel jeune berger a vaincu le géant Goliath ?",
        options: ["David", "Saül", "Salomon", "Samson"],
        correctAnswer: "David",
        explanation: "1 Samuel 17 — David fait confiance au Seigneur et vainc Goliath.",
      },
      sw: {
        question: "Mchungaji mdogo yupi alimshinda jitu Goliathi?",
        options: ["Daudi", "Sauli", "Solomoni", "Simsoni"],
        correctAnswer: "Daudi",
        explanation: "1 Samweli 17 — Daudi anamtegemea Bwana na kumshinda Goliathi.",
      },
    },
  },
  {
    key: "psalm-shepherd",
    ageBand: "both",
    texts: {
      en: {
        question: "Which psalm begins “The Lord is my shepherd”?",
        options: ["Psalm 23", "Psalm 1", "Psalm 51", "Psalm 150"],
        correctAnswer: "Psalm 23",
        explanation: "Psalm 23 is the beloved shepherd psalm of trust in the Lord.",
      },
      fr: {
        question: "Quel psaume commence par « Le Seigneur est mon berger » ?",
        options: ["Psaume 23", "Psaume 1", "Psaume 51", "Psaume 150"],
        correctAnswer: "Psaume 23",
        explanation: "Le Psaume 23 est le psaume du berger, chant de confiance.",
      },
      sw: {
        question: "Zaburi gani inaanza “Bwana ndiye mchungaji wangu”?",
        options: ["Zaburi 23", "Zaburi 1", "Zaburi 51", "Zaburi 150"],
        correctAnswer: "Zaburi 23",
        explanation: "Zaburi 23 ni zaburi ya mchungaji yenye kutumaini Bwana.",
      },
    },
  },
  {
    key: "jonah-fish",
    ageBand: "both",
    texts: {
      en: {
        question: "Which prophet was swallowed by a great fish?",
        options: ["Jonah", "Elijah", "Isaiah", "Jeremiah"],
        correctAnswer: "Jonah",
        explanation: "The Book of Jonah recounts three days in the belly of the fish.",
      },
      fr: {
        question: "Quel prophète fut avalé par un grand poisson ?",
        options: ["Jonas", "Élie", "Isaïe", "Jérémie"],
        correctAnswer: "Jonas",
        explanation: "Le livre de Jonas raconte trois jours dans le ventre du poisson.",
      },
      sw: {
        question: "Nabii yupi alimezwa na samaki mkubwa?",
        options: ["Yona", "Eliya", "Isaya", "Yeremia"],
        correctAnswer: "Yona",
        explanation: "Kitabu cha Yona kinaeleza siku tatu tumboni mwa samaki.",
      },
    },
  },
  {
    key: "mary-mother",
    ageBand: "both",
    texts: {
      en: {
        question: "Who is the mother of Jesus?",
        options: ["Mary", "Martha", "Elizabeth", "Ruth"],
        correctAnswer: "Mary",
        explanation: "The Gospels name Mary as the virgin mother of Jesus.",
      },
      fr: {
        question: "Qui est la mère de Jésus ?",
        options: ["Marie", "Marthe", "Élisabeth", "Ruth"],
        correctAnswer: "Marie",
        explanation: "Les Évangiles nomment Marie comme la mère virginale de Jésus.",
      },
      sw: {
        question: "Nani ni mama wa Yesu?",
        options: ["Maria", "Marta", "Elisabeti", "Ruthu"],
        correctAnswer: "Maria",
        explanation: "Injili zinamtaja Maria kama mama bikira wa Yesu.",
      },
    },
  },
  {
    key: "jesus-birthplace",
    ageBand: "both",
    texts: {
      en: {
        question: "In which town was Jesus born?",
        options: ["Bethlehem", "Nazareth", "Jerusalem", "Jericho"],
        correctAnswer: "Bethlehem",
        explanation: "Luke 2 and Matthew 2 place Jesus’ birth in Bethlehem of Judea.",
      },
      fr: {
        question: "Dans quelle ville Jésus est-il né ?",
        options: ["Bethléem", "Nazareth", "Jérusalem", "Jéricho"],
        correctAnswer: "Bethléem",
        explanation: "Luc 2 et Matthieu 2 situent la naissance de Jésus à Bethléem.",
      },
      sw: {
        question: "Yesu alizaliwa katika mji gani?",
        options: ["Bethlehemu", "Nazareti", "Yerusalemu", "Yeriko"],
        correctAnswer: "Bethlehemu",
        explanation: "Luka 2 na Mathayo 2 vinaonyesha kuzaliwa kwa Yesu Bethlehemu.",
      },
    },
  },
  {
    key: "twelve-apostles",
    ageBand: "both",
    texts: {
      en: {
        question: "How many apostles did Jesus choose?",
        options: ["12", "7", "10", "40"],
        correctAnswer: "12",
        explanation: "The Gospels name the Twelve whom Jesus sent as apostles.",
      },
      fr: {
        question: "Combien d’apôtres Jésus a-t-il choisis ?",
        options: ["12", "7", "10", "40"],
        correctAnswer: "12",
        explanation: "Les Évangiles nomment les Douze envoyés comme apôtres.",
      },
      sw: {
        question: "Yesu alichagua mitume wangapi?",
        options: ["12", "7", "10", "40"],
        correctAnswer: "12",
        explanation: "Injili zinataja Wale Kumi na Wawili aliowatuma kama mitume.",
      },
    },
  },
  {
    key: "lord-prayer",
    ageBand: "both",
    texts: {
      en: {
        question: "Which prayer did Jesus teach beginning “Our Father”?",
        options: ["The Lord’s Prayer", "The Hail Mary", "The Magnificat", "The Creed"],
        correctAnswer: "The Lord’s Prayer",
        explanation: "Matthew 6 and Luke 11 hand on the Our Father from Jesus.",
      },
      fr: {
        question: "Quelle prière Jésus a-t-il enseignée en commençant par « Notre Père » ?",
        options: ["Le Notre Père", "Le Je vous salue Marie", "Le Magnificat", "Le Credo"],
        correctAnswer: "Le Notre Père",
        explanation: "Matthieu 6 et Luc 11 transmettent le Notre Père enseigné par Jésus.",
      },
      sw: {
        question: "Sala gani Yesu alifundisha inayoanza “Baba yetu”?",
        options: ["Sala ya Bwana", "Salamu Maria", "Magnificat", "Imani"],
        correctAnswer: "Sala ya Bwana",
        explanation: "Mathayo 6 na Luka 11 zinatoa Baba Yetu aliyofundisha Yesu.",
      },
    },
  },
  {
    key: "good-samaritan",
    ageBand: "both",
    texts: {
      en: {
        question: "In Jesus’ parable, who helped the wounded man on the road?",
        options: ["A Samaritan", "A priest only", "A Levite only", "A Roman soldier"],
        correctAnswer: "A Samaritan",
        explanation: "Luke 10 — the Good Samaritan shows mercy as true neighbor-love.",
      },
      fr: {
        question: "Dans la parabole de Jésus, qui a aidé l’homme blessé sur la route ?",
        options: ["Un Samaritain", "Un prêtre seulement", "Un lévite seulement", "Un soldat romain"],
        correctAnswer: "Un Samaritain",
        explanation: "Luc 10 — le bon Samaritain montre la miséricorde du prochain.",
      },
      sw: {
        question: "Katika mfano wa Yesu, nani alimsaidia mtu aliyejeruhiwa njiani?",
        options: ["Msamaria", "Kuhani tu", "Mlawi tu", "Askari wa Kirumi"],
        correctAnswer: "Msamaria",
        explanation: "Luka 10 — Msamaria mwema anaonyesha huruma ya jirani.",
      },
    },
  },
  {
    key: "last-supper",
    ageBand: "both",
    texts: {
      en: {
        question: "At the Last Supper, what did Jesus give as his Body and Blood?",
        options: ["Bread and wine", "Water only", "Lamb meat only", "Oil and salt"],
        correctAnswer: "Bread and wine",
        explanation: "The Institution narratives (e.g. Luke 22) give bread and wine as Eucharist.",
      },
      fr: {
        question: "À la Cène, que Jésus a-t-il donné comme son Corps et son Sang ?",
        options: ["Le pain et le vin", "L’eau seulement", "L’agneau seulement", "L’huile et le sel"],
        correctAnswer: "Le pain et le vin",
        explanation: "Les récits de l’institution (ex. Luc 22) donnent le pain et le vin.",
      },
      sw: {
        question: "Katika Karamu ya Mwisho, Yesu alitoa nini kama Mwili na Damu yake?",
        options: ["Mkate na divai", "Maji tu", "Nyama ya mwanakondoo tu", "Mafuta na chumvi"],
        correctAnswer: "Mkate na divai",
        explanation: "Masimulizi ya kuanzisha (mf. Luka 22) yanatoa mkate na divai.",
      },
    },
  },
  {
    key: "crucifixion-place",
    ageBand: "over10",
    texts: {
      en: {
        question: "Where was Jesus crucified?",
        options: ["Golgotha (Calvary)", "Bethlehem", "Emmaus", "Capernaum"],
        correctAnswer: "Golgotha (Calvary)",
        explanation: "The Passion accounts place the Cross at Golgotha, “the place of the skull.”",
      },
      fr: {
        question: "Où Jésus a-t-il été crucifié ?",
        options: ["Golgotha (Calvaire)", "Bethléem", "Emmaüs", "Capharnaüm"],
        correctAnswer: "Golgotha (Calvaire)",
        explanation: "Les récits de la Passion situent la Croix au Golgotha.",
      },
      sw: {
        question: "Yesu alisulubiwa wapi?",
        options: ["Golgotha (Kalvari)", "Bethlehemu", "Emmaus", "Kapernaumu"],
        correctAnswer: "Golgotha (Kalvari)",
        explanation: "Masimulizi ya mateso yanaweka Msalaba Golgotha.",
      },
    },
  },
  {
    key: "resurrection-day",
    ageBand: "both",
    texts: {
      en: {
        question: "On which day of the week did the disciples find the empty tomb?",
        options: ["The first day (Sunday)", "The Sabbath only", "Tuesday", "Friday night"],
        correctAnswer: "The first day (Sunday)",
        explanation: "The Gospels announce the Resurrection early on the first day of the week.",
      },
      fr: {
        question: "Quel jour de la semaine les disciples ont-ils trouvé le tombeau vide ?",
        options: ["Le premier jour (dimanche)", "Le sabbat seulement", "Mardi", "Vendredi soir"],
        correctAnswer: "Le premier jour (dimanche)",
        explanation: "Les Évangiles annoncent la Résurrection au premier jour de la semaine.",
      },
      sw: {
        question: "Siku gani ya juma wanafunzi walikuta kaburi tupu?",
        options: ["Siku ya kwanza (Jumapili)", "Sabato tu", "Jumanne", "Ijumaa usiku"],
        correctAnswer: "Siku ya kwanza (Jumapili)",
        explanation: "Injili zatangaza Ufufuko asubuhi ya siku ya kwanza ya juma.",
      },
    },
  },
  {
    key: "pentecost",
    ageBand: "over10",
    texts: {
      en: {
        question: "At Pentecost, what gift did the Holy Spirit give the apostles?",
        options: ["Power to proclaim in many tongues", "A new Temple building", "Gold from Rome", "A written Gospel book at once"],
        correctAnswer: "Power to proclaim in many tongues",
        explanation: "Acts 2 — the Spirit fills the apostles for witness to all nations.",
      },
      fr: {
        question: "À la Pentecôte, quel don l’Esprit Saint a-t-il donné aux apôtres ?",
        options: ["La force d’annoncer en diverses langues", "Un nouveau Temple", "De l’or de Rome", "Un Évangile écrit aussitôt"],
        correctAnswer: "La force d’annoncer en diverses langues",
        explanation: "Actes 2 — l’Esprit remplit les apôtres pour le témoignage.",
      },
      sw: {
        question: "Katika Pentekoste, Roho Mtakatifu aliwapa mitume zawadi gani?",
        options: ["Nguvu ya kutangaza kwa lugha nyingi", "Hekalu jipya", "Dhahabu kutoka Roma", "Injili iliyoandikwa papo hapo"],
        correctAnswer: "Nguvu ya kutangaza kwa lugha nyingi",
        explanation: "Matendo 2 — Roho anawajaza mitume kwa ushuhuda kwa mataifa.",
      },
    },
  },
  {
    key: "paul-conversion",
    ageBand: "over10",
    texts: {
      en: {
        question: "Who met the risen Lord on the road to Damascus and became apostle to the nations?",
        options: ["Paul (Saul)", "Peter only", "John Mark", "Barnabas only"],
        correctAnswer: "Paul (Saul)",
        explanation: "Acts 9 — Saul’s conversion begins his mission as Paul.",
      },
      fr: {
        question: "Qui a rencontré le Seigneur ressuscité sur le chemin de Damas ?",
        options: ["Paul (Saul)", "Pierre seulement", "Jean-Marc", "Barnabé seulement"],
        correctAnswer: "Paul (Saul)",
        explanation: "Actes 9 — la conversion de Saul ouvre sa mission comme Paul.",
      },
      sw: {
        question: "Nani alikutana na Bwana mfufuka njiani kwenda Damasko?",
        options: ["Paulo (Sauli)", "Petro tu", "Yohana Marko", "Barnaba tu"],
        correctAnswer: "Paulo (Sauli)",
        explanation: "Matendo 9 — toba ya Sauli inaanzisha utume wake kama Paulo.",
      },
    },
  },
  {
    key: "first-gospel",
    ageBand: "over10",
    texts: {
      en: {
        question: "Which book is the first Gospel in the New Testament order?",
        options: ["Matthew", "Acts", "Romans", "Revelation"],
        correctAnswer: "Matthew",
        explanation: "In the canon’s order, the Gospel according to Matthew comes first.",
      },
      fr: {
        question: "Quel livre est le premier Évangile dans l’ordre du Nouveau Testament ?",
        options: ["Matthieu", "Actes", "Romains", "Apocalypse"],
        correctAnswer: "Matthieu",
        explanation: "Dans l’ordre du canon, l’Évangile selon Matthieu vient en premier.",
      },
      sw: {
        question: "Kitabu gani ni Injili ya kwanza katika mpangilio wa Agano Jipya?",
        options: ["Mathayo", "Matendo", "Warumi", "Ufunuo"],
        correctAnswer: "Mathayo",
        explanation: "Katika mpangilio wa kanuni, Injili ya Mathayo inakuja kwanza.",
      },
    },
  },
  {
    key: "beatitudes",
    ageBand: "over10",
    texts: {
      en: {
        question: "Where does Jesus teach the Beatitudes (“Blessed are the poor in spirit…”)?",
        options: ["The Sermon on the Mount", "The Temple courts only", "Caesar’s palace", "Noah’s ark"],
        correctAnswer: "The Sermon on the Mount",
        explanation: "Matthew 5 opens the Sermon on the Mount with the Beatitudes.",
      },
      fr: {
        question: "Où Jésus enseigne-t-il les Béatitudes ?",
        options: ["Le Sermon sur la montagne", "Les parvis du Temple seulement", "Le palais de César", "L’arche de Noé"],
        correctAnswer: "Le Sermon sur la montagne",
        explanation: "Matthieu 5 ouvre le Sermon sur la montagne par les Béatitudes.",
      },
      sw: {
        question: "Yesu anafundisha Heri wapi (“Heri walio maskini rohoni…”)?",
        options: ["Mahubiri ya Mlimani", "Ua wa Hekalu tu", "Ikulu ya Kaisari", "Safina ya Noa"],
        correctAnswer: "Mahubiri ya Mlimani",
        explanation: "Mathayo 5 inafungua Mahubiri ya Mlimani kwa Heri.",
      },
    },
  },
  {
    key: "creation-days",
    ageBand: "under10",
    texts: {
      en: {
        question: "In how many days does Genesis describe God creating the world before resting?",
        options: ["Six days", "Three days", "Forty days", "Twelve days"],
        correctAnswer: "Six days",
        explanation: "Genesis 1 describes six days of creation; God rests on the seventh.",
      },
      fr: {
        question: "En combien de jours la Genèse décrit-elle la création avant le repos ?",
        options: ["Six jours", "Trois jours", "Quarante jours", "Douze jours"],
        correctAnswer: "Six jours",
        explanation: "Genèse 1 décrit six jours de création ; Dieu se repose le septième.",
      },
      sw: {
        question: "Mwanzo inasema Mungu aliumba dunia kwa siku ngapi kabla ya kupumzika?",
        options: ["Siku sita", "Siku tatu", "Siku arobaini", "Siku kumi na mbili"],
        correctAnswer: "Siku sita",
        explanation: "Mwanzo 1 inaeleza siku sita za uumbaji; Mungu anapumzika siku ya saba.",
      },
    },
  },
  {
    key: "jesus-friend-children",
    ageBand: "under10",
    texts: {
      en: {
        question: "What did Jesus say about little children coming to him?",
        options: ["Let the children come to me", "Send them away", "Only adults may listen", "Children must wait outside"],
        correctAnswer: "Let the children come to me",
        explanation: "Mark 10:14 — Jesus welcomes the children.",
      },
      fr: {
        question: "Que Jésus a-t-il dit au sujet des petits enfants ?",
        options: ["Laissez les enfants venir à moi", "Renvoyez-les", "Seuls les adultes peuvent écouter", "Les enfants doivent attendre dehors"],
        correctAnswer: "Laissez les enfants venir à moi",
        explanation: "Marc 10:14 — Jésus accueille les enfants.",
      },
      sw: {
        question: "Yesu alisema nini kuhusu watoto wadogo?",
        options: ["Waacheni watoto waje kwangu", "Wafukuzeni", "Wazee tu wasikilize", "Watoto wasubiri nje"],
        correctAnswer: "Waacheni watoto waje kwangu",
        explanation: "Marko 10:14 — Yesu anawakaribisha watoto.",
      },
    },
  },
  {
    key: "loaves-fishes",
    ageBand: "under10",
    texts: {
      en: {
        question: "What did Jesus multiply to feed the hungry crowd?",
        options: ["Loaves and fish", "Stones and sand", "Coins and oil", "Grapes only"],
        correctAnswer: "Loaves and fish",
        explanation: "The feeding miracles (e.g. John 6) use loaves and fish.",
      },
      fr: {
        question: "Que Jésus a-t-il multiplié pour nourrir la foule ?",
        options: ["Des pains et des poissons", "Des pierres et du sable", "Des pièces et de l’huile", "Des raisins seulement"],
        correctAnswer: "Des pains et des poissons",
        explanation: "Les multiplications (ex. Jean 6) utilisent pains et poissons.",
      },
      sw: {
        question: "Yesu aliongeza nini kuwalisha umati wenye njaa?",
        options: ["Mikate na samaki", "Mawe na mchanga", "Sarafu na mafuta", "Zabibu tu"],
        correctAnswer: "Mikate na samaki",
        explanation: "Miujiza ya kulisha (mf. Yohana 6) inatumia mikate na samaki.",
      },
    },
  },
  {
    key: "daniel-lions",
    ageBand: "under10",
    texts: {
      en: {
        question: "Who was kept safe in the lions’ den?",
        options: ["Daniel", "Jonah", "Peter", "Solomon"],
        correctAnswer: "Daniel",
        explanation: "Daniel 6 — God shuts the lions’ mouths for Daniel.",
      },
      fr: {
        question: "Qui fut gardé en sécurité dans la fosse aux lions ?",
        options: ["Daniel", "Jonas", "Pierre", "Salomon"],
        correctAnswer: "Daniel",
        explanation: "Daniel 6 — Dieu ferme la gueule des lions pour Daniel.",
      },
      sw: {
        question: "Nani aliokolewa shimoni mwa simba?",
        options: ["Danieli", "Yona", "Petro", "Solomoni"],
        correctAnswer: "Danieli",
        explanation: "Danieli 6 — Mungu anafunga vinywa vya simba kwa ajili ya Danieli.",
      },
    },
  },
  {
    key: "abraham-promise",
    ageBand: "over10",
    texts: {
      en: {
        question: "What did God promise Abraham?",
        options: ["Descendants and blessing for the nations", "A palace in Egypt", "To never leave Canaan empty", "Rule over Rome"],
        correctAnswer: "Descendants and blessing for the nations",
        explanation: "Genesis 12 — God promises land, offspring, and blessing for all peoples.",
      },
      fr: {
        question: "Que Dieu a-t-il promis à Abraham ?",
        options: ["Une descendance et une bénédiction pour les nations", "Un palais en Égypte", "De ne jamais quitter Canaan", "La domination de Rome"],
        correctAnswer: "Une descendance et une bénédiction pour les nations",
        explanation: "Genèse 12 — promesse de terre, de descendance et de bénédiction.",
      },
      sw: {
        question: "Mungu alimahidi Abrahamu nini?",
        options: ["Uzao na baraka kwa mataifa", "Ikulu Misri", "Kutoka Kanaani kamwe", "Utawala wa Roma"],
        correctAnswer: "Uzao na baraka kwa mataifa",
        explanation: "Mwanzo 12 — ahadi ya nchi, uzao, na baraka kwa mataifa.",
      },
    },
  },
  {
    key: "isaiah-emmanuel",
    ageBand: "over10",
    texts: {
      en: {
        question: "Which prophet foretold a child called Emmanuel (“God with us”)?",
        options: ["Isaiah", "Amos", "Jonah", "Nahum"],
        correctAnswer: "Isaiah",
        explanation: "Isaiah 7:14 — the sign of Emmanuel; cited in Matthew 1.",
      },
      fr: {
        question: "Quel prophète a annoncé un enfant appelé Emmanuel ?",
        options: ["Isaïe", "Amos", "Jonas", "Nahum"],
        correctAnswer: "Isaïe",
        explanation: "Isaïe 7:14 — le signe d’Emmanuel ; cité en Matthieu 1.",
      },
      sw: {
        question: "Nabii yupi alitabiri mtoto aitwaye Emmanuel (“Mungu pamoja nasi”)?",
        options: ["Isaya", "Amosi", "Yona", "Nahumu"],
        correctAnswer: "Isaya",
        explanation: "Isaya 7:14 — ishara ya Emmanuel; inatajwa Mathayo 1.",
      },
    },
  },
  {
    key: "peter-rock",
    ageBand: "over10",
    texts: {
      en: {
        question: "To whom did Jesus say “You are Peter, and on this rock I will build my Church”?",
        options: ["Simon Peter", "Judas Iscariot", "Pontius Pilate", "Nicodemus"],
        correctAnswer: "Simon Peter",
        explanation: "Matthew 16:18 — Jesus renames Simon as Peter, the rock.",
      },
      fr: {
        question: "À qui Jésus a-t-il dit « Tu es Pierre, et sur cette pierre… » ?",
        options: ["Simon Pierre", "Judas Iscariote", "Ponce Pilate", "Nicodème"],
        correctAnswer: "Simon Pierre",
        explanation: "Matthieu 16:18 — Jésus renomme Simon comme Pierre, le roc.",
      },
      sw: {
        question: "Yesu alimwambia nani “Wewe ni Petro, na juu ya mwamba huu…”?",
        options: ["Simoni Petro", "Yuda Iskariote", "Pontio Pilato", "Nikodemo"],
        correctAnswer: "Simoni Petro",
        explanation: "Mathayo 16:18 — Yesu anamwita Simoni Petro, mwamba.",
      },
    },
  },
  {
    key: "revelation-end",
    ageBand: "over10",
    texts: {
      en: {
        question: "What is the last book of the Bible?",
        options: ["Revelation (Apocalypse)", "Acts", "Malachi", "Jude"],
        correctAnswer: "Revelation (Apocalypse)",
        explanation: "The canon ends with the Book of Revelation.",
      },
      fr: {
        question: "Quel est le dernier livre de la Bible ?",
        options: ["L’Apocalypse", "Les Actes", "Malachie", "Jude"],
        correctAnswer: "L’Apocalypse",
        explanation: "Le canon s’achève avec l’Apocalypse de Jean.",
      },
      sw: {
        question: "Kitabu cha mwisho cha Biblia ni kipi?",
        options: ["Ufunuo (Apokalipso)", "Matendo", "Malaki", "Yuda"],
        correctAnswer: "Ufunuo (Apokalipso)",
        explanation: "Kanuni inaishia na Kitabu cha Ufunuo.",
      },
    },
  },
  {
    key: "fruit-spirit",
    ageBand: "over10",
    texts: {
      en: {
        question: "Which list includes love, joy, and peace as fruit of the Spirit?",
        options: ["Galatians 5", "Genesis 1", "Psalm 23 only", "Exodus 20 only"],
        correctAnswer: "Galatians 5",
        explanation: "Galatians 5:22–23 names the fruit of the Spirit.",
      },
      fr: {
        question: "Quelle liste inclut l’amour, la joie et la paix comme fruit de l’Esprit ?",
        options: ["Galates 5", "Genèse 1", "Psaume 23 seulement", "Exode 20 seulement"],
        correctAnswer: "Galates 5",
        explanation: "Galates 5:22–23 nomme le fruit de l’Esprit.",
      },
      sw: {
        question: "Orodha gani inataja upendo, furaha, na amani kama matunda ya Roho?",
        options: ["Wagalatia 5", "Mwanzo 1", "Zaburi 23 tu", "Kutoka 20 tu"],
        correctAnswer: "Wagalatia 5",
        explanation: "Wagalatia 5:22–23 inataja matunda ya Roho.",
      },
    },
  },
  {
    key: "joseph-egypt",
    ageBand: "under10",
    texts: {
      en: {
        question: "Which of Jacob’s sons was sold and later saved Egypt from famine?",
        options: ["Joseph", "Reuben", "Levi", "Benjamin only"],
        correctAnswer: "Joseph",
        explanation: "Genesis 37–50 — Joseph’s story of betrayal and providence.",
      },
      fr: {
        question: "Lequel des fils de Jacob fut vendu puis sauva l’Égypte de la famine ?",
        options: ["Joseph", "Ruben", "Lévi", "Benjamin seulement"],
        correctAnswer: "Joseph",
        explanation: "Genèse 37–50 — l’histoire de Joseph, trahi puis instrument de salut.",
      },
      sw: {
        question: "Mwana yupi wa Yakobo aliuzwa kisha akaokoa Misri na njaa?",
        options: ["Yusufu", "Reubeni", "Lawi", "Benyamini tu"],
        correctAnswer: "Yusufu",
        explanation: "Mwanzo 37–50 — hadithi ya Yusufu ya usaliti na uangalizi wa Mungu.",
      },
    },
  },
  {
    key: "christmas-angel",
    ageBand: "under10",
    texts: {
      en: {
        question: "Which angel announced to Mary that she would bear Jesus?",
        options: ["Gabriel", "Michael", "Raphael", "Satan"],
        correctAnswer: "Gabriel",
        explanation: "Luke 1 — the angel Gabriel announces the Incarnation to Mary.",
      },
      fr: {
        question: "Quel ange a annoncé à Marie qu’elle porterait Jésus ?",
        options: ["Gabriel", "Michel", "Raphaël", "Satan"],
        correctAnswer: "Gabriel",
        explanation: "Luc 1 — l’ange Gabriel annonce l’Incarnation à Marie.",
      },
      sw: {
        question: "Malaika yupi alimtangazia Maria kwamba atamzaa Yesu?",
        options: ["Gabrieli", "Mikaeli", "Rafaeli", "Shetani"],
        correctAnswer: "Gabrieli",
        explanation: "Luka 1 — malaika Gabrieli anamtangazia Maria umwilisho.",
      },
    },
  },
];
