import { expect, test, type Page } from "@playwright/test";

// Ejemplo para María Pereira Tortas (/demos/maria-pereira-tortas): pastelería y cafetería de Miramar.
// Usa las fotos de su Instagram; no tiene precios publicados, así que el ejemplo avisa que son de muestra.
// Las tortas son por encargo: se eligen para un día desde mañana y nunca para un lunes (el local cierra).
// Corre en celular, tablet y PC.

const producto = (page: Page, nombre: string) =>
  page.locator(".prod").filter({ has: page.locator(".n").getByText(nombre, { exact: true }) });

test.beforeEach(async ({ page }) => {
  // Domingo 13/12/2026 a la mañana: mañana es lunes y tiene que saltearse.
  await page.clock.setFixedTime(new Date("2026-12-13T10:00:00-03:00"));
  await page.goto("/demos/maria-pereira-tortas");
});

test("Lleva su nombre, su logo y avisa que los precios son de muestra", async ({ page }) => {
  await expect(page).toHaveTitle(/María Pereira Tortas/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("María Pereira Tortas");
  const logo = page.locator("img.logo");
  await expect(logo).toHaveAttribute("src", "/demos/maria-pereira-tortas/logo.webp");
  await expect(logo).toHaveJSProperty("complete", true);
  expect(await logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator(".muestra")).toContainText("precios son de muestra");
});

test("Muestra los 8 cheesecakes vascos y las tortas con foto, y todas cargan", async ({ page }) => {
  await expect(page.locator("#cheesecakes-vascos .prod")).toHaveCount(8);
  const fotos = page.locator(".prod img.foto");
  await expect(fotos).toHaveCount(11);
  for (const foto of await fotos.all()) {
    await foto.scrollIntoViewIfNeeded();
    await expect(foto).toHaveJSProperty("complete", true);
    expect(await foto.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(producto(page, "Rogel").locator("img.foto")).toHaveAttribute("alt", "Rogel");
  const ancho = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(ancho).toBeLessThanOrEqual(0);
});

test("Se encarga para un día desde mañana, sin lunes, y retirando en el local", async ({ page }) => {
  await producto(page, "Cheesecake vasco de pistacho").getByRole("button", { name: "Agregar" }).click();
  await page.locator("#ver").click();
  const dias = await page.locator("#cuando option").allTextContents();
  expect(dias[0]).toBe("Martes 15/12 a la mañana");
  expect(dias.some((d) => /^Lunes|Hoy/.test(d))).toBe(false);
  await expect(page.locator('input[name="ent"][value="Retiro en el local"]')).toBeChecked();
  await expect(page.locator("#dirBox")).toBeHidden();
});

test("Arma el encargo con el total y lo manda a su WhatsApp", async ({ page }) => {
  const pistacho = producto(page, "Cheesecake vasco de pistacho");
  await pistacho.getByRole("button", { name: "Agregar" }).click();
  await pistacho.getByRole("button", { name: "Sumar uno" }).click();
  await expect(pistacho.locator(".cantidad b")).toHaveText("2");
  await producto(page, "Rogel").getByRole("button", { name: "Agregar" }).click();

  await page.locator("#ver").click();
  // 2 × 42.000 + 36.000
  await expect(page.locator("#tot2")).toHaveText("$120.000");
  await page.locator("#cuando").selectOption("Miércoles 16/12 a la tarde");
  await page.locator("#nom").fill("Laura Díaz");
  await page.locator("#nota").fill("Es para un cumpleaños");

  const href = (await page.locator("#enviar").getAttribute("href")) ?? "";
  expect(href.startsWith("https://wa.me/5492291455704?text=")).toBe(true);
  const texto = decodeURIComponent(href.split("?text=")[1]);
  expect(texto).toContain("*Pedido para María Pereira Tortas*");
  expect(texto).toContain("• 2 × Cheesecake vasco de pistacho: $84.000");
  expect(texto).toContain("• 1 × Rogel: $36.000");
  expect(texto).toContain("*Total: $120.000*");
  expect(texto).toContain("Para: Miércoles 16/12 a la tarde");
  expect(texto).toContain("Entrega: retiro en el local (Av. 23 esq. 14)");
  expect(texto).toContain("Aclaraciones: Es para un cumpleaños");
});

test("El buscador encuentra los vascos", async ({ page }) => {
  await page.locator("#buscar").fill("vasco");
  await expect(page.locator(".prod")).toHaveCount(8);
});

test("Si mañana abre, la primera opción dice Mañana", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-15T10:00:00-03:00"));
  await page.goto("/demos/maria-pereira-tortas");
  await producto(page, "Rogel").getByRole("button", { name: "Agregar" }).click();
  await page.locator("#ver").click();
  await expect(page.locator("#cuando option").first()).toHaveText("Mañana miércoles 16/12 a la mañana");
});
