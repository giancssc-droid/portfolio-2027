import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Archive, ArrowLeft, ArrowRight, ArrowUpRight, Globe, X } from 'lucide-react';
import { t, UI, type Lang, type Project } from '../data/projects';

interface ProjectModalProps {
  project: Project | null;
  projects: Project[];
  lang: Lang;
  onClose: () => void;
  onNavigate: (project: Project) => void;
}

export function ProjectModal({
  project,
  projects,
  lang,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const currentIndex = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < projects.length - 1;

  useEffect(() => {
    if (!project) return;
    const previousActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the dialog cleanly
    const rafId = window.requestAnimationFrame(() => closeBtnRef.current?.focus());

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        onNavigate(projects[currentIndex - 1]);
      } else if (e.key === 'ArrowRight' && hasNext) {
        onNavigate(projects[currentIndex + 1]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousActive?.focus?.();
    };
  }, [currentIndex, hasNext, hasPrev, onClose, onNavigate, project, projects]);

  const isDarkPlate = project?.imagePresentation === 'contain-dark';
  const isLightPlate = project?.imagePresentation === 'contain-light';
  const gallery = project?.galleryImages;

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#111110]/70 backdrop-blur-[2px] flex items-center justify-center p-0 sm:p-5 md:p-8"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full h-full sm:h-auto sm:max-h-[92dvh] max-w-6xl bg-[#F3F2EE] border border-[#DFDDD6] shadow-[0_28px_80px_-24px_rgba(17,17,16,0.45)] flex flex-col overflow-hidden"
          >
            {/* Top bar */}
            <div className="px-5 sm:px-7 py-3.5 border-b border-[#DFDDD6] flex items-center justify-between gap-4 shrink-0 bg-[#FAF9F6]">
              <div className="min-w-0">
                <div className="font-eyebrow flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] uppercase tracking-[0.05em] text-[#535049]">
                  <span className="font-medium text-[#0055CC] tabular-nums">
                    {String(currentIndex + 1).padStart(2, '0')} /{' '}
                    {String(projects.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{t(project.categoryLabel, lang)}</span>
                  <span className="hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <span className="hidden sm:inline">{t(project.location, lang)}</span>
                  <span className="hidden md:inline" aria-hidden="true">
                    ·
                  </span>
                  <span className="hidden md:inline">{t(project.periodLabel, lang)}</span>
                </div>
                <h2
                  id="modal-project-title"
                  className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#111110] truncate mt-0.5"
                >
                  {project.title}
                </h2>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={!hasPrev}
                  onClick={() => hasPrev && onNavigate(projects[currentIndex - 1])}
                  aria-label={t(UI.gallery.prev, lang)}
                  className="inline-flex items-center justify-center w-9 h-9 border border-[#DFDDD6] bg-[#FAF9F6] text-[#111110] hover:border-[#111110] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={!hasNext}
                  onClick={() => hasNext && onNavigate(projects[currentIndex + 1])}
                  aria-label={t(UI.gallery.next, lang)}
                  className="inline-flex items-center justify-center w-9 h-9 border border-[#DFDDD6] bg-[#FAF9F6] text-[#111110] hover:border-[#111110] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label={t(UI.modal.close, lang)}
                  className="ml-0.5 inline-flex items-center justify-center w-9 h-9 bg-[#111110] text-[#FAF9F6] hover:bg-[#006AFF] cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body: 8 cols visual gallery + 4 cols case study sidebar */}
            <div className="overflow-y-auto flex-1 bg-[#F3F2EE]">
              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-full">
                <div className="lg:col-span-8 p-4 sm:p-6 lg:p-8 flex flex-col justify-center">
                  {gallery && gallery.length > 1 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                      {gallery.map((item, idx) => (
                        <figure
                          key={item.src}
                          className={`bg-[#FAF9F6] border border-[#DFDDD6] overflow-hidden ${
                            gallery.length === 3 && idx === 0 ? 'sm:col-span-2' : ''
                          }`}
                        >
                          <img
                            src={item.src}
                            alt={t(item.alt, lang)}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            className="w-full h-auto block mx-auto"
                          />
                          {item.caption ? (
                            <figcaption className="px-3.5 py-2 border-t border-[#DFDDD6] font-eyebrow text-[12px] text-[#535049]">
                              {t(item.caption, lang)}
                            </figcaption>
                          ) : null}
                        </figure>
                      ))}
                    </div>
                  ) : (
                    <figure
                      className={`w-full border overflow-hidden flex items-center justify-center ${
                        isDarkPlate
                          ? 'bg-[#151513] border-[#262623] p-8 sm:p-12'
                          : isLightPlate
                            ? 'bg-[#FAF9F6] border-[#DFDDD6] p-8 sm:p-12'
                            : 'bg-[#FAF9F6] border-[#DFDDD6]'
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={t(project.imageAlt, lang)}
                        decoding="async"
                        className={
                          isDarkPlate || isLightPlate
                            ? 'max-h-[60dvh] w-auto max-w-full object-contain'
                            : 'w-full h-auto max-h-[66dvh] object-contain block'
                        }
                      />
                    </figure>
                  )}
                </div>

                <aside className="lg:col-span-4 bg-[#FAF9F6] border-t lg:border-t-0 lg:border-l border-[#DFDDD6] p-5 sm:p-6 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div>
                      <p className="font-eyebrow text-[11.5px] uppercase tracking-[0.05em] text-[#535049]">
                        {t(UI.modal.client, lang)}
                      </p>
                      <p className="text-[15.5px] font-medium text-[#111110] mt-1">
                        {t(project.client, lang)}
                      </p>
                    </div>

                    <div>
                      <p className="font-eyebrow text-[11.5px] uppercase tracking-[0.05em] text-[#535049]">
                        {t(UI.modal.role, lang)}
                      </p>
                      <p className="font-editorial italic text-[19px] text-[#111110] mt-0.5 leading-snug">
                        {t(project.role, lang)}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#DFDDD6]">
                      <p className="font-eyebrow text-[11.5px] uppercase tracking-[0.05em] text-[#535049] mb-1.5">
                        {t(UI.modal.overview, lang)}
                      </p>
                      <p className="text-[15px] text-[#33312D] leading-[1.6]">
                        {t(project.summary, lang)}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#DFDDD6]">
                      <p className="font-eyebrow text-[11.5px] uppercase tracking-[0.05em] text-[#535049] mb-2">
                        {t(UI.modal.deliverables, lang)}
                      </p>
                      <ul className="space-y-2 text-[14.5px] text-[#33312D]">
                        {project.deliverables.map((item) => (
                          <li key={item.es} className="flex items-start gap-2.5 leading-[1.45]">
                            <span className="text-[#0055CC] font-semibold select-none">—</span>
                            <span>{t(item, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {project.externalUrl ? (
                      <div className="p-4 bg-[#F3F2EE] border border-[#DFDDD6] space-y-2.5">
                        <div className="flex items-center gap-2 text-[12px] font-medium text-[#0055CC]">
                          {project.externalKind === 'archive' ? (
                            <Archive className="w-4 h-4 shrink-0" aria-hidden="true" />
                          ) : (
                            <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                          )}
                          <span className="font-eyebrow uppercase tracking-[0.05em]">
                            {project.externalKind === 'archive'
                              ? 'Internet Archive · 2018'
                              : project.externalKind === 'live-redesigned'
                                ? t(UI.modal.liveRedesignedChip, lang)
                                : t(UI.modal.liveSiteChip, lang)}
                          </span>
                        </div>
                        {project.externalNote ? (
                          <p className="text-[13.5px] text-[#33312D] leading-relaxed">
                            {t(project.externalNote, lang)}
                          </p>
                        ) : null}
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#FAF9F6] bg-[#111110] hover:bg-[#006AFF] transition-colors"
                        >
                          <span>
                            {project.externalLabel ? t(project.externalLabel, lang) : 'Visitar'}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ) : null}
                  </div>

                  <p className="pt-4 border-t border-[#DFDDD6] font-eyebrow text-[12px] text-[#535049]">
                    {t(UI.modal.keyboardHint, lang)}
                  </p>
                </aside>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
