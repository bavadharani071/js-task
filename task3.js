let income=Number(prompt("Enter your monthly income:"));
let rent=Number(prompt("Enter your rent expense:"));
let groceries=Number(prompt("Enter your groceries expenses:"));
let transport=Number(prompt("Enter your transport expenses:"));
let totalexpenses=rent+groceries+transport;

let remainingbalance=income-totalexpenses;
let percentagespent=(totalexpenses/income)*100;

if(totalexpenses<income){
    alert("Total expenses: "+totalexpenses+"\nRemaining Balance: "+remainingbalance+"\nPercentage Spent: "+percentagespent+"%"+"\nYou are within the budget");

}
else{
    alert("You are Overspending!");
}
