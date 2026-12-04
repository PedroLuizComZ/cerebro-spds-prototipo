import { redirect } from 'next/navigation';

/** A aprovação mora num lugar só: a caixa de aprovação, já filtrada nesta marca. */
export default async function ApprovalPage({ params }: { params: Promise<{ perfil: string }> }) {
  const { perfil } = await params;
  redirect(`/aprovacoes?marca=${perfil}`);
}
