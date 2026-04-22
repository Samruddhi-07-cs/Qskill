function validateForm() {
    console.log("Function called"); // Debug

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("All fields are required!");
        return false;
    }

    if (!email.includes("@")) {
        alert("Invalid Email!");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters!");
        return false;
    }

    alert("Login Successful!");
    return true;
}