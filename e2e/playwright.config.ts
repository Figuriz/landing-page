import { defineConfig, devices } from "@playwright/test";

// Pruebas de punta a punta de figuriz.com. Usan la web ya compilada (npm run build en la raíz) y la levantan sola.
// Cómo correrlas: e2e/LEEME.md.
const puerto = Number(process.env.E2E_PUERTO ?? 3100);
const enCI = !!process.env.CI;

export default defineConfig({
  testDir: "./pruebas",
  timeout: 30_000,
  fullyParallel: true,
  forbidOnly: enCI,
  retries: 0, // Una prueba que a veces falla es una falla: se arregla, no se reintenta.
  reporter: enCI ? [["github"], ["html", { open: "never" }], ["list"]] : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${puerto}`,
    locale: "es-AR",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "celular", use: { ...devices["Pixel 5"], viewport: { width: 360, height: 740 } } },
    { name: "tablet", use: { ...devices["Desktop Chrome"], viewport: { width: 768, height: 1024 }, hasTouch: true } },
    { name: "pc", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: `npx next start -p ${puerto}`,
    cwd: "..",
    url: `http://localhost:${puerto}`,
    timeout: 60_000,
    reuseExistingServer: !enCI,
    env: { RESEND_API_KEY: process.env.RESEND_API_KEY ?? "re_prueba", NEXT_TELEMETRY_DISABLED: "1" },
  },
});
