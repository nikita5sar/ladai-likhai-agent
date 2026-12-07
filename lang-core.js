/* ============================================================
   लडाई-लिखाई एजेंट — Language Core (v1.1)
   Schema + shared definitions. 10 Indian languages + English
   ============================================================ */

const LANGS = {
  hi: "हिंदी (Hindi)",
  en: "English",
  bn: "বাংলা (Bengali)",
  ta: "தமிழ் (Tamil)",
  te: "తెలుగు (Telugu)",
  mr: "मराठी (Marathi)",
  gu: "ગુજરાતી (Gujarati)",
  kn: "ಕನ್ನಡ (Kannada)",
  ml: "മലയാളം (Malayalam)",
  pa: "ਪੰਜਾਬੀ (Punjabi)"
};

const LOCALES = {
  hi: "hi-IN", en: "en-IN", bn: "bn-IN", ta: "ta-IN", te: "te-IN",
  mr: "mr-IN", gu: "gu-IN", kn: "kn-IN", ml: "ml-IN", pa: "pa-IN"
};

/* Each language file does Object.assign(LANGDATA, { xx: {...} }) */
const LANGDATA = {};
