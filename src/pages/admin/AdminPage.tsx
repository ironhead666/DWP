import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import {
  Activity,
  AppWindow,
  Award,
  Briefcase,
  Cpu,
  Database,
  FileText,
  FolderKanban,
  Globe,
  History,
  Image as ImageIcon,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Moon,
  Palette,
  RefreshCw,
  ShieldAlert,
  Sun,
  UserRound,
  Users,
} from 'lucide-react';
import { BrandMark } from '../../components/BrandMark';
import { EnterpriseTelemetryWidget } from '../../components/EnterpriseTelemetryWidget';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useToast } from '../../contexts/ToastContext';
import { CMS_QUERY_KEYS, usePageMeta } from '../../hooks/useCmsData';
import {
  fetchAdminAuditLogs,
  fetchAllAdminCollection,
  fetchAllAdmins,
  fetchAllMedia,
  fetchAllMessages,
  fetchAllUsers,
  fetchBrandSettings,
  fetchFounderProfile,
  seedInitialPlatformData,
} from '../../lib/cmsService';
import { SEED_BRAND_SETTINGS, SEED_FOUNDER_PROFILE } from '../../data/seedData';
import type {
  AdminUserRecord,
  ApplicationRecord,
  ArticleRecord,
  AuditLogRecord,
  BrandSettingsRecord,
  ContactMessageRecord,
  FounderProfileRecord,
  MediaFileRecord,
  PortfolioProjectRecord,
  SolutionRecord,
  TechnologyRecord,
  UserAccountRecord,
} from '../../types/cms';
import {
  ApplicationsPanel,
  BrandSettingsPanel,
  PortfolioPanel,
  SolutionsPanel,
  TechnologiesPanel,
} from './CoreContentPanels';
import {
  ArticlesPanel,
  CareerHistoryPanel,
  ExpertisePanel,
  FounderProfilePanel,
} from './FounderAndInsightsPanels';
import {
  AuditLogsPanel,
  ContactMessagesPanel,
  MediaLibraryPanel,
  SeoManagementPanel,
  UserManagementPanel,
} from './OperationsPanels';

type AdminTab =
  | 'dashboard'
  | 'brand'
  | 'solutions'
  | 'applications'
  | 'portfolio'
  | 'founder'
  | 'career'
  | 'technologies'
  | 'expertise'
  | 'articles'
  | 'media'
  | 'messages'
  | 'seo'
  | 'users'
  | 'audit';

const NAV_GROUPS: Array<{
  title: string;
  items: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }>;
}> = [
  {
    title: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'brand', label: 'Brand Settings', icon: Palette },
    ],
  },
  {
    title: 'Content & Products',
    items: [
      { id: 'solutions', label: 'Solutions', icon: Briefcase },
      { id: 'applications', label: 'Applications', icon: AppWindow },
      { id: 'portfolio', label: 'Portfolio', icon: FolderKanban },
      { id: 'technologies', label: 'Technologies', icon: Cpu },
      { id: 'articles', label: 'Articles', icon: FileText },
    ],
  },
  {
    title: 'Founder Identity',
    items: [
      { id: 'founder', label: 'Founder Profile', icon: UserRound },
      { id: 'career', label: 'Career History', icon: History },
      { id: 'expertise', label: 'Expertise', icon: Award },
    ],
  },
  {
    title: 'Operations',
    items: [
      { id: 'media', label: 'Media Library', icon: ImageIcon },
      { id: 'messages', label: 'Contact Messages', icon: Mail },
      { id: 'seo', label: 'SEO Management', icon: Globe },
      { id: 'users', label: 'User Management', icon: Users },
      { id: 'audit', label: 'Audit Logs', icon: Activity },
    ],
  },
];

export const AdminPage: React.FC = () => {
  const { user, authReady, isAdmin, checkingRole, signInWithGoogle, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  usePageMeta('Admin Console — DWP Solutions', 'Secure content management dashboard for DWP Solutions.');

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [loading, setLoading] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const [brand, setBrand] = useState<BrandSettingsRecord>(SEED_BRAND_SETTINGS);
  const [solutions, setSolutions] = useState<SolutionRecord[]>([]);
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioProjectRecord[]>([]);
  const [technologies, setTechnologies] = useState<TechnologyRecord[]>([]);
  const [founder, setFounder] = useState<FounderProfileRecord>(SEED_FOUNDER_PROFILE);
  const [articles, setArticles] = useState<ArticleRecord[]>([]);
  const [media, setMedia] = useState<MediaFileRecord[]>([]);
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [admins, setAdmins] = useState<AdminUserRecord[]>([]);
  const [users, setUsers] = useState<UserAccountRecord[]>([]);
  const [logs, setLogs] = useState<AuditLogRecord[]>([]);

  const loadAll = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    try {
      const [
        brandRes,
        solRes,
        appRes,
        projRes,
        techRes,
        founderRes,
        artRes,
        mediaRes,
        msgRes,
        adminRes,
        userRes,
        logRes,
      ] = await Promise.all([
        fetchBrandSettings(),
        fetchAllAdminCollection<SolutionRecord>('solutions'),
        fetchAllAdminCollection<ApplicationRecord>('applications'),
        fetchAllAdminCollection<PortfolioProjectRecord>('portfolio_projects'),
        fetchAllAdminCollection<TechnologyRecord>('technologies'),
        fetchFounderProfile(),
        fetchAllAdminCollection<ArticleRecord>('articles'),
        fetchAllMedia(),
        fetchAllMessages(),
        fetchAllAdmins(),
        fetchAllUsers(),
        fetchAdminAuditLogs(),
      ]);
      setBrand(brandRes);
      setSolutions(solRes);
      setApplications(appRes);
      setPortfolio(projRes);
      setTechnologies(techRes);
      setFounder(founderRes);
      setArticles(artRes);
      setMedia(mediaRes);
      setMessages(msgRes);
      setAdmins(adminRes);
      setUsers(userRes);
      setLogs(logRes);

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: CMS_QUERY_KEYS.brand }),
        queryClient.invalidateQueries({ queryKey: CMS_QUERY_KEYS.solutions }),
        queryClient.invalidateQueries({ queryKey: CMS_QUERY_KEYS.applications }),
        queryClient.invalidateQueries({ queryKey: CMS_QUERY_KEYS.portfolio }),
        queryClient.invalidateQueries({ queryKey: CMS_QUERY_KEYS.technologies }),
        queryClient.invalidateQueries({ queryKey: CMS_QUERY_KEYS.founder }),
        queryClient.invalidateQueries({ queryKey: CMS_QUERY_KEYS.articles }),
      ]);
    } catch (err) {
      console.error(err);
      showToast('Some admin data could not be loaded.', 'error');
    } finally {
      setLoading(false);
    }
  }, [isAdmin, queryClient, showToast]);

  useEffect(() => {
    if (isAdmin) {
      void loadAll();
    }
  }, [isAdmin, loadAll]);

  const handleSeed = async () => {
    if (!user) return;
    if (
      !window.confirm(
        'Write the starter DWP Solutions records (solutions, applications, portfolio, technologies, founder profile, insights) into Firestore?'
      )
    ) {
      return;
    }
    setSeeding(true);
    try {
      const count = await seedInitialPlatformData(user);
      await loadAll();
      showToast(`Initialized ${count} starter records in Firestore.`, 'success');
    } catch {
      showToast('Database initialization failed. Check rules or connection.', 'error');
    } finally {
      setSeeding(false);
    }
  };

  if (!authReady || checkingRole) {
    return (
      <div className="min-h-screen bg-dark-section flex items-center justify-center p-6">
        <p className="font-mono text-sm text-dark-on-surface-variant">Verifying session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-dark-section flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-dark-surface-container-low border border-dark-outline-variant rounded-2xl p-8 flex flex-col items-center text-center gap-5">
          <span className="w-12 h-12 rounded-xl bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center text-dark-on-surface">
            <BrandMark className="w-7 h-7" />
          </span>
          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-2xl font-bold text-dark-on-surface">
              Admin Console
            </h1>
            <p className="text-sm text-dark-on-surface-variant">
              Sign in with an authorized Google account to manage DWP Solutions content, founder
              data, and inquiries.
            </p>
          </div>
          <button
            type="button"
            onClick={() => signInWithGoogle().catch(() => showToast('Sign-in cancelled.', 'info'))}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-cyan-accent text-deep-navy hover:bg-electric-blue hover:text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            <span>Sign in with Google</span>
          </button>
          <Link to="/" className="text-xs text-dark-outline hover:text-cyan-accent">
            ← Return to public site
          </Link>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-dark-section flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-dark-surface-container-low border border-dark-outline-variant rounded-2xl p-8 flex flex-col items-center text-center gap-4">
          <ShieldAlert className="w-10 h-10 text-warning dark:text-amber-300" />
          <h1 className="font-headline text-xl font-bold text-dark-on-surface">
            Administrator Access Required
          </h1>
          <p className="text-sm text-dark-on-surface-variant">
            Signed in as <span className="font-mono text-dark-on-surface">{user.email}</span>. This
            account does not have administrator permissions for DWP Solutions.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => signOut()}
              className="px-4 py-2 rounded-full border border-dark-outline-variant text-sm font-medium text-dark-on-surface cursor-pointer"
            >
              Sign Out
            </button>
            <Link
              to="/"
              className="px-4 py-2 rounded-full bg-cyan-accent text-deep-navy text-sm font-semibold"
            >
              Public Site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const unreadCount = messages.filter((m) => m.status === 'new').length;
  const activeLabel =
    NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === activeTab)?.label || 'Dashboard';

  return (
    <div className="min-h-screen bg-dark-section text-dark-on-surface flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 lg:shrink-0 border-b lg:border-b-0 lg:border-r border-dark-outline-variant bg-dark-surface-container-low flex flex-col">
        <div className="h-16 px-4 flex items-center justify-between border-b border-dark-outline-variant">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-md bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center">
              <BrandMark className="w-4 h-4" />
            </span>
            <span className="font-headline text-sm font-bold">DWP Admin</span>
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-8 h-8 rounded-md border border-dark-outline-variant flex items-center justify-center text-dark-outline hover:text-dark-on-surface cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>

        <nav className="flex-1 overflow-x-auto lg:overflow-y-auto p-3 flex lg:flex-col gap-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="flex lg:flex-col gap-1 shrink-0">
              <span className="hidden lg:block px-2.5 pb-1 font-mono text-[10px] uppercase tracking-wider text-dark-outline">
                {group.title}
              </span>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-cyan-accent/15 text-info dark:text-cyan-accent border border-cyan-accent/30'
                        : 'text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                    {item.id === 'messages' && unreadCount > 0 && (
                      <span className="ml-auto font-mono text-[10px] px-1.5 py-0.5 rounded bg-cyan-accent text-deep-navy font-bold">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-dark-outline-variant flex items-center justify-between gap-2 text-xs">
          <span className="font-mono text-[11px] text-dark-outline truncate">{user.email}</span>
          <button
            type="button"
            onClick={() => signOut()}
            title="Sign out"
            className="p-1.5 rounded hover:bg-dark-surface-container text-dark-outline hover:text-error cursor-pointer shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 px-6 border-b border-dark-outline-variant flex items-center justify-between gap-4 bg-dark-section sticky top-0 z-20">
          <h1 className="font-headline text-xl font-bold text-dark-on-surface truncate">
            {activeLabel}
          </h1>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => loadAll()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-dark-outline-variant text-xs font-medium text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <Link
              to="/"
              className="px-3 py-1.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-xs font-medium text-dark-on-surface hover:border-cyan-accent whitespace-nowrap"
            >
              View Site
            </Link>
          </div>
        </header>

        <div className="p-6 flex-1">
          {activeTab === 'dashboard' && (
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Solutions', val: solutions.length },
                  { label: 'Applications', val: applications.length },
                  { label: 'Portfolio Projects', val: portfolio.length },
                  { label: 'Technologies', val: technologies.length },
                  { label: 'Insights Articles', val: articles.length },
                  { label: 'Media Assets', val: media.length },
                  { label: 'New Inquiries', val: unreadCount },
                  { label: 'Audit Entries', val: logs.length },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-5 flex flex-col gap-1"
                  >
                    <span className="font-display text-3xl font-bold text-dark-on-surface tabular-nums">
                      {stat.val}
                    </span>
                    <span className="text-xs text-dark-on-surface-variant">{stat.label}</span>
                  </div>
                ))}
              </div>

              <EnterpriseTelemetryWidget variant="dashboard" />

              <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Database className="w-5 h-5 text-cyan-accent shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <h2 className="font-headline text-base font-bold text-dark-on-surface">
                      Initialize Starter Database Content
                    </h2>
                    <p className="text-sm text-dark-on-surface-variant max-w-2xl">
                      Populate Firestore with the baseline DWP Solutions catalog (8 solutions, 8
                      applications, 4 portfolio projects, 16 technologies, founder profile, and 8
                      articles). Safe to trigger once when setting up a fresh database.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleSeed}
                  disabled={seeding}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  <Database className="w-4 h-4" />
                  <span>{seeding ? 'Initializing...' : 'Initialize Starter Data'}</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'brand' && (
            <BrandSettingsPanel actor={user} brand={brand} onRefresh={loadAll} />
          )}
          {activeTab === 'solutions' && (
            <SolutionsPanel actor={user} items={solutions} onRefresh={loadAll} />
          )}
          {activeTab === 'applications' && (
            <ApplicationsPanel actor={user} items={applications} onRefresh={loadAll} />
          )}
          {activeTab === 'portfolio' && (
            <PortfolioPanel actor={user} items={portfolio} onRefresh={loadAll} />
          )}
          {activeTab === 'technologies' && (
            <TechnologiesPanel actor={user} items={technologies} onRefresh={loadAll} />
          )}
          {activeTab === 'founder' && (
            <FounderProfilePanel actor={user} profile={founder} onRefresh={loadAll} />
          )}
          {activeTab === 'career' && (
            <CareerHistoryPanel actor={user} profile={founder} onRefresh={loadAll} />
          )}
          {activeTab === 'expertise' && (
            <ExpertisePanel actor={user} profile={founder} onRefresh={loadAll} />
          )}
          {activeTab === 'articles' && (
            <ArticlesPanel actor={user} items={articles} onRefresh={loadAll} />
          )}
          {activeTab === 'media' && (
            <MediaLibraryPanel actor={user} items={media} onRefresh={loadAll} />
          )}
          {activeTab === 'messages' && (
            <ContactMessagesPanel actor={user} items={messages} onRefresh={loadAll} />
          )}
          {activeTab === 'seo' && (
            <SeoManagementPanel
              actor={user}
              brand={brand}
              solutions={solutions}
              articles={articles}
              onRefresh={loadAll}
            />
          )}
          {activeTab === 'users' && (
            <UserManagementPanel
              actor={user}
              admins={admins}
              users={users}
              onRefresh={loadAll}
            />
          )}
          {activeTab === 'audit' && <AuditLogsPanel logs={logs} />}
        </div>
      </main>
    </div>
  );
};
