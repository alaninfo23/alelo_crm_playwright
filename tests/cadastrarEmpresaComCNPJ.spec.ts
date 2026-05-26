import { test } from '../fixtures/crmFixtures';
import { gerarTestData } from '../data/testData';

const dadosLogin = gerarTestData('numerico');

test.describe('Fluxo Crítico — Empresa com Configuração de CNPJ', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.login(
      dadosLogin.credentials.username,
      dadosLogin.credentials.password,
    );
  });

  test('Cadastrar cliente com CNPJ Numérico e Parâmetro OFF', async ({
    parametroCnpjPage,
    cadastroClientePage,
  }) => {
    const dados = gerarTestData('numerico');
    await parametroCnpjPage.alterarFormatoCNPJ(dados.parametroCnpj.OFF);
    await cadastroClientePage.cadastrar({
      razaoSocial: dados.cliente.razaoSocial,
      nomeFantasia: dados.cliente.nomeFantasia,
      cnpj: dados.cliente.cnpj,
      consultorVendas: dados.cliente.consultorVendas,
      consultorPosVenda: dados.cliente.consultorPosVenda,
      canalEntrada: dados.cliente.canalEntrada,
      midia: dados.cliente.midia,
      ramoAtividade: dados.cliente.ramoAtividade,
      contato: dados.cliente.contato,
      endereco: dados.cliente.endereco,
    });
  });

  test('Cadastrar cliente com CNPJ Numérico e Parâmetro ON', async ({
    parametroCnpjPage,
    cadastroClientePage,
  }) => {
    const dados = gerarTestData('numerico');
    await parametroCnpjPage.alterarFormatoCNPJ(dados.parametroCnpj.ON);
    await cadastroClientePage.cadastrar({
      razaoSocial: dados.cliente.razaoSocial,
      nomeFantasia: dados.cliente.nomeFantasia,
      cnpj: dados.cliente.cnpj,
      consultorVendas: dados.cliente.consultorVendas,
      consultorPosVenda: dados.cliente.consultorPosVenda,
      canalEntrada: dados.cliente.canalEntrada,
      midia: dados.cliente.midia,
      ramoAtividade: dados.cliente.ramoAtividade,
      contato: dados.cliente.contato,
      endereco: dados.cliente.endereco,
    });
  });

  test('Cadastrar cliente com CNPJ Alfanumérico e Parâmetro ON', async ({
    parametroCnpjPage,
    cadastroClientePage,
  }) => {
    const dados = gerarTestData('alfanumerico');
    await parametroCnpjPage.alterarFormatoCNPJ(dados.parametroCnpj.ON);
    await cadastroClientePage.cadastrar({
      razaoSocial: dados.cliente.razaoSocial,
      nomeFantasia: dados.cliente.nomeFantasia,
      cnpj: dados.cliente.cnpj,
      consultorVendas: dados.cliente.consultorVendas,
      consultorPosVenda: dados.cliente.consultorPosVenda,
      canalEntrada: dados.cliente.canalEntrada,
      midia: dados.cliente.midia,
      ramoAtividade: dados.cliente.ramoAtividade,
      contato: dados.cliente.contato,
      endereco: dados.cliente.endereco,
    });
  });
});
