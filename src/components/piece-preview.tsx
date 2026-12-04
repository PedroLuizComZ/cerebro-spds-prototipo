import { cn } from '@/lib/cn';
import { CompanyId, company } from '@/data/mock';

/**
 * Simula uma arte gerada a partir do template da marca: layout fixo (design do rebranding),
 * conteúdo preenchido pela IA. A "foto" é um degradê no lugar da mídia do acervo.
 */
export function PiecePreview({
  companyId,
  headline,
  body,
  kicker,
  hue = 20,
  className,
  slide,
  image,
}: {
  companyId: CompanyId;
  headline: string;
  body?: string;
  kicker?: string;
  hue?: number;
  className?: string;
  slide?: string;
  /** Arte real já publicada: mostra a imagem no lugar do template simulado. */
  image?: string;
}) {
  const c = company(companyId);
  const p = c.palette;
  if (image) {
    return (
      <div className={cn('relative aspect-[4/5] w-full overflow-hidden rounded-md bg-black shadow-sm', className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={headline} className="h-full w-full object-cover" />
      </div>
    );
  }
  return (
    <div
      className={cn('relative aspect-[4/5] w-full overflow-hidden rounded-md shadow-sm', className)}
      style={{ background: p.bg, color: p.fg }}
    >
      {/* "foto" do acervo */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background: `radial-gradient(120% 80% at 75% 20%, hsl(${hue} 25% 62%) 0%, hsl(${hue} 20% 38%) 45%, transparent 75%)`,
        }}
        aria-hidden="true"
      />
      {/* onda, motivo gráfico recorrente nas marcas SPDS */}
      <svg className="absolute -right-10 -bottom-6 h-2/3 opacity-25" viewBox="0 0 200 200" aria-hidden="true">
        <path d="M10 150 C 60 40, 140 40, 190 150" fill="none" stroke={p.accent} strokeWidth="18" />
      </svg>

      <div className="relative flex h-full flex-col justify-between p-[7%]">
        <div className="text-[0.55em] tracking-[0.3em] uppercase opacity-80">{kicker ?? c.short}</div>
        <div>
          <div
            className={cn('leading-tight', p.serif ? 'font-serif italic' : 'font-semibold tracking-wide uppercase')}
            style={{ fontSize: '1.25em' }}
          >
            {headline}
          </div>
          {body && (
            <div className="mt-2 max-w-[80%] text-[0.62em] leading-snug opacity-90" style={{ borderLeft: `2px solid ${p.accent}`, paddingLeft: '0.6em' }}>
              {body}
            </div>
          )}
        </div>
        <div className="flex items-end justify-between">
          <span className="text-[0.6em] tracking-[0.25em] uppercase" style={{ color: p.accent }}>
            {c.id === 'lilibete' ? 'LILIBETE' : c.id === 'care360' ? 'C.A.R.E 360' : c.id === 'edu' || c.id === 'cissa' ? c.name : 'SÃO PAULO · DENTAL STUDIO'}
          </span>
          {slide && <span className="text-[0.55em] opacity-70">{slide}</span>}
        </div>
      </div>
    </div>
  );
}
