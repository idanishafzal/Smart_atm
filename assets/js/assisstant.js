/* =========================================
   ATM ASSISTANT (Hindi + English Auto)
========================================= */

let atmLang = localStorage.getItem("atmLang") || "auto"; // auto | hi-IN | en-US

function detectLangFromText(text){
  // If Hindi characters present → Hindi
  if(/[ऀ-ॿ]/.test(text)) return "hi-IN";
  return "en-US";
}

function speak(textHi, textEn){
  let lang = atmLang === "auto" ? "en-US" : atmLang;
  const utter = new SpeechSynthesisUtterance(
    lang === "hi-IN" ? textHi : textEn
  );
  utter.lang = lang;
  utter.rate = 1;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

/* Optional: set language explicitly if user used voice earlier */
function setAssistantLanguage(lang){
  atmLang = lang;
  localStorage.setItem("atmLang", lang);
}

/* =========================================
   PAGE GUIDES
========================================= */

function guideIndex(){
  speak(
    "स्मार्ट वॉइस एटीएम में आपका स्वागत है। कृपया एटीएम शुरू करें।",
    "Welcome to Smart Voice ATM. Please start the ATM."
  );
}

function guideCard(){
  speak(
    "कृपया अपना एटीएम कार्ड डालें।",
    "Please insert your ATM card."
  );
}

function guideFingerprint(){
  speak(
    "कृपया अपनी उंगली स्कैनर पर रखें।",
    "Please place your finger on the scanner."
  );
}

function guideFace(){
  speak(
    "कृपया चेहरे की पहचान के लिए कैमरे की ओर देखें।",
    "Please look at the camera for face verification."
  );
}

function guideDashboard(){
  speak(
    "आप क्या करना चाहते हैं? निकासी, जमा, या बैलेंस चेक।",
    "What would you like to do? Withdraw, deposit, or check balance."
  );
}

function guideWithdraw(){
  speak(
    "कृपया निकासी की राशि दर्ज करें।",
    "Please enter withdrawal amount."
  );
}

function guideDeposit(){
  speak(
    "कृपया जमा करने की राशि दर्ज करें।",
    "Please enter deposit amount."
  );
}

function guideReceipt(){
  speak(
    "आपका लेन-देन पूरा हो गया है। कृपया अपनी रसीद लें।",
    "Your transaction is complete. Please take your receipt."
  );
}