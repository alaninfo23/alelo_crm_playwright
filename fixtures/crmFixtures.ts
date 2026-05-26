// ============================================================
//  fixtures/crmFixtures.ts
//  Define fixtures customizados do Playwright para injetar
//  as Page Objects e os dados de teste nos specs.
//
//  Benefícios:
//  - Setup/teardown centralizado (abrir página, fechar browser)
//  - Injeção automática de dados via JSON
//  - Tipagem forte nas dependências do teste
// ============================================================

import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ParametroCnpjPage } from '../pages/ParametroCnpjPage';
import { CadastroClientePage } from '../pages/CadastroClientePage';

// Importa os dados de teste com tipagem
import { gerarTestData } from '../data/testData';

const testData = gerarTestData('numerico');

// ── Tipos dos fixtures ─────────────────────────────────────
type CrmFixtures = {
  loginPage: LoginPage;
  parametroCnpjPage: ParametroCnpjPage;
  cadastroClientePage: CadastroClientePage;
  testData: typeof testData;
};

// ── Extensão do test base do Playwright ───────────────────
export const test = base.extend<CrmFixtures>({
  /**
   * Fixture: loginPage
   * Navega para a URL base e instancia a LoginPage.
   */
  loginPage: async ({ page }, use) => {
    await page.goto('');
    await page.waitForLoadState('networkidle');
    await use(new LoginPage(page));
  },

  /**
   * Fixture: parametroCnpjPage
   * Instancia a ParametroCnpjPage (sem navegação extra — já está logado).
   */
  parametroCnpjPage: async ({ page }, use) => {
    await use(new ParametroCnpjPage(page));
  },

  /**
   * Fixture: cadastroClientePage
   * Instancia a CadastroClientePage.
   */
  cadastroClientePage: async ({ page }, use) => {
    await use(new CadastroClientePage(page));
  },

  /**
   * Fixture: testData
   * Disponibiliza os dados do JSON para os testes sem import direto.
   */
  testData: async ({}, use) => {
    await use(testData);
  },
});

// Re-exporta o expect para uso nos testes sem import duplo
export { expect };
