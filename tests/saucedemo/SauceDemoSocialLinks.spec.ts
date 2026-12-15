import { expect, test } from "../fixtures/saucedemo.fixture";
import type { SocialNetwork } from "../../pages/saucedemo/SauceFooter";

// Define la información esperada para cada enlace.
// Los destinos son datos de prueba y no forman parte del Page Object.
type SocialLinkScenario = {
  name: string;
  network: SocialNetwork;
  expectedHref: string;
};

// Los escenarios se mantienen en una colección para generar un test
// independiente por cada red social.
const SOCIAL_LINKS: SocialLinkScenario[] = [
  {
    name: "X",
    network: "x",
    expectedHref: "https://x.com/saucelabs",
  },
  {
    name: "Facebook",
    network: "facebook",
    expectedHref: "https://www.facebook.com/saucelabs",
  },
  {
    name: "LinkedIn",
    network: "linkedin",
    expectedHref: "https://www.linkedin.com/company/sauce-labs/",
  },
];

test.describe(
  "SauceDemo - Redes sociales",
  // @saucedemo incluye estos tests en la regresión general.
  // @social permite ejecutarlos de manera independiente.
  { tag: ["@saucedemo", "@social"] },
  () => {
    for (const social of SOCIAL_LINKS) {
      test(
        `valida el enlace social de ${social.name}`,
        async ({ page, authenticatedInventoryPage: inventory }) => {
          // El fixture ya realizó el login y entregó el inventario cargado.
          // Desde ese Page Object accedemos al componente del footer.
          const socialLink = inventory.footer.socialLink(social.network);

          await test.step(
            "Valida la visibilidad y los atributos del enlace",
            async () => {
              await expect(socialLink).toBeVisible();

              // El href comprueba el destino configurado en SauceDemo.
              // No es necesario inspeccionar el contenido del sitio externo.
              await expect(socialLink).toHaveAttribute(
                "href",
                social.expectedHref,
              );

              // Estos atributos indican que el enlace debe abrirse en
              // una pestaña nueva sin enviar información del origen.
              await expect(socialLink).toHaveAttribute("target", "_blank");
              await expect(socialLink).toHaveAttribute("rel", "noreferrer");
            },
          );

          await test.step(
            "Intercepta únicamente la navegación hacia la red social",
            async () => {
              // La ruta se registra en el BrowserContext porque page.route()
              // no intercepta la primera solicitud de una página popup.
              await page.context().route(
                social.expectedHref,
                async (route) => {
                  // Se responde localmente para no depender de DNS, TLS ni de
                  // la disponibilidad del sitio externo.
                  await route.fulfill({
                    status: 200,
                    contentType: "text/html",
                    body: "<!doctype html><html><body></body></html>",
                  });
                },
                { times: 1 },
              );
            },
          );

          const popup = await test.step(
            "Abre el enlace en una nueva pestaña",
            async () => {
              // El método devuelve la Page que representa la nueva pestaña.
              return inventory.footer.openSocialLink(social.network);
            },
          );

          try {
            await test.step(
              "Valida la URL de la nueva pestaña",
              async () => {
                // Confirma que la nueva pestaña realmente fue creada.
                expect(popup.isClosed()).toBe(false);
                await expect(popup).toHaveURL(social.expectedHref);
              },
            );
          } finally {
            await test.step(
              "Cierra la pestaña externa y continúa en SauceDemo",
              async () => {
                // El finally garantiza el cierre aunque falle una assertion.
                if (!popup.isClosed()) {
                  await popup.close();
                }

                expect(popup.isClosed()).toBe(true);

                // Se vuelve explícitamente a la pestaña original.
                await page.bringToFront();

                // Comprueba que SauceDemo continúa en la página de inventario.
                await expect(page).toHaveURL(/inventory\.html$/);
                await inventory.waitUntilLoaded();
              },
            );
          }
        },
      );
    }
  },
);
