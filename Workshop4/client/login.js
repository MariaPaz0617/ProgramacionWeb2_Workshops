document.getElementById("loginForm")
.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        email: email.value,
        password: password.value
    };

    const response = await fetch("http://localhost:3000/auth/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const result = await response.json();

    if (result.token) {
        sessionStorage.setItem("token", result.token);
        alert("Login exitoso");
    } else {
        alert(result.message);
    }
});