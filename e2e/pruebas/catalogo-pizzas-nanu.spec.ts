import { expect, test, type Page } from "@playwright/test";

// Ejemplo del catálogo para Pizzas NaNu, de Quequén (/demos/pizzas-nanu): la carta que mandó la dueña, mitad y mitad
// (cada mitad se cobra aparte y se suman) y envío por zona. El botón abre el WhatsApp de la pizzería con todo escrito.
// Corre en celular, tablet y PC.

const prod = (page: Page, nombre: string) =>
  page.locator(".prod").filter({ has: page.locator(".n").getByText(nombre, { exact: true }) });

test.beforeEach(async ({ page }) => {
  await page.goto("/demos/pizzas-nanu");
});

test("Está toda la carta: 16 simples, 19 especiales y 4 de la casa (la 4x4 se arma aparte)", async ({ page }) => {
  await expect(page.locator("#pizzas-simples .prod")).toHaveCount(16);
  await expect(page.locator("#pizzas-especiales .prod")).toHaveCount(19);
  await expect(page.locator("#de-la-casa .prod")).toHaveCount(4);
  await expect(prod(page, "Muzzarella").locator(".p")).toHaveText("$20.000");
});

test("La mitad y mitad suma el precio de cada mitad", async ({ page }) => {
  await page.locator("#m1").selectOption("Muzzarella");
  await page.locator("#m2").selectOption("Muzzarella y longaniza");
  // Muzzarella entera $20.000 → mitad $11.000; longaniza $21.000 → mitad $11.000.
  await expect(page.locator("#mmp")).toHaveText("$22.000");
  await page.locator("#mmAgr").click();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (1)");
});

test("Arma un pedido con envío a Necochea y lo manda por WhatsApp a Pizzas NaNu", async ({ page }) => {
  await prod(page, "Napolitana").getByRole("button", { name: "Agregar" }).click();
  await page.locator("#m1").selectOption("Jamón");
  await page.locator("#m2").selectOption("4 quesos");
  await page.locator("#mmAgr").click();

  await page.locator("#ver").click();
  await expect(page.locator("#hoja")).toBeVisible();
  // Napolitana 25.000 + (mitad jamón 12.000 + mitad 4 quesos 16.000)
  await expect(page.locator("#tot2")).toHaveText("$53.000");

  await page.getByLabel("Envío a Necochea · $5.000").check();
  const enviar = page.locator("#enviar");
  await expect(page.locator("#falta")).toHaveText("Falta la dirección.");
  await page.locator("#dir").fill("Calle 64 nº 2800");
  await expect(page.locator("#falta")).toHaveText("Falta tu nombre y apellido.");
  await page.locator("#nom").fill("Carla Gómez");
  await expect(page.locator("#tot2")).toHaveText("$58.000");

  await expect(enviar).toHaveAttribute("aria-disabled", "false");
  const href = (await enviar.getAttribute("href")) ?? "";
  expect(href.startsWith("https://wa.me/5492262616532?text=")).toBe(true);
  const texto = decodeURIComponent(href.split("?text=")[1]);
  expect(texto).toContain("*PEDIDO DE PRUEBA*");
  expect(texto).toContain("*Pedido para Pizzas NaNu*");
  expect(texto).toContain("• 1 × Napolitana: $25.000");
  expect(texto).toContain("• 1 × Mitad Jamón / mitad 4 quesos: $28.000");
  expect(texto).toContain("• Envío a Necochea: $5.000");
  expect(texto).toContain("*Total: $58.000*");
  expect(texto).toContain("Dirección: Calle 64 nº 2800");
});

test("Las zonas lejanas muestran sus calles y la zona playa suma $7.000", async ({ page }) => {
  await prod(page, "Muzzarella").getByRole("button", { name: "Agregar" }).click();
  await page.locator("#ver").click();
  // Al lado de cada zona lejana van las calles que pasó Paola, para que el cliente sepa cuál elegir.
  await expect(page.locator("#hoja")).toContainText("Calle 75, entre 10 y 2");
  await expect(page.locator("#hoja")).toContainText("De la calle 74 hasta la 106");
  await page.getByLabel("Necochea, zona playa · $7.000").check();
  await expect(page.locator("#tot2")).toHaveText("$27.000");
  await page.locator("#dir").fill("Av. 2 y 75");
  await page.locator("#nom").fill("Juan");
  const texto = decodeURIComponent(((await page.locator("#enviar").getAttribute("href")) ?? "").split("?text=")[1]);
  expect(texto).toContain("• Envío a Necochea, zona playa: $7.000");
});

test("La pizza 4x4 se arma con 4 gustos, cuesta $25.000 y llega con los gustos en el WhatsApp", async ({ page }) => {
  await page.locator("#c1").selectOption("Muzzarella");
  await page.locator("#c2").selectOption("Napolitana");
  await page.locator("#c3").selectOption("Jamón y morrón");
  await page.locator("#c4").selectOption("4 quesos");
  await expect(page.locator("#pizza-4x4 .p")).toHaveText("$25.000");
  // Paola (14/12): la fugazzeta es rellena, otro tipo de pizza, y no entra en la 4x4. Solo simples y especiales.
  await expect(page.locator("#c1 option")).toHaveCount(35);
  for (const no of [/rellena/i, /fugazz/i, /4x4/i, /Pizza NaNu/]) await expect(page.locator("#c1 option").filter({ hasText: no })).toHaveCount(0);
  await page.locator("#c4Agr").click();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (1)");
  await page.locator("#ver").click();
  await expect(page.locator("#tot2")).toHaveText("$25.000");
  await page.locator("#nom").fill("Ana");
  const texto = decodeURIComponent(((await page.locator("#enviar").getAttribute("href")) ?? "").split("?text=")[1]);
  expect(texto).toContain("• 1 × Pizza 4x4: Muzzarella, Napolitana, Jamón y morrón y 4 quesos: $25.000");
  // También se puede sacar desde el pedido.
  await page.locator("#lineas").getByRole("button", { name: /Quitar una Pizza 4x4/ }).click();
  await expect(page.locator("#cant")).toHaveText("Tocá Agregar para armar tu pedido");
});

test("Una mitad y mitad se puede quitar desde el pedido", async ({ page }) => {
  await page.locator("#mmAgr").click();
  await prod(page, "Jamón").getByRole("button", { name: "Agregar" }).click();
  await page.locator("#ver").click();
  await page.locator("#lineas").getByRole("button", { name: /Quitar una Mitad/ }).click();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (1)");
  await expect(page.locator("#tot2")).toHaveText("$23.000");
});

test("El buscador encuentra por gusto y el pedido sigue al recargar", async ({ page }) => {
  await page.locator("#buscar").fill("roquefort");
  await expect(page.locator(".prod")).toHaveCount(3);
  await page.locator("#buscar").fill("");
  await prod(page, "Pizza NaNu").getByRole("button", { name: "Agregar" }).click();
  await page.reload();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (1)");
});

test("Muestra el logo de Pizzas NaNu que mandó Paola", async ({ page }) => {
  const logo = page.getByRole("img", { name: "Logo de Pizzas NaNu" });
  await expect(logo).toBeVisible();
  expect(await logo.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
});

test("Los textos y el botón del pedido van en negro, no en rosa", async ({ page }) => {
  // Santiago (14/12): el rosa de la marca era muy fuerte; solo queda en el logo y la línea de arriba.
  await prod(page, "Muzzarella").getByRole("button", { name: "Agregar" }).click();
  await expect(page.locator("#ver")).toHaveCSS("background-color", "rgb(23, 19, 15)");
  await page.locator("#ver").click();
  await expect(page.locator("#hoja summary")).toHaveCSS("color", "rgb(23, 19, 15)");
});
