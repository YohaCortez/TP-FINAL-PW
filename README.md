# TP Final - Automatización E2E de SauceDemo

Proyecto de automatización E2E desarrollado con Playwright y TypeScript sobre
la aplicación [SauceDemo](https://www.saucedemo.com/).

La implementación amplía la suite existente mediante Page Object Model, pruebas
Data Driven y ejecución automática en GitHub Actions.

## Alcance

La suite valida:

- Login con credenciales válidas e inválidas.
- Visualización, detalle y ordenamiento del inventario.
- Enlaces sociales de X, Facebook y LinkedIn.
- Dos escenarios de compra definidos en JSON.
- Productos y precios del carrito.
- Productos y precios del resumen.
- Subtotal, impuesto y total.
- Consistencia matemática de los importes.
- Confirmación final de la compra.

El alcance está limitado a SauceDemo. No se validan ejercicios de Booking ni el
contenido de los sitios externos de redes sociales.

## Tecnologías

- Playwright
- TypeScript
- Node.js
- GitHub Actions
- Page Object Model
- Data Driven Testing

## Requisitos previos

- Node.js en una versión LTS.
- npm.
- Git.

## Instalación

Clonar el repositorio e instalar exactamente las dependencias registradas en
`package-lock.json`:

```bash
npm ci
```

Instalar Chromium:

```bash
npx playwright install chromium
```

## Ejecución

Ejecutar únicamente la suite de SauceDemo:

```bash
npm run test:saucedemo
```

La suite utiliza Chromium y contiene actualmente 28 pruebas.

## Reporte local

Playwright genera el reporte HTML en:

```text
playwright-report/
```

Para abrir el último reporte:

```bash
npm run test:report
```

También puede abrirse directamente el archivo:

```text
playwright-report/index.html
```

## GitHub Actions

El workflow se ejecuta automáticamente al crear o actualizar un Pull Request
hacia `main`.

El proceso de CI:

1. Descarga el repositorio.
2. Configura Node.js.
3. Instala dependencias mediante `npm ci`.
4. Instala Chromium y sus dependencias de sistema.
5. Ejecuta `npm run test:saucedemo`.
6. Publica `playwright-report` como artefacto, incluso si fallan las pruebas.

El artefacto se conserva durante 30 días.

Para descargarlo:

1. Abrir la ejecución correspondiente en GitHub Actions.
2. Ingresar a `Summary`.
3. Buscar la sección `Artifacts`.
4. Descargar `playwright-report`.
5. Descomprimir el archivo y abrir `index.html`.

## Estructura principal

```text
.github/workflows/       Workflow de GitHub Actions
data/                    Datos JSON y catálogo de productos
pages/saucedemo/         Page Objects y componentes de SauceDemo
tests/saucedemo/         Pruebas E2E
utils/saucedemo/         Providers y utilidades de datos
playwright.config.ts     Configuración de Playwright
```

## Enfoque Data Driven

Los escenarios de checkout se definen en JSON y se cargan mediante el provider
existente.

Cada escenario contiene:

- Nombre único.
- Combinación de productos.
- Datos del cliente.
- Subtotal esperado.
- Impuesto esperado.
- Total esperado.
- Mensaje de confirmación.

Agregar un escenario compatible permite generar las mismas validaciones sin
duplicar la lógica del test.

## Repetibilidad

La suite fue diseñada para producir resultados repetibles:

- Los escenarios se ejecutan a partir de datos JSON conocidos.
- No se seleccionan productos aleatoriamente.
- Los tests no comparten estado.
- Se utilizan assertions web-first y esperas por condiciones visibles.
- No se utilizan esperas fijas.
- Los enlaces sociales externos se interceptan de forma controlada.
- No se depende del contenido ni de la disponibilidad de redes sociales.
- En CI se utiliza un worker para reducir interferencias entre pruebas.

## Comandos útiles

| Comando | Propósito |
| --- | --- |
| `npm run test:saucedemo` | Ejecuta toda la suite de SauceDemo. |
| `npm run test:ui:saucedemo` | Ejecuta SauceDemo en Playwright UI Mode. |
| `npm run debug:saucedemo` | Ejecuta SauceDemo en modo debug. |
| `npm run test:report` | Abre el último reporte HTML. |

## Evidencia esperada

Una ejecución aprobada debe mostrar:

- 28 pruebas ejecutadas.
- 0 fallos.
- 0 pruebas omitidas.
- Reporte HTML disponible localmente.
- Check exitoso en el Pull Request.
- Artefacto `playwright-report` disponible en GitHub Actions.