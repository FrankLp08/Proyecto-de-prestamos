# Requerimientos - CrediFácil

## Funcionales
- RF01: El sistema permite ingresar con usuario Admin1 y contraseña Empresa1.
- RF02: Con datos correctos se abre automáticamente el panel.
- RF03: La pestaña "Quiénes somos" muestra misión, visión y un botón al video en YouTube.
- RF04: El formulario registra primer nombre, fecha de nacimiento, profesión y 3 salarios.
- RF05: El sistema calcula el promedio de los salarios.
- RF06: El botón Guardar almacena la información en 4 vectores.
- RF07: "Cerrar sesión" regresa al login.

## No funcionales
- RNF01: Arquitectura que separa HTML, CSS, JS, Node y pruebas.
- RNF02: Interfaz adaptable a celular y computador.
- RNF03: El proceso de salarios tiene prueba automática (Playwright).
- RNF04: El código está versionado en GitHub.

## De dominio
- RD01: Préstamo aprobado si el promedio es mayor de $3.000.000 COP.
- RD02: Con promedio igual o menor, el préstamo se rechaza.
- RD03: Los salarios se registran en pesos colombianos y deben ser mayores que cero.
- RD04: La empresa no tiene sucursal física; la atención es en línea.

## De interfaz
- RI01: Ventana de login con campos de usuario y contraseña y mensaje de error.
- RI02: Panel con 3 pestañas en la parte superior.
- RI03: Formulario con etiquetas y botón Guardar.
- RI04: El resultado se muestra en verde (aprobado) o rojo (rechazado).
