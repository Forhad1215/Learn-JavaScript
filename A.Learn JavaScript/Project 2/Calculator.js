//This is a text based calculatorl 
const prompt = require("prompt-sync")()
// This line is for take user value. its like Scanner line in java. 
function getNumber(numberString){
    while(true){
    const num = parseFloat(prompt("What is number "+numberString+" : "))
    // usually num will be take as a string. but to take as a number we have to use parseFloat function. 
    if(isNaN(num))
        console.log("Invalid!! Please enter a number: ")
    else{
        return num;
    }
  } // This loop is for : if user gives any others value rather than numbers it will be consider as NaN(not a number). so to take value again. 
}
//This function is for to take numbers.
    
let result;
let valid= true;
// this valid for so that if user input wrong operator.
let num1 = getNumber("1st")
const operator = prompt("What do you want to do? sum(+) or Subtract(-) or Multification(*) or Divide(/) or Reminder(%)   ")
let num2 = getNumber("2nd")

switch(operator){
    case "+":
        result = num1+num2
        break
    case "-":
        result = num1-num2
        break
    case "*":
        result = num1*num2
        break
    case "/":
        result = num1/num2
        break
    case "%":
        result = num1%num2
        break
    default:
        console.log("Invalid operators. ")
        valid = false;
}
// switch will act like if else and cover all the operator. let num1 = getNumber("1st")
if(valid)
    console.log(num1,operator,num2,"=",result)
