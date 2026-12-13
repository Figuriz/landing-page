import { expect, test } from "@playwright/test";

// Los botones que abren el WhatsApp de Figuriz van en verde WhatsApp, para que se reconozcan de un vistazo
// (13/12/2026, Santiago: en rojo "no se entienden"; y con letra blanca). En la web el verde queda reservado para WhatsApp.
// Corre en celular, tablet y PC.

type Color = [number, number, number];

function aColor(css: string): { rgb: Color; alfa: number } {
  const n = css.match(/[\d.]+/g)?.map(Number) ?? [];
  return { rgb: [n[0] ?? 0, n[1] ?? 0, n[2] ?? 0], alfa: n.length > 3 ? n[3] : 1 };
}

function luminancia([r, g, b]: Color): number {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contraste(a: Color, b: Color): number {
  const [claro, oscuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (oscuro + 0.05);
}

test("Los botones de WhatsApp del inicio son verdes y su texto se lee bien", async ({ page }) => {
  await page.goto("/");
  const botones = page.locator("a[data-medir-ubicacion]");
  const datos = await botones.evaluateAll((as) =>
    as.map((a) => {
      const estilo = getComputedStyle(a);
      return { origen: a.getAttribute("data-medir-ubicacion"), fondo: estilo.backgroundColor, texto: estilo.color };
    }),
  );

  // Los que tienen fondo son botones (el de "¿Cuánto sale?" es un enlace de texto y no lleva fondo).
  const conFondo = datos.filter((d) => aColor(d.fondo).alfa > 0);
  const origenes = conFondo.map((d) => d.origen);
  expect(origenes).toEqual(expect.arrayContaining(["encabezado", "hero", "clientes", "cierre"]));

  for (const d of conFondo) {
    const [r, g, b] = aColor(d.fondo).rgb;
    expect(g > r + 60 && g > b + 40, `${d.origen}: el fondo ${d.fondo} no es verde`).toBe(true);
    expect(aColor(d.texto).rgb, `${d.origen}: la letra no es blanca`).toEqual([255, 255, 255]);
    // Letra de 16 px en negrita: hace falta 4.5 a 1 como mínimo (WCAG AA).
    expect(contraste(aColor(d.fondo).rgb, aColor(d.texto).rgb), `${d.origen}: poco contraste`).toBeGreaterThanOrEqual(4.5);
  }

  // Con el mouse encima sigue verde y legible (en celular no hay mouse).
  if (!test.info().project.name.startsWith("celular")) {
    const hero = page.locator('a[data-medir-ubicacion="hero"]');
    await hero.hover();
    await expect
      .poll(async () => {
        const e = await hero.evaluate((a) => ({ fondo: getComputedStyle(a).backgroundColor, texto: getComputedStyle(a).color }));
        const [r, g, b] = aColor(e.fondo).rgb;
        return g > r + 60 && g > b + 40 && contraste(aColor(e.fondo).rgb, aColor(e.texto).rgb) >= 4.5;
      })
      .toBe(true);
  }
});
