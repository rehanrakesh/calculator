const result = document.getElementById("result");
const themeSwitch = document.getElementById("theme-switch");

function appendValue(val) {
    if (val === "+/-") {
        result.value = result.value ? String(-parseFloat(result.value)) : "";
    } else {
        result.value += val;
    }
}

function clearResult() {
    result.value = "";
}

function calculateResult() {
    try {
        result.value = eval(result.value);
    } catch {
        result.value = "Error";
    }
}

// Theme toggle
themeSwitch.addEventListener("change", () => {
    document.body.classList.toggle("dark", themeSwitch.checked);
});
