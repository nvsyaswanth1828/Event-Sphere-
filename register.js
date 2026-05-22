function registerUser() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let event = document.getElementById("event").value;

    if (name === "" || email === "" || phone === "" || event === "") {
        alert("Please fill all fields");
        return;
    }

    // Get existing users or empty array
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Add new user
    let newUser = {
        name: name,
        email: email,
        phone: phone,
        event: event   // ✅ FIXED (was eventValue ❌)
    };

    users.push(newUser);

    // Save to localStorage
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful 🎉");

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("event").value = "";
}