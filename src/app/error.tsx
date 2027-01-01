'use client';

import { Button } from '@/components/ui/Button';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="page-container py-20">
      <div className="mx-auto max-w-prose text-center">
        <h1 className="text-3xl">Bir sorun oluştu</h1>
        <p className="mt-4 text-ink-muted">Sayfa yüklenemedi. Yeniden deneyebilirsiniz.</p>
        <div className="mt-6 flex justify-center">
          <Button onClick={reset}>Yeniden dene</Button>
        </div>
      </div>
    </div>
  );
}
