const display = document.getElementById("display");

const buttons = document.querySelectorAll(".btn");
const equalsBtn = document.getElementById("equals");
const clearBtn = document.getElementById("clear");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        display.value += button.textContent;
    });
});

equalsBtn.addEventListener("click", () => {
    try {
        let result = eval(display.value);

        if (result === undefined || isNaN(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }
    } catch (error) {
        display.value = "Error";
    }
});

clearBtn.addEventListener("click", () => {
    display.value = "";
});