
window.onload = function () {
    const rememberUser = JSON.parse(localStorage.getItem("rememberUser"));
    if (rememberUser) {
        document.getElementById("loginUsername").value = rememberUser.username;
        document.getElementById("loginPassword").value = rememberUser.password;
        document.getElementById("rememberMe").checked = true;
    }
};

let users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent form submission

    // Retrieve login input values
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const rememberMe = document.getElementById("rememberMe").checked;

    // Validate login credentials
    const validUser = users.find(user => user.username === username && user.password === password);

    if (validUser) {
       // alert("Login Successful!");

        if (rememberMe) {
            // Save login details if "Remember Me" is checked
            localStorage.setItem("rememberUser", JSON.stringify({ username, password }));
        } else {
            // Remove remembered user if "Remember Me" is unchecked
            localStorage.removeItem("rememberUser");
        }

        // Redirect to the game page
        window.location.href = "game.html";
    } else {
        alert("Invalid Username or Password");
    }
});
