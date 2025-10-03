let pin="123456";
let balance=1000;
let pin1=prompt("Enter the pin number:");
if(pin==pin1){
    let choice=prompt("1=withdraw\n2=Deposit\n3=Check Balance");
    if(choice==1){
            let amount=Number(prompt("Enter the amount to withdraw:"));
            if(amount>0 && amount<=balance){
                balance-=amount;
                alert("Withdrawal Successful! New balance: "+balance);
            }
            else if(amount>0 && amount>balance){
                alert("Insufficient balance")

            }
            else{
                alert("Invalid amount");
            }
        }
    else if(choice==2){
            let amount1=Number(prompt("Enter the amount to deposit:"));
            if(amount1>0){
                balance+=amount1;
                alert("Deposited successfully! New Balance: "+balance);

            }
            else {
                alert("Invalid Amount");
            }
        }
    else{
            alert("Your current balance is: "+balance);
}
 }
 else{
    alert("Incorrect PIN");
 }
