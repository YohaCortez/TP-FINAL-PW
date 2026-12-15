# TP Final - Progress

## Estado general

- [x] Configuración Git y GitHub
- [x] Creación de rama tp-final
- [x] Validación de estructura
- [x] Baseline: 21/21 passed
- [x] Inspección DOM de redes sociales
- [x] Implementación de redes sociales
- [x] Escenarios JSON
- [ ] Validaciones de checkout
- [ ] GitHub Actions
- [ ] README
- [ ] Regresión final
- [ ] Pull Request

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
