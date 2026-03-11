const balance = document.getElementById("balance");
const money_plus = document.getElementById("money-plus");
const money_minus = document.getElementById("money-minus");
const list = document.getElementById("list");

const text = document.getElementById("text");
const amount = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction(){

if(text.value.trim() === "" || amount.value === "") return;

const transaction = {

id: Date.now(),
text: text.value,
amount: +amount.value

};

transactions.push(transaction);

updateLocalStorage();

addTransactionDOM(transaction);

updateValues();

text.value="";
amount.value="";

}

function addTransactionDOM(transaction){

const li = document.createElement("li");

li.innerHTML = `
${transaction.text} 
<span>R$ ${transaction.amount}</span>
<button class="delete-btn" onclick="removeTransaction(${transaction.id})">X</button>
`;

list.appendChild(li);

}

function updateValues(){

const amounts = transactions.map(t => t.amount);

const total = amounts.reduce((acc,item)=> acc + item,0);

const income = amounts
.filter(item => item > 0)
.reduce((acc,item)=> acc + item,0);

const expense = amounts
.filter(item => item < 0)
.reduce((acc,item)=> acc + item,0);

balance.innerText = `R$ ${total}`;
money_plus.innerText = `R$ ${income}`;
money_minus.innerText = `R$ ${expense}`;

}

function removeTransaction(id){

transactions = transactions.filter(t => t.id !== id);

updateLocalStorage();

init();

}

function updateLocalStorage(){

localStorage.setItem("transactions", JSON.stringify(transactions));

}

function init(){

list.innerHTML = "";

transactions.forEach(addTransactionDOM);

updateValues();

}

init();