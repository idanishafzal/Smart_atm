/* ===============================
   INITIAL BALANCE
================================ */

let balance = parseInt(localStorage.getItem("balance")) || 5000;


/* ===============================
   UPDATE BALANCE ON DASHBOARD
================================ */

function updateBalance(){

let b = document.getElementById("balance");

if(b){
b.innerText = "Current Balance: ₹" + balance;
}

}


/* ===============================
   CHECK BALANCE
================================ */

function checkBalance(){

alert("Current Balance: ₹" + balance);

}


/* ===============================
   NAVIGATION FUNCTIONS
================================ */

function goWithdraw(){
window.location = "../transaction/withdraw.html";
}

function goDeposit(){
window.location = "../transaction/deposit.html";
}

function viewHistory(){
window.location = "../system/history.html";
}


/* ===============================
   WITHDRAW MONEY
================================ */

function withdraw(amount){

amount = parseInt(amount);

if(isNaN(amount) || amount <= 0){
alert("Enter valid amount");
return;
}

if(amount > balance){
alert("Insufficient balance");
return;
}

balance = balance - amount;

localStorage.setItem("balance", balance);

recordTransaction("Withdraw", amount);

/* SAVE RECEIPT */

localStorage.setItem("receipt", JSON.stringify({
type:"Withdraw",
amount:amount,
balance:balance,
time:new Date().toLocaleString()
}));

/* REDIRECT TO CASH PAGE */

window.location = "../transaction/cash.html";

}


/* ===============================
   DEPOSIT MONEY
================================ */

function deposit(amount){

amount = parseInt(amount);

if(isNaN(amount) || amount <= 0){
alert("Enter valid amount");
return;
}

balance = balance + amount;

localStorage.setItem("balance", balance);

recordTransaction("Deposit", amount);

/* SAVE RECEIPT */

localStorage.setItem("receipt", JSON.stringify({
type:"Deposit",
amount:amount,
balance:balance,
time:new Date().toLocaleString()
}));

/* REDIRECT TO RECEIPT */

window.location = "../transaction/receipt.html";

}


/* ===============================
   SAVE TRANSACTION
================================ */

function recordTransaction(type, amount){

let history =
JSON.parse(localStorage.getItem("history") || "[]");

history.push({

type:type,
amount:amount,
time:new Date().toLocaleString()

});

localStorage.setItem("history", JSON.stringify(history));

}


/* ===============================
   LOAD BALANCE ON PAGE
================================ */

document.addEventListener("DOMContentLoaded", function(){

updateBalance();

});