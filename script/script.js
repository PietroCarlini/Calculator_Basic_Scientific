// =================================
// 🌱 1. Sélection des éléments DOM
// =================================
const input1 = document.querySelector(".input1")
const input2 = document.querySelector(".input2")
const btnPlus = document.getElementById("opPlus")
const btnMinus = document.getElementById("opMinus")
const btnTimes = document.getElementById("opTimes")
const btnDivide = document.getElementById("opDivide")
let resultInput = document.getElementById("resultInput")



// =================================
// 🧠 2. Variables globales / état
// =================================
let result;

// =================================
// 🎊 3. Fonctions (logique métier)
// =================================

function opt(x) {
    if (x === "+") {
        result = Number(input1.value) + Number(input2.value)
    } else if (x === "-") {
        result = Number(input1.value) - Number(input2.value)
    } else if (x === "*") {
        result = Number(input1.value) * Number(input2.value)
    } else if (x === "/") {
        result = Number(input1.value) / Number(input2.value)
    }
    resultInput.value = result;
}

function nbCheck(){
    if (!input1.value){
        console.error("nb1 is not set!")
        input1.focus();
        return
    }
    if (!input2.value){
        console.error("nb2 is not set!")
        input2.focus();
        return
    }
}

// =================================
// 🧲 4. Événements (interactions)
// =================================

// btnPlus.addEventListener('click', function (){
//     let result = Number(input1.value) + Number(input2.value)
//     resultInput.value = result;
// })
// btnMinus.addEventListener('click', function (){
//     let result = Number(input1.value) - Number(input2.value)
//     resultInput.value = result;
// })
// btnTimes.addEventListener('click', function (){
//     let result = Number(input1.value) * Number(input2.value)
//     resultInput.value = result;
// })
// btnDivide.addEventListener('click', function (){
//     let result = Number(input1.value) / Number(input2.value)
//     resultInput.value = result;
// })

btnPlus.addEventListener('click', function () {
    opt("+");
    nbCheck();
})
btnMinus.addEventListener('click', function () {
    opt("-");
    nbCheck();
})
btnTimes.addEventListener('click', function () {
    opt("*");
    nbCheck();
})
btnDivide.addEventListener('click', function () {
    opt("/");
    nbCheck();
})


