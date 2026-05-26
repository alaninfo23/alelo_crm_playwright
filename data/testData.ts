import 'dotenv/config';
import { gerarDadosCliente, TipoCnpj } from '../utils/gerarDados';

export function gerarTestData(tipoCnpj: TipoCnpj = 'numerico') {
  const { razaoSocial, nomeFantasia, cnpj } = gerarDadosCliente(tipoCnpj);

  return {
    credentials: {
      username: process.env.CRM_USERNAME!,
      password: process.env.CRM_PASSWORD!,
    },
    parametroCnpj: {
      OFF: 'N',
      ON: 'S',
    },
    cliente: {
      razaoSocial: razaoSocial,
      nomeFantasia: nomeFantasia,
      cnpj: cnpj,
      consultorVendas: {
        estado: 'ACRE',
        setor: 'ADMINISTRATIVO',
        usuario: 'HEWERTON QUESADA CERDAN',
      },
      consultorPosVenda: {
        estado: 'ACRE',
        setor: 'ADMINISTRATIVO',
        usuario: 'HEWERTON QUESADA CERDAN',
      },
      canalEntrada: 'TRICARD',
      midia: 'Bancos',
      ramoAtividade: 'Comércio - Outros',
      contato: {
        nome: 'JOSE ALAN DOS SANTOS ROCHA',
        cpf: '04694796399',
        dataNascimento: '01/01/1990',
        sexo: 'MASCULINO',
        departamento: 'ADMINISTRATIVO',
        cargo: 'ADMINISTRADOR (A)',
        email: 'jrocha.ciet@alelo.com.br',
        tipoTelefone: 'CELULAR',
        ddd: '89',
        telefone: '999796654',
      },
      endereco: {
        cep: '01310100',
        numero: '1000',
        tipoEndereco: 'Cobrança',
      },
    },
  };
}
