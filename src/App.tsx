/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';
import { ApplicationDetailPage } from './pages/ApplicationDetailPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { BrandIdentityPage } from './pages/BrandIdentityPage';
import { ContactPage } from './pages/ContactPage';
import { FounderPage } from './pages/FounderPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { PortfolioDetailPage } from './pages/PortfolioDetailPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { TechnologyPage } from './pages/TechnologyPage';
import { AdminPage } from './pages/admin/AdminPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen flex flex-col bg-dark-section text-dark-on-surface">
    <ScrollProgressBar />
    <Header />
    <main className="flex-1 flex flex-col">{children}</main>
    <Footer />
  </div>
);

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <ToastProvider>
            <AuthProvider>
              <HashRouter>
                <ScrollToTop />
                <Routes>
                  <Route path="/admin" element={<AdminPage />} />
                  <Route
                    path="/"
                    element={
                      <PublicLayout>
                        <HomePage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/solutions"
                    element={
                      <PublicLayout>
                        <SolutionsPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/solutions/:slug"
                    element={
                      <PublicLayout>
                        <SolutionDetailPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/applications"
                    element={
                      <PublicLayout>
                        <ApplicationsPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/applications/:slug"
                    element={
                      <PublicLayout>
                        <ApplicationDetailPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/portfolio"
                    element={
                      <PublicLayout>
                        <PortfolioPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/portfolio/:slug"
                    element={
                      <PublicLayout>
                        <PortfolioDetailPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/technology"
                    element={
                      <PublicLayout>
                        <TechnologyPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/founder"
                    element={
                      <PublicLayout>
                        <FounderPage />
                      </PublicLayout>
                    }
                  />
                  <Route path="/about" element={<Navigate to="/founder" replace />} />
                  <Route
                    path="/insights"
                    element={
                      <PublicLayout>
                        <InsightsPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/insights/:slug"
                    element={
                      <PublicLayout>
                        <ArticleDetailPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/contact"
                    element={
                      <PublicLayout>
                        <ContactPage />
                      </PublicLayout>
                    }
                  />
                  <Route
                    path="/brand"
                    element={
                      <PublicLayout>
                        <BrandIdentityPage />
                      </PublicLayout>
                    }
                  />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </HashRouter>
            </AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
