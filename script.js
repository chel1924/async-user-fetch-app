const userContainer = document.getElementById("user-container");

async function fetchUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        const users = await response.json();

        displayUsers(users);

    } catch (error) {
        userContainer.innerHTML = `<p class="error">Error fetching data: ${error.message}</p>`;
        console.error("Fetch error:", error);
    }
}

function displayUsers(users) {
    users.forEach(user => {
        const userDiv = document.createElement("div");
        userDiv.classList.add("user");

        userDiv.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>City:</strong> ${user.address.city}</p>
        `;

        userContainer.appendChild(userDiv);
    });
}
                                                                                                    
fetchUsers();