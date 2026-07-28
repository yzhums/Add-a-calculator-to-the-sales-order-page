let isResultShown = false;

function appendValue(val) {
    let display = document.getElementById('display');
    if (!display) return;

    if (isResultShown) {
        display.value = '0';
        isResultShown = false;
    }

    let actualVal = val;
    if (val === '×') actualVal = '*';
    if (val === '÷') actualVal = '/';

    if (display.value === '0' && actualVal !== '.') {
        display.value = actualVal;
    } else {
        display.value += actualVal;
    }
}

function clearDisplay() {
    let display = document.getElementById('display');
    if (display) {
        display.value = '0';
        isResultShown = false;
    }
}

function clearEntry() {
    clearDisplay();
}

function backspace() {
    let display = document.getElementById('display');
    if (!display) return;
    if (isResultShown) {
        clearDisplay();
        return;
    }
    display.value = display.value.slice(0, -1);
    if (display.value === '' || display.value === '-') {
        display.value = '0';
    }
}

function toggleSign() {
    let display = document.getElementById('display');
    if (!display || display.value === '0') return;
    if (display.value.startsWith('-')) {
        display.value = display.value.slice(1);
    } else {
        display.value = '-' + display.value;
    }
}

function applyMath(type) {
    let display = document.getElementById('display');
    if (!display) return;
    try {
        let val = parseFloat(display.value);
        if (isNaN(val)) return;

        let res = 0;
        if (type === 'reciprocal') {
            if (val === 0) {
                display.value = 'Error';
                isResultShown = true;
                return;
            }
            res = 1 / val;
        } else if (type === 'square') {
            res = Math.pow(val, 2);
        } else if (type === 'sqrt') {
            if (val < 0) {
                display.value = 'Error';
                isResultShown = true;
                return;
            }
            res = Math.sqrt(val);
        } else if (type === 'percent') {
            res = val / 100;
        }

        display.value = res;
        isResultShown = true;
    } catch (error) {
        display.value = 'Error';
        isResultShown = true;
        setTimeout(clearDisplay, 1500);
    }
}

function calculate() {
    let display = document.getElementById('display');
    if (!display) return;
    try {
        let expression = display.value.replace(/×/g, '*').replace(/÷/g, '/');
        let result = eval(expression);
        if (!isFinite(result)) {
            display.value = 'Error';
        } else {
            display.value = result;
        }
        isResultShown = true;
    } catch (error) {
        display.value = 'Error';
        isResultShown = true;
        setTimeout(clearDisplay, 1500);
    }
}