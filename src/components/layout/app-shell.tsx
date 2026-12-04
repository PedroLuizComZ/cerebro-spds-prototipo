'use client';

import {
  Brain,
  Megaphone,
  Bot,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronsUpDown,
  Inbox,
  GraduationCap,
  Home,
  Images,
  LayoutGrid,
  Menu,
  Settings,
  Wand2,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ComponentType, ReactNode, useEffect, useState } from 'react';
import { CompanyId, PROFILE_SETTINGS, company, isCompanyId } from '@/data/mock';
import { inboxProfiles } from '@/lib/inbox';
import { ApprovalProvider, usePendingCounter } from '../approval-store';
import { cn } from '@/lib/cn';
import { VIEWERS, ViewerProvider, useViewer } from '../viewer';
import { Welcome } from '../fx/welcome';
import { ThemeToggle } from './theme-toggle';

type Icon = ComponentType<{ size?: number; 'aria-hidden'?: boolean | 'true' | 'false' }>;

interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly icon: Icon;
  readonly soon?: boolean;
  readonly badge?: number;
  readonly exact?: boolean;
}


/** Perfil do marketing na URL (/marketing/<perfil>/…); fora dela, o último visitado. */
export function profileFromPath(pathname: string): CompanyId | null {
  const match = /^\/marketing\/([^/]+)/.exec(pathname);
  const id = match?.[1];
  return id && isCompanyId(id) ? id : null;
}

function isActive(pathname: string, item: NavItem): boolean {
  return item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function useMarketingItems(profile: CompanyId): NavItem[] {
  const base = `/marketing/${profile}`;
  return [
    { label: 'Visão da marca', href: base, icon: Home, exact: true },
    { label: 'Calendário', href: `${base}/calendario`, icon: CalendarDays },
    { label: 'Planejar mês', href: `${base}/planejar`, icon: Wand2 },
    ...(PROFILE_SETTINGS[profile].hasCourses ? [{ label: 'Cursos', href: `${base}/cursos`, icon: GraduationCap }] : []),
    { label: 'Acervo', href: `${base}/acervo`, icon: Images },
    { label: 'Configurações da marca', href: `${base}/configuracoes`, icon: Settings },
  ];
}

function NavList({ items, pathname, onNavigate }: { items: readonly NavItem[]; pathname: string; onNavigate?: () => void }) {
  return (
    <ul className="flex flex-col gap-0.5">
      {items.map((item) => {
        const Icon = item.icon;
        const active = isActive(pathname, item);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex min-h-10 items-center gap-2 rounded-md px-3 py-2 text-sm',
                active ? 'bg-accent font-medium text-accent-contrast' : item.soon ? 'text-text-muted hover:bg-surface' : 'text-text hover:bg-surface',
              )}
            >
              <Icon aria-hidden="true" size={18} />
              <span>{item.label}</span>
              {item.soon && !active && <span className="ml-auto rounded-full border border-border px-1.5 text-[10px]">em breve</span>}
              {item.badge && !active && (
                <span className="ml-auto rounded-full bg-accent px-1.5 text-[11px] font-medium text-accent-contrast">{item.badge}</span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <p className="px-3 pb-1 text-xs font-medium tracking-wide text-text-muted uppercase">{children}</p>;
}

/**
 * A central tem um Início próprio e módulos. Os perfis de redes sociais são do Marketing:
 * o seletor de perfil vive dentro da seção Marketing e não afeta os outros módulos.
 */
function Nav({ profile, pathname, onNavigate }: { profile: CompanyId; pathname: string; onNavigate?: () => void }) {
  const marketing = useMarketingItems(profile);
  const { viewer } = useViewer();
  const pending = usePendingCounter();
  const inbox = inboxProfiles(viewer.profiles, viewer.approverName).reduce((s, id) => s + pending(id), 0);
  const onOverview = pathname === '/marketing';
  const onMarketing = pathname.startsWith('/marketing');
  const [marketingOpen, setMarketingOpen] = useState(false);
  const showMarketing = !viewer.simple || marketingOpen || onMarketing;
  return (
    <nav aria-label="Navegação principal" className="flex flex-col gap-4 px-2 py-1">
      <NavList
        items={[
          { label: 'Início', href: '/', icon: Home, exact: true },
          { label: 'Caixa de aprovação', href: '/aprovacoes', icon: Inbox, badge: inbox || undefined },
        ]}
        pathname={pathname}
        onNavigate={onNavigate}
      />
      {viewer.simple && !onMarketing ? (
        <div>
          <button
            type="button"
            onClick={() => setMarketingOpen((v) => !v)}
            aria-expanded={showMarketing}
            className="flex min-h-10 w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-text-muted hover:bg-surface"
          >
            <Megaphone size={18} aria-hidden="true" />
            <span>Cérebro de Marketing</span>
            <ChevronDown size={16} className={cn('ml-auto transition', showMarketing && 'rotate-180')} aria-hidden="true" />
          </button>
          {showMarketing && (
            <div className="px-1 pt-1">
              <ProfileSwitcher profile={profile} pathname={pathname} onNavigate={onNavigate} />
            </div>
          )}
        </div>
      ) : (
        <div>
          <SectionTitle>Cérebro de Marketing</SectionTitle>
          <div className="px-1 pb-1.5">
            <ProfileSwitcher profile={profile} pathname={pathname} onNavigate={onNavigate} />
          </div>
          {!onOverview && <NavList items={marketing} pathname={pathname} onNavigate={onNavigate} />}
        </div>
      )}
      {viewer.platform && (
        <div>
          <SectionTitle>Plataforma</SectionTitle>
          <NavList items={[{ label: 'Gestão de IA', href: '/plataforma/ia', icon: Bot }]} pathname={pathname} onNavigate={onNavigate} />
        </div>
      )}
    </nav>
  );
}

export function ProfileMark({ id, size = 'md' }: { id: CompanyId; size?: 'sm' | 'md' }) {
  const c = company(id);
  return (
    <span
      className={cn('flex shrink-0 items-center justify-center rounded-md font-semibold', size === 'md' ? 'size-9 text-xs' : 'size-6 text-[10px]')}
      style={{ background: c.palette.bg, color: c.palette.fg, boxShadow: `inset 0 0 0 1px ${c.palette.accent}` }}
      aria-hidden="true"
    >
      {c.short.slice(0, 2).toUpperCase()}
    </span>
  );
}

/** Troca de perfil mantendo a seção (calendário → calendário), quando existir no destino. */
function targetPath(pathname: string, to: CompanyId): string {
  const rest = pathname.replace(/^\/marketing\/[^/]+/, '');
  const section = rest.split('/')[1] ?? '';
  if (!/^\/marketing\/[^/]+/.test(pathname)) return `/marketing/${to}`;
  if (section === 'cursos' && !PROFILE_SETTINGS[to].hasCourses) return `/marketing/${to}/calendario`;
  if (section === 'pecas') return `/marketing/${to}/calendario`;
  return section ? `/marketing/${to}/${section}` : `/marketing/${to}`;
}

function ProfileSwitcher({ profile, pathname, onNavigate }: { profile: CompanyId; pathname: string; onNavigate?: () => void }) {
  const { viewer } = useViewer();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const c = company(profile);
  const onOverview = pathname === '/marketing';

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="flex w-full items-center gap-2 rounded-lg border border-border bg-surface px-2 py-1.5 text-left hover:border-text-muted"
      >
        {onOverview ? (
          <span className="flex size-7 items-center justify-center rounded-md bg-accent text-accent-contrast"><LayoutGrid size={16} aria-hidden="true" /></span>
        ) : (
          <ProfileMark id={profile} size="sm" />
        )}
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-sm font-medium">{onOverview ? 'Todas as marcas' : c.short}</span>
          <span className="block truncate text-xs text-text-muted">{onOverview ? 'visão geral' : c.handle}</span>
        </span>
        <ChevronsUpDown size={16} className="text-text-muted" aria-hidden="true" />
      </button>

      {open && (
        <ul role="listbox" className="absolute top-full right-0 left-0 z-40 mt-1 max-h-[70vh] overflow-y-auto rounded-lg border border-border bg-surface-raised p-1 shadow-lg">
          {viewer.overview && (
            <li>
              <button
                type="button"
                onClick={() => { setOpen(false); onNavigate?.(); router.push('/marketing'); }}
                className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm hover:bg-surface"
              >
                <span className="flex size-6 items-center justify-center rounded-md bg-accent text-accent-contrast"><LayoutGrid size={14} aria-hidden="true" /></span>
                <span className="flex-1">Todas as marcas (visão geral)</span>
                {onOverview && <Check size={14} aria-hidden="true" />}
              </button>
              <div className="my-1 border-t border-border" />
            </li>
          )}
          {viewer.profiles.map((id) => {
            const p = company(id);
            const selected = !onOverview && id === profile;
            return (
              <li key={id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => { setOpen(false); onNavigate?.(); router.push(targetPath(pathname, id)); }}
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-surface"
                >
                  <ProfileMark id={id} size="sm" />
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block truncate">{p.short}</span>
                    <span className="block truncate text-[11px] text-text-muted">{p.handle}</span>
                  </span>
                  {selected && <Check size={14} aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function ViewerSwitch() {
  const { viewer, setViewer } = useViewer();
  const router = useRouter();
  return (
    <div className="flex min-w-0 flex-1 items-center gap-2 text-sm">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-contrast">{viewer.initials}</span>
      <label className="min-w-0 flex-1 leading-tight">
        <span className="block text-[10px] text-text-muted uppercase">ver como (demo)</span>
        <select
          value={viewer.id}
          onChange={(e) => {
            const next = VIEWERS.find((v) => v.id === e.target.value)!;
            setViewer(next.id);
            router.push('/');
          }}
          className="w-full truncate bg-transparent text-sm outline-none"
        >
          {VIEWERS.map((v) => (
            <option key={v.id} value={v.id}>{v.name} — {v.role}</option>
          ))}
        </select>
      </label>
    </div>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-2.5 leading-tight">
      <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-contrast shadow-sm"><Brain size={18} aria-hidden="true" /></span>
      <span>
        <span className="block font-display text-[17px]">Cérebro SPDS</span>
        <span className="block text-[11px] tracking-wide text-text-muted uppercase">Inteligência do grupo</span>
      </span>
    </div>
  );
}

/** Cor de destaque de cada marca (contraste AA com texto branco; versão clara para o modo escuro). */
const BRAND_ACCENT: Readonly<Record<CompanyId, { light: string; dark: string }>> = {
  instituto: { light: '#7a2e31', dark: '#d9a07a' },
  clinica: { light: '#5a4a40', dark: '#d6c8b8' },
  care360: { light: '#9a4630', dark: '#e0906d' },
  lilibete: { light: '#a14c33', dark: '#eba184' },
  edu: { light: '#1c2a4a', dark: '#c9b48a' },
  cissa: { light: '#7a5444', dark: '#d4ad99' },
  grupo: { light: '#5e4b3f', dark: '#d8c3a5' },
};

function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { viewer } = useViewer();
  const [open, setOpen] = useState(false);
  const fromPath = profileFromPath(pathname);
  const [lastProfile, setLastProfile] = useState<CompanyId>(viewer.profiles[0] ?? 'instituto');

  useEffect(() => {
    if (fromPath) setLastProfile(fromPath);
  }, [fromPath]);

  const profile = fromPath ?? (viewer.profiles.includes(lastProfile) ? lastProfile : viewer.profiles[0]!);

  const sidebar = (onNavigate?: () => void) => <Nav profile={profile} pathname={pathname} onNavigate={onNavigate} />;

  return (
    <div
      className="brand-scope flex min-h-dvh bg-surface text-text"
      style={fromPath ? ({ '--b-accent': BRAND_ACCENT[fromPath].light, '--b-accent-dark': BRAND_ACCENT[fromPath].dark } as React.CSSProperties) : undefined}
    >
      {pathname === '/' && <Welcome name={viewer.name} />}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-surface-raised md:flex">
        <div className="px-5 py-4"><Brand /></div>
        <div className="flex-1 overflow-y-auto">{sidebar()}</div>
        <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-3">
          <ViewerSwitch />
          <ThemeToggle />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="pointer-events-none fixed right-3 bottom-3 z-40 rounded-full border border-border bg-surface-raised/90 px-3 py-1 text-[11px] text-text-muted shadow-sm backdrop-blur print:hidden">
          Protótipo · nada é salvo ou publicado
        </div>
        <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-border bg-surface-raised px-4 py-2 md:hidden">
          <button type="button" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen((v) => !v)} className="touch-target flex items-center justify-center rounded-md border border-border">
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
          <Brand />
          <ThemeToggle />
        </header>
        {open && (
          <div className="border-b border-border bg-surface-raised py-3 md:hidden">
            {sidebar(() => setOpen(false))}
            <div className="mt-3 border-t border-border px-4 pt-3"><ViewerSwitch /></div>
          </div>
        )}
        <main className="flex-1 px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <ViewerProvider>
      <ApprovalProvider>
        <Shell>{children}</Shell>
      </ApprovalProvider>
    </ViewerProvider>
  );
}
