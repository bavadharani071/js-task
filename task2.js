let score=0;
let wel=confirm("Welocme to the quiz!");
let q1= prompt(
    "Q1: Who is the CM of TN?\n1.Vijay\n 2.Stalin\n 3.Nirmala\n 4.seeman"
);
switch(q1){
    case "2":
        score++;
        break;
    default:
        break;
}
let q2=prompt(
    "Q2: What is the capital of France?\n1. Berlin\n 2.Paris\n 3.Madrid"
);
switch(q2){
    case "2":
        score++;
        break;
    default:
        break;

}
let q3=prompt(
    "Q3: Which colour is in flag?\n1. Red\n2. pink\n3. Saffron"
);
switch(q3){
    case "3":
        score++;
        break;
    default:
        break;
}
alert("Your Score is"+score+"/3");

