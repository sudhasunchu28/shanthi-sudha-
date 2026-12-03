import React, { useMemo, useState } from 'react';
import { Bookmark, ExternalLink, Search, Trophy } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import type { OpportunityCategory } from '../types/career';

const CATEGORIES: Array<'All' | OpportunityCategory> = [
  'All',
  'Hackathons',
  'Buildathons',
  'Internships',
  'Coding Competitions',
  'Scholarships',
  'Workshops',
  'Fellowships',
];

export const OpportunitiesView: React.FC = () => {
  const { state, opportunities, toggleOpportunityBookmark } = useCareer();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | OpportunityCategory>('All');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);

  const bookmarkedIds = state?.profile.bookmarkedOpportunityIds || [];

  const filteredOpportunities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return opportunities.filter((opp) => {
      const matchesCategory =
        selectedCategory === 'All' || opp.category === selectedCategory;
      const matchesBookmark = !bookmarkedOnly || bookmarkedIds.includes(opp.id);
      const matchesSearch =
        !q ||
        opp.name.toLowerCase().includes(q) ||
        opp.organizer.toLowerCase().includes(q) ||
        opp.description.toLowerCase().includes(q) ||
        opp.category.toLowerCase().includes(q);
      return matchesCategory && matchesBookmark && matchesSearch;
    });
  }, [opportunities, selectedCategory, bookmarkedOnly, bookmarkedIds, searchQuery]);

  if (!state) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-indigo-300">
            Verified External Portals &amp; Clearly Labeled Sample Roles
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Opportunity Explorer
          </h1>
        </div>
        <span className="font-mono-num text-xs text-slate-400">
          {bookmarkedIds.length} saved bookmarks
        </span>
      </div>

      {/* Search + Bookmarks Toggle + Category Filters */}
      <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#0D1429] p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hackathons, internships, fellowships, or organizers..."
              aria-label="Search opportunities"
              className="w-full rounded-lg border border-slate-700 bg-[#080D1C] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setBookmarkedOnly((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              bookmarkedOnly
                ? 'border-indigo-500/60 bg-indigo-600/20 text-indigo-200'
                : 'border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Saved Bookmarks ({bookmarkedIds.length})
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-800 bg-[#090F21] text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {filteredOpportunities.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 p-10 text-center">
          <Trophy className="mx-auto h-9 w-9 text-slate-500" />
          <p className="mt-3 text-base font-semibold text-white">No matching opportunities</p>
          <p className="mt-1 text-sm text-slate-400">
            Try clearing your search term or switching back to &ldquo;All&rdquo; categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredOpportunities.map((opp) => {
            const bookmarked = bookmarkedIds.includes(opp.id);
            return (
              <article
                key={opp.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0D1429] p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-indigo-300">
                        {opp.category} · {opp.mode} · {opp.sourceLabel}
                      </p>
                      <h2 className="mt-1 font-display text-lg font-bold text-white">
                        {opp.name}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-400">{opp.organizer}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleOpportunityBookmark(opp.id)}
                      aria-label={bookmarked ? `Remove bookmark for ${opp.name}` : `Bookmark ${opp.name}`}
                      className={`rounded-lg border p-2 transition-colors shrink-0 ${
                        bookmarked
                          ? 'border-indigo-500/50 bg-indigo-600/20 text-indigo-300'
                          : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
                      }`}
                    >
                      <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{opp.description}</p>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <p>
                      <strong className="text-slate-200">Eligibility:</strong> {opp.eligibility}
                    </p>
                    <p>
                      <strong className="text-slate-200">Schedule / Deadline:</strong>{' '}
                      {opp.deadline}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span>Location: {opp.location}</span>
                    <a
                      href={opp.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors whitespace-nowrap shrink-0"
                    >
                      Official Registration Link
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
