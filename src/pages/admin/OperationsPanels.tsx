import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import { Copy, Plus, Save, Trash2, Upload } from 'lucide-react';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { useToast } from '../../contexts/ToastContext';
import {
  addAdminUser,
  createMediaEntry,
  deleteDocument,
  saveBrandSettings,
  updateContactMessageStatus,
} from '../../lib/cmsService';
import { compressImageToDataUrl } from '../../lib/imageUpload';
import { getMessageStatusClasses } from '../../lib/statusStyles';
import type {
  AdminUserRecord,
  ArticleRecord,
  AuditLogRecord,
  BrandSettingsRecord,
  ContactMessageRecord,
  MediaFileRecord,
  MessageStatus,
  SolutionRecord,
  UserAccountRecord,
  Visibility,
} from '../../types/cms';
import { AdminField, inputCls } from './adminShared';

/* ==================== 10. MEDIA LIBRARY ==================== */

export const MediaLibraryPanel: React.FC<{
  actor: User;
  items: MediaFileRecord[];
  onRefresh: () => Promise<void>;
}> = ({ actor, items, onRefresh }) => {
  const { showToast } = useToast();
  const [title, setTitle] = useState('');
  const [altText, setAltText] = useState('');
  const [category, setCategory] = useState('General');
  const [url, setUrl] = useState('');
  const [visibility, setVisibility] = useState<Visibility>('public');
  const [busy, setBusy] = useState(false);

  const handleAddUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;
    setBusy(true);
    try {
      await createMediaEntry(actor, {
        title,
        altText: altText || title,
        category,
        url,
        mimeType: 'image/url',
        sizeBytes: 0,
        visibility,
      });
      setTitle('');
      setAltText('');
      setUrl('');
      await onRefresh();
      showToast('Media asset added.', 'success');
    } catch {
      showToast('Could not add media URL.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const compressed = await compressImageToDataUrl(file);
      await createMediaEntry(actor, {
        title: title.trim() || file.name.replace(/\.[^.]+$/, ''),
        altText: altText.trim() || file.name,
        category,
        url: compressed.url,
        mimeType: compressed.mimeType,
        sizeBytes: compressed.sizeBytes,
        visibility,
      });
      setTitle('');
      setAltText('');
      await onRefresh();
      showToast('Compressed image uploaded to media library.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Upload failed.', 'error');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  const handleCopy = (val: string) => {
    navigator.clipboard.writeText(val).then(
      () => showToast('Asset URL copied to clipboard.', 'success'),
      () => showToast('Clipboard unavailable.', 'error')
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <form
        onSubmit={handleAddUrl}
        className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-5 flex flex-col gap-4"
      >
        <h3 className="font-headline text-base font-bold text-dark-on-surface">
          Add Image Asset
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <AdminField label="Title *">
            <input
              required
              className={inputCls}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </AdminField>
          <AdminField label="Alt Text">
            <input
              className={inputCls}
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
            />
          </AdminField>
          <AdminField label="Category">
            <input
              className={inputCls}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </AdminField>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div className="sm:col-span-2">
            <AdminField label="HTTPS Image URL">
              <input
                type="url"
                placeholder="https://..."
                className={inputCls}
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </AdminField>
          </div>
          <AdminField label="Visibility">
            <select
              className={inputCls}
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as Visibility)}
            >
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
          </AdminField>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={busy || !url.trim()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-xs cursor-pointer disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            <span>Save URL</span>
          </button>
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-surface-container border border-dark-outline-variant hover:border-cyan-accent text-xs font-semibold text-dark-on-surface cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>Upload Compressed Image (&lt;=450KB)</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/10] bg-dark-surface-container border-b border-dark-outline-variant overflow-hidden">
              <ImageWithFallback
                src={item.url}
                alt={item.altText || item.title}
                fallbackLabel={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex flex-col gap-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-headline text-sm font-bold text-dark-on-surface">
                    {item.title}
                  </h4>
                  <span className="font-mono text-[10px] text-dark-outline">
                    {item.category} · {item.visibility}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleCopy(item.url)}
                    aria-label="Copy URL"
                    className="p-1.5 rounded hover:bg-dark-surface-container text-dark-outline hover:text-cyan-accent cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!window.confirm(`Delete media "${item.title}"?`)) return;
                      await deleteDocument(actor, 'media_files', item.id, item.title);
                      await onRefresh();
                      showToast('Media deleted.', 'success');
                    }}
                    aria-label="Delete media"
                    className="p-1.5 rounded hover:bg-error/10 text-dark-outline hover:text-error cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-sm text-dark-outline col-span-full py-6 text-center">
            No uploaded media items yet.
          </p>
        )}
      </div>
    </div>
  );
};

/* ==================== 11. CONTACT MESSAGES ==================== */

export const ContactMessagesPanel: React.FC<{
  actor: User;
  items: ContactMessageRecord[];
  onRefresh: () => Promise<void>;
}> = ({ actor, items, onRefresh }) => {
  const { showToast } = useToast();
  const [filter, setFilter] = useState<'all' | MessageStatus>('all');
  const [notes, setNotes] = useState<Record<string, string>>({});

  const filtered = items.filter((m) => filter === 'all' || m.status === filter);

  const handleStatus = async (msg: ContactMessageRecord, nextStatus: MessageStatus) => {
    try {
      await updateContactMessageStatus(actor, msg.id, nextStatus, notes[msg.id] ?? msg.adminNote ?? '');
      await onRefresh();
      showToast(`Inquiry marked as ${nextStatus}.`, 'success');
    } catch {
      showToast('Failed to update message.', 'error');
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        {(['all', 'new', 'in_review', 'replied', 'archived'] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
              filter === st
                ? 'bg-cyan-accent text-deep-navy border-cyan-accent'
                : 'bg-dark-surface-container-low text-dark-on-surface-variant border-dark-outline-variant'
            }`}
          >
            {st.replace('_', ' ')}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {filtered.map((msg) => (
          <div
            key={msg.id}
            className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-5 flex flex-col gap-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-headline text-base font-bold text-dark-on-surface">
                    {msg.fullName}
                  </h4>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded border ${getMessageStatusClasses(
                      msg.status
                    )}`}
                  >
                    {msg.status}
                  </span>
                </div>
                <p className="font-mono text-xs text-dark-outline mt-0.5">
                  {msg.email}
                  {msg.company ? ` · ${msg.company}` : ''} · {msg.inquiryType}
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!window.confirm('Delete this inquiry permanently?')) return;
                  await deleteDocument(actor, 'contact_messages', msg.id, `inquiry ${msg.fullName}`);
                  await onRefresh();
                  showToast('Inquiry deleted.', 'success');
                }}
                aria-label="Delete inquiry"
                className="p-1.5 rounded hover:bg-error/10 text-dark-outline hover:text-error cursor-pointer self-start"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-dark-on-surface leading-relaxed whitespace-pre-line bg-dark-section rounded-lg p-3.5 border border-dark-outline-variant">
              {msg.message}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center pt-1">
              <input
                className={`${inputCls} flex-1`}
                placeholder="Internal admin note..."
                value={notes[msg.id] ?? msg.adminNote ?? ''}
                onChange={(e) => setNotes({ ...notes, [msg.id]: e.target.value })}
              />
              <div className="flex flex-wrap gap-1.5">
                {(['new', 'in_review', 'replied', 'archived'] as MessageStatus[]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => handleStatus(msg, st)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                      msg.status === st
                        ? 'bg-dark-surface-container border-cyan-accent text-dark-on-surface'
                        : 'border-dark-outline-variant text-dark-on-surface-variant hover:border-cyan-accent'
                    }`}
                  >
                    {st.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-dark-outline py-8 text-center">
            No inquiries in this view.
          </p>
        )}
      </div>
    </div>
  );
};

/* ==================== 12. SEO MANAGEMENT ==================== */

export const SeoManagementPanel: React.FC<{
  actor: User;
  brand: BrandSettingsRecord;
  solutions: SolutionRecord[];
  articles: ArticleRecord[];
  onRefresh: () => Promise<void>;
}> = ({ actor, brand, solutions, articles, onRefresh }) => {
  const { showToast } = useToast();
  const [title, setTitle] = useState(brand.seoDefaultTitle);
  const [desc, setDesc] = useState(brand.seoDefaultDescription);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await saveBrandSettings(actor, {
        ...brand,
        seoDefaultTitle: title,
        seoDefaultDescription: desc,
      });
      await onRefresh();
      showToast('Global SEO metadata updated.', 'success');
    } catch {
      showToast('Failed to update SEO defaults.', 'error');
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <form
        onSubmit={handleSave}
        className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-4 max-w-3xl"
      >
        <h3 className="font-headline text-base font-bold text-dark-on-surface">
          Global Default SEO Metadata
        </h3>
        <AdminField label="Default Page Title">
          <input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} />
        </AdminField>
        <AdminField label="Default Meta Description">
          <textarea
            rows={3}
            className={inputCls}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </AdminField>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm w-fit cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Update Global SEO</span>
        </button>
      </form>

      <div className="flex flex-col gap-3">
        <h3 className="font-headline text-base font-bold text-dark-on-surface">
          Content SEO Coverage Audit
        </h3>
        <div className="overflow-x-auto border border-dark-outline-variant rounded-xl">
          <table className="w-full text-left text-sm">
            <thead className="bg-dark-surface-container text-xs font-mono text-dark-on-surface-variant border-b border-dark-outline-variant">
              <tr>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Record</th>
                <th className="px-4 py-3">SEO Title</th>
                <th className="px-4 py-3">Meta Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-outline-variant bg-dark-surface-container-low">
              {solutions.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-2.5 font-mono text-xs text-cyan-accent">Solution</td>
                  <td className="px-4 py-2.5 font-medium">{s.title}</td>
                  <td className="px-4 py-2.5 text-xs text-dark-on-surface-variant">
                    {s.seoTitle || 'Uses default'}
                  </td>
                  <td className="px-4 py-2.5 text-xs text-dark-on-surface-variant max-w-xs truncate">
                    {s.seoDescription || 'Uses short description'}
                  </td>
                </tr>
              ))}
              {articles.map((a) => (
                <tr key={a.id}>
                  <td className="px-4 py-2.5 font-mono text-xs text-electric-blue dark:text-sky-300">
                    Article
                  </td>
                  <td className="px-4 py-2.5 font-medium">{a.title}</td>
                  <td className="px-4 py-2.5 text-xs text-dark-on-surface-variant">
                    {a.seoTitle || 'Uses default'}
                  </td>
                  <td className="px-4 py-2.5 text-xs text-dark-on-surface-variant max-w-xs truncate">
                    {a.seoDescription || 'Uses summary'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ==================== 13. USER MANAGEMENT ==================== */

export const UserManagementPanel: React.FC<{
  actor: User;
  admins: AdminUserRecord[];
  users: UserAccountRecord[];
  onRefresh: () => Promise<void>;
}> = ({ actor, admins, users, onRefresh }) => {
  const { showToast } = useToast();
  const [uid, setUid] = useState('');
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [role, setRole] = useState<'admin' | 'editor'>('editor');

  const handleGrant = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addAdminUser(actor, { uid, email, displayName, role });
      setUid('');
      setEmail('');
      setDisplayName('');
      await onRefresh();
      showToast('Admin role granted.', 'success');
    } catch {
      showToast('Failed to grant role.', 'error');
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <form
        onSubmit={handleGrant}
        className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-5 flex flex-col gap-4 max-w-3xl"
      >
        <h3 className="font-headline text-base font-bold text-dark-on-surface">
          Grant Admin / Editor Role
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <AdminField label="Firebase Auth UID *">
            <input required className={inputCls} value={uid} onChange={(e) => setUid(e.target.value)} />
          </AdminField>
          <AdminField label="Email *">
            <input
              required
              type="email"
              className={inputCls}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </AdminField>
          <AdminField label="Display Name">
            <input
              className={inputCls}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
          </AdminField>
          <AdminField label="Role">
            <select
              className={inputCls}
              value={role}
              onChange={(e) => setRole(e.target.value as 'admin' | 'editor')}
            >
              <option value="editor">Editor</option>
              <option value="admin">Admin</option>
            </select>
          </AdminField>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-xs w-fit cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Grant Access</span>
        </button>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-base font-bold text-dark-on-surface">
            Authorized Admins ({admins.length})
          </h3>
          <div className="border border-dark-outline-variant rounded-xl divide-y divide-dark-outline-variant bg-dark-surface-container-low">
            {admins.map((a) => (
              <div key={a.id} className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-dark-on-surface">
                    {a.displayName || a.email}
                  </p>
                  <p className="font-mono text-xs text-dark-outline">
                    {a.email} · {a.role}
                  </p>
                </div>
                {a.uid !== actor.uid && (
                  <button
                    type="button"
                    onClick={async () => {
                      if (!window.confirm(`Revoke admin access for ${a.email}?`)) return;
                      await deleteDocument(actor, 'admins', a.id, a.email);
                      await onRefresh();
                      showToast('Role revoked.', 'success');
                    }}
                    className="p-1.5 rounded text-error hover:bg-error/10 cursor-pointer"
                    aria-label="Revoke access"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
            {admins.length === 0 && (
              <p className="p-4 text-xs text-dark-outline">
                Primary owner verified via allowlist. Additional admins appear here.
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-base font-bold text-dark-on-surface">
            Signed-In Users ({users.length})
          </h3>
          <div className="border border-dark-outline-variant rounded-xl divide-y divide-dark-outline-variant bg-dark-surface-container-low">
            {users.map((u) => (
              <div key={u.id} className="p-4 flex flex-col gap-0.5">
                <p className="text-sm font-medium text-dark-on-surface">
                  {u.displayName || u.email}
                </p>
                <p className="font-mono text-[11px] text-dark-outline truncate">
                  {u.email} · UID: {u.uid}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==================== 14. AUDIT LOGS ==================== */

export const AuditLogsPanel: React.FC<{ logs: AuditLogRecord[] }> = ({ logs }) => (
  <div className="overflow-x-auto border border-dark-outline-variant rounded-xl">
    <table className="w-full text-left text-sm">
      <thead className="bg-dark-surface-container text-xs font-mono text-dark-on-surface-variant border-b border-dark-outline-variant">
        <tr>
          <th className="px-4 py-3">Action</th>
          <th className="px-4 py-3">Entity</th>
          <th className="px-4 py-3">Summary</th>
          <th className="px-4 py-3">Actor</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-dark-outline-variant bg-dark-surface-container-low">
        {logs.map((log) => (
          <tr key={log.id}>
            <td className="px-4 py-3 font-mono text-xs text-info dark:text-cyan-accent">
              {log.action}
            </td>
            <td className="px-4 py-3 font-mono text-xs text-dark-on-surface-variant">
              {log.entityType}
            </td>
            <td className="px-4 py-3 text-sm text-dark-on-surface">{log.summary}</td>
            <td className="px-4 py-3 font-mono text-xs text-dark-outline">{log.actorEmail}</td>
          </tr>
        ))}
        {logs.length === 0 && (
          <tr>
            <td colSpan={4} className="px-4 py-8 text-center text-dark-outline">
              No audit log entries recorded yet.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);
