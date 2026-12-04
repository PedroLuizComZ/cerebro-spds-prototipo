import { notFound } from 'next/navigation';
import { PIECES, Piece, isCompanyId } from '@/data/mock';
import { PieceEditor } from './piece-editor';

export default async function PiecePage({ params }: { params: Promise<{ perfil: string; id: string }> }) {
  const { perfil, id } = await params;
  if (!isCompanyId(perfil)) notFound();
  if (id === 'nova') {
    // Peça nova, fora do plano do mês: depois de pronta, vai para aprovação individual.
    const draft: Piece = { id: 'nova', day: 3, company: perfil, format: 'Estático', channel: 'Instagram', title: '', status: 'rascunho', inMonthPlan: false };
    return <PieceEditor piece={draft} isNew />;
  }
  const piece = PIECES.find((p) => p.id === id);
  if (!piece || piece.company !== perfil) notFound();
  return <PieceEditor piece={piece} />;
}
