const inputValue = document.getElementById('user-input');

let Eval = "";

document.querySelectorAll('.numbers').forEach(function (item) {
    item.addEventListener('click', function (e) {
        if (inputValue.innerText === 'NaN' || inputValue.innerText === 'Error') {
            inputValue.innerText = "";
            Eval = "";
        }
        if (inputValue.innerText === '0') {
            inputValue.innerText = "";
        }
        Eval += e.target.innerHTML.trim();
        inputValue.innerText += e.target.innerHTML.trim();
    });
});

document.querySelectorAll('.operations').forEach(function (item) {
    item.addEventListener('click', function (e) {
        const lastValue = inputValue.innerText.slice(-1);

        if (e.target.value === '=') {
            if (isNaN(lastValue)) {
                lastValue==='%' ? inputValue.innerText = eval(Eval) :inputValue.innerText = "Error";
            } else {
                try {
                    inputValue.innerText = eval(Eval);
                    Eval = inputValue.innerText; 
                } catch {
                    inputValue.innerText = "Error";
                }
            }
        } else if (['+', '-', '/', '*'].includes(e.target.value)) {
            if (!isNaN(lastValue)) {
                inputValue.innerText += e.target.innerHTML;
                Eval += e.target.value;
            }
        } else if (e.target.value === 'DEL') {
            if (inputValue.innerText.length === 1) {
                inputValue.innerText = "0";
                Eval = "";
            } else {
                inputValue.innerText = inputValue.innerText.slice(0, -1);
                Eval = Eval.slice(0, -1);
            }
        } else if (e.target.value === 'AC') {
            inputValue.innerText = "0";
            Eval = "";
        } else if (e.target.value === '%') {
            if (!isNaN(lastValue)) {
                const lastNumberMatch = Eval.match(/(\d+(\.\d+)?)(?!.*[\d.])/); 
                if (lastNumberMatch) {
                    const lastNumber = lastNumberMatch[0];
                    const percentageValue = `(${lastNumber} * 0.01)`;
                    Eval = Eval.replace(new RegExp(`${lastNumber}$`), percentageValue); 
                    inputValue.innerText += '%'; 
                }
            }
        }
    });
});
