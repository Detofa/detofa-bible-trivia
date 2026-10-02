import type { LocalizedText } from "../calendar/liturgical-types";

export type RelationKind = "parallel" | "theme" | "context" | "fulfillment";

export interface RelatedVerseRef {
  /** English canonical reference used for Bible API fetches. */
  reference: string;
  kind: RelationKind;
  /** Short reason shown to the reader. */
  reason: LocalizedText;
}

/**
 * Curated links: passages that speak about the same mystery, event, or teaching.
 * Keys are English lectionary-style references (or a stable chapter prefix).
 */
export const PASSAGE_RELATED: Record<string, RelatedVerseRef[]> = {
  "John 1:47-51": [
    {
      reference: "John 1:43-46",
      kind: "context",
      reason: t(
        "Philip brings Nathanael to Jesus just before this meeting.",
        "Philippe amène Nathanaël à Jésus juste avant cette rencontre.",
        "Filipo anamleta Nathanaeli kwa Yesu kabla ya mkutano huu.",
      ),
    },
    {
      reference: "Genesis 28:10-17",
      kind: "fulfillment",
      reason: t(
        "Jacob’s ladder foreshadows the Son of Man uniting heaven and earth.",
        "L’échelle de Jacob annonce le Fils de l’homme unissant ciel et terre.",
        "Ngazi ya Yakobo inatabiri Mwana wa Adamu anayeunganisha mbingu na dunia.",
      ),
    },
    {
      reference: "Psalm 32:1-2",
      kind: "theme",
      reason: t(
        "Blessed is the one in whom there is no deceit — echoed in Jesus’ word about Nathanael.",
        "Heureux l’homme sans fraude — repris dans la parole de Jésus sur Nathanaël.",
        "Heri mtu asiye na udanganyifu — inarudiwa katika neno la Yesu kuhusu Nathanaeli.",
      ),
    },
  ],
  "John 1:29-34": [
    {
      reference: "Isaiah 53:6-7",
      kind: "fulfillment",
      reason: t(
        "The Lamb who takes away sin is announced in Isaiah’s servant songs.",
        "L’Agneau qui enlève le péché est annoncé dans les chants du Serviteur.",
        "Mwana-Kondoo aondaye dhambi ametabiriwa katika nyimbo za Mtume wa Isaya.",
      ),
    },
    {
      reference: "Exodus 12:21-27",
      kind: "theme",
      reason: t(
        "The Passover lamb prepares the Church to understand the Lamb of God.",
        "L’agneau pascal prépare l’Église à comprendre l’Agneau de Dieu.",
        "Mwana-kondoo wa Pasaka huandaa Kanisa kuelewa Mwana-Kondoo wa Mungu.",
      ),
    },
  ],
  "Matthew 5:1-12": [
    {
      reference: "Luke 6:20-26",
      kind: "parallel",
      reason: t(
        "Luke’s sermon on the plain parallels the Beatitudes.",
        "Le discours sur la plaine chez Luc fait écho aux Béatitudes.",
        "Mahubiri ya Luka kwenye uwanda yanafanana na Heri.",
      ),
    },
    {
      reference: "Psalm 1:1-3",
      kind: "theme",
      reason: t(
        "The blessed path of the righteous frames Gospel beatitude.",
        "Le chemin du juste heureux éclaire la béatitude évangélique.",
        "Njia ya mwenye haki yenye heri inaangazia heri za Injili.",
      ),
    },
  ],
  "Matthew 5:13-16": [
    {
      reference: "Isaiah 42:6-7",
      kind: "theme",
      reason: t(
        "Israel called as a light to the nations — fulfilled in the disciples’ witness.",
        "Israël appelé lumière des nations — accompli dans le témoignage des disciples.",
        "Israeli aliyeitwa nuru kwa mataifa — unatimizwa katika ushuhuda wa wanafunzi.",
      ),
    },
    {
      reference: "Philippians 2:14-16",
      kind: "theme",
      reason: t(
        "Shine as lights in the world, holding fast to the word of life.",
        "Brillez comme des luminaires dans le monde, tenant fermement la parole de vie.",
        "Mwangaze kama taa duniani, mkishika neno la uzima.",
      ),
    },
  ],
  "Matthew 6:7-15": [
    {
      reference: "Luke 11:1-4",
      kind: "parallel",
      reason: t(
        "Luke also hands on the Lord’s Prayer.",
        "Luc transmet aussi la prière du Seigneur.",
        "Luka pia anatoa Sala ya Bwana.",
      ),
    },
    {
      reference: "Sirach 28:1-5",
      kind: "theme",
      reason: t(
        "Forgive your neighbor and your own sins will be forgiven.",
        "Pardonne à ton prochain et tes péchés te seront remis.",
        "Msamehe jirani yako na dhambi zako zitasamehewa.",
      ),
    },
  ],
  "Matthew 16:13-20": [
    {
      reference: "John 6:66-69",
      kind: "parallel",
      reason: t(
        "Peter’s confession of Christ appears again in John.",
        "La confession de Pierre reparaît chez Jean.",
        "Ungamo la Petro kwa Kristo linarudiwa kwa Yohana.",
      ),
    },
    {
      reference: "Isaiah 22:20-23",
      kind: "fulfillment",
      reason: t(
        "The key of the house of David foreshadows the keys given to Peter.",
        "La clé de la maison de David annonce les clés confiées à Pierre.",
        "Ufunguo wa nyumba ya Daudi unatabiri funguo alizopewa Petro.",
      ),
    },
  ],
  "Matthew 17:1-9": [
    {
      reference: "Mark 9:2-10",
      kind: "parallel",
      reason: t(
        "Mark recounts the same Transfiguration.",
        "Marc raconte la même Transfiguration.",
        "Marko anasimulia Ugeuzi ule ule.",
      ),
    },
    {
      reference: "Luke 9:28-36",
      kind: "parallel",
      reason: t(
        "Luke’s Transfiguration narrative deepens the same mystery.",
        "Le récit de Luc approfondit le même mystère.",
        "Simulizi la Luka linazidisha fumbo lile lile.",
      ),
    },
    {
      reference: "Exodus 34:29-35",
      kind: "fulfillment",
      reason: t(
        "Moses’ shining face after Sinai prepares this glory on the mountain.",
        "Le visage rayonnant de Moïse après le Sinaï prépare cette gloire.",
        "Uso wa Musa uliong’aa baada ya Sinai unaandaa utukufu huu.",
      ),
    },
  ],
  "Luke 1:26-38": [
    {
      reference: "Isaiah 7:10-14",
      kind: "fulfillment",
      reason: t(
        "The virgin shall conceive — the promise heard again at the Annunciation.",
        "La vierge concevra — promesse reprise à l’Annonciation.",
        "Bikira atachukua mimba — ahadi inayosikika tena katika Tangazo.",
      ),
    },
    {
      reference: "Luke 1:39-45",
      kind: "context",
      reason: t(
        "Mary’s visit to Elizabeth continues the same joy of the Incarnation.",
        "La Visitation prolonge la joie de l’Incarnation.",
        "Ziara ya Maria kwa Elisabeti inaendeleza furaha ya Umwilisho.",
      ),
    },
  ],
  "Luke 1:39-56": [
    {
      reference: "1 Samuel 2:1-10",
      kind: "parallel",
      reason: t(
        "Hannah’s song mirrors Mary’s Magnificat.",
        "Le cantique d’Anne annonce le Magnificat de Marie.",
        "Wimbo wa Hana unafanana na Magnificat ya Maria.",
      ),
    },
    {
      reference: "Luke 1:26-38",
      kind: "context",
      reason: t(
        "The Annunciation opens the mystery celebrated in the Visitation.",
        "L’Annonciation ouvre le mystère célébré à la Visitation.",
        "Tangazo linafungua fumbo linaloadhimishwa katika Ziara.",
      ),
    },
  ],
  "Luke 10:25-37": [
    {
      reference: "Deuteronomy 6:4-9",
      kind: "theme",
      reason: t(
        "Love the Lord your God — the commandment Jesus asks the lawyer to recite.",
        "Tu aimeras le Seigneur ton Dieu — commandement que Jésus fait rappeler.",
        "Mpende Bwana Mungu wako — amri Yesu anayomwomba mwanasheria.",
      ),
    },
    {
      reference: "Leviticus 19:17-18",
      kind: "theme",
      reason: t(
        "Love your neighbor as yourself undergirds the Good Samaritan.",
        "Tu aimeras ton prochain comme toi-même fonde le Bon Samaritain.",
        "Mpende jirani yako kama nafsi yako ni msingi wa Msamaria Mwema.",
      ),
    },
  ],
  "Luke 15:1-10": [
    {
      reference: "Luke 15:11-32",
      kind: "context",
      reason: t(
        "The lost son completes the same chapter on God’s seeking mercy.",
        "Le fils perdu achève le même chapitre sur la miséricorde qui cherche.",
        "Mwana aliyepotea anakamilisha sura ile ile juu ya rehema inayotafuta.",
      ),
    },
    {
      reference: "Ezekiel 34:11-16",
      kind: "theme",
      reason: t(
        "The Lord himself searches for his scattered sheep.",
        "Le Seigneur lui-même cherche ses brebis dispersées.",
        "Bwana mwenyewe anatafuta kondoo zake waliotawanyika.",
      ),
    },
  ],
  "John 6:35-40": [
    {
      reference: "Exodus 16:4-15",
      kind: "fulfillment",
      reason: t(
        "Manna in the desert prepares the Bread of Life discourse.",
        "La manne du désert prépare le discours sur le Pain de Vie.",
        "Mana jangwani inaandaa mahubiri ya Mkate wa Uzima.",
      ),
    },
    {
      reference: "John 6:51-58",
      kind: "context",
      reason: t(
        "Jesus deepens the same teaching: his flesh for the life of the world.",
        "Jésus approfondit le même enseignement : sa chair pour la vie du monde.",
        "Yesu anazidisha fundisho lile lile: mwili wake kwa uzima wa ulimwengu.",
      ),
    },
  ],
  "John 3:13-17": [
    {
      reference: "Numbers 21:4-9",
      kind: "fulfillment",
      reason: t(
        "The bronze serpent lifted up foreshadows the Cross.",
        "Le serpent d’airain élevé annonce la Croix.",
        "Nyoka wa shaba aliyeinuliwa anatabiri Msalaba.",
      ),
    },
    {
      reference: "John 12:31-33",
      kind: "theme",
      reason: t(
        "When I am lifted up from the earth, I will draw all people to myself.",
        "Quand j’aurai été élevé de terre, j’attirerai à moi tous les hommes.",
        "Nitakapoinuliwa juu ya nchi, nitawavuta wote kwangu.",
      ),
    },
  ],
  "John 20:19-31": [
    {
      reference: "John 20:11-18",
      kind: "context",
      reason: t(
        "Mary Magdalene’s encounter prepares the peace given to the disciples.",
        "La rencontre avec Marie Madeleine prépare la paix donnée aux disciples.",
        "Mkutano na Maria Magdalena unaandaa amani waliyopewa wanafunzi.",
      ),
    },
    {
      reference: "Isaiah 52:7-10",
      kind: "theme",
      reason: t(
        "How beautiful are the feet of the messenger of peace.",
        "Qu’ils sont beaux les pieds du messager de paix.",
        "Nzuri sana miguu ya mjumbe wa amani.",
      ),
    },
  ],
  "Mark 1:14-20": [
    {
      reference: "Matthew 4:18-22",
      kind: "parallel",
      reason: t(
        "Matthew tells the same call of the first disciples.",
        "Matthieu raconte le même appel des premiers disciples.",
        "Mathayo anasimulia wito ule ule wa wanafunzi wa kwanza.",
      ),
    },
    {
      reference: "Jonah 3:1-5",
      kind: "theme",
      reason: t(
        "Repent and believe — the urgency of conversion also marks Jonah’s mission.",
        "Convertissez-vous et croyez — l’urgence de Jonas éclaire cet appel.",
        "Tubuni na amini — dharura ya Yona inaangazia wito huu.",
      ),
    },
  ],
  "Matthew 2:1-12": [
    {
      reference: "Isaiah 60:1-6",
      kind: "fulfillment",
      reason: t(
        "Nations walk by your light — Magi bring gold and frankincense.",
        "Les nations marchent à ta lumière — les mages apportent or et encens.",
        "Mataifa yanatembea kwa nuru yako — mamajusi huleta dhahabu na ubani.",
      ),
    },
    {
      reference: "Micah 5:1-4",
      kind: "fulfillment",
      reason: t(
        "From Bethlehem comes the ruler of Israel.",
        "De Bethléem sortira le chef d’Israël.",
        "Kutoka Bethlehemu atatoka mtawala wa Israeli.",
      ),
    },
  ],
  "Luke 2:16-21": [
    {
      reference: "Luke 2:8-15",
      kind: "context",
      reason: t(
        "The shepherds hear the angel’s song just before finding the Child.",
        "Les bergers entendent le chant des anges juste avant de trouver l’Enfant.",
        "Wachungaji wanasikia wimbo wa malaika kabla ya kumpata Mtoto.",
      ),
    },
    {
      reference: "Galatians 4:4-7",
      kind: "theme",
      reason: t(
        "God sent his Son, born of a woman, that we might receive adoption.",
        "Dieu a envoyé son Fils, né d’une femme, pour nous donner l’adoption.",
        "Mungu alimtuma Mwanae, aliyezaliwa na mwanamke, tupate kuwa wana.",
      ),
    },
  ],
};

/**
 * When a specific passage entry is missing, match the day’s liturgical theme
 * (English text) to these tags and surface Scripture that teaches the same mystery.
 */
export const THEME_RELATED: Array<{
  tags: string[];
  verses: RelatedVerseRef[];
}> = [
  {
    tags: ["cross", "crucifix", "calvary", "msalaba", "croix"],
    verses: [
      {
        reference: "Isaiah 53:4-6",
        kind: "theme",
        reason: t(
          "The Suffering Servant bears our infirmities.",
          "Le Serviteur souffrant porte nos souffrances.",
          "Mtume anayeteseka anabeba magonjwa yetu.",
        ),
      },
      {
        reference: "Philippians 2:5-11",
        kind: "theme",
        reason: t(
          "Christ emptied himself and was obedient unto death on a cross.",
          "Le Christ s’est anéanti, obéissant jusqu’à la mort de la croix.",
          "Kristo alijifanya kuwa si kitu, akatii hata kufa msalabani.",
        ),
      },
    ],
  },
  {
    tags: ["mercy", "forgive", "pardon", "miséricorde", "rehema", "samaha"],
    verses: [
      {
        reference: "Psalm 103:8-13",
        kind: "theme",
        reason: t(
          "The Lord is merciful and gracious, slow to anger.",
          "Le Seigneur est tendre et miséricordieux, lent à la colère.",
          "Bwana ni mwenye huruma na neema, si mwepesi wa hasira.",
        ),
      },
      {
        reference: "Micah 7:18-19",
        kind: "theme",
        reason: t(
          "Who is a God like you, pardoning iniquity?",
          "Quel Dieu est semblable à toi, qui pardonne la faute ?",
          "Ni Mungu gani kama wewe, anayesamehe uovu?",
        ),
      },
    ],
  },
  {
    tags: ["bread", "eucharist", "manna", "pain", "mkate", "body", "blood"],
    verses: [
      {
        reference: "Exodus 16:11-15",
        kind: "theme",
        reason: t(
          "Bread from heaven foreshadows the Eucharist.",
          "Le pain du ciel annonce l’Eucharistie.",
          "Mkate kutoka mbinguni unatabiri Ekaristi.",
        ),
      },
      {
        reference: "1 Corinthians 11:23-26",
        kind: "theme",
        reason: t(
          "Paul hands on what the Lord did on the night he was betrayed.",
          "Paul transmet ce que le Seigneur fit la nuit où il fut livré.",
          "Paulo anatoa yale Bwana aliyofanya usiku alipotolewa.",
        ),
      },
    ],
  },
  {
    tags: ["disciple", "follow", "call", "apostle", "suivre", "fuata", "wito"],
    verses: [
      {
        reference: "Matthew 4:18-22",
        kind: "theme",
        reason: t(
          "Leave the nets and follow me — the pattern of discipleship.",
          "Laissez vos filets et suivez-moi — figure du discipulat.",
          "Acheni nyavu mnifuate — mfano wa uanafunzi.",
        ),
      },
      {
        reference: "John 15:12-17",
        kind: "theme",
        reason: t(
          "I have called you friends — the fruit of remaining in Christ.",
          "Je vous ai appelés amis — fruit de demeurer dans le Christ.",
          "Nimewaita marafiki — tunda la kukaa katika Kristo.",
        ),
      },
    ],
  },
  {
    tags: ["kingdom", "reign", "parable", "royaume", "ufalme", "mfano"],
    verses: [
      {
        reference: "Matthew 13:31-33",
        kind: "theme",
        reason: t(
          "The mustard seed and the leaven — the Kingdom grows quietly.",
          "Le grain de moutarde et le levain — le Royaume croît en silence.",
          "Mbegu ya haradali na chachu — Ufalme unakua kimya.",
        ),
      },
      {
        reference: "Daniel 2:44-45",
        kind: "theme",
        reason: t(
          "God’s kingdom shall never be destroyed.",
          "Le Dieu du ciel dressera un royaume qui ne sera jamais détruit.",
          "Mungu wa mbinguni ataasimamisha ufalme usioharibika kamwe.",
        ),
      },
    ],
  },
  {
    tags: ["shepherd", "sheep", "pastor", "brebis", "kondoo", "mchungaji"],
    verses: [
      {
        reference: "Psalm 23:1-4",
        kind: "theme",
        reason: t(
          "The Lord is my shepherd — I shall not want.",
          "Le Seigneur est mon berger : je ne manque de rien.",
          "Bwana ndiye mchungaji wangu; sitahitaji kitu.",
        ),
      },
      {
        reference: "John 10:11-16",
        kind: "theme",
        reason: t(
          "I am the good shepherd; I know my own.",
          "Je suis le bon pasteur ; je connais mes brebis.",
          "Mimi ni mchungaji mwema; nawajua wangu.",
        ),
      },
    ],
  },
  {
    tags: ["mary", "mother", "immaculate", "annunciation", "marie", "maria"],
    verses: [
      {
        reference: "Luke 1:26-38",
        kind: "theme",
        reason: t(
          "Behold the handmaid of the Lord.",
          "Voici la servante du Seigneur.",
          "Tazama mimi ni mjakazi wa Bwana.",
        ),
      },
      {
        reference: "Revelation 12:1-5",
        kind: "theme",
        reason: t(
          "A woman clothed with the sun — the Church’s Marian vision.",
          "Une Femme enveloppée du soleil — vision mariale de l’Église.",
          "Mwanamke amevaa jua — maono ya Kanisa juu ya Maria.",
        ),
      },
    ],
  },
  {
    tags: ["resurrection", "risen", "easter", "résurrection", "ufufuko", "empty tomb"],
    verses: [
      {
        reference: "1 Corinthians 15:3-8",
        kind: "theme",
        reason: t(
          "Christ died, was buried, and was raised — the apostolic kerygma.",
          "Le Christ est mort, enseveli, ressuscité — kérygme apostolique.",
          "Kristo alikufa, akazikwa, akafufuka — hubiri la mitume.",
        ),
      },
      {
        reference: "Romans 6:3-11",
        kind: "theme",
        reason: t(
          "Baptized into his death, we walk in newness of life.",
          "Baptisés dans sa mort, nous marchons en nouveauté de vie.",
          "Tulibatizwa katika kifo chake, twatembea katika uzima mpya.",
        ),
      },
    ],
  },
  {
    tags: ["word", "light", "truth", "verbe", "lumière", "neno", "nuru", "truth"],
    verses: [
      {
        reference: "John 1:1-5",
        kind: "theme",
        reason: t(
          "In the beginning was the Word — light shining in the darkness.",
          "Au commencement était le Verbe — lumière dans les ténèbres.",
          "Hapo mwanzo alikuwako Neno — nuru inayong’aa gizani.",
        ),
      },
      {
        reference: "Psalm 119:105",
        kind: "theme",
        reason: t(
          "Your word is a lamp to my feet.",
          "Ta parole est une lampe pour mes pas.",
          "Neno lako ni taa ya miguu yangu.",
        ),
      },
    ],
  },
  {
    tags: ["israelite", "nathanael", "jacob", "ladder", "son of man", "guile", "deceit"],
    verses: [
      {
        reference: "Genesis 28:10-17",
        kind: "fulfillment",
        reason: t(
          "Jacob’s dream of the ladder opens heaven — fulfilled in Christ.",
          "Le songe de Jacob ouvre le ciel — accompli dans le Christ.",
          "Ndoto ya Yakobo inafungua mbingu — inatimizwa katika Kristo.",
        ),
      },
      {
        reference: "Daniel 7:13-14",
        kind: "theme",
        reason: t(
          "One like a son of man receives everlasting dominion.",
          "Un fils d’homme reçoit une royauté éternelle.",
          "Kama mwana wa Adamu anapewa enzi ya milele.",
        ),
      },
    ],
  },
];

function t(en: string, fr: string, sw: string): LocalizedText {
  return { en, fr, sw };
}
