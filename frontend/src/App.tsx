import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { MainLayout } from '@/layouts/MainLayout';
import { Skeleton } from '@/components/common/Skeleton';

// Route-level code splitting for fast initial load
const HomePage = lazy(() => import('@/pages/HomePage').then((m) => ({ default: m.HomePage })));
const MatchesPage = lazy(() =>
  import('@/pages/MatchesPage').then((m) => ({ default: m.MatchesPage }))
);
const MatchDetailPage = lazy(() =>
  import('@/pages/MatchDetailPage').then((m) => ({ default: m.MatchDetailPage }))
);
const TeamsPage = lazy(() => import('@/pages/TeamsPage').then((m) => ({ default: m.TeamsPage })));
const TeamDetailPage = lazy(() =>
  import('@/pages/TeamDetailPage').then((m) => ({ default: m.TeamDetailPage }))
);
const PlayersPage = lazy(() =>
  import('@/pages/PlayersPage').then((m) => ({ default: m.PlayersPage }))
);
const PlayerDetailPage = lazy(() =>
  import('@/pages/PlayerDetailPage').then((m) => ({ default: m.PlayerDetailPage }))
);
const StatsPage = lazy(() => import('@/pages/StatsPage').then((m) => ({ default: m.StatsPage })));
const VideosPage = lazy(() =>
  import('@/pages/VideosPage').then((m) => ({ default: m.VideosPage }))
);
const NewsPage = lazy(() => import('@/pages/NewsPage').then((m) => ({ default: m.NewsPage })));
const NewsDetailPage = lazy(() =>
  import('@/pages/NewsDetailPage').then((m) => ({ default: m.NewsDetailPage }))
);
const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const AuthPage = lazy(() => import('@/pages/AuthPage').then((m) => ({ default: m.AuthPage })));
const ResetPasswordPage = lazy(() =>
  import('@/pages/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage }))
);

const RouteFallback: React.FC = () => (
  <div className="mx-auto min-h-[70vh] max-w-[1400px] space-y-6 px-4 pb-20 pt-32 sm:px-6 lg:px-10">
    <Skeleton className="h-4 w-36" />
    <Skeleton className="h-12 w-72" />
    <Skeleton className="h-5 w-full max-w-xl" />
    <div className="grid grid-cols-1 gap-5 pt-4 sm:grid-cols-2 lg:grid-cols-4">
      <Skeleton className="h-48 rounded-[22px]" />
      <Skeleton className="h-48 rounded-[22px]" />
      <Skeleton className="h-48 rounded-[22px]" />
      <Skeleton className="h-48 rounded-[22px]" />
    </div>
  </div>
);

export const App: React.FC = () => (
  <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/matches" element={<MatchesPage />} />
            <Route path="/matches/:matchId" element={<MatchDetailPage />} />
            <Route path="/teams" element={<TeamsPage />} />
            <Route path="/teams/:teamSlug" element={<TeamDetailPage />} />
            <Route path="/players" element={<PlayersPage />} />
            <Route path="/players/:slug" element={<PlayerDetailPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:slug" element={<NewsDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  </MotionConfig>
);

export default App;
