document.getElementById("forgotForm").addEventListener("submit", function (e) {
    e.preventDefault();

    
    const email = document.getElementById("forgotemail").value;
    const responseMessage = document.getElementById("responseMessage");

    let registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    const user = registeredUsers.find(user => user.email === email);

    if (user) {
       
        responseMessage.textContent = "Password reset link has been sent to your email!";
        responseMessage.style.color = "green";
        
       
    } else {
        responseMessage.textContent = "Email not found. Please check and try again.";
        responseMessage.style.color = "red";
    }

    document.getElementById("email").value = "";
});
