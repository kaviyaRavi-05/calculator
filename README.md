# Ex.No:06 JavaScript Calculator
## Reg no: 26019300
## Date: 14-12-26
## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM

```

calc.html

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modern Calculator</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="calculator">
        <div class="header">
            <h2>Calculator</h2>
            
        </div>

        <div class="display">
            <div id="previous"></div>
            <input type="text" id="result"
                   value="0" readonly>
        </div>

        <div class="buttons">
            <button class="special" onclick="clearDisplay()">AC</button>
            <button class="special" onclick="deleteLast()">DEL</button>
            <button class="special" onclick="append('%')">%</button>
            <button class="operator" onclick="append('/')">÷</button>

            <button onclick="append('7')">7</button>
            <button onclick="append('8')">8</button>
            <button onclick="append('9')">9</button>
            <button class="operator" onclick="append('*')">×</button>

            <button onclick="append('4')">4</button>
            <button onclick="append('5')">5</button>
            <button onclick="append('6')">6</button>
            <button class="operator" onclick="append('-')">−</button>

            <button onclick="append('1')">1</button>
            <button onclick="append('2')">2</button>
            <button onclick="append('3')">3</button>
            <button class="operator" onclick="append('+')">+</button>

            <button class="zero" onclick="append('0')">0</button>
            <button onclick="append('.')">.</button>
            <button class="equal" onclick="calculate()">=</button>
        </div>

    

    <script src="script.js"></script>
</body>
</html>

style.css

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', sans-serif;
}

body {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #141e30, #4b286e, #1e3c72);
}

.calculator {
    width: 350px;
    padding: 25px;
    border-radius: 25px;
    background: rgba(255, 255, 255, 0.10);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,0.2);
    box-shadow: 0 15px 40px rgba(0,0,0,0.4);
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: white;
    margin-bottom: 25px;
}

.header span {
    font-size: 12px;
    color: #6dffb3;
}

.display {
    height: 100px;
    padding: 15px;
    margin-bottom: 20px;
    text-align: right;
    background: rgba(0,0,0,0.2);
    border-radius: 15px;
    overflow: hidden;
}

#previous {
    color: #aaa;
    font-size: 14px;
    height: 22px;
}

#result {
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
    text-align: right;
    color: white;
    font-size: 35px;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
}

button {
    height: 58px;
    border: none;
    border-radius: 15px;
    font-size: 20px;
    font-weight: 600;
    color: white;
    background: rgba(255,255,255,0.12);
    cursor: pointer;
    transition: 0.2s;
}

button:hover {
    background: rgba(255,255,255,0.3);
    transform: scale(1.06);
}

button:active {
    transform: scale(0.94);
}

.special {
    background: #6554a4;
}

.operator {
    background: #a64dff;
}

.equal {
    background: linear-gradient(135deg, #ff4ecd, #8b5cf6);
}

.zero {
    grid-column: span 2;
}

.footer {
    text-align: center;
    color: #aaa;
    font-size: 12px;
    margin-top: 20px;
}

script.js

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

```



## OUTPUT

![alt text](<Screenshot (27).png>)

![alt text](<Screenshot (28).png>)

## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.

