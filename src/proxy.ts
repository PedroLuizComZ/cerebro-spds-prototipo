import { NextRequest, NextResponse } from 'next/server';
import { GATE_COOKIE, GATE_PASSWORD, gateToken } from '@/lib/gate';

/**
 * Tela de senha do protótipo publicado. Rodando local (localhost), não pede nada.
 */
export async function proxy(request: NextRequest) {
  const password = GATE_PASSWORD;
  const { pathname } = request.nextUrl;
  // O host real do pedido (o nextUrl pode vir normalizado como localhost no `next start`).
  const host = (request.headers.get('host') ?? '').split(':')[0];
  if (host === 'localhost' || host === '127.0.0.1') return NextResponse.next();
  if (pathname === '/entrar' || pathname.startsWith('/api/entrar')) return NextResponse.next();
  const cookie = request.cookies.get(GATE_COOKIE)?.value;
  if (cookie && cookie === (await gateToken(password))) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = '/entrar';
  url.search = '';
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next/|favicon|instagram/|welcome\\.jpg).*)'],
};
