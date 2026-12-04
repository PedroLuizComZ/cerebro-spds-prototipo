import { NextRequest, NextResponse } from 'next/server';
import { GATE_COOKIE, gateToken } from '@/lib/gate';

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const typed = String(form.get('senha') ?? '');
  const password = process.env.SITE_PASSWORD;
  const base = request.nextUrl.clone();
  base.search = '';
  if (!password || typed !== password) {
    base.pathname = '/entrar';
    base.search = '?erro=1';
    return NextResponse.redirect(base, 303);
  }
  base.pathname = '/';
  base.search = '?intro';
  const res = NextResponse.redirect(base, 303);
  res.cookies.set(GATE_COOKIE, await gateToken(password), { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 });
  return res;
}
