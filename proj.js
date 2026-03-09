
let users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    // Retrieve form values
    const username = document.getElementById("registerUsername").value.trim();
    const email=document.getElementById("registeremail").value.trim();
    const password = document.getElementById("registerPassword").value.trim();
    const repeatPassword = document.getElementById("repeatPassword").value.trim();

    
    if (!username ||!email || !password || !repeatPassword) {
        alert("All fields are required. Please fill them out.");
        return;
    }

    if (password !== repeatPassword) {
        alert("Passwords do not match. Please try again.");
        return;
    }

    const userExists = users.some(user => user.username === username);
    if (userExists) {
        alert("Username is already taken. Please choose another.");
        return;
    }

    const newUser = { username,email, password };
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful! You can now login.");
    window.location.href = "index.html";
});
