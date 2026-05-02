//function
function showNumber(num) {
  const display = document.getElementById("display");
  display.value += num;
}
// showNumber();

function clearDisplay() {
  const display = document.getElementById("display");
  display.value = "";
}

function calculate() {
  const display = document.getElementById("display");
  display.value = eval(display.value);
}
function backSpace() {
  const display = document.getElementById("display");
  display.value = display.value.slice(0, -1);
}
