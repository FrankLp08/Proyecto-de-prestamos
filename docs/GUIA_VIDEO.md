# Guion del video

1. Presentación: "Hola, soy David y voy a mostrar el proyecto de CrediFácil". Muestra la app funcionando y `npm test`.
2. Crear repositorio: en github.com, botón "+" > New repository > nombre `proyecto-prestamos` > Public > sin README > Create.
3. Cargar el proyecto, en la terminal dentro de la carpeta (cambia TU_USUARIO):

        git init
        git add .
        git commit -m "Proyecto final fundamentos web"
        git branch -M main
        git remote add origin https://github.com/TU_USUARIO/proyecto-prestamos.git
        git push -u origin main

4. Crear 2 requerimientos: pestaña Issues > New issue.
   - "RF05 - Calcular promedio de salarios": con 3 salarios el sistema calcula el promedio.
   - "RD01 - Regla de aprobación": se aprueba si el promedio es mayor de $3.000.000.
5. Cierre: muestra los archivos cargados y `docs/REQUERIMIENTOS.md`.
