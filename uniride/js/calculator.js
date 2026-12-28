// Basic fare calculator
export function initCalculator() {
  const button = document.getElementById("calculate-btn");
  if (!button) return;
  button.addEventListener("click", function () {
    const totalFare = Number(document.getElementById("total-fare").value);
    const passenger = Number(document.getElementById("passenger-count").value);
    const result = document.getElementById("calculator-result");
    if (!totalFare || !passenger) {
      result.textContent = "Age total fare ar passenger number daw.";
      return;
    }
    const perPerson = Math.ceil(totalFare / passenger);
    result.textContent = "Per person fare: ৳" + perPerson;
  });
}
