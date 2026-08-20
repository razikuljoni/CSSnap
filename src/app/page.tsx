'use client';

import { useState, useMemo, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { EffectCard } from '@/components/css-effects/EffectCard';
import { ThemeToggle } from '@/components/theme-toggle';
import { cssEffects, categories } from '@/lib/css-effects-data';

function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 lg:py-28">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="hero-blob-1 absolute top-0 left-1/4 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl" />
        <div className="hero-blob-2 absolute bottom-0 right-1/4 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl" />
        <div className="hero-blob-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-100/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
        <div className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 ping-dot"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 solid-dot"></span>
          </span>
          Open Source & Free
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
          <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">
            CSSnap
          </span>
          <br />
          Beautiful CSS Effects
          <br />
          Ready to Copy
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          A curated collection of {cssEffects.length}+ production-ready CSS effects with
          live previews and one-click copy. Streamline your design workflow and
          ensure consistency across platforms.
        </p>

        <div className="flex items-center justify-center gap-6 pt-4">
          <Stat number={`${cssEffects.length}+`} label="CSS Effects" />
          <div className="w-px h-10 bg-border" />
          <Stat number={String(categories.length - 1)} label="Categories" />
          <div className="w-px h-10 bg-border" />
          <Stat number="100%" label="Copy & Paste" />
        </div>
      </div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-2xl md:text-3xl font-bold text-foreground">{number}</div>
      <div className="text-xs md:text-sm text-muted-foreground mt-0.5">{label}</div>
    </div>
  );
}

function SearchAndFilter({
  search,
  setSearch,
  activeCategory,
  setActiveCategory,
}: {
  search: string;
  setSearch: (v: string) => void;
  activeCategory: string;
  setActiveCategory: (v: string) => void;
}) {
  return (
    <section className="sticky top-0 z-30 sticky-header bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        <div className="flex items-center gap-3">
          {/* Search bar */}
          <div className="relative flex-1 max-w-xl">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <Input
              placeholder="Search effects by name, tag, or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-11 bg-muted/50 border-border/50 focus:bg-background transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          {/* Dark mode toggle */}
          <ThemeToggle />
        </div>

        {/* Category filters */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? 'default' : 'outline'}
              size="sm"
              className={`shrink-0 gap-1.5 transition-all ${
                activeCategory === cat.id
                  ? 'shadow-sm'
                  : 'hover:bg-muted'
              }`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span className="text-sm">{cat.icon}</span>
              <span className="text-xs md:text-sm whitespace-nowrap">{cat.name}</span>
              {cat.id !== 'all' && (
                <span className="text-[10px] opacity-60">
                  ({cssEffects.filter((e) => e.category === cat.id).length})
                </span>
              )}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}

function EffectsGrid({ effects }: { effects: typeof cssEffects }) {
  if (effects.length === 0) {
    return (
      <div className="text-center py-20 space-y-3">
        <div className="text-5xl mb-4 opacity-30">search</div>
        <h3 className="text-lg font-medium text-foreground">No effects found</h3>
        <p className="text-sm text-muted-foreground">
          Try adjusting your search terms or browse a different category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {effects.map((effect) => (
        <EffectCard key={effect.id} effect={effect} />
      ))}
    </div>
  );
}

export default function Home() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredEffects = useMemo(() => {
    let results = cssEffects;

    if (activeCategory !== 'all') {
      results = results.filter((e) => e.category === activeCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      results = results.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return results;
  }, [search, activeCategory]);

  const activeCategoryInfo = categories.find((c) => c.id === activeCategory);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <HeroSection />

      {/* Search and Filter */}
      <SearchAndFilter
        search={search}
        setSearch={setSearch}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 md:py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">
              {activeCategoryInfo?.icon} {activeCategoryInfo?.name ?? 'All Effects'}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {activeCategoryInfo?.description} · {filteredEffects.length} effect{filteredEffects.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        <EffectsGrid effects={filteredEffects} />
      </main>

      {/* Footer */}
      <footer className="site-footer mt-auto border-t border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <h3 className="font-bold text-lg text-foreground mb-2">
                CSSnap
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Snap up beautiful CSS effects instantly. A curated collection of
                production-ready, copy-paste ready CSS snippets for modern web
                development.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-sm text-foreground mb-3 uppercase tracking-wider">
                Categories
              </h4>
              <ul className="space-y-2">
                {categories
                  .filter((c) => c.id !== 'all')
                  .slice(0, 5)
                  .map((cat) => (
                    <li key={cat.id}>
                      <button
                        onClick={() => {
                          setActiveCategory(cat.id);
                          window.scrollTo({ top: 400, behavior: 'smooth' });
                        }}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {cat.icon} {cat.name}
                      </button>
                    </li>
                  ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-sm text-foreground mb-3 uppercase tracking-wider">
                Quick Start
              </h4>
              <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                <li>Browse or search for an effect</li>
                <li>Click to view the full demo</li>
                <li>Copy the CSS code with one click</li>
                <li>Paste into your project</li>
              </ol>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              CSSnap — Built for developers. Open source and free to use.
            </p>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="text-xs gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                All effects tested
              </Badge>
              <Badge variant="outline" className="text-xs gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                Copy & paste ready
              </Badge>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
