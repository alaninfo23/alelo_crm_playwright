// ============================================================
//  pages/CadastroClientePage.ts
//  Responsável pelo fluxo completo de cadastro de cliente no CRM.
//
//  ⚠️  IFRAME: Todo o conteúdo fica dentro do frame "pm".
//      Delegamos o acesso ao ContatoForm e DropdownSeletor,
//      que recebem o mesmo frameLocator.
// ============================================================

import { Page, FrameLocator, expect } from '@playwright/test';
import { ContatoForm, DadosContato } from '../components/ContatoForm';
import { DropdownSeletor } from '../components/DropdownSeletor';
import { EnderecoForm, DadosEndereco } from '../components/EnderecoForm';

export interface DadosConsultor {
  estado: string;
  setor: string;
  usuario: string;
}

export interface DadosCliente {
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  consultorVendas: DadosConsultor;
  consultorPosVenda: DadosConsultor;
  canalEntrada: string;
  midia: string;
  ramoAtividade: string;
  contato: DadosContato;
  endereco: DadosEndereco;
}

export class CadastroClientePage {
  // ── Referência ao iframe principal ────────────────────────
  // 🔑 IFRAME — reutiliza o mesmo frame "pm" pós-login
  private readonly frame: FrameLocator;

  // Componentes filhos que também operam dentro do frame
  private readonly contatoForm: ContatoForm;
  private readonly dropdown: DropdownSeletor;
  private readonly enderecoForm: EnderecoForm;

  constructor(private readonly page: Page) {
    this.frame = page.frameLocator('frame[name="pm"]');
    this.contatoForm = new ContatoForm(this.frame, this.page);
    this.dropdown = new DropdownSeletor(this.frame);
    this.enderecoForm = new EnderecoForm(this.frame, this.page);
  }

  // ── Locators ───────────────────────────────────────────────

  /** Ícone/imagem de acesso ao módulo Clientes */
  private get iconClientes() {
    return this.frame.locator('img[onclick*="clientes"]');
  }

  private get btnIncluir() {
    return this.frame.locator('span', {
      has: this.frame.locator('div', { hasText: /^Incluir$/ }),
    });
  }

  private get campoRazaoSocial() {
    return this.frame.locator(
      'div#razao input[name="nmrazaos"]:not([disabled])',
    );
  }

  private get campoNomeFantasia() {
    return this.frame.locator('input[name="nmfantas"][style*="width: 100%"]');
  }

  private get campoCNPJ() {
    return this.frame.locator(
      'td.tdbottom[width="110"] input[name="cdcdcnpj"]',
    );
  }

  private get campoConsultorVendas() {
    return this.frame.locator(
      'td:has(b:text-is("Consultor de Vendas")) input[name="nmvenusu"]',
    );
  }

  private get campoConsultorPosVenda() {
    return this.frame.locator(
      'td:has(b:text-is("Consultor de Pós-Venda")) input[name="nmrepusu"]',
    );
  }

  private get btnCanalEntrada() {
    return this.frame
      .locator('b:text-is("Canal de entrada")')
      .locator('..')
      .locator('img.imgclick');
  }

  private get campoMidia() {
    return this.frame.locator(
      'td:has(b:text-is("Mídia")) input[name="dsmidias"]',
    );
  }

  private get campoRamoAtividade() {
    return this.frame.locator(
      'td:has(b:text-is("Ramo de Atividade")) input[name="dsramati"]',
    );
  }

  /** Botão Salvar principal (último na página) */
  private get btnSalvar() {
    return this.frame.locator('span[id^="btsalv"]').last();
  }

  private get btnSim() {
    return this.frame.locator('div', { hasText: /^Sim$/ }).first();
  }

  private get btnFechar() {
    return this.frame.locator('div', { hasText: /^Fechar$/ }).first();
  }

  /** Botão de fechar janela de bug (pode não existir) */
  private get btnFecharBug() {
    return this.frame.locator('span[id^="abortMsgBox"]');
  }

  // ── Fluxo principal ────────────────────────────────────────
  /**
   * Executa o cadastro completo de um cliente.
   * @param dados  Objeto com todos os dados do cliente
   */
  async cadastrar(dados: DadosCliente): Promise<void> {
    await this.abrirModuloClientes();
    await this.clicarIncluir();
    await this.preencherDadosPrincipais(dados);
    await this.preencherConsultorVendas(dados.consultorVendas);
    await this.preencherConsultorPosVenda(dados.consultorPosVenda);
    await this.preencherCanalEntrada(dados.canalEntrada);
    await this.preencherMidia(dados.midia);
    await this.preencherRamoAtividade(dados.ramoAtividade);
    await this.salvarCliente();
    await this.contatoForm.preencher(dados.contato);
    await this.enderecoForm.preencher(dados.endereco);
  }

  // ── Etapas privadas ────────────────────────────────────────

  private async abrirModuloClientes(): Promise<void> {
    await this.iconClientes.click();
  }

  private async clicarIncluir(): Promise<void> {
    await this.btnIncluir.click();
  }

  private async preencherDadosPrincipais(dados: DadosCliente): Promise<void> {
    await this.campoRazaoSocial.fill(dados.razaoSocial);
    await this.campoNomeFantasia.fill(dados.nomeFantasia);

    const cnpj = this.campoCNPJ;
    await cnpj.click();
    await cnpj.fill(dados.cnpj);
  }

  private async preencherConsultorVendas(dados: DadosConsultor): Promise<void> {
    await this.dropdown.selecionarConsultor(
      this.campoConsultorVendas,
      dados.estado,
      dados.setor,
      dados.usuario,
    );
  }

  private async preencherConsultorPosVenda(
    dados: DadosConsultor,
  ): Promise<void> {
    await this.dropdown.selecionarConsultor(
      this.campoConsultorPosVenda,
      dados.estado,
      dados.setor,
      dados.usuario,
    );
  }

  private async preencherCanalEntrada(canal: string): Promise<void> {
    await this.btnCanalEntrada.click();
    await this.frame
      .locator(`//td[normalize-space()='${canal}']`)
      .first()
      .waitFor({ state: 'visible' });
    await this.frame
      .locator(`//td[normalize-space()='${canal}']`)
      .first()
      .click();
  }

  private async preencherMidia(midia: string): Promise<void> {
    await this.campoMidia.click();
    // Mídia usa elemento ancestral com onclick (Bancos etc.)
    await this.frame
      .locator(`*:text-is("${midia}")`)
      .locator(
        'xpath=ancestor::*[@onclick or contains(@style,"cursor: pointer")][1]',
      )
      .click();
  }

  private async preencherRamoAtividade(ramo: string): Promise<void> {
    await this.dropdown.selecionar(this.campoRamoAtividade, ramo);
  }

  private async salvarCliente(): Promise<void> {
    // Primeiro Salvar + confirmações
    await this.btnSalvar.click();
    await this.btnSim.click();
    await this.btnSim.click();
    await this.btnFechar.click();

    // Fecha janela de bug caso exista (elemento opcional)
    const bugButtons = await this.btnFecharBug.all();
    if (bugButtons.length > 0) {
      await bugButtons[bugButtons.length - 1].click();
    }
  }
}
