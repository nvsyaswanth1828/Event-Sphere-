let editIndex = null;
let deleteIndex = null;

// ➕ ADD MODAL
function openAddModal() {
    document.getElementById("addModal").style.display = "flex";
}

function closeAddModal() {
    document.getElementById("addModal").style.display = "none";

    document.getElementById("addName").value = "";
    document.getElementById("addEmail").value = "";
    document.getElementById("addPhone").value = "";
    document.getElementById("addEvent").value = "";
}


// ➕ ADD USER
function addUser() {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let name = document.getElementById("addName").value.trim();
    let email = document.getElementById("addEmail").value.trim();
    let phone = document.getElementById("addPhone").value.trim();
    let event = document.getElementById("addEvent").value;

    if (!name || !email || !phone || !event) {
        showToast("Please fill all fields", "error");
        return;
    }

    users.push({ name, email, phone, event });

    localStorage.setItem("users", JSON.stringify(users));

    showToast("User added successfully 🎉");

    closeAddModal();
    loadUsers();
}


// 🚀 LOAD USERS (🔥 UPDATED)
function loadUsers() {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // ✅ Total Users
    document.getElementById("totalUsers").innerText = users.length;

    // ✅ Total Events (dynamic)
    let events = [...new Set(users.map(u => u.event))];
    let eventCard = document.querySelector(".dashboard-card:nth-child(1) p");
    if (eventCard) eventCard.innerText = events.length;

    // ✅ Revenue (₹500 per user)
    let revenue = users.length * 500;
    let revenueCard = document.querySelector(".dashboard-card:nth-child(3) p");
    if (revenueCard) revenueCard.innerText = "₹" + revenue;

    // ✅ Render UI
    renderUsers(users);
    renderTable(users);

    // ✅ Load Chart
    if (typeof loadChart === "function") {
        loadChart();
    }
}


// 🧾 RENDER USER CARDS
function renderUsers(users) {

    let list = document.getElementById("userList");
    if (!list) return;

    list.innerHTML = "";

    users.forEach((user, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
        <div class="user-card">
            <div class="user-details">
                <h3>${user.name}</h3>
                <p>📧 ${user.email}</p>
                <p>📱 ${user.phone}</p>
                <p>🎯 ${user.event}</p>
            </div>

            <div class="user-actions">
                <button onclick="openEditModal(${index})">Edit</button>
                <button onclick="deleteUser(${index})">Delete</button>
            </div>
        </div>
        `;

        list.appendChild(li);
    });
}


// 📊 RENDER TABLE
function renderTable(users) {

    let table = document.getElementById("userTableBody");
    if (!table) return;

    table.innerHTML = "";

    users.forEach(user => {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${user.event}</td>
        `;

        table.appendChild(row);
    });
}


// 🔍 SEARCH
function searchUsers() {

    let input = document.getElementById("searchBox").value.toLowerCase();
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let filtered = users.filter(user =>
        user.name.toLowerCase().includes(input) ||
        user.email.toLowerCase().includes(input) ||
        user.phone.includes(input) ||
        user.event.toLowerCase().includes(input)
    );

    renderUsers(filtered);
    renderTable(filtered);
}


// 🎯 FILTER
function filterUsers(eventType) {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (eventType === "all") {
        renderUsers(users);
        renderTable(users);
        return;
    }

    let filtered = users.filter(user => user.event === eventType);

    renderUsers(filtered);
    renderTable(filtered);
}


// ❌ DELETE USER
function deleteUser(index) {
    deleteIndex = index;
    document.getElementById("deleteModal").style.display = "flex";
}


// ✅ CONFIRM DELETE
function confirmDelete() {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (deleteIndex !== null) {
        users.splice(deleteIndex, 1);
        localStorage.setItem("users", JSON.stringify(users));

        showToast("User deleted 🗑️");
        loadUsers();
    }

    closeDeleteModal();
}


// ❌ CLOSE DELETE
function closeDeleteModal() {
    document.getElementById("deleteModal").style.display = "none";
    deleteIndex = null;
}


// ✏️ OPEN EDIT
function openEditModal(index) {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    editIndex = index;

    document.getElementById("editName").value = users[index].name;
    document.getElementById("editEmail").value = users[index].email;
    document.getElementById("editPhone").value = users[index].phone;

    document.getElementById("editModal").style.display = "flex";
}


// ❌ CLOSE EDIT
function closeModal() {
    document.getElementById("editModal").style.display = "none";
}


// 💾 SAVE EDIT
function saveUser() {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let name = document.getElementById("editName").value.trim();
    let email = document.getElementById("editEmail").value.trim();
    let phone = document.getElementById("editPhone").value.trim();

    if (editIndex === null) {
        showToast("No user selected", "error");
        return;
    }

    if (!name || !email || !phone) {
        showToast("Please fill all fields", "error");
        return;
    }

    users[editIndex] = {
        name,
        email,
        phone,
        event: users[editIndex].event
    };

    localStorage.setItem("users", JSON.stringify(users));

    showToast("User updated ✅");

    closeModal();
    loadUsers();

    editIndex = null;
}


// 📥 EXPORT CSV
function exportData() {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.length === 0) {
        showToast("No data to export", "error");
        return;
    }

    let csv = "Name,Email,Phone,Event\n";

    users.forEach(user => {
        csv += `${user.name},${user.email},${user.phone},${user.event}\n`;
    });

    let blob = new Blob([csv], { type: "text/csv" });
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "users.csv";
    a.click();

    URL.revokeObjectURL(url);

    showToast("CSV downloaded 📥");
}


// 🌙 DARK MODE
function toggleDarkMode() {
    document.body.classList.toggle("dark");
    localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}


// 🔐 LOGOUT
function logout() {
    localStorage.setItem("isLoggedIn", "false");
    window.location.href = "login.html";
}


// 🚀 ON LOAD
window.onload = function () {

    loadUsers();

    // Load Dark Mode
    if (localStorage.getItem("darkMode") === "true") {
        document.body.classList.add("dark");
    }
};