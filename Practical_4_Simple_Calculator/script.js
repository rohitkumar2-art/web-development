// Practical 4: Simple Calculator

const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("result");

// Show a message; isError = true makes the box red
function showResult(message, isError) {
    resultBox.textContent = message;
    resultBox.classList.toggle("error", isError);
}

function calculate(operation) {
    // 1. Check for empty (or invalid) inputs
    if (num1Input.value === "" || num2Input.value === "") {
        showResult("Please enter valid numbers in both boxes.", true);
        return;
    }

    // 2. Convert the text to numbers
    const a = Number(num1Input.value);
    const b = Number(num2Input.value);
    let result;

    // 3. Do the selected operation
    if (operation === "add") {
        result = a + b;
    } else if (operation === "subtract") {
        result = a - b;
    } else if (operation === "multiply") {
        result = a * b;
    } else {
        if (b === 0) {
            showResult("Error: Cannot divide by zero.", true);
            return;
        }
        result = a / b;
    }

    // 4. Very large answers cannot be shown
    if (!Number.isFinite(result)) {
        showResult("Error: The result is too large.", true);
        return;
    }

    // toPrecision removes rounding noise, e.g. 0.1 + 0.2 shows 0.3
    showResult("Result: " + Number(result.toPrecision(12)), false);
}

// Connect each button to the calculate function
document.querySelectorAll("button[data-op]").forEach(function (button) {
    button.addEventListener("click", function () {
        calculate(button.dataset.op);
    });
});
