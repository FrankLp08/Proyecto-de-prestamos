# CrediFácil - Gestión de clientes

Proyecto final de Fundamentos Web.

## Cómo ejecutar
    npm install
    npm start
Abrir http://localhost:3000 (usuario `Admin1`, contraseña `Empresa1`).

## Pruebas
    npx playwright install chromium
    npm test

## Estructura
- `public/html`, `public/css`, `public/js`: interfaz
- `logica`: cálculo del préstamo
- `server.js`: servidor Node y los 4 vectores
- `tests`: prueba automática
- `docs`: requerimientos

Los datos se guardan en memoria y se borran al reiniciar el servidor.
