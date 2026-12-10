function calcularPromedio(sueldos) {
    return sueldos.reduce((total, s) => total + s, 0) / sueldos.length;
}

// Aprobado solo si el promedio es MAYOR de 3.000.000
function evaluarPrestamo(promedio) {
    return promedio > 3000000 ? "Aprobado" : "Rechazado";
}

module.exports = { calcularPromedio, evaluarPrestamo };
