function evaluateExpression(expression) {
    try {
        const func = new Function('return ' + expression);
        const result = func();
        if (typeof result === 'number' && !isNaN(result)) {
            return result;
        } else {
            return 'Error: Invalid expression';
        }
    } catch {
        return 'Error: Invalid expression';
    }
}
window.calculate = () => {
    const exprInput = document.getElementById('expression');
    const resultDiv = document.getElementById('result');
    const expression = exprInput.value;
    const result = evaluateExpression(expression);
    resultDiv.innerText = typeof result === 'number' ? 'Result: ' + result : result;
};
function clearResult() {
    const exprInput = document.getElementById('expression');
    const resultDiv = document.getElementById('result');
    exprInput.value = '';
    resultDiv.innerText = 'Result will appear here';
}
document.querySelector('button[onclick="window.calculate()"]')?.addEventListener('click', window.calculate);
const clearBtn = document.querySelector('button:nth-of-type(2)');
if (clearBtn) {
    clearBtn.addEventListener('click', clearResult);
}
