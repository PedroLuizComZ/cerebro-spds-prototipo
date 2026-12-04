import { NextRequest, NextResponse } from 'next/server';
import { GATE_COOKIE, gateToken } from '@/lib/gate';

/**
 * Tela de senha do protótipo publicado. Sem SITE_PASSWORD (rodando local), não pede nada.
 */
export async function proxy(request: NextRequest) {
  const password = process.env.SITE_PASSWORD;
  if (!password) return NextResponse.next();
  const { pathname } = request.nextUrl;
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
