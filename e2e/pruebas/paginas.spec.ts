import { expect, test, type Page } from "@playwright/test";
import { readdirSync, statSync } from "node:fs";
import path from "node:path";
import { RUBROS } from "../../lib/rubros";

// Cada página abre bien, sin errores de JavaScript y sin correrse de costado, en celular, tablet y PC.

const demos = readdirSync(path.join(__dirname, "../../public/demos")).filter((d) =>
  statSync(path.join(__dirname, "../../public/demos", d)).isDirectory(),
);

const paginas: [string, string][] = [
  ["Inicio", "/"],
  ["Demos", "/demos"],
  ["Privacidad", "/privacidad"],
  ["Términos", "/terminos"],
  ...RUBROS.map((r): [string, string] => [`Sistema para ${r.para}`, `/sistema-para/${r.slug}`]),
  ...demos.map((d): [string, string] => [`Demo ${d}`, `/demos/${d}`]),
];

async function sinCorrimientoLateral(page: Page) {
  const sobra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(sobra, "la página se corre de costado").toBeLessThanOrEqual(0);
}

for (const [nombre, ruta] of paginas) {
  test(`${nombre} (${ruta}) abre bien`, async ({ page }) => {
    const errores: string[] = [];
    page.on("pageerror", (e) => errores.push(e.message));
    const respuesta = await page.goto(ruta);
    expect(respuesta?.status()).toBe(200);
    await expect(page.locator("body")).not.toBeEmpty();
    await sinCorrimientoLateral(page);
    expect(errores, "errores de JavaScript en la página").toEqual([]);
  });
}
