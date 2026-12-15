# TP Final - Progress

## Estado general

- [x] Configuración Git y GitHub
- [x] Creación de rama tp-final
- [x] Validación de estructura
- [x] Baseline: 21/21 passed
- [x] Inspección DOM de redes sociales
- [x] Implementación de redes sociales
- [x] Escenarios JSON
- [x] Validaciones de checkout
- [x] GitHub Actions
- [x] README
- [x] Regresión final
- [x] Pull Request

## Actividad 1 - Social Links

- Estado: implementación, verificación, commit y push completos.
- Fecha de cierre técnico y administrativo: 2026-12-15.
- Commit publicado: `40aca2e test(saucedemo): validar enlaces social Network`.
- Rama remota verificada: `origin/tp-final`.

### Objetivo

Validar que los enlaces de X, Facebook y LinkedIn sean visibles, tengan el
destino esperado, abran una nueva pestaña y permitan continuar en SauceDemo
sin depender del contenido ni de la disponibilidad de los sitios externos.

### Resumen de implementación

- Se creó un Page Component para representar el footer compartido.
- Se integró el footer en `SauceInventoryPage` sin duplicar el login ni los
  locators en el spec.
- Se agregaron tres tests parametrizados e independientes, uno por red social.
- Se reutilizó el fixture `authenticatedInventoryPage`.
- Se incorporaron los tags `@saucedemo` y `@social`.
- Cada test valida visibilidad, `href`, `target="_blank"` y
  `rel="noreferrer"`.
- Cada URL externa se intercepta una vez desde el `BrowserContext` y recibe una
  respuesta HTTP 200 con HTML mínimo.
- La apertura se sincroniza mediante el evento `popup`; después se cierra la
  pestaña externa y se comprueba el regreso al inventario.
- La URL del popup se compara con el destino esperado y su cierre se garantiza
  mediante `try/finally`.

### Archivos incorporados o modificados

| Archivo | Estado | Propósito |
| --- | --- | --- |
| `pages/saucedemo/SauceFooter.ts` | Nuevo | Encapsula locators y apertura de enlaces sociales. |
| `pages/saucedemo/SauceInventoryPage.ts` | Modificado | Compone y expone el footer reutilizable. |
| `tests/saucedemo/SauceDemoSocialLinks.spec.ts` | Nuevo | Implementa los tres casos con el tag `@social`. |
| `.gitignore` | Modificado | Excluye los documentos del profesor del repositorio público. |
| `AGENTS.md` | Nuevo | Define metodología, restricciones y Definition of Done. |
| `docs/TP-ROADMAP.md` | Nuevo y actualizado | Registra el avance de las actividades del TP. |
| `docs/TP-PROGRESS.md` | Nuevo y actualizado | Conserva decisiones, resultados, riesgos y pendientes. |

`docs/Consigna/` no forma parte de la implementación funcional y quedó excluido
mediante `.gitignore` para evitar su publicación accidental.

### Decisiones técnicas

1. Se separó `SauceFooter` porque el footer es un componente compartido y el
   proyecto ya aplica composición con `SauceHeader`.
2. `SocialNetwork` limita las redes admitidas y evita strings arbitrarios.
3. Los locators permanecen en el Page Component y los destinos esperados en el
   spec, separando estructura de página y datos de prueba.
4. `Promise.all` registra `page.waitForEvent("popup")` antes del clic y evita
   una condición de carrera.
5. `browserContext.route()` intercepta únicamente el `expectedHref` de cada
   escenario y `route.fulfill()` responde localmente con HTTP 200 y HTML mínimo.
6. No se agregó un fixture ni un script npm adicional porque el fixture
   autenticado y el tag `@social` cubren esas responsabilidades.
7. El popup conserva y valida la URL esperada; `try/finally` garantiza su cierre
   y el regreso a SauceDemo aunque falle una assertion.

### Cumplimiento de la consigna

| Requisito | Cobertura |
| --- | --- |
| Validar X, Facebook y LinkedIn | Un test independiente para cada red. |
| Validar el destino esperado | Assert exacto del atributo `href`. |
| Verificar nueva pestaña | Sincronización y captura del evento `popup`. |
| Validar el destino abierto | Assert exacto de la URL del popup. |
| Volver a SauceDemo | Cierre del popup y validación de `inventory.html`. |
| No validar contenido externo | No se inspeccionan títulos, DOM ni respuestas externas. |
| Evitar dependencia externa | Interceptación exacta y respuesta local HTTP 200. |
| Reutilizar estructura existente | Uso de POM y `authenticatedInventoryPage`. |
| Ejecución independiente | Tag `@social`. |

### Resultados reales

| Ejecución | Passed | Failed | Skipped | Flaky | Workers | Duración |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Baseline SauceDemo | 21 | 0 | N/D | N/D | 4 | 9.6 s |
| Social Links aislado anterior | 3 | 0 | 0 | 0 | 3 | 3.9 s |
| Social Links headed, control adicional | 3 | 0 | 0 | 0 | 1 | 11.7 s |
| Regresión anterior | 24 | 0 | 0 | 0 | 4 | 8.7 s |
| Social Links con interceptación | 3 | 0 | 0 | 0 | 3 | 16.5 s |
| Regresión con interceptación | 24 | 0 | 0 | 0 | 4 | 22.6 s |

La regresión mantiene los 24 casos exitosos de la última ejecución y continúa
con cero fallos, skips y resultados flaky. Frente al baseline original conserva
el incremento de tres tests. La duración aumentó de 8.7 s a 22.6 s, pero una
ejecución local aislada no se considera una medición de rendimiento ni permite
atribuir la diferencia a la interceptación.

La evidencia recuperada de `playwright-report/index.html`, generada el
2026-12-15, registra 24 tests esperados y exitosos, 4 workers y una duración de
22576.677 ms. `test-results/.last-run.json` registra estado `passed` y ningún
test fallido.

### Code Review, riesgos y hallazgos

- No se identificaron defectos bloqueantes.
- Los locators coinciden con los atributos `data-test` inspeccionados.
- No existen esperas fijas ni duplicación del flujo de login.
- Las rutas coinciden únicamente con las tres URLs esperadas, se consumen una
  vez y no interceptan tráfico de SauceDemo.
- La respuesta local elimina la dependencia de DNS, TLS y disponibilidad de las
  redes sociales durante la creación del popup.
- La URL del popup se valida además del `href`, reduciendo el riesgo de que un
  manejador de clic cambie silenciosamente el destino.
- `try/finally` garantiza el cierre del popup ante fallos de assertions.
- Riesgo residual aceptado: la prueba no confirma la disponibilidad real de las
  redes sociales; ese comportamiento está explícitamente fuera del alcance.
- Los archivos TypeScript nuevos terminan con salto de línea.
- Estado Git al cierre: rama `tp-final`, sin archivos staged, con cambios
  funcionales y documentación todavía sin commit.
- `docs/Consigna/` está ignorado y fuera del alcance del commit.

### Pendientes

- Ninguno. La actividad quedó publicada en `origin/tp-final`.

### Próximo paso recomendado

Actividad cerrada. La Actividad 2 se inició posteriormente con aprobación
explícita.

## Actividad 2 - JSON & Data Driven Testing

- Estado final: Completed.
- Fecha de cierre técnico y administrativo: 2026-12-15.
- Commit de la actividad: `bd29b76 test(saucedemo): agregar segundo escenario de checkout`.
- Commit separado de convenciones: `8fdeca0 docs: definir convenciones de commits en español`.
- Rama remota verificada: `origin/tp-final`.
- Próxima actividad funcional: Actividad 3 - Checkout Validations.

### Objetivo

Ampliar el checkout Data Driven de SauceDemo con un segundo escenario definido
en JSON, reutilizando el provider y la parametrización existentes. Los dos
escenarios debían ejecutarse de forma independiente, determinista y sin
duplicar la lógica de prueba.

### Escenarios de compra

| Escenario | Productos | Cliente | Código postal |
| --- | --- | --- | --- |
| Checkout exitoso con dos productos | Sauce Labs Backpack; Sauce Labs Bike Light | Test User | `12345` |
| Checkout exitoso con tres productos | Sauce Labs Fleece Jacket; Sauce Labs Bolt T-Shirt; Sauce Labs Onesie | Sofia Garcia | `5000` |

El escenario original se conservó sin modificaciones. El segundo escenario usa
un nombre único, una combinación de productos diferente y otros datos de
cliente.

### Datos verificados directamente en SauceDemo

| Producto | Precio observado |
| --- | ---: |
| Sauce Labs Fleece Jacket | `$49.99` |
| Sauce Labs Bolt T-Shirt | `$15.99` |
| Sauce Labs Onesie | `$7.99` |

El inventario, el carrito y el resumen mostraron los tres productos en el orden
definido por el escenario. El badge del carrito mostró `3`.

| Importe o resultado | Texto observado |
| --- | --- |
| Subtotal | `Item total: $73.97` |
| Impuesto | `Tax: $5.92` |
| Total | `Total: $79.89` |
| Confirmación | `Thank you for your order!` |

Los valores se obtuvieron de una sesión independiente de SauceDemo y se
contrastaron con `data/saucedemo-products.json`; no se utilizaron estimaciones.

### Resumen de implementación

- Se agregó un segundo registro a `saucedemo-checkout-scenarios.json` con el
  mismo esquema del escenario original.
- Se reutilizó `loadSauceDemoCheckoutScenarios()` sin modificar el provider.
- El `for...of` existente generó cuatro tests por escenario y ocho tests en
  total.
- No se crearon providers, fixtures, Page Objects ni tests adicionales.
- No se modificó `fullyParallel`; el orden de los datos es determinista y los
  tests no comparten estado.
- Durante la primera ejecución se detectó que el checkout completo podía leer
  el carrito antes de que apareciera su primer ítem.
- Se reutilizó `SauceCartPage.waitUntilLoaded()` antes de leer los nombres del
  carrito, con un comentario que documenta la condición esperada.
- No se ampliaron las assertions reservadas para la Actividad 3.

### Archivos modificados

| Archivo | Estado | Propósito |
| --- | --- | --- |
| `data/saucedemo-checkout-scenarios.json` | Modificado | Incorpora el segundo escenario y sus valores verificados. |
| `tests/saucedemo/SauceDemoCheckoutTest.spec.ts` | Modificado | Espera la carga visible del carrito antes de leer sus productos. |
| `docs/TP-ROADMAP.md` | Modificado | Sincroniza Social Links y registra las tareas verificadas de la Actividad 2. |
| `docs/TP-PROGRESS.md` | Modificado | Documenta implementación, evidencia, revisión, regresión y pendientes. |

El cambio previo de `AGENTS.md`, que exige mensajes de commit en español y
Conventional Commits, se preservó durante la actividad y quedó registrado por
separado en el commit `8fdeca0`.

### Decisiones técnicas

1. Se mantuvo el esquema JSON porque ya representa productos, cliente e
   importes esperados sin duplicar datos en el spec.
2. Se conservó el provider porque ya valida la estructura y devuelve todos los
   registros en el orden declarado.
3. Se reutilizó la parametrización existente para que agregar un registro
   genere automáticamente los mismos cuatro casos de prueba.
4. Los productos e importes se verificaron en SauceDemo antes de guardar el
   escenario, evitando copiar totales de otra compra.
5. La sincronización se resolvió con una espera condicional existente, sin
   esperas fijas ni cambios en las assertions.
6. No se agregó validación semántica preventiva al provider porque no era
   necesaria para cumplir el alcance obligatorio.
7. Las validaciones de precios individuales en carrito y resumen permanecen
   reservadas para la Actividad 3.

### Cumplimiento de la consigna

| Requisito | Cobertura |
| --- | --- |
| Al menos dos compras desde JSON | Dos registros válidos con nombres únicos. |
| Combinaciones diferentes | Dos productos en el escenario original y tres productos distintos en el nuevo. |
| Datos de cliente diferentes | Todos los campos del segundo cliente difieren del original. |
| Usar el provider existente | Ambos registros se cargan mediante `loadSauceDemoCheckoutScenarios()`. |
| No hardcodear datos en el test | Productos, cliente, importes y confirmación permanecen en el JSON. |
| Ejecución determinista | No hay selección aleatoria ni dependencias entre escenarios. |
| Reutilizar arquitectura | Se conservaron provider, fixtures, Page Objects y parametrización. |
| Verificar ambos escenarios | El spec aislado ejecutó ocho tests exitosos. |

### Resultados reales

| Ejecución | Passed | Failed | Skipped | Flaky | Workers | Duración |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Primera ejecución previa a la corrección | 7 | 1 | 0 | 0 | 4 | 4.3 s |
| Caso fallido después de la corrección | 1 | 0 | 0 | 0 | 1 | 3.6 s |
| Checkout aislado aprobado | 8 | 0 | 0 | 0 | 4 | 5.0 s |
| Repetición durante Code Review | 8 | 0 | 0 | 0 | 4 | 5.2 s |
| Regresión SauceDemo | 28 | 0 | 0 | 0 | 4 | 13.1 s |

La primera ejecución aislada expuso una condición de carrera: la navegación ya
había mostrado el carrito en la evidencia posterior, pero `getItemNames()` se
había evaluado antes de que existiera el primer elemento y devolvió una lista
vacía. Después de agregar `waitUntilLoaded()`, el caso afectado y las dos
ejecuciones completas del spec finalizaron correctamente.

La regresión final de esta actividad se distribuyó de la siguiente manera:

| Suite | Passed |
| --- | ---: |
| Checkout | 8/8 |
| Login | 3/3 |
| Inventario | 14/14 |
| Social Links | 3/3 |
| Total SauceDemo | 28/28 |

Frente al baseline histórico de 21 casos, la suite suma siete tests: tres de
Social Links y cuatro generados por el segundo escenario. Frente a la regresión
posterior a Social Links de 24 casos, suma cuatro tests. La última regresión
mantuvo cero fallos, skips y resultados flaky en Chromium.

La evidencia de `playwright-report/index.html`, generada el 2026-12-15,
registra 28 tests esperados y exitosos, 4 workers y una duración de 13144.06 ms.
`test-results/.last-run.json` registra estado `passed` y ningún test fallido.

### Code Review, riesgos y hallazgos

- No se identificaron defectos bloqueantes.
- El escenario original permanece intacto y el segundo mantiene el mismo
  esquema.
- Los nombres de escenario son únicos; productos y clientes son diferentes.
- El provider y el spec cargan ambos escenarios sin duplicación de lógica.
- Las ejecuciones aisladas confirmaron la repetibilidad del flujo.
- `fullyParallel` puede intercalar tests, pero no afecta el orden de los datos
  ni genera dependencias entre escenarios.
- Riesgo residual aceptado: el provider valida estructura, pero no comprueba
  unicidad, existencia de productos ni consistencia matemática de importes.
- Riesgo residual aceptado: los precios individuales se verificaron durante la
  preparación de datos, pero su assertion automatizada corresponde a la
  Actividad 3.
- Riesgo residual aceptado: SauceDemo no muestra los datos del cliente en el
  resumen, por lo que el flujo solo confirma que fueron aceptados.
- Los importes se almacenan como textos exactos; un cambio legítimo del catálogo
  o cálculo fiscal requerirá revisar los datos esperados.
- `git diff --check` no informó errores de espacios ni formato.

### Definition of Done

| Criterio | Estado |
| --- | --- |
| Requerimientos cubiertos | Cumplido |
| Implementación revisada | Cumplido |
| Testing aislado exitoso | Cumplido |
| Regresión SauceDemo exitosa | Cumplido |
| Evidencia registrada | Cumplido |
| Sin bloqueantes pendientes | Cumplido |
| Roadmap y progreso actualizados | Cumplido |
| Cambios comprometidos y publicados | Cumplido |

### Pendientes

- Ninguno para la Actividad 2. La implementación y su documentación quedaron
  publicadas en `origin/tp-final` mediante el commit `bd29b76`.

### Próximo paso recomendado

Solicitar aprobación explícita para iniciar la Actividad 3 - Checkout
Validations. No comenzar sus cambios durante el cierre administrativo de esta
actividad.

## Actividad 3 - Checkout Validations

- Estado: implementación, verificación, commit y push completos.
- Fecha de cierre técnico y administrativo: 2026-12-15.
- Commits publicados:
  `b333cf1 test(saucedemo): completar validaciones del checkout` y
  `6509b6f docs: documentar cierre técnico del checkout`.
- Baseline de comparación: regresión aprobada de la Actividad 2 con 28 passed,
  0 failed, 0 skipped y 0 flaky.
- Próxima actividad: Actividad 4 - GitHub Actions.

### Objetivo

Completar las validaciones de precios individuales y consistencia matemática
del checkout para los dos escenarios JSON, conservando las assertions de
productos, cantidades, importes esperados y confirmación de compra.

### Resumen de implementación

- La estudiante realizó manualmente la implementación guiada de los cambios
  principales. El bloque final de consistencia matemática y la normalización
  de formato se integraron con su autorización expresa.
- Se reutilizó `loadSauceDemoProducts()` y el catálogo existente como fuente
  única de precios esperados; no se modificaron JSON ni providers.
- Se agregó `getItemPrice(productName)` a
  `SauceCheckoutOverviewPage`, con un locator acotado al contenedor del
  resumen y verificado contra el DOM real con dos productos.
- Cada producto se resuelve por nombre contra el catálogo. Un producto ausente
  genera un error explícito antes de definir los tests.
- Se valida que cada escenario tenga una sola unidad por producto mediante un
  `Set`, precondición necesaria para sumar precios sin multiplicar cantidades.
- El flujo `completa el checkout` valida el precio individual de cada producto
  en el carrito y en el resumen para ambos escenarios.
- Los precios, subtotal, impuesto y total reales se convierten a centavos. El
  cálculo con enteros evita errores de precisión de punto flotante.
- Un importe con formato distinto de `$00.00` o de una etiqueta terminada en
  `$00.00` genera un error explícito.
- Se verifica que la suma de precios reales sea igual al subtotal real y que
  subtotal más impuesto sea igual al total, sin asumir una tasa fiscal fija.
- Se conservaron las assertions exactas contra `scenario.expected`, evitando
  que la consistencia matemática dependa únicamente de los datos esperados.

### Cobertura de los escenarios

| Escenario | Precios en carrito | Precios en resumen | Suma y subtotal | Subtotal, impuesto y total |
| --- | --- | --- | --- | --- |
| Checkout exitoso con dos productos | Cubierto | Cubierto | Cubierto | Cubierto |
| Checkout exitoso con tres productos | Cubierto | Cubierto | Cubierto | Cubierto |

### Archivos modificados

| Archivo | Propósito |
| --- | --- |
| `pages/saucedemo/SauceCheckoutOverviewPage.ts` | Expone el precio asociado a cada producto del resumen. |
| `tests/saucedemo/SauceDemoCheckoutTest.spec.ts` | Reutiliza el catálogo y agrega assertions de precios y consistencia matemática. |
| `docs/TP-ROADMAP.md` | Registra las tareas técnicas verificadas y el cierre de la actividad. |
| `docs/TP-PROGRESS.md` | Documenta implementación, cobertura, evidencia y riesgos de la actividad. |

`AGENTS.md` conserva un cambio previo y no forma parte de la Actividad 3.

### Resultados reales

| Ejecución | Passed | Failed | Skipped | Flaky | Workers | Duración |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Checkout aislado | 8 | 0 | 0 | 0 | 4 | 6.2 s |
| Regresión SauceDemo | 28 | 0 | 0 | 0 | 4 | 10.2 s |

La regresión mantuvo el resultado de la Actividad 2: 28 passed, 0 failed, 0
skipped y 0 flaky. La duración cambió de 13.1 s a 10.2 s, una variación normal
de ejecución.

### Code Review, hallazgos y riesgos

- No se identificaron defectos bloqueantes.
- Las assertions utilizan valores reales de la interfaz para los cálculos y
  fuentes independientes para comparar precios e importes esperados.
- Los locators de precios se sincronizan mediante assertions web-first; las
  páginas esperan el primer producto visible antes de leer sus datos.
- Hallazgo no bloqueante: la ejecución mostró advertencias por la combinación
  de `NO_COLOR` y `FORCE_COLOR`, sin impacto en los resultados.
- Hallazgo fuera de alcance: `git diff --check` informa una línea en blanco al
  final del cambio previo de `AGENTS.md`. Los archivos de la Actividad 3 no
  presentan errores de espacios ni formato.
- Riesgo residual aceptado: no se forzaron datos inválidos para ejecutar las
  guardas de producto inexistente o formato monetario; se verificaron mediante
  Code Review.
- Riesgo residual aceptado: un cambio legítimo de precios o textos fiscales
  exigirá actualizar los datos esperados.
- Riesgo residual aceptado: los locators por `hasText` dependen de nombres de
  producto únicos y no solapados, condición cumplida por el catálogo actual.
- Riesgo residual aceptado: si se permiten cantidades mayores a una unidad, el
  cálculo deberá multiplicar precio por cantidad.

### Definition of Done

| Criterio | Estado |
| --- | --- |
| Requerimientos cubiertos | Cumplido |
| Implementación revisada | Cumplido |
| Testing aislado exitoso | Cumplido |
| Regresión SauceDemo exitosa | Cumplido |
| Evidencia registrada | Cumplido |
| Sin bloqueantes pendientes | Cumplido |
| Roadmap y progreso actualizados | Cumplido |
| Cambios comprometidos y publicados | Cumplido |

La Actividad 3 cumple su Definition of Done. La implementación y su
documentación fueron publicadas en `origin/tp-final`.

### Pendientes

- Ninguno para la Actividad 3.

### Próximo paso recomendado

Actividad cerrada. La Actividad 4 se inició posteriormente con aprobación
explícita.

## Actividad 4 - GitHub Actions

- Estado: implementación, verificación local, commit, push y validación en
  GitHub Actions completados.
- Fecha de cierre técnico y administrativo: 2026-12-15.
- Commit publicado:
  `17d80ed ci: configurar pruebas de SauceDemo en pull requests`.
- Pull Request: `#1 - PW - TP FINAL | Automatización E2E de SauceDemo con Playwright`.
- Workflow validado: `Pruebas de SauceDemo`, ejecución `#2`.
- Rama remota verificada: `origin/tp-final`.

### Objetivo

Adaptar el workflow existente para ejecutar exclusivamente la suite de
SauceDemo ante Pull Requests hacia `main`, instalando las dependencias del
proyecto y Chromium, y publicando el reporte HTML de Playwright incluso cuando
fallen las pruebas.

### Resumen de implementación

- Se adaptó el workflow existente `.github/workflows/playwright.yml`; no se
  crearon workflows adicionales.
- El evento quedó limitado a Pull Requests dirigidos a `main`.
- Se mantuvieron `actions/checkout@v4` y `actions/setup-node@v4`.
- Las dependencias del proyecto se instalan mediante `npm ci`.
- Chromium y sus dependencias de sistema se instalan mediante
  `npx playwright install --with-deps chromium`.
- La ejecución quedó limitada a SauceDemo mediante
  `npm run test:saucedemo`.
- `actions/upload-artifact@v4` publica `playwright-report/` con una retención de
  30 días.
- La condición `${{ !cancelled() }}` permite publicar el reporte cuando las
  pruebas fallan, pero evita intentarlo si el workflow fue cancelado.
- Se agregaron nombres descriptivos y comentarios en español para facilitar la
  comprensión y defensa de la configuración.

### Archivos modificados

| Archivo | Propósito |
| --- | --- |
| `.github/workflows/playwright.yml` | Configura la ejecución de SauceDemo ante Pull Requests y publica el reporte HTML. |
| `docs/TP-ROADMAP.md` | Registra las tareas verificadas y el cierre de la actividad. |
| `docs/TP-PROGRESS.md` | Documenta implementación, resultados, decisiones y riesgos de la actividad. |

No fue necesario modificar `package.json` ni `playwright.config.ts`.

### Decisiones técnicas

- Se eliminó el evento `push` para ajustar el workflow al alcance solicitado y
  evitar ejecuciones adicionales.
- Se eliminó la referencia a `master` porque la rama base del proyecto es
  `main`.
- Se reutilizó el script existente `test:saucedemo`, evitando duplicar el
  comando de filtrado en el workflow.
- Se instaló únicamente Chromium porque es el único proyecto habilitado en
  `playwright.config.ts`.
- Se conservó `node-version: lts/*` del workflow original.
- No se agregaron dependencias ni abstracciones adicionales.

### Resultados reales

| Ejecución | Passed | Failed | Skipped | Flaky reportados | Workers | Duración |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Primera regresión válida | 27 | 1 | 0 | 0 | 4 | 14.0 s |
| Segunda regresión completa | 28 | 0 | 0 | 0 | 4 | 7.0 s |
| GitHub Actions - PR #1 | 28 | 0 | 0 | 0 | 1 | 13.4 s |

### Evidencia de GitHub Actions

- El Pull Request #1 activó correctamente el workflow.
- El job `test` finalizó con estado `success` en 1 min 8 s.
- GitHub Actions ejecutó 28 pruebas con un worker.
- Resultado: 28 passed en 13.4 s.
- La descarga del repositorio, configuración de Node.js, instalación de
  dependencias, instalación de Chromium, ejecución de SauceDemo y publicación
  del reporte finalizaron correctamente.
- El artefacto `playwright-report` fue publicado con una retención de 30 días.
- El artefacto fue descargado, descomprimido y su archivo `index.html` pudo
  abrirse correctamente.

La primera regresión válida presentó un fallo en CP-03 al encontrar vacío el
carrito después de agregar un producto desde la página de detalle. La ejecución
completa posterior pasó correctamente y recuperó el baseline de 28 casos.

La primera ejecución realizada dentro del entorno restringido fue descartada
como evidencia funcional porque Chromium no pudo iniciarse por permisos del
sandbox. Las ejecuciones registradas en la tabla se realizaron fuera de esa
restricción.

### Code Review, hallazgos y riesgos

- `git diff --check` no detectó errores de espacios ni formato en el workflow.
- La revisión confirmó que el workflow ejecuta únicamente SauceDemo.
- La configuración del reporte HTML es compatible con la ruta publicada como
  artefacto.
- No se identificaron cambios innecesarios en otros archivos del proyecto.
- Se observó un fallo transitorio de CP-03 entre dos regresiones consecutivas.
  No se modificaron el test ni sus assertions.
- En GitHub Actions, la variable `CI` activará un worker y hasta dos reintentos,
  según `playwright.config.ts`; las ejecuciones locales utilizaron cuatro
  workers y no aplicaron reintentos.
- La activación mediante Pull Request fue verificada en GitHub Actions y el
  artefacto `playwright-report` fue descargado y abierto correctamente.
- SauceDemo es una aplicación externa; su disponibilidad o rendimiento puede
  afectar la ejecución remota.

### Definition of Done

| Criterio | Estado |
| --- | --- |
| Requerimientos implementados | Cumplido |
| Configuración revisada | Cumplido |
| Validación estática | Cumplido |
| Regresión SauceDemo exitosa | Cumplido |
| Evidencia local registrada | Cumplido |
| Ejecución en GitHub Actions | Cumplido |
| Roadmap y progreso actualizados | Cumplido |
| Cambios comprometidos y publicados | Cumplido |

La Actividad 4 cumple su Definition of Done: el workflow fue validado mediante
el Pull Request #1 y el reporte de Playwright quedó disponible como artefacto.

### Pendientes

- Ninguno para la Actividad 4.

### Próximo paso recomendado

Solicitar aprobación explícita para iniciar la Actividad 5 - Final Review &
Delivery. No realizar todavía el merge del Pull Request.

## Actividad 5 - Final Review & Delivery

- Estado: revisión, documentación, regresión, evidencia y demo completadas.
- Fecha de cierre técnico: 2026-12-15.
- Rama de trabajo: `tp-final`.
- Pull Request: [#1 - PW - TP FINAL | Automatización E2E de SauceDemo con Playwright](https://github.com/YohaCortez/TP-FINAL-PW/pull/1).
- Baseline final esperado: 28 passed, 0 failed, 0 skipped y 0 flaky.

### Objetivo

Realizar la revisión integral del trabajo práctico, confirmar el cumplimiento
de la consigna, documentar la ejecución y el reporte, verificar la
reproducibilidad local y en CI, y preparar una demo de hasta cinco minutos.

### Resumen de cierre

- Se creó `README.md` con alcance, requisitos, instalación, comandos de
  ejecución, reporte local, GitHub Actions, estructura, enfoque Data Driven y
  criterios de repetibilidad.
- Se revisó el diff completo de SauceDemo respecto de `main`, sin reanalizar
  Booking ni ejercicios fuera del alcance.
- Se comprobó que los cambios no contienen `test.only`, `describe.only` ni
  esperas fijas mediante `waitForTimeout`.
- Se verificó que los locators nuevos permanezcan encapsulados en Page Objects
  y que los tests reutilicen fixtures, providers y datos existentes.
- Se ejecutó la regresión final con `npm run test:saucedemo`.
- Se confirmó la reproducibilidad mediante una ejecución local final y
  ejecuciones exitosas en GitHub Actions.
- Se revisó el Pull Request #1, su check, sus pasos y la publicación del
  artefacto `playwright-report`.
- Se preparó un guion de presentación de hasta cinco minutos con actividades,
  cambios, validaciones, resultados y cierre.
- Se corrigió el salto de línea final del workflow sin alterar su
  comportamiento.

### Archivos del cierre

| Archivo | Propósito |
| --- | --- |
| `README.md` | Documenta instalación, ejecución, reportes, arquitectura y repetibilidad. |
| `.github/workflows/playwright.yml` | Normaliza el salto de línea final del workflow verificado. |
| `docs/TP-ROADMAP.md` | Registra el cumplimiento de todas las tareas de la Actividad 5. |
| `docs/TP-PROGRESS.md` | Conserva la evidencia, revisión y Definition of Done final. |

El guion `output/documents/guion_presentacion_tp_final_saucedemo.docx` se
generó como material auxiliar local para la exposición. La carpeta `output/`
permanece ignorada y el documento no forma parte de la entrega versionada.

### Cumplimiento de la consigna

| Requisito | Evidencia |
| --- | --- |
| Enlaces de X, Facebook y LinkedIn | Tres tests independientes validan atributos, popup, destino y regreso a SauceDemo. |
| Dos compras desde JSON | Dos escenarios con productos y clientes diferentes se cargan mediante el provider existente. |
| Carrito, resumen y confirmación | Se validan productos, precios, importes, consistencia matemática y finalización. |
| Ejecución local | `npm run test:saucedemo` finalizó con 28 pruebas exitosas. |
| Pull Request y CI | El PR #1 activó correctamente el workflow de SauceDemo. |
| Reporte consultable | El artefacto `playwright-report` fue descargado y abierto. |
| README | Incluye comando, consulta del reporte y nota de repetibilidad. |
| Demo | Se preparó un guion con una duración objetivo máxima de cinco minutos. |

### Resultados finales

| Ejecución | Passed | Failed | Skipped | Flaky | Workers | Duración |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Regresión local final | 28 | 0 | 0 | 0 | 4 | 8.8 s |
| GitHub Actions - ejecución #4 | 28 | 0 | 0 | 0 | 1 | 11.8 s |

La regresión local generó `playwright-report/index.html`. El archivo
`test-results/.last-run.json` registró estado `passed` y ningún test fallido.

La ejecución #4 de GitHub Actions finalizó con estado `success`. Los pasos de
checkout, Node.js, dependencias, Chromium, pruebas y publicación del reporte
fueron exitosos. El artefacto se publicó con una retención de 30 días.

### Code Review, reproducibilidad y riesgos

- No se identificaron defectos bloqueantes.
- Los cambios respetan Page Object Model y Data Driven Testing.
- No se duplicaron login, fixtures, providers ni lógica de checkout.
- No se encontraron esperas fijas ni tests limitados mediante `.only`.
- Las navegaciones sociales se interceptan de forma controlada y no dependen
  de la disponibilidad de los sitios externos.
- Los cálculos monetarios utilizan centavos y fuentes independientes para
  validar los importes esperados.
- El fallo transitorio de CP-03 observado durante la Actividad 4 no se
  reprodujo en la regresión final ni en las ejecuciones posteriores de CI.
- Hallazgo no bloqueante: las ejecuciones locales muestran una advertencia por
  `NO_COLOR` y `FORCE_COLOR`, sin impacto en los resultados.
- Riesgo residual: SauceDemo es una aplicación externa y su disponibilidad o
  rendimiento puede afectar futuras ejecuciones.
- Riesgo residual: `node-version: lts/*` puede resolver otra versión LTS con el
  tiempo, aunque mantiene el objetivo académico de usar una versión soportada.

### Evidencia final

- Pull Request: <https://github.com/YohaCortez/TP-FINAL-PW/pull/1>.
- Workflow verificado: <https://github.com/YohaCortez/TP-FINAL-PW/actions/runs/49660805184>.
- Resultado local final: 28 passed en 8.8 s.
- Resultado CI verificado: 28 passed en 11.8 s.
- Reporte local HTML generado correctamente.
- Artefacto remoto descargado, descomprimido y abierto correctamente.
- Guion de demo `.docx` generado y revisado visualmente en cinco páginas.

### Definition of Done

| Criterio | Estado |
| --- | --- |
| Requerimientos obligatorios cubiertos | Cumplido |
| Code Review final | Cumplido |
| Regresión final exitosa | Cumplido |
| Reproducibilidad local y CI | Cumplido |
| README actualizado | Cumplido |
| Pull Request revisado | Cumplido |
| CI y artefacto verificados | Cumplido |
| Evidencia final registrada | Cumplido |
| Demo de hasta cinco minutos preparada | Cumplido |
| Roadmap y progreso actualizados | Cumplido |

La Actividad 5 cumple su Definition of Done. La entrega queda lista para la
revisión final del Pull Request y el merge con aprobación explícita.

### Pendientes

- Realizar el merge del Pull Request #1 únicamente con aprobación explícita.

### Próximo paso recomendado

Publicar el cierre, verificar el workflow del último commit y, si permanece
exitoso, solicitar autorización para realizar el merge hacia `main`.
