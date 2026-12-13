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

test("Arma un pedido de frutas y verduras por kilo y por unidad y lo manda por WhatsApp a la sucursal elegida de Dulce Naranja", async ({ page }) => {
  // Agregar un producto por kilo arranca en 1 kg y se ajusta de a medio kilo.
  const durazno = producto(page, "Durazno amarillo");
  await durazno.getByRole("button", { name: "Agregar" }).click();
  await expect(durazno.locator(".cantidad b")).toHaveText("1 kg");
  await durazno.getByRole("button", { name: "Sumar medio kilo" }).click();
  await expect(durazno.locator(".cantidad b")).toHaveText("1,5 kg");

  const papa = producto(page, "Papa");
  await papa.getByRole("button", { name: "Agregar" }).click();
  await papa.getByRole("button", { name: "Sumar medio kilo" }).click();
  await papa.getByRole("button", { name: "Sumar medio kilo" }).click();
  await expect(papa.locator(".cantidad b")).toHaveText("2 kg");

  const lechuga = producto(page, "Lechuga");
  await lechuga.getByRole("button", { name: "Agregar" }).click();
  await lechuga.getByRole("button", { name: "Sumar uno" }).click();
  await producto(page, "Maple de huevos").getByRole("button", { name: "Agregar" }).click();

  await expect(page.locator("#cant")).toHaveText("Ver pedido (4)");
  await page.locator("#ver").click();
  await expect(page.locator("#hoja")).toBeVisible();
  // 1,5 × 4.200 + 2 × 1.300 + 2 × 1.800 + 9.500
  await expect(page.locator("#tot2")).toHaveText("$22.000");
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
  expect(texto).toContain("• 1,5 kg × Durazno amarillo: $6.300");
  expect(texto).toContain("• 2 kg × Papa: $2.600");
  expect(texto).toContain("• 2 × Lechuga: $3.600");
  expect(texto).toContain("• 1 × Maple de huevos: $9.500");
  expect(texto).toContain("*Total aproximado: $22.000*");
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

test("El buscador encuentra productos y el pedido sigue al recargar", async ({ page }) => {
  await page.locator("#buscar").fill("tomate");
  // Los dos tomates y el bolsón de verdura, que lo lleva.
  await expect(page.locator(".prod")).toHaveCount(3);
  await page.locator("#buscar").fill("");
  await producto(page, "Frutilla").getByRole("button", { name: "Agregar" }).click();
  await page.reload();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (1)");
  await expect(producto(page, "Frutilla").locator(".cantidad b")).toHaveText("1 kg");
});
