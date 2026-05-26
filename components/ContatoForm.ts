// ============================================================
//  components/ContatoForm.ts
//  Componente responsável pelo sub-formulário de Contato
//  dentro da tela de Cadastro de Cliente.
//  Encapsula a lógica de preenchimento e submissão do contato,
//  mantendo o CadastroClientePage enxuto.
// ============================================================

import { FrameLocator, Page } from '@playwright/test';
import { DropdownSeletor } from './DropdownSeletor';

export interface DadosContato {
  nome: string;
  cpf: string;
  dataNascimento: string;
  sexo: string;
  departamento: string;
  cargo: string;
  email: string;
  tipoTelefone: string;
  ddd: string;
  telefone: string;
}

export class ContatoForm {
  private readonly dropdown: DropdownSeletor;

  constructor(
    private readonly frame: FrameLocator,
    private readonly page: Page,
  ) {
    this.dropdown = new DropdownSeletor(frame);
  }

  // ── Locators (escopo já dentro do frame) ──────────────────

  private get btnAddContato() {
    // Botão de adicionar contato — id dinâmico com prefixo
    return this.frame.locator('span[id^="icaddcnt"]').first();
  }

  private get toggleAdministrador() {
    // Toggle switch para marcar como administrador
    return this.frame.locator('input[id^="chkcntadm"] + .slider').first();
  }

  private get btnSim() {
    return this.frame.locator('div', { hasText: /^Sim$/ }).first();
  }

  private get campoNome() {
    return this.frame.locator('input[id^="nmcontat"]').first();
  }

  private get campoCPF() {
    return this.frame.locator('input[id^="cdcpfusp"]').first();
  }

  private get campoDataNascimento() {
    return this.frame.locator('input[id^="dtnascim"]').first();
  }

  private get campoSexo() {
    return this.frame.locator('input[id^="dssexomf"]').first();
  }

  private get campoDepartamento() {
    return this.frame.locator('input[id^="dsdepart"]').first();
  }

  private get campoCargo() {
    return this.frame.locator('input[id^="dscargos"]').first();
  }

  private get campoEmail() {
    return this.frame.locator('input[id^="dsemails"]').first();
  }

  private get campoTipoTelefone() {
    return this.frame.locator('input[id^="dsteltip"]').first();
  }

  private get campoDDD() {
    return this.frame.locator('input[id^="cdtelddd"]').first();
  }

  private get campoNumeroTelefone() {
    return this.frame.locator('input[id^="cdtelnum"]').first();
  }

  private get btnSalvarContato() {
    // Último botão salvar visível na página (salva o contato)
    return this.frame.locator('span[id^="btsalv"]').last();
  }

  private get btnFecharContato() {
    return this.frame.locator('div', { hasText: /^Fechar$/ }).first();
  }

  // ── Método principal ───────────────────────────────────────
  /**
   * Abre o formulário de contato, preenche todos os campos e salva.
   */
  async preencher(dados: DadosContato): Promise<void> {
    // Abre o formulário de adição de contato
    await this.btnAddContato.click();

    // Ativa o toggle de Administrador e confirma o alerta
    await this.toggleAdministrador.click();
    await this.btnSim.click();

    // Dados pessoais
    await this.campoNome.fill(dados.nome);
    await this.campoCPF.fill(dados.cpf);

    // Data de nascimento: fill direto (campo date)
    await this.campoDataNascimento.fill(dados.dataNascimento);

    // Sexo via dropdown
    await this.dropdown.selecionar(this.campoSexo, dados.sexo);

    // Departamento via dropdown
    await this.dropdown.selecionar(this.campoDepartamento, dados.departamento);

    // Cargo via dropdown
    await this.dropdown.selecionar(this.campoCargo, dados.cargo);

    // Contato
    await this.campoEmail.fill(dados.email);
    await this.dropdown.selecionar(this.campoTipoTelefone, dados.tipoTelefone);
    await this.campoDDD.fill(dados.ddd);
    await this.campoNumeroTelefone.fill(dados.telefone);

    // Salva o contato
    await this.btnSalvarContato.click();
    await this.btnSim.click();
    await this.btnFecharContato.click();

    // ✅ aguarda o sistema processar o fechamento do modal
    await this.page.waitForTimeout(2000);
  }
}
