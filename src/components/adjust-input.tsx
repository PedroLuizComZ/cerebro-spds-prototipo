'use client';

/** Campo "o que ajustar?": texto livre, do jeito de quem aprova. */
export function AdjustInput({ value, onChange, autoFocus }: { value: string; onChange: (v: string) => void; autoFocus?: boolean }) {
  return (
    <textarea
      autoFocus={autoFocus}
      rows={3}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder='O que precisa mudar? Ex.: "troca a foto da capa e deixa o texto mais curto"'
      className="w-full rounded-md border border-border bg-surface p-2.5 text-sm"
    />
  );
}
