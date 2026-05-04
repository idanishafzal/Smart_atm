/* =================================
   FINGERPRINT SCANNER SIMULATION
================================= */

function verifyFingerprint(){

const status = document.getElementById("status");
const scanBar = document.getElementById("scanBar");
const button = document.querySelector("button");

if(!status) return;

/* DISABLE BUTTON DURING SCAN */

if(button){
button.disabled = true;
}

/* STATUS MESSAGE */

status.innerText = "Scanning fingerprint...";

/* RESET PROGRESS BAR */

if(scanBar){
scanBar.style.width = "0%";
}

/* SCAN ANIMATION */

let progress = 0;

const scanner = setInterval(function(){

progress += 5;

if(scanBar){
scanBar.style.width = progress + "%";
}

/* FINISH SCAN */

if(progress >= 100){

clearInterval(scanner);

status.innerText = "Fingerprint Verified ✓";

/* OPTIONAL SUCCESS SOUND */

try{

let beep = new Audio(
"https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
);

beep.volume = 0.4;
beep.play();

}catch(e){}

/* REDIRECT TO FACE AUTH */

setTimeout(function(){

window.location = "face-auth.html";

},1200);

}

},100);

}