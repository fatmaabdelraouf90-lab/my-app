const rate = 50;

function convert() {
  const value = document.getElementById("dollar").value.trim();
  const result = document.getElementById("result");
  const amount = Number(value);

  if (!(amount > 0)) {
    result.textContent = "Enter Number Rather Than Zero";
    result.className = "error";
    return;
  }

  result.textContent = amount + " $ = " + amount * rate + " L.E";
  result.className = "success";
}