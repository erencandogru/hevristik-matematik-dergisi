import type { ReactNode } from 'react';

type Tone = 'neutral' | 'gold' | 'green' | 'danger';

const tones: Record<Tone, string> = {
  neutral: 'bg-mist-100 text-navy-800 border-mist-300',
  gold: 'bg-cream text-gold-700 border-gold-400',
  green: 'bg-sage-500/10 text-sage-700 border-sage-500/40',
  danger: 'bg-danger/10 text-danger border-danger/40',
};

export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-control border px-2 py-0.5 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function DemoBadge() {
  return <Badge tone="gold">Demo kaydı</Badge>;
}
