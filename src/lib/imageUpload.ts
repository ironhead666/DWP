export interface CompressedImageResult {
  url: string;
  mimeType: string;
  sizeBytes: number;
}

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

export async function compressImageToDataUrl(
  file: File,
  options?: { maxDimension?: number; maxChars?: number }
): Promise<CompressedImageResult> {
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error('Format file harus JPG, PNG, atau WebP.');
  }

  const maxDimension = options?.maxDimension ?? 960;
  const maxChars = options?.maxChars ?? 380_000;

  const dataSrc = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onerror = () => reject(new Error('File gambar tidak valid.'));
    el.onload = () => resolve(el);
    el.src = dataSrc;
  });

  const scale =
    Math.max(img.width, img.height) > maxDimension
      ? maxDimension / Math.max(img.width, img.height)
      : 1;
  const targetW = Math.max(1, Math.round(img.width * scale));
  const targetH = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Browser tidak mendukung kompresi gambar.');
  }

  // Fill white behind transparent PNG/WebP before JPEG encoding
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, targetW, targetH);
  ctx.drawImage(img, 0, 0, targetW, targetH);

  const qualities = [0.82, 0.72, 0.62, 0.5];
  let output = '';
  for (const q of qualities) {
    output = canvas.toDataURL('image/jpeg', q);
    if (output.length <= maxChars) {
      return {
        url: output,
        mimeType: 'image/jpeg',
        sizeBytes: Math.round((output.length * 3) / 4),
      };
    }
  }

  // Retry once at a smaller dimension if still too large
  const smallerCanvas = document.createElement('canvas');
  smallerCanvas.width = Math.max(1, Math.round(targetW * 0.65));
  smallerCanvas.height = Math.max(1, Math.round(targetH * 0.65));
  const sCtx = smallerCanvas.getContext('2d');
  if (sCtx) {
    sCtx.fillStyle = '#FFFFFF';
    sCtx.fillRect(0, 0, smallerCanvas.width, smallerCanvas.height);
    sCtx.drawImage(img, 0, 0, smallerCanvas.width, smallerCanvas.height);
    output = smallerCanvas.toDataURL('image/jpeg', 0.65);
    if (output.length <= maxChars) {
      return {
        url: output,
        mimeType: 'image/jpeg',
        sizeBytes: Math.round((output.length * 3) / 4),
      };
    }
  }

  throw new Error('Ukuran gambar terlalu besar setelah dikompresi. Pilih gambar yang lebih kecil.');
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  return `${Math.round(bytes / 1024)} KB`;
}
