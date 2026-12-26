import { memo } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { t, UI, type Lang, type Project } from '../data/projects';

interface GalleryCardProps {
  project: Project;
  lang: Lang;
  displayIndex: number;
  isActive: boolean;
  onSelect: (project: Project) => void;
}

export const GalleryCard = memo(function GalleryCard({
  project,
  lang,
  displayIndex,
  isActive,
  onSelect,
}: GalleryCardProps) {
  const formatClass =
    project.format === 'web'
      ? 'gallery-card-web'
      : project.format === 'portrait'
        ? 'gallery-card-portrait'
        : 'gallery-card-square';
  const isContainLight = project.imagePresentation === 'contain-light';
  const isContainDark = project.imagePresentation === 'contain-dark';
  const isCover = !isContainLight && !isContainDark;

  const plateSurfaceClass = isContainDark
    ? 'bg-[#151513] border-[#262623]'
    : isContainLight
      ? 'bg-[#FAF9F6] border-[#DFDDD6]'
      : 'bg-[#EAE8E1] border-[#DFDDD6]';

  const imgClass = isCover
    ? `w-full h-full object-cover ${
        project.imagePresentation === 'cover-top' ? 'object-top' : 'object-center'
      } transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]`
    : 'w-full h-full object-contain p-7 sm:p-9 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]';

  const formattedNum = String(displayIndex + 1).padStart(2, '0');

  return (
    <motion.article
      data-gallery-card
      initial={false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`snap-start shrink-0 flex flex-col self-center ${formatClass}`}
    >
      {/* Uniform-height image plate — ALL cards share the exact same top & bottom edge */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`${project.title} — ${t(UI.gallery.inspect, lang)}`}
        className={`group relative w-full overflow-hidden text-left border cursor-pointer transition-[border-color,box-shadow] duration-300 gallery-plate-frame ${plateSurfaceClass} ${
          isActive
            ? 'border-[#C9C6BD] shadow-[0_14px_34px_-22px_rgba(17,17,16,0.28)]'
            : 'hover:border-[#C9C6BD]'
        }`}
      >
        <img
          src={project.image}
          alt={t(project.imageAlt, lang)}
          width={project.format === 'web' ? 900 : project.format === 'portrait' ? 800 : 1000}
          height={project.format === 'web' ? 618 : project.format === 'portrait' ? 1000 : 1000}
          draggable={false}
          loading={displayIndex < 4 ? 'eager' : 'lazy'}
          decoding={displayIndex === 0 ? 'sync' : 'async'}
          fetchPriority={displayIndex === 0 ? 'high' : 'auto'}
          className={imgClass}
        />

        {project.externalBadge ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 font-eyebrow text-[11px] uppercase tracking-[0.05em] px-2.5 py-1 bg-[#FAF9F6]/95 text-[#111110] border border-[#DFDDD6] backdrop-blur-xs"
          >
            {project.externalBadge}
          </span>
        ) : null}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 font-eyebrow text-[11px] uppercase tracking-[0.05em] px-2.5 py-1 bg-[#111110]/90 text-[#FAF9F6] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0"
        >
          {t(UI.gallery.inspect, lang)}
        </span>
      </button>

      {/* Uniform-height caption row aligned on a single horizontal baseline */}
      <div className="mt-3.5 flex items-baseline justify-between gap-4 w-full min-w-0">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="text-left min-w-0 flex-1 cursor-pointer group"
        >
          <div className="flex items-baseline gap-2.5 min-w-0">
            <span
              className={`font-eyebrow text-[12px] tabular-nums transition-colors shrink-0 ${
                isActive ? 'text-[#0055CC]' : 'text-[#535049]'
              }`}
            >
              {formattedNum}
            </span>
            <h2 className="text-[16px] sm:text-[17px] font-semibold tracking-[-0.02em] text-[#111110] group-hover:text-[#0055CC] transition-colors truncate">
              {project.title}
            </h2>
          </div>
          <p className="font-editorial italic text-[16px] leading-[1.35] text-[#3F3D38] mt-0.5 truncate pl-7">
            {t(project.role, lang)}
          </p>
        </button>

        <div className="shrink-0 text-right">
          <span className="font-eyebrow text-[11.5px] uppercase tracking-[0.04em] text-[#535049] block">
            {t(project.periodLabel, lang)}
          </span>
          {project.externalUrl ? (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="font-eyebrow text-[12px] text-[#0055CC] hover:underline inline-flex items-center gap-0.5 mt-0.5"
            >
              <span>{project.externalKind === 'archive' ? 'Wayback' : 'Live'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="font-eyebrow text-[12px] text-[#535049] block mt-0.5">
              {t(project.location, lang)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
});
