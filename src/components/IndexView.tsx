import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { t, UI, type Lang, type Project } from '../data/projects';

interface IndexViewProps {
  projects: Project[];
  lang: Lang;
  onSelect: (project: Project) => void;
}

export function IndexView({ projects, lang, onSelect }: IndexViewProps) {
  const [hoveredId, setHoveredId] = useState<string>(projects[0]?.id ?? '');
  const previewProject = projects.find((p) => p.id === hoveredId) ?? projects[0];

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 overflow-y-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 items-start">
        <div>
          <div className="flex items-baseline justify-between pb-3 border-b border-[#DFDDD6] font-eyebrow text-[11px] uppercase tracking-[0.07em] text-[#78746C]">
            <span>
              {t(UI.index.heading, lang)} ({String(projects.length).padStart(2, '0')})
            </span>
            <span className="hidden sm:inline">{t(UI.index.colMeta, lang)}</span>
          </div>

          <ul className="divide-y divide-[#DFDDD6]">
            {projects.map((project, idx) => {
              const isHighlighted = previewProject?.id === project.id;
              return (
                <li key={project.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredId(project.id)}
                    onFocus={() => setHoveredId(project.id)}
                    onClick={() => onSelect(project)}
                    className={`w-full py-4 px-2 -mx-2 flex items-baseline justify-between gap-4 text-left transition-colors cursor-pointer ${
                      isHighlighted ? 'bg-[#FAF9F6]' : 'hover:bg-[#FAF9F6]/70'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-eyebrow text-[11px] tabular-nums shrink-0 ${
                          isHighlighted ? 'text-[#006AFF]' : 'text-[#78746C]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <span className="text-[15px] sm:text-base font-semibold tracking-[-0.02em] text-[#111110] block truncate">
                          {project.title}
                        </span>
                        <span className="font-editorial italic text-[14px] text-[#63605A] block truncate">
                          {t(project.role, lang)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0 font-eyebrow text-[11px] text-[#78746C]">
                      <span className="hidden sm:inline uppercase tracking-[0.05em]">
                        {t(project.categoryLabel, lang)}
                      </span>
                      <span className="hidden md:inline text-[#C9C6BD]" aria-hidden="true">
                        ·
                      </span>
                      <span>{t(project.location, lang)}</span>
                      <ArrowUpRight
                        className={`w-3.5 h-3.5 transition-transform ${
                          isHighlighted ? 'text-[#006AFF] translate-x-0.5 -translate-y-0.5' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Sticky desktop preview plate */}
        {previewProject ? (
          <aside className="hidden lg:block sticky top-6">
            <div
              className={`w-full aspect-[4/3] border overflow-hidden flex items-center justify-center ${
                previewProject.imagePresentation === 'contain-dark'
                  ? 'bg-[#151513] border-[#262623] p-8'
                  : previewProject.imagePresentation === 'contain-light'
                    ? 'bg-[#FAF9F6] border-[#DFDDD6] p-8'
                    : 'bg-[#EAE8E1] border-[#DFDDD6]'
              }`}
            >
              <motion.img
                key={previewProject.id}
                initial={{ opacity: 0.4, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                src={previewProject.image}
                alt={t(previewProject.imageAlt, lang)}
                className={
                  previewProject.imagePresentation.startsWith('contain')
                    ? 'w-full h-full object-contain'
                    : `w-full h-full object-cover ${
                        previewProject.imagePresentation === 'cover-top'
                          ? 'object-top'
                          : 'object-center'
                      }`
                }
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between font-eyebrow text-[11px] text-[#78746C]">
              <span className="text-[#111110] font-medium">{previewProject.title}</span>
              <span>{t(previewProject.location, lang)}</span>
            </div>
          </aside>
        ) : null}
      </div>
    </motion.section>
  );
}
