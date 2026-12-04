'use client';

import { useParams } from 'next/navigation';
import { Company, CompanyId, company } from '@/data/mock';

/** O perfil da URL /marketing/<perfil>/… — já validado pelo layout. */
export function useProfile(): Company & { id: CompanyId } {
  const { perfil } = useParams<{ perfil: CompanyId }>();
  return company(perfil);
}
