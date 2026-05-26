// ============================================================
//  components/EnderecoForm.ts
//  Componente responsável pelo sub-formulário de Endereço
//  dentro da tela de Cadastro de Cliente.
//  Encapsula a lógica de preenchimento e submissão do endereço,
//  mantendo o CadastroClientePage enxuto.
// ============================================================

import { FrameLocator, Page } from '@playwright/test';

export interface DadosEndereco {
  cep: string;
  numero: string;
  tipoEndereco: string;
}

export class EnderecoForm {
  constructor(
    private readonly frame: FrameLocator,
    private readonly page: Page,
  ) {}

  // ── Locators ──────────────────────────────────────────────

  private get btnAddEndereco() {
    return this.frame.locator(`//span[contains(@id,'icaddend')]`);
  }

  private get campoCEP() {
    return this.frame.locator(`//input[@name='cdnumcep']`);
  }

  private get campoNumero() {
    return this.frame.locator(`//input[@name='cdnumero']`);
  }

  private get campoTipoEndereco() {
    return this.frame.locator(`//input[@name='dsendtip']`);
  }

  private get btnSalvarEndereco() {
    return this.frame.locator(
      `//span[contains(@id,'btsalv') and contains(@class,'button_enabled')]//div[normalize-space()='Salvar']`,
    );
  }

  private get btnConfirmarEndereco() {
    return this.frame.locator(
      `//span[contains(@id,'confirmMsgBox')]//div[normalize-space()='Sim']`,
    );
  }

  private get btnFecharEndereco() {
    return this.frame.locator(
      `//span[contains(@id,'abortMsgBox')]//div[normalize-space()='Fechar']`,
    );
  }

  // ── Método principal ───────────────────────────────────────
  /**
   * Abre o formulário de endereço, preenche todos os campos e salva.
   */
  async preencher(dados: DadosEndereco): Promise<void> {
    // Abre o formulário de adição de endereço
    await this.btnAddEndereco.click();
    //await this.page.pause();

    // Preenche o CEP
    await this.campoCEP.waitFor({ state: 'visible' });
    await this.campoCEP.click();
    await this.campoCEP.clear();
    await this.campoCEP.pressSequentially(dados.cep, { delay: 100 });
    await this.page.waitForTimeout(1500);

    // Preenche o número
    await this.campoNumero.fill(dados.numero);

    // Tipo de endereço via dropdown
    await this.campoTipoEndereco.click();
    await this.frame
      .locator(`//td[normalize-space()='${dados.tipoEndereco}']`)
      .click();

    // Salva o endereço
    await this.btnSalvarEndereco.click();
    await this.btnConfirmarEndereco.click();
    await this.btnFecharEndereco.click();
  }
}
