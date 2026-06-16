const display = document.getElementById("display");
const historyList = document.getElementById("history");

let memory = 0;

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{

        let expression =
        display.value.replace(/%/g,"/100");

        let result =
        eval(expression);

        if(!isFinite(result)){
            display.value = "Cannot divide by 0";
            return;
        }

        let item =
        document.createElement("li");

        item.textContent =
        expression + " = " + result;

        historyList.appendChild(item);

        display.value = result;

    }

    catch{
        display.value = "Invalid Expression";
    }
}

function squareRoot(){

    let value = parseFloat(display.value);

    if(value < 0){
        display.value = "Invalid";
        return;
    }

    display.value = Math.sqrt(value);
}

function memoryAdd(){
    memory += parseFloat(display.value) || 0;
}

function memorySubtract(){
    memory -= parseFloat(display.value) || 0;
}

function memoryRecall(){
    display.value = memory;
}

function memoryClear(){
    memory = 0;
}

function sin(){
    display.value =
    Math.sin(parseFloat(display.value));
}

function cos(){
    display.value =
    Math.cos(parseFloat(display.value));
}

function tan(){
    display.value =
    Math.tan(parseFloat(display.value));
}

function power(){
    display.value =
    Math.pow(parseFloat(display.value),2);
}

function logValue(){
    display.value =
    Math.log10(parseFloat(display.value));
}

function toggleTheme(){

    if(document.body.classList.contains("dark")){
        document.body.className = "light";
    }
    else{
        document.body.className = "dark";
    }
}

function changeTheme(theme){
    document.body.className = theme;
}

document.addEventListener("keydown", function(event){

    let key = event.key;

    if("0123456789+-*/.".includes(key)){
        appendValue(key);
    }

    if(key === "Enter"){
        calculate();
    }

    if(key === "Backspace"){
        deleteLast();
    }

    if(key === "Escape"){
        clearDisplay();
    }
});
function clearHistory(){

    historyList.innerHTML="";

}