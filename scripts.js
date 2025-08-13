const display = document.querySelector("#display");

display.addEventListener("keydown", function(e) {
    e.preventDefault();
});

const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const buttonId = btn.id;

        if (buttonId === "=") {
            try {
                let expression = display.innerText
                    .replace(/\^/g, '**')
                    .replace(/sqrt\(([^()]*)\)/g, (match, p1) => `Math.sqrt(${p1})`)
                    .replace(/tan\(([^()]*)\)/g, (match, p1) => `Math.tan((${p1})*Math.PI/180)`)
                    .replace(/(\d+)x\^3/g, (match, p1) => `Math.pow(${p1},3)`);

                if (/sqrt\(\)/.test(expression) || /tan\(\)/.test(expression)) {
                    display.innerText = "Error";
                    return;
                }

                display.innerText = eval(expression);
            } catch (error) {
                display.innerText = "Error";
            }
        } else if (buttonId === "ac") {
            display.innerText = "";
        } else if (buttonId === "de") {
            display.innerText = display.innerText.slice(0, -1);
        } else if (buttonId === "sqrt") {
            const currentValue = display.innerText;
            display.innerText = currentValue + "sqrt()";
            display.focus();
            const range = document.createRange();
            const sel = window.getSelection();
            range.setStart(display.childNodes[0] || display, currentValue.length + 5);
            range.collapse(true);
            sel.removeAllRanges();
            sel.addRange(range);
        } else if (buttonId === "tan") {
            const currentValue = display.innerText;
            display.innerText = currentValue + "tan()";
            display.focus();
            const range = document.createRange();
            const sel = window.getSelection();
            range.setStart(display.childNodes[0] || display, currentValue.length + 4);
            range.collapse(true);
            sel.removeAllRanges();
            sel.addRange(range);
        } else if (buttonId === "pow3") {
            display.innerText += "x^3";
        } else {
            // Detecta si estamos dentro de sqrt() o tan() al final del texto
            const sqrtMatch = display.innerText.match(/sqrt\(([^)]*)\)$/);
            const tanMatch = display.innerText.match(/tan\(([^)]*)\)$/);

            // Si el cursor está justo antes del cierre de paréntesis de sqrt() o tan()
            if (
                sqrtMatch &&
                !isNaN(buttonId) &&
                display.innerText.endsWith(")") &&
                display.innerText.lastIndexOf("sqrt(") + 5 + sqrtMatch[1].length === display.innerText.length - 1
            ) {
                display.innerText =
                    display.innerText.slice(0, -1) + buttonId + ")";
                display.focus();
                const range = document.createRange();
                const sel = window.getSelection();
                range.setStart(display.childNodes[0] || display, display.innerText.length - 1);
                range.collapse(true);
                sel.removeAllRanges();
                sel.addRange(range);
            } else if (
                tanMatch &&
                !isNaN(buttonId) &&
                display.innerText.endsWith(")") &&
                display.innerText.lastIndexOf("tan(") + 4 + tanMatch[1].length === display.innerText.length - 1
            ) {
                display.innerText =
                    display.innerText.slice(0, -1) + buttonId + ")";
                display.focus();
                const range = document.createRange();
                const sel = window.getSelection();
                range.setStart(display.childNodes[0] || display, display.innerText.length - 1);
                range.collapse(true);
                sel.removeAllRanges();
                sel.addRange(range);
            } else {
                display.innerText += buttonId;
            }
        }
    });
});