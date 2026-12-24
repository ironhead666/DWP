import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, Layers, UserRound } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { DomainIcon } from '../components/DomainIcon';
import { EnterpriseTelemetryWidget } from '../components/EnterpriseTelemetryWidget';
import { HeroParticleMesh } from '../components/HeroParticleMesh';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  AnimatedCounter,
  RevealOnScroll,
  SpotlightBox,
} from '../components/MotionPrimitives';
import {
  useBrandSettings,
  useFounderProfile,
  usePageMeta,
  usePublicApplications,
  usePublicArticles,
  usePublicPortfolio,
  usePublicSolutions,
  usePublicTechnologies,
} from '../hooks/useCmsData';
import {
  getAccentClasses,
  getApplicationStatusClasses,
  getProjectTypeClasses,
} from '../lib/statusStyles';

export const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const { data: brand } = useBrandSettings();
  const { data: solutions = [] } = usePublicSolutions();
  const { data: applications = [] } = usePublicApplications();
  const { data: portfolio = [] } = usePublicPortfolio();
  const { data: technologies = [] } = usePublicTechnologies();
  const { data: founder } = useFounderProfile();
  const { data: articles = [] } = usePublicArticles();

  const coreMotto = brand?.tagline || 'Technology That Connects. Solutions That Transform.';

  usePageMeta(
    brand?.seoDefaultTitle || `DWP Solutions — ${coreMotto}`,
    brand?.seoDefaultDescription
  );

  const featuredSolutions = solutions.filter((s) => s.featured).slice(0, 4);
  const displaySolutions = featuredSolutions.length > 0 ? featuredSolutions : solutions.slice(0, 4);

  const featuredApps = applications.filter((a) => a.featured).slice(0, 4);
  const displayApps = featuredApps.length > 0 ? featuredApps : applications.slice(0, 4);

  const featuredProjects = portfolio.filter((p) => p.featured).slice(0, 3);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : portfolio.slice(0, 3);

  const latestArticles = articles.slice(0, 3);

  const dynamicStats = [
    { label: 'Published Solutions', value: solutions.length },
    { label: 'Applications Listed', value: applications.length },
    { label: 'Portfolio Case Studies', value: portfolio.length },
    { label: 'Core Technologies', value: technologies.length },
    { label: 'Published Insights', value: articles.length },
  ];

  return (
    <div className="panel-enter flex flex-col">
      {/* HERO with Interactive Futuristic Particle & Neon Glow Mesh */}
      <section ref={heroRef} className="relative overflow-hidden border-b border-dark-outline-variant/60">
        <div
          aria-hidden="true"
          className="dwp-cyber-grid absolute inset-0 pointer-events-none opacity-65"
        />
        <HeroParticleMesh containerRef={heroRef} />
        <div
          aria-hidden="true"
          className="dwp-aurora-orb absolute -top-24 left-[12%] w-[380px] h-[380px] rounded-full bg-electric-blue/15 dark:bg-electric-blue/20 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="dwp-aurora-orb-delayed absolute -bottom-24 right-[8%] w-[360px] h-[360px] rounded-full bg-cyan-accent/15 dark:bg-cyan-accent/20 blur-3xl pointer-events-none"
        />

        <div className="relative max-w-7xl w-full mx-auto px-4 md:px-6 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              <span className="dwp-hero-item dwp-hero-delay-1 font-mono text-xs uppercase tracking-[0.14em] text-info dark:text-cyan-accent border border-cyan-accent/35 bg-cyan-accent/10 backdrop-blur-sm px-3 py-1.5 rounded-md">
                {brand?.brandName || 'DWP Solutions'}
              </span>
              <h1 className="dwp-hero-item dwp-hero-delay-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-dark-on-surface">
                {coreMotto}
              </h1>
              <div
                aria-hidden="true"
                className="dwp-hero-item dwp-hero-delay-2 h-[2px] w-24 rounded-full dwp-gradient-line"
              />
              <div className="dwp-hero-item dwp-hero-delay-4 flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/solutions"
                  className="dwp-btn-sheen inline-flex items-center gap-2 px-5 py-3 rounded-full bg-cyan-accent text-deep-navy hover:bg-electric-blue hover:text-white font-semibold text-sm transition-colors whitespace-nowrap shadow-lg shadow-cyan-accent/20"
                >
                  <span>Explore Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/applications"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-dark-surface-container-low/90 backdrop-blur-sm border border-dark-outline-variant hover:border-cyan-accent text-dark-on-surface font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  <span>View Applications</span>
                </Link>
                <Link
                  to="/founder"
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-dark-on-surface-variant hover:text-cyan-accent transition-colors whitespace-nowrap"
                >
                  <UserRound className="w-4 h-4" />
                  <span>Meet the Founder</span>
                </Link>
              </div>
              <div className="dwp-hero-item dwp-hero-delay-4 w-full pt-2">
                <EnterpriseTelemetryWidget variant="compact" />
              </div>
            </div>

            {/* Futuristic Holographic Orbital Core */}
            <div className="lg:col-span-5 flex items-center justify-center dwp-hero-item dwp-hero-delay-3">
              <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
                {/* Ambient Halo */}
                <div
                  aria-hidden="true"
                  className="dwp-core-halo absolute w-56 h-56 rounded-full bg-cyan-accent/20 blur-3xl pointer-events-none"
                />

                {/* Outer Telemetry Orbit */}
                <div
                  aria-hidden="true"
                  className="orbit-ring-slow absolute inset-2 rounded-full border border-dashed border-dark-outline-variant/90"
                >
                  <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-cyan-accent shadow-[0_0_12px_#06B6D4]" />
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-electric-blue shadow-[0_0_10px_#2563EB]" />
                </div>

                {/* Middle Counter-Rotating Ring */}
                <div
                  aria-hidden="true"
                  className="orbit-ring-reverse absolute inset-10 rounded-full border border-cyan-accent/35"
                >
                  <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 rounded-full bg-cyan-accent shadow-[0_0_10px_#06B6D4]" />
                </div>

                {/* Inner Fast Subtle Ring */}
                <div
                  aria-hidden="true"
                  className="orbit-ring-fast absolute inset-[4.5rem] rounded-full border border-electric-blue/30 border-t-cyan-accent/70"
                />

                {/* Holographic Core Monogram */}
                <div className="dwp-scan-beam relative z-10 w-36 h-36 sm:w-40 sm:h-40 rounded-2xl bg-dark-surface-container-low/90 backdrop-blur-md border border-cyan-accent/40 shadow-[0_0_40px_-8px_rgba(6,182,212,0.35)] flex flex-col items-center justify-center gap-2.5">
                  <BrandMark className="w-16 h-16 text-dark-on-surface" strokeWidth={2.5} />
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-info dark:text-cyan-accent">
                    DWP SOLUTIONS
                  </span>
                </div>

                {/* Floating Motto Satellite Badges */}
                <span className="dwp-float-a absolute top-2 left-1/2 -translate-x-1/2 font-mono text-[11px] font-medium tracking-wide px-3 py-1 rounded-md bg-dark-surface-container-low/95 backdrop-blur-sm border border-cyan-accent/30 text-dark-on-surface shadow-sm">
                  Technology
                </span>
                <span className="dwp-float-b absolute right-0 top-1/2 -translate-y-1/2 font-mono text-[11px] font-medium tracking-wide px-3 py-1 rounded-md bg-dark-surface-container-low/95 backdrop-blur-sm border border-dark-outline-variant text-dark-on-surface shadow-sm">
                  Connects
                </span>
                <span className="dwp-float-c absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[11px] font-medium tracking-wide px-3 py-1 rounded-md bg-dark-surface-container-low/95 backdrop-blur-sm border border-electric-blue/30 text-dark-on-surface shadow-sm">
                  Solutions
                </span>
                <span className="dwp-float-d absolute left-0 top-1/2 -translate-y-1/2 font-mono text-[11px] font-medium tracking-wide px-3 py-1 rounded-md bg-dark-surface-container-low/95 backdrop-blur-sm border border-dark-outline-variant text-dark-on-surface shadow-sm">
                  Transform
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DYNAMIC DATABASE STATS with Smooth Count-Up */}
      <section className="border-b border-dark-outline-variant bg-dark-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {dynamicStats.map((stat, idx) => (
              <RevealOnScroll key={stat.label} delayMs={idx * 70} direction="up">
                <div className="flex flex-col gap-1">
                  <span className="font-display text-3xl font-bold text-dark-on-surface tabular-nums">
                    <AnimatedCounter value={stat.value} />
                  </span>
                  <span className="text-xs font-medium text-dark-on-surface-variant">
                    {stat.label}
                  </span>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT DWP SOLUTIONS */}
      <section className="max-w-7xl w-full mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <RevealOnScroll direction="left" className="lg:col-span-5 flex flex-col gap-3">
            <span className="font-mono text-xs text-info dark:text-cyan-accent">About the Brand</span>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-dark-on-surface">
              Connecting Enterprise Systems with Practical Software
            </h2>
          </RevealOnScroll>
          <RevealOnScroll direction="right" delayMs={100} className="lg:col-span-7 flex flex-col gap-5">
            <p className="text-base text-dark-on-surface-variant leading-relaxed">
              {brand?.aboutSummary}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <SpotlightBox className="bg-dark-surface-container-low border border-dark-outline-variant hover:border-cyan-accent/60 rounded-xl p-5 flex flex-col gap-2">
                <span className="font-mono text-xs text-info dark:text-cyan-accent">
                  Brand Platform
                </span>
                <h3 className="font-headline text-base font-bold text-dark-on-surface">
                  DWP Solutions
                </h3>
                <p className="text-sm text-dark-on-surface-variant leading-relaxed">
                  Technology concepts, digital architecture blueprints, enterprise systems, and
                  business application solutions.
                </p>
              </SpotlightBox>
              <SpotlightBox className="bg-dark-surface-container-low border border-dark-outline-variant hover:border-electric-blue/60 rounded-xl p-5 flex flex-col gap-2">
                <span className="font-mono text-xs text-electric-blue dark:text-sky-300">
                  Founder Identity
                </span>
                <h3 className="font-headline text-base font-bold text-dark-on-surface">
                  {founder?.fullName || 'Dwi Prastanto'}
                </h3>
                <p className="text-sm text-dark-on-surface-variant leading-relaxed">
                  {founder?.professionalTitle ||
                    'Founder | IT & Digital Solutions Professional'}
                </p>
              </SpotlightBox>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* CORE SOLUTIONS */}
      <section className="max-w-7xl w-full mx-auto px-4 md:px-6 py-12 border-t border-dark-outline-variant">
        <RevealOnScroll className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-info dark:text-cyan-accent">Core Solutions</span>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-dark-on-surface">
              Focus Domains &amp; System Capabilities
            </h2>
          </div>
          <Link
            to="/solutions"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-blue dark:text-cyan-accent hover:underline whitespace-nowrap"
          >
            <span>All {solutions.length} Solutions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {displaySolutions.map((sol, idx) => (
            <RevealOnScroll key={sol.id} delayMs={idx * 75} className="flex">
              <SpotlightBox className="w-full bg-dark-surface-container-low border border-dark-outline-variant hover:border-cyan-accent rounded-xl flex">
                <Link
                  to={`/solutions/${sol.slug}`}
                  className="group w-full p-6 flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${getAccentClasses(
                          sol.accentStyle
                        )}`}
                      >
                        <DomainIcon name={sol.iconKey} className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-xs text-dark-outline tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-headline text-lg font-bold text-dark-on-surface group-hover:text-electric-blue dark:group-hover:text-cyan-accent transition-colors">
                      {sol.title}
                    </h3>
                    <p className="text-sm text-dark-on-surface-variant leading-relaxed">
                      {sol.shortDescription}
                    </p>
                  </div>
                  <ul className="flex flex-col gap-1.5 pt-3 border-t border-dark-outline-variant">
                    {(sol.capabilities || []).slice(0, 3).map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-xs text-dark-on-surface">
                        <Check className="w-3.5 h-3.5 text-cyan-accent shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </Link>
              </SpotlightBox>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* FEATURED APPLICATIONS */}
      <section className="max-w-7xl w-full mx-auto px-4 md:px-6 py-12 border-t border-dark-outline-variant">
        <RevealOnScroll className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-info dark:text-cyan-accent">
              Application Directory
            </span>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-dark-on-surface">
              Featured Applications &amp; Platforms
            </h2>
          </div>
          <Link
            to="/applications"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-blue dark:text-cyan-accent hover:underline whitespace-nowrap"
          >
            <span>Browse All {applications.length} Apps</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {displayApps.map((app, idx) => (
            <RevealOnScroll key={app.id} delayMs={idx * 75} className="flex">
              <SpotlightBox className="w-full bg-dark-surface-container-low border border-dark-outline-variant hover:border-cyan-accent rounded-xl flex">
                <Link
                  to={`/applications/${app.slug}`}
                  className="group w-full p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${getAccentClasses(
                          app.accentStyle
                        )}`}
                      >
                        <DomainIcon name={app.iconKey} className="w-5 h-5" />
                      </span>
                      <span
                        className={`font-mono text-[11px] font-medium px-2 py-0.5 rounded border ${getApplicationStatusClasses(
                          app.status
                        )}`}
                      >
                        {app.status}
                      </span>
                    </div>
                    <h3 className="font-headline text-base font-bold text-dark-on-surface group-hover:text-electric-blue dark:group-hover:text-cyan-accent transition-colors">
                      {app.name}
                    </h3>
                    <p className="text-sm text-dark-on-surface-variant leading-relaxed line-clamp-3">
                      {app.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-dark-outline-variant">
                    {(app.technologies || []).slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2 py-0.5 rounded bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>
              </SpotlightBox>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* FEATURED PORTFOLIO */}
      <section className="max-w-7xl w-full mx-auto px-4 md:px-6 py-12 border-t border-dark-outline-variant">
        <RevealOnScroll className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-info dark:text-cyan-accent">
              Portfolio &amp; Case Studies
            </span>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-dark-on-surface">
              Documented Architecture &amp; Contributions
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-blue dark:text-cyan-accent hover:underline whitespace-nowrap"
          >
            <span>View All {portfolio.length} Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {displayProjects.map((proj, idx) => (
            <RevealOnScroll key={proj.id} delayMs={idx * 90} className="flex">
              <SpotlightBox className="w-full bg-dark-surface-container-low border border-dark-outline-variant hover:border-cyan-accent rounded-xl flex">
                <Link
                  to={`/portfolio/${proj.slug}`}
                  className="group w-full flex flex-col justify-between"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-dark-outline-variant bg-dark-surface-container">
                    <ImageWithFallback
                      src={proj.imageUrl}
                      alt={proj.imageAlt || proj.title}
                      fallbackLabel={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-mono text-[11px] text-dark-outline">
                          {proj.category}
                        </span>
                        <span
                          className={`font-mono text-[10px] font-medium px-2 py-0.5 rounded border ${getProjectTypeClasses(
                            proj.projectType
                          )}`}
                        >
                          {proj.projectType}
                        </span>
                      </div>
                      <h3 className="font-headline text-lg font-bold text-dark-on-surface group-hover:text-electric-blue dark:group-hover:text-cyan-accent transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-dark-on-surface-variant line-clamp-2">
                        {proj.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-electric-blue dark:text-cyan-accent pt-2">
                      <span>Read Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </SpotlightBox>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* TECHNOLOGY STACK */}
      <section className="max-w-7xl w-full mx-auto px-4 md:px-6 py-12 border-t border-dark-outline-variant">
        <RevealOnScroll direction="scale">
          <SpotlightBox className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 md:p-8 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-electric-blue/15 border border-electric-blue/30 text-electric-blue dark:text-cyan-accent flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="font-headline text-xl font-bold text-dark-on-surface">
                    Technology Stack &amp; Enterprise Ecosystem
                  </h2>
                  <p className="text-sm text-dark-on-surface-variant">
                    {technologies.length} documented platforms across ERP, manufacturing, web, and
                    integration layers.
                  </p>
                </div>
              </div>
              <Link
                to="/technology"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-blue dark:text-cyan-accent hover:underline whitespace-nowrap"
              >
                <span>Full Stack Overview</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech.id}
                  className={`font-mono text-xs px-3 py-1.5 rounded-md border transition-transform duration-200 hover:-translate-y-0.5 ${
                    tech.highlight
                      ? 'bg-cyan-accent/10 border-cyan-accent/40 text-info dark:text-cyan-accent'
                      : 'bg-dark-surface-container border-dark-outline-variant text-dark-on-surface'
                  }`}
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </SpotlightBox>
        </RevealOnScroll>
      </section>

      {/* FOUNDER INTRO */}
      <section className="max-w-7xl w-full mx-auto px-4 md:px-6 py-12 border-t border-dark-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <RevealOnScroll direction="left" className="lg:col-span-4">
            <div className="dwp-scan-beam aspect-[4/5] w-full max-w-sm rounded-xl overflow-hidden border border-cyan-accent/30 bg-dark-surface-container-low shadow-lg">
              <ImageWithFallback
                src={founder?.portraitUrl || ''}
                alt={`Portrait of ${founder?.fullName || 'Dwi Prastanto'}`}
                fallbackLabel={founder?.fullName || 'Dwi Prastanto'}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </RevealOnScroll>
          <RevealOnScroll direction="right" delayMs={100} className="lg:col-span-8 flex flex-col gap-4">
            <span className="font-mono text-xs text-info dark:text-cyan-accent">
              Founder Profile
            </span>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-dark-on-surface">
              {founder?.fullName || 'Dwi Prastanto'}
            </h2>
            <p className="text-sm font-medium text-electric-blue dark:text-sky-300">
              {founder?.positioningLine}
            </p>
            <p className="text-base text-dark-on-surface-variant leading-relaxed max-w-2xl">
              {founder?.summary}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/founder"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dark-surface-container border border-dark-outline-variant hover:border-cyan-accent text-dark-on-surface text-sm font-semibold transition-colors"
              >
                <span>View Full Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-electric-blue dark:text-cyan-accent hover:underline"
              >
                <span>Start a Conversation</span>
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* LATEST INSIGHTS */}
      <section className="max-w-7xl w-full mx-auto px-4 md:px-6 py-12 border-t border-dark-outline-variant">
        <RevealOnScroll className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-info dark:text-cyan-accent">
              Latest Insights
            </span>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-dark-on-surface">
              Technical Briefings &amp; Architecture Notes
            </h2>
          </div>
          <Link
            to="/insights"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-blue dark:text-cyan-accent hover:underline whitespace-nowrap"
          >
            <span>All {articles.length} Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {latestArticles.map((art, idx) => (
            <RevealOnScroll key={art.id} delayMs={idx * 80} className="flex">
              <SpotlightBox className="w-full bg-dark-surface-container-low border border-dark-outline-variant hover:border-cyan-accent rounded-xl flex">
                <Link
                  to={`/insights/${art.slug}`}
                  className="group w-full p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-info dark:text-cyan-accent">
                        {art.category}
                      </span>
                      <span className="font-mono text-dark-outline">{art.readTime}</span>
                    </div>
                    <h3 className="font-headline text-lg font-bold text-dark-on-surface group-hover:text-electric-blue dark:group-hover:text-cyan-accent transition-colors leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-sm text-dark-on-surface-variant leading-relaxed line-clamp-3">
                      {art.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-electric-blue dark:text-cyan-accent">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Briefing</span>
                  </span>
                </Link>
              </SpotlightBox>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* CONTACT CTA with Futuristic Grid & Aurora Sweep */}
      <section className="max-w-7xl w-full mx-auto px-4 md:px-6 pt-8 pb-8">
        <RevealOnScroll direction="scale">
          <div className="relative overflow-hidden bg-deep-navy text-white border border-cyan-accent/40 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div
              aria-hidden="true"
              className="dwp-cyber-grid absolute inset-0 opacity-45 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="dwp-aurora-orb absolute -right-16 -top-16 w-72 h-72 rounded-full bg-cyan-accent/25 blur-3xl pointer-events-none"
            />
            <div className="relative flex flex-col gap-2 max-w-2xl">
              <span className="font-mono text-xs text-cyan-accent">
                Contact &amp; Collaboration
              </span>
              <h2 className="font-headline text-2xl md:text-3xl font-bold text-white">
                Have an Operational Challenge or Application Concept?
              </h2>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                Discuss SAP ERP workflows, manufacturing systems, warehouse digitization, or custom
                business software directly with DWP Solutions.
              </p>
            </div>
            <Link
              to="/contact"
              className="dwp-btn-sheen relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cyan-accent text-deep-navy hover:bg-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 shadow-lg shadow-cyan-accent/25"
            >
              <span>Send an Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
};
