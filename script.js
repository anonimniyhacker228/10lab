const lengthInput = document.getElementById("lengthInput");
const lowercaseCheckbox = document.getElementById("lowercaseCheckbox");
const uppercaseCheckbox = document.getElementById("uppercaseCheckbox");
const digitsCheckbox = document.getElementById("digitsCheckbox");
const specialCheckbox = document.getElementById("specialCheckbox");
const generateButton = document.getElementById("generateButton");
const resultText = document.getElementById("resultText");
const resultLength = document.getElementById("resultLength");
const message = document.getElementById("message");
const copyButton = document.getElementById("copyButton");

let currentResult = "";

function generateSymbols() {
    const length = Number(lengthInput.value);

    if (!Number.isInteger(length) || length < 4 || length > 32) {
        currentResult = "";
        resultText.textContent = "Нет результата";
        resultLength.textContent = "Длина: —";
        message.textContent = "Ошибка: укажите целое число от 4 до 32.";
        copyButton.disabled = true;
        return;
    }

    let characters = "";

    if (lowercaseCheckbox.checked) {
        characters += "abcdefghijklmnopqrstuvwxyz";
    }

    if (uppercaseCheckbox.checked) {
        characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }

    if (digitsCheckbox.checked) {
        characters += "0123456789";
    }

    if (specialCheckbox.checked) {
        characters += "!@#$%&*?";
    }

    if (characters === "") {
        currentResult = "";
        resultText.textContent = "Нет результата";
        resultLength.textContent = "Длина: —";
        message.textContent = "Ошибка: выберите хотя бы одну группу символов.";
        copyButton.disabled = true;
        return;
    }

    let result = "";

    for (let i = 0; i < length; i++) {
        const index = Math.floor(Math.random() * characters.length);
        const symbol = characters[index];
        result += symbol;
    }

    currentResult = result;
    resultText.textContent = result;
    resultLength.textContent = "Длина: " + result.length + " символов";
    message.textContent = "Готово! Можно скопировать результат.";
    copyButton.disabled = false;

    console.log("Длина результата:", length, "Доступно символов:", characters.length);
}

function copyResult() {
    if (currentResult === "") {
        return;
    }

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(currentResult)
            .then(function () {
                message.textContent = "Скопировано.";
            })
            .catch(function () {
                message.textContent = "Не удалось скопировать. Выделите строку вручную.";
            });
    } else {
        message.textContent = "Для копирования откройте страницу через Live Server.";
    }
}

generateButton.addEventListener("click", generateSymbols);
copyButton.addEventListener("click", copyResult);
