'use client';

import { CheckCircle2, FileText, UploadCloud, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { formatFileSize, SUBMISSION_CATEGORIES, validateFileMeta } from '@/lib/submission';

type Result = { fileName: string; category: string };

export function SubmitForm({ storesFiles }: { storesFiles: boolean }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [category, setCategory] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  function pick(f: File | undefined) {
    if (!f) return;
    const problem = validateFileMeta(f.name, f.size);
    if (problem) {
      setFile(null);
      setError(problem);
      if (inputRef.current) inputRef.current.value = '';
      return;
    }
    setError(null);
    setFile(f);
  }

  function removeFile() {
    setFile(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  }

  function reset() {
    removeFile();
    setCategory('');
    setResult(null);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return setError('Lütfen bir Word dosyası (.doc veya .docx) seçin.');
    if (!category) return setError('Lütfen yazınız için bir kategori seçin.');
    setError(null);
    setBusy(true);
    try {
      const json = { 'Content-Type': 'application/json' };
      const startRes = await fetch('/api/yazi-gonder/baslat', {
        method: 'POST',
        headers: json,
        body: JSON.stringify({ fileName: file.name, size: file.size, category }),
      });
      if (startRes.status === 401) {
        window.location.assign('/giris?next=%2Fyazi-gonder');
        return;
      }
      const start = (await startRes.json().catch(() => ({}))) as { error?: string; mode?: string; id?: string; uploadUrl?: string };
      if (!startRes.ok) {
        setError(start.error ?? 'Gönderim başlatılamadı. Lütfen tekrar deneyin.');
        return;
      }

      let data: { error?: string; fileName?: string; category?: string };
      let ok: boolean;
      if (start.mode === 'direct' && start.uploadUrl && start.id) {
        // Dosya doğrudan depoya yüklenir, sonra kayıt tamamlanır.
        const fd = new FormData();
        fd.append('cacheControl', '3600');
        fd.append('', file);
        const up = await fetch(start.uploadUrl, { method: 'PUT', body: fd });
        if (!up.ok) {
          setError('Dosya yüklenemedi. Lütfen internet bağlantınızı kontrol edip tekrar deneyin.');
          return;
        }
        const done = await fetch('/api/yazi-gonder/tamamla', {
          method: 'POST',
          headers: json,
          body: JSON.stringify({ id: start.id, fileName: file.name, category }),
        });
        ok = done.ok;
        data = (await done.json().catch(() => ({}))) as typeof data;
      } else {
        // Yerel demo: tek adımlı yöntem
        const fd = new FormData();
        fd.append('file', file);
        fd.append('category', category);
        const res = await fetch('/api/yazi-gonder', { method: 'POST', body: fd });
        ok = res.ok;
        data = (await res.json().catch(() => ({}))) as typeof data;
      }
      if (!ok) {
        setError(data.error ?? 'Gönderim tamamlanamadı. Lütfen tekrar deneyin.');
        return;
      }
      setResult({ fileName: data.fileName ?? file.name, category: data.category ?? category });
    } catch {
      setError('Sunucuya ulaşılamadı. Lütfen tekrar deneyin.');
    } finally {
      setBusy(false);
    }
  }

  if (result) {
    return (
      <div role="status" className="card mt-8 p-8 text-center motion-safe:animate-fade-up">
        <CheckCircle2 className="mx-auto text-sage-500" size={44} aria-hidden="true" />
        <h2 className="mt-3 text-2xl">Yazınız başarıyla gönderildi</h2>
        <p className="mx-auto mt-2 max-w-prose text-ink-muted">
          <strong className="text-ink">{result.fileName}</strong> dosyanız “{result.category}” kategorisinde dergi yönetimine
          iletildi.
        </p>
        <div className="mt-6 flex justify-center">
          <Button type="button" variant="outline" onClick={reset}>Yeni bir yazı gönder</Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-8" noValidate>
      <p className="rounded-panel border border-gold-400 bg-cream p-3 text-sm">
        {storesFiles
          ? 'Dosyanız ve gönderim bilgileriniz (dosya adı, kategori, tarih, adınız ve e-postanız) yalnızca dergi yönetiminin erişebildiği bir depoda saklanır.'
          : 'Yerel demo: dosyanızın içeriği saklanmaz. Yalnızca dosya adı, kategori, gönderim tarihi ve gönderen kullanıcı kaydedilir.'}
      </p>

      <fieldset>
        <legend className="text-lg font-semibold text-navy-900">1. Yazı dosyası</legend>
        <p className="mt-1 text-sm text-ink-muted">Yalnızca Word dosyaları (.doc, .docx), en fazla 10 MB.</p>
        {!file ? (
          <label
            htmlFor="file"
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); pick(e.dataTransfer.files?.[0]); }}
            className={`mt-3 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-panel border-2 border-dashed px-6 py-10 text-center transition-colors duration-200 focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-navy-700 ${
              dragging ? 'border-gold-400 bg-cream' : 'border-mist-300 bg-white hover:border-navy-700/60 hover:bg-mist-100'
            }`}
          >
            <UploadCloud size={36} className="text-navy-700" aria-hidden="true" />
            <span className="font-semibold text-navy-900">Dosyayı sürükleyip bırakın veya seçmek için tıklayın</span>
            <span className="text-sm text-ink-muted">.doc veya .docx</span>
            <input
              ref={inputRef}
              id="file"
              type="file"
              accept=".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="sr-only"
              onChange={(e) => pick(e.target.files?.[0])}
            />
          </label>
        ) : (
          <div className="card mt-3 flex items-center justify-between gap-3 p-4">
            <div className="flex min-w-0 items-center gap-3">
              <FileText className="shrink-0 text-navy-700" aria-hidden="true" />
              <div className="min-w-0">
                <p className="truncate font-medium">{file.name}</p>
                <p className="text-sm text-ink-muted">{formatFileSize(file.size)}</p>
              </div>
            </div>
            <Button type="button" variant="outline" onClick={removeFile} aria-label={`${file.name} dosyasını kaldır`}>
              <X size={16} aria-hidden="true" />
              Kaldır
            </Button>
          </div>
        )}
      </fieldset>

      <fieldset>
        <legend className="text-lg font-semibold text-navy-900">2. Yazı kategorisi</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {SUBMISSION_CATEGORIES.map((c) => (
            <label
              key={c}
              className={`flex cursor-pointer items-center gap-3 rounded-panel border px-4 py-3 transition-[border-color,background-color,box-shadow] duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-navy-700 ${
                category === c ? 'border-navy-900 bg-cream shadow-panel' : 'border-mist-300 bg-white hover:border-navy-700/60 hover:bg-mist-100'
              }`}
            >
              <input
                type="radio"
                name="category"
                value={c}
                checked={category === c}
                onChange={() => { setCategory(c); setError(null); }}
                className="h-4 w-4 accent-navy-900"
              />
              <span className="font-medium">{c}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="rounded-control border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}

      <Button type="submit" disabled={busy || !file || !category} className="w-full sm:w-auto">
        {busy ? 'Gönderiliyor…' : 'Yazıyı Gönder'}
      </Button>
    </form>
  );
}
