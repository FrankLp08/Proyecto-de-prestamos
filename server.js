const express = require("express");
const path = require("path");
const { calcularPromedio, evaluarPrestamo, nombreValido, esMayorDeEdad } = require("./logica/prestamo");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Los 4 vectores: la misma posición corresponde al mismo cliente
const nombres = [];
const fechas = [];
const profesiones = [];
const salarios = [];

app.get("/", (req, res) => res.redirect("/html/index.html"));

app.post("/login", (req, res) => {
    const { usuario, clave } = req.body;
    if (usuario === "Admin1" && clave === "Empresa1") return res.json({ ok: true });
    res.status(401).json({ ok: false });
});

app.post("/clientes", (req, res) => {
    const { nombre, fecha, profesion, sueldos } = req.body;
    const sueldosValidos = Array.isArray(sueldos) && sueldos.length === 3 &&
        sueldos.every(s => Number.isFinite(s) && s > 0);

    if (!nombre || !fecha || !profesion || !sueldosValidos) {
        return res.status(400).json({ error: "Datos incompletos o inválidos" });
    }

    if (!nombreValido(nombre)) {
        return res.status(400).json({ error: "El nombre solo puede tener letras" });
    }
    if (!esMayorDeEdad(fecha)) {
        return res.status(400).json({ error: "Debe ser mayor de edad (18 años)" });
    }

    nombres.push(nombre);
    fechas.push(fecha);
    profesiones.push(profesion);
    salarios.push(sueldos);

    const promedio = calcularPromedio(sueldos);
    res.json({ numero: nombres.length, promedio, estado: evaluarPrestamo(promedio) });
});

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));