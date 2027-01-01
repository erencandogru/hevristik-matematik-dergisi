// Word dosyalarının gerçek biçimini (ilk baytlar) doğrulayan ortak yardımcı.
export const ZIP_MAGIC = [0x50, 0x4b, 0x03, 0x04]; // .docx (ZIP kapsayıcısı)
export const OLE_MAGIC = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]; // .doc (OLE2)

const startsWith = (bytes: Uint8Array, magic: number[]) => magic.every((b, i) => bytes[i] === b);

export function looksLikeWord(ext: 'doc' | 'docx', head: Uint8Array): boolean {
  return ext === 'docx' ? startsWith(head, ZIP_MAGIC) : startsWith(head, OLE_MAGIC);
}

export function cleanFileName(name: string): string {
  return name.replace(/^.*[\\/]/, '').slice(0, 200);
}
