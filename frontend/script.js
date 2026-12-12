
const API_URL = "http://localhost:8080/api/foods";

// Load all available food
async function loadFoods() {
    const foodList = document.getElementById("foodList");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch food");
        }

        const foods = await response.json();

        if (foods.length === 0) {
            foodList.innerHTML = "<p>No food available right now.</p>";
            return;
        }

        foodList.innerHTML = foods.map(food => `
            <div class="food-card">
                <h3>${escapeHTML(food.foodName)}</h3>
                <p>${escapeHTML(food.description || "No description")}</p>
                <p><strong>Quantity:</strong> ${escapeHTML(food.quantity)}</p>
                <p><strong>Location:</strong> ${escapeHTML(food.location)}</p>
                <p><strong>Expiry:</strong> ${escapeHTML(food.expiryDate)}</p>
                <span class="food-status">${escapeHTML(food.status || "AVAILABLE")}</span>

                <button class="request-btn" data-food-id="${food.id}">
                  Request Food
               </button>

            </div>
        `).join("");

    } catch (error) {
        foodList.innerHTML =
            "<p>Unable to load food. Please check whether the backend is running.</p>";

        console.error(error);
    }
}

// Safely display text received from the API
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Load food when page opens
document.addEventListener("DOMContentLoaded", loadFoods);

// Search food by name or location
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", async function () {
    const foodName = document.getElementById("searchInput").value.trim();
    const location = document.getElementById("locationInput").value.trim();

    const foodList = document.getElementById("foodList");

    let url = API_URL;

    if (foodName) {
        url = `${API_URL}/search?name=${encodeURIComponent(foodName)}`;
    } else if (location) {
        url = `${API_URL}/location?location=${encodeURIComponent(location)}`;
    }

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Search failed");
        }

        const foods = await response.json();

        if (foods.length === 0) {
            foodList.innerHTML = "<p>No matching food found.</p>";
            return;
        }

        foodList.innerHTML = foods.map(food => `
            <div class="food-card">
                <h3>${escapeHTML(food.foodName)}</h3>
                <p>${escapeHTML(food.description || "No description")}</p>
                <p><strong>Quantity:</strong> ${escapeHTML(food.quantity)}</p>
                <p><strong>Location:</strong> ${escapeHTML(food.location)}</p>
                <p><strong>Expiry:</strong> ${escapeHTML(food.expiryDate)}</p>
                <span class="food-status">${escapeHTML(food.status || "AVAILABLE")}</span>
            </div>
        `).join("");

    } catch (error) {
        foodList.innerHTML = "<p>Unable to search food. Check backend connection.</p>";
        console.error(error);
    }
});
// Send food request
document.getElementById("foodList").addEventListener("click", async function (event) {

    if (!event.target.classList.contains("request-btn")) {
        return;
    }

    const foodId = event.target.dataset.foodId;
    const receiverId = prompt("Enter your User ID:");

    if (!receiverId) {
        alert("User ID is required!");
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/requests", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                foodId: Number(foodId),
                receiverId: Number(receiverId)
            })
        });

       const result = await response.text();
        if (response.ok) {
            alert("Food request sent successfully!");
        } else {
            alert("Request failed: " + result);
        }

    } catch (error) {
        alert("Unable to send request. Check backend connection.");
        console.error(error);
    }
});
// Load receiver's food requests
async function loadMyRequests() {
    const requestList = document.getElementById("requestList");
    const receiverId = prompt("Enter your User ID to view requests:");

    if (!receiverId) {
        requestList.innerHTML = "<p>User ID is required to view requests.</p>";
        return;
    }

    try {
        const response = await fetch(
            `http://localhost:8080/api/requests/receiver/${encodeURIComponent(receiverId)}`
        );

        if (!response.ok) {
            throw new Error("Failed to load requests");
        }

        const requests = await response.json();

        if (requests.length === 0) {
            requestList.innerHTML = "<p>No requests found.</p>";
            return;
        }

        requestList.innerHTML = requests.map(request => `
            <div class="request-card">
                <h3>Food Request #${request.id}</h3>
                <p><strong>Food ID:</strong> ${request.foodId}</p>
                <p><strong>Status:</strong> ${escapeHTML(request.status)}</p>
                <p><strong>Request Date:</strong> ${escapeHTML(request.requestDate || "Not available")}</p>
            </div>
        `).join("");

    } catch (error) {
        requestList.innerHTML = "<p>Unable to load requests. Check backend connection.</p>";
        console.error(error);
    }
}

// Add food to database
const foodForm = document.getElementById("foodForm");

foodForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const foodData = {
        donorId: Number(localStorage.getItem("userId")),
        foodName: document.getElementById("foodName").value.trim(),
        description: document.getElementById("foodDescription").value.trim(),
        quantity: document.getElementById("foodQuantity").value.trim(),
        location: document.getElementById("foodLocation").value.trim(),
        expiryDate: document.getElementById("foodExpiry").value
    };

    const foodMessage = document.getElementById("foodMessage");
     // Form validation
if (!foodData.foodName || !foodData.description ||
    !foodData.quantity || !foodData.location ||
    !foodData.expiryDate) {

    foodMessage.textContent = "Please fill all fields!";
    foodMessage.style.color = "red";
    return;
}

if (Number(foodData.quantity) <= 0 ||
    isNaN(Number(foodData.quantity))) {

    foodMessage.textContent = "Please enter a valid quantity!";
    foodMessage.style.color = "red";
    return;
}

const today = new Date().toISOString().split("T")[0];

if (foodData.expiryDate < today) {
    foodMessage.textContent = "Expiry date cannot be in the past!";
    foodMessage.style.color = "red";
    return;
}
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(foodData)
        });

        if (!response.ok) {
            throw new Error("Food donation failed");
        }

        foodMessage.textContent = "Food donated successfully!";
        foodMessage.style.color = "green";

        foodForm.reset();

        loadFoods();

    } catch (error) {
        foodMessage.textContent = "Unable to donate food. Check backend connection.";
        foodMessage.style.color = "red";
        console.error(error);
    }
});

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const loginMessage = document.getElementById("loginMessage");
       if (!email || !password) {
    loginMessage.textContent = "Please enter email and password!";
    loginMessage.style.color = "red";
    return;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email)) {
    loginMessage.textContent = "Please enter a valid email address!";
    loginMessage.style.color = "red";
    return;
}

if (password.length < 6) {
    loginMessage.textContent = "Password must be at least 6 characters!";
    loginMessage.style.color = "red";
    return;
}
    try {
        const response = await fetch("http://localhost:8080/api/users/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

       const result = await response.json();
        if (response.ok) {
            localStorage.setItem("userId", result.id);
            localStorage.setItem("userName", result.name);
            localStorage.setItem("userEmail", result.email);
            loginMessage.textContent = "Login successful!";
            loginMessage.style.color = "green";
             setTimeout(() => {
        window.location.href = "./dashboard.html";
    }, 1000);
        } else {
            loginMessage.textContent = result || "Invalid email or password.";
            loginMessage.style.color = "red";
        }

    } catch (error) {
        loginMessage.textContent = "Unable to connect to server.";
        loginMessage.style.color = "red";
        console.error(error);
    }
});

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const userData = {
        name: document.getElementById("registerName").value.trim(),
        email: document.getElementById("registerEmail").value.trim(),
        password: document.getElementById("registerPassword").value,
        phone: document.getElementById("registerPhone").value.trim()
    };

    const registerMessage = document.getElementById("registerMessage");
    if (!userData.name || !userData.email ||
    !userData.password || !userData.phone) {

    registerMessage.textContent = "Please fill all fields!";
    registerMessage.style.color = "red";
    return;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(userData.email)) {
    registerMessage.textContent = "Please enter a valid email!";
    registerMessage.style.color = "red";
    return;
}

if (userData.password.length < 6) {
    registerMessage.textContent = "Password must be at least 6 characters!";
    registerMessage.style.color = "red";
    return;
}

if (!/^[0-9]{10}$/.test(userData.phone)) {
    registerMessage.textContent = "Phone number must be exactly 10 digits!";
    registerMessage.style.color = "red";
    return;
}
    try {
        const response = await fetch("http://localhost:8080/api/users/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        const result = await response.text();

        if (response.ok) {
            registerMessage.textContent = "Registration successful!";
            registerMessage.style.color = "green";
            registerForm.reset();
        } else {
            registerMessage.textContent = result || "Registration failed.";
            registerMessage.style.color = "red";
        }

    } catch (error) {
        registerMessage.textContent = "Unable to connect to server.";
        registerMessage.style.color = "red";
        console.error(error);
    }
});
