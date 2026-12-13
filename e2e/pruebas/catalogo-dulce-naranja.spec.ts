import { expect, test, type Page } from "@playwright/test";

// Ejemplo para Dulce Naranja, frutería y verdulería de Necochea con 2 sucursales (/demos/dulce-naranja): armar un pedido
// como lo haría un cliente, con frutas por kilo (de a medio kilo) y productos por unidad, elegir la sucursal y que el botón
// abra el WhatsApp de esa sucursal con todo escrito. Corre en celular, tablet y PC.

const producto = (page: Page, nombre: string) =>
  page.locator(".prod").filter({ has: page.locator(".n").getByText(nombre, { exact: true }) });

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-12T10:00:00-03:00"));
  await page.goto("/demos/dulce-naranja");
});

test("Arma un pedido de verduras por kilo y por unidad y lo manda por WhatsApp a la sucursal elegida de Dulce Naranja", async ({ page }) => {
  // Agregar un producto por kilo arranca en 1 kg y se ajusta de a medio kilo.
  const tomate = producto(page, "Tomate grande");
  await tomate.getByRole("button", { name: "Agregar" }).click();
  await expect(tomate.locator(".cantidad b")).toHaveText("1 kg");
  await tomate.getByRole("button", { name: "Sumar medio kilo" }).click();
  await expect(tomate.locator(".cantidad b")).toHaveText("1,5 kg");

  const papa = producto(page, "Papa limpia");
  await papa.getByRole("button", { name: "Agregar" }).click();
  await papa.getByRole("button", { name: "Sumar medio kilo" }).click();
  await papa.getByRole("button", { name: "Sumar medio kilo" }).click();
  await expect(papa.locator(".cantidad b")).toHaveText("2 kg");

  const ajo = producto(page, "Ajo grande");
  await ajo.getByRole("button", { name: "Agregar" }).click();
  await ajo.getByRole("button", { name: "Sumar uno" }).click();
  await producto(page, "Palta x 3").getByRole("button", { name: "Agregar" }).click();

  await expect(page.locator("#cant")).toHaveText("Ver pedido (4)");
  await page.locator("#ver").click();
  await expect(page.locator("#hoja")).toBeVisible();
  // Precios de su lista: 1,5 × 2.000 + 2 × 2.500 + 2 × 1.200 + 2.000
  await expect(page.locator("#tot2")).toHaveText("$12.400");
  await expect(page.locator("#totTxt")).toHaveText("Total aproximado");
  await expect(page.locator("#avisoKg")).toBeVisible();

  const enviar = page.locator("#enviar");
  await expect(enviar).toHaveAttribute("aria-disabled", "true");
  await expect(page.locator("#falta")).toHaveText("Falta la dirección.");
  await page.locator("#dir").fill("Calle 62 3150");
  await expect(page.locator("#falta")).toHaveText("Falta tu nombre y apellido.");
  await page.locator("#nom").fill("Marta Gómez");
  await page.locator("#cuando").selectOption("Hoy a la tarde");

  await expect(enviar).toHaveAttribute("aria-disabled", "false");
  const href = (await enviar.getAttribute("href")) ?? "";
  expect(href.startsWith("https://wa.me/5492262539402?text=")).toBe(true);
  const texto = decodeURIComponent(href.split("?text=")[1]);
  expect(texto).toContain("*PEDIDO DE PRUEBA*");
  expect(texto).toContain("*Pedido para Dulce Naranja*");
  expect(texto).toContain("• 1,5 kg × Tomate grande: $3.000");
  expect(texto).toContain("• 2 kg × Papa limpia: $5.000");
  expect(texto).toContain("• 2 × Ajo grande: $2.400");
  expect(texto).toContain("• 1 × Palta x 3: $2.000");
  expect(texto).toContain("*Total aproximado: $12.400*");
  expect(texto).toContain("Para: Hoy a la tarde");
  expect(texto).toContain("Dirección: Calle 62 3150");
  // Arranca con la primera sucursal elegida, y se puede cambiar.
  expect(texto).toContain("Sucursal: Av. 75 y 40");
  await page.getByLabel("50 y 57").check();
  const texto50 = decodeURIComponent(((await enviar.getAttribute("href")) ?? "").split("?text=")[1]);
  expect(texto50).toContain("Sucursal: 50 y 57");
  expect(texto50).not.toContain("Av. 75 y 40");

  await page.getByLabel("Retiro en la sucursal").check();
  await expect(page.locator("#dirBox")).toBeHidden();
  const texto2 = decodeURIComponent(((await enviar.getAttribute("href")) ?? "").split("?text=")[1]);
  expect(texto2).toContain("Entrega: retiro en la sucursal");
});

test("Muestra el logo de Dulce Naranja", async ({ page }) => {
  const logo = page.getByRole("img", { name: "Logo de La Auténtica Dulce Naranja" });
  await expect(logo).toBeVisible();
  expect(await logo.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
});

test("El buscador encuentra productos y el pedido sigue al recargar", async ({ page }) => {
  await page.locator("#buscar").fill("tomate");
  // Los cuatro tomates frescos y el triturado.
  await expect(page.locator(".prod")).toHaveCount(5);
  await page.locator("#buscar").fill("");
  await producto(page, "Zapallo anco").getByRole("button", { name: "Agregar" }).click();
  await page.reload();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (1)");
  await expect(producto(page, "Zapallo anco").locator(".cantidad b")).toHaveText("1 kg");
});
