const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const operators = ["+", "-", "*", "/"];

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "RESET") {
            display.value = "";
            adjustFontSize();

        } else if (value === "DEL") {
            display.value = display.value.slice(0, -1);
            adjustFontSize();

        } else if (value === "=") {
            try {
                display.value = eval(display.value);
                adjustFontSize();
            } catch {
                display.value = "Error";
                adjustFontSize();
            }
        } else if (value === ".") {
            // if the display is empty start with zero
            if (display.value === ""){
                display.value = "0.";
                adjustFontSize();
                return;
            }
            const parts = display.value.split(/[\+\-\*\/]/);

            if (parts[parts.length - 1].includes(".")) {
                return;
            }
            display.value += value;
            adjustFontSize();
        } else {
            const lastChar = display.value.slice(-1);
            // Prevent an operator as the first character
            if (operators.includes(value) && display.value === "") {
                return;
            }
            // Prevent two operators in a row
            if (operators.includes(value) && operators.includes(lastChar)) {
                return;
            }
            display.value += value;
            adjustFontSize();
        }
    });
});
const theme1 = document.getElementById("theme1");
const theme2 = document.getElementById("theme2");
const theme3 = document.getElementById("theme3");
const toggleCircle = document.getElementById("toggleCircle");

theme1.addEventListener("click", () => {
    document.body.classList.remove("theme-2", "theme-3");
    toggleCircle.style.left = "3px";
});
theme2.addEventListener("click", () => {
    document.body.classList.remove("theme-3");
    document.body.classList.add("theme-2");
    toggleCircle.style.left = "22px";
});
theme3.addEventListener("click", () => {
    document.body.classList.remove("theme-2");
    document.body.classList.add("theme-3");
    toggleCircle.style.left = "42px";
});

let currentTheme = 1;
toggleCircle.addEventListener("click", () => {
    currentTheme++;
    if (currentTheme > 3) {
        currentTheme = 1;
    }
    if (currentTheme === 1) {
        document.body.classList.remove("theme-2", "theme-3");
        toggleCircle.style.left = "3px";
    }
    if (currentTheme === 2) {
        document.body.classList.remove("theme-3");
        document.body.classList.add("theme-2");
        toggleCircle.style.left = "22px";
    }
    if (currentTheme === 3) {
        document.body.classList.remove("theme-2");
        document.body.classList.add("theme-3");
        toggleCircle.style.left = "42px";
    }
});
function handleThemeKey(event, themeNumber) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();

        if (themeNumber === 1) {
            theme1.click();
        } else if (themeNumber === 2) {
            theme2.click();
        } else if (themeNumber === 3) {
            theme3.click();
        }
    }
}
theme1.addEventListener("keydown", (event) => handleThemeKey(event, 1));
theme2.addEventListener("keydown", (event) => handleThemeKey(event, 2));
theme3.addEventListener("keydown", (event) => handleThemeKey(event, 3));

function adjustFontSize() {
    const length = display.value.length;
    if (length <= 10) {
        display.style.fontSize = "52px";
    } else if (length <= 15) {
        display.style.fontSize = "42px";
    } else if (length <= 20) {
        display.style.fontSize = "34px";
    } else {
        display.style.fontSize = "28px";
    }
}