import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  fetchBrandSettings,
  fetchFounderProfile,
  fetchPublicApplications,
  fetchPublicArticles,
  fetchPublicPortfolio,
  fetchPublicSolutions,
  fetchPublicTechnologies,
} from '../lib/cmsService';
import {
  SEED_APPLICATIONS,
  SEED_ARTICLES,
  SEED_BRAND_SETTINGS,
  SEED_FOUNDER_PROFILE,
  SEED_PORTFOLIO_PROJECTS,
  SEED_SOLUTIONS,
  SEED_TECHNOLOGIES,
} from '../data/seedData';

export const CMS_QUERY_KEYS = {
  brand: ['cms', 'brand'] as const,
  solutions: ['cms', 'solutions'] as const,
  applications: ['cms', 'applications'] as const,
  portfolio: ['cms', 'portfolio'] as const,
  technologies: ['cms', 'technologies'] as const,
  founder: ['cms', 'founder'] as const,
  articles: ['cms', 'articles'] as const,
};

export function useBrandSettings() {
  return useQuery({
    queryKey: CMS_QUERY_KEYS.brand,
    queryFn: fetchBrandSettings,
    staleTime: 60_000,
    placeholderData: SEED_BRAND_SETTINGS,
  });
}

export function usePublicSolutions() {
  return useQuery({
    queryKey: CMS_QUERY_KEYS.solutions,
    queryFn: fetchPublicSolutions,
    staleTime: 60_000,
    placeholderData: SEED_SOLUTIONS.map((s) => ({ ...s, authorId: 'seed' })),
  });
}

export function usePublicApplications() {
  return useQuery({
    queryKey: CMS_QUERY_KEYS.applications,
    queryFn: fetchPublicApplications,
    staleTime: 60_000,
    placeholderData: SEED_APPLICATIONS.map((a) => ({ ...a, authorId: 'seed' })),
  });
}

export function usePublicPortfolio() {
  return useQuery({
    queryKey: CMS_QUERY_KEYS.portfolio,
    queryFn: fetchPublicPortfolio,
    staleTime: 60_000,
    placeholderData: SEED_PORTFOLIO_PROJECTS.map((p) => ({ ...p, authorId: 'seed' })),
  });
}

export function usePublicTechnologies() {
  return useQuery({
    queryKey: CMS_QUERY_KEYS.technologies,
    queryFn: fetchPublicTechnologies,
    staleTime: 60_000,
    placeholderData: SEED_TECHNOLOGIES.map((t) => ({ ...t, authorId: 'seed' })),
  });
}

export function useFounderProfile() {
  return useQuery({
    queryKey: CMS_QUERY_KEYS.founder,
    queryFn: fetchFounderProfile,
    staleTime: 60_000,
    placeholderData: SEED_FOUNDER_PROFILE,
  });
}

export function usePublicArticles() {
  return useQuery({
    queryKey: CMS_QUERY_KEYS.articles,
    queryFn: fetchPublicArticles,
    staleTime: 60_000,
    placeholderData: SEED_ARTICLES.map((a) => ({ ...a, authorId: 'seed' })),
  });
}

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    const cleanTitle = title.trim();
    if (cleanTitle) {
      document.title = cleanTitle;
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', cleanTitle);
    }
    if (description) {
      const cleanDesc = description.trim();
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', cleanDesc);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', cleanDesc);
    }
  }, [title, description]);
}
