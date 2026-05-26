// ============================================================
//  components/DropdownSeletor.ts
//  Componente reutilizável para campos de autocomplete/lookupclear
//  do CRM que seguem o padrão: clica no input → abre popup →
//  seleciona item por texto.
//
//  Usado em: Consultor de Vendas, Consultor de Pós-Venda,
//            Mídia, Ramo de Atividade, Sexo, Departamento,
//            Cargo, Tipo de Telefone.
// ============================================================

import { FrameLocator, Locator, Page } from '@playwright/test';

export class DropdownSeletor {
  constructor(
    private readonly frame: FrameLocator,
    //private readonly page: Page,
  ) {}

  /**
   * Clica no campo de input e seleciona a opção pelo texto exato.
   * @param inputLocator  Locator do campo de disparo
   * @param opcaoTexto    Texto exato da opção a selecionar
   */
  async selecionar(inputLocator: Locator, opcaoTexto: string): Promise<void> {
    await inputLocator.click();
    const opcao = this.frame
      .locator(`//td[normalize-space()='${opcaoTexto}']`)
      .first();
    await opcao.waitFor({ state: 'visible' });
    await opcao.click();
  }

  /**
   * Clica no input de lookup e seleciona sequencialmente:
   * estado → setor → usuário (padrão do consultor de vendas/pós-venda).
   */
  async selecionarConsultor(
    inputLocator: Locator,
    estado: string,
    setor: string,
    usuario: string,
  ): Promise<void> {
    await inputLocator.click();

    const spanEstado = this.frame.locator(
      `//span[normalize-space()='${estado}']`,
    );
    await spanEstado.waitFor({ state: 'visible' });
    await spanEstado.click();

    const spanSetor = this.frame.locator(
      `//span[normalize-space()='${setor}']`,
    );
    await spanSetor.waitFor({ state: 'visible' });
    await spanSetor.click();

    const tdUsuario = this.frame.locator(
      `//td[normalize-space()='${usuario}']`,
    );
    await tdUsuario.waitFor({ state: 'visible' });
    await tdUsuario.click();
  }
}
