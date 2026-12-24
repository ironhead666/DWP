import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { DomainIcon } from '../components/DomainIcon';
import {
  usePageMeta,
  usePublicApplications,
  usePublicPortfolio,
  usePublicSolutions,
} from '../hooks/useCmsData';
import {
  getAccentClasses,
  getApplicationStatusClasses,
  getProjectTypeClasses,
} from '../lib/statusStyles';

export const SolutionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: solutions = [] } = usePublicSolutions();
  const { data: applications = [] } = usePublicApplications();
  const { data: portfolio = [] } = usePublicPortfolio();

  const solution = solutions.find((s) => s.slug === slug);

  usePageMeta(
    solution ? solution.seoTitle || `${solution.title} — DWP Solutions` : 'Solution — DWP Solutions',
    solution?.seoDescription || solution?.shortDescription
  );

  if (!solution) {
    return (
      <div className="panel-enter max-w-4xl mx-auto px-4 md:px-6 py-20 text-center flex flex-col items-center gap-4">
        <h1 className="font-headline text-2xl font-bold text-dark-on-surface">Solution Not Found</h1>
        <p className="text-sm text-dark-on-surface-variant">
          The requested solution record is unavailable or unpublished.
        </p>
        <Link
          to="/solutions"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Solutions</span>
        </Link>
      </div>
    );
  }

  const relatedApps = applications.filter((a) =>
    (solution.relatedAppSlugs || []).includes(a.slug)
  );
  const relatedProjects = portfolio.filter((p) =>
    (solution.relatedProjectSlugs || []).includes(p.slug)
  );

  return (
    <div className="panel-enter max-w-5xl w-full mx-auto px-4 md:px-6 py-12 flex flex-col gap-10">
      <div className="flex flex-col gap-5 border-b border-dark-outline-variant pb-8">
        <Link
          to="/solutions"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-dark-on-surface-variant hover:text-cyan-accent w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Solutions</span>
        </Link>
        <div className="flex items-start gap-4">
          <span
            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${getAccentClasses(
              solution.accentStyle
            )}`}
          >
            <DomainIcon name={solution.iconKey} className="w-6 h-6" />
          </span>
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs text-info dark:text-cyan-accent">
              {solution.category}
            </span>
            <h1 className="font-headline text-2xl md:text-4xl font-bold text-dark-on-surface">
              {solution.title}
            </h1>
            <p className="text-base text-dark-on-surface-variant leading-relaxed max-w-3xl">
              {solution.description}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-3">
          <h2 className="font-headline text-lg font-bold text-dark-on-surface">
            Common Business Challenges
          </h2>
          <ul className="flex flex-col gap-2.5">
            {(solution.businessChallenges || []).map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-dark-on-surface-variant">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-3">
          <h2 className="font-headline text-lg font-bold text-dark-on-surface">
            Solution Approach
          </h2>
          <p className="text-sm text-dark-on-surface-variant leading-relaxed">
            {solution.solutionApproach}
          </p>
        </div>
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="font-headline text-xl font-bold text-dark-on-surface flex items-center gap-2">
          <Layers className="w-5 h-5 text-cyan-accent" />
          <span>Core Capabilities</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {(solution.capabilities || []).map((cap) => (
            <div
              key={cap}
              className="bg-dark-surface-container-low border border-dark-outline-variant rounded-lg p-4 flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-cyan-accent shrink-0 mt-0.5" />
              <span className="text-sm text-dark-on-surface">{cap}</span>
            </div>
          ))}
        </div>
      </section>

      {relatedApps.length > 0 && (
        <section className="flex flex-col gap-4 pt-6 border-t border-dark-outline-variant">
          <h2 className="font-headline text-xl font-bold text-dark-on-surface">
            Related Applications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedApps.map((app) => (
              <Link
                key={app.id}
                to={`/applications/${app.slug}`}
                className="bg-dark-surface-container-low border border-dark-outline-variant hover:border-cyan-accent rounded-xl p-5 flex items-start justify-between gap-4 transition-colors"
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-headline text-base font-bold text-dark-on-surface">
                      {app.name}
                    </h3>
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded border ${getApplicationStatusClasses(
                        app.status
                      )}`}
                    >
                      {app.status}
                    </span>
                  </div>
                  <p className="text-sm text-dark-on-surface-variant line-clamp-2">{app.summary}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-cyan-accent shrink-0 mt-1" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section className="flex flex-col gap-4 pt-6 border-t border-dark-outline-variant">
          <h2 className="font-headline text-xl font-bold text-dark-on-surface">
            Related Case Studies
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

      <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-headline text-lg font-bold text-dark-on-surface">
            Discuss {solution.title}
          </h3>
          <p className="text-sm text-dark-on-surface-variant">
            Share your operational context or system integration goals.
          </p>
        </div>
        <Link
          to="/contact"
          state={{ inquiryType: 'Technology Consultation', subject: solution.title }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm whitespace-nowrap shrink-0"
        >
          <span>Start a Discussion</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
