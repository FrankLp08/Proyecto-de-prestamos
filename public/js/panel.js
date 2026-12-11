if (sessionStorage.getItem("sesion") !== "activa") location.replace("index.html");

const pestanas = document.querySelectorAll("[data-seccion]");

function mostrar(id) {
    pestanas.forEach(p => {
        const activa = p.dataset.seccion === id;
        p.classList.toggle("activa", activa);
        document.getElementById(p.dataset.seccion).hidden = !activa;
    });
}

pestanas.forEach(p => p.addEventListener("click", () => mostrar(p.dataset.seccion)));
mostrar("quienes");

document.getElementById("cerrar").addEventListener("click", () => {
    sessionStorage.removeItem("sesion");
    location.href = "index.html";
});

// Borra al instante todo lo que no sea letra en el nombre
document.getElementById("nombre").addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, "");
});

document.getElementById("formCliente").addEventListener("submit", async (e) => {
    e.preventDefault();
    const valor = id => document.getElementById(id).value.trim();
    const resultado = document.getElementById("resultado");

    const respuesta = await fetch("/clientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            nombre: valor("nombre"),
            fecha: valor("fecha"),
            profesion: valor("profesion"),
            sueldos: ["sueldo1", "sueldo2", "sueldo3"].map(id => Number(valor(id)))
        })
    });
    const datos = await respuesta.json();

    if (!respuesta.ok) {
        resultado.className = "rechazado";
        resultado.textContent = datos.error;
        return;
    }

    const promedio = Math.round(datos.promedio).toLocaleString("es-CO");
    resultado.className = datos.estado.toLowerCase();
    resultado.textContent = `Cliente #${datos.numero} guardado. Promedio: $${promedio}. Préstamo ${datos.estado}.`;
    e.target.reset();
});