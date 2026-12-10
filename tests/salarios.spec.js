const { test, expect } = require("@playwright/test");
test.use({ headless: false, launchOptions: { slowMo: 700 } });

const casos = [
    { sueldos: ["3500000", "4000000", "3200000"], estado: "Aprobado" },
    { sueldos: ["2000000", "2500000", "1800000"], estado: "Rechazado" },
    { sueldos: ["3000000", "3000000", "3000000"], estado: "Rechazado" }
];

for (const { sueldos, estado } of casos) {
    test(`salarios ${sueldos.join(", ")} => ${estado}`, async ({ page }) => {
        await page.goto("/");
        await page.fill("#usuario", "Admin1");
        await page.fill("#clave", "Empresa1");
        await page.click("text=Ingresar");
        await page.click("text=Solicitar préstamo");

        await page.fill("#nombre", "Ana");
        await page.fill("#fecha", "1995-05-10");
        await page.fill("#profesion", "Contadora");
        for (let i = 0; i < 3; i++) await page.fill(`#sueldo${i + 1}`, sueldos[i]);
        await page.click("text=Guardar");

        await expect(page.locator("#resultado")).toContainText(`Préstamo ${estado}`);
    });
}
