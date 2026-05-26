// ============================================================
//  pages/ParametroCnpjPage.ts
//  Responsável pelo fluxo: Parâmetros → Parâmetros do Sistema
//  → localizar CNPJ_ALFANUMERICO_ATIVO → editar → salvar.
//
//  ⚠️  IFRAME: Todo o conteúdo pós-login também fica dentro
//      do frame "pm". O frameLocator é reutilizado aqui.
// ============================================================

import { Page, FrameLocator, expect } from '@playwright/test';

export class ParametroCnpjPage {
  // ── Referência ao iframe principal ────────────────────────
  private readonly frame: FrameLocator;

  constructor(private readonly page: Page) {
    // 🔑 IFRAME — mesmo frame do login; após autenticação o
    // conteúdo continua renderizado dentro de "pm".
    this.frame = page.frameLocator('frame[name="pm"]');
  }

  // ── Locators ───────────────────────────────────────────────
  private get menuParametros() {
    return this.frame.locator("//a[normalize-space()='Parâmetros']");
  }

  private get menuParametrosSistema() {
    return this.frame.locator("//a[normalize-space()='Parâmetros do Sistema']");
  }

  private get parametroCnpjItem() {
    return this.frame.locator(
      "//span[@class='sgrid_cell' and normalize-space()='CNPJ_ALFANUMERICO_ATIVO']",
    );
  }

  private get campoValor() {
    return this.frame.locator("//textarea[@name='vl_parame_par']");
  }

  private get btnSalvar() {
    return this.frame.locator(
      "//span[contains(@class,'button_enabled')]//div[@class='button_text' and normalize-space()='Salvar']",
    );
  }

  private get btnSim() {
    return this.frame.locator(
      "//span[contains(@class,'button_enabled')]//div[@class='button_text' and normalize-space()='Sim']",
    );
  }

  private get msgSucesso() {
    return this.frame.locator('b', {
      hasText: 'Os dados foram gravados com sucesso!',
    });
  }

  private get btnFechar() {
    return this.frame.locator(
      "//span[contains(@id,'abortMsgBox')]//div[@class='button_text' and normalize-space()='Fechar']",
    );
  }

  private get btnSair() {
    return this.frame.locator(
      "//span[starts-with(@id,'btnsair')]//div[normalize-space()='Sair']",
    );
  }

  // ── Fluxo principal ────────────────────────────────────────
  /**
   * Altera o valor do parâmetro CNPJ_ALFANUMERICO_ATIVO.
   * @param valor  Novo valor a ser gravado (ex: "N" ou "S")
   */
  async alterarFormatoCNPJ(valor: string): Promise<void> {
    await this.abrirMenuParametros();
    await this.abrirParametrosSistema();
    await this.editarParametroCNPJ(valor);
    await this.salvarConfiguracao();
    await this.validarSucesso();
    await this.fecharMensagem();
    await this.sairDoSistema();
  }

  // ── Etapas privadas ────────────────────────────────────────
  private async abrirMenuParametros(): Promise<void> {
    await this.menuParametros.click({ force: true });
    await this.page.waitForTimeout(500); // ✅ aguarda o submenu abrir
  }

  private async abrirParametrosSistema(): Promise<void> {
    await this.menuParametrosSistema.click({ force: true });
  }

  private async editarParametroCNPJ(valor: string): Promise<void> {
    // Playwright aguarda o elemento estar visível e habilitado
    await this.parametroCnpjItem.dblclick();

    const campo = this.campoValor;
    await campo.click();
    await campo.fill(''); // limpa o campo
    await campo.fill(valor); // preenche com o novo valor
  }

  private async salvarConfiguracao(): Promise<void> {
    await this.btnSalvar.click();
    await this.btnSim.click();
  }

  private async validarSucesso(): Promise<void> {
    // Assert explícito — falha com mensagem clara se não aparecer
    await expect(this.msgSucesso).toBeVisible();
  }

  private async fecharMensagem(): Promise<void> {
    await this.btnFechar.click();
  }

  private async sairDoSistema(): Promise<void> {
    await this.btnSair.click();
  }
}
