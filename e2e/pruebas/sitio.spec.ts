import { expect, test } from "@playwright/test";

// Lo que no es una pantalla: enlaces viejos, el mapa del sitio y el formulario de contacto.
// Corre una sola vez (no depende del tamaño de pantalla).
test.beforeEach(({}, info) => test.skip(info.project.name !== "pc", "No depende del tamaño de pantalla"));

test("Los enlaces viejos llevan al inicio en vez de dar 404", async ({ request }) => {
  for (const viejo of ["/mostrador", "/automatizaciones", "/demos/punto-fruta"]) {
    const r = await request.get(viejo, { maxRedirects: 0 });
    expect(r.status(), viejo).toBe(308);
    expect(r.headers()["location"], viejo).toBe("/");
  }
});

test("Una página que no existe da 404", async ({ request }) => {
  expect((await request.get("/no-existe-esta-pagina")).status()).toBe(404);
});

test("Todo lo del mapa del sitio existe", async ({ request }) => {
  const mapa = await (await request.get("/sitemap.xml")).text();
  const urls = [...mapa.matchAll(/<loc>https:\/\/figuriz\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
  expect(urls.length).toBeGreaterThan(0);
  for (const url of urls) expect((await request.get(url)).status(), url).toBe(200);
});

test("robots.txt apunta al mapa del sitio", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("figuriz.com/sitemap.xml");
});

test("El formulario de contacto rechaza lo incompleto sin mandar nada", async ({ request }) => {
  expect((await request.post("/api/contact", { data: "no es json", headers: { "Content-Type": "application/json" } })).status()).toBe(400);
  expect((await request.post("/api/contact", { data: { name: "Ana", email: "", message: "Hola" } })).status()).toBe(400);
  expect((await request.post("/api/contact", { data: { name: "Ana", email: "no-es-mail", message: "Hola" } })).status()).toBe(400);
});

test("Los botones de WhatsApp del inicio llevan al número de Figuriz", async ({ page }) => {
  // El número entra al compilar (NEXT_PUBLIC_WHATSAPP_NUMBER). En GitHub se compila con uno de prueba.
  const numero = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  test.skip(!numero, "Compilado sin NEXT_PUBLIC_WHATSAPP_NUMBER");
  await page.goto("/");
  const enlaces = await page.locator("a[data-medir-ubicacion]").evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
  expect(enlaces.length).toBeGreaterThan(0);
  for (const href of enlaces) expect(href).toContain(`https://wa.me/${numero}?text=`);
});
