import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  t,
  UI,
  type Lang,
  type Project,
  type ProjectCategory,
} from './data/projects';
import { useHorizontalGallery } from './hooks/useHorizontalGallery';
import { GalleryCard } from './components/GalleryCard';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);
const IndexView = lazy(() =>
  import('./components/IndexView').then((m) => ({ default: m.IndexView }))
);
const AboutView = lazy(() =>
  import('./components/AboutView').then((m) => ({ default: m.AboutView }))
);

type ActiveView = 'obra' | 'indice' | 'sobre-mi';
type FilterOption = 'all' | ProjectCategory;

const FILTER_IDS: FilterOption[] = ['all', 'web', 'branding', 'grafico'];

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  const param = new URLSearchParams(window.location.search).get('lang');
  return param === 'en' ? 'en' : 'es';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [view, setView] = useState<ActiveView>('obra');
  const [filter, setFilter] = useState<FilterOption>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'es'
        ? 'Gian Spinali — Diseño Web, Branding & Operaciones Digitales'
        : 'Gian Spinali — Web Design, Branding & Digital Operations';
  }, [lang]);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const counts = useMemo(
    () => ({
      all: PROJECTS.length,
      web: PROJECTS.filter((p) => p.category === 'web').length,
      branding: PROJECTS.filter((p) => p.category === 'branding').length,
      grafico: PROJECTS.filter((p) => p.category === 'grafico').length,
    }),
    []
  );

  const {
    setTrackRef,
    progressBarRef,
    activeIndex,
    isDragging,
    canPrev,
    canNext,
    scrollByStep,
    shouldSuppressClick,
  } = useHorizontalGallery({
    itemCount: filteredProjects.length,
    disabled: view !== 'obra' || selectedProject !== null,
  });

  useEffect(() => {
    if (view !== 'obra' || selectedProject !== null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollByStep(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollByStep(-1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [scrollByStep, selectedProject, view]);

  const activeProject = filteredProjects[activeIndex] ?? filteredProjects[0];

  const handleCardSelect = useCallback(
    (project: Project) => {
      if (shouldSuppressClick()) return;
      setSelectedProject(project);
    },
    [shouldSuppressClick]
  );

  const handleDirectSelect = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleBackToWork = useCallback(() => {
    setView('obra');
  }, []);

  return (
    <div className="min-h-[100dvh] bg-[#F3F2EE] text-[#111110] flex flex-col md:h-[100dvh] md:overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#F3F2EE]/95 backdrop-blur-xs border-b border-[#DFDDD6] shrink-0">
        <div className="w-full px-5 sm:px-8 lg:px-10 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={handleBackToWork}
              className="text-[15px] font-semibold tracking-[-0.025em] text-[#111110] hover:text-[#006AFF] transition-colors whitespace-nowrap cursor-pointer"
            >
              {PROFILE.name}
            </button>
            <span className="hidden xl:inline-flex items-center gap-2 font-eyebrow text-[11px] uppercase tracking-[0.06em] text-[#68645C] pl-4 border-l border-[#DFDDD6] whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#006AFF]" />
              <span>{t(PROFILE.status, lang)}</span>
            </span>
          </div>

          <nav
            aria-label={lang === 'es' ? 'Vistas del portafolio' : 'Portfolio views'}
            className="hidden md:flex items-center gap-7 text-[13px] font-medium"
          >
            {(
              [
                { id: 'obra', label: t(UI.nav.work, lang), count: counts.all },
                { id: 'indice', label: t(UI.nav.index, lang) },
                { id: 'sobre-mi', label: t(UI.nav.about, lang) },
              ] as const
            ).map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setView(item.id)}
                  className={`relative py-1 inline-flex items-baseline gap-1.5 transition-colors cursor-pointer ${
                    active ? 'text-[#111110]' : 'text-[#68645C] hover:text-[#111110]'
                  }`}
                >
                  <span>{item.label}</span>
                  {'count' in item ? (
                    <span className="font-eyebrow text-[10px] tabular-nums text-[#006AFF]">
                      {String(item.count).padStart(2, '0')}
                    </span>
                  ) : null}
                  {active ? (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-[17px] h-[1.5px] bg-[#111110]"
                    />
                  ) : null}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 sm:gap-3.5 shrink-0">
            {/* ES / EN Language Toggle */}
            <div
              className="inline-flex items-center gap-1 font-eyebrow text-[11px] uppercase tracking-[0.06em]"
              role="group"
              aria-label={lang === 'es' ? 'Cambiar idioma' : 'Switch language'}
            >
              <button
                type="button"
                aria-pressed={lang === 'es'}
                onClick={() => setLang('es')}
                className={`px-1 py-0.5 cursor-pointer transition-colors ${
                  lang === 'es'
                    ? 'text-[#111110] font-medium underline underline-offset-4 decoration-[#006AFF]'
                    : 'text-[#68645C] hover:text-[#111110]'
                }`}
              >
                ES
              </button>
              <span className="text-[#C9C6BD]" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
                className={`px-1 py-0.5 cursor-pointer transition-colors ${
                  lang === 'en'
                    ? 'text-[#111110] font-medium underline underline-offset-4 decoration-[#006AFF]'
                    : 'text-[#68645C] hover:text-[#111110]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              disabled
              title={t(UI.nav.cvDisabledTitle, lang)}
              aria-label={t(UI.nav.cvDisabledTitle, lang)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#68645C] border border-[#DFDDD6] bg-[#EAE8E1]/50 opacity-65 cursor-not-allowed whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-[#68645C]" aria-hidden="true" />
              <span>CV</span>
            </button>

            <button
              type="button"
              onClick={() => setView('sobre-mi')}
              className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-[#FAF9F6] bg-[#111110] hover:bg-[#006AFF] px-3.5 py-1.5 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{t(UI.nav.contactCta, lang)}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile sub-nav */}
        <div className="md:hidden border-t border-[#DFDDD6] px-5 h-11 flex items-center justify-between gap-4 bg-[#F3F2EE]">
          {(
            [
              { id: 'obra', label: `${t(UI.nav.work, lang)} (${counts.all})` },
              { id: 'indice', label: t(UI.nav.index, lang) },
              { id: 'sobre-mi', label: t(UI.nav.about, lang) },
            ] as const
          ).map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className={`text-xs font-medium py-2 relative cursor-pointer ${
                  active ? 'text-[#111110]' : 'text-[#68645C]'
                }`}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="mobile-nav-underline"
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#111110]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main id="contenido-principal" className="flex-1 flex flex-col min-h-0">
        <Suspense
          fallback={
            <div className="flex-1 flex items-center justify-center font-eyebrow text-xs text-[#68645C]">
              …
            </div>
          }
        >
          <AnimatePresence mode="wait">
            {view === 'obra' ? (
              <motion.div
                key="view-obra"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex-1 flex flex-col min-h-0"
              >
                {/* Intro + Filter Tabs */}
                <section className="px-5 sm:px-8 lg:px-10 pt-5 sm:pt-6 pb-2 sm:pb-3 flex flex-col lg:flex-row lg:items-end justify-between gap-4 shrink-0">
                  <h1 className="text-[1.2rem] sm:text-[1.4rem] lg:text-[1.55rem] font-medium tracking-[-0.025em] leading-[1.28] text-[#111110] max-w-[46ch] text-balance">
                    {t(PROFILE.headlineLead, lang)}{' '}
                    <span className="font-editorial italic font-normal text-[#474540]">
                      {t(PROFILE.headlineEditorial, lang)}
                    </span>
                  </h1>

                  <div
                    className="flex flex-wrap items-center gap-5 shrink-0 font-eyebrow text-[11px] uppercase tracking-[0.07em]"
                    role="tablist"
                    aria-label={lang === 'es' ? 'Filtrar proyectos' : 'Filter projects'}
                  >
                    {FILTER_IDS.map((id) => {
                      const selected = filter === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setFilter(id)}
                          className={`relative pb-1.5 inline-flex items-baseline gap-1.5 transition-colors cursor-pointer ${
                            selected ? 'text-[#111110]' : 'text-[#68645C] hover:text-[#111110]'
                          }`}
                        >
                          <span>{t(UI.filters[id], lang)}</span>
                          <span
                            className={`tabular-nums ${
                              selected ? 'text-[#006AFF]' : 'text-[#68645C]'
                            }`}
                          >
                            {String(counts[id]).padStart(2, '0')}
                          </span>
                          {selected ? (
                            <motion.span
                              layoutId="filter-underline"
                              transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                              className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#111110]"
                            />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Uniform-Height Horizontal Gallery Row */}
                <div
                  ref={setTrackRef}
                  className={`flex-1 flex items-center overflow-x-auto overscroll-x-contain no-scrollbar snap-x snap-mandatory md:snap-none scroll-pl-5 sm:scroll-pl-8 px-5 sm:px-8 lg:px-10 py-5 sm:py-6 gap-6 sm:gap-9 lg:gap-12 select-none ${
                    isDragging ? 'md:cursor-grabbing' : 'md:cursor-grab'
                  }`}
                >
                  <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project, idx) => (
                      <GalleryCard
                        key={project.id}
                        project={project}
                        lang={lang}
                        displayIndex={idx}
                        isActive={idx === activeIndex}
                        onSelect={handleCardSelect}
                      />
                    ))}
                  </AnimatePresence>

                  {/* End-of-row editorial CTA card */}
                  <aside className="snap-center shrink-0 w-[78vw] sm:w-[340px] md:w-[360px] pr-6 sm:pr-10 pl-2 sm:pl-4 flex flex-col justify-center border-l border-[#DFDDD6] self-center gallery-plate-frame">
                    <div className="space-y-4 pl-6">
                      <p className="font-eyebrow text-[11px] uppercase tracking-[0.08em] text-[#006AFF]">
                        {String(filteredProjects.length + 1).padStart(2, '0')} /{' '}
                        {t(UI.gallery.nextStepEyebrow, lang)}
                      </p>
                      <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#111110]">
                        {t(UI.gallery.nextStepTitle, lang)}
                      </h2>
                      <p className="text-sm text-[#474540] leading-relaxed">
                        {t(UI.gallery.nextStepBody, lang)}
                      </p>
                      <div className="pt-2 flex flex-col gap-2.5">
                        <button
                          type="button"
                          onClick={() => setView('sobre-mi')}
                          className="inline-flex items-center justify-between px-4 py-2.5 text-xs font-medium text-[#FAF9F6] bg-[#111110] hover:bg-[#006AFF] transition-colors cursor-pointer"
                        >
                          <span>{t(UI.gallery.nextStepCta, lang)}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled
                          title={t(UI.nav.cvDisabledTitle, lang)}
                          className="inline-flex items-center justify-between px-4 py-2.5 text-xs font-medium text-[#68645C] bg-[#EAE8E1]/50 border border-[#DFDDD6] opacity-65 cursor-not-allowed"
                        >
                          <span>{t(UI.nav.cvSoon, lang)}</span>
                          <Download className="w-4 h-4 text-[#68645C]" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </aside>
                </div>

                {/* Bottom Gallery Dock */}
                <footer className="border-t border-[#DFDDD6] bg-[#F3F2EE] px-5 sm:px-8 lg:px-10 h-12 flex items-center justify-between gap-4 shrink-0">
                  <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                    <span className="font-eyebrow text-[11px] tabular-nums text-[#111110]">
                      {String(activeIndex + 1).padStart(2, '0')}{' '}
                      <span className="text-[#68645C]">
                        / {String(filteredProjects.length).padStart(2, '0')}
                      </span>
                    </span>

                    <div className="w-20 sm:w-32 h-[1.5px] bg-[#DFDDD6] relative overflow-hidden">
                      <div
                        ref={progressBarRef}
                        className="absolute inset-0 bg-[#111110] origin-left will-change-transform"
                        style={{
                          transform: `scaleX(${(1 / Math.max(1, filteredProjects.length)).toFixed(4)})`,
                        }}
                      />
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={!canPrev}
                        onClick={() => scrollByStep(-1)}
                        aria-label={t(UI.gallery.prev, lang)}
                        className="inline-flex items-center justify-center w-8 h-8 text-[#111110] hover:text-[#006AFF] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={!canNext}
                        onClick={() => scrollByStep(1)}
                        aria-label={t(UI.gallery.next, lang)}
                        className="inline-flex items-center justify-center w-8 h-8 text-[#111110] hover:text-[#006AFF] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {activeProject ? (
                    <div className="hidden md:flex items-center gap-2 min-w-0 font-eyebrow text-[11px] text-[#68645C] truncate">
                      <span className="text-[#111110] font-medium truncate">
                        {activeProject.title}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{t(activeProject.location, lang)}</span>
                    </div>
                  ) : null}

                  <div className="flex items-center gap-4 font-eyebrow text-[11px] text-[#68645C] shrink-0">
                    <span className="hidden sm:inline">{t(UI.gallery.hint, lang)}</span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-[#111110] hover:text-[#006AFF] transition-colors hidden lg:inline"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => setView('indice')}
                      className="sm:hidden text-[#111110] underline underline-offset-4 cursor-pointer"
                    >
                      {t(UI.gallery.viewIndex, lang)}
                    </button>
                  </div>
                </footer>
              </motion.div>
            ) : view === 'indice' ? (
              <IndexView
                key="view-indice"
                projects={PROJECTS}
                lang={lang}
                onSelect={handleDirectSelect}
              />
            ) : (
              <AboutView
                key="view-sobre-mi"
                lang={lang}
                onBackToWork={handleBackToWork}
              />
            )}
          </AnimatePresence>
        </Suspense>
      </main>

      {/* Project Detail Modal */}
      {selectedProject ? (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            projects={view === 'obra' ? filteredProjects : PROJECTS}
            lang={lang}
            onClose={handleCloseModal}
            onNavigate={handleDirectSelect}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
