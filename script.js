const passwordInput = document.getElementById("password");
const strengthText = document.getElementById("strength");
const bar = document.getElementById("bar");
const toggle = document.getElementById("toggle");

// Show / Hide password
toggle.addEventListener("click", () => {
    passwordInput.type =
        passwordInput.type === "password" ? "text" : "password";
});

// Password strength logic
passwordInput.addEventListener("input", () => {
    const password = passwordInput.value;

    let strength = "Weak";
    let color = "red";
    let width = "30%";
    let message = "Weak password";

    const hasUpperCase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*]/.test(password);

    if (password.length > 8 && hasUpperCase && hasNumber && hasSpecial) {
        strength = "Strong";
        color = "#00ff9f";
        width = "100%";
        message = "Strong password 🔥";
    }
    else if (password.length >= 6 && (hasUpperCase || hasNumber)) {
        strength = "Medium";
        color = "orange";
        width = "60%";
        message = "Medium strength 👍";
    }

    bar.style.width = width;
    bar.style.background = color;
    strengthText.textContent = message;
});
