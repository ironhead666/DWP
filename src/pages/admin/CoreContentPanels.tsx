import React, { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { Eye, Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';
import {
  deleteDocument,
  saveBrandSettings,
  upsertApplication,
  upsertPortfolioProject,
  upsertSolution,
  upsertTechnology,
} from '../../lib/cmsService';
import {
  getApplicationStatusClasses,
  getProjectTypeClasses,
  getPubStatusClasses,
} from '../../lib/statusStyles';
import {
  APPLICATION_STATUSES,
  PROJECT_TYPES,
  TECH_CATEGORIES,
  toSlug,
  type ApplicationRecord,
  type BrandSettingsRecord,
  type PortfolioProjectRecord,
  type SolutionRecord,
  type TechnologyRecord,
} from '../../types/cms';
import type { IconKey } from '../../data/siteData';
import {
  AdminField,
  AdminModal,
  commaToArray,
  ICON_KEY_OPTIONS,
  ImageUploadField,
  inputCls,
  linesToArray,
  PublicationControls,
} from './adminShared';

/* ==================== 1. BRAND SETTINGS ==================== */

export const BrandSettingsPanel: React.FC<{
  actor: User;
  brand: BrandSettingsRecord;
  onRefresh: () => Promise<void>;
}> = ({ actor, brand, onRefresh }) => {
  const { showToast } = useToast();
  const [form, setForm] = useState(brand);
  const [saving, setSaving] = useState(false);

  useEffect(() => setForm(brand), [brand]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveBrandSettings(actor, form);
      await onRefresh();
      showToast('Brand settings saved.', 'success');
    } catch {
      showToast('Failed to save brand settings.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-5 max-w-3xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AdminField label="Brand Name">
          <input
            className={inputCls}
            value={form.brandName}
            onChange={(e) => setForm({ ...form, brandName: e.target.value })}
            required
          />
        </AdminField>
        <AdminField label="Positioning Line">
          <input
            className={inputCls}
            value={form.positioning}
            onChange={(e) => setForm({ ...form, positioning: e.target.value })}
          />
        </AdminField>
      </div>
      <AdminField label="Brand Tagline">
        <input
          className={inputCls}
          value={form.tagline}
          onChange={(e) => setForm({ ...form, tagline: e.target.value })}
        />
      </AdminField>
      <AdminField label="Hero Headline">
        <input
          className={inputCls}
          value={form.heroHeadline}
          onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
        />
      </AdminField>
      <AdminField label="Hero Description">
        <textarea
          rows={3}
          className={inputCls}
          value={form.heroDescription}
          onChange={(e) => setForm({ ...form, heroDescription: e.target.value })}
        />
      </AdminField>
      <AdminField label="About DWP Solutions Summary">
        <textarea
          rows={4}
          className={inputCls}
          value={form.aboutSummary}
          onChange={(e) => setForm({ ...form, aboutSummary: e.target.value })}
        />
      </AdminField>
      <AdminField label="Footer Copyright">
        <input
          className={inputCls}
          value={form.footerCopyright}
          onChange={(e) => setForm({ ...form, footerCopyright: e.target.value })}
        />
      </AdminField>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-dark-outline-variant">
        <AdminField label="Default SEO Title">
          <input
            className={inputCls}
            value={form.seoDefaultTitle}
            onChange={(e) => setForm({ ...form, seoDefaultTitle: e.target.value })}
          />
        </AdminField>
        <AdminField label="Default SEO Description">
          <input
            className={inputCls}
            value={form.seoDefaultDescription}
            onChange={(e) => setForm({ ...form, seoDefaultDescription: e.target.value })}
          />
        </AdminField>
      </div>
      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm w-fit cursor-pointer disabled:opacity-60"
      >
        <Save className="w-4 h-4" />
        <span>{saving ? 'Saving...' : 'Save Brand Settings'}</span>
      </button>
    </form>
  );
};

/* ==================== 2. SOLUTIONS MANAGEMENT ==================== */

const EMPTY_SOLUTION: Omit<SolutionRecord, 'id' | 'authorId'> = {
  slug: '',
  title: '',
  category: 'Enterprise Core',
  shortDescription: '',
  description: '',
  businessChallenges: [],
  solutionApproach: '',
  capabilities: [],
  relatedAppSlugs: [],
  relatedProjectSlugs: [],
  imageUrl: '',
  iconKey: 'domain',
  accentStyle: 'blue',
  seoTitle: '',
  seoDescription: '',
  publicationStatus: 'draft',
  visibility: 'public',
  featured: false,
  orderIndex: 1,
};

export const SolutionsPanel: React.FC<{
  actor: User;
  items: SolutionRecord[];
  onRefresh: () => Promise<void>;
}> = ({ actor, items, onRefresh }) => {
  const { showToast } = useToast();
  const [editing, setEditing] = useState<{ id?: string; data: typeof EMPTY_SOLUTION } | null>(null);
  const [preview, setPreview] = useState<SolutionRecord | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await upsertSolution(actor, editing.data, editing.id);
      await onRefresh();
      setEditing(null);
      showToast('Solution saved.', 'success');
    } catch {
      showToast('Failed to save solution.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: SolutionRecord) => {
    if (!window.confirm(`Delete solution "${item.title}"?`)) return;
    try {
      await deleteDocument(actor, 'solutions', item.id, item.title);
      await onRefresh();
      showToast('Solution deleted.', 'success');
    } catch {
      showToast('Failed to delete solution.', 'error');
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between items-center gap-4">
        <p className="text-sm text-dark-on-surface-variant">
          {items.length} solution records in database
        </p>
        <button
          type="button"
          onClick={() =>
            setEditing({ data: { ...EMPTY_SOLUTION, orderIndex: items.length + 1 } })
          }
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Solution</span>
        </button>
      </div>

      <div className="overflow-x-auto border border-dark-outline-variant rounded-xl">
        <table className="w-full text-left text-sm">
          <thead className="bg-dark-surface-container text-xs font-mono text-dark-on-surface-variant border-b border-dark-outline-variant">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Visibility</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-outline-variant bg-dark-surface-container-low">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3 font-medium text-dark-on-surface">
                  {item.title}
                  {item.featured && (
                    <span className="ml-2 font-mono text-[10px] text-cyan-accent">Featured</span>
                  )}
                </td>
                <td className="px-4 py-3 text-dark-on-surface-variant">{item.category}</td>
                <td className="px-4 py-3">
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded border ${getPubStatusClasses(
                      item.publicationStatus
                    )}`}
                  >
                    {item.publicationStatus}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-dark-on-surface-variant">
                  {item.visibility}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreview(item)}
                      aria-label={`Preview ${item.title}`}
                      className="p-1.5 rounded hover:bg-dark-surface-container text-dark-outline hover:text-cyan-accent cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing({ id: item.id, data: { ...item } })}
                      aria-label={`Edit ${item.title}`}
                      className="p-1.5 rounded hover:bg-dark-surface-container text-dark-outline hover:text-dark-on-surface cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      aria-label={`Delete ${item.title}`}
                      className="p-1.5 rounded hover:bg-error/10 text-dark-outline hover:text-error cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-dark-outline">
                  No solutions stored yet. Click "Add Solution" or initialize starter data on the
                  Dashboard.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <AdminModal
          title={editing.id ? 'Edit Solution' : 'Create Solution'}
          onClose={() => setEditing(null)}
        >
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AdminField label="Title *">
                <input
                  required
                  className={inputCls}
                  value={editing.data.title}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: {
                        ...editing.data,
                        title: e.target.value,
                        slug: editing.id ? editing.data.slug : toSlug(e.target.value),
                      },
                    })
                  }
                />
              </AdminField>
              <AdminField label="Slug">
                <input
                  className={inputCls}
                  value={editing.data.slug}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: { ...editing.data, slug: toSlug(e.target.value) },
                    })
                  }
                />
              </AdminField>
              <AdminField label="Category">
                <input
                  className={inputCls}
                  value={editing.data.category}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: { ...editing.data, category: e.target.value },
                    })
                  }
                />
              </AdminField>
              <div className="grid grid-cols-2 gap-3">
                <AdminField label="Icon">
                  <select
                    className={inputCls}
                    value={editing.data.iconKey}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        data: { ...editing.data, iconKey: e.target.value as IconKey },
                      })
                    }
                  >
                    {ICON_KEY_OPTIONS.map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </select>
                </AdminField>
                <AdminField label="Order">
                  <input
                    type="number"
                    className={inputCls}
                    value={editing.data.orderIndex}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        data: { ...editing.data, orderIndex: Number(e.target.value) },
                      })
                    }
                  />
                </AdminField>
              </div>
            </div>
            <AdminField label="Short Description *">
              <textarea
                rows={2}
                required
                className={inputCls}
                value={editing.data.shortDescription}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    data: { ...editing.data, shortDescription: e.target.value },
                  })
                }
              />
            </AdminField>
            <AdminField label="Full Description">
              <textarea
                rows={4}
                className={inputCls}
                value={editing.data.description}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    data: { ...editing.data, description: e.target.value },
                  })
                }
              />
            </AdminField>
            <AdminField label="Business Challenges" hint="one per line">
              <textarea
                rows={3}
                className={inputCls}
                value={(editing.data.businessChallenges || []).join('\n')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    data: { ...editing.data, businessChallenges: linesToArray(e.target.value) },
                  })
                }
              />
            </AdminField>
            <AdminField label="Solution Approach">
              <textarea
                rows={3}
                className={inputCls}
                value={editing.data.solutionApproach}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    data: { ...editing.data, solutionApproach: e.target.value },
                  })
                }
              />
            </AdminField>
            <AdminField label="Capabilities" hint="one per line">
              <textarea
                rows={3}
                className={inputCls}
                value={(editing.data.capabilities || []).join('\n')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    data: { ...editing.data, capabilities: linesToArray(e.target.value) },
                  })
                }
              />
            </AdminField>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AdminField label="Related App Slugs" hint="comma-separated">
                <input
                  className={inputCls}
                  value={(editing.data.relatedAppSlugs || []).join(', ')}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: { ...editing.data, relatedAppSlugs: commaToArray(e.target.value) },
                    })
                  }
                />
              </AdminField>
              <AdminField label="Related Project Slugs" hint="comma-separated">
                <input
                  className={inputCls}
                  value={(editing.data.relatedProjectSlugs || []).join(', ')}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: { ...editing.data, relatedProjectSlugs: commaToArray(e.target.value) },
                    })
                  }
                />
              </AdminField>
            </div>
            <ImageUploadField
              label="Cover Image"
              value={editing.data.imageUrl}
              onChange={(nextUrl) =>
                setEditing({ ...editing, data: { ...editing.data, imageUrl: nextUrl } })
              }
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AdminField label="SEO Title">
                <input
                  className={inputCls}
                  value={editing.data.seoTitle}
                  onChange={(e) =>
                    setEditing({ ...editing, data: { ...editing.data, seoTitle: e.target.value } })
                  }
                />
              </AdminField>
              <AdminField label="SEO Description">
                <input
                  className={inputCls}
                  value={editing.data.seoDescription}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: { ...editing.data, seoDescription: e.target.value },
                    })
                  }
                />
              </AdminField>
            </div>
            <PublicationControls
              publicationStatus={editing.data.publicationStatus}
              visibility={editing.data.visibility}
              featured={editing.data.featured}
              onStatusChange={(v) =>
                setEditing({ ...editing, data: { ...editing.data, publicationStatus: v } })
              }
              onVisibilityChange={(v) =>
                setEditing({ ...editing, data: { ...editing.data, visibility: v } })
              }
              onFeaturedChange={(v) =>
                setEditing({ ...editing, data: { ...editing.data, featured: v } })
              }
            />
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-lg border border-dark-outline-variant text-sm text-dark-on-surface cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm cursor-pointer disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save Solution'}
              </button>
            </div>
          </form>
        </AdminModal>
      )}

      {preview && (
        <AdminModal title={`Preview: ${preview.title}`} onClose={() => setPreview(null)}>
          <div className="flex flex-col gap-3 text-sm">
            <span className="font-mono text-xs text-cyan-accent">{preview.category}</span>
            <p className="text-dark-on-surface font-medium">{preview.shortDescription}</p>
            <p className="text-dark-on-surface-variant">{preview.description}</p>
            <h4 className="font-bold text-dark-on-surface pt-2">Capabilities</h4>
            <ul className="list-disc pl-5 text-dark-on-surface-variant">
              {(preview.capabilities || []).map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </AdminModal>
      )}
    </div>
  );
};

/* ==================== 3. APPLICATIONS MANAGEMENT ==================== */

const EMPTY_APP: Omit<ApplicationRecord, 'id' | 'authorId'> = {
  slug: '',
  name: '',
  category: 'Enterprise Systems',
  categoryBadge: 'Enterprise',
  status: 'Planning',
  summary: '',
  description: '',
  architectureOverview: '',
  capabilities: [],
  technologies: [],
  roleScope: '',
  docUrl: '',
  externalUrl: '',
  imageUrl: '',
  galleryUrls: [],
  relatedProjectSlugs: [],
  iconKey: 'code',
  accentStyle: 'blue',
  publicationStatus: 'draft',
  visibility: 'public',
  featured: false,
  orderIndex: 1,
};

export const ApplicationsPanel: React.FC<{
  actor: User;
  items: ApplicationRecord[];
  onRefresh: () => Promise<void>;
}> = ({ actor, items, onRefresh }) => {
  const { showToast } = useToast();
  const [editing, setEditing] = useState<{ id?: string; data: typeof EMPTY_APP } | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await upsertApplication(actor, editing.data, editing.id);
      await onRefresh();
      setEditing(null);
      showToast('Application saved.', 'success');
    } catch {
      showToast('Failed to save application.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: ApplicationRecord) => {
    if (!window.confirm(`Delete application "${item.name}"?`)) return;
    try {
      await deleteDocument(actor, 'applications', item.id, item.name);
      await onRefresh();
      showToast('Application deleted.', 'success');
    } catch {
      showToast('Failed to delete application.', 'error');
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between items-center gap-4">
        <p className="text-sm text-dark-on-surface-variant">{items.length} applications</p>
        <button
          type="button"
          onClick={() => setEditing({ data: { ...EMPTY_APP, orderIndex: items.length + 1 } })}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Application</span>
        </button>
      </div>

      <div className="overflow-x-auto border border-dark-outline-variant rounded-xl">
        <table className="w-full text-left text-sm">
          <thead className="bg-dark-surface-container text-xs font-mono text-dark-on-surface-variant border-b border-dark-outline-variant">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Lifecycle</th>
              <th className="px-4 py-3">CMS Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-outline-variant bg-dark-surface-container-low">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3 font-medium text-dark-on-surface">{item.name}</td>
                <td className="px-4 py-3 text-dark-on-surface-variant">{item.category}</td>
                <td className="px-4 py-3">
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded border ${getApplicationStatusClasses(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded border ${getPubStatusClasses(
                      item.publicationStatus
                    )}`}
                  >
                    {item.publicationStatus}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEditing({ id: item.id, data: { ...item } })}
                      className="p-1.5 rounded hover:bg-dark-surface-container text-dark-outline hover:text-dark-on-surface cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="p-1.5 rounded hover:bg-error/10 text-dark-outline hover:text-error cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <AdminModal
          title={editing.id ? 'Edit Application' : 'Create Application'}
          onClose={() => setEditing(null)}
        >
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AdminField label="Application Name *">
                <input
                  required
                  className={inputCls}
                  value={editing.data.name}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: {
                        ...editing.data,
                        name: e.target.value,
                        slug: editing.id ? editing.data.slug : toSlug(e.target.value),
                      },
                    })
                  }
                />
              </AdminField>
              <AdminField label="Lifecycle Status">
                <select
                  className={inputCls}
                  value={editing.data.status}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: {
                        ...editing.data,
                        status: e.target.value as ApplicationRecord['status'],
                      },
                    })
                  }
                >
                  {APPLICATION_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </AdminField>
              <AdminField label="Category">
                <input
                  className={inputCls}
                  value={editing.data.category}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: { ...editing.data, category: e.target.value },
                    })
                  }
                />
              </AdminField>
              <AdminField label="Short Badge Label">
                <input
                  className={inputCls}
                  value={editing.data.categoryBadge}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: { ...editing.data, categoryBadge: e.target.value },
                    })
                  }
                />
              </AdminField>
            </div>
            <AdminField label="Summary *">
              <textarea
                rows={2}
                required
                className={inputCls}
                value={editing.data.summary}
                onChange={(e) =>
                  setEditing({ ...editing, data: { ...editing.data, summary: e.target.value } })
                }
              />
            </AdminField>
            <AdminField label="Architecture Overview">
              <textarea
                rows={3}
                className={inputCls}
                value={editing.data.architectureOverview}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    data: { ...editing.data, architectureOverview: e.target.value },
                  })
                }
              />
            </AdminField>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AdminField label="Capabilities" hint="one per line">
                <textarea
                  rows={3}
                  className={inputCls}
                  value={(editing.data.capabilities || []).join('\n')}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: { ...editing.data, capabilities: linesToArray(e.target.value) },
                    })
                  }
                />
              </AdminField>
              <AdminField label="Technologies" hint="comma-separated">
                <textarea
                  rows={3}
                  className={inputCls}
                  value={(editing.data.technologies || []).join(', ')}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: { ...editing.data, technologies: commaToArray(e.target.value) },
                    })
                  }
                />
              </AdminField>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AdminField label="Documentation URL">
                <input
                  type="url"
                  className={inputCls}
                  placeholder="https://..."
                  value={editing.data.docUrl}
                  onChange={(e) =>
                    setEditing({ ...editing, data: { ...editing.data, docUrl: e.target.value } })
                  }
                />
              </AdminField>
              <AdminField label="External App URL">
                <input
                  type="url"
                  className={inputCls}
                  placeholder="https://..."
                  value={editing.data.externalUrl}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: { ...editing.data, externalUrl: e.target.value },
                    })
                  }
                />
              </AdminField>
            </div>
            <ImageUploadField
              label="Cover Image"
              value={editing.data.imageUrl}
              onChange={(nextUrl) =>
                setEditing({ ...editing, data: { ...editing.data, imageUrl: nextUrl } })
              }
            />
            <PublicationControls
              publicationStatus={editing.data.publicationStatus}
              visibility={editing.data.visibility}
              featured={editing.data.featured}
              onStatusChange={(v) =>
                setEditing({ ...editing, data: { ...editing.data, publicationStatus: v } })
              }
              onVisibilityChange={(v) =>
                setEditing({ ...editing, data: { ...editing.data, visibility: v } })
              }
              onFeaturedChange={(v) =>
                setEditing({ ...editing, data: { ...editing.data, featured: v } })
              }
            />
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-lg border border-dark-outline-variant text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm cursor-pointer disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save Application'}
              </button>
            </div>
          </form>
        </AdminModal>
      )}
    </div>
  );
};

/* ==================== 4. PORTFOLIO MANAGEMENT ==================== */

const EMPTY_PROJECT: Omit<PortfolioProjectRecord, 'id' | 'authorId'> = {
  slug: '',
  title: '',
  category: 'Enterprise Systems',
  projectType: 'Personal',
  subtitle: '',
  description: '',
  businessChallenge: '',
  solution: '',
  contribution: '',
  technologies: [],
  timeline: '',
  outcomes: '',
  imageUrl: '',
  imageAlt: '',
  publicationStatus: 'draft',
  visibility: 'public',
  featured: false,
  orderIndex: 1,
};

export const PortfolioPanel: React.FC<{
  actor: User;
  items: PortfolioProjectRecord[];
  onRefresh: () => Promise<void>;
}> = ({ actor, items, onRefresh }) => {
  const { showToast } = useToast();
  const [editing, setEditing] = useState<{ id?: string; data: typeof EMPTY_PROJECT } | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await upsertPortfolioProject(actor, editing.data, editing.id);
      await onRefresh();
      setEditing(null);
      showToast('Case study saved.', 'success');
    } catch {
      showToast('Failed to save case study.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: PortfolioProjectRecord) => {
    if (!window.confirm(`Delete project "${item.title}"?`)) return;
    try {
      await deleteDocument(actor, 'portfolio_projects', item.id, item.title);
      await onRefresh();
      showToast('Project deleted.', 'success');
    } catch {
      showToast('Failed to delete project.', 'error');
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between items-center">
        <p className="text-sm text-dark-on-surface-variant">{items.length} case studies</p>
        <button
          type="button"
          onClick={() => setEditing({ data: { ...EMPTY_PROJECT, orderIndex: items.length + 1 } })}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Case Study</span>
        </button>
      </div>

      <div className="overflow-x-auto border border-dark-outline-variant rounded-xl">
        <table className="w-full text-left text-sm">
          <thead className="bg-dark-surface-container text-xs font-mono text-dark-on-surface-variant border-b border-dark-outline-variant">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Visibility</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-outline-variant bg-dark-surface-container-low">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3 font-medium text-dark-on-surface">{item.title}</td>
                <td className="px-4 py-3">
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded border ${getProjectTypeClasses(
                      item.projectType
                    )}`}
                  >
                    {item.projectType}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded border ${getPubStatusClasses(
                      item.publicationStatus
                    )}`}
                  >
                    {item.publicationStatus}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-dark-on-surface-variant">
                  {item.visibility}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEditing({ id: item.id, data: { ...item } })}
                      className="p-1.5 rounded hover:bg-dark-surface-container text-dark-outline hover:text-dark-on-surface cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="p-1.5 rounded hover:bg-error/10 text-dark-outline hover:text-error cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <AdminModal
          title={editing.id ? 'Edit Case Study' : 'Create Case Study'}
          onClose={() => setEditing(null)}
        >
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AdminField label="Project Title *">
                <input
                  required
                  className={inputCls}
                  value={editing.data.title}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: {
                        ...editing.data,
                        title: e.target.value,
                        slug: editing.id ? editing.data.slug : toSlug(e.target.value),
                      },
                    })
                  }
                />
              </AdminField>
              <AdminField label="Project Type">
                <select
                  className={inputCls}
                  value={editing.data.projectType}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: {
                        ...editing.data,
                        projectType: e.target.value as PortfolioProjectRecord['projectType'],
                      },
                    })
                  }
                >
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </AdminField>
              <AdminField label="Category">
                <input
                  className={inputCls}
                  value={editing.data.category}
                  onChange={(e) =>
                    setEditing({ ...editing, data: { ...editing.data, category: e.target.value } })
                  }
                />
              </AdminField>
              <AdminField label="Timeline">
                <input
                  className={inputCls}
                  placeholder="e.g. 2024 · Phased Rollout"
                  value={editing.data.timeline}
                  onChange={(e) =>
                    setEditing({ ...editing, data: { ...editing.data, timeline: e.target.value } })
                  }
                />
              </AdminField>
            </div>
            <AdminField label="Description *">
              <textarea
                rows={2}
                required
                className={inputCls}
                value={editing.data.description}
                onChange={(e) =>
                  setEditing({ ...editing, data: { ...editing.data, description: e.target.value } })
                }
              />
            </AdminField>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AdminField label="Business Challenge">
                <textarea
                  rows={3}
                  className={inputCls}
                  value={editing.data.businessChallenge}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: { ...editing.data, businessChallenge: e.target.value },
                    })
                  }
                />
              </AdminField>
              <AdminField label="Solution">
                <textarea
                  rows={3}
                  className={inputCls}
                  value={editing.data.solution}
                  onChange={(e) =>
                    setEditing({ ...editing, data: { ...editing.data, solution: e.target.value } })
                  }
                />
              </AdminField>
            </div>
            <AdminField label="Contribution">
              <textarea
                rows={2}
                className={inputCls}
                value={editing.data.contribution}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    data: { ...editing.data, contribution: e.target.value },
                  })
                }
              />
            </AdminField>
            <AdminField label="Outcomes">
              <textarea
                rows={2}
                className={inputCls}
                value={editing.data.outcomes}
                onChange={(e) =>
                  setEditing({ ...editing, data: { ...editing.data, outcomes: e.target.value } })
                }
              />
            </AdminField>
            <AdminField label="Technologies" hint="comma-separated">
              <input
                className={inputCls}
                value={(editing.data.technologies || []).join(', ')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    data: { ...editing.data, technologies: commaToArray(e.target.value) },
                  })
                }
              />
            </AdminField>
            <ImageUploadField
              label="Cover Image"
              value={editing.data.imageUrl}
              onChange={(nextUrl) =>
                setEditing({ ...editing, data: { ...editing.data, imageUrl: nextUrl } })
              }
            />
            <PublicationControls
              publicationStatus={editing.data.publicationStatus}
              visibility={editing.data.visibility}
              featured={editing.data.featured}
              onStatusChange={(v) =>
                setEditing({ ...editing, data: { ...editing.data, publicationStatus: v } })
              }
              onVisibilityChange={(v) =>
                setEditing({ ...editing, data: { ...editing.data, visibility: v } })
              }
              onFeaturedChange={(v) =>
                setEditing({ ...editing, data: { ...editing.data, featured: v } })
              }
            />
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-lg border border-dark-outline-variant text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm cursor-pointer disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save Case Study'}
              </button>
            </div>
          </form>
        </AdminModal>
      )}
    </div>
  );
};

/* ==================== 5. TECHNOLOGY MANAGEMENT ==================== */

const EMPTY_TECH: Omit<TechnologyRecord, 'id' | 'authorId'> = {
  slug: '',
  name: '',
  category: TECH_CATEGORIES[0],
  role: '',
  description: '',
  iconKey: 'code',
  highlight: false,
  publicationStatus: 'published',
  visibility: 'public',
  orderIndex: 1,
};

export const TechnologiesPanel: React.FC<{
  actor: User;
  items: TechnologyRecord[];
  onRefresh: () => Promise<void>;
}> = ({ actor, items, onRefresh }) => {
  const { showToast } = useToast();
  const [editing, setEditing] = useState<{ id?: string; data: typeof EMPTY_TECH } | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await upsertTechnology(actor, editing.data, editing.id);
      await onRefresh();
      setEditing(null);
      showToast('Technology saved.', 'success');
    } catch {
      showToast('Failed to save technology.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: TechnologyRecord) => {
    if (!window.confirm(`Delete technology "${item.name}"?`)) return;
    try {
      await deleteDocument(actor, 'technologies', item.id, item.name);
      await onRefresh();
      showToast('Technology deleted.', 'success');
    } catch {
      showToast('Failed to delete technology.', 'error');
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between items-center">
        <p className="text-sm text-dark-on-surface-variant">{items.length} technologies</p>
        <button
          type="button"
          onClick={() => setEditing({ data: { ...EMPTY_TECH, orderIndex: items.length + 1 } })}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Technology</span>
        </button>
      </div>

      <div className="overflow-x-auto border border-dark-outline-variant rounded-xl">
        <table className="w-full text-left text-sm">
          <thead className="bg-dark-surface-container text-xs font-mono text-dark-on-surface-variant border-b border-dark-outline-variant">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-outline-variant bg-dark-surface-container-low">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3 font-medium text-dark-on-surface">{item.name}</td>
                <td className="px-4 py-3 text-dark-on-surface-variant">{item.category}</td>
                <td className="px-4 py-3 font-mono text-xs text-dark-outline">{item.role}</td>
                <td className="px-4 py-3">
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded border ${getPubStatusClasses(
                      item.publicationStatus
                    )}`}
                  >
                    {item.publicationStatus}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEditing({ id: item.id, data: { ...item } })}
                      className="p-1.5 rounded hover:bg-dark-surface-container text-dark-outline hover:text-dark-on-surface cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="p-1.5 rounded hover:bg-error/10 text-dark-outline hover:text-error cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <AdminModal
          title={editing.id ? 'Edit Technology' : 'Add Technology'}
          onClose={() => setEditing(null)}
          maxWidth="max-w-xl"
        >
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AdminField label="Name *">
                <input
                  required
                  className={inputCls}
                  value={editing.data.name}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: {
                        ...editing.data,
                        name: e.target.value,
                        slug: editing.id ? editing.data.slug : toSlug(e.target.value),
                      },
                    })
                  }
                />
              </AdminField>
              <AdminField label="Category">
                <select
                  className={inputCls}
                  value={editing.data.category}
                  onChange={(e) =>
                    setEditing({ ...editing, data: { ...editing.data, category: e.target.value } })
                  }
                >
                  {TECH_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </AdminField>
              <AdminField label="Role Label">
                <input
                  className={inputCls}
                  value={editing.data.role}
                  onChange={(e) =>
                    setEditing({ ...editing, data: { ...editing.data, role: e.target.value } })
                  }
                />
              </AdminField>
              <AdminField label="Icon">
                <select
                  className={inputCls}
                  value={editing.data.iconKey}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      data: { ...editing.data, iconKey: e.target.value as IconKey },
                    })
                  }
                >
                  {ICON_KEY_OPTIONS.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </AdminField>
            </div>
            <AdminField label="Description">
              <textarea
                rows={3}
                className={inputCls}
                value={editing.data.description}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    data: { ...editing.data, description: e.target.value },
                  })
                }
              />
            </AdminField>
            <label className="inline-flex items-center gap-2 text-sm text-dark-on-surface cursor-pointer">
              <input
                type="checkbox"
                checked={editing.data.highlight}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    data: { ...editing.data, highlight: e.target.checked },
                  })
                }
                className="w-4 h-4 accent-cyan-accent"
              />
              <span>Highlight card on public stack</span>
            </label>
            <PublicationControls
              publicationStatus={editing.data.publicationStatus}
              visibility={editing.data.visibility}
              onStatusChange={(v) =>
                setEditing({ ...editing, data: { ...editing.data, publicationStatus: v } })
              }
              onVisibilityChange={(v) =>
                setEditing({ ...editing, data: { ...editing.data, visibility: v } })
              }
            />
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-lg border border-dark-outline-variant text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm cursor-pointer"
              >
                {saving ? 'Saving...' : 'Save Technology'}
              </button>
            </div>
          </form>
        </AdminModal>
      )}
    </div>
  );
};
