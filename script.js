const myForm = document.getElementById("myForm");
const inputs = document.querySelectorAll("input");

// Error elements
const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

myForm.addEventListener("submit", (e) => {
    e.preventDefault(); // Stop page reload

    // Get values
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Clear previous error
    usernameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";

    let isValid = true;

    // Username validation
    if(username === "") {
        usernameError.textContent = "Username is required";
        isValid = false;
    }

    // Email validation
    if(email === "") {
        emailError.textContent = "Email is required";
        isValid = false;
    } else if(!email.includes("@gmail.com")) {
        emailError.textContent = "Enter a valid email";
        isValid = false;
    }

    // Password validation
    if(password.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters";
        isValid = false;
    }

    // If everything is valid
    if(isValid) {
        alert("Form Submitted Successfully ✅")
    }
});


// Clear error
inputs.forEach((input) => {
    input.addEventListener("input", () => {
        usernameError.textContent  = "";
        emailError.textContent  = "";
        passwordError.textContent  = "";
    })
});