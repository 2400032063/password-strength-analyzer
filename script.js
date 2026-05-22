function checkPassword() {

    let password =
        document.getElementById("password").value;

    let result =
        document.getElementById("result");

    let suggestions =
        document.getElementById("suggestions");

    suggestions.innerHTML = "";

    let strength = 0;

    // Length Check
    if(password.length >= 8) {
        strength++;
    }
    else {
        suggestions.innerHTML +=
        "<li>Password should be at least 8 characters</li>";
    }

    // Uppercase Check
    if(/[A-Z]/.test(password)) {
        strength++;
    }
    else {
        suggestions.innerHTML +=
        "<li>Add an uppercase letter</li>";
    }

    // Number Check
    if(/[0-9]/.test(password)) {
        strength++;
    }
    else {
        suggestions.innerHTML +=
        "<li>Add a number</li>";
    }

    // Special Character Check
    if(/[!@#$%^&*]/.test(password)) {
        strength++;
    }
    else {
        suggestions.innerHTML +=
        "<li>Add a special character</li>";
    }

    // Strength Result
    if(strength <= 1) {

        result.innerHTML = "Weak Password";

        result.style.color = "red";
    }

    else if(strength == 2 || strength == 3) {

        result.innerHTML = "Medium Password";

        result.style.color = "orange";
    }

    else {

        result.innerHTML = "Strong Password";

        result.style.color = "green";
    }
}
function showPassword() {

    let password =
        document.getElementById("password");

    if(password.type === "password") {
        password.type = "text";
    }
    else {
        password.type = "password";
    }
}