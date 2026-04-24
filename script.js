function showTopic(topic) {
    let content = document.getElementById("topicContent");

    if (topic === "arithmetic") {
        content.innerHTML = `
        <h2>Arithmetic Operators</h2>
        <p>+ → Addition</p>
        <p>- → Subtraction</p>
        <p>* → Multiplication</p>
        <p>/ → Division</p>
        <p>Example: 5 + 3 * 2</p>`;
    }

    if (topic === "comparison") {
        content.innerHTML = `
        <h2>Comparison Operators</h2>
        <p>== → Equal</p>
        <p>!= → Not Equal</p>
        <p>> → Greater</p>
        <p>< → Less</p>
        <p>Example: 5 > 3</p>`;
    }

    if (topic === "logical") {
        content.innerHTML = `
        <h2>Logical Operators</h2>
        <p>&& → AND</p>
        <p>|| → OR</p>
        <p>! → NOT</p>
        <p>Example: true && false</p>`;
    }

    if (topic === "expression") {
        content.innerHTML = `
        <h2>Expressions</h2>
        <p>An expression is a combination of values and operators.</p>
        <p>Example: 5 + 3 * 2</p>`;
    }
}

function calculate() {
    let exp = document.getElementById("inputExp").value;
    let result = document.getElementById("result");

    try {
        result.innerText = "Result: " + eval(exp);
    } catch {
        result.innerText = "Result: Error";
    }
}