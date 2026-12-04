/** Senha de acesso ao protótipo publicado: vem só da variável SITE_PASSWORD (nunca do código). */
export const GATE_COOKIE = 'spds-acesso';

export async function gateToken(password: string): Promise<string> {
  const data = new TextEncoder().encode(`spds-cerebro:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}
