import { NextRequest, NextResponse } from 'next/server';
import { GATE_COOKIE, GATE_PASSWORD, gateToken } from '@/lib/gate';

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const typed = String(form.get('senha') ?? '');
  // Monta o destino com o host real do pedido (o nextUrl pode vir normalizado como localhost).
  const host = request.headers.get('host') ?? request.nextUrl.host;
  const proto = request.headers.get('x-forwarded-proto') ?? request.nextUrl.protocol.replace(':', '');
  const origin = `${proto}://${host}`;
  if (typed !== GATE_PASSWORD) return NextResponse.redirect(new URL('/entrar?erro=1', origin), 303);
  const res = NextResponse.redirect(new URL('/?intro', origin), 303);
  res.cookies.set(GATE_COOKIE, await gateToken(GATE_PASSWORD), { httpOnly: true, secure: proto === 'https', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 });
  return res;
}
