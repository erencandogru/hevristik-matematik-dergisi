import Image from 'next/image';
import { journalSettings } from '@/lib/journal.config';

/** Marka logosu. Dosya: public/brand/logo.png (yol journal.config.ts içinde). Kare olmayan logolar da kırpılmadan sığar. */
export function Logo({ size = 48, decorative = false }: { size?: number; decorative?: boolean }) {
  return (
    <Image
      src={journalSettings.logoPath}
      alt={decorative ? '' : `${journalSettings.name} logosu`}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="shrink-0 object-contain"
      priority
    />
  );
}

/** Logo + dergi adı: üst bilgi ve alt bilgide aynı kimlik. */
export function BrandLockup({ size = 48, tone = 'light' }: { size?: number; tone?: 'light' | 'dark' }) {
  return (
    <span className="flex items-center gap-3">
      <Logo size={size} decorative />
      <span
        className={`font-display text-lg font-semibold leading-tight ${
          tone === 'dark' ? 'text-white' : 'text-navy-900 sm:text-xl'
        }`}
      >
        {journalSettings.name}
      </span>
    </span>
  );
}
