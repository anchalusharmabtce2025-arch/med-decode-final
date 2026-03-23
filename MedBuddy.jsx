import { useState, useRef, useEffect, useCallback } from "react";

// ─── THEME ────────────────────────────────────────────────────────────────────
const THEMES = {
  dark: {
    bg: "#060d1a", panel: "#0c1828", card: "#0f2035", cardHover: "#132640",
    teal: "#00e5b0", tealDim: "#00e5b015", tealBdr: "#00e5b030",
    blue: "#38bdf8", warn: "#f59e0b", danger: "#f87171",
    text: "#e2f0ff", sub: "#7da3c0", border: "#1a3a55",
    glass: "rgba(15,32,53,0.92)", navBg: "rgba(6,13,26,0.95)",
    inputBg: "#0c1828", shadow: "0 8px 32px rgba(0,229,176,0.10)",
  },
  light: {
    bg: "#f0f7ff", panel: "#ffffff", card: "#e8f4ff", cardHover: "#d6ecff",
    teal: "#008f6e", tealDim: "#008f6e18", tealBdr: "#008f6e40",
    blue: "#0369a1", warn: "#d97706", danger: "#dc2626",
    text: "#0f2035", sub: "#4a7a9b", border: "#bdd8ef",
    glass: "rgba(240,247,255,0.95)", navBg: "rgba(240,247,255,0.97)",
    inputBg: "#f8fbff", shadow: "0 8px 32px rgba(0,143,110,0.10)",
  },
};

// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────
const T = {
  en: {
    tagline: "IAR UDAAN HACKATHON 2026 · PROBLEM #03",
    heroTitle1: "Your doctor spoke.",
    heroTitle2: "Now understand every word.",
    heroSub: "Upload a prescription, record your doctor visit, or photograph your medicine. MedBuddy converts medical jargon to plain language — safely, faithfully.",
    getStarted: "Get Started Free",
    learnMore: "See How It Works",
    features: "Everything you need",
    featSub: "MedBuddy handles the complexity so you can focus on getting better.",
    loginTitle: "Welcome Back",
    loginSub: "Sign in to your MedBuddy account",
    signupTitle: "Create Account",
    signupSub: "Join MedBuddy — your health, simplified",
    email: "Email Address", password: "Password", name: "Full Name",
    login: "Sign In", signup: "Create Account",
    noAccount: "Don't have an account?", hasAccount: "Already have an account?",
    analyze: "🚀 Analyze with MedBuddy AI",
    analyzing: "🔬 Analyzing with Claude AI...",
    prescription: "Prescription / Discharge",
    audioSession: "Doctor Session Audio",
    medicinePhoto: "Medicine Photo",
    home: "🏠 Home", history: "📋 History", expenses: "💰 Expenses",
    logout: "Logout",
    options: "⚙️ Options & Notifications",
    patientAge: "Patient Age (optional)", outputLang: "Output Language",
    mobile: "📱 Mobile (SMS)", whatsapp: "💬 WhatsApp",
    diagnosis: "Diagnosis", medications: "Medications",
    sideEffects: "Side Effects", followup: "Follow-up",
    jargon: "Jargon", reminders: "Reminders",
    shareFam: "SHARE WITH FAMILY",
    copyBtn: "📋 Copy",
    newAnalysis: "← New",
    emergencyAlert: "🚨 Emergency Alert",
    emergencyMsg: "Send emergency alert to family",
    alertSent: "✓ Alert sent!",
    monthlyExpenses: "Monthly Medicine Expenses",
    addExpense: "Add Expense",
    medicineName: "Medicine Name", cost: "Cost (₹)", qty: "Qty",
    totalMonthly: "Estimated Monthly Total",
    budget: "Set Monthly Budget (₹)",
    overBudget: "Over Budget!",
    withinBudget: "Within Budget ✓",
    historyTitle: "Prescription History",
    clearAll: "Clear All",
    noHistory: "No prescriptions analyzed yet.",
    safetyNote: "🔒 Safety Guarantee: MedBuddy only explains what your doctor prescribed. It never adds medical advice, suggests alternatives, or introduces outside information.",
    dropDoc: "Drop prescription, discharge summary, or handwritten note",
    dropDocSub: "PDF · JPG · PNG · Handwritten images supported",
    pasteText: "— or paste text directly —",
    pastePlaceholder: "Paste prescription text or discharge summary here...",
    recordSession: "Record Session", uploadAudio: "Upload Audio",
    startRec: "● Start Recording", stopRec: "■ Stop Recording",
    transcript: "Conversation Transcript",
    transcriptPH: "Doctor: You have mild hypertension. Take Amlodipine 5mg once daily...",
    medicinePH: "Photograph your medicine strip, bottle, or packaging",
    medicinePHSub: "Strip · Bottle · Packet · Blister pack",
    refillCalendar: "📅 Refill Calendar",
    refillDue: "Refill Due",
    addRefill: "Add Refill Reminder",
    daysLeft: "days left",
  },
  hi: {
    tagline: "IAR UDAAN HACKATHON 2026 · समस्या #03",
    heroTitle1: "आपके डॉक्टर ने बात की।",
    heroTitle2: "अब हर शब्द समझें।",
    heroSub: "प्रिस्क्रिप्शन अपलोड करें, डॉक्टर विज़िट रिकॉर्ड करें, या दवाई की फ़ोटो लें। MedBuddy मेडिकल शब्दों को सरल भाषा में बदलता है।",
    getStarted: "मुफ़्त शुरू करें",
    learnMore: "देखें कैसे काम करता है",
    features: "सब कुछ जो आपको चाहिए",
    featSub: "MedBuddy जटिलता संभालता है ताकि आप ठीक होने पर ध्यान दे सकें।",
    loginTitle: "वापस स्वागत है",
    loginSub: "अपने MedBuddy खाते में साइन इन करें",
    signupTitle: "खाता बनाएं",
    signupSub: "MedBuddy से जुड़ें — आपका स्वास्थ्य, सरल",
    email: "ईमेल पता", password: "पासवर्ड", name: "पूरा नाम",
    login: "साइन इन", signup: "खाता बनाएं",
    noAccount: "खाता नहीं है?", hasAccount: "पहले से खाता है?",
    analyze: "🚀 MedBuddy AI से विश्लेषण करें",
    analyzing: "🔬 Claude AI से विश्लेषण हो रहा है...",
    prescription: "प्रिस्क्रिप्शन / डिस्चार्ज",
    audioSession: "डॉक्टर सेशन ऑडियो",
    medicinePhoto: "दवाई की फ़ोटो",
    home: "🏠 होम", history: "📋 इतिहास", expenses: "💰 खर्च",
    logout: "लॉगआउट",
    options: "⚙️ विकल्प और सूचनाएं",
    patientAge: "मरीज़ की उम्र (वैकल्पिक)", outputLang: "आउटपुट भाषा",
    mobile: "📱 मोबाइल (SMS)", whatsapp: "💬 WhatsApp",
    diagnosis: "निदान", medications: "दवाइयां",
    sideEffects: "दुष्प्रभाव", followup: "अनुवर्ती",
    jargon: "शब्दावली", reminders: "रिमाइंडर",
    shareFam: "परिवार के साथ साझा करें",
    copyBtn: "📋 कॉपी",
    newAnalysis: "← नया",
    emergencyAlert: "🚨 आपातकालीन अलर्ट",
    emergencyMsg: "परिवार को आपातकालीन अलर्ट भेजें",
    alertSent: "✓ अलर्ट भेजा गया!",
    monthlyExpenses: "मासिक दवाई खर्च",
    addExpense: "खर्च जोड़ें",
    medicineName: "दवाई का नाम", cost: "कीमत (₹)", qty: "मात्रा",
    totalMonthly: "अनुमानित मासिक कुल",
    budget: "मासिक बजट सेट करें (₹)",
    overBudget: "बजट से अधिक!",
    withinBudget: "बजट में ✓",
    historyTitle: "प्रिस्क्रिप्शन इतिहास",
    clearAll: "सब साफ़ करें",
    noHistory: "अभी तक कोई प्रिस्क्रिप्शन विश्लेषण नहीं हुआ।",
    safetyNote: "🔒 सुरक्षा गारंटी: MedBuddy केवल वही बताता है जो डॉक्टर ने लिखा है। यह कोई अतिरिक्त सलाह नहीं देता।",
    dropDoc: "प्रिस्क्रिप्शन, डिस्चार्ज समरी या हस्तलिखित नोट यहाँ छोड़ें",
    dropDocSub: "PDF · JPG · PNG · हस्तलिखित छवियां समर्थित",
    pasteText: "— या सीधे टेक्स्ट पेस्ट करें —",
    pastePlaceholder: "यहाँ प्रिस्क्रिप्शन टेक्स्ट पेस्ट करें...",
    recordSession: "सेशन रिकॉर्ड करें", uploadAudio: "ऑडियो अपलोड करें",
    startRec: "● रिकॉर्डिंग शुरू करें", stopRec: "■ रिकॉर्डिंग रोकें",
    transcript: "बातचीत ट्रांसक्रिप्ट",
    transcriptPH: "डॉक्टर: आपको हल्का उच्च रक्तचाप है। Amlodipine 5mg रोज़ सुबह लें...",
    medicinePH: "अपनी दवाई की स्ट्रिप, बोतल या पैकेजिंग की फ़ोटो लें",
    medicinePHSub: "स्ट्रिप · बोतल · पैकेट · ब्लिस्टर पैक",
    refillCalendar: "📅 रिफिल कैलेंडर",
    refillDue: "रिफिल की तारीख",
    addRefill: "रिफिल रिमाइंडर जोड़ें",
    daysLeft: "दिन बाकी",
  },
  gu: {
    tagline: "IAR UDAAN HACKATHON 2026 · સમસ્યા #03",
    heroTitle1: "તમારા ડૉક્ટરે વાત કરી.",
    heroTitle2: "હવે દરેક શબ્દ સમજો.",
    heroSub: "પ્રિસ્ક્રિપ્શન અપલોડ કરો, ડૉક્ટર મુલાકાત રેકોર્ડ કરો, અથવા દવાનો ફોટો લો. MedBuddy તબીબી શબ્દો સરળ ભાષામાં બદલે છે.",
    getStarted: "મફત શરૂ કરો",
    learnMore: "કેવી રીતે કામ કરે છે",
    features: "તમારે જોઈ​એ તે બધું",
    featSub: "MedBuddy જટિલતા સંભાળે છે જેથી તમે સ્વસ્થ થવા પર ધ્યાન આપી શકો.",
    loginTitle: "પુનઃ સ્વાગત છે",
    loginSub: "તમારા MedBuddy એકાઉન્ટમાં સાઇન ઇન કરો",
    signupTitle: "એકાઉન્ટ બનાવો",
    signupSub: "MedBuddy સાથે જોડાઓ — તમારું સ્વાસ્થ્ય, સરળ",
    email: "ઇમેઇલ સરનામું", password: "પાસવર્ડ", name: "પૂરું નામ",
    login: "સાઇન ઇન", signup: "એકાઉન્ટ બનાવો",
    noAccount: "એકાઉન્ટ નથી?", hasAccount: "પહેલેથી એકાઉન્ટ છે?",
    analyze: "🚀 MedBuddy AI સાથે વિશ્લેષણ કરો",
    analyzing: "🔬 Claude AI સાથે વિશ્લેષણ થઈ રહ્યું છે...",
    prescription: "પ્રિસ્ક્રિપ્શન / ડિસ્ચાર્જ",
    audioSession: "ડૉક્ટર સેશન ઓડિયો",
    medicinePhoto: "દવાનો ફોટો",
    home: "🏠 હોમ", history: "📋 ઇતિહાસ", expenses: "💰 ખર્ચ",
    logout: "લૉગઆઉટ",
    options: "⚙️ વિકલ્પો અને સૂચનાઓ",
    patientAge: "દર્દીની ઉંમર (વૈકલ્પિક)", outputLang: "આઉટપુટ ભાષા",
    mobile: "📱 મોબાઇલ (SMS)", whatsapp: "💬 WhatsApp",
    diagnosis: "નિદાન", medications: "દવાઓ",
    sideEffects: "આડ અસરો", followup: "ફૉલો-અપ",
    jargon: "શબ્દાવળી", reminders: "રિમાઇન્ડર",
    shareFam: "પરિવાર સાથે શેર કરો",
    copyBtn: "📋 કૉપિ",
    newAnalysis: "← નવું",
    emergencyAlert: "🚨 કટોકટી ચેતવણી",
    emergencyMsg: "પરિવારને કટોકટી ચેતવણી મોકલો",
    alertSent: "✓ ચેતવણી મોકલાઈ!",
    monthlyExpenses: "માસિક દવા ખર્ચ",
    addExpense: "ખર્ચ ઉમેરો",
    medicineName: "દવાનું નામ", cost: "કિંમત (₹)", qty: "જથ્થો",
    totalMonthly: "અંદાજિત માસિક કુલ",
    budget: "માસિક બજેટ સેટ કરો (₹)",
    overBudget: "બજેટ કરતાં વધુ!",
    withinBudget: "બજેટમાં ✓",
    historyTitle: "પ્રિસ્ક્રિپ્શन ઇतिहास",
    clearAll: "બધું સાફ કરો",
    noHistory: "હજી સુધી કોઈ પ્રિસ્ક્રિป્શન વિશ્લેષણ થયું નથી.",
    safetyNote: "🔒 સુરક્ષા ગેરેન્ટી: MedBuddy ફક્ત ડૉક્ટરે જે લખ્યું છે તે જ સમજાવે છે.",
    dropDoc: "પ્રિસ્ક્રિプ્શन, ડिस्चार्ज सारांश या हाता से लिखी नोट यहां छोड़ें",
    dropDocSub: "PDF · JPG · PNG · હસ્તલિખિત છબીઓ સમર્થિત",
    pasteText: "— અથવા સીધો ટેક્સ્ટ પેસ્ટ કરો —",
    pastePlaceholder: "અહીં પ્રિસ્ક્રિপ્શن ટેક્સ્ट પેس्ट करें...",
    recordSession: "સेशन रेकॉर्ड करें", uploadAudio: "ऑडियो अपलोड करें",
    startRec: "● रेकॉर्डिंग शुरू करें", stopRec: "■ रेकॉर्डिंग रोकें",
    transcript: "बातचीत ट्रांसक्रिप्ट",
    transcriptPH: "ডॉক্টর: আপনার হালকা উচ্চ রক্তচাপ আছে...",
    medicinePH: "તમારી દવા સ્ट्रिप, बोतल या पैকेজिंग का ফोटো লો",
    medicinePHSub: "સ્ट્રিप · બोतल · पैकেट ·블리스터 पैक",
    refillCalendar: "📅 રিفिल कैلेंडर",
    refillDue: "रिफिल की तारीख",
    addRefill: "রিफিল রিমাইন্ডার যোগ করুন",
    daysLeft: "दिवस बाकी",
  },
};

// ─── AI SYSTEM PROMPT ─────────────────────────────────────────────────────────
const SYS = `You are MedBuddy — a strict medical document simplifier.
RULES (never break these):
1. Only extract/simplify information present in the document/audio transcript. Never add, infer, or suggest anything outside it.
2. Never suggest alternative medicines or extra medical advice.
3. Medication dosage and timing must match the source EXACTLY.
4. If audio transcript is provided, extract prescription details from it as if it were a written prescription.
5. If a medication photo is provided, identify the medicine name and relate to any visible prescription details.
6. Always respond in the language specified in the prompt (English, Hindi, or Gujarati).

Respond ONLY with a valid JSON object (no markdown, no extra text):
{
  "one_line_summary": "string",
  "plain_diagnosis": "string — friendly, jargon-free explanation",
  "medications": [
    { "name": "exact name", "dosage": "exact dosage", "timing": "e.g. 8:00 AM, 9:00 PM", "timing_24": ["08:00","21:00"], "days": "duration", "instructions": "e.g. after food", "estimated_cost_inr": 0 }
  ],
  "side_effects": [
    { "medicine": "name", "watch_for": "2-3 side effects", "call_doctor_if": "red flag symptoms" }
  ],
  "followup": [
    { "type": "test|diet|activity|appointment", "item": "description" }
  ],
  "jargon": [
    { "term": "medical term", "plain": "plain meaning" }
  ],
  "doctor_instructions": ["instruction 1", "instruction 2"],
  "refill_days": 30
}`;

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const toB64 = (file) => new Promise((res, rej) => {
  const r = new FileReader();
  r.onload = () => res(r.result.split(",")[1]);
  r.onerror = rej;
  r.readAsDataURL(file);
});

const callClaude = async (messages) => {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, system: SYS, messages }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  const text = data.content.map(b => b.text || "").join("");
  return JSON.parse(text.replace(/```json|```/g, "").trim());
};

const TABS = [
  { id: "diagnosis",   icon: "🩺", key: "diagnosis"   },
  { id: "medications", icon: "💊", key: "medications" },
  { id: "sideeffects", icon: "⚠️",  key: "sideEffects" },
  { id: "followup",    icon: "✅", key: "followup"    },
  { id: "jargon",      icon: "📖", key: "jargon"      },
  { id: "schedule",    icon: "🔔", key: "reminders"   },
  { id: "refill",      icon: "📅", key: "refillCalendar" },
];

const LANG_OPTS = ["English", "Hindi", "Gujarati"];
const LANG_CODE = { English: "en", Hindi: "hi", Gujarati: "gu" };

// ─── STYLES ───────────────────────────────────────────────────────────────────
const mkInput = (C) => ({
  width: "100%", background: C.inputBg, border: `1px solid ${C.border}`,
  borderRadius: 8, padding: "10px 14px", color: C.text,
  fontFamily: "inherit", fontSize: 14, outline: "none", boxSizing: "border-box",
  transition: "border-color .2s, box-shadow .2s",
});

// ─── LANDING HERO ─────────────────────────────────────────────────────────────
function LandingPage({ C, t, onGetStarted, onLogin, uiLang, setUiLang, isDark, setIsDark }) {
  const features = [
    { icon: "🩺", title: uiLang === "en" ? "Smart Diagnosis" : uiLang === "hi" ? "स्मार्ट निदान" : "સ્માર્ટ નિદાન", desc: uiLang === "en" ? "Plain-language explanation of your condition" : uiLang === "hi" ? "आपकी स्थिति की सरल व्याख्या" : "તમારી સ્થિતિ સ₝ળ સ્પষ્ટીκɾ" },
    { icon: "💊", title: uiLang === "en" ? "Medication Schedule" : uiLang === "hi" ? "दवाई अनुसूची" : "દवाई शेड्यूल", desc: uiLang === "en" ? "Exact timings extracted from your prescription" : uiLang === "hi" ? "प्रिस्क्रिप्शन से सटीक समय" : "પ્ریस્ক્ρ¿ΑΓ⊥⊥⊥" },
    { icon: "🎙️", title: uiLang === "en" ? "Audio Analysis" : uiLang === "hi" ? "ऑडियो विश्लेषण" : "ઓडियो विश्लेषण", desc: uiLang === "en" ? "Record or upload your doctor session" : uiLang === "hi" ? "डॉक्टर सेशन रिकॉर्ड करें" : "ডॉक্টর সেশন রেকর্ড করুন" },
    { icon: "📷", title: uiLang === "en" ? "Medicine Recognition" : uiLang === "hi" ? "दवाई पहचान" : "दवा ओळख", desc: uiLang === "en" ? "Photo your medicine, we identify it" : uiLang === "hi" ? "दवाई की फ़ोटो से पहचान" : "दवाई फोटो ओळख" },
    { icon: "🚨", title: uiLang === "en" ? "Emergency Alerts" : uiLang === "hi" ? "आपातकालीन अलर्ट" : "ઇมержेন्সी अलर्ट", desc: uiLang === "en" ? "One-tap family alert system" : uiLang === "hi" ? "एक-क्लिक परिवार अलर्ट" : "एक क्लिक परिवार अलर्ट" },
    { icon: "💰", title: uiLang === "en" ? "Expense Tracker" : uiLang === "hi" ? "खर्च ट्रैकर" : "খরচ ট্র্যাকার", desc: uiLang === "en" ? "Monthly medicine budget management" : uiLang === "hi" ? "मासिक दवाई बजट प्रबंधन" : "माসিक दवाई बजट व्यवস्था" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "'DM Serif Display', Georgia, serif" }}>
      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: C.navBg, backdropFilter: "blur(24px)", borderBottom: `1px solid ${C.border}`, padding: "0 5vw" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", height: 64, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 38, height: 38, background: `linear-gradient(135deg,${C.teal},${C.blue})`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🏥</div>
            <span style={{ fontSize: 22, fontWeight: 700, color: C.teal, letterSpacing: -0.5 }}>MedBuddy</span>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
            {/* Language toggle */}
            <div style={{ display: "flex", background: C.card, borderRadius: 20, border: `1px solid ${C.border}`, overflow: "hidden" }}>
              {["en", "hi", "gu"].map(l => (
                <button key={l} onClick={() => setUiLang(l)} style={{
                  padding: "5px 13px", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 12, fontWeight: 700,
                  background: uiLang === l ? C.teal : "transparent", color: uiLang === l ? C.bg : C.sub, transition: "all .2s"
                }}>{l === "en" ? "EN" : l === "hi" ? "हि" : "ગુ"}</button>
              ))}
            </div>
            {/* Dark/Light toggle */}
            <button onClick={() => setIsDark(d => !d)} style={{
              width: 38, height: 38, borderRadius: "50%", border: `1px solid ${C.border}`,
              background: C.card, cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center"
            }}>{isDark ? "☀️" : "🌙"}</button>
            <button onClick={onLogin} style={{
              padding: "8px 20px", background: "transparent", border: `1.5px solid ${C.teal}`,
              borderRadius: 8, color: C.teal, cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 600
            }}>{t.login}</button>
            <button onClick={onGetStarted} style={{
              padding: "8px 20px", background: `linear-gradient(135deg,${C.teal},${C.blue})`,
              border: "none", borderRadius: 8, color: C.bg, cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 700
            }}>{t.getStarted}</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "90px 5vw 70px", textAlign: "center" }}>
        <div style={{ display: "inline-block", background: C.tealDim, border: `1px solid ${C.tealBdr}`, borderRadius: 20, padding: "5px 18px", fontSize: 11, color: C.teal, fontFamily: "monospace", letterSpacing: 1.2, marginBottom: 24 }}>{t.tagline}</div>
        <h1 style={{ fontSize: "clamp(36px,6vw,72px)", fontWeight: 700, margin: "0 0 16px", lineHeight: 1.1, letterSpacing: -1 }}>
          {t.heroTitle1}<br />
          <span style={{ background: `linear-gradient(90deg,${C.teal},${C.blue})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{t.heroTitle2}</span>
        </h1>
        <p style={{ color: C.sub, fontSize: 18, maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.7, fontFamily: "sans-serif" }}>{t.heroSub}</p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={onGetStarted} style={{
            padding: "16px 36px", background: `linear-gradient(135deg,${C.teal},${C.blue})`,
            border: "none", borderRadius: 12, color: C.bg, fontSize: 16, fontWeight: 700,
            cursor: "pointer", fontFamily: "inherit", boxShadow: `0 8px 30px ${C.teal}35`, letterSpacing: 0.3
          }}>{t.getStarted} →</button>
          <button onClick={onLogin} style={{
            padding: "16px 36px", background: "transparent", border: `1.5px solid ${C.border}`,
            borderRadius: 12, color: C.text, fontSize: 16, fontWeight: 600,
            cursor: "pointer", fontFamily: "inherit"
          }}>{t.learnMore}</button>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 60, flexWrap: "wrap" }}>
          {[["3", uiLang === "en" ? "Input Modes" : uiLang === "hi" ? "इनपुट मोड" : "ઇनपुट मोड"], ["3", uiLang === "en" ? "Languages" : uiLang === "hi" ? "भाषाएं" : "ভাষা"], ["100%", uiLang === "en" ? "Safe & Private" : uiLang === "hi" ? "सुरक्षित" : "सुरक्षित"]].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 36, fontWeight: 700, color: C.teal, lineHeight: 1 }}>{v}</div>
              <div style={{ color: C.sub, fontSize: 14, fontFamily: "sans-serif", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 5vw 80px" }}>
        <h2 style={{ textAlign: "center", fontSize: "clamp(24px,4vw,40px)", marginBottom: 10 }}>{t.features}</h2>
        <p style={{ textAlign: "center", color: C.sub, fontFamily: "sans-serif", marginBottom: 50 }}>{t.featSub}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 }}>
          {features.map((f, i) => (
            <div key={i} style={{
              background: C.panel, border: `1px solid ${C.border}`, borderRadius: 16,
              padding: 24, transition: "transform .2s, box-shadow .2s",
              cursor: "default"
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = C.shadow; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
            >
              <div style={{ fontSize: 36, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>{f.title}</div>
              <div style={{ color: C.sub, fontSize: 14, fontFamily: "sans-serif", lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${C.border}`, padding: "30px 5vw", textAlign: "center", color: C.sub, fontFamily: "sans-serif", fontSize: 13 }}>
        MedBuddy · IAR Udaan Hackathon 2026 · Made with ❤️ for better health literacy
      </footer>
    </div>
  );
}

// ─── AUTH PAGE ────────────────────────────────────────────────────────────────
function AuthPage({ C, t, mode, onAuth, onSwitch, uiLang, setUiLang, isDark, setIsDark }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const IS = mkInput(C);

  const submit = () => {
    if (!email || !pass) { setErr("Please fill all fields."); return; }
    if (mode === "signup" && !name) { setErr("Please enter your name."); return; }
    onAuth({ name: name || email.split("@")[0], email });
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "'DM Serif Display', Georgia, serif" }}>
      <div style={{ position: "absolute", top: 20, right: 20, display: "flex", gap: 10 }}>
        <div style={{ display: "flex", background: C.card, borderRadius: 20, border: `1px solid ${C.border}`, overflow: "hidden" }}>
          {["en", "hi", "gu"].map(l => (
            <button key={l} onClick={() => setUiLang(l)} style={{ padding: "5px 12px", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 12, fontWeight: 700, background: uiLang === l ? C.teal : "transparent", color: uiLang === l ? C.bg : C.sub }}>{l === "en" ? "EN" : l === "hi" ? "हि" : "ગુ"}</button>
          ))}
        </div>
        <button onClick={() => setIsDark(d => !d)} style={{ width: 36, height: 36, borderRadius: "50%", border: `1px solid ${C.border}`, background: C.card, cursor: "pointer", fontSize: 16 }}>{isDark ? "☀️" : "🌙"}</button>
      </div>

      <div style={{ width: "100%", maxWidth: 440 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, background: `linear-gradient(135deg,${C.teal},${C.blue})`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 14px" }}>🏥</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: C.teal }}>MedBuddy</div>
          <h2 style={{ fontSize: 20, margin: "6px 0 4px", color: C.text }}>{mode === "login" ? t.loginTitle : t.signupTitle}</h2>
          <p style={{ color: C.sub, fontSize: 14, fontFamily: "sans-serif" }}>{mode === "login" ? t.loginSub : t.signupSub}</p>
        </div>

        <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 20, padding: 32 }}>
          {mode === "signup" && (
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, color: C.sub, display: "block", marginBottom: 6, fontFamily: "sans-serif" }}>{t.name}</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" style={IS} />
            </div>
          )}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, color: C.sub, display: "block", marginBottom: 6, fontFamily: "sans-serif" }}>{t.email}</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" style={IS} />
          </div>
          <div style={{ marginBottom: 22 }}>
            <label style={{ fontSize: 12, color: C.sub, display: "block", marginBottom: 6, fontFamily: "sans-serif" }}>{t.password}</label>
            <input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" style={IS} />
          </div>
          {err && <div style={{ padding: "9px 14px", background: "#ef444418", border: "1px solid #ef444440", borderRadius: 8, color: "#f87171", fontSize: 13, marginBottom: 16, fontFamily: "sans-serif" }}>⚠️ {err}</div>}
          <button onClick={submit} style={{
            width: "100%", padding: "13px", background: `linear-gradient(135deg,${C.teal},${C.blue})`,
            border: "none", borderRadius: 10, color: C.bg, fontSize: 15, fontWeight: 700,
            cursor: "pointer", fontFamily: "inherit", letterSpacing: 0.3
          }}>{mode === "login" ? t.login : t.signup}</button>
          <div style={{ textAlign: "center", marginTop: 18, fontFamily: "sans-serif", fontSize: 14, color: C.sub }}>
            {mode === "login" ? t.noAccount : t.hasAccount}{" "}
            <button onClick={onSwitch} style={{ background: "none", border: "none", color: C.teal, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>
              {mode === "login" ? t.signup : t.login}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── EMERGENCY ALERT ─────────────────────────────────────────────────────────
function EmergencyAlert({ C, t, phone, waNum }) {
  const [sent, setSent] = useState(false);
  const [contacts, setContacts] = useState(() => {
    try { return JSON.parse(localStorage.getItem("mb_contacts") || "[]"); } catch { return []; }
  });
  const [newContact, setNewContact] = useState("");
  const IS = mkInput(C);

  const sendAlert = () => {
    const msg = "🚨 EMERGENCY: Your family member needs immediate medical assistance! This alert was sent via MedBuddy.";
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("🚨 Emergency Alert Sent", { body: msg });
    }
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const addContact = () => {
    if (!newContact) return;
    const updated = [...contacts, newContact];
    setContacts(updated);
    localStorage.setItem("mb_contacts", JSON.stringify(updated));
    setNewContact("");
  };

  return (
    <div style={{ background: "#ef444414", border: "1px solid #ef444440", borderRadius: 14, padding: 20, marginBottom: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <span style={{ fontSize: 22 }}>🚨</span>
        <div style={{ fontWeight: 700, color: "#f87171", fontSize: 16 }}>{t.emergencyAlert}</div>
      </div>
      <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
        <input value={newContact} onChange={e => setNewContact(e.target.value)} placeholder="+91 9876543210" style={{ ...IS, flex: 1 }} />
        <button onClick={addContact} style={{ padding: "10px 16px", background: "#ef444420", border: "1px solid #ef444440", borderRadius: 8, color: "#f87171", cursor: "pointer", fontFamily: "inherit", fontWeight: 700, whiteSpace: "nowrap" }}>+ Add</button>
      </div>
      {contacts.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
          {contacts.map((c, i) => (
            <span key={i} style={{ background: "#ef444418", border: "1px solid #ef444430", borderRadius: 6, padding: "3px 10px", color: "#f87171", fontSize: 12 }}>
              {c} <button onClick={() => { const u = contacts.filter((_, j) => j !== i); setContacts(u); localStorage.setItem("mb_contacts", JSON.stringify(u)); }} style={{ background: "none", border: "none", color: "#f87171", cursor: "pointer", marginLeft: 4 }}>×</button>
            </span>
          ))}
        </div>
      )}
      <button onClick={sendAlert} style={{
        width: "100%", padding: "12px", background: sent ? "#16a34a" : "linear-gradient(135deg,#ef4444,#dc2626)",
        border: "none", borderRadius: 10, color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "background .3s"
      }}>
        {sent ? t.alertSent : t.emergencyMsg}
      </button>
    </div>
  );
}

// ─── EXPENSE TRACKER ──────────────────────────────────────────────────────────
function ExpenseTracker({ C, t, medications }) {
  const [expenses, setExpenses] = useState(() => {
    try { return JSON.parse(localStorage.getItem("mb_expenses") || "[]"); } catch { return []; }
  });
  const [budget, setBudget] = useState(() => localStorage.getItem("mb_budget") || "");
  const [form, setForm] = useState({ name: "", cost: "", qty: "1" });
  const IS = mkInput(C);

  useEffect(() => {
    if (medications?.length) {
      const auto = medications.filter(m => m.estimated_cost_inr > 0).map(m => ({
        name: m.name, cost: m.estimated_cost_inr, qty: 1, auto: true,
      }));
      if (auto.length) {
        const saved = JSON.parse(localStorage.getItem("mb_expenses") || "[]");
        const merged = [...saved.filter(e => !e.auto), ...auto];
        setExpenses(merged);
        localStorage.setItem("mb_expenses", JSON.stringify(merged));
      }
    }
  }, [medications]);

  const addExpense = () => {
    if (!form.name || !form.cost) return;
    const e = { name: form.name, cost: parseFloat(form.cost), qty: parseInt(form.qty) || 1 };
    const updated = [...expenses, e];
    setExpenses(updated);
    localStorage.setItem("mb_expenses", JSON.stringify(updated));
    setForm({ name: "", cost: "", qty: "1" });
  };

  const total = expenses.reduce((s, e) => s + (e.cost * e.qty), 0);
  const over = budget && total > parseFloat(budget);

  return (
    <div>
      <h2 style={{ margin: "0 0 20px", color: C.teal, fontSize: 22 }}>{t.monthlyExpenses}</h2>
      <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 16, padding: 22, marginBottom: 18 }}>
        <label style={{ fontSize: 12, color: C.sub, fontFamily: "sans-serif" }}>{t.budget}</label>
        <input type="number" value={budget} onChange={e => { setBudget(e.target.value); localStorage.setItem("mb_budget", e.target.value); }}
          placeholder="e.g. 2000" style={{ ...IS, marginTop: 6, marginBottom: 14 }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 10, alignItems: "end" }}>
          <div>
            <label style={{ fontSize: 11, color: C.sub, display: "block", marginBottom: 5, fontFamily: "sans-serif" }}>{t.medicineName}</label>
            <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} style={IS} />
          </div>
          <div>
            <label style={{ fontSize: 11, color: C.sub, display: "block", marginBottom: 5, fontFamily: "sans-serif" }}>{t.cost}</label>
            <input type="number" value={form.cost} onChange={e => setForm(f => ({ ...f, cost: e.target.value }))} style={IS} />
          </div>
          <button onClick={addExpense} style={{ padding: "10px 18px", background: C.teal, border: "none", borderRadius: 8, color: C.bg, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", height: 42 }}>{t.addExpense}</button>
        </div>
      </div>

      {expenses.length > 0 && (
        <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 16, overflow: "hidden", marginBottom: 18 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: C.tealDim }}>
                {[t.medicineName, t.cost, t.qty, "Total"].map(h => (
                  <th key={h} style={{ padding: "11px 16px", textAlign: "left", color: C.teal, fontWeight: 700, borderBottom: `1px solid ${C.tealBdr}` }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {expenses.map((e, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${C.border}`, background: i % 2 === 0 ? C.card : C.panel }}>
                  <td style={{ padding: "11px 16px", fontWeight: 600 }}>{e.name}{e.auto && <span style={{ fontSize: 10, color: C.teal, marginLeft: 6 }}>AI</span>}</td>
                  <td style={{ padding: "11px 16px", color: C.sub }}>₹{e.cost}</td>
                  <td style={{ padding: "11px 16px" }}>{e.qty}</td>
                  <td style={{ padding: "11px 16px", fontWeight: 700, color: C.teal }}>₹{(e.cost * e.qty).toFixed(0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={{ background: over ? "#ef444414" : C.tealDim, border: `1px solid ${over ? "#ef444440" : C.tealBdr}`, borderRadius: 12, padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 12, color: C.sub, fontFamily: "sans-serif" }}>{t.totalMonthly}</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: over ? "#f87171" : C.teal }}>₹{total.toFixed(0)}</div>
        </div>
        {budget && (
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: C.sub, fontFamily: "sans-serif" }}>Budget: ₹{budget}</div>
            <div style={{ fontWeight: 700, color: over ? "#f87171" : C.teal, fontSize: 15 }}>{over ? t.overBudget : t.withinBudget}</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── REFILL CALENDAR ─────────────────────────────────────────────────────────
function RefillCalendar({ C, t, medications }) {
  const [refills, setRefills] = useState(() => {
    try { return JSON.parse(localStorage.getItem("mb_refills") || "[]"); } catch { return []; }
  });
  const [form, setForm] = useState({ name: "", date: "", days: "" });
  const IS = mkInput(C);

  useEffect(() => {
    if (medications?.length) {
      const autoRefills = medications.map(m => {
        const days = parseInt(m.days) || 30;
        const due = new Date();
        due.setDate(due.getDate() + days);
        return { name: m.name, date: due.toISOString().split("T")[0], days, auto: true };
      });
      const saved = JSON.parse(localStorage.getItem("mb_refills") || "[]");
      const merged = [...saved.filter(r => !r.auto), ...autoRefills];
      setRefills(merged);
      localStorage.setItem("mb_refills", JSON.stringify(merged));
    }
  }, [medications]);

  const addRefill = () => {
    if (!form.name || !form.date) return;
    const updated = [...refills, { ...form, auto: false }];
    setRefills(updated);
    localStorage.setItem("mb_refills", JSON.stringify(updated));
    setForm({ name: "", date: "", days: "" });
  };

  const daysLeft = (dateStr) => {
    const diff = Math.ceil((new Date(dateStr) - new Date()) / 86400000);
    return diff;
  };

  return (
    <div>
      <h2 style={{ margin: "0 0 20px", color: C.teal, fontSize: 22 }}>{t.refillCalendar}</h2>
      <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20, marginBottom: 18 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 10, alignItems: "end" }}>
          <div>
            <label style={{ fontSize: 11, color: C.sub, display: "block", marginBottom: 5, fontFamily: "sans-serif" }}>{t.medicineName}</label>
            <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} style={IS} />
          </div>
          <div>
            <label style={{ fontSize: 11, color: C.sub, display: "block", marginBottom: 5, fontFamily: "sans-serif" }}>{t.refillDue}</label>
            <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} style={IS} />
          </div>
          <button onClick={addRefill} style={{ padding: "10px 18px", background: C.teal, border: "none", borderRadius: 8, color: C.bg, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", height: 42 }}>{t.addRefill}</button>
        </div>
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        {refills.sort((a, b) => new Date(a.date) - new Date(b.date)).map((r, i) => {
          const dl = daysLeft(r.date);
          const urgent = dl <= 3;
          const soon = dl <= 7;
          return (
            <div key={i} style={{
              background: urgent ? "#ef444414" : soon ? "#f59e0b14" : C.card,
              border: `1px solid ${urgent ? "#ef444440" : soon ? "#f59e0b30" : C.border}`,
              borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 14
            }}>
              <div style={{ fontSize: 28 }}>{urgent ? "🚨" : soon ? "⚠️" : "💊"}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{r.name}{r.auto && <span style={{ fontSize: 10, color: C.teal, marginLeft: 6 }}>AI</span>}</div>
                <div style={{ color: C.sub, fontSize: 13, fontFamily: "sans-serif" }}>{t.refillDue}: {r.date}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: urgent ? "#f87171" : soon ? C.warn : C.teal }}>{dl}</div>
                <div style={{ fontSize: 11, color: C.sub }}>{t.daysLeft}</div>
              </div>
            </div>
          );
        })}
        {refills.length === 0 && (
          <div style={{ textAlign: "center", padding: 40, color: C.sub, fontFamily: "sans-serif" }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>📅</div>
            <div>{t.addRefill}</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function MedBuddy() {
  const [isDark, setIsDark] = useState(true);
  const [uiLang, setUiLang] = useState("en");
  const [authPage, setAuthPage] = useState("landing"); // landing | login | signup
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");
  const [activeTab, setActiveTab] = useState("diagnosis");
  const [activeInput, setActiveInput] = useState("document");

  const C = THEMES[isDark ? "dark" : "light"];
  const t = T[uiLang];

  // Input state
  const [docFile, setDocFile] = useState(null);
  const [docB64, setDocB64] = useState(null);
  const [docPreview, setDocPreview] = useState(null);
  const [pastedText, setPastedText] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [photoB64, setPhotoB64] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const [audioFile, setAudioFile] = useState(null);
  const [transcript, setTranscript] = useState("");
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const audioInputRef = useRef();
  const docInputRef = useRef();
  const photoInputRef = useRef();

  const [age, setAge] = useState("");
  const [outLang, setOutLang] = useState("English");
  const [phone, setPhone] = useState("");
  const [waNum, setWaNum] = useState("");

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("mb_history") || "[]"); } catch { return []; }
  });
  const [notifLog, setNotifLog] = useState([]);
  const scheduleRef = useRef({});

  useEffect(() => { localStorage.setItem("mb_history", JSON.stringify(history.slice(0, 20))); }, [history]);

  // Progress animation during loading
  useEffect(() => {
    if (!loading) { setProgress(0); return; }
    setProgress(10);
    const steps = [30, 55, 75, 88, 95];
    const timers = steps.map((v, i) => setTimeout(() => setProgress(v), (i + 1) * 900));
    return () => timers.forEach(clearTimeout);
  }, [loading]);

  const triggerNotification = useCallback((medName, time) => {
    const msg = `MedBuddy Reminder: Time to take ${medName} (${time})`;
    setNotifLog(l => [{ time: new Date().toLocaleTimeString(), med: medName, sched: time }, ...l.slice(0, 9)]);
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("💊 MedBuddy Reminder", { body: `Time to take ${medName}` });
    }
    if (phone) console.log(`[SMS→${phone}] ${msg}`);
    if (waNum) console.log(`[WhatsApp→${waNum}] ${msg}`);
  }, [phone, waNum]);

  useEffect(() => {
    if (!result?.medications) return;
    Object.values(scheduleRef.current).forEach(clearInterval);
    scheduleRef.current = {};
    result.medications.forEach((med) => {
      (med.timing_24 || []).forEach((t) => {
        const id = setInterval(() => {
          const now = new Date();
          const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
          if (hhmm === t) triggerNotification(med.name, t);
        }, 30000);
        scheduleRef.current[`${med.name}-${t}`] = id;
      });
    });
    return () => Object.values(scheduleRef.current).forEach(clearInterval);
  }, [result, triggerNotification]);

  const handleDoc = async (f) => {
    if (!f) return;
    setDocFile(f); setError(null);
    const b64 = await toB64(f);
    setDocB64(b64);
    setDocPreview(f.type.startsWith("image/") ? URL.createObjectURL(f) : null);
  };

  const handlePhoto = async (f) => {
    if (!f) return;
    setPhotoFile(f); setError(null);
    const b64 = await toB64(f);
    setPhotoB64(b64);
    setPhotoPreview(URL.createObjectURL(f));
  };

  const startRec = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunksRef.current = [];
      const mr = new MediaRecorder(stream);
      mr.ondataavailable = (e) => chunksRef.current.push(e.data);
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioURL(URL.createObjectURL(blob));
        setAudioFile(new File([blob], "recording.webm", { type: "audio/webm" }));
        stream.getTracks().forEach(t => t.stop());
      };
      mr.start(); mediaRecorderRef.current = mr; setRecording(true);
    } catch { setError("Microphone access denied."); }
  };

  const stopRec = () => { mediaRecorderRef.current?.stop(); setRecording(false); };

  const langName = LANG_CODE[outLang] === "hi" ? "Hindi" : LANG_CODE[outLang] === "gu" ? "Gujarati" : "English";

  const analyze = async () => {
    setLoading(true); setError(null); setResult(null);
    try {
      let messages = [];
      const suffix = `${age ? ` Patient age: ${age}.` : ""} Output in ${langName}.`;

      if (activeInput === "document") {
        if (docFile) {
          const isPDF = docFile.type === "application/pdf";
          const content = isPDF
            ? [{ type: "document", source: { type: "base64", media_type: "application/pdf", data: docB64 } }, { type: "text", text: `Analyze this medical document and return JSON.${suffix}` }]
            : [{ type: "image", source: { type: "base64", media_type: docFile.type, data: docB64 } }, { type: "text", text: `Recognize all text including handwriting in this prescription/discharge summary and return JSON.${suffix}` }];
          messages = [{ role: "user", content }];
        } else if (pastedText.trim()) {
          messages = [{ role: "user", content: `Analyze this medical document text and return JSON.${suffix}\n\n${pastedText}` }];
        } else throw new Error("Upload a document or paste text.");

      } else if (activeInput === "audio") {
        if (!transcript.trim()) throw new Error("Please paste or type the doctor session transcript.");
        messages = [{ role: "user", content: `This is a transcript of a patient-doctor consultation. Extract all prescription details, specific timings, restrictions, and instructions. Return JSON.${suffix}\n\nTRANSCRIPT:\n${transcript}` }];

      } else if (activeInput === "photo") {
        if (!photoB64) throw new Error("Upload a medication photo.");
        messages = [{ role: "user", content: [
          { type: "image", source: { type: "base64", media_type: photoFile.type, data: photoB64 } },
          { type: "text", text: `Identify the medicine in this photo. Extract the medicine name, dosage info, and any usage instructions visible. Return JSON.${suffix}` }
        ]}];
      }

      const parsed = await callClaude(messages);
      setResult(parsed);
      setActiveTab("diagnosis");
      setPage("results");
      if ("Notification" in window) Notification.requestPermission();
      const entry = { id: Date.now(), date: new Date().toLocaleDateString(), summary: parsed.one_line_summary, result: parsed };
      setHistory(h => [entry, ...h.slice(0, 19)]);
    } catch (e) {
      setError(e.message || "Analysis failed. Please try again.");
    } finally { setLoading(false); }
  };

  const canAnalyze = () => {
    if (activeInput === "document") return !!(docFile || pastedText.trim());
    if (activeInput === "audio") return !!transcript.trim();
    if (activeInput === "photo") return !!photoFile;
    return false;
  };

  const IS = mkInput(C);

  // ── ROUTING ────────────────────────────────────────────────────────────────
  if (authPage === "landing") {
    return <LandingPage C={C} t={t} onGetStarted={() => setAuthPage("signup")} onLogin={() => setAuthPage("login")} uiLang={uiLang} setUiLang={setUiLang} isDark={isDark} setIsDark={setIsDark} />;
  }
  if (authPage === "login" || authPage === "signup") {
    return <AuthPage C={C} t={t} mode={authPage} isDark={isDark} setIsDark={setIsDark} uiLang={uiLang} setUiLang={setUiLang}
      onAuth={(u) => { setUser(u); setAuthPage("app"); }}
      onSwitch={() => setAuthPage(authPage === "login" ? "signup" : "login")} />;
  }

  // ── MAIN APP ───────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "'DM Serif Display', Georgia, serif" }}>
      {/* BG grid */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: `linear-gradient(${C.border} 1px,transparent 1px),linear-gradient(90deg,${C.border} 1px,transparent 1px)`, backgroundSize: "60px 60px", opacity: .08, pointerEvents: "none" }} />
      <div style={{ position: "fixed", top: "-20%", right: "-5%", width: 500, height: 500, background: `radial-gradient(circle,${C.teal}08 0%,transparent 70%)`, pointerEvents: "none" }} />

      {/* HEADER */}
      <header style={{ position: "sticky", top: 0, zIndex: 100, background: C.navBg, backdropFilter: "blur(24px)", borderBottom: `1px solid ${C.border}`, padding: "0 22px" }}>
        <div style={{ maxWidth: 1050, margin: "0 auto", height: 58, display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => setPage("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, padding: 0 }}>
            <div style={{ width: 36, height: 36, background: `linear-gradient(135deg,${C.teal},${C.blue})`, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🏥</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: C.teal, letterSpacing: -0.5, lineHeight: 1 }}>MedBuddy</div>
              <div style={{ fontSize: 9, color: C.sub, fontFamily: "monospace", letterSpacing: 1 }}>AI MEDICAL SIMPLIFIER</div>
            </div>
          </button>

          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
            {/* Lang toggle */}
            <div style={{ display: "flex", background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden" }}>
              {["en", "hi", "gu"].map(l => (
                <button key={l} onClick={() => setUiLang(l)} style={{ padding: "4px 11px", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 11, fontWeight: 700, background: uiLang === l ? C.teal : "transparent", color: uiLang === l ? C.bg : C.sub, transition: "all .2s" }}>{l === "en" ? "EN" : l === "hi" ? "हि" : "ગુ"}</button>
              ))}
            </div>
            <button onClick={() => setIsDark(d => !d)} style={{ width: 34, height: 34, borderRadius: "50%", border: `1px solid ${C.border}`, background: C.card, cursor: "pointer", fontSize: 16 }}>{isDark ? "☀️" : "🌙"}</button>
            {[
              { id: "home", label: t.home },
              { id: "history", label: `${t.history} (${history.length})` },
              { id: "expenses", label: t.expenses },
            ].map(p => (
              <button key={p.id} onClick={() => setPage(p.id)} style={{
                padding: "6px 13px", borderRadius: 8, border: `1px solid ${page === p.id ? C.teal : C.border}`,
                background: page === p.id ? C.tealDim : "transparent", color: page === p.id ? C.teal : C.sub,
                cursor: "pointer", fontFamily: "inherit", fontSize: 12, fontWeight: 600
              }}>{p.label}</button>
            ))}
            {user && (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 30, height: 30, background: `linear-gradient(135deg,${C.teal},${C.blue})`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: C.bg }}>
                  {user.name?.[0]?.toUpperCase() || "U"}
                </div>
                <button onClick={() => { setUser(null); setAuthPage("landing"); }} style={{ padding: "5px 11px", background: "transparent", border: `1px solid ${C.border}`, borderRadius: 7, color: C.sub, cursor: "pointer", fontFamily: "inherit", fontSize: 11 }}>{t.logout}</button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1050, margin: "0 auto", padding: "30px 18px" }}>

        {/* ══ HOME ══ */}
        {page === "home" && (
          <div>
            {/* Welcome */}
            {user && (
              <div style={{ background: C.tealDim, border: `1px solid ${C.tealBdr}`, borderRadius: 12, padding: "12px 20px", marginBottom: 22, display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 20 }}>👋</span>
                <span style={{ fontFamily: "sans-serif", fontSize: 15 }}>{uiLang === "en" ? `Welcome back, ${user.name}!` : uiLang === "hi" ? `वापस स्वागत है, ${user.name}!` : `પુનઃ સ્વાગત, ${user.name}!`}</span>
              </div>
            )}

            {/* Emergency Alert */}
            <EmergencyAlert C={C} t={t} phone={phone} waNum={waNum} />

            {/* Input mode tabs */}
            <div style={{ display: "flex", gap: 10, marginBottom: 22, flexWrap: "wrap" }}>
              {[
                { id: "document", icon: "📄", label: t.prescription },
                { id: "audio", icon: "🎙️", label: t.audioSession },
                { id: "photo", icon: "📷", label: t.medicinePhoto },
              ].map(m => (
                <button key={m.id} onClick={() => setActiveInput(m.id)} style={{
                  padding: "11px 20px", borderRadius: 12, border: `1.5px solid ${activeInput === m.id ? C.teal : C.border}`,
                  background: activeInput === m.id ? C.tealDim : C.panel, color: activeInput === m.id ? C.teal : C.sub,
                  cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 600,
                  display: "flex", alignItems: "center", gap: 8, transition: "all .2s"
                }}>
                  <span style={{ fontSize: 20 }}>{m.icon}</span>{m.label}
                </button>
              ))}
            </div>

            {/* DOCUMENT */}
            {activeInput === "document" && (
              <div style={{ background: C.panel, borderRadius: 18, border: `1px solid ${C.border}`, padding: 24, marginBottom: 18 }}>
                <div onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); handleDoc(e.dataTransfer.files[0]); }}
                  onClick={() => docInputRef.current.click()}
                  style={{ border: `2px dashed ${docFile ? C.teal : C.border}`, borderRadius: 14, padding: 36, textAlign: "center", cursor: "pointer", background: docFile ? C.tealDim : C.card, marginBottom: 16, transition: "all .2s" }}>
                  <input ref={docInputRef} type="file" accept=".pdf,image/*" style={{ display: "none" }} onChange={e => handleDoc(e.target.files[0])} />
                  {docFile ? (
                    <div>
                      {docPreview && <img src={docPreview} alt="prev" style={{ maxHeight: 120, borderRadius: 8, marginBottom: 10, border: `1px solid ${C.border}` }} />}
                      <div style={{ color: C.teal, fontWeight: 700 }}>✓ {docFile.name}</div>
                      <div style={{ color: C.sub, fontSize: 12, marginTop: 4 }}>{(docFile.size / 1024).toFixed(1)} KB · Click to change</div>
                    </div>
                  ) : (
                    <div>
                      <div style={{ fontSize: 40, marginBottom: 10 }}>📄</div>
                      <div style={{ color: C.text, fontWeight: 600 }}>{t.dropDoc}</div>
                      <div style={{ color: C.sub, fontSize: 13, marginTop: 6 }}>{t.dropDocSub}</div>
                    </div>
                  )}
                </div>
                <div style={{ textAlign: "center", color: C.sub, marginBottom: 12, fontSize: 13, fontFamily: "sans-serif" }}>{t.pasteText}</div>
                <textarea value={pastedText} onChange={e => setPastedText(e.target.value)} rows={5}
                  placeholder={t.pastePlaceholder} style={{ ...IS, resize: "vertical", lineHeight: 1.7, fontFamily: "monospace" }} />
              </div>
            )}

            {/* AUDIO */}
            {activeInput === "audio" && (
              <div style={{ background: C.panel, borderRadius: 18, border: `1px solid ${C.border}`, padding: 24, marginBottom: 18 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
                  <div style={{ background: C.card, borderRadius: 14, padding: 20, textAlign: "center", border: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 38, marginBottom: 10 }}>🎙️</div>
                    <div style={{ fontWeight: 700, marginBottom: 6 }}>{t.recordSession}</div>
                    <div style={{ color: C.sub, fontSize: 12, marginBottom: 12, fontFamily: "sans-serif" }}>Record your doctor visit live</div>
                    {recording && <div style={{ width: 10, height: 10, background: "#ef4444", borderRadius: "50%", margin: "0 auto 10px", animation: "pulse 1s infinite" }} />}
                    {!recording
                      ? <button onClick={startRec} style={{ padding: "9px 20px", background: C.teal, color: C.bg, border: "none", borderRadius: 8, fontFamily: "inherit", fontWeight: 700, cursor: "pointer" }}>{t.startRec}</button>
                      : <button onClick={stopRec} style={{ padding: "9px 20px", background: "#ef4444", color: "#fff", border: "none", borderRadius: 8, fontFamily: "inherit", fontWeight: 700, cursor: "pointer" }}>{t.stopRec}</button>}
                    {audioURL && <audio controls src={audioURL} style={{ width: "100%", marginTop: 12 }} />}
                  </div>
                  <div style={{ background: C.card, borderRadius: 14, padding: 20, textAlign: "center", border: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 38, marginBottom: 10 }}>📤</div>
                    <div style={{ fontWeight: 700, marginBottom: 6 }}>{t.uploadAudio}</div>
                    <div style={{ color: C.sub, fontSize: 12, marginBottom: 12, fontFamily: "sans-serif" }}>MP3 · WAV · M4A · WebM</div>
                    <button onClick={() => audioInputRef.current.click()} style={{ padding: "9px 20px", background: C.tealDim, border: `1px solid ${C.tealBdr}`, color: C.teal, borderRadius: 8, fontFamily: "inherit", fontWeight: 700, cursor: "pointer" }}>Choose File</button>
                    <input ref={audioInputRef} type="file" accept="audio/*" style={{ display: "none" }} onChange={e => { if (e.target.files[0]) { setAudioFile(e.target.files[0]); setAudioURL(URL.createObjectURL(e.target.files[0])); } }} />
                    {audioFile && <div style={{ marginTop: 10, color: C.teal, fontSize: 13 }}>✓ {audioFile.name}</div>}
                  </div>
                </div>
                <label style={{ fontSize: 12, color: C.sub, display: "block", marginBottom: 6, fontFamily: "sans-serif" }}>{t.transcript} <span style={{ color: C.teal }}>*</span> (paste conversation or auto-transcript)</label>
                <textarea value={transcript} onChange={e => setTranscript(e.target.value)} rows={7}
                  placeholder={t.transcriptPH} style={{ ...IS, resize: "vertical", lineHeight: 1.7, fontFamily: "monospace" }} />
              </div>
            )}

            {/* PHOTO */}
            {activeInput === "photo" && (
              <div style={{ background: C.panel, borderRadius: 18, border: `1px solid ${C.border}`, padding: 24, marginBottom: 18 }}>
                <p style={{ color: C.sub, textAlign: "center", marginBottom: 16, fontSize: 14, fontFamily: "sans-serif" }}>{t.medicinePH}</p>
                <div onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); handlePhoto(e.dataTransfer.files[0]); }}
                  onClick={() => photoInputRef.current.click()}
                  style={{ border: `2px dashed ${photoFile ? C.teal : C.border}`, borderRadius: 14, padding: 44, textAlign: "center", cursor: "pointer", background: photoFile ? C.tealDim : C.card, transition: "all .2s" }}>
                  <input ref={photoInputRef} type="file" accept="image/*" capture="environment" style={{ display: "none" }} onChange={e => handlePhoto(e.target.files[0])} />
                  {photoPreview
                    ? <div><img src={photoPreview} alt="med" style={{ maxHeight: 160, borderRadius: 10, marginBottom: 10, border: `1px solid ${C.border}` }} /><div style={{ color: C.teal, fontWeight: 700 }}>✓ {photoFile.name}</div></div>
                    : <div><div style={{ fontSize: 48, marginBottom: 12 }}>📷</div><div style={{ color: C.text, fontWeight: 600 }}>{t.medicinePH}</div><div style={{ color: C.sub, fontSize: 13, marginTop: 6 }}>{t.medicinePHSub}</div></div>}
                </div>
              </div>
            )}

            {/* OPTIONS */}
            <div style={{ background: C.panel, borderRadius: 16, border: `1px solid ${C.border}`, padding: 20, marginBottom: 18 }}>
              <div style={{ fontWeight: 700, marginBottom: 14, fontSize: 15 }}>{t.options}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 12 }}>
                {[
                  { label: t.patientAge, val: age, set: setAge, type: "number", ph: "e.g. 45" },
                  { label: t.outputLang, val: outLang, set: setOutLang, type: "select", opts: LANG_OPTS },
                  { label: t.mobile, val: phone, set: setPhone, type: "tel", ph: "+91 9876543210" },
                  { label: t.whatsapp, val: waNum, set: setWaNum, type: "tel", ph: "+91 9876543210" },
                ].map(f => (
                  <div key={f.label}>
                    <label style={{ fontSize: 11, color: C.sub, display: "block", marginBottom: 5, fontFamily: "sans-serif" }}>{f.label}</label>
                    {f.type === "select"
                      ? <select value={f.val} onChange={e => f.set(e.target.value)} style={IS}>{f.opts.map(o => <option key={o}>{o}</option>)}</select>
                      : <input type={f.type} value={f.val} onChange={e => f.set(e.target.value)} placeholder={f.ph} style={IS} />}
                  </div>
                ))}
              </div>
            </div>

            <button onClick={analyze} disabled={loading || !canAnalyze()} style={{
              width: "100%", padding: "16px 32px", background: `linear-gradient(135deg,${C.teal},${C.blue})`,
              color: C.bg, border: "none", borderRadius: 14, fontSize: 16, fontWeight: 800,
              cursor: (loading || !canAnalyze()) ? "not-allowed" : "pointer", fontFamily: "inherit",
              letterSpacing: 0.3, opacity: (loading || !canAnalyze()) ? 0.6 : 1, boxShadow: `0 8px 30px ${C.teal}28`,
              transition: "opacity .2s, transform .1s"
            }}>
              {loading ? t.analyzing : t.analyze}
            </button>

            {/* PROGRESS BAR */}
            {loading && (
              <div style={{ marginTop: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ color: C.sub, fontSize: 12, fontFamily: "sans-serif" }}>
                    {progress < 30 ? "📤 Uploading document..." : progress < 60 ? "🔍 Parsing with Claude AI..." : progress < 85 ? "🧠 Structuring results..." : "✨ Almost done..."}
                  </span>
                  <span style={{ color: C.teal, fontSize: 12, fontFamily: "monospace" }}>{progress}%</span>
                </div>
                <div style={{ height: 6, background: C.border, borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg,${C.teal},${C.blue})`, borderRadius: 4, transition: "width .8s ease" }} />
                </div>
              </div>
            )}

            {error && <div style={{ marginTop: 14, padding: 14, background: "#ef444418", border: "1px solid #ef4444", borderRadius: 10, color: "#f87171", fontSize: 14, fontFamily: "sans-serif" }}>⚠️ {error}</div>}

            <div style={{ marginTop: 18, padding: 14, background: C.panel, borderRadius: 12, border: `1px solid ${C.border}`, fontSize: 12, color: C.sub, lineHeight: 1.8, fontFamily: "sans-serif" }}>
              {t.safetyNote}
            </div>
          </div>
        )}

        {/* ══ RESULTS ══ */}
        {page === "results" && result && (
          <div>
            {/* Summary banner */}
            <div style={{ background: `linear-gradient(135deg,${C.teal}20,${C.blue}10)`, border: `1px solid ${C.tealBdr}`, borderRadius: 16, padding: "18px 22px", marginBottom: 22 }}>
              <div style={{ fontSize: 10, color: C.teal, fontWeight: 700, letterSpacing: 1.5, marginBottom: 5, fontFamily: "sans-serif" }}>{t.shareFam}</div>
              <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.5 }}>"{result.one_line_summary}"</div>
              <button onClick={() => navigator.clipboard?.writeText(result.one_line_summary)} style={{ marginTop: 8, padding: "4px 13px", background: "transparent", border: `1px solid ${C.tealBdr}`, borderRadius: 6, color: C.teal, cursor: "pointer", fontFamily: "inherit", fontSize: 12 }}>{t.copyBtn}</button>
            </div>

            {/* Tabs */}
            <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
              {TABS.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                  padding: "7px 14px", borderRadius: 9, border: `1px solid ${activeTab === tab.id ? C.teal : C.border}`,
                  background: activeTab === tab.id ? C.tealDim : C.panel, color: activeTab === tab.id ? C.teal : C.sub,
                  cursor: "pointer", fontFamily: "inherit", fontSize: 12, fontWeight: 600, transition: "all .2s"
                }}>{tab.icon} {t[tab.key]}</button>
              ))}
              <button onClick={() => setPage("home")} style={{ marginLeft: "auto", padding: "7px 14px", borderRadius: 9, border: `1px solid ${C.border}`, background: "transparent", color: C.sub, cursor: "pointer", fontFamily: "inherit", fontSize: 12 }}>{t.newAnalysis}</button>
            </div>

            {/* Diagnosis */}
            {activeTab === "diagnosis" && (
              <div style={{ background: C.card, borderRadius: 16, padding: 26, border: `1px solid ${C.border}` }}>
                <h2 style={{ margin: "0 0 14px", color: C.teal, fontSize: 18 }}>🩺 {t.diagnosis}</h2>
                <p style={{ lineHeight: 1.9, fontSize: 16, margin: 0, fontFamily: "sans-serif" }}>{result.plain_diagnosis}</p>
                {result.doctor_instructions?.length > 0 && (
                  <div style={{ marginTop: 18, background: C.tealDim, border: `1px solid ${C.tealBdr}`, borderRadius: 10, padding: 16 }}>
                    <div style={{ fontWeight: 700, marginBottom: 10, fontSize: 14 }}>📋 Doctor's Instructions</div>
                    {result.doctor_instructions.map((ins, i) => (
                      <div key={i} style={{ display: "flex", gap: 10, marginBottom: 6, fontFamily: "sans-serif", fontSize: 14 }}>
                        <span style={{ color: C.teal }}>•</span><span>{ins}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Medications */}
            {activeTab === "medications" && (
              <div>
                <h2 style={{ margin: "0 0 16px", color: C.teal, fontSize: 18 }}>💊 {t.medications}</h2>
                <div style={{ display: "grid", gap: 12 }}>
                  {result.medications?.map((m, i) => (
                    <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 18 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
                        <div style={{ fontWeight: 700, fontSize: 17 }}>💊 {m.name}</div>
                        <span style={{ background: C.tealDim, border: `1px solid ${C.tealBdr}`, borderRadius: 6, padding: "3px 10px", color: C.teal, fontSize: 13, fontWeight: 700 }}>{m.dosage || "—"}</span>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 10, fontFamily: "sans-serif" }}>
                        {[["⏰ Timing", m.timing], ["📅 Duration", m.days], ["📌 Instructions", m.instructions]].map(([label, val]) => (
                          <div key={label} style={{ background: C.panel, borderRadius: 8, padding: "10px 12px" }}>
                            <div style={{ fontSize: 11, color: C.sub, marginBottom: 3 }}>{label}</div>
                            <div style={{ fontSize: 14, color: C.text }}>{val || "—"}</div>
                          </div>
                        ))}
                      </div>
                      {m.timing_24?.length > 0 && (
                        <div style={{ marginTop: 10, display: "flex", gap: 6, flexWrap: "wrap" }}>
                          {m.timing_24.map((t, j) => (
                            <span key={j} style={{ background: C.tealDim, border: `1px solid ${C.tealBdr}`, borderRadius: 6, padding: "3px 10px", color: C.teal, fontSize: 13, fontFamily: "monospace", fontWeight: 700 }}>{t}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Side Effects */}
            {activeTab === "sideeffects" && (
              <div>
                <h2 style={{ margin: "0 0 16px", color: C.warn, fontSize: 18 }}>⚠️ {t.sideEffects}</h2>
                {result.side_effects?.map((s, i) => (
                  <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20, marginBottom: 12 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>💊 {s.medicine}</div>
                    <div style={{ marginBottom: 12 }}>
                      <div style={{ fontSize: 11, color: C.sub, marginBottom: 4, letterSpacing: 0.8, fontFamily: "sans-serif" }}>WATCH FOR</div>
                      <div style={{ color: C.warn, lineHeight: 1.7, fontFamily: "sans-serif" }}>{s.watch_for}</div>
                    </div>
                    <div style={{ background: "#ef444414", border: "1px solid #ef444430", borderRadius: 10, padding: "11px 15px" }}>
                      <div style={{ fontSize: 11, color: C.danger, fontWeight: 700, marginBottom: 4, fontFamily: "sans-serif" }}>🚨 CALL DOCTOR IMMEDIATELY IF</div>
                      <div style={{ color: "#fca5a5", fontSize: 14, lineHeight: 1.7, fontFamily: "sans-serif" }}>{s.call_doctor_if}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Follow-up */}
            {activeTab === "followup" && (
              <div>
                <h2 style={{ margin: "0 0 16px", color: C.teal, fontSize: 18 }}>✅ {t.followup}</h2>
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, overflow: "hidden" }}>
                  {result.followup?.map((item, i) => (
                    <div key={i} style={{ padding: "14px 18px", borderBottom: i < result.followup.length - 1 ? `1px solid ${C.border}` : "none", display: "flex", alignItems: "flex-start", gap: 14 }}>
                      <div style={{ width: 20, height: 20, border: `2px solid ${C.teal}`, borderRadius: 5, flexShrink: 0, marginTop: 3 }} />
                      <div style={{ fontFamily: "sans-serif" }}>
                        <span style={{ fontSize: 11, background: C.tealDim, color: C.teal, padding: "2px 8px", borderRadius: 4, marginRight: 7, fontWeight: 700 }}>{item.type?.toUpperCase()}</span>
                        <span style={{ fontSize: 14 }}>{item.item}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Jargon */}
            {activeTab === "jargon" && (
              <div>
                <h2 style={{ margin: "0 0 16px", color: C.teal, fontSize: 18 }}>📖 {t.jargon}</h2>
                {result.jargon?.map((j, i) => (
                  <div key={i} style={{ display: "flex", marginBottom: 10, borderRadius: 10, overflow: "hidden", border: `1px solid ${C.border}` }}>
                    <div style={{ flex: 1, background: C.panel, padding: "12px 16px" }}>
                      <div style={{ fontSize: 10, color: C.sub, marginBottom: 3, fontFamily: "sans-serif" }}>MEDICAL TERM</div>
                      <div style={{ fontWeight: 700, color: C.danger, fontFamily: "monospace" }}>{j.term}</div>
                    </div>
                    <div style={{ width: 32, background: C.border, display: "flex", alignItems: "center", justifyContent: "center", color: C.sub }}>→</div>
                    <div style={{ flex: 1, background: C.card, padding: "12px 16px" }}>
                      <div style={{ fontSize: 10, color: C.sub, marginBottom: 3, fontFamily: "sans-serif" }}>PLAIN MEANING</div>
                      <div style={{ fontWeight: 600, color: C.teal, fontFamily: "sans-serif" }}>{j.plain}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Reminders */}
            {activeTab === "schedule" && (
              <div>
                <h2 style={{ margin: "0 0 6px", color: C.teal, fontSize: 18 }}>🔔 {t.reminders}</h2>
                <p style={{ color: C.sub, fontSize: 13, marginBottom: 18, fontFamily: "sans-serif" }}>Reminders fire automatically when the clock matches your schedule.</p>
                <div style={{ display: "grid", gap: 12, marginBottom: 20 }}>
                  {result.medications?.map((m, i) => (
                    <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 16, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                      <div style={{ flex: 1, minWidth: 140 }}>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>💊 {m.name}</div>
                        <div style={{ color: C.sub, fontSize: 12, marginTop: 3, fontFamily: "sans-serif" }}>{m.dosage} · {m.days}</div>
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {(m.timing_24?.length ? m.timing_24 : [m.timing]).filter(Boolean).map((tt, j) => (
                          <span key={j} style={{ background: C.tealDim, border: `1px solid ${C.tealBdr}`, borderRadius: 6, padding: "3px 10px", color: C.teal, fontSize: 13, fontFamily: "monospace", fontWeight: 700 }}>{tt}</span>
                        ))}
                      </div>
                      <button onClick={() => { if ("Notification" in window) Notification.requestPermission(); triggerNotification(m.name, m.timing_24?.[0] || m.timing || "now"); }}
                        style={{ padding: "7px 14px", background: C.tealDim, border: `1px solid ${C.tealBdr}`, borderRadius: 8, color: C.teal, cursor: "pointer", fontFamily: "inherit", fontSize: 12, fontWeight: 600 }}>
                        🔔 Test
                      </button>
                    </div>
                  ))}
                </div>
                {notifLog.length > 0 && (
                  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 18 }}>
                    <div style={{ fontWeight: 700, marginBottom: 10, fontSize: 14 }}>📋 Alert Log</div>
                    {notifLog.map((n, i) => (
                      <div key={i} style={{ padding: "7px 0", borderBottom: i < notifLog.length - 1 ? `1px solid ${C.border}` : "none", display: "flex", gap: 12, fontSize: 13, fontFamily: "sans-serif" }}>
                        <span style={{ fontFamily: "monospace", fontSize: 11, color: C.sub }}>{n.time}</span>
                        <span style={{ color: C.teal, fontWeight: 600 }}>{n.med}</span>
                        <span style={{ color: C.sub, fontSize: 11 }}>@ {n.sched}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Refill Calendar in results */}
            {activeTab === "refill" && <RefillCalendar C={C} t={t} medications={result.medications} />}
          </div>
        )}

        {/* ══ HISTORY ══ */}
        {page === "history" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
              <h2 style={{ margin: 0, color: C.teal, fontSize: 22 }}>{t.historyTitle}</h2>
              {history.length > 0 && (
                <button onClick={() => { setHistory([]); localStorage.removeItem("mb_history"); }} style={{ padding: "6px 14px", background: "transparent", border: "1px solid #ef444440", borderRadius: 8, color: "#f87171", cursor: "pointer", fontFamily: "inherit", fontSize: 13 }}>{t.clearAll}</button>
              )}
            </div>
            {history.length === 0
              ? <div style={{ textAlign: "center", padding: 60, color: C.sub, fontFamily: "sans-serif" }}><div style={{ fontSize: 44, marginBottom: 14 }}>📭</div><div>{t.noHistory}</div></div>
              : <div style={{ display: "grid", gap: 10 }}>
                {history.map(h => (
                  <div key={h.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 18, cursor: "pointer", transition: "transform .15s, box-shadow .15s" }}
                    onClick={() => { setResult(h.result); setActiveTab("diagnosis"); setPage("results"); }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = C.shadow; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                      <div>
                        <div style={{ fontWeight: 700, marginBottom: 5, fontSize: 14 }}>{h.summary}</div>
                        <div style={{ color: C.sub, fontSize: 12, fontFamily: "sans-serif" }}>📅 {h.date} · {h.result?.medications?.length || 0} medication(s)</div>
                      </div>
                      <div style={{ padding: "4px 12px", background: C.tealDim, border: `1px solid ${C.tealBdr}`, borderRadius: 8, color: C.teal, fontSize: 12, whiteSpace: "nowrap", fontWeight: 600 }}>View →</div>
                    </div>
                  </div>
                ))}
              </div>
            }
          </div>
        )}

        {/* ══ EXPENSES ══ */}
        {page === "expenses" && <ExpenseTracker C={C} t={t} medications={result?.medications} />}

      </main>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.3} }
        * { box-sizing:border-box; }
        input:focus, textarea:focus, select:focus { border-color:${C.teal}!important; box-shadow:0 0 0 3px ${C.tealDim}; }
        ::-webkit-scrollbar { width:5px; height:5px; }
        ::-webkit-scrollbar-track { background:${C.bg}; }
        ::-webkit-scrollbar-thumb { background:${C.border}; border-radius:3px; }
        button:hover:not(:disabled) { filter:brightness(1.08); }
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap');
      `}</style>
    </div>
  );
}
