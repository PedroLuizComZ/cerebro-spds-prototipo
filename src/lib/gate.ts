/**
 * Senha de acesso ao protótipo publicado. Fica no código de propósito: é só um protótipo, e a
 * senha serve para o link não abrir para qualquer um. Rodando local (localhost), não é pedida.
 */
export const GATE_PASSWORD = 'cerebrospds';

export const GATE_COOKIE = 'spds-acesso';

export async function gateToken(password: string): Promise<string> {
  const data = new TextEncoder().encode(`spds-cerebro:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}
