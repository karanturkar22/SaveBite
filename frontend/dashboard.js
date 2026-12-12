const loggedInUser = localStorage.getItem("userId");
const userName = localStorage.getItem("userName");

document.getElementById("welcomeMessage").textContent =
    "Welcome, " + (userName || "User") + "!";
if (!loggedInUser) {
    alert("Please login first!");
    window.location.href = "./index.html";
}
const API_URL = "http://localhost:8080/api/foods";
const REQUEST_API = "http://localhost:8080/api/requests";

// Get donor ID
const donorId = localStorage.getItem("userId");

// View all food donations

document.getElementById("viewDonationsBtn")
    .addEventListener("click", async function () {

        if (!donorId) {
            alert("User ID is required!");
            return;
        }

        const donationList = document.getElementById("donationList");

        try {
            const response = await fetch(
    `${API_URL}/donor/${donorId}`
);

            if (!response.ok) {
                throw new Error("Unable to load donations");
            }

            const foods = await response.json();

            if (foods.length === 0) {
                donationList.innerHTML = "<p>No food items available.</p>";
                return;
            }

            donationList.innerHTML = foods.map(food => `
                <div class="food-card">
                    <p><strong>Donation ID:</strong> ${food.id}</p>
                    <h3>${escapeHTML(food.foodName)}</h3>
                    <p><strong>Description:</strong> ${escapeHTML(food.description || "")}</p>
                    <p><strong>Quantity:</strong> ${escapeHTML(food.quantity || "")}</p>
                    <p><strong>Location:</strong> ${escapeHTML(food.location || "")}</p>
                    <p><strong>Expiry:</strong> ${escapeHTML(food.expiryDate || "")}</p>
                    <p><strong>Status:</strong> ${escapeHTML(food.status || "AVAILABLE")}</p>
                    <button class="edit-food-btn" data-id="${food.id}">
    Edit Donation
</button>
                    <button class="delete-food-btn" data-id="${food.id}">
    Delete Donation
</button>
                </div>
            `).join("");

        } catch (error) {
            alert("Unable to connect to backend.");
            console.error(error);
        }
    });
document.getElementById("donationList")
    .addEventListener("click", async function (event) {
if (event.target.classList.contains("edit-food-btn")) {

    const foodId = event.target.dataset.id;

    const newFoodName = prompt("Enter new food name:");
    if (!newFoodName || !newFoodName.trim()) return;

    const newDescription = prompt("Enter new description:");
    const newQuantity = prompt("Enter new quantity:");
    const newLocation = prompt("Enter new location:");
    const newExpiryDate = prompt("Enter new expiry date (YYYY-MM-DD):");

    try {
        const getResponse = await fetch(`${API_URL}/${foodId}`);
        const food = await getResponse.json();

        const response = await fetch(`${API_URL}/${foodId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ...food,
                foodName: newFoodName.trim(),
                description: newDescription,
                quantity: newQuantity,
                location: newLocation,
                expiryDate: newExpiryDate
            })
        });

        if (!response.ok) {
            throw new Error("Update failed");
        }

        alert("Donation updated successfully!");
        document.getElementById("viewDonationsBtn").click();

    } catch (error) {
        alert("Unable to update donation.");
        console.error(error);
    }
}
        if (event.target.classList.contains("delete-food-btn")) {

            const foodId = event.target.dataset.id;

            if (!confirm("Are you sure you want to delete this donation?")) {
                return;
            }

            try {
                const response = await fetch(`${API_URL}/${foodId}`, {
                    method: "DELETE"
                });

                if (!response.ok) {
                    throw new Error("Delete failed");
                }

                alert("Donation deleted successfully!");

                document.getElementById("viewDonationsBtn").click();

            } catch (error) {
                alert("Unable to delete donation.");
                console.error(error);
            }
        }
    });
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}



document.getElementById("viewRequestsBtn")
    .addEventListener("click", async function () {

document.getElementById("requestList")
    .addEventListener("click", async function (event) {

        const button = event.target;

        if (!button.classList.contains("approve-btn") &&
            !button.classList.contains("reject-btn")) {
            return;
        }

        const requestId = button.dataset.id;

        const status = button.classList.contains("approve-btn")
            ? "APPROVED"
            : "REJECTED";

        try {
            const response = await fetch(
                `http://localhost:8080/api/requests/${requestId}/status?status=${status}`,
                {
                    method: "PUT"
                }
            );

            if (!response.ok) {
                throw new Error("Unable to update request");
            }

            alert("Request " + status + " successfully!");

            document.getElementById("viewRequestsBtn").click();

        } catch (error) {
            alert("Unable to update request.");
            console.error(error);
        }
    });

        if (!donorId) {
            alert("User ID is required!");
            return;
        }

        const requestList = document.getElementById("requestList");

        try {
            const response = await fetch(
                "http://localhost:8080/api/requests"
            );

            if (!response.ok) {
                throw new Error("Unable to load requests");
            }

            const requests = await response.json();

            if (requests.length === 0) {
                requestList.innerHTML = "<p>No food requests available.</p>";
                return;
            }

            requestList.innerHTML = requests.map(request => `
                <div class="food-card">
                    <h3>Request #${request.id}</h3>
                    <p><strong>Food ID:</strong> ${request.foodId}</p>
                    <p><strong>Receiver ID:</strong> ${request.receiverId}</p>
                    <p><strong>Status:</strong> ${escapeHTML(request.status || "PENDING")}</p>
                    <div>
    <button class="approve-btn" data-id="${request.id}">
        Approve
    </button>

    <button class="reject-btn" data-id="${request.id}">
        Reject
    </button>
</div>
                    <p><strong>Request Date:</strong> ${escapeHTML(request.requestDate || "N/A")}</p>
                </div>
            `).join("");

        } catch (error) {
            alert("Unable to connect to backend.");
            console.error(error);
        }
    });

document.getElementById("logoutBtn")
    .addEventListener("click", function () {

        localStorage.removeItem("userId");
        localStorage.removeItem("userName");
        localStorage.removeItem("userEmail");

        alert("Logged out successfully!");

        window.location.href = "./index.html";
    });
async function loadDashboardStats() {
    try {
        const foodResponse = await fetch(`${API_URL}/donor/${donorId}`);
        const foods = await foodResponse.json();

        const requestResponse = await fetch(REQUEST_API);
        const requests = await requestResponse.json();

        document.getElementById("totalDonations").textContent = foods.length;

        document.getElementById("totalRequests").textContent = requests.length;

        const approved = requests.filter(
            request => request.status === "APPROVED"
        );

        document.getElementById("approvedRequests").textContent = approved.length;

    } catch (error) {
        console.error("Dashboard statistics error:", error);
    }
}

loadDashboardStats();