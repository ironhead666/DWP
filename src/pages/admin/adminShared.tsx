import React, { useEffect, useState } from 'react';
import { Trash2, Upload, X } from 'lucide-react';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { useToast } from '../../contexts/ToastContext';
import type { IconKey } from '../../data/siteData';
import { compressImageToDataUrl, formatBytes } from '../../lib/imageUpload';
import type { PublicationStatus, Visibility } from '../../types/cms';

export const ICON_KEY_OPTIONS: IconKey[] = [
  'domain',
  'manufacturing',
  'warehouse',
  'science',
  'support',
  'code',
  'terminal',
  'hub',
  'rocket',
  'pos',
  'storefront',
  'calendar',
  'inventory',
  'database',
  'trending',
  'web',
  'bolt',
  'storage',
  'smartphone',
  'api',
  'shield',
  'layers',
];

export const inputCls =
  'w-full px-3 py-2 rounded-lg bg-dark-section border border-dark-outline-variant focus:border-cyan-accent focus:outline-none text-sm text-dark-on-surface placeholder:text-dark-outline';

export const AdminField: React.FC<{
  label: string;
  hint?: string;
  children: React.ReactNode;
}> = ({ label, hint, children }) => (
  <label className="flex flex-col gap-1.5 text-sm">
    <span className="font-medium text-dark-on-surface">
      {label}
      {hint && <span className="font-normal text-xs text-dark-outline ml-1.5">{hint}</span>}
    </span>
    {children}
  </label>
);

export const ImageUploadField: React.FC<{
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  aspectClass?: string;
  hint?: string;
}> = ({
  label,
  value,
  onChange,
  aspectClass = 'w-28 h-20',
  hint = 'JPG, PNG, atau WebP — otomatis dikompresi',
}) => {
  const { showToast } = useToast();
  const [uploading, setUploading] = useState(false);

  const isDataUrl = value.startsWith('data:image/');
  const approxBytes = isDataUrl ? Math.round((value.length * 3) / 4) : 0;

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const result = await compressImageToDataUrl(file);
      onChange(result.url);
      showToast(`Foto siap disimpan (${formatBytes(result.sizeBytes)}).`, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal memproses foto.', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-dark-on-surface">{label}</span>
        <span className="text-[11px] text-dark-outline">{hint}</span>
      </div>
      <div className="p-3.5 rounded-xl bg-dark-section border border-dark-outline-variant flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div
          className={`${aspectClass} rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container shrink-0`}
        >
          <ImageWithFallback
            src={value}
            alt={label}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="flex-1 min-w-0 w-full flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <label
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-accent text-deep-navy hover:bg-electric-blue hover:text-white font-semibold text-xs transition-colors cursor-pointer ${
                uploading ? 'opacity-60 pointer-events-none' : ''
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? 'Mengompresi...' : value ? 'Ganti Foto' : 'Upload Foto'}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFile}
                className="hidden"
              />
            </label>
            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-dark-outline-variant hover:border-error text-xs font-medium text-dark-on-surface-variant hover:text-error cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus</span>
              </button>
            )}
            {isDataUrl && (
              <span className="font-mono text-[11px] text-dark-outline">
                Foto terupload · {formatBytes(approxBytes)}
              </span>
            )}
          </div>
          <input
            type="text"
            className={inputCls}
            placeholder="Atau tempel tautan gambar (https://...)"
            value={isDataUrl ? '' : value}
            onChange={(e) => onChange(e.target.value)}
            aria-label={`${label} URL`}
          />
        </div>
      </div>
    </div>
  );
};

export const AdminModal: React.FC<{
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
}> = ({ title, onClose, children, maxWidth = 'max-w-3xl' }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`panel-enter w-full ${maxWidth} max-h-[90vh] overflow-y-auto bg-dark-surface-container-low border border-dark-outline-variant rounded-xl shadow-2xl flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-dark-surface-container-low border-b border-dark-outline-variant">
          <h3 className="font-headline text-lg font-bold text-dark-on-surface">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-md flex items-center justify-center text-dark-outline hover:text-dark-on-surface hover:bg-dark-surface-container cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

export const PublicationControls: React.FC<{
  publicationStatus: PublicationStatus;
  visibility: Visibility;
  featured?: boolean;
  onStatusChange: (v: PublicationStatus) => void;
  onVisibilityChange: (v: Visibility) => void;
  onFeaturedChange?: (v: boolean) => void;
}> = ({
  publicationStatus,
  visibility,
  featured,
  onStatusChange,
  onVisibilityChange,
  onFeaturedChange,
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-lg bg-dark-section border border-dark-outline-variant">
    <AdminField label="Publication Status">
      <select
        value={publicationStatus}
        onChange={(e) => onStatusChange(e.target.value as PublicationStatus)}
        className={inputCls}
      >
        <option value="draft">Draft</option>
        <option value="published">Published</option>
        <option value="archived">Archived</option>
      </select>
    </AdminField>
    <AdminField label="Visibility">
      <select
        value={visibility}
        onChange={(e) => onVisibilityChange(e.target.value as Visibility)}
        className={inputCls}
      >
        <option value="public">Public</option>
        <option value="private">Private</option>
      </select>
    </AdminField>
    {onFeaturedChange !== undefined && (
      <div className="flex items-end pb-2">
        <label className="inline-flex items-center gap-2 text-sm text-dark-on-surface cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(featured)}
            onChange={(e) => onFeaturedChange(e.target.checked)}
            className="w-4 h-4 rounded accent-cyan-accent"
          />
          <span>Featured on Home</span>
        </label>
      </div>
    )}
  </div>
);

export function linesToArray(text: string): string[] {
  return text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
}

export function commaToArray(text: string): string[] {
  return text
    .split(',')
    .map((l) => l.trim())
    .filter(Boolean);
}
