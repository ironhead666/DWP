import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { usePageMeta, usePublicArticles } from '../hooks/useCmsData';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: articles = [] } = usePublicArticles();
  const article = articles.find((a) => a.slug === slug);

  usePageMeta(
    article ? article.seoTitle || `${article.title} — Insights — DWP Solutions` : 'Article — DWP Solutions',
    article?.seoDescription || article?.summary
  );

  if (!article) {
    return (
      <div className="panel-enter max-w-4xl mx-auto px-4 md:px-6 py-20 text-center flex flex-col items-center gap-4">
        <h1 className="font-headline text-2xl font-bold text-dark-on-surface">
          Article Not Found
        </h1>
        <p className="text-sm text-dark-on-surface-variant">
          The requested insight is unavailable or unpublished.
        </p>
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Insights</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="panel-enter max-w-3xl w-full mx-auto px-4 md:px-6 py-12 flex flex-col gap-8">
      <div className="flex flex-col gap-4 border-b border-dark-outline-variant pb-8">
        <Link
          to="/insights"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-dark-on-surface-variant hover:text-cyan-accent w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Insights</span>
        </Link>
        <div className="flex items-center gap-3 flex-wrap text-xs">
          <span className="font-mono text-info dark:text-cyan-accent px-2.5 py-1 rounded bg-cyan-accent/10 border border-cyan-accent/30">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-dark-outline">
            <Clock className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
        </div>
        <h1 className="font-headline text-2xl md:text-4xl font-bold text-dark-on-surface leading-tight">
          {article.title}
        </h1>
        <p className="text-base text-dark-on-surface-variant leading-relaxed">{article.summary}</p>
      </div>

      <div className="flex flex-col gap-5">
        {(article.bodyParagraphs || []).map((para, idx) => (
          <p
            key={idx}
            className="text-base text-dark-on-surface leading-relaxed whitespace-pre-line"
          >
            {para}
          </p>
        ))}
      </div>

      {(article.keyTakeaways || []).length > 0 && (
        <section className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-3">
          <h2 className="font-headline text-lg font-bold text-dark-on-surface">Key Takeaways</h2>
          <ul className="flex flex-col gap-2.5">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-dark-on-surface">
                <CheckCircle2 className="w-4 h-4 text-cyan-accent shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(article.tags || []).length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-2.5 py-1 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="border-t border-dark-outline-variant pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <span className="text-sm text-dark-on-surface-variant">
          Want to discuss this architecture approach?
        </span>
        <Link
          to="/contact"
          state={{ inquiryType: 'Technology Consultation', subject: article.title }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm w-fit"
        >
          <span>Contact DWP Solutions</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
};
