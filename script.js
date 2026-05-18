//calculator script



const display = document.getElementById("display");

function appendToResult(input){
  display.value +=input;
}

function clearResult(){
  display.value = "";
}

function calculate(){
  display.value = eval(display.value);
}