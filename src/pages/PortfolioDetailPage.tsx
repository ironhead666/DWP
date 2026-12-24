import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, ShieldAlert } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { usePageMeta, usePublicPortfolio } from '../hooks/useCmsData';
import { getProjectTypeClasses } from '../lib/statusStyles';

export const PortfolioDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: projects = [] } = usePublicPortfolio();
  const proj = projects.find((p) => p.slug === slug);

  usePageMeta(
    proj ? `${proj.title} — Portfolio — DWP Solutions` : 'Case Study — DWP Solutions',
    proj?.description
  );

  if (!proj) {
    return (
      <div className="panel-enter max-w-4xl mx-auto px-4 md:px-6 py-20 text-center flex flex-col items-center gap-4">
        <h1 className="font-headline text-2xl font-bold text-dark-on-surface">
          Case Study Not Found
        </h1>
        <p className="text-sm text-dark-on-surface-variant">
          This portfolio record is private, unpublished, or does not exist.
        </p>
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="panel-enter max-w-5xl w-full mx-auto px-4 md:px-6 py-12 flex flex-col gap-10">
      <div className="flex flex-col gap-4 border-b border-dark-outline-variant pb-8">
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-dark-on-surface-variant hover:text-cyan-accent w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Case Studies</span>
        </Link>
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="font-mono text-xs text-info dark:text-cyan-accent">{proj.category}</span>
          <span
            className={`font-mono text-xs font-medium px-2.5 py-0.5 rounded border ${getProjectTypeClasses(
              proj.projectType
            )}`}
          >
            {proj.projectType}
          </span>
          {proj.timeline && (
            <span className="inline-flex items-center gap-1 font-mono text-xs text-dark-outline">
              <Calendar className="w-3.5 h-3.5" />
              {proj.timeline}
            </span>
          )}
        </div>
        <h1 className="font-headline text-2xl md:text-4xl font-bold text-dark-on-surface">
          {proj.title}
        </h1>
        <p className="text-base text-dark-on-surface-variant leading-relaxed max-w-3xl">
          {proj.description}
        </p>
      </div>

      {proj.projectType === 'Confidential' && (
        <div className="bg-warning/10 border border-warning/30 rounded-xl p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-warning dark:text-amber-300 shrink-0 mt-0.5" />
          <p className="text-sm text-dark-on-surface leading-relaxed">
            Client-identifiable details, proprietary figures, and internal network specifics are
            intentionally omitted to respect confidentiality obligations.
          </p>
        </div>
      )}

      {proj.imageUrl && (
        <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container">
          <ImageWithFallback
            src={proj.imageUrl}
            alt={proj.imageAlt || proj.title}
            fallbackLabel={proj.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-2.5">
          <h2 className="font-headline text-lg font-bold text-dark-on-surface">
            Business Challenge
          </h2>
          <p className="text-sm text-dark-on-surface-variant leading-relaxed whitespace-pre-line">
            {proj.businessChallenge}
          </p>
        </div>
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-2.5">
          <h2 className="font-headline text-lg font-bold text-dark-on-surface">
            Solution Architecture
          </h2>
          <p className="text-sm text-dark-on-surface-variant leading-relaxed whitespace-pre-line">
            {proj.solution}
          </p>
        </div>
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-2.5">
          <h2 className="font-headline text-lg font-bold text-dark-on-surface">
            Role &amp; Contribution
          </h2>
          <p className="text-sm text-dark-on-surface-variant leading-relaxed whitespace-pre-line">
            {proj.contribution}
          </p>
        </div>
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-2.5">
          <h2 className="font-headline text-lg font-bold text-dark-on-surface">Outcomes</h2>
          <p className="text-sm text-dark-on-surface-variant leading-relaxed whitespace-pre-line">
            {proj.outcomes}
          </p>
        </div>
      </div>

      <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-3">
        <h2 className="font-headline text-sm font-bold uppercase tracking-wider text-dark-on-surface">
          Technologies Used
        </h2>
        <div className="flex flex-wrap gap-2">
          {(proj.technologies || []).map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-3 py-1 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-dark-outline-variant pt-6">
        <span className="text-sm text-dark-on-surface-variant">
          Interested in a similar system design or integration?
        </span>
        <Link
          to="/contact"
          state={{ inquiryType: 'Project Inquiry', subject: proj.title }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm w-fit"
        >
          <span>Discuss This Topic</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
