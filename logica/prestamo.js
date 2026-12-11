function calcularPromedio(sueldos) {
    return sueldos.reduce((total, s) => total + s, 0) / sueldos.length;
}

// Aprobado solo si el promedio es MAYOR de 3.000.000
function evaluarPrestamo(promedio) {
    return promedio > 3000000 ? "Aprobado" : "Rechazado";
}

// Solo letras (incluye tildes y ñ)
function nombreValido(nombre) {
    return /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/.test(nombre);
}

// Mayor de edad: ya cumplió 18 años. La fecha llega como AAAA-MM-DD
function esMayorDeEdad(fecha) {
    const [anio, mes, dia] = fecha.split("-").map(Number);
    const cumple18 = new Date(anio + 18, mes - 1, dia);
    return cumple18 <= new Date();
}

module.exports = { calcularPromedio, evaluarPrestamo, nombreValido, esMayorDeEdad };
