# ============================================================
#  COMANDOS DE TERMINAL — Setup completo do projeto
# ============================================================

# 1. Criar pasta do projeto e entrar nela
mkdir alelo-crm-playwright && cd alelo-crm-playwright

# 2. Inicializar o Node.js
npm init -y

# 3. Instalar Playwright com TypeScript (interactive setup)
npm init playwright@latest
# Quando solicitado:
#   ✔ TypeScript
#   ✔ tests (pasta de testes)
#   ✔ GitHub Actions? → No (opcional)
#   ✔ Install Playwright browsers? → Yes

# 4. Instalar dependências adicionais
npm install -D @playwright/test typescript ts-node dotenv

# 5. Instalar apenas o Chromium (recomendado para este projeto)
npx playwright install chromium

# ============================================================
#  EXECUTAR OS TESTES
# ============================================================

# Rodar todos os testes (headless)
npx playwright test

# Rodar em modo headed (browser visível)
npx playwright test --headed

# Rodar um único teste pelo título
npx playwright test -g "deve cadastrar empresa com configuração de CNPJ"

# Rodar em modo debug (passo a passo)
npx playwright test --debug

# Rodar com Workers limitados (sequencial)
npx playwright test --workers=1

# Abrir o relatório HTML após execução
npx playwright show-report
