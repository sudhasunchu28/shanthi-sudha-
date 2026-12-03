import React from 'react';
import {
  LayoutDashboard,
  Compass,
  Map,
  BookOpen,
  FolderGit2,
  Trophy,
  Bot,
  UserCircle2,
  ArrowLeft,
  X,
} from 'lucide-react';
import type { AppView } from '../types/career';
import { useCareer } from '../context/CareerContext';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{ id: AppView; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'discover', label: 'Discover My Career', icon: Compass },
  { id: 'roadmap', label: 'My Roadmap', icon: Map },
  { id: 'learn', label: 'Learn & Upskill', icon: BookOpen },
  { id: 'projects', label: 'Project Builder', icon: FolderGit2 },
  { id: 'opportunities', label: 'Opportunities', icon: Trophy },
  { id: 'agent', label: 'AI Career Agent', icon: Bot },
  { id: 'profile', label: 'My Profile', icon: UserCircle2 },
];

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { currentView, setCurrentView, state } = useCareer();

  const handleSelect = (view: AppView) => {
    setCurrentView(view);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-[#090E1F] border-r border-slate-800/90 px-4 py-5">
      <div>
        <div className="flex items-center justify-between px-2 pb-5 border-b border-slate-800/80">
          <button
            type="button"
            onClick={() => handleSelect('landing')}
            className="font-display text-lg font-bold tracking-tight text-white hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0"
          >
            PathPilot AI
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-5 space-y-1" aria-label="Career OS Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-gradient-to-r from-indigo-600/25 to-blue-600/15 text-white border border-indigo-500/35'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100 border border-transparent'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-indigo-400' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 pt-4 border-t border-slate-800/80">
        {state && (
          <button
            type="button"
            onClick={() => handleSelect('profile')}
            className="flex w-full items-center gap-3 rounded-xl border border-slate-800 bg-[#0D1429] p-3 text-left hover:border-slate-700 transition-colors"
          >
            <img
              src={state.profile.avatarUrl}
              alt={state.profile.name}
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-lg object-cover border border-slate-700 shrink-0"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{state.profile.name}</p>
              <p className="truncate text-xs text-slate-400">{state.profile.targetCareer}</p>
            </div>
          </button>
        )}

        <button
          type="button"
          onClick={() => handleSelect('landing')}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
          Back to Overview Page
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar (260px) */}
      <aside className="hidden lg:block lg:w-[260px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {navContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full">{navContent}</div>
        </div>
      )}
    </>
  );
};
