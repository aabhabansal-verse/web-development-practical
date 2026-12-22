
function calculate(operator) {

    let a = Number(document.getElementById("n1").value);
    let b = Number(document.getElementById("n2").value);

    let answer;

    if (operator == '+') {
        answer = a + b;
    }
    else if (operator == '-') {
        answer = a - b;
    }
    else if (operator == '*') {
        answer = a * b;
    }
    else if (operator == '/') {
        if (b == 0) {
            answer = "Cannot divide by zero";
        }
        else {
            answer = a / b;
        }
    }

    document.getElementById("result").innerHTML =
        "Result: " + answer;
}
