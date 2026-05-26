// ============================================================
//  utils/frameHelper.ts
//  Utilitários para trabalhar com iframes no Playwright.
//  Centraliza as melhores práticas de acesso a frames.
// ============================================================

import { Page, FrameLocator } from '@playwright/test';

/**
 * Retorna um FrameLocator para o frame principal do CRM ("pm").
 *
 * ✅ Boas práticas aplicadas:
 *  - frameLocator cria um scope lazy (não faz switchTo imediato)
 *  - Playwright aguarda automaticamente o frame estar disponível
 *  - Suporta tanto <frame> quanto <iframe> com o mesmo seletor
 *  - Não precisa de waitForSelector manual
 *
 * @param page  Instância da Page do Playwright
 */
export function getMainFrame(page: Page): FrameLocator {
  return page.frameLocator('frame#pm, iframe#pm');
}

/**
 * Retorna um FrameLocator para um frame aninhado (frame dentro de frame).
 * Use quando o sistema tiver iframes dentro de iframes.
 *
 * @param parentFrame  Frame pai (FrameLocator)
 * @param selector     Seletor CSS do frame filho
 */
export function getNestedFrame(
  parentFrame: FrameLocator,
  selector: string,
): FrameLocator {
  return parentFrame.frameLocator(selector);
}

/**
 * Exemplo de uso de frameLocator com múltiplos níveis:
 *
 *  // Nível 1: frame principal
 *  const mainFrame = getMainFrame(page);
 *
 *  // Nível 2: frame aninhado dentro do principal
 *  const innerFrame = getNestedFrame(mainFrame, 'iframe#content');
 *
 *  // Interagir com elemento no frame aninhado
 *  await innerFrame.locator('#campo').fill('valor');
 */
