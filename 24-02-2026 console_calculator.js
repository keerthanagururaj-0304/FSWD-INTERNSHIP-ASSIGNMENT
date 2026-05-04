// Console Challenge - Calculator Operations
// Author: Keerthana
// Description: Performs basic arithmetic operations in browser console

function calculator() {
    let num1 = Number(prompt("Enter first number:"));
    let num2 = Number(prompt("Enter second number:"));
    let operator = prompt("Enter operation (+, -, *, /):");

    let result;

    if (operator === "+") {
        result = num1 + num2;
    } 
    else if (operator === "-") {
        result = num1 - num2;
    } 
    else if (operator === "*") {
        result = num1 * num2;
    } 
    else if (operator === "/") {
        if (num2 === 0) {
            result = "Cannot divide by zero";
        } else {
            result = num1 / num2;
        }
    } 
    else {
        result = "Invalid operator";
    }

    console.log("Result:", result);
}

calculator();