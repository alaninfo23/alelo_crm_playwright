// ============================================================
//  pages/LoginPage.ts
//  Responsável por toda a interação com a tela de login.
//  ⚠️  IFRAME: O formulário de login fica dentro do iframe "pm".
//      Usamos page.frameLocator('#pm') para acessá-lo de forma
//      robusta, sem switchTo nem waits manuais.
// ============================================================

import { Page, FrameLocator } from '@playwright/test';

export class LoginPage {
  // ── Referência ao iframe do login ──────────────────────────
  // frameLocator cria um "scope" isolado; todos os locators
  // filhos já trabalham dentro desse frame automaticamente.
  private readonly frame: FrameLocator;

  constructor(private readonly page: Page) {
    // 🔑 IFRAME — acessa o frame pelo seletor CSS do elemento <frame>/<iframe>
    this.frame = page.frameLocator('frame[name="pm"]');
  }

  // ── Locators (dentro do frame) ─────────────────────────────
  // Usamos getByRole e getByLabel sempre que possível para
  // garantir acessibilidade e resiliência a mudanças de id/css.
  private get usernameInput() {
    return this.frame.locator('#username');
  }

  private get passwordInput() {
    return this.frame.locator('#password');
  }

  private get loginButton() {
    return this.frame.locator('#btentrar');
  }

  // ── Ação pública ───────────────────────────────────────────
  /**
   * Realiza o login no CRM.
   * @param username  Login do usuário
   * @param password  Senha do usuário
   */
  async login(username: string, password: string): Promise<void> {
    // Playwright aguarda o frame estar disponível automaticamente
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
