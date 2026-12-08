# figuriz.com: reglas para trabajar en este repo

Lo que entra a `main` se publica solo en figuriz.com. Por eso **nada se publica sin estar probado**:
GitHub corre todas las pruebas en cada PR (`.github/workflows/pruebas.yml`) y `main` está protegida,
así que un PR en rojo no se puede mergear.

## La regla

1. **Todo cambio suma sus pruebas en el mismo PR.** Una página nueva ya queda cubierta sola si está en
   `lib/rubros.ts` o en `public/demos/`; si no, sumarla a la lista de `e2e/pruebas/paginas.spec.ts`.
   Algo que se toca o se manda (un botón, un formulario, una redirección) lleva su prueba en `e2e/pruebas/`.
2. **Una falla se arregla empezando por una prueba que la muestra** (falla antes del arreglo y pasa después).
3. **Antes de abrir o actualizar un PR, correr todo** (ver abajo) y decir en el PR qué se corrió y qué dio.
4. **Nunca mergear con el control "Pruebas" en rojo o sin terminar**, ni pedirle a nadie que lo haga.
5. **Nunca borrar, saltar ni aflojar una prueba para que pase.** La única excepción es `test.fixme` para una falla
   conocida, con un comentario que diga cuál es y desde cuándo.
6. Todo se ve en tres tamaños: celular 360 px, tablet 768 px y PC 1440 px. Las pruebas corren en los tres.

## Cómo correr todo

```
npm ci
npx tsc --noEmit
RESEND_API_KEY=re_prueba NEXT_PUBLIC_WHATSAPP_NUMBER=5490000000000 npm run build
cd e2e && npm ci && npx playwright install chromium
NEXT_PUBLIC_WHATSAPP_NUMBER=5490000000000 npx playwright test
```

`npm run lint` no anda todavía (falta configurar ESLint): la revisión de tipos y la compilación lo cubren por ahora.
Las pruebas de punta a punta tienen su propio `package.json` en `e2e/` para no tocar las dependencias de la web.
