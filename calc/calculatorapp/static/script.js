const result = document.getElementById("result");
const previous = document.getElementById("previous");

function append(value) {
    if (result.value === "Error") {
        result.value = "0";
    }

    if (result.value === "0" && !isNaN(value)) {
        result.value = value;
    } else {
        result.value += value;
    }
}

function clearDisplay() {
    result.value = "0";
    previous.textContent = "";
}

function deleteLast() {
    result.value = result.value.slice(0, -1);

    if (result.value === "") {
        result.value = "0";
    }
}

function calculate() {
    try {
        let expression = result.value;

        // Allow only mathematical characters
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        let answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid");
        }

        previous.textContent = expression + " =";
        result.value = Number(answer.toPrecision(12)).toString();

    } catch {
        result.value = "Error";
    }
}