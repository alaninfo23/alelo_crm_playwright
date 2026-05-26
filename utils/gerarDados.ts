export type TipoCnpj = 'numerico' | 'alfanumerico';

export function gerarDadosCliente(tipoCnpj: TipoCnpj = 'numerico') {
  const timestamp = Date.now();

  return {
    razaoSocial: `TESTE_PW_LTDA_${timestamp}`,
    nomeFantasia: `TESTE_PW_${timestamp}`,
    cnpj:
      tipoCnpj === 'alfanumerico'
        ? gerarCnpjAlfanumerico()
        : gerarCnpjNumerico(),
  };
}

// ── CNPJ numérico válido ───────────────────────────────────
function gerarCnpjNumerico(): string {
  const n = () => Math.floor(Math.random() * 9);

  const cnpj = [n(), n(), n(), n(), n(), n(), n(), n(), 0, 0, 0, 1];

  const d1 = calcularDigitoNum(cnpj, [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  cnpj.push(d1);

  const d2 = calcularDigitoNum(cnpj, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  cnpj.push(d2);

  return cnpj.join('');
}

// ── Cálculo dígito verificador ─────────────────────────────
function calcularDigitoNum(cnpj: number[], pesos: number[]): number {
  const soma = cnpj.reduce((acc, val, i) => acc + val * pesos[i], 0);
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

// ── CNPJ alfanumérico válido (baseado na Receita Federal) ──
function gerarCnpjAlfanumerico(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const aleatorio = () => chars[Math.floor(Math.random() * chars.length)];

  // garante pelo menos 1 letra para ser alfanumérico de verdade
  const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const aleatorioLetra = () =>
    letras[Math.floor(Math.random() * letras.length)];

  // 8 caracteres base (pelo menos 1 letra) + filial 0001
  const base = `${aleatorioLetra()}${aleatorio()}${aleatorio()}${aleatorio()}${aleatorio()}${aleatorio()}${aleatorio()}${aleatorio()}0001`;

  // calcula os DVs usando o algoritmo da Receita Federal
  const dv = calcularDVAlfanumerico(base);

  return `${base}${dv}`;
}

function calcularDVAlfanumerico(cnpj12: string): string {
  const valorBase = '0'.charCodeAt(0);
  const pesos = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

  let soma1 = 0;
  let soma2 = 0;

  for (let i = 0; i < 12; i++) {
    const ascii = cnpj12.charCodeAt(i) - valorBase;
    soma1 += ascii * pesos[i + 1];
    soma2 += ascii * pesos[i];
  }

  const dv1 = soma1 % 11 < 2 ? 0 : 11 - (soma1 % 11);
  soma2 += dv1 * pesos[12];
  const dv2 = soma2 % 11 < 2 ? 0 : 11 - (soma2 % 11);

  return `${dv1}${dv2}`;
}
