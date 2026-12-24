import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, ExternalLink, GraduationCap, Mail, Printer } from 'lucide-react';
import { DomainIcon } from '../components/DomainIcon';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { useFounderProfile, usePageMeta } from '../hooks/useCmsData';
import { isSafeHttpUrl } from '../lib/safeUrl';

export const FounderPage: React.FC = () => {
  const { data: founder } = useFounderProfile();

  usePageMeta(
    `${founder?.fullName || 'Dwi Prastanto'} — Founder Profile — DWP Solutions`,
    founder?.summary
  );

  if (!founder) return null;

  const hasExternalCv = isSafeHttpUrl(founder.cvDownloadUrl);

  return (
    <div className="panel-enter max-w-6xl w-full mx-auto px-4 md:px-6 py-12 flex flex-col gap-12">
      {/* Hero Profile Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-dark-outline-variant pb-10">
        <div className="lg:col-span-4">
          <div className="aspect-[4/5] w-full max-w-sm rounded-xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low">
            <ImageWithFallback
              src={founder.portraitUrl}
              alt={`Portrait of ${founder.fullName}`}
              fallbackLabel={founder.fullName}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
        <div className="lg:col-span-8 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs text-info dark:text-cyan-accent">
              Founder Profile
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-dark-on-surface">
              {founder.fullName}
            </h1>
            <p className="font-headline text-lg font-semibold text-electric-blue dark:text-sky-300">
              {founder.professionalTitle}
            </p>
            <p className="font-mono text-xs text-dark-on-surface-variant">
              {founder.positioningLine}
            </p>
          </div>

          <p className="text-base text-dark-on-surface leading-relaxed max-w-3xl">
            {founder.summary}
          </p>
          <p className="text-sm text-dark-on-surface-variant leading-relaxed whitespace-pre-line max-w-3xl">
            {founder.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 print:hidden">
            {hasExternalCv ? (
              <a
                href={founder.cvDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy hover:bg-electric-blue hover:text-white font-semibold text-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy hover:bg-electric-blue hover:text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save CV</span>
              </button>
            )}
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dark-surface-container-low border border-dark-outline-variant hover:border-cyan-accent text-dark-on-surface font-semibold text-sm transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Contact via Form</span>
            </Link>
            {(founder.socialLinks || [])
              .filter((s) => isSafeHttpUrl(s.url))
              .map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium text-dark-on-surface-variant hover:text-cyan-accent border border-dark-outline-variant"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ))}
          </div>
          <p className="text-xs text-dark-outline">
            Direct personal contact details are kept private by default. Please use the Contact
            page for project or collaboration inquiries.
          </p>
        </div>
      </section>

      {/* Technical Expertise */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-info dark:text-cyan-accent">
            Technical Expertise
          </span>
          <h2 className="font-headline text-2xl font-bold text-dark-on-surface">
            Core Operational &amp; Engineering Domains
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {(founder.expertiseAreas || []).map((area) => (
            <div
              key={area.title}
              className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-5 flex flex-col gap-2.5"
            >
              <span className="w-9 h-9 rounded-lg bg-cyan-accent/15 border border-cyan-accent/30 text-info dark:text-cyan-accent flex items-center justify-center shrink-0">
                <DomainIcon name={area.iconKey} className="w-4 h-4" />
              </span>
              <h3 className="font-headline text-base font-bold text-dark-on-surface">
                {area.title}
              </h3>
              <p className="text-sm text-dark-on-surface-variant leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Career History */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-dark-outline-variant pt-10">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-info dark:text-cyan-accent">
              Career History
            </span>
            <h2 className="font-headline text-2xl font-bold text-dark-on-surface">
              Professional Timeline
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            {(founder.careerHistory || []).map((entry, idx) => (
              <div
                key={`${entry.title}-${idx}`}
                className={`rounded-xl border p-5 flex flex-col gap-1.5 ${
                  entry.highlight
                    ? 'bg-dark-surface-container-low border-cyan-accent/50'
                    : 'bg-dark-surface-container-low border-dark-outline-variant'
                }`}
              >
                <span className="font-mono text-xs text-info dark:text-cyan-accent">
                  {entry.period}
                </span>
                <h3 className="font-headline text-base font-bold text-dark-on-surface">
                  {entry.title}
                </h3>
                {entry.organization && (
                  <span className="text-xs font-medium text-electric-blue dark:text-sky-300">
                    {entry.organization}
                  </span>
                )}
                <p className="text-sm text-dark-on-surface-variant leading-relaxed pt-1">
                  {entry.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Skills */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-info dark:text-cyan-accent">Education</span>
              <h2 className="font-headline text-2xl font-bold text-dark-on-surface">
                Academic Background
              </h2>
            </div>
            {(founder.education || []).map((edu, idx) => (
              <div
                key={`${edu.degree}-${idx}`}
                className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-5 flex items-start gap-3"
              >
                <GraduationCap className="w-5 h-5 text-cyan-accent shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-sm font-bold text-dark-on-surface">
                    {edu.degree}
                  </h3>
                  <span className="text-xs text-dark-on-surface-variant">{edu.institution}</span>
                  <span className="text-xs text-dark-outline">{edu.focus}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="font-headline text-xl font-bold text-dark-on-surface">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {(founder.skills || []).map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-xs px-3 py-1.5 rounded-md bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="print:hidden pt-2">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-blue dark:text-cyan-accent hover:underline"
            >
              <span>Explore Portfolio &amp; Contributions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
