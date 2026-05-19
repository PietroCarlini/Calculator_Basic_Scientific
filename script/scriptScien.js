// =================================
// 🌱 1. Sélection des éléments DOM
// =================================

const input3 = document.querySelector(".input3")
const input4 = document.querySelector(".input4")
const btnPlus2 = document.getElementById("opPlus2")
const btnMinus2 = document.getElementById("opMinus2")
const btnTimes2 = document.getElementById("opTimes2")
const btnDivide2 = document.getElementById("opDivide2")
const btnRad = document.getElementById("opRad")
const btnDivInt = document.getElementById("opDivInt")
const btnModulo = document.getElementById("opModulo")
const btnExpo = document.getElementById("opExpo2")

// =================================
// 🧠 2. Variables globales / état
// =================================
let result2;

// =================================
// 🎊 3. Fonctions (logique métier)
// =================================


// ------------Calculatrice Avance-------
function opt2(y) {
    if (y === "+") {
        result2 = Number(input3.value) + Number(input4.value)
    } else if (y === "-") {
        result2 = Number(input3.value) - Number(input4.value)
    } else if (y === "*") {
        result2 = Number(input3.value) * Number(input4.value)
    } else if (y === "/") {
        result2 = Number(input3.value) / Number(input4.value)
    } else if (y === "**") {
        result2 = Number(input3.value) ** Number(input4.value)
    } else if (y === "%") {
        result2 = Number(input3.value) % Number(input4.value)
    } else if (y === "//") {
        // result2 = Math.trunc(Number(input3.value) / Number(input4.value))
        result2 = Math.floor(Number(input3.value) / Number(input4.value))
    } else if (y === "√") {
        result2 = (Number(input3.value) ** (1/Number(input4.value)))
    } 
    input3.value = result2;
    // input4.value = "";
}

function nbCheck(){
    if (!input3.value){
        console.error("nb1 is not set!")
        input3.focus();
        return
    }
    if (!input4.value){
        console.error("nb2 is not set!")
        input4.focus();
        return
    }
}


// =================================
// 🧲 4. Événements (interactions)
// =================================

// ------------Calculatrice Avance-------
btnPlus2.addEventListener('click', function () {
    opt2("+");
    nbCheck();
})
btnMinus2.addEventListener('click', function () {
    opt2("-");
    nbCheck();
})
btnTimes2.addEventListener('click', function () {
    opt2("*");
    nbCheck();
})
btnDivide2.addEventListener('click', function () {
    opt2("/");
    nbCheck();
})
btnDivInt.addEventListener('click', function(){
    opt2("//")
    nbCheck();
})
btnModulo.addEventListener('click', function(){
    opt2("%")
    nbCheck();
})   
btnExpo.addEventListener('click', function(){
    opt2("**")
    nbCheck();
})   
btnRad.addEventListener('click', function(){
    opt2("√")
    nbCheck();
}) 