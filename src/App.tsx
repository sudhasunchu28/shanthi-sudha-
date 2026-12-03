import React, { useState } from 'react';
import { Menu, AlertCircle, X } from 'lucide-react';
import { CareerProvider, useCareer } from './context/CareerContext';
import { LandingPage } from './components/LandingPage';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { DiscoverView } from './components/DiscoverView';
import { RoadmapView } from './components/RoadmapView';
import { LearnView } from './components/LearnView';
import { ProjectsView } from './components/ProjectsView';
import { OpportunitiesView } from './components/OpportunitiesView';
import { AgentView } from './components/AgentView';
import { ProfileView } from './components/ProfileView';
import type { AppView } from './types/career';

const VIEW_LABELS: Record<AppView, string> = {
  landing: 'Overview',
  dashboard: 'Dashboard',
  discover: 'Discover My Career',
  roadmap: 'My Roadmap',
  learn: 'Learn & Upskill',
  projects: 'Project Builder',
  opportunities: 'Opportunities',
  agent: 'AI Career Agent',
  profile: 'My Profile',
};

const CareerWorkspace: React.FC = () => {
  const { currentView, setCurrentView, state, loading, lastError, clearError } = useCareer();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (loading && !state) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#070B19] text-slate-300">
        <div className="text-center space-y-3">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
          <p className="text-sm">Loading PathPilot AI Career OS...</p>
        </div>
      </div>
    );
  }

  if (currentView === 'landing') {
    return <LandingPage />;
  }

  return (
    <div className="flex min-h-screen bg-[#070B19] text-slate-100">
      <Sidebar mobileOpen={mobileMenuOpen} onCloseMobile={() => setMobileMenuOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Workspace Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-800/90 bg-[#070B19]/90 px-4 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-800 hover:text-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <button
                type="button"
                onClick={() => setCurrentView('dashboard')}
                className="text-slate-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Career OS
              </button>
              <span className="text-slate-600" aria-hidden="true">
                /
              </span>
              <span className="truncate font-medium text-white">{VIEW_LABELS[currentView]}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {state && (
              <span className="hidden sm:inline text-xs text-slate-400 whitespace-nowrap">
                {state.profile.name} · {state.profile.targetCareer}
              </span>
            )}
            <button
              type="button"
              onClick={() => setCurrentView('agent')}
              className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors whitespace-nowrap shrink-0"
            >
              AI Agent
            </button>
          </div>
        </header>

        {/* Global Error Banner */}
        {lastError && (
          <div className="mx-auto mt-4 w-full max-w-6xl px-4 sm:px-8">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-red-500/40 bg-red-950/30 px-4 py-3 text-sm text-red-200">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
                <span>{lastError}</span>
              </div>
              <button
                type="button"
                onClick={clearError}
                aria-label="Dismiss error"
                className="rounded p-1 text-red-300 hover:bg-red-900/40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Active Module Viewport */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-8 sm:py-8">
          {currentView === 'dashboard' && <DashboardView />}
          {currentView === 'discover' && <DiscoverView />}
          {currentView === 'roadmap' && <RoadmapView />}
          {currentView === 'learn' && <LearnView />}
          {currentView === 'projects' && <ProjectsView />}
          {currentView === 'opportunities' && <OpportunitiesView />}
          {currentView === 'agent' && <AgentView />}
          {currentView === 'profile' && <ProfileView />}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <CareerProvider>
      <CareerWorkspace />
    </CareerProvider>
  );
}
