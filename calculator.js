document.addEventListener("DOMContentLoaded", function () {
  // Arithmetic functions
  function add(a, b) {
    return a + b;
  }

  function subtract(a, b) {
    return a - b;
  }

  function multiply(a, b) {
    return a * b;
  }

  function divide(a, b) {
    return a / b;
  }

  // Helper to read inputs and convert to numbers with sensible defaults
  function getInputs() {
    const raw1 = document.getElementById("number1").value;
    const raw2 = document.getElementById("number2").value;

    let number1 = parseFloat(raw1);
    let number2 = parseFloat(raw2);

    // If parseFloat returns NaN (e.g. empty string), default to 0
    if (isNaN(number1)) number1 = 0;
    if (isNaN(number2)) number2 = 0;

    return { number1, number2 };
  }

  // Update the result display
  function updateResult(text) {
    document.getElementById("calculation-result").textContent = text;
  }

  // Event handlers for buttons
  document.getElementById("add").addEventListener("click", function () {
    const { number1, number2 } = getInputs();
    const result = add(number1, number2);
    updateResult(result);
  });

  document.getElementById("subtract").addEventListener("click", function () {
    const { number1, number2 } = getInputs();
    const result = subtract(number1, number2);
    updateResult(result);
  });

  document.getElementById("multiply").addEventListener("click", function () {
    const { number1, number2 } = getInputs();
    const result = multiply(number1, number2);
    updateResult(result);
  });

  document.getElementById("divide").addEventListener("click", function () {
    const { number1, number2 } = getInputs();

    if (number2 === 0) {
      updateResult("Error: division by zero");
      return;
    }

    const result = divide(number1, number2);
    updateResult(result);
  });
});
