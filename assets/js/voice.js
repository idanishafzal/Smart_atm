/* =====================================
SPEECH RECOGNITION SETUP
===================================== */

const SpeechRecognition =
window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();

recognition.continuous = true;
recognition.interimResults = false;
recognition.lang = "hi-IN";

/* =====================================
TEXT TO SPEECH
===================================== */

function speak(text){

const speech = new SpeechSynthesisUtterance(text);

speech.lang = "hi-IN";
speech.rate = 1;

window.speechSynthesis.cancel();
window.speechSynthesis.speak(speech);

}

/* =====================================
START VOICE LISTENING
===================================== */

function startVoice(){

let status = document.getElementById("status");

if(status){
status.innerText = "Listening... / बोलिए";
}

speak("कृपया अपना कमांड बोलिए");

recognition.start();

}

/* =====================================
EXTRACT AMOUNT
===================================== */

function getAmount(text){

let match = text.match(/\d+/);

if(match){
return parseInt(match[0]);
}

return null;

}

/* =====================================
NORMALIZE COMMAND
===================================== */

function normalize(text){

return text
.replace(/[.,]/g,"")
.replace(/\s+/g," ")
.trim();

}

/* =====================================
VOICE COMMAND HANDLER
===================================== */

recognition.onresult = function(event){

let command =
event.results[event.results.length-1][0].transcript.toLowerCase();

command = normalize(command);

let status = document.getElementById("status");

if(status){
status.innerText = "You said: " + command;
}

/* =====================================
HELP / MADAD
===================================== */

if(
command.includes("मदद") ||
command.includes("हेल्प") ||
command.includes("help")
){

speak("वॉइस कमांड पेज खोला जा रहा है");

window.location="../system/voice.html";

}

/* =====================================
CHECK BALANCE
===================================== */

else if(
command.includes("बैलेंस") ||
command.includes("balance") ||
command.includes("चेक बैलेंस")
){

speak("आपका बैलेंस चेक किया जा रहा है");

if(typeof checkBalance === "function"){
checkBalance();
}

}

/* =====================================
WITHDRAW
===================================== */

else if(
command.includes("निकाल") ||
command.includes("निकालो") ||
command.includes("निकालना") ||
command.includes("withdraw") ||
command.includes("विडड्रॉ") ||
command.includes("विड्रॉ")
){

let amount = getAmount(command);

if(amount){

speak(amount + " रुपये निकाले जा रहे हैं");

if(typeof withdraw === "function"){
withdraw(amount);
}

}
else{

speak("कृपया राशि बोलिए");

window.location="../transaction/withdraw.html";

}

}

/* =====================================
DEPOSIT
===================================== */

else if(
command.includes("जमा") ||
command.includes("जमा करो") ||
command.includes("deposit") ||
command.includes("डिपॉजिट")
){

let amount = getAmount(command);

if(amount){

speak(amount + " रुपये जमा किए जा रहे हैं");

if(typeof deposit === "function"){
deposit(amount);
}

}
else{

speak("कृपया जमा राशि बोलिए");

window.location="../transaction/deposit.html";

}

}

/* =====================================
HISTORY
===================================== */

else if(
command.includes("इतिहास") ||
command.includes("history") ||
command.includes("हिस्ट्री")
){

speak("ट्रांजैक्शन हिस्ट्री दिखाई जा रही है");

window.location="../system/history.html";

}

/* =====================================
EXIT / CANCEL
===================================== */

else if(
command.includes("एग्जिट") ||
command.includes("exit") ||
command.includes("cancel") ||
command.includes("कैंसिल")
){

speak("धन्यवाद");

window.location="../dashboard/dashboard.html";

}

/* =====================================
UNKNOWN COMMAND
===================================== */

else{

speak("कमांड समझ में नहीं आया");

}

};

/* =====================================
ERROR HANDLING
===================================== */

recognition.onerror = function(){

let status = document.getElementById("status");

if(status){
status.innerText = "Voice recognition error";
}

};

/* =====================================
AUTO RESTART LISTENING
===================================== */

recognition.onend = function(){
recognition.start();
};
