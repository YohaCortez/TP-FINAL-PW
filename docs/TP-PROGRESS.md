# TP Final - Progress

## Estado general

- [x] Configuración Git y GitHub
- [x] Creación de rama tp-final
- [x] Validación de estructura
- [x] Baseline: 21/21 passed
- [x] Inspección DOM de redes sociales
- [x] Implementación de redes sociales
- [ ] Escenarios JSON
- [ ] Validaciones de checkout
- [ ] GitHub Actions
- [ ] README
- [ ] Regresión final
- [ ] Pull Request

## Actividad 1 - Social Links

- Estado: implementación y verificación completas.
- Fecha de cierre técnico: 2026-12-15.
- Pendiente administrativo: commit y push, sujetos a autorización.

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

- [ ] Preparar y realizar commit con autorización.
- [ ] Realizar push con autorización.
- [ ] Iniciar la Actividad 2 solamente después de aprobación explícita.

### Próximo paso recomendado

Revisar los resultados finales y autorizar, si corresponde, la preparación del
commit. No iniciar todavía los escenarios JSON.
