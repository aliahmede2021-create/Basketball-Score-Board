let num1 = 12
let num2 = 5
document.getElementById("num1-el").textContent = num1
document.getElementById("num2-el").textContent = num2

function add1Point(){
    num1 +=1
    document.getElementById("num1-el").textContent = num1
}

function add2Points(){
    num1 +=2
    document.getElementById("num1-el").textContent = num1
}

function add3Points(){
    num1 +=3
    document.getElementById("num1-el").textContent = num1
}

function reset(){
    num1 = 0
    document.getElementById("num1-el").textContent = num1
}

function add1Point_2(){
    num2 +=1
    document.getElementById("num2-el").textContent = num2

}

function add2Points_2(){
    num2 +=2
    document.getElementById("num2-el").textContent = num2

}

function add3Points_2(){
    num2 +=3
    document.getElementById("num2-el").textContent = num2
}

function reset_2(){
    num2 = 0
    document.getElementById("num2-el").textContent = num2
}