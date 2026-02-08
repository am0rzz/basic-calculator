const display = document.querySelector(".valueScreen")
const digitBtns = document.querySelectorAll(".digitBtn")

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
    display.textContent += btn.textContent
}));