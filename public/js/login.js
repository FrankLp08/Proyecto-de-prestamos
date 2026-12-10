document.getElementById("formLogin").addEventListener("submit", async (e) => {
    e.preventDefault();
    const respuesta = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            usuario: document.getElementById("usuario").value,
            clave: document.getElementById("clave").value
        })
    });

    if (respuesta.ok) {
        sessionStorage.setItem("sesion", "activa");
        location.href = "panel.html";
    } else {
        document.getElementById("mensaje").textContent = "Usuario o contraseña incorrectos";
    }
});
