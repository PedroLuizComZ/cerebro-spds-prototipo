import Link from 'next/link';
import { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { CompanyId, PieceStatus, STATUS_LABEL, company } from '@/data/mock';

export function PageHeader({
  title,
  subtitle,
  actions,
  eyebrow,
}: {
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <p className="text-xs font-medium tracking-wide text-text-muted uppercase">{eyebrow}</p>}
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={cn('rounded-lg border border-border bg-surface-raised p-4', className)}>
      {children}
    </section>
  );
}

export function CardTitle({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-2">
      <h2 className="text-sm font-semibold">{children}</h2>
      {aside}
    </div>
  );
}

const BUTTON = {
  primary: 'bg-accent text-accent-contrast hover:opacity-90',
  secondary: 'border border-border bg-surface text-text hover:bg-surface-raised',
  ghost: 'text-text-muted hover:text-text',
} as const;

export function Button({
  children,
  variant = 'secondary',
  onClick,
  className,
  type = 'button',
  disabled,
}: {
  children: ReactNode;
  variant?: keyof typeof BUTTON;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50',
        BUTTON[variant],
        className,
      )}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  href,
  variant = 'secondary',
}: {
  children: ReactNode;
  href: string;
  variant?: keyof typeof BUTTON;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium',
        BUTTON[variant],
      )}
    >
      {children}
    </Link>
  );
}

export function CompanyChip({ id, className }: { id: CompanyId; className?: string }) {
  const c = company(id);
  return (
    <span
      className={cn('inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs', className)}
      style={{ background: `color-mix(in srgb, ${c.color} 16%, transparent)` }}
    >
      <span className="size-2 rounded-full" style={{ background: c.color }} aria-hidden="true" />
      {c.short}
    </span>
  );
}

const STATUS_CLASS: Readonly<Record<PieceStatus, string>> = {
  rascunho: 'border-border text-text-muted',
  'em aprovação': 'border-[var(--color-warning)] text-[var(--color-warning)]',
  aprovado: 'border-accent text-accent',
  publicado: 'border-success text-success',
  ajustar: 'border-danger text-danger',
};

export function StatusBadge({ status }: { status: PieceStatus }) {
  return (
    <span className={cn('inline-flex rounded-full border px-2 py-0.5 text-xs', STATUS_CLASS[status])}>
      {STATUS_LABEL[status]}
    </span>
  );
}

export function Tag({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'warn' | 'danger' | 'ok' }) {
  const toneClass = {
    default: 'border-border text-text-muted',
    warn: 'border-[var(--color-warning)] text-[var(--color-warning)] bg-[var(--color-warning-bg)]',
    danger: 'border-danger text-danger',
    ok: 'border-success text-success',
  }[tone];
  return <span className={cn('inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs', toneClass)}>{children}</span>;
}

export function Progress({ value, max, tone = 'accent' }: { value: number; max: number; tone?: 'accent' | 'warn' | 'danger' }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const bar = { accent: 'bg-accent', warn: 'bg-[var(--color-warning)]', danger: 'bg-danger' }[tone];
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-border" role="progressbar" aria-valuenow={value} aria-valuemax={max}>
      <div className={cn('ai-grow h-full rounded-full', bar)} style={{ width: `${pct}%` }} />
    </div>
  );
}
