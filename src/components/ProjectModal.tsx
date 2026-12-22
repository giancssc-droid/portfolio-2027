import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectModalProps {
  project: Project | null;
  projects: Project[];
  onClose: () => void;
  onNavigate: (project: Project) => void;
}

export function ProjectModal({ project, projects, onClose, onNavigate }: ProjectModalProps) {
  const currentIndex = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < projects.length - 1;

  useEffect(() => {
    if (!project) return;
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
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, hasNext, hasPrev, onClose, onNavigate, project, projects]);

  const isDarkPlate = project?.imagePresentation === 'contain-dark';
  const isLightPlate = project?.imagePresentation === 'contain-light';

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
          className="fixed inset-0 z-50 bg-[#111110]/55 backdrop-blur-[3px] flex items-center justify-center p-4 sm:p-6 lg:p-10"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90dvh] overflow-y-auto bg-[#FAF9F6] border border-[#DFDDD6] shadow-[0_28px_80px_-24px_rgba(17,17,16,0.45)] flex flex-col"
          >
            {/* Top bar */}
            <div className="px-5 sm:px-7 h-13 border-b border-[#DFDDD6] flex items-center justify-between gap-4 shrink-0 bg-[#F3F2EE]">
              <div className="flex items-center gap-3 font-eyebrow text-[11px] uppercase tracking-[0.07em] text-[#78746C]">
                <span className="text-[#006AFF] tabular-nums">
                  {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(projects.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.categoryLabel}</span>
                <span className="hidden sm:inline" aria-hidden="true">
                  ·
                </span>
                <span className="hidden sm:inline">{project.location}</span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={!hasPrev}
                  onClick={() => hasPrev && onNavigate(projects[currentIndex - 1])}
                  aria-label="Proyecto anterior"
                  className="w-8 h-8 inline-flex items-center justify-center text-[#111110] hover:text-[#006AFF] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={!hasNext}
                  onClick={() => hasNext && onNavigate(projects[currentIndex + 1])}
                  aria-label="Proyecto siguiente"
                  className="w-8 h-8 inline-flex items-center justify-center text-[#111110] hover:text-[#006AFF] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar vista de proyecto"
                  className="ml-1 w-8 h-8 inline-flex items-center justify-center text-[#111110] hover:text-[#006AFF] cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Artwork preview */}
            <div
              className={`w-full flex items-center justify-center border-b border-[#DFDDD6] overflow-hidden ${
                isDarkPlate
                  ? 'bg-[#151513] p-8 sm:p-12'
                  : isLightPlate
                    ? 'bg-[#FAF9F6] p-8 sm:p-12'
                    : 'bg-[#EAE8E1] p-4 sm:p-6'
              }`}
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                className="max-h-[52dvh] w-auto max-w-full object-contain shadow-[0_10px_30px_-18px_rgba(17,17,16,0.3)]"
              />
            </div>

            {/* Metadata + Description */}
            <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h2
                  id="modal-project-title"
                  className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[#111110]"
                >
                  {project.title}
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#474540]">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
                <span className="font-eyebrow text-[11px] uppercase tracking-[0.06em] text-[#78746C]">
                  {project.location}
                </span>
                {project.externalUrl ? (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#111110] text-[#FAF9F6] hover:bg-[#006AFF] transition-colors"
                  >
                    <span>{project.externalLabel ?? 'Visitar enlace'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
