import { Locator, Page } from "@playwright/test";

// Limita las redes sociales permitidas.
// TypeScript detectará si intentamos utilizar un nombre no contemplado.
export type SocialNetwork = "x" | "facebook" | "linkedin";

export class SauceFooter {
  private readonly page: Page;

  // Relaciona cada red social con su locator correspondiente.
  // Los selectores se basan en los atributos data-test observados en el DOM.
  private readonly socialLinks: Record<SocialNetwork, Locator>;

  constructor(page: Page) {
    this.page = page;

    this.socialLinks = {
      x: page.locator('[data-test="social-x"]'),
      facebook: page.locator('[data-test="social-facebook"]'),
      linkedin: page.locator('[data-test="social-linkedin"]'),
    };
  }

  // Devuelve el locator para que el test pueda validar atributos visibles,
  // como href, target y rel, mediante los matchers de Playwright.
  socialLink(network: SocialNetwork): Locator {
    return this.socialLinks[network];
  }

  // Espera la apertura del popup antes de realizar el clic.
  // Promise.all evita una condición de carrera entre el clic y el evento popup.
  async openSocialLink(network: SocialNetwork): Promise<Page> {
    const [popup] = await Promise.all([
      this.page.waitForEvent("popup"),
      this.socialLink(network).click(),
    ]);

    return popup;
  }
}
