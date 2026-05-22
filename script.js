// 🔹 NAVIGATION FUNCTIONS
function goToLogin(){
    window.location.href = "login.html";
}

function openEventPage(){
    window.location.href = "event.html";
}

function openRegisterPage(){
    window.location.href = "register.html";
}

// 🔹 SEARCH FUNCTION
function searchEvent(){

    let searchText = document.getElementById("searchInput").value.toLowerCase();

    if(searchText === ""){
        alert("Please enter an event name");
    }
    else if(searchText.includes("hackathon")){
        window.location.href = "event.html";
    }
    else if(searchText.includes("music")){
        alert("Music event page coming soon!");
    }
    else{
        alert("No events found for: " + searchText);
    }
}

// 🔹 REGISTER USER (FIXED)
function registerUser(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let event = document.getElementById("event").value; // ✅ IMPORTANT

    if(name === "" || email === "" || phone === "" || event === ""){
        alert("Please fill all fields");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let userData = {
        name: name,
        email: email,
        phone: phone,
        event: event
    };

    users.push(userData);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    // OPTIONAL: clear form after submit
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("event").value = "";
}