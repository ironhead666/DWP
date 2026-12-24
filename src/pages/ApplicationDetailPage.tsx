import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, FileText } from 'lucide-react';
import { DomainIcon } from '../components/DomainIcon';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  usePageMeta,
  usePublicApplications,
  usePublicPortfolio,
} from '../hooks/useCmsData';
import { isSafeHttpUrl } from '../lib/safeUrl';
import {
  getAccentClasses,
  getApplicationStatusClasses,
  getProjectTypeClasses,
} from '../lib/statusStyles';

export const ApplicationDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: applications = [] } = usePublicApplications();
  const { data: portfolio = [] } = usePublicPortfolio();

  const app = applications.find((a) => a.slug === slug);

  usePageMeta(
    app ? `${app.name} — Applications — DWP Solutions` : 'Application — DWP Solutions',
    app?.summary
  );

  if (!app) {
    return (
      <div className="panel-enter max-w-4xl mx-auto px-4 md:px-6 py-20 text-center flex flex-col items-center gap-4">
        <h1 className="font-headline text-2xl font-bold text-dark-on-surface">
          Application Not Found
        </h1>
        <p className="text-sm text-dark-on-surface-variant">
          The requested application record is unavailable or unpublished.
        </p>
        <Link
          to="/applications"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Applications</span>
        </Link>
      </div>
    );
  }

  const relatedProjects = portfolio.filter((p) =>
    (app.relatedProjectSlugs || []).includes(p.slug)
  );
  const gallery = [app.imageUrl, ...(app.galleryUrls || [])].filter(Boolean);

  return (
    <div className="panel-enter max-w-5xl w-full mx-auto px-4 md:px-6 py-12 flex flex-col gap-10">
      <div className="flex flex-col gap-5 border-b border-dark-outline-variant pb-8">
        <Link
          to="/applications"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-dark-on-surface-variant hover:text-cyan-accent w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Applications</span>
        </Link>
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <span
              className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${getAccentClasses(
                app.accentStyle
              )}`}
            >
              <DomainIcon name={app.iconKey} className="w-6 h-6" />
            </span>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant">
                  {app.categoryBadge || app.category}
                </span>
                <span
                  className={`font-mono text-xs font-medium px-2 py-0.5 rounded border ${getApplicationStatusClasses(
                    app.status
                  )}`}
                >
                  Status: {app.status}
                </span>
              </div>
              <h1 className="font-headline text-2xl md:text-4xl font-bold text-dark-on-surface">
                {app.name}
              </h1>
              <p className="text-base text-dark-on-surface-variant leading-relaxed max-w-2xl">
                {app.summary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            {isSafeHttpUrl(app.docUrl) && (
              <a
                href={app.docUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-surface-container border border-dark-outline-variant hover:border-cyan-accent text-sm font-semibold text-dark-on-surface transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Documentation</span>
              </a>
            )}
            {isSafeHttpUrl(app.externalUrl) && (
              <a
                href={app.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open App</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {gallery.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gallery.map((url, idx) => (
            <div
              key={`${url}-${idx}`}
              className={`rounded-xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container ${
                gallery.length === 1 ? 'md:col-span-2 aspect-[16/8]' : 'aspect-[16/10]'
              }`}
            >
              <ImageWithFallback
                src={url}
                alt={`${app.name} screenshot ${idx + 1}`}
                fallbackLabel={app.name}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-3">
            <h2 className="font-headline text-lg font-bold text-dark-on-surface">Overview</h2>
            <p className="text-sm text-dark-on-surface-variant leading-relaxed whitespace-pre-line">
              {app.description || app.summary}
            </p>
          </div>
          {app.architectureOverview && (
            <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-3">
              <h2 className="font-headline text-lg font-bold text-dark-on-surface">
                Architecture Overview
              </h2>
              <p className="text-sm text-dark-on-surface-variant leading-relaxed whitespace-pre-line">
                {app.architectureOverview}
              </p>
            </div>
          )}
          <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-3">
            <h2 className="font-headline text-lg font-bold text-dark-on-surface">
              Key Capabilities
            </h2>
            <ul className="flex flex-col gap-2.5">
              {(app.capabilities || []).map((cap) => (
                <li key={cap} className="flex items-start gap-2.5 text-sm text-dark-on-surface">
                  <CheckCircle2 className="w-4 h-4 text-cyan-accent shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="flex flex-col gap-5">
          <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-5 flex flex-col gap-3">
            <h3 className="font-headline text-sm font-bold text-dark-on-surface uppercase tracking-wider">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(app.technologies || []).map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {app.roleScope && (
            <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-5 flex flex-col gap-2">
              <h3 className="font-headline text-sm font-bold text-dark-on-surface uppercase tracking-wider">
                Role &amp; Scope
              </h3>
              <p className="text-sm text-dark-on-surface-variant leading-relaxed">
                {app.roleScope}
              </p>
            </div>
          )}

          <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-5 flex flex-col gap-3">
            <h3 className="font-headline text-sm font-bold text-dark-on-surface">
              Interested in This Concept?
            </h3>
            <p className="text-xs text-dark-on-surface-variant leading-relaxed">
              Reach out to discuss architecture details, customization, or collaboration.
            </p>
            <Link
              to="/contact"
              state={{ inquiryType: 'Application Development', subject: app.name }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm"
            >
              <span>Inquire About App</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </aside>
      </div>

      {relatedProjects.length > 0 && (
        <section className="flex flex-col gap-4 pt-6 border-t border-dark-outline-variant">
          <h2 className="font-headline text-xl font-bold text-dark-on-surface">
            Related Portfolio Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedProjects.map((proj) => (
              <Link
                key={proj.id}
                to={`/portfolio/${proj.slug}`}
                className="bg-dark-surface-container-low border border-dark-outline-variant hover:border-cyan-accent rounded-xl p-5 flex items-start justify-between gap-4 transition-colors"
              >
                <div className="flex flex-col gap-1.5">
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded border w-fit ${getProjectTypeClasses(
                      proj.projectType
                    )}`}
                  >
                    {proj.projectType}
                  </span>
                  <h3 className="font-headline text-base font-bold text-dark-on-surface">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-dark-on-surface-variant line-clamp-2">
                    {proj.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-cyan-accent shrink-0 mt-1" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
