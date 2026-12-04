/** Cada troca de tela entra com um fade curto (o shell fica parado). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
