document.addEventListener('click', function (event) {
    if (event.target.tagName === 'BUTTON') {
        let text = event.target.innerText;

        if (!isNaN(text) || text === '.') {
            appendValue(text);
        } else if (text === 'C') {
            clearDisplay();
        } else if (text === 'CE') {
            clearEntry();
        } else if (text === '⌫' || text === '←') {
            backspace();
        } else if (text === '=') {
            calculate();
        } else if (text === '+') {
            appendValue('+');
        } else if (text === '-') {
            appendValue('-');
        } else if (text === '×') {
            appendValue('×');
        } else if (text === '÷') {
            appendValue('÷');
        } else if (text === '%') {
            applyMath('percent');
        } else if (text === '1/x') {
            applyMath('reciprocal');
        } else if (text === 'x²') {
            applyMath('square');
        } else if (text === '²√x' || text === '√x') {
            applyMath('sqrt');
        } else if (text === '+/-') {
            toggleSign();
        }
    }
});

function InitializeCalculator() {
    var controlRoot = document.getElementById('controlAddIn');
    if (!controlRoot) return;

    controlRoot.innerHTML = `
        <div class="calculator">
            <input type="text" id="display" readonly value="0">
            <div class="keys">
                <!-- 第一行 -->
                <button class="operator">%</button>
                <button class="clear">CE</button>
                <button class="clear">C</button>
                <button class="operator">&larr;</button>
                
                <!-- 第二行 -->
                <button class="operator">1/x</button>
                <button class="operator">x²</button>
                <button class="operator">&sup2;&radic;x</button>
                <button class="operator">&divide;</button>
                
                <!-- 第三行 -->
                <button>7</button>
                <button>8</button>
                <button>9</button>
                <button class="operator">&times;</button>
                
                <!-- 第四行 -->
                <button>4</button>
                <button>5</button>
                <button>6</button>
                <button class="operator">-</button>
                
                <!-- 第五行 & 第六行合并排布 -->
                <button>1</button>
                <button>2</button>
                <button>3</button>
                <button class="operator">+</button>
                
                <button>+/-</button>
                <button>0</button>
                <button>.</button>
                <button class="equal">=</button>
            </div>
        </div>
    `;
}

InitializeCalculator();