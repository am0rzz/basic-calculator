const display = document.querySelector(".valueScreen")
const digitBtns = document.querySelectorAll(".digitBtn")
const operatorBtns = document.querySelectorAll(".operatorBtn")
const equalBtn = document.getElementById("equal")
const deleteBtn = document.getElementById("AC")

let num1 = 0;
let num2 = 0;
let operator = "";
let zeroTrigger = false;
let equalTrigger = false;

function add(num1,num2){
    return num1+num2
}

function subtract(num1,num2){
    return num1-num2
}

function multiply(num1,num2){
    return num1*num2
}

function divide(num1,num2){
    if (num2 === 0){
        return "CANNOT DIVIDE BY ZERO!"
    }
    else{
        return num1/num2
    }
}

function operate(operator, num1, num2){
    switch(operator){
        case "+":
            return add(num1,num2);
        case "-":
            return subtract(num1,num2);
        case "×":
        case "*":
            return multiply(num1,num2);
        case "/":
            return divide(num1,num2);
        default:
            return null;
    }
}


digitBtns.forEach(btn => btn.addEventListener("click",() => {
    if(zeroTrigger || equalTrigger){
        display.textContent = "";
        zeroTrigger = false;
        equalTrigger = false;
    }
    display.textContent += btn.textContent;
}));

operatorBtns.forEach(btn => btn.addEventListener("click",(btn) => {
    num1 += Number(display.textContent);
    display.textContent = "";
    operator = btn.target.textContent;
}))

equalBtn.addEventListener("click", () => {
    if(num1 || num2){
        num2 += Number(display.textContent);
        display.textContent = operate(operator,num1,num2);
        if(operator === "/" && num2 === 0){
            zeroTrigger = true;
        }
        equalTrigger = true;
        operator = "";
        num1 = 0;
        num2 = 0;
    }
})

deleteBtn.addEventListener("click",() => {
    display.textContent = 0;
    num1 = 0;
    num2 = 0;
})