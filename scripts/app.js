const form = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#senha");
const rememberInput = document.querySelector("#lembrar");
const passwordToggle = document.querySelector(".password-toggle");
const formMessage = document.querySelector("#form-message");
const submitButton = form.querySelector('button[type="submit"]');

const savedEmail = localStorage.getItem("savedEmail");

if (savedEmail) {
    emailInput.value = savedEmail;
    rememberInput.checked = true;
}

passwordToggle.addEventListener("click", () => {
    const isPasswordVisible = passwordInput.type === "text";

    passwordInput.type = isPasswordVisible ? "password" : "text";
    passwordToggle.textContent = isPasswordVisible ? "Mostrar" : "Ocultar";
    passwordToggle.setAttribute(
        "aria-label",
        isPasswordVisible ? "Mostrar senha" : "Ocultar senha"
    );
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();

    if (!isEmailValid || !isPasswordValid) {
        showFormMessage("Confira os campos destacados antes de entrar.", "error");
        focusFirstInvalidField();
        return;
    }

    const shouldRememberEmail = rememberInput.checked;

    saveRememberedEmail();
    showLoadingState();

    setTimeout(() => {
        submitButton.disabled = false;
        submitButton.textContent = "Entrar";
        showFormMessage("Login validado com sucesso!", "success");
        form.reset();
        passwordInput.type = "password";
        passwordToggle.textContent = "Mostrar";
        passwordToggle.setAttribute("aria-label", "Mostrar senha");

        if (shouldRememberEmail) {
            emailInput.value = localStorage.getItem("savedEmail") || "";
            rememberInput.checked = true;
        }
    }, 1200);
});

emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", validatePassword);

function validateEmail() {
    const email = emailInput.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!email) {
        setFieldError(emailInput, "Digite seu email.");
        return false;
    }

    if (!isValid) {
        setFieldError(emailInput, "Digite um email valido.");
        return false;
    }

    clearFieldError(emailInput);
    return true;
}

function validatePassword() {
    const password = passwordInput.value.trim();

    if (!password) {
        setFieldError(passwordInput, "Digite sua senha.");
        return false;
    }

    if (password.length < 6) {
        setFieldError(passwordInput, "A senha precisa ter pelo menos 6 caracteres.");
        return false;
    }

    clearFieldError(passwordInput);
    return true;
}

function setFieldError(input, message) {
    const group = input.closest(".input-group");
    const errorMessage = group.querySelector(".error-message");

    group.classList.add("is-invalid");
    errorMessage.textContent = message;
}

function clearFieldError(input) {
    const group = input.closest(".input-group");
    const errorMessage = group.querySelector(".error-message");

    group.classList.remove("is-invalid");
    errorMessage.textContent = "";
}

function focusFirstInvalidField() {
    const invalidField = document.querySelector(".input-group.is-invalid input");

    if (invalidField) {
        invalidField.focus();
    }
}

function saveRememberedEmail() {
    if (rememberInput.checked) {
        localStorage.setItem("savedEmail", emailInput.value.trim());
        return;
    }

    localStorage.removeItem("savedEmail");
}

function showLoadingState() {
    submitButton.disabled = true;
    submitButton.textContent = "Entrando...";
    showFormMessage("", "");
}

function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = "form-message";

    if (type) {
        formMessage.classList.add(`is-${type}`);
    }
}
