'use client';

import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

const KEY = 'spds-welcome-seen';

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
}

/**
 * Abertura da central: foto real do Instituto, o nome e a saudação. Aparece uma vez por sessão
 * (ou sempre que a URL tiver ?intro). Clique em qualquer lugar para entrar.
 */
export function Welcome({ name }: { name: string }) {
  const [state, setState] = useState<'hidden' | 'shown' | 'leaving'>('hidden');

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === '1';
    } catch {
      /* sem storage: mostra */
    }
    if (!seen || window.location.search.includes('intro')) setState('shown');
  }, []);

  const enter = () => {
    setState('leaving');
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* ignora */
    }
    setTimeout(() => setState('hidden'), 650);
  };

  useEffect(() => {
    if (state !== 'shown') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') enter();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (state === 'hidden') return null;
  const first = name.split(' ')[0];

  return (
    <div
      className={`fixed inset-0 z-[60] flex cursor-pointer items-end overflow-hidden bg-[#1a1210] text-[#f3ebe1] ${state === 'leaving' ? 'welcome-out' : ''}`}
      onClick={enter}
      role="dialog"
      aria-label="Boas-vindas"
    >
      <Wall />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a1210] via-[#1a1210]/85 to-[#1a1210]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a1210]/70 via-transparent to-[#1a1210]/40" />
      <div className="relative w-full max-w-3xl px-8 pb-14 md:px-16 md:pb-20">
        <p className="welcome-in text-xs tracking-[0.35em] text-[#d9b48a] uppercase" style={{ '--d': '200ms' } as React.CSSProperties}>Grupo SPDS</p>
        <h1 className="welcome-in mt-3 text-5xl md:text-7xl" style={{ '--d': '450ms' } as React.CSSProperties}>Cérebro SPDS</h1>
        <p className="welcome-in mt-4 max-w-xl text-lg text-[#f3ebe1]/85 md:text-xl" style={{ '--d': '800ms' } as React.CSSProperties}>
          {greeting()}, {first}. A inteligência do Grupo SPDS, num lugar só.
        </p>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); enter(); }}
          className="welcome-in mt-8 inline-flex items-center gap-2 rounded-full bg-[#f3ebe1] px-6 py-3 text-sm font-medium text-[#1a1210] transition hover:gap-3"
          style={{ '--d': '1200ms' } as React.CSSProperties}
        >
          Entrar <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

const COLUMNS: readonly (readonly string[])[] = [
  ['/instagram/instituto/estomatologia-pratica.jpg', '/instagram/clinica/cinco-coisas.jpg', '/instagram/edu/hora-extra.jpg', '/instagram/instituto/agenda-2027.jpg'],
  ['/instagram/clinica/microscopio.jpg', '/instagram/edu/sai-da-tela.jpg', '/instagram/instituto/odontologia-oncologica.jpg', '/instagram/clinica/prevencao-constancia.jpg'],
  ['/instagram/clinica/lembretes.jpg', '/instagram/instituto/tbt-dvo.jpg', '/instagram/edu/fomo-jomo.jpg', '/instagram/instituto/dmg-provisorio.jpg'],
];

/** Mural de posts reais das marcas: cada imagem no tamanho natural, colunas em loop. */
function Wall() {
  return (
    <div className="absolute inset-y-0 right-0 flex w-full gap-4 overflow-hidden px-4 opacity-90 md:w-[62%] md:rotate-[-4deg] md:scale-110" aria-hidden="true">
      {COLUMNS.map((col, i) => (
        <div key={i} className={`wall-col flex flex-1 flex-col gap-4 ${i % 2 === 1 ? 'down' : ''}`}>
          {[...col, ...col].map((src, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={k} src={src} alt="" className="aspect-[4/5] w-full max-w-[320px] rounded-xl object-cover shadow-2xl ring-1 ring-white/10" />
          ))}
        </div>
      ))}
    </div>
  );
}
