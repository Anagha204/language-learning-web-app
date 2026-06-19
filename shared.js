// ═══════════════════════════════════════════════
//  BhashaBridge – Shared Data & Utilities
// ═══════════════════════════════════════════════

const LANGS = {
  kannada: {
    label: "Kannada", script: "ಕ", nativeFont: "'Noto Sans Kannada', sans-serif",
    color: "#F4A553", pillBg: "rgba(244,165,83,.18)",
    words: [
      { n: "ನನ್ನ", e: "Mine", p: "Nanna" }, { n: "ನೀನು", e: "You", p: "Neenu" }, { n: "ಅವನು", e: "He", p: "Avanu" },
      { n: "ಅವಳು", e: "She", p: "Avalu" }, { n: "ನಾವು", e: "We", p: "Naavu" }, { n: "ನೀವು", e: "You (plural)", p: "Neevu" },
      { n: "ಅವರು", e: "They", p: "Avaru" }, { n: "ಮನೆ", e: "House", p: "Mane" }, { n: "ನೀರು", e: "Water", p: "Neeru" },
      { n: "ಊಟ", e: "Food / Meal", p: "Oota" }, { n: "ಹಾಲು", e: "Milk", p: "Haalu" }, { n: "ಹಣ್ಣು", e: "Fruit", p: "Hannu" },
      { n: "ಮರ", e: "Tree", p: "Mara" }, { n: "ಬೆಳಕು", e: "Light", p: "Belaku" }, { n: "ಕತ್ತಲೆ", e: "Darkness", p: "Kattale" },
      { n: "ಶಾಲೆ", e: "School", p: "Shaale" }, { n: "ಪುಸ್ತಕ", e: "Book", p: "Pustaka" }, { n: "ಗೆಳೆಯ", e: "Friend", p: "Geleya" },
      { n: "ತಾಯಿ", e: "Mother", p: "Taayi" }, { n: "ತಂದೆ", e: "Father", p: "Tande" }, { n: "ಮಗ", e: "Son", p: "Maga" },
      { n: "ಮಗಳು", e: "Daughter", p: "Magalu" }, { n: "ಅಣ್ಣ", e: "Elder Brother", p: "Anna" }, { n: "ಅಕ್ಕ", e: "Elder Sister", p: "Akka" },
      { n: "ಕೆಲಸ", e: "Work", p: "Kelasa" }, { n: "ಹೊಲ", e: "Field", p: "Hola" }, { n: "ಹಕ್ಕಿ", e: "Bird", p: "Hakki" },
      { n: "ನಾಯಿ", e: "Dog", p: "Naayi" }, { n: "ಬೆಕ್ಕು", e: "Cat", p: "Bekku" }, { n: "ಹಸು", e: "Cow", p: "Hasu" },
      { n: "ರಸ್ತೆ", e: "Road", p: "Raste" }, { n: "ನದಿ", e: "River", p: "Nadi" }, { n: "ಬೆಟ್ಟ", e: "Hill", p: "Betta" },
      { n: "ಆಕಾಶ", e: "Sky", p: "Aakasha" }, { n: "ಮಳೆ", e: "Rain", p: "Male" }, { n: "ಗಾಳಿ", e: "Wind", p: "Gaali" },
      { n: "ಬೆಂಕಿ", e: "Fire", p: "Benki" }, { n: "ಕಲ್ಲು", e: "Stone", p: "Kallu" }, { n: "ಮಣ್ಣು", e: "Soil", p: "Mannu" },
      { n: "ತಲೆ", e: "Head", p: "Tale" }, { n: "ಕಣ್ಣು", e: "Eye", p: "Kannu" }, { n: "ಮೂಗು", e: "Nose", p: "Mogu" },
      { n: "ಕೈ", e: "Hand", p: "Kai" }, { n: "ಕಾಲು", e: "Leg / Foot", p: "Kaalu" }, { n: "ಹೊಟ್ಟೆ", e: "Stomach", p: "Hotte" },
      { n: "ಒಳ್ಳೆಯದು", e: "Good", p: "Olleyadu" }, { n: "ಕೆಟ್ಟದ್ದು", e: "Bad", p: "Kettaddu" },
      { n: "ದೊಡ್ಡ", e: "Big", p: "Dodda" }, { n: "ಚಿಕ್ಕ", e: "Small", p: "Chikka" }, { n: "ಬಣ್ಣ", e: "Color", p: "Banna" }
    ]
  },
  hindi: {
    label: "Hindi", script: "ह", nativeFont: "'Noto Sans Devanagari', sans-serif",
    color: "#6C63FF", pillBg: "rgba(108,99,255,.18)",
    words: [
      { n: "मेरा", e: "Mine", p: "Mera" }, { n: "तुम", e: "You", p: "Tum" }, { n: "वह", e: "He/She", p: "Vah" },
      { n: "हम", e: "We", p: "Hum" }, { n: "आप", e: "You (formal)", p: "Aap" }, { n: "वे", e: "They", p: "Ve" },
      { n: "घर", e: "House", p: "Ghar" }, { n: "पानी", e: "Water", p: "Paani" }, { n: "खाना", e: "Food", p: "Khaana" },
      { n: "दूध", e: "Milk", p: "Doodh" }, { n: "फल", e: "Fruit", p: "Fal" }, { n: "पेड़", e: "Tree", p: "Ped" },
      { n: "रोशनी", e: "Light", p: "Roshni" }, { n: "अंधेरा", e: "Darkness", p: "Andhera" }, { n: "स्कूल", e: "School", p: "School" },
      { n: "किताब", e: "Book", p: "Kitaab" }, { n: "दोस्त", e: "Friend", p: "Dost" }, { n: "माँ", e: "Mother", p: "Maa" },
      { n: "पिता", e: "Father", p: "Pita" }, { n: "बेटा", e: "Son", p: "Beta" }, { n: "बेटी", e: "Daughter", p: "Beti" },
      { n: "भाई", e: "Brother", p: "Bhai" }, { n: "बहन", e: "Sister", p: "Bahan" }, { n: "काम", e: "Work", p: "Kaam" },
      { n: "खेत", e: "Field", p: "Khet" }, { n: "चिड़िया", e: "Bird", p: "Chidiya" }, { n: "कुत्ता", e: "Dog", p: "Kutta" },
      { n: "बिल्ली", e: "Cat", p: "Billi" }, { n: "गाय", e: "Cow", p: "Gaay" }, { n: "सड़क", e: "Road", p: "Sadak" },
      { n: "नदी", e: "River", p: "Nadi" }, { n: "पहाड़", e: "Hill", p: "Pahad" }, { n: "आसमान", e: "Sky", p: "Aasmaan" },
      { n: "बारिश", e: "Rain", p: "Baarish" }, { n: "हवा", e: "Wind", p: "Hawa" }, { n: "आग", e: "Fire", p: "Aag" },
      { n: "पत्थर", e: "Stone", p: "Patthar" }, { n: "मिट्टी", e: "Soil", p: "Mitti" }, { n: "सिर", e: "Head", p: "Sir" },
      { n: "आँख", e: "Eye", p: "Aankh" }, { n: "नाक", e: "Nose", p: "Naak" }, { n: "हाथ", e: "Hand", p: "Haath" },
      { n: "पाँव", e: "Foot", p: "Paanv" }, { n: "पेट", e: "Stomach", p: "Pet" }, { n: "अच्छा", e: "Good", p: "Achha" },
      { n: "बुरा", e: "Bad", p: "Bura" }, { n: "बड़ा", e: "Big", p: "Bada" }, { n: "छोटा", e: "Small", p: "Chhota" },
      { n: "रंग", e: "Color", p: "Rang" }
    ]
  },
  telugu: {
    label: "Telugu", script: "త", nativeFont: "'Noto Sans Telugu', sans-serif",
    color: "#3ECFB2", pillBg: "rgba(62,207,178,.18)",
    words: [
      { n: "నాది", e: "Mine", p: "Naadi" }, { n: "నువ్వు", e: "You", p: "Nuvvu" }, { n: "అతను", e: "He", p: "Atanu" },
      { n: "ఆమె", e: "She", p: "Aame" }, { n: "మేము", e: "We", p: "Memu" }, { n: "మీరు", e: "You (plural)", p: "Meeru" },
      { n: "వారు", e: "They", p: "Vaaru" }, { n: "ఇల్లు", e: "House", p: "Illu" }, { n: "నీళ్ళు", e: "Water", p: "Neellu" },
      { n: "భోజనం", e: "Food", p: "Bhojanam" }, { n: "పాలు", e: "Milk", p: "Paalu" }, { n: "పండు", e: "Fruit", p: "Pandu" },
      { n: "చెట్టు", e: "Tree", p: "Chettu" }, { n: "వెలుతురు", e: "Light", p: "Veluturu" }, { n: "చీకటి", e: "Darkness", p: "Cheekati" },
      { n: "పాఠశాల", e: "School", p: "Paathashaala" }, { n: "పుస్తకం", e: "Book", p: "Pustakam" }, { n: "స్నేహితుడు", e: "Friend", p: "Snehitudu" },
      { n: "అమ్మ", e: "Mother", p: "Amma" }, { n: "నాన్న", e: "Father", p: "Naanna" }, { n: "కొడుకు", e: "Son", p: "Koduku" },
      { n: "కూతురు", e: "Daughter", p: "Kooturu" }, { n: "అన్న", e: "Elder Brother", p: "Anna" }, { n: "అక్క", e: "Elder Sister", p: "Akka" },
      { n: "పని", e: "Work", p: "Pani" }, { n: "పొలం", e: "Field", p: "Polam" }, { n: "పక్షి", e: "Bird", p: "Pakshi" },
      { n: "కుక్క", e: "Dog", p: "Kukka" }, { n: "పిల్లి", e: "Cat", p: "Pilli" }, { n: "ఆవు", e: "Cow", p: "Aavu" },
      { n: "రోడ్డు", e: "Road", p: "Roddu" }, { n: "నది", e: "River", p: "Nadi" }, { n: "కొండ", e: "Hill", p: "Konda" },
      { n: "ఆకాశం", e: "Sky", p: "Aakaasham" }, { n: "వర్షం", e: "Rain", p: "Varsham" }, { n: "గాలి", e: "Wind", p: "Gaali" },
      { n: "అగ్ని", e: "Fire", p: "Agni" }, { n: "రాయి", e: "Stone", p: "Raayi" }, { n: "నేల", e: "Soil", p: "Nela" },
      { n: "తల", e: "Head", p: "Tala" }, { n: "కన్ను", e: "Eye", p: "Kannu" }, { n: "ముక్కు", e: "Nose", p: "Mukku" },
      { n: "చేయి", e: "Hand", p: "Cheyi" }, { n: "కాలు", e: "Leg", p: "Kaalu" }, { n: "పొట్ట", e: "Stomach", p: "Potta" },
      { n: "మంచిది", e: "Good", p: "Manchidi" }, { n: "చెడ్డది", e: "Bad", p: "Cheddadi" },
      { n: "పెద్ద", e: "Big", p: "Pedda" }, { n: "చిన్న", e: "Small", p: "Chinna" }, { n: "రంగు", e: "Color", p: "Rangu" }
    ]
  },
  tamil: {
    label: "Tamil", script: "த", nativeFont: "'Noto Sans Tamil', sans-serif",
    color: "#FF6B6B", pillBg: "rgba(255,107,107,.18)",
    words: [
      { n: "என்னுடையது", e: "Mine", p: "Ennudaiyathu" }, { n: "நீ", e: "You", p: "Nee" }, { n: "அவன்", e: "He", p: "Avan" },
      { n: "அவள்", e: "She", p: "Aval" }, { n: "நாங்கள்", e: "We", p: "Naangal" }, { n: "நீங்கள்", e: "You (plural)", p: "Neengal" },
      { n: "அவர்கள்", e: "They", p: "Avargal" }, { n: "வீடு", e: "House", p: "Veedu" }, { n: "தண்ணீர்", e: "Water", p: "Thanneer" },
      { n: "உணவு", e: "Food", p: "Unavu" }, { n: "பால்", e: "Milk", p: "Paal" }, { n: "பழம்", e: "Fruit", p: "Pazham" },
      { n: "மரம்", e: "Tree", p: "Maram" }, { n: "வெளிச்சம்", e: "Light", p: "Velicham" }, { n: "இருள்", e: "Darkness", p: "Irul" },
      { n: "பள்ளி", e: "School", p: "Palli" }, { n: "புத்தகம்", e: "Book", p: "Puthagam" }, { n: "நண்பன்", e: "Friend", p: "Nanban" },
      { n: "அம்மா", e: "Mother", p: "Amma" }, { n: "அப்பா", e: "Father", p: "Appa" }, { n: "மகன்", e: "Son", p: "Magan" },
      { n: "மகள்", e: "Daughter", p: "Magal" }, { n: "அண்ணன்", e: "Elder Brother", p: "Annan" }, { n: "அக்கா", e: "Elder Sister", p: "Akka" },
      { n: "வேலை", e: "Work", p: "Velai" }, { n: "வயல்", e: "Field", p: "Vayal" }, { n: "பறவை", e: "Bird", p: "Paravai" },
      { n: "நாய்", e: "Dog", p: "Naai" }, { n: "பூனை", e: "Cat", p: "Poonai" }, { n: "பசு", e: "Cow", p: "Pasu" },
      { n: "சாலை", e: "Road", p: "Saalai" }, { n: "ஆறு", e: "River", p: "Aaru" }, { n: "மலை", e: "Hill", p: "Malai" },
      { n: "வானம்", e: "Sky", p: "Vaanam" }, { n: "மழை", e: "Rain", p: "Mazhai" }, { n: "காற்று", e: "Wind", p: "Kaatru" },
      { n: "தீ", e: "Fire", p: "Thee" }, { n: "கல்", e: "Stone", p: "Kal" }, { n: "மண்", e: "Soil", p: "Man" },
      { n: "தலை", e: "Head", p: "Thalai" }, { n: "கண்", e: "Eye", p: "Kan" }, { n: "மூக்கு", e: "Nose", p: "Mookku" },
      { n: "கை", e: "Hand", p: "Kai" }, { n: "கால்", e: "Leg", p: "Kaal" }, { n: "வயிறு", e: "Stomach", p: "Vayiru" },
      { n: "நல்லது", e: "Good", p: "Nallatu" }, { n: "கெட்டது", e: "Bad", p: "Kettatu" },
      { n: "பெரியது", e: "Big", p: "Periyatu" }, { n: "சிறியது", e: "Small", p: "Siriyatu" }, { n: "நிறம்", e: "Color", p: "Niram" }
    ]
  },
  malayalam: {
    label: "Malayalam", script: "മ", nativeFont: "'Noto Sans Malayalam', sans-serif",
    color: "#9B87F5", pillBg: "rgba(155,135,245,.18)",
    words: [
      { n: "എന്റേത്", e: "Mine", p: "Enteth" }, { n: "നീ", e: "You", p: "Nee" }, { n: "അവൻ", e: "He", p: "Avan" },
      { n: "അവൾ", e: "She", p: "Aval" }, { n: "ഞങ്ങൾ", e: "We", p: "Njangal" }, { n: "നിങ്ങൾ", e: "You (plural)", p: "Ningal" },
      { n: "അവർ", e: "They", p: "Avar" }, { n: "വീട്", e: "House", p: "Veedu" }, { n: "വെള്ളം", e: "Water", p: "Vellam" },
      { n: "ഭക്ഷണം", e: "Food", p: "Bhakshanam" }, { n: "പാൽ", e: "Milk", p: "Paal" }, { n: "പഴം", e: "Fruit", p: "Pazham" },
      { n: "മരം", e: "Tree", p: "Maram" }, { n: "വെളിച്ചം", e: "Light", p: "Velicham" }, { n: "ഇരുട്ട്", e: "Darkness", p: "Iruttu" },
      { n: "സ്കൂൾ", e: "School", p: "School" }, { n: "പുസ്തകം", e: "Book", p: "Pusthakam" }, { n: "കൂട്ടുകാരൻ", e: "Friend", p: "Koottukaaran" },
      { n: "അമ്മ", e: "Mother", p: "Amma" }, { n: "അച്ഛൻ", e: "Father", p: "Achhan" }, { n: "മകൻ", e: "Son", p: "Makan" },
      { n: "മകൾ", e: "Daughter", p: "Makal" }, { n: "ചേട്ടൻ", e: "Elder Brother", p: "Chettan" }, { n: "ചേച്ചി", e: "Elder Sister", p: "Chechi" },
      { n: "ജോലി", e: "Work", p: "Joli" }, { n: "പാടം", e: "Field", p: "Paadam" }, { n: "പക്ഷി", e: "Bird", p: "Pakshi" },
      { n: "നായ", e: "Dog", p: "Naaya" }, { n: "പൂച്ച", e: "Cat", p: "Poocha" }, { n: "പശു", e: "Cow", p: "Pashu" },
      { n: "റോഡ്", e: "Road", p: "Road" }, { n: "നദി", e: "River", p: "Nadi" }, { n: "മല", e: "Hill", p: "Mala" },
      { n: "ആകാശം", e: "Sky", p: "Aakaasham" }, { n: "മഴ", e: "Rain", p: "Mazha" }, { n: "കാറ്റ്", e: "Wind", p: "Kaattu" },
      { n: "തീ", e: "Fire", p: "Thee" }, { n: "കല്ല്", e: "Stone", p: "Kallu" }, { n: "മണ്ണ്", e: "Soil", p: "Mannu" },
      { n: "തല", e: "Head", p: "Thala" }, { n: "കണ്ണ്", e: "Eye", p: "Kannu" }, { n: "മൂക്ക്", e: "Nose", p: "Mookku" },
      { n: "കൈ", e: "Hand", p: "Kai" }, { n: "കാൽ", e: "Leg", p: "Kaal" }, { n: "വയർ", e: "Stomach", p: "Vayar" },
      { n: "നല്ലത്", e: "Good", p: "Nallath" }, { n: "ചീത്ത", e: "Bad", p: "Cheetha" },
      { n: "വലിയ", e: "Big", p: "Valiya" }, { n: "ചെറിയ", e: "Small", p: "Cheriya" }, { n: "നിറം", e: "Color", p: "Niram" }
    ]
  }
};

const DIFF_CONFIG = { easy: 10, medium: 20, hard: 35 };

const GRADES = [
  { min: 90, label: "🏆 Excellent!", color: "#4ECBA2", bg: "rgba(78,203,162,.15)" },
  { min: 70, label: "🌟 Great Job!", color: "#F4A553", bg: "rgba(244,165,83,.15)" },
  { min: 50, label: "👍 Good Effort", color: "#6C63FF", bg: "rgba(108,99,255,.15)" },
  { min: 0, label: "📚 Keep Practicing", color: "#FF6B6B", bg: "rgba(255,107,107,.15)" }
];

// ── Auth helpers ──
function getUsers() { return JSON.parse(localStorage.getItem('bb_users') || '{}'); }
function saveUsers(u) { localStorage.setItem('bb_users', JSON.stringify(u)); }
function getSession() { return JSON.parse(localStorage.getItem('bb_session') || 'null'); }
function setSession(u) { localStorage.setItem('bb_session', JSON.stringify(u)); }
function clearSession() { localStorage.removeItem('bb_session'); }

function requireAuth(redirectTo) {
  const s = getSession();
  if (!s) { window.location.href = redirectTo || 'login.html'; return null; }
  return s;
}
function logout() { clearSession(); window.location.href = 'login.html'; }

// ── Test state helpers ──
function saveTestState(obj) { localStorage.setItem('bb_test', JSON.stringify(obj)); }
function getTestState() { return JSON.parse(localStorage.getItem('bb_test') || 'null'); }
function clearTestState() { localStorage.removeItem('bb_test'); }

function saveLessonChoice(langKey, diff) {
  localStorage.setItem('bb_lesson', JSON.stringify({ langKey, diff }));
}
function getLessonChoice() { return JSON.parse(localStorage.getItem('bb_lesson') || 'null'); }