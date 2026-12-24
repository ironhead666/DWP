import React, { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { Eye, Lock, Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';
import {
  deleteDocument,
  fetchFounderPrivateContact,
  saveFounderPrivateContact,
  saveFounderProfile,
  upsertArticle,
} from '../../lib/cmsService';
import { getPubStatusClasses } from '../../lib/statusStyles';
import {
  INSIGHT_CATEGORIES,
  toSlug,
  type ArticleRecord,
  type CareerEntry,
  type EducationEntry,
  type ExpertiseEntry,
  type FounderPrivateContactRecord,
  type FounderProfileRecord,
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

/* ==================== 6. FOUNDER PROFILE + PRIVATE CONTACT ==================== */

export const FounderProfilePanel: React.FC<{
  actor: User;
  profile: FounderProfileRecord;
  onRefresh: () => Promise<void>;
}> = ({ actor, profile, onRefresh }) => {
  const { showToast } = useToast();
  const [form, setForm] = useState(profile);
  const [priv, setPriv] = useState<FounderPrivateContactRecord>({
    email: '',
    phone: '',
    location: '',
  });
  const [saving, setSaving] = useState(false);
  const [savingPriv, setSavingPriv] = useState(false);

  useEffect(() => setForm(profile), [profile]);
  useEffect(() => {
    fetchFounderPrivateContact()
      .then((res) => setPriv(res))
      .catch(() => {});
  }, []);

  const handleSavePublic = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveFounderProfile(actor, form);
      await onRefresh();
      showToast('Founder profile saved.', 'success');
    } catch {
      showToast('Failed to save founder profile.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSavePrivate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPriv(true);
    try {
      await saveFounderPrivateContact(actor, priv);
      showToast('Private contact details updated.', 'success');
    } catch {
      showToast('Failed to save private contact details.', 'error');
    } finally {
      setSavingPriv(false);
    }
  };

  return (
    <div className="flex flex-col gap-10 max-w-3xl">
      <form onSubmit={handleSavePublic} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AdminField label="Full Name">
            <input
              required
              className={inputCls}
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
          </AdminField>
          <AdminField label="Professional Title">
            <input
              className={inputCls}
              value={form.professionalTitle}
              onChange={(e) => setForm({ ...form, professionalTitle: e.target.value })}
            />
          </AdminField>
        </div>
        <AdminField label="Positioning Line">
          <input
            className={inputCls}
            value={form.positioningLine}
            onChange={(e) => setForm({ ...form, positioningLine: e.target.value })}
          />
        </AdminField>
        <AdminField label="Professional Summary">
          <textarea
            rows={3}
            className={inputCls}
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
          />
        </AdminField>
        <AdminField label="Full Biography">
          <textarea
            rows={5}
            className={inputCls}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
          />
        </AdminField>
        <ImageUploadField
          label="Foto Profil Founder"
          aspectClass="w-24 h-28"
          value={form.portraitUrl}
          onChange={(nextUrl) => setForm({ ...form, portraitUrl: nextUrl })}
        />
        <AdminField label="CV Download URL" hint="optional HTTPS link">
          <input
            type="url"
            placeholder="https://..."
            className={inputCls}
            value={form.cvDownloadUrl}
            onChange={(e) => setForm({ ...form, cvDownloadUrl: e.target.value })}
          />
        </AdminField>
        <AdminField label="Skills" hint="comma-separated">
          <textarea
            rows={2}
            className={inputCls}
            value={(form.skills || []).join(', ')}
            onChange={(e) => setForm({ ...form, skills: commaToArray(e.target.value) })}
          />
        </AdminField>
        <label className="inline-flex items-center gap-2 text-sm text-dark-on-surface cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(form.showPrivateContact)}
            onChange={(e) => setForm({ ...form, showPrivateContact: e.target.checked })}
            className="w-4 h-4 accent-cyan-accent"
          />
          <span>Allow direct contact flag (private details remain isolated below)</span>
        </label>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm w-fit cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Public Profile'}</span>
        </button>
      </form>

      <form
        onSubmit={handleSavePrivate}
        className="border border-dark-outline-variant rounded-xl p-6 bg-dark-surface-container-low flex flex-col gap-4"
      >
        <div className="flex items-center gap-2 text-info dark:text-cyan-accent">
          <Lock className="w-4 h-4" />
          <h3 className="font-headline text-base font-bold text-dark-on-surface">
            Private Contact Vault (Admin Only)
          </h3>
        </div>
        <p className="text-xs text-dark-on-surface-variant">
          Stored in a separate admin-only subcollection. Never exposed to public visitors.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <AdminField label="Private Email">
            <input
              type="email"
              className={inputCls}
              value={priv.email}
              onChange={(e) => setPriv({ ...priv, email: e.target.value })}
            />
          </AdminField>
          <AdminField label="Phone">
            <input
              className={inputCls}
              value={priv.phone}
              onChange={(e) => setPriv({ ...priv, phone: e.target.value })}
            />
          </AdminField>
          <AdminField label="Location">
            <input
              className={inputCls}
              value={priv.location}
              onChange={(e) => setPriv({ ...priv, location: e.target.value })}
            />
          </AdminField>
        </div>
        <button
          type="submit"
          disabled={savingPriv}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-surface-container border border-dark-outline-variant hover:border-cyan-accent text-sm font-semibold text-dark-on-surface w-fit cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{savingPriv ? 'Saving...' : 'Save Private Vault'}</span>
        </button>
      </form>
    </div>
  );
};

/* ==================== 7. CAREER HISTORY & EDUCATION ==================== */

export const CareerHistoryPanel: React.FC<{
  actor: User;
  profile: FounderProfileRecord;
  onRefresh: () => Promise<void>;
}> = ({ actor, profile, onRefresh }) => {
  const { showToast } = useToast();
  const [career, setCareer] = useState<CareerEntry[]>(profile.careerHistory || []);
  const [education, setEducation] = useState<EducationEntry[]>(profile.education || []);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setCareer(profile.careerHistory || []);
    setEducation(profile.education || []);
  }, [profile]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveFounderProfile(actor, { ...profile, careerHistory: career, education });
      await onRefresh();
      showToast('Career history & education saved.', 'success');
    } catch {
      showToast('Failed to save career history.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 max-w-4xl">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="font-headline text-lg font-bold text-dark-on-surface">Career History</h3>
          <button
            type="button"
            onClick={() =>
              setCareer([
                ...career,
                { period: '', title: '', organization: '', description: '', highlight: false },
              ])
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Role</span>
          </button>
        </div>
        {career.map((entry, idx) => (
          <div
            key={idx}
            className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-4 flex flex-col gap-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <AdminField label="Period">
                <input
                  className={inputCls}
                  value={entry.period}
                  onChange={(e) => {
                    const next = [...career];
                    next[idx] = { ...entry, period: e.target.value };
                    setCareer(next);
                  }}
                />
              </AdminField>
              <AdminField label="Role Title">
                <input
                  className={inputCls}
                  value={entry.title}
                  onChange={(e) => {
                    const next = [...career];
                    next[idx] = { ...entry, title: e.target.value };
                    setCareer(next);
                  }}
                />
              </AdminField>
              <AdminField label="Organization">
                <input
                  className={inputCls}
                  value={entry.organization}
                  onChange={(e) => {
                    const next = [...career];
                    next[idx] = { ...entry, organization: e.target.value };
                    setCareer(next);
                  }}
                />
              </AdminField>
            </div>
            <AdminField label="Description">
              <textarea
                rows={2}
                className={inputCls}
                value={entry.description}
                onChange={(e) => {
                  const next = [...career];
                  next[idx] = { ...entry, description: e.target.value };
                  setCareer(next);
                }}
              />
            </AdminField>
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-xs text-dark-on-surface cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(entry.highlight)}
                  onChange={(e) => {
                    const next = [...career];
                    next[idx] = { ...entry, highlight: e.target.checked };
                    setCareer(next);
                  }}
                />
                <span>Highlight entry</span>
              </label>
              <button
                type="button"
                onClick={() => setCareer(career.filter((_, i) => i !== idx))}
                className="text-xs text-error hover:underline cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 border-t border-dark-outline-variant pt-6">
        <div className="flex items-center justify-between">
          <h3 className="font-headline text-lg font-bold text-dark-on-surface">Education</h3>
          <button
            type="button"
            onClick={() =>
              setEducation([...education, { degree: '', institution: '', focus: '' }])
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Education</span>
          </button>
        </div>
        {education.map((edu, idx) => (
          <div
            key={idx}
            className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
          >
            <AdminField label="Degree">
              <input
                className={inputCls}
                value={edu.degree}
                onChange={(e) => {
                  const next = [...education];
                  next[idx] = { ...edu, degree: e.target.value };
                  setEducation(next);
                }}
              />
            </AdminField>
            <AdminField label="Institution">
              <input
                className={inputCls}
                value={edu.institution}
                onChange={(e) => {
                  const next = [...education];
                  next[idx] = { ...edu, institution: e.target.value };
                  setEducation(next);
                }}
              />
            </AdminField>
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <AdminField label="Focus">
                  <input
                    className={inputCls}
                    value={edu.focus}
                    onChange={(e) => {
                      const next = [...education];
                      next[idx] = { ...edu, focus: e.target.value };
                      setEducation(next);
                    }}
                  />
                </AdminField>
              </div>
              <button
                type="button"
                onClick={() => setEducation(education.filter((_, i) => i !== idx))}
                className="p-2 rounded text-error hover:bg-error/10 cursor-pointer"
                aria-label="Remove education"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        disabled={saving}
        onClick={handleSave}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm w-fit cursor-pointer"
      >
        <Save className="w-4 h-4" />
        <span>{saving ? 'Saving...' : 'Save Career & Education'}</span>
      </button>
    </div>
  );
};

/* ==================== 8. EXPERTISE MANAGEMENT ==================== */

export const ExpertisePanel: React.FC<{
  actor: User;
  profile: FounderProfileRecord;
  onRefresh: () => Promise<void>;
}> = ({ actor, profile, onRefresh }) => {
  const { showToast } = useToast();
  const [areas, setAreas] = useState<ExpertiseEntry[]>(profile.expertiseAreas || []);
  const [saving, setSaving] = useState(false);

  useEffect(() => setAreas(profile.expertiseAreas || []), [profile]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveFounderProfile(actor, { ...profile, expertiseAreas: areas });
      await onRefresh();
      showToast('Expertise domains saved.', 'success');
    } catch {
      showToast('Failed to save expertise.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-5 max-w-4xl">
      <div className="flex justify-between items-center">
        <p className="text-sm text-dark-on-surface-variant">{areas.length} expertise domains</p>
        <button
          type="button"
          onClick={() => setAreas([...areas, { title: '', description: '', iconKey: 'domain' }])}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-dark-surface-container border border-dark-outline-variant text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Expertise</span>
        </button>
      </div>
      <div className="flex flex-col gap-3">
        {areas.map((item, idx) => (
          <div
            key={idx}
            className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start"
          >
            <div className="md:col-span-4">
              <AdminField label="Title">
                <input
                  className={inputCls}
                  value={item.title}
                  onChange={(e) => {
                    const next = [...areas];
                    next[idx] = { ...item, title: e.target.value };
                    setAreas(next);
                  }}
                />
              </AdminField>
            </div>
            <div className="md:col-span-5">
              <AdminField label="Description">
                <input
                  className={inputCls}
                  value={item.description}
                  onChange={(e) => {
                    const next = [...areas];
                    next[idx] = { ...item, description: e.target.value };
                    setAreas(next);
                  }}
                />
              </AdminField>
            </div>
            <div className="md:col-span-2">
              <AdminField label="Icon">
                <select
                  className={inputCls}
                  value={item.iconKey}
                  onChange={(e) => {
                    const next = [...areas];
                    next[idx] = { ...item, iconKey: e.target.value as IconKey };
                    setAreas(next);
                  }}
                >
                  {ICON_KEY_OPTIONS.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </AdminField>
            </div>
            <div className="md:col-span-1 flex justify-end md:pt-7">
              <button
                type="button"
                onClick={() => setAreas(areas.filter((_, i) => i !== idx))}
                className="p-2 rounded text-error hover:bg-error/10 cursor-pointer"
                aria-label="Remove expertise"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        disabled={saving}
        onClick={handleSave}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm w-fit cursor-pointer"
      >
        <Save className="w-4 h-4" />
        <span>{saving ? 'Saving...' : 'Save Expertise Areas'}</span>
      </button>
    </div>
  );
};

/* ==================== 9. ARTICLE MANAGEMENT ==================== */

const EMPTY_ARTICLE: Omit<ArticleRecord, 'id' | 'authorId'> = {
  slug: '',
  title: '',
  category: INSIGHT_CATEGORIES[0],
  readTime: '5 min read',
  summary: '',
  bodyParagraphs: [],
  keyTakeaways: [],
  tags: [],
  seoTitle: '',
  seoDescription: '',
  publicationStatus: 'draft',
  visibility: 'public',
  featured: false,
};

export const ArticlesPanel: React.FC<{
  actor: User;
  items: ArticleRecord[];
  onRefresh: () => Promise<void>;
}> = ({ actor, items, onRefresh }) => {
  const { showToast } = useToast();
  const [editing, setEditing] = useState<{ id?: string; data: typeof EMPTY_ARTICLE } | null>(null);
  const [preview, setPreview] = useState<ArticleRecord | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await upsertArticle(actor, editing.data, editing.id);
      await onRefresh();
      setEditing(null);
      showToast('Article saved.', 'success');
    } catch {
      showToast('Failed to save article.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: ArticleRecord) => {
    if (!window.confirm(`Delete article "${item.title}"?`)) return;
    try {
      await deleteDocument(actor, 'articles', item.id, item.title);
      await onRefresh();
      showToast('Article deleted.', 'success');
    } catch {
      showToast('Failed to delete article.', 'error');
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between items-center">
        <p className="text-sm text-dark-on-surface-variant">{items.length} articles</p>
        <button
          type="button"
          onClick={() => setEditing({ data: { ...EMPTY_ARTICLE } })}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Article</span>
        </button>
      </div>

      <div className="overflow-x-auto border border-dark-outline-variant rounded-xl">
        <table className="w-full text-left text-sm">
          <thead className="bg-dark-surface-container text-xs font-mono text-dark-on-surface-variant border-b border-dark-outline-variant">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-outline-variant bg-dark-surface-container-low">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3 font-medium text-dark-on-surface">{item.title}</td>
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
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreview(item)}
                      className="p-1.5 rounded hover:bg-dark-surface-container text-dark-outline hover:text-cyan-accent cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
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
          title={editing.id ? 'Edit Article' : 'Create Article'}
          onClose={() => setEditing(null)}
        >
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <AdminField label="Article Title *">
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
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <AdminField label="Category">
                <select
                  className={inputCls}
                  value={editing.data.category}
                  onChange={(e) =>
                    setEditing({ ...editing, data: { ...editing.data, category: e.target.value } })
                  }
                >
                  {INSIGHT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </AdminField>
              <AdminField label="Read Time">
                <input
                  className={inputCls}
                  value={editing.data.readTime}
                  onChange={(e) =>
                    setEditing({ ...editing, data: { ...editing.data, readTime: e.target.value } })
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
            <AdminField label="Body Paragraphs" hint="separate paragraphs by newline">
              <textarea
                rows={6}
                className={inputCls}
                value={(editing.data.bodyParagraphs || []).join('\n')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    data: { ...editing.data, bodyParagraphs: linesToArray(e.target.value) },
                  })
                }
              />
            </AdminField>
            <AdminField label="Key Takeaways" hint="one per line">
              <textarea
                rows={3}
                className={inputCls}
                value={(editing.data.keyTakeaways || []).join('\n')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    data: { ...editing.data, keyTakeaways: linesToArray(e.target.value) },
                  })
                }
              />
            </AdminField>
            <AdminField label="Tags" hint="comma-separated">
              <input
                className={inputCls}
                value={(editing.data.tags || []).join(', ')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    data: { ...editing.data, tags: commaToArray(e.target.value) },
                  })
                }
              />
            </AdminField>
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
                className="px-4 py-2 rounded-lg border border-dark-outline-variant text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm cursor-pointer"
              >
                {saving ? 'Saving...' : 'Save Article'}
              </button>
            </div>
          </form>
        </AdminModal>
      )}

      {preview && (
        <AdminModal title={`Preview: ${preview.title}`} onClose={() => setPreview(null)}>
          <div className="flex flex-col gap-3 text-sm">
            <span className="font-mono text-xs text-cyan-accent">
              {preview.category} · {preview.readTime}
            </span>
            <p className="font-medium text-dark-on-surface">{preview.summary}</p>
            {(preview.bodyParagraphs || []).map((p, i) => (
              <p key={i} className="text-dark-on-surface-variant leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </AdminModal>
      )}
    </div>
  );
};
