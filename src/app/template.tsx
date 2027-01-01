// Her sayfa geçişinde içerik hafifçe belirerek gelir (azaltılmış hareket tercihinde animasyon devre dışıdır).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="motion-safe:animate-fade-up">{children}</div>;
}
