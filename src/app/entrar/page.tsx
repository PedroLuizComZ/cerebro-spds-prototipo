import { Brain, Lock } from 'lucide-react';

/** Entrada do protótipo publicado: cobre a tela inteira, por cima do menu. */
export default async function EntrarPage({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1a1210] px-4 text-[#f3ebe1]">
      <form method="post" action="/api/entrar" className="w-full max-w-sm">
        <span className="mb-6 flex size-12 items-center justify-center rounded-xl bg-[#7a2e31] shadow-lg">
          <Brain size={24} aria-hidden="true" />
        </span>
        <p className="text-xs tracking-[0.35em] text-[#d9b48a] uppercase">Grupo SPDS</p>
        <h1 className="mt-2 text-4xl">Cérebro SPDS</h1>
        <p className="mt-3 text-sm text-[#f3ebe1]/75">Protótipo privado. Digite a senha que você recebeu.</p>
        <label className="mt-6 flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 focus-within:border-[#d9b48a]">
          <Lock size={16} className="text-[#f3ebe1]/60" aria-hidden="true" />
          <input name="senha" type="password" autoFocus required placeholder="Senha" aria-label="Senha" className="min-h-12 flex-1 bg-transparent text-base outline-none placeholder:text-[#f3ebe1]/40" />
        </label>
        {erro && <p className="mt-2 text-sm text-[#ef9a9f]">Senha incorreta. Tente de novo.</p>}
        <button type="submit" className="mt-4 min-h-12 w-full rounded-lg bg-[#f3ebe1] text-sm font-medium text-[#1a1210] transition hover:opacity-90">
          Entrar
        </button>
      </form>
    </div>
  );
}
