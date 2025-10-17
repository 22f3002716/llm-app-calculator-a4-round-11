function evaluateExpression(expression: string): number | string {
    try {
        // Use Function constructor for safer evaluation than eval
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

// Expose calculate function globally
(window as any).calculate = () => {
    const exprInput = document.getElementById('expression') as HTMLInputElement;
    const resultDiv = document.getElementById('result') as HTMLDivElement;
    const expression = exprInput.value;
    const result = evaluateExpression(expression);
    resultDiv.innerText = typeof result === 'number' ? 'Result: ' + result : result;
};

// Optional: clear function
function clearResult() {
    const exprInput = document.getElementById('expression') as HTMLInputElement;
    const resultDiv = document.getElementById('result') as HTMLDivElement;
    exprInput.value = '';
    resultDiv.innerText = 'Result will appear here';
}

document.querySelector('button[onclick="window.calculate()"]')?.addEventListener('click', window.calculate);
// For the Clear button
const clearBtn = document.querySelector('button:nth-of-type(2)');
if (clearBtn) {
    clearBtn.addEventListener('click', clearResult);
}
