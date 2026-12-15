import { expect, test } from "../fixtures/saucedemo.fixture";
import { SauceCartPage } from "../../pages/saucedemo/SauceCartPage";
import { SauceCheckoutCompletePage } from "../../pages/saucedemo/SauceCheckoutComplete";
import { SauceCheckoutInformationPage } from "../../pages/saucedemo/SauceCheckoutInformationPage";
import { SauceCheckoutOverviewPage } from "../../pages/saucedemo/SauceCheckoutOverviewPage";
import { SauceInventoryPage } from "../../pages/saucedemo/SauceInventoryPage";
import { SauceProductDetailPage } from "../../pages/saucedemo/SauceProductDetailPage";
import { loadSauceDemoLoginScenarios } from "../../utils/saucedemo/loginScenarioProvider";
import { loadSauceDemoCheckoutScenarios } from "../../utils/saucedemo/checkoutScenarioProvider";
import { loadSauceDemoProducts } from "../../utils/saucedemo/productProvider";

const validLoginScenario = loadSauceDemoLoginScenarios().find(
  (scenario) => scenario.expectedOutcome === "success",
);

if (!validLoginScenario) {
  throw new Error("No se encontró un escenario de login exitoso.");
}

// Carga una sola vez el catálogo utilizado como fuente de precios esperados.
const productCatalog = loadSauceDemoProducts();

function toCents(amountText: string): number {
  // Trabaja con enteros para evitar errores de precisión al sumar decimales.
  const match = /(?:^|: )\$(\d+)\.(\d{2})$/.exec(amountText);

  if (!match) {
    throw new Error(
      `Formato de importe inválido: "${amountText}". Se esperaba "$00.00" o una etiqueta terminada en "$00.00".`,
    );
  }

  const dollars = Number(match[1]);
  const cents = Number(match[2]);

  return dollars * 100 + cents;
}

test.describe(
  "SauceDemo - Carrito y checkout",
  { tag: ["@saucedemo", "@cart", "@checkout"] },
  () => {
    for (const scenario of loadSauceDemoCheckoutScenarios()) {
      // Los cálculos aprobados suponen que cada producto se agrega una sola vez.
      if (new Set(scenario.products).size !== scenario.products.length) {
        throw new Error(
          `${scenario.scenario}: cada producto debe aparecer una sola vez.`,
        );
      }

      // Resuelve los datos del catálogo y falla si el escenario contiene un producto inexistente.
      const expectedProducts = scenario.products.map((productName) => {
        const product = productCatalog.find(
          (catalogProduct) => catalogProduct.name === productName,
        );

        if (!product) {
          throw new Error(
            `${scenario.scenario}: "${productName}" no existe en el catálogo.`,
          );
        }

        return product;
      });

      test(
        `agrega productos al carrito (${scenario.scenario})`,
        { tag: "@cart" },
        async ({ page, sauceLoginPage }) => {
          const inventoryPage = new SauceInventoryPage(page);

          await test.step("Inicia sesión con credenciales válidas", async () => {
            await sauceLoginPage.login(
              validLoginScenario.username,
              validLoginScenario.password,
            );
            await sauceLoginPage.waitForInventoryPage();
          });

          await test.step("Agrega los productos del escenario", async () => {
            for (const product of scenario.products) {
              await inventoryPage.addProductToCart(product);
            }
            expect(await inventoryPage.getCartBadgeText()).toBe(
              String(scenario.products.length),
            );
          });

          await test.step("Verifica los productos en el carrito", async () => {
            await inventoryPage.openCart();
            const cartPage = new SauceCartPage(page);
            await cartPage.waitUntilLoaded();
            expect(await cartPage.getItemCount()).toBe(scenario.products.length);
            expect(await cartPage.getItemNames()).toEqual(scenario.products);
          });
        },
      );

      test(
        `elimina un producto del carrito (${scenario.scenario})`,
        { tag: "@cart" },
        async ({ page, sauceLoginPage }) => {
          const inventoryPage = new SauceInventoryPage(page);
          const cartPage = new SauceCartPage(page);

          await test.step("Inicia sesión y prepara el carrito", async () => {
            await sauceLoginPage.login(
              validLoginScenario.username,
              validLoginScenario.password,
            );
            await sauceLoginPage.waitForInventoryPage();
            for (const product of scenario.products) {
              await inventoryPage.addProductToCart(product);
            }
            await inventoryPage.openCart();
            await cartPage.waitUntilLoaded();
          });

          await test.step("Elimina el primer producto del carrito", async () => {
            await cartPage.removeProduct(scenario.products[0]);
          });

          await test.step("Verifica que solo queden los productos esperados", async () => {
            expect(await cartPage.getItemCount()).toBe(
              scenario.products.length - 1,
            );
            expect(await cartPage.getItemNames()).toEqual(
              scenario.products.slice(1),
            );
          });
        },
      );

      test(
        `alterna agregar y quitar un producto (${scenario.scenario})`,
        async ({ page, sauceLoginPage }) => {
          const inventoryPage = new SauceInventoryPage(page);
          const productDetailPage = new SauceProductDetailPage(page);

          await test.step("Inicia sesión y abre el detalle del producto", async () => {
            await sauceLoginPage.login(
              validLoginScenario.username,
              validLoginScenario.password,
            );
            await sauceLoginPage.waitForInventoryPage();
            await inventoryPage.openProductDetail(scenario.products[0]);
            await productDetailPage.waitUntilLoaded();
          });

          await test.step("Agrega el producto y verifica el botón de quitar", async () => {
            expect(await productDetailPage.isAddToCartButtonVisible()).toBe(true);
            await productDetailPage.toggleAddToCart();
            expect(await productDetailPage.isRemoveButtonVisible()).toBe(true);
          });

          await test.step("Quita el producto y verifica que el carrito quede vacío", async () => {
            await productDetailPage.toggleAddToCart();
            expect(await productDetailPage.isAddToCartButtonVisible()).toBe(true);
            expect(await inventoryPage.isCartBadgeVisible()).toBe(false);
          });
        },
      );

      test(
        `completa el checkout (${scenario.scenario})`,
        { tag: "@smoke" },
        async ({ page, sauceLoginPage }) => {
          const inventoryPage = new SauceInventoryPage(page);
          const cartPage = new SauceCartPage(page);
          const informationPage = new SauceCheckoutInformationPage(page);
          const overviewPage = new SauceCheckoutOverviewPage(page);
          const completePage = new SauceCheckoutCompletePage(page);

          await test.step("Inicia sesión y agrega los productos", async () => {
            await sauceLoginPage.login(
              validLoginScenario.username,
              validLoginScenario.password,
            );
            await sauceLoginPage.waitForInventoryPage();
            for (const product of scenario.products) {
              await inventoryPage.addProductToCart(product);
            }
            await inventoryPage.openCart();
            // Espera el primer ítem visible para evitar leer el carrito
            // antes de que termine la navegación.
            await cartPage.waitUntilLoaded();
            expect(await cartPage.getItemNames()).toEqual(scenario.products);
            // Comprueba cada precio del carrito contra la fuente única del catálogo.
            for (const product of expectedProducts) {
              await expect(cartPage.getItemPrice(product.name)).toHaveText(
                product.price,
              );
            }
          });

          await test.step("Completa los datos de envío", async () => {
            await cartPage.checkout();
            await informationPage.fillDataAndContinue(
              scenario.customer.firstName,
              scenario.customer.lastName,
              scenario.customer.postalCode,
            );
          });

          await test.step("Verifica el resumen y los importes del pedido", async () => {
            await overviewPage.waitUntilLoaded();
            expect(await overviewPage.getItemCount()).toBe(
              scenario.products.length,
            );
            expect(await overviewPage.getItemNames()).toEqual(scenario.products);
            // Conserva los precios reales del resumen para calcular luego el subtotal.
            const displayedItemPrices: string[] = [];

            for (const product of expectedProducts) {
              const itemPrice = overviewPage.getItemPrice(product.name);

              await expect(itemPrice).toHaveText(product.price);
              displayedItemPrices.push(await itemPrice.innerText());
            }
            const displayedSubtotal = await overviewPage.getSubtotal();
            const displayedTax = await overviewPage.getTax();
            const displayedTotal = await overviewPage.getTotal();

            // Suma los precios reales mostrados para comprobar el subtotal de la interfaz.
            const calculatedSubtotal = displayedItemPrices.reduce(
              (accumulated, priceText) => accumulated + toCents(priceText),
              0,
            );

            const subtotalInCents = toCents(displayedSubtotal);
            const taxInCents = toCents(displayedTax);
            const totalInCents = toCents(displayedTotal);

            expect(calculatedSubtotal).toBe(subtotalInCents);

            // Comprueba la relación entre importes sin asumir una tasa fiscal fija.
            expect(subtotalInCents + taxInCents).toBe(totalInCents);

            // Mantiene las validaciones exactas definidas por el escenario.
            expect(displayedSubtotal).toBe(scenario.expected.subtotal);
            expect(displayedTax).toBe(scenario.expected.tax);
            expect(displayedTotal).toBe(scenario.expected.total);
          });

          await test.step("Finaliza el pedido y verifica la confirmación", async () => {
            await overviewPage.finish();
            await expect
              .poll(() => completePage.getCompleteHeaderText())
              .toBe(scenario.expected.confirmation);
          });
        },
      );
    }
  },
);
