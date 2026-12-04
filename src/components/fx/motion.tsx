'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';

/** Trecho de texto para a digitação; `bold` mantém o destaque do texto original. */
export interface TypedSegment {
  readonly text: string;
  readonly bold?: boolean;
  readonly muted?: boolean;
  /** Quebra de parágrafo antes deste trecho. */
  readonly br?: boolean;
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/** Texto aparecendo como se a IA estivesse escrevendo (efeito visual; o conteúdo é fixo). */
export function Typewriter({ segments, speed = 14, onDone }: { segments: readonly TypedSegment[]; speed?: number; onDone?: () => void }) {
  const total = segments.reduce((n, s) => n + s.text.length, 0);
  const [shown, setShown] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setShown(total);
      return;
    }
    const step = Math.max(1, Math.round(total / 220));
    const t = setInterval(() => setShown((n) => Math.min(total, n + step)), speed);
    return () => clearInterval(t);
  }, [total, speed]);

  useEffect(() => {
    if (shown >= total && !done.current) {
      done.current = true;
      onDone?.();
    }
  }, [shown, total, onDone]);

  let left = shown;
  const paragraphs: ReactNode[][] = [[]];
  segments.forEach((s, i) => {
    if (s.br) paragraphs.push([]);
    const visible = s.text.slice(0, Math.max(0, left));
    left -= s.text.length;
    if (!visible) return;
    const cls = [s.bold ? 'font-semibold' : '', s.muted ? 'text-text-muted' : ''].join(' ');
    paragraphs[paragraphs.length - 1]!.push(<span key={i} className={cls}>{visible}</span>);
  });
  const typing = shown < total;
  return (
    <div className="flex flex-col gap-2 text-sm">
      {paragraphs.map((p, i) => (p.length > 0 ? (
        <p key={i} className={typing && i === paragraphs.filter((x) => x.length > 0).length - 1 ? 'ai-caret' : undefined}>{p}</p>
      ) : null))}
    </div>
  );
}

/** Número subindo de 0 até o valor ao aparecer na tela. */
export function CountUp({ value, duration = 900, format = (n: number) => n.toLocaleString('pt-BR') }: { value: number; duration?: number; format?: (n: number) => string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) {
      setN(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setN(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  return <>{format(Number.isInteger(value) ? Math.round(n) : Math.round(n * 100) / 100)}</>;
}
