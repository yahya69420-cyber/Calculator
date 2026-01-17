let currentInput = ""; 

function appendNumber(number) {
    currentInput += number;
    document.getElementById('display').value = currentInput;
}
function calculate() {
  try {
    const result = eval(currentInput);
    document.getElementById('display').value = result;
    currentInput = result;
  } catch (error) {
    document.getElementById('display').value = "Error";
    currentInput = "";
  }
}
function clearDisplay() {
  currentInput = "";
  document.getElementById('display').value = "";
}
function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    document.getElementById('display').value = currentInput;
}

window.addEventListener('keydown', function(event) {
    const key = event.key;

    if ((key >= '0' && key <= '9') || ['+', '-', '*', '/', '.'].includes(key)) {
        appendNumber(key);
    } 
    else if (key === 'Enter' || key === '=') {
        calculate();
    } 
    else if (key === 'Backspace') {
        deleteLast();
    }
    else if (key.toLowerCase() === 'c') {
        clearDisplay();
    }
});