function loginUser() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // simple login check
    if (email === "admin@gmail.com" && password === "1234") {

        localStorage.setItem("isLoggedIn", "true");

        alert("Login successful");

        window.location.href = "dashboard.html";

    } else {
        alert("Invalid email or password");
    }
}