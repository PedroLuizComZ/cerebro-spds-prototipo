'use client';

import { Bookmark, Heart, MessageCircle, MoreHorizontal, Send } from 'lucide-react';
import { ReactNode } from 'react';
import { company, CompanyId } from '@/data/mock';

/** A peça como vai aparecer no feed do Instagram do perfil, dentro de um celular. */
export function PhonePreview({ companyId, caption, children, scheduled }: { companyId: CompanyId; caption: string; children: ReactNode; scheduled?: string | null }) {
  const c = company(companyId);
  const handle = c.handle.replace('@', '');
  const firstLine = caption.split('\n').find((l) => l.trim()) ?? '';
  return (
    <div className="ai-reveal mx-auto w-full max-w-[300px]">
      <div className="rounded-[2.4rem] bg-neutral-900 p-2.5 shadow-2xl ring-1 ring-black/40">
        <div className="relative overflow-hidden rounded-[1.9rem] bg-white text-[11px] text-neutral-900">
          {/* barra de status + ilha */}
          <div className="flex items-center justify-between px-5 pt-2.5 pb-1 text-[10px] font-semibold">
            <span>10:00</span>
            <span className="absolute left-1/2 top-2 h-4 w-20 -translate-x-1/2 rounded-full bg-neutral-900" />
            <span>5G ▮▮▮</span>
          </div>
          <div className="flex items-center justify-between border-b border-neutral-200 px-3 py-1.5">
            <span className="text-[15px] font-semibold tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>Instagram</span>
            <span className="flex gap-3"><Heart size={16} /><Send size={16} /></span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2">
            <span className="rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 p-[2px]">
              <span className="flex size-7 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold text-white" style={{ background: c.palette.bg }}>
                {c.short.slice(0, 2).toUpperCase()}
              </span>
            </span>
            <span className="flex-1 font-semibold">{handle}</span>
            <MoreHorizontal size={16} />
          </div>
          <div className="text-[13px]">{children}</div>
          <div className="flex items-center gap-3 px-3 pt-2">
            <Heart size={20} /><MessageCircle size={20} /><Send size={20} />
            <Bookmark size={20} className="ml-auto" />
          </div>
          <div className="px-3 pt-1.5 font-semibold">Curtido por dr.eduardo.fregnani e outras pessoas</div>
          <div className="px-3 pt-0.5 pb-1 leading-snug">
            <span className="font-semibold">{handle}</span> <span className="line-clamp-2 inline">{firstLine}</span> <span className="text-neutral-500">… mais</span>
          </div>
          <div className="px-3 pb-4 text-[10px] text-neutral-500">{scheduled ? `Agendado · ${scheduled}` : 'Prévia · ainda não publicado'}</div>
        </div>
      </div>
    </div>
  );
}
