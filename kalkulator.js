let display = document.getElementById("display");

function insert(num) {
  display.value += num;
}

function clearDisplay() {
  display.value = "";
}

function del() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let exp = display.value;

    // Convert sin, cos, tan ke radian otomatis
    exp = exp.replace(/Math\.sin\(([^)]+)\)/g, "Math.sin(($1) * Math.PI / 180)");
    exp = exp.replace(/Math\.cos\(([^)]+)\)/g, "Math.cos(($1) * Math.PI / 180)");
    exp = exp.replace(/Math\.tan\(([^)]+)\)/g, "Math.tan(($1) * Math.PI / 180)");

    display.value = eval(exp);
  } catch {
    display.value = "Error";
  }
}

/* POPUP */
function openMore() {
  document.getElementById("morePanel").style.display = "flex";
}

function closeMore() {
  document.getElementById("morePanel").style.display = "none";
}
