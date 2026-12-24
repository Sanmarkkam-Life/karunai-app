// The app's own words in English and Italian. KarunAI itself answers in the language of the question.
export type Lang = "en" | "it";

export const T = {
  en: {
    sub: "Guided by the Light of Arut Perum Jothi",
    welcome: "Welcome",
    intro:
      "KarunAI is a free guide to the teachings of Vallalar (Ramalinga Adigal). It answers from our own translations of his writings and names the book it draws from. Ask in any language.",
    purpose: "KarunAI exists to help every soul reach Vallalar's wisdom, until that soul no longer needs KarunAI.",
    try: "Try asking",
    starters: [
      "Who was Vallalar?",
      "What is Jeeva Karunyam?",
      "How do I begin on the path?",
      "What is Arut Perum Jothi?",
      "I am suffering. What does Vallalar say?",
    ],
    placeholder: "Ask about Vallalar's teachings…",
    done: "That is all for today. Come back tomorrow. 🙏",
    thinking: "KarunAI is reading the books… (about 10 seconds)",
    sources: "Passages searched",
    left: (n: number, of: number) => `${n} of ${of} questions left today`,
    note: "KarunAI can make mistakes: check its answers in the books. It is not a substitute for your own inquiry.",
    newChat: "New",
    send: "Send",
    donate: "Donate",
    donateUrl: "https://sanmarkkamlife.org/donate/",
    by: "A free service of Sanmarkkam Life",
    resting: "KarunAI is resting for a moment. Please try again shortly. 🙏",
    offline: "KarunAI needs the internet. Please check your connection and try again. 🙏",
  },
  it: {
    sub: "Guidato dalla Luce di Arut Perum Jothi",
    welcome: "Benvenuto",
    intro:
      "KarunAI è una guida gratuita agli insegnamenti di Vallalar (Ramalinga Adigal). Risponde dalle nostre traduzioni dei suoi scritti e indica il libro da cui attinge. Puoi chiedere in qualsiasi lingua.",
    purpose: "KarunAI esiste per aiutare ogni anima a raggiungere la saggezza di Vallalar, finché non avrà più bisogno di KarunAI.",
    try: "Prova a chiedere",
    starters: [
      "Chi era Vallalar?",
      "Che cos'è Jeeva Karunyam?",
      "Come comincio il cammino?",
      "Che cos'è Arut Perum Jothi?",
      "Sto soffrendo. Che cosa dice Vallalar?",
    ],
    placeholder: "Chiedi degli insegnamenti di Vallalar…",
    done: "Per oggi è tutto. Torna domani. 🙏",
    thinking: "KarunAI sta leggendo i libri… (circa 10 secondi)",
    sources: "Passi consultati",
    left: (n: number, of: number) => `${n} di ${of} domande rimaste oggi`,
    note: "KarunAI può sbagliare: verifica le risposte nei libri. Non sostituisce la tua ricerca interiore.",
    newChat: "Nuova",
    send: "Invia",
    donate: "Dona",
    donateUrl: "https://sanmarkkamlife.org/it/dona/",
    by: "Un servizio gratuito di Sanmarkkam Life",
    resting: "KarunAI si sta riposando un momento. Riprova tra poco. 🙏",
    offline: "KarunAI ha bisogno di internet. Controlla la connessione e riprova. 🙏",
  },
};

export function detectLang(): Lang {
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "it" || q === "en") {
      localStorage.setItem("karunai_app_lang", q);
      return q;
    }
    const saved = localStorage.getItem("karunai_app_lang");
    if (saved === "it" || saved === "en") return saved;
    return navigator.language?.toLowerCase().startsWith("it") ? "it" : "en";
  } catch {
    return "en";
  }
}
export function saveLang(l: Lang) {
  try {
    localStorage.setItem("karunai_app_lang", l);
  } catch {}
}
