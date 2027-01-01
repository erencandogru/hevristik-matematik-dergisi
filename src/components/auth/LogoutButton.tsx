'use client';

import { LogOut } from 'lucide-react';
import { useState } from 'react';

export function LogoutButton({ className = '' }: { className?: string }) {
  const [busy, setBusy] = useState(false);
  async function logout() {
    setBusy(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      window.location.assign('/');
    }
  }
  return (
    <button type="button" onClick={logout} disabled={busy} className={className}>
      <LogOut size={16} aria-hidden="true" />
      Çıkış
    </button>
  );
}
