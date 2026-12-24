import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import {
  SEED_APPLICATIONS,
  SEED_ARTICLES,
  SEED_BRAND_SETTINGS,
  SEED_FOUNDER_PROFILE,
  SEED_PORTFOLIO_PROJECTS,
  SEED_SOLUTIONS,
  SEED_TECHNOLOGIES,
} from '../data/seedData';
import type {
  AdminUserRecord,
  ApplicationRecord,
  ArticleRecord,
  AuditLogRecord,
  BrandSettingsRecord,
  ContactMessageRecord,
  FounderPrivateContactRecord,
  FounderProfileRecord,
  InquiryType,
  MediaFileRecord,
  MessageStatus,
  PortfolioProjectRecord,
  SolutionRecord,
  TechnologyRecord,
  UserAccountRecord,
  Visibility,
} from '../types/cms';
import { toSlug } from '../types/cms';
import { db, handleFirestoreError, OperationType } from './firebase';

function makeSafeId(prefix: string): string {
  const clean = prefix.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 48) || 'item';
  return `${clean}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`.slice(0, 120);
}

export async function writeAuditLog(
  actor: User,
  action: string,
  entityType: string,
  summary: string,
  entityId = ''
): Promise<void> {
  const id = makeSafeId('log');
  try {
    await setDoc(doc(db, 'audit_logs', id), {
      action: action.slice(0, 60),
      entityType: entityType.slice(0, 60),
      entityId: entityId.slice(0, 128),
      summary: summary.slice(0, 400),
      actorUid: actor.uid,
      actorEmail: (actor.email || '').slice(0, 180),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.warn('Audit log write skipped:', error);
  }
}

/* ==================== PUBLIC READS ==================== */

export async function fetchBrandSettings(): Promise<BrandSettingsRecord> {
  try {
    const snap = await getDoc(doc(db, 'brand_settings', 'default'));
    if (snap.exists()) {
      return { id: snap.id, ...(snap.data() as Omit<BrandSettingsRecord, 'id'>) };
    }
    return { ...SEED_BRAND_SETTINGS };
  } catch (error) {
    console.warn('Falling back to default brand settings:', error);
    return { ...SEED_BRAND_SETTINGS };
  }
}

export async function fetchPublicSolutions(): Promise<SolutionRecord[]> {
  try {
    const q = query(
      collection(db, 'solutions'),
      where('publicationStatus', '==', 'published'),
      where('visibility', '==', 'public'),
      limit(50)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return SEED_SOLUTIONS.map((s) => ({ ...s, authorId: 'seed' }));
    }
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<SolutionRecord, 'id'>) }))
      .sort((a, b) => (a.orderIndex ?? 99) - (b.orderIndex ?? 99));
  } catch (error) {
    console.warn('Using starter solutions fallback:', error);
    return SEED_SOLUTIONS.map((s) => ({ ...s, authorId: 'seed' }));
  }
}

export async function fetchPublicApplications(): Promise<ApplicationRecord[]> {
  try {
    const q = query(
      collection(db, 'applications'),
      where('publicationStatus', '==', 'published'),
      where('visibility', '==', 'public'),
      limit(60)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return SEED_APPLICATIONS.map((a) => ({ ...a, authorId: 'seed' }));
    }
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<ApplicationRecord, 'id'>) }))
      .sort((a, b) => (a.orderIndex ?? 99) - (b.orderIndex ?? 99));
  } catch (error) {
    console.warn('Using starter applications fallback:', error);
    return SEED_APPLICATIONS.map((a) => ({ ...a, authorId: 'seed' }));
  }
}

export async function fetchPublicPortfolio(): Promise<PortfolioProjectRecord[]> {
  try {
    const q = query(
      collection(db, 'portfolio_projects'),
      where('publicationStatus', '==', 'published'),
      where('visibility', '==', 'public'),
      limit(50)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return SEED_PORTFOLIO_PROJECTS.map((p) => ({ ...p, authorId: 'seed' }));
    }
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<PortfolioProjectRecord, 'id'>) }))
      .sort((a, b) => (a.orderIndex ?? 99) - (b.orderIndex ?? 99));
  } catch (error) {
    console.warn('Using starter portfolio fallback:', error);
    return SEED_PORTFOLIO_PROJECTS.map((p) => ({ ...p, authorId: 'seed' }));
  }
}

export async function fetchPublicTechnologies(): Promise<TechnologyRecord[]> {
  try {
    const q = query(
      collection(db, 'technologies'),
      where('publicationStatus', '==', 'published'),
      where('visibility', '==', 'public'),
      limit(80)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return SEED_TECHNOLOGIES.map((t) => ({ ...t, authorId: 'seed' }));
    }
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<TechnologyRecord, 'id'>) }))
      .sort((a, b) => (a.orderIndex ?? 99) - (b.orderIndex ?? 99));
  } catch (error) {
    console.warn('Using starter technologies fallback:', error);
    return SEED_TECHNOLOGIES.map((t) => ({ ...t, authorId: 'seed' }));
  }
}

export async function fetchFounderProfile(): Promise<FounderProfileRecord> {
  try {
    const snap = await getDoc(doc(db, 'founder_profiles', 'dwi-prastanto'));
    if (snap.exists()) {
      return { id: snap.id, ...(snap.data() as Omit<FounderProfileRecord, 'id'>) };
    }
    return { ...SEED_FOUNDER_PROFILE };
  } catch (error) {
    console.warn('Using starter founder profile fallback:', error);
    return { ...SEED_FOUNDER_PROFILE };
  }
}

export async function fetchPublicArticles(): Promise<ArticleRecord[]> {
  try {
    const q = query(
      collection(db, 'articles'),
      where('publicationStatus', '==', 'published'),
      where('visibility', '==', 'public'),
      limit(60)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return SEED_ARTICLES.map((a) => ({ ...a, authorId: 'seed' }));
    }
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ArticleRecord, 'id'>) }));
  } catch (error) {
    console.warn('Using starter articles fallback:', error);
    return SEED_ARTICLES.map((a) => ({ ...a, authorId: 'seed' }));
  }
}

/* ==================== PUBLIC CONTACT SUBMIT ==================== */

export async function submitContactMessage(payload: {
  fullName: string;
  email: string;
  company?: string;
  inquiryType: InquiryType;
  message: string;
}): Promise<string> {
  const id = makeSafeId('msg');
  try {
    await setDoc(doc(db, 'contact_messages', id), {
      fullName: payload.fullName.trim().slice(0, 120),
      email: payload.email.trim().slice(0, 180),
      company: (payload.company || '').trim().slice(0, 140),
      inquiryType: payload.inquiryType,
      message: payload.message.trim().slice(0, 4000),
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'contact_messages');
  }
}

/* ==================== ADMIN READS ==================== */

export async function fetchAllAdminCollection<T extends { id: string }>(
  colName: string,
  maxDocs = 100
): Promise<T[]> {
  try {
    const snap = await getDocs(query(collection(db, colName), limit(maxDocs)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<T, 'id'>) }) as T);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colName);
  }
}

export async function fetchAdminAuditLogs(): Promise<AuditLogRecord[]> {
  try {
    const q = query(collection(db, 'audit_logs'), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AuditLogRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'audit_logs');
  }
}

export async function fetchFounderPrivateContact(): Promise<FounderPrivateContactRecord> {
  try {
    const snap = await getDoc(doc(db, 'founder_profiles', 'dwi-prastanto', 'private', 'contact'));
    if (snap.exists()) {
      return snap.data() as FounderPrivateContactRecord;
    }
    return { email: '', phone: '', location: '' };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'founder_profiles/dwi-prastanto/private/contact');
  }
}

/* ==================== ADMIN MUTATIONS ==================== */

export async function saveBrandSettings(
  actor: User,
  data: Omit<BrandSettingsRecord, 'id' | 'updatedAt'>
): Promise<void> {
  try {
    await setDoc(doc(db, 'brand_settings', 'default'), {
      brandName: data.brandName.trim().slice(0, 100),
      tagline: data.tagline.trim().slice(0, 180),
      positioning: data.positioning.trim().slice(0, 180),
      heroHeadline: data.heroHeadline.trim().slice(0, 200),
      heroDescription: data.heroDescription.trim().slice(0, 600),
      aboutSummary: data.aboutSummary.trim().slice(0, 1200),
      seoDefaultTitle: data.seoDefaultTitle.trim().slice(0, 140),
      seoDefaultDescription: data.seoDefaultDescription.trim().slice(0, 320),
      footerCopyright: data.footerCopyright.trim().slice(0, 180),
      updatedAt: serverTimestamp(),
    });
    await writeAuditLog(actor, 'update', 'brand_settings', 'Updated global brand and SEO settings', 'default');
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'brand_settings/default');
  }
}

export async function upsertSolution(
  actor: User,
  data: Omit<SolutionRecord, 'id' | 'authorId' | 'createdAt' | 'updatedAt'>,
  existingId?: string
): Promise<string> {
  const slug = toSlug(data.slug || data.title) || makeSafeId('sol');
  const id = existingId || slug;
  const ref = doc(db, 'solutions', id);
  try {
    const snap = await getDoc(ref);
    const payload = {
      slug,
      title: data.title.trim().slice(0, 140),
      category: data.category.trim().slice(0, 80),
      shortDescription: data.shortDescription.trim().slice(0, 400),
      description: data.description.trim().slice(0, 3000),
      businessChallenges: (data.businessChallenges || []).slice(0, 12),
      solutionApproach: (data.solutionApproach || '').trim().slice(0, 2500),
      capabilities: (data.capabilities || []).slice(0, 15),
      relatedAppSlugs: (data.relatedAppSlugs || []).slice(0, 10),
      relatedProjectSlugs: (data.relatedProjectSlugs || []).slice(0, 10),
      imageUrl: (data.imageUrl || '').trim().slice(0, 500000),
      iconKey: (data.iconKey || 'domain').slice(0, 40),
      accentStyle: data.accentStyle || 'blue',
      seoTitle: (data.seoTitle || '').trim().slice(0, 140),
      seoDescription: (data.seoDescription || '').trim().slice(0, 320),
      publicationStatus: data.publicationStatus,
      visibility: data.visibility,
      featured: Boolean(data.featured),
      orderIndex: Number(data.orderIndex) || 1,
      updatedAt: serverTimestamp(),
    };
    if (snap.exists()) {
      await setDoc(ref, {
        ...payload,
        authorId: snap.data().authorId,
        createdAt: snap.data().createdAt,
      });
      await writeAuditLog(actor, 'update', 'solutions', `Updated solution: ${payload.title}`, id);
    } else {
      await setDoc(ref, { ...payload, authorId: actor.uid, createdAt: serverTimestamp() });
      await writeAuditLog(actor, 'create', 'solutions', `Created solution: ${payload.title}`, id);
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `solutions/${id}`);
  }
}

export async function upsertApplication(
  actor: User,
  data: Omit<ApplicationRecord, 'id' | 'authorId' | 'createdAt' | 'updatedAt'>,
  existingId?: string
): Promise<string> {
  const slug = toSlug(data.slug || data.name) || makeSafeId('app');
  const id = existingId || slug;
  const ref = doc(db, 'applications', id);
  try {
    const snap = await getDoc(ref);
    const payload = {
      slug,
      name: data.name.trim().slice(0, 140),
      category: data.category.trim().slice(0, 80),
      categoryBadge: data.categoryBadge.trim().slice(0, 40),
      status: data.status,
      summary: data.summary.trim().slice(0, 400),
      description: data.description.trim().slice(0, 3500),
      architectureOverview: (data.architectureOverview || '').trim().slice(0, 3000),
      capabilities: (data.capabilities || []).slice(0, 15),
      technologies: (data.technologies || []).slice(0, 16),
      roleScope: (data.roleScope || '').trim().slice(0, 500),
      docUrl: (data.docUrl || '').trim().slice(0, 500),
      externalUrl: (data.externalUrl || '').trim().slice(0, 500),
      imageUrl: (data.imageUrl || '').trim().slice(0, 500000),
      galleryUrls: (data.galleryUrls || []).slice(0, 8),
      relatedProjectSlugs: (data.relatedProjectSlugs || []).slice(0, 8),
      iconKey: (data.iconKey || 'code').slice(0, 40),
      accentStyle: data.accentStyle || 'blue',
      publicationStatus: data.publicationStatus,
      visibility: data.visibility,
      featured: Boolean(data.featured),
      orderIndex: Number(data.orderIndex) || 1,
      updatedAt: serverTimestamp(),
    };
    if (snap.exists()) {
      await setDoc(ref, {
        ...payload,
        authorId: snap.data().authorId,
        createdAt: snap.data().createdAt,
      });
      await writeAuditLog(actor, 'update', 'applications', `Updated application: ${payload.name}`, id);
    } else {
      await setDoc(ref, { ...payload, authorId: actor.uid, createdAt: serverTimestamp() });
      await writeAuditLog(actor, 'create', 'applications', `Created application: ${payload.name}`, id);
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `applications/${id}`);
  }
}

export async function upsertPortfolioProject(
  actor: User,
  data: Omit<PortfolioProjectRecord, 'id' | 'authorId' | 'createdAt' | 'updatedAt'>,
  existingId?: string
): Promise<string> {
  const slug = toSlug(data.slug || data.title) || makeSafeId('proj');
  const id = existingId || slug;
  const ref = doc(db, 'portfolio_projects', id);
  try {
    const snap = await getDoc(ref);
    const payload = {
      slug,
      title: data.title.trim().slice(0, 160),
      category: data.category.trim().slice(0, 80),
      projectType: data.projectType,
      subtitle: (data.subtitle || '').trim().slice(0, 100),
      description: data.description.trim().slice(0, 3000),
      businessChallenge: (data.businessChallenge || '').trim().slice(0, 2000),
      solution: (data.solution || '').trim().slice(0, 2000),
      contribution: (data.contribution || '').trim().slice(0, 1500),
      technologies: (data.technologies || []).slice(0, 16),
      timeline: (data.timeline || '').trim().slice(0, 120),
      outcomes: (data.outcomes || '').trim().slice(0, 1500),
      imageUrl: (data.imageUrl || '').trim().slice(0, 500000),
      imageAlt: (data.imageAlt || '').trim().slice(0, 240),
      publicationStatus: data.publicationStatus,
      visibility: data.visibility,
      featured: Boolean(data.featured),
      orderIndex: Number(data.orderIndex) || 1,
      updatedAt: serverTimestamp(),
    };
    if (snap.exists()) {
      await setDoc(ref, {
        ...payload,
        authorId: snap.data().authorId,
        createdAt: snap.data().createdAt,
      });
      await writeAuditLog(actor, 'update', 'portfolio_projects', `Updated project: ${payload.title}`, id);
    } else {
      await setDoc(ref, { ...payload, authorId: actor.uid, createdAt: serverTimestamp() });
      await writeAuditLog(actor, 'create', 'portfolio_projects', `Created project: ${payload.title}`, id);
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `portfolio_projects/${id}`);
  }
}

export async function upsertTechnology(
  actor: User,
  data: Omit<TechnologyRecord, 'id' | 'authorId' | 'createdAt' | 'updatedAt'>,
  existingId?: string
): Promise<string> {
  const slug = toSlug(data.slug || data.name) || makeSafeId('tech');
  const id = existingId || slug;
  const ref = doc(db, 'technologies', id);
  try {
    const snap = await getDoc(ref);
    const payload = {
      slug,
      name: data.name.trim().slice(0, 100),
      category: data.category.trim().slice(0, 80),
      role: data.role.trim().slice(0, 80),
      description: (data.description || '').trim().slice(0, 800),
      iconKey: (data.iconKey || 'code').slice(0, 40),
      highlight: Boolean(data.highlight),
      publicationStatus: data.publicationStatus,
      visibility: data.visibility,
      orderIndex: Number(data.orderIndex) || 1,
      updatedAt: serverTimestamp(),
    };
    if (snap.exists()) {
      await setDoc(ref, {
        ...payload,
        authorId: snap.data().authorId,
        createdAt: snap.data().createdAt,
      });
      await writeAuditLog(actor, 'update', 'technologies', `Updated technology: ${payload.name}`, id);
    } else {
      await setDoc(ref, { ...payload, authorId: actor.uid, createdAt: serverTimestamp() });
      await writeAuditLog(actor, 'create', 'technologies', `Created technology: ${payload.name}`, id);
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `technologies/${id}`);
  }
}

export async function saveFounderProfile(
  actor: User,
  data: Omit<FounderProfileRecord, 'id' | 'updatedAt'>
): Promise<void> {
  try {
    await setDoc(doc(db, 'founder_profiles', 'dwi-prastanto'), {
      fullName: data.fullName.trim().slice(0, 120),
      professionalTitle: data.professionalTitle.trim().slice(0, 180),
      positioningLine: (data.positioningLine || '').trim().slice(0, 240),
      summary: data.summary.trim().slice(0, 1200),
      bio: data.bio.trim().slice(0, 4000),
      portraitUrl: (data.portraitUrl || '').trim().slice(0, 500000),
      cvDownloadUrl: (data.cvDownloadUrl || '').trim().slice(0, 500),
      skills: (data.skills || []).slice(0, 30),
      expertiseAreas: (data.expertiseAreas || []).slice(0, 20),
      careerHistory: (data.careerHistory || []).slice(0, 20),
      education: (data.education || []).slice(0, 10),
      socialLinks: (data.socialLinks || []).slice(0, 10),
      showPrivateContact: Boolean(data.showPrivateContact),
      updatedAt: serverTimestamp(),
    });
    await writeAuditLog(actor, 'update', 'founder_profiles', 'Updated founder profile', 'dwi-prastanto');
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'founder_profiles/dwi-prastanto');
  }
}

export async function saveFounderPrivateContact(
  actor: User,
  data: Omit<FounderPrivateContactRecord, 'updatedAt'>
): Promise<void> {
  try {
    await setDoc(doc(db, 'founder_profiles', 'dwi-prastanto', 'private', 'contact'), {
      email: (data.email || '').trim().slice(0, 180),
      phone: (data.phone || '').trim().slice(0, 40),
      location: (data.location || '').trim().slice(0, 140),
      updatedAt: serverTimestamp(),
    });
    await writeAuditLog(actor, 'update', 'founder_private', 'Updated private founder contact info', 'contact');
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'founder_profiles/dwi-prastanto/private/contact');
  }
}

export async function upsertArticle(
  actor: User,
  data: Omit<ArticleRecord, 'id' | 'authorId' | 'createdAt' | 'updatedAt'>,
  existingId?: string
): Promise<string> {
  const slug = toSlug(data.slug || data.title) || makeSafeId('art');
  const id = existingId || slug;
  const ref = doc(db, 'articles', id);
  try {
    const snap = await getDoc(ref);
    const payload = {
      slug,
      title: data.title.trim().slice(0, 200),
      category: data.category.trim().slice(0, 80),
      readTime: data.readTime.trim().slice(0, 40),
      summary: data.summary.trim().slice(0, 500),
      bodyParagraphs: (data.bodyParagraphs || []).slice(0, 40),
      keyTakeaways: (data.keyTakeaways || []).slice(0, 12),
      tags: (data.tags || []).slice(0, 12),
      seoTitle: (data.seoTitle || '').trim().slice(0, 140),
      seoDescription: (data.seoDescription || '').trim().slice(0, 320),
      publicationStatus: data.publicationStatus,
      visibility: data.visibility,
      featured: Boolean(data.featured),
      updatedAt: serverTimestamp(),
    };
    if (snap.exists()) {
      await setDoc(ref, {
        ...payload,
        authorId: snap.data().authorId,
        createdAt: snap.data().createdAt,
      });
      await writeAuditLog(actor, 'update', 'articles', `Updated article: ${payload.title}`, id);
    } else {
      await setDoc(ref, { ...payload, authorId: actor.uid, createdAt: serverTimestamp() });
      await writeAuditLog(actor, 'create', 'articles', `Created article: ${payload.title}`, id);
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `articles/${id}`);
  }
}

export async function updateContactMessageStatus(
  actor: User,
  id: string,
  status: MessageStatus,
  adminNote: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'contact_messages', id), {
      status,
      adminNote: adminNote.slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
    await writeAuditLog(actor, 'update', 'contact_messages', `Marked inquiry ${id} as ${status}`, id);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `contact_messages/${id}`);
  }
}

export async function createMediaEntry(
  actor: User,
  data: {
    title: string;
    altText: string;
    category: string;
    url: string;
    mimeType: string;
    sizeBytes: number;
    visibility: Visibility;
  }
): Promise<string> {
  const id = makeSafeId('media');
  try {
    await setDoc(doc(db, 'media_files', id), {
      title: data.title.trim().slice(0, 140),
      altText: data.altText.trim().slice(0, 240),
      category: data.category.trim().slice(0, 60),
      url: data.url.trim().slice(0, 500000),
      mimeType: data.mimeType.slice(0, 80),
      sizeBytes: Math.min(Math.max(0, Math.round(data.sizeBytes)), 600000),
      visibility: data.visibility,
      uploadedBy: actor.uid,
      createdAt: serverTimestamp(),
    });
    await writeAuditLog(actor, 'create', 'media_files', `Added media: ${data.title}`, id);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `media_files/${id}`);
  }
}

export async function deleteDocument(
  actor: User,
  colName: string,
  id: string,
  label: string
): Promise<void> {
  try {
    await deleteDoc(doc(db, colName, id));
    await writeAuditLog(actor, 'delete', colName, `Deleted ${label}`, id);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${colName}/${id}`);
  }
}

export async function addAdminUser(
  actor: User,
  payload: { uid: string; email: string; displayName: string; role: 'admin' | 'editor' }
): Promise<void> {
  const cleanUid = payload.uid.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  if (!cleanUid) throw new Error('Valid Firebase Auth UID is required.');
  try {
    await setDoc(doc(db, 'admins', cleanUid), {
      uid: cleanUid,
      email: payload.email.trim().slice(0, 180),
      displayName: payload.displayName.trim().slice(0, 120),
      role: payload.role,
      addedBy: actor.uid,
      createdAt: serverTimestamp(),
    });
    await writeAuditLog(actor, 'create', 'admins', `Granted ${payload.role} role to ${payload.email}`, cleanUid);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `admins/${cleanUid}`);
  }
}

export async function fetchAllAdmins(): Promise<AdminUserRecord[]> {
  return fetchAllAdminCollection<AdminUserRecord>('admins', 50);
}

export async function fetchAllUsers(): Promise<UserAccountRecord[]> {
  return fetchAllAdminCollection<UserAccountRecord>('users', 100);
}

export async function fetchAllMedia(): Promise<MediaFileRecord[]> {
  return fetchAllAdminCollection<MediaFileRecord>('media_files', 100);
}

export async function fetchAllMessages(): Promise<ContactMessageRecord[]> {
  try {
    const q = query(collection(db, 'contact_messages'), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ContactMessageRecord, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'contact_messages');
  }
}

/* ==================== ONE-CLICK EXPLICIT SEEDER ==================== */

export async function seedInitialPlatformData(actor: User): Promise<number> {
  const batch = writeBatch(db);
  let count = 0;

  batch.set(doc(db, 'brand_settings', 'default'), {
    brandName: SEED_BRAND_SETTINGS.brandName,
    tagline: SEED_BRAND_SETTINGS.tagline,
    positioning: SEED_BRAND_SETTINGS.positioning,
    heroHeadline: SEED_BRAND_SETTINGS.heroHeadline,
    heroDescription: SEED_BRAND_SETTINGS.heroDescription,
    aboutSummary: SEED_BRAND_SETTINGS.aboutSummary,
    seoDefaultTitle: SEED_BRAND_SETTINGS.seoDefaultTitle,
    seoDefaultDescription: SEED_BRAND_SETTINGS.seoDefaultDescription,
    footerCopyright: SEED_BRAND_SETTINGS.footerCopyright,
    updatedAt: serverTimestamp(),
  });
  count++;

  batch.set(doc(db, 'founder_profiles', 'dwi-prastanto'), {
    fullName: SEED_FOUNDER_PROFILE.fullName,
    professionalTitle: SEED_FOUNDER_PROFILE.professionalTitle,
    positioningLine: SEED_FOUNDER_PROFILE.positioningLine,
    summary: SEED_FOUNDER_PROFILE.summary,
    bio: SEED_FOUNDER_PROFILE.bio,
    portraitUrl: SEED_FOUNDER_PROFILE.portraitUrl,
    cvDownloadUrl: SEED_FOUNDER_PROFILE.cvDownloadUrl,
    skills: SEED_FOUNDER_PROFILE.skills,
    expertiseAreas: SEED_FOUNDER_PROFILE.expertiseAreas,
    careerHistory: SEED_FOUNDER_PROFILE.careerHistory,
    education: SEED_FOUNDER_PROFILE.education,
    socialLinks: SEED_FOUNDER_PROFILE.socialLinks,
    showPrivateContact: SEED_FOUNDER_PROFILE.showPrivateContact,
    updatedAt: serverTimestamp(),
  });
  count++;

  for (const sol of SEED_SOLUTIONS) {
    const { id, ...rest } = sol;
    batch.set(doc(db, 'solutions', id), {
      ...rest,
      authorId: actor.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    count++;
  }

  for (const app of SEED_APPLICATIONS) {
    const { id, ...rest } = app;
    batch.set(doc(db, 'applications', id), {
      ...rest,
      authorId: actor.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    count++;
  }

  for (const proj of SEED_PORTFOLIO_PROJECTS) {
    const { id, ...rest } = proj;
    batch.set(doc(db, 'portfolio_projects', id), {
      ...rest,
      authorId: actor.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    count++;
  }

  for (const tech of SEED_TECHNOLOGIES) {
    const { id, ...rest } = tech;
    batch.set(doc(db, 'technologies', id), {
      ...rest,
      authorId: actor.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    count++;
  }

  for (const art of SEED_ARTICLES) {
    const { id, ...rest } = art;
    batch.set(doc(db, 'articles', id), {
      ...rest,
      authorId: actor.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    count++;
  }

  try {
    await batch.commit();
    await writeAuditLog(
      actor,
      'seed',
      'system',
      `Initialized DWP Solutions database with ${count} core records`
    );
    return count;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
  }
}
