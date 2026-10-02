import type { Language } from "./types";

export type PrivacySection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type PrivacyContent = {
  title: string;
  intro: string;
  lastUpdatedLabel: string;
  lastUpdated: string;
  sections: PrivacySection[];
};

const en: PrivacyContent = {
  title: "Privacy Policy",
  intro:
    "Detofa Bible Trivia (“Detofa”, “we”, “us”) provides a Catholic daily verse and trivia experience on the web and in companion apps. This policy explains what information we handle and how we use it.",
  lastUpdatedLabel: "Last updated",
  lastUpdated: "29 September 2026",
  sections: [
    {
      heading: "1. Who this applies to",
      paragraphs: [
        "This policy covers the Detofa web app and any client (such as a mobile app) that uses the same Detofa API to show daily Scripture, quizzes, bookmarks, and scores.",
      ],
    },
    {
      heading: "2. Information we collect",
      paragraphs: [
        "We aim to collect only what is needed to run the product. Depending on how you use Detofa, this may include:",
      ],
      bullets: [
        "Preferences you choose, such as language (English, French, or Swahili) and Bible version, stored in your browser or device (for example in local storage).",
        "Optional saved verses (bookmarks) associated with a simple user identifier. Today the web client uses an anonymous identifier unless a client supplies its own.",
        "Quiz results you submit, such as score, number of questions, percentage, language, and week, so progress can be recorded.",
        "Technical request data that servers normally receive (for example IP address, user agent, and timestamps) in server or hosting logs for reliability and security.",
        "Scripture text and quiz content delivered from our servers or open Bible sources to show today’s reading and trivia — this is product content, not personal profile data.",
      ],
    },
    {
      heading: "3. Information we do not collect",
      paragraphs: [
        "Detofa does not require you to create an account with your name or email to read the daily verse or play trivia.",
        "We do not sell personal information. We do not use third-party advertising SDKs in this web app, and we do not run behavioral ad tracking in the product as shipped.",
      ],
    },
    {
      heading: "4. How we use information",
      paragraphs: ["We use the information above to:"],
      bullets: [
        "Show the correct language, Bible version, and liturgical day’s Scripture and quizzes.",
        "Save bookmarks and quiz scores when you use those features.",
        "Keep the service working, diagnose errors, and improve reliability.",
        "Protect the service against abuse or misuse.",
      ],
    },
    {
      heading: "5. Storage and retention",
      paragraphs: [
        "Language and Bible version preferences stay on your device until you clear site or app data.",
        "Bookmarks and quiz scores may be stored on our database so the feature can work across sessions for the same user identifier.",
        "Server logs are kept only as long as needed for operations and security, then discarded or anonymized according to our hosting practices.",
      ],
    },
    {
      heading: "6. Sharing",
      paragraphs: [
        "We do not sell your information. We may share limited data with infrastructure providers that host the app, database, or network (for example cloud hosting) solely to operate Detofa, under appropriate safeguards.",
        "We may disclose information if required by law or to protect users, the service, or others from harm or abuse.",
      ],
    },
    {
      heading: "7. Children",
      paragraphs: [
        "Detofa is a faith-education product suitable for families. We do not knowingly collect personal contact details from children. If you believe a child has provided personal information to us that should be removed, contact us using the details below and we will take appropriate steps.",
      ],
    },
    {
      heading: "8. Your choices",
      paragraphs: [
        "You can change language and Bible version anytime in Settings.",
        "You can clear local preferences by clearing this site’s storage in your browser (or equivalent app data on a mobile client).",
        "If a future version offers signed-in accounts, account-related controls will be described in an updated policy.",
      ],
    },
    {
      heading: "9. International use",
      paragraphs: [
        "Detofa is offered in English, French, and Swahili. Servers or backups may be located in a country different from where you live. By using the service you understand that information may be processed in those locations as needed to provide Detofa.",
      ],
    },
    {
      heading: "10. Changes to this policy",
      paragraphs: [
        "We may update this Privacy Policy when the product or legal requirements change. The “Last updated” date at the top will change when we do. Continued use after an update means you accept the revised policy.",
      ],
    },
    {
      heading: "11. Contact",
      paragraphs: [
        "Questions about privacy or this policy can be sent to the Detofa team through the support channel listed with the app or project repository you use to obtain Detofa. Please include “Privacy Policy” in the subject so we can respond promptly.",
      ],
    },
  ],
};

const fr: PrivacyContent = {
  title: "Politique de confidentialité",
  intro:
    "Detofa Bible Trivia (« Detofa », « nous ») propose un verset du jour et des quiz bibliques catholiques sur le web et dans des applications associées. Cette politique explique quelles informations nous traitons et comment nous les utilisons.",
  lastUpdatedLabel: "Dernière mise à jour",
  lastUpdated: "29 septembre 2026",
  sections: [
    {
      heading: "1. Champ d’application",
      paragraphs: [
        "Cette politique couvre l’application web Detofa et tout client (par exemple une application mobile) qui utilise la même API Detofa pour afficher l’Écriture du jour, les quiz, les favoris et les scores.",
      ],
    },
    {
      heading: "2. Informations que nous collectons",
      paragraphs: [
        "Nous cherchons à ne collecter que ce qui est nécessaire au service. Selon votre usage, cela peut inclure :",
      ],
      bullets: [
        "Vos préférences (langue — anglais, français ou swahili — et version biblique), stockées sur votre navigateur ou appareil (par exemple dans le stockage local).",
        "Les versets enregistrés (favoris), associés à un identifiant simple. Le client web utilise aujourd’hui un identifiant anonyme, sauf si un client fournit le sien.",
        "Les résultats de quiz que vous envoyez (score, nombre de questions, pourcentage, langue, semaine) pour enregistrer la progression.",
        "Des données techniques de requête habituellement reçues par les serveurs (adresse IP, agent utilisateur, horodatages) dans les journaux d’hébergement, pour la fiabilité et la sécurité.",
        "Le texte biblique et le contenu des quiz fournis par nos serveurs ou des sources bibliques ouvertes — il s’agit du contenu du produit, pas d’un profil personnel.",
      ],
    },
    {
      heading: "3. Informations que nous ne collectons pas",
      paragraphs: [
        "Detofa n’exige pas de créer un compte avec votre nom ou votre e-mail pour lire le verset du jour ou jouer aux quiz.",
        "Nous ne vendons pas d’informations personnelles. Cette application web n’intègre pas de SDK publicitaires tiers et ne fait pas de suivi publicitaire comportemental dans la version livrée.",
      ],
    },
    {
      heading: "4. Utilisation des informations",
      paragraphs: ["Nous utilisons ces informations pour :"],
      bullets: [
        "Afficher la bonne langue, version biblique, lecture du jour et quiz.",
        "Enregistrer les favoris et les scores lorsque vous utilisez ces fonctions.",
        "Assurer le fonctionnement du service, diagnostiquer les erreurs et améliorer la fiabilité.",
        "Protéger le service contre les abus.",
      ],
    },
    {
      heading: "5. Conservation",
      paragraphs: [
        "Les préférences de langue et de version restent sur votre appareil jusqu’à ce que vous effaciez les données du site ou de l’application.",
        "Les favoris et scores peuvent être stockés dans notre base de données pour fonctionner d’une session à l’autre avec le même identifiant.",
        "Les journaux serveur sont conservés seulement le temps nécessaire à l’exploitation et à la sécurité, puis supprimés ou anonymisés selon nos pratiques d’hébergement.",
      ],
    },
    {
      heading: "6. Partage",
      paragraphs: [
        "Nous ne vendons pas vos informations. Nous pouvons partager des données limitées avec des prestataires d’infrastructure (hébergement, base de données, réseau) uniquement pour faire fonctionner Detofa, avec des garanties appropriées.",
        "Nous pouvons divulguer des informations si la loi l’exige ou pour protéger les utilisateurs, le service ou autrui contre un préjudice ou un abus.",
      ],
    },
    {
      heading: "7. Enfants",
      paragraphs: [
        "Detofa est un outil d’éducation de la foi adapté aux familles. Nous ne collectons pas sciemment de coordonnées personnelles auprès d’enfants. Si vous pensez qu’un enfant nous a transmis des informations personnelles à supprimer, contactez-nous comme indiqué ci-dessous et nous prendrons les mesures appropriées.",
      ],
    },
    {
      heading: "8. Vos choix",
      paragraphs: [
        "Vous pouvez changer la langue et la version biblique à tout moment dans Paramètres.",
        "Vous pouvez effacer les préférences locales en vidant le stockage de ce site dans votre navigateur (ou les données équivalentes sur un client mobile).",
        "Si une version future propose des comptes connectés, les contrôles associés seront décrits dans une politique mise à jour.",
      ],
    },
    {
      heading: "9. Usage international",
      paragraphs: [
        "Detofa est proposé en anglais, français et swahili. Les serveurs ou sauvegardes peuvent se trouver dans un autre pays que le vôtre. En utilisant le service, vous comprenez que les informations peuvent y être traitées pour fournir Detofa.",
      ],
    },
    {
      heading: "10. Modifications",
      paragraphs: [
        "Nous pouvons mettre à jour cette politique lorsque le produit ou la réglementation évolue. La date de « Dernière mise à jour » en haut changera alors. Continuer à utiliser le service après une mise à jour vaut acceptation de la politique révisée.",
      ],
    },
    {
      heading: "11. Contact",
      paragraphs: [
        "Pour toute question sur la confidentialité ou cette politique, contactez l’équipe Detofa via le canal d’assistance indiqué avec l’application ou le dépôt du projet. Merci d’indiquer « Politique de confidentialité » dans l’objet pour une réponse rapide.",
      ],
    },
  ],
};

const sw: PrivacyContent = {
  title: "Sera ya Faragha",
  intro:
    "Detofa Bible Trivia (“Detofa”, “sisi”) hutoa aya ya kila siku na trivia ya Kikatoliki kwenye wavuti na programu zinazohusiana. Sera hii inaeleza taarifa tunazoshughulikia na jinsi tunavyozitumia.",
  lastUpdatedLabel: "Ilisasishwa mwisho",
  lastUpdated: "29 Septemba 2026",
  sections: [
    {
      heading: "1. Nani anahusika",
      paragraphs: [
        "Sera hii inahusu programu ya wavuti ya Detofa na mteja yeyote (kama programu ya simu) anayetumia API ileile ya Detofa kuonyesha Maandiko ya siku, maswali, alama zilizohifadhiwa, na alama za jaribio.",
      ],
    },
    {
      heading: "2. Taarifa tunazokusanya",
      paragraphs: [
        "Tunakusanya tu kinachohitajika kuendesha huduma. Kulingana na matumizi yako, hii inaweza kujumuisha:",
      ],
      bullets: [
        "Mapendeleo unayochagua, kama lugha (Kiingereza, Kifaransa, au Kiswahili) na toleo la Biblia, yaliyohifadhiwa kwenye kivinjari au kifaa chako (kwa mfano local storage).",
        "Aya zilizohifadhiwa (alama), zikihusishwa na kitambulisho rahisi cha mtumiaji. Kivinjari cha wavuti hutumia kitambulisho kisichojulikana isipokuwa mteja atoe chake.",
        "Matokeo ya jaribio unayowasilisha — alama, idadi ya maswali, asilimia, lugha, na wiki — ili kurekodi maendeleo.",
        "Data ya kiufundi ya maombi inayopokelewa kawaida na seva (anwani ya IP, user agent, na muda) katika kumbukumbu za uendeshaji kwa uaminifu na usalama.",
        "Maandiko na maudhui ya trivia yanayotolewa na seva zetu au vyanzo vya Biblia vilivyo wazi — hii ni maudhui ya bidhaa, si wasifu wa kibinafsi.",
      ],
    },
    {
      heading: "3. Taarifa tusizokusanyi",
      paragraphs: [
        "Detofa haihitaji ufungue akaunti kwa jina au barua pepe ili kusoma aya ya leo au kucheza trivia.",
        "Hatuuzi taarifa za kibinafsi. Programu hii ya wavuti haitumii SDK za matangazo za wahusika wengine, wala ufuatiliaji wa matangazo wa kitabia katika toleo lililotolewa.",
      ],
    },
    {
      heading: "4. Jinsi tunavyotumia taarifa",
      paragraphs: ["Tunatumia taarifa hizi ili:"],
      bullets: [
        "Kuonyesha lugha sahihi, toleo la Biblia, somo la siku, na maswali.",
        "Kuhifadhi alama za aya na alama za jaribio unapotumia vipengele hivyo.",
        "Kudumisha huduma, kugundua hitilafu, na kuboresha uaminifu.",
        "Kulinda huduma dhidi ya matumizi mabaya.",
      ],
    },
    {
      heading: "5. Uhifadhi na muda",
      paragraphs: [
        "Mapendeleo ya lugha na toleo yanabaki kwenye kifaa chako hadi ufute data ya tovuti au programu.",
        "Alama za aya na alama za jaribio zinaweza kuhifadhiwa kwenye hifadhidata yetu ili vipengele vifanye kazi katika vikao kwa kitambulisho kile kile.",
        "Kumbukumbu za seva zinahifadhiwa muda unaohitajika tu kwa uendeshaji na usalama, kisha kufutwa au kutolewa utambulisho kulingana na mazoea yetu ya uhosti.",
      ],
    },
    {
      heading: "6. Kushiriki",
      paragraphs: [
        "Hatuuzi taarifa zako. Tunaweza kushiriki data ndogo na watoa huduma wa miundombinu (uhosti, hifadhidata, mtandao) ili tu kuendesha Detofa, kwa ulinzi unaofaa.",
        "Tunaweza kutoa taarifa ikiwa sheria inahitaji au ili kulinda watumiaji, huduma, au wengine dhidi ya madhara au matumizi mabaya.",
      ],
    },
    {
      heading: "7. Watoto",
      paragraphs: [
        "Detofa ni zana ya elimu ya imani inayofaa familia. Hatukusanyi kwa kujua maelezo ya mawasiliano ya kibinafsi kutoka kwa watoto. Ukiamini mtoto ametupa taarifa za kibinafsi zinazopaswa kuondolewa, wasiliana nasi kama ilivyo hapa chini na tutachukua hatua zinazofaa.",
      ],
    },
    {
      heading: "8. Chaguo zako",
      paragraphs: [
        "Unaweza kubadilisha lugha na toleo la Biblia wakati wowote katika Mipangilio.",
        "Unaweza kufuta mapendeleo ya ndani kwa kufuta hifadhi ya tovuti hii kwenye kivinjari (au data sambamba kwenye programu ya simu).",
        "Ikiwa toleo la baadaye litatoa akaunti zilizoingia, udhibiti utaelezwa katika sera iliyosasishwa.",
      ],
    },
    {
      heading: "9. Matumizi ya kimataifa",
      paragraphs: [
        "Detofa inapatikana kwa Kiingereza, Kifaransa, na Kiswahili. Seva au nakala za akiba zinaweza kuwa nchini tofauti na ulipo. Kwa kutumia huduma, unaelewa taarifa zinaweza kushughulikiwa pale ili kutoa Detofa.",
      ],
    },
    {
      heading: "10. Mabadiliko ya sera",
      paragraphs: [
        "Tunaweza kusasisha Sera hii ya Faragha pale bidhaa au mahitaji ya kisheria yanapobadilika. Tarehe ya “Ilisasishwa mwisho” juu itabadilika. Kuendelea kutumia baada ya sasisho kunamaanisha unakubali sera iliyorekebishwa.",
      ],
    },
    {
      heading: "11. Wasiliana",
      paragraphs: [
        "Maswali kuhusu faragha au sera hii yanaweza kutumwa kwa timu ya Detofa kupitia kituo cha msaada kilichoorodheshwa na programu au hifadhi ya mradi. Tafadhali andika “Sera ya Faragha” kwenye kichwa cha ujumbe ili tujibu haraka.",
      ],
    },
  ],
};

export const privacyContent: Record<Language, PrivacyContent> = {
  en,
  fr,
  sw,
};

export function getPrivacyContent(language: Language): PrivacyContent {
  return privacyContent[language] ?? privacyContent.en;
}
