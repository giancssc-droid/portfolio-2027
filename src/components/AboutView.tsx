import { motion } from 'motion/react';
import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { PROFILE, SKILLS } from '../data/projects';

export function AboutView() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 overflow-y-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-12"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Bio + Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.9fr] gap-10 lg:gap-14 pb-12 border-b border-[#DFDDD6]">
          <div className="space-y-5">
            <p className="font-eyebrow text-[11px] uppercase tracking-[0.08em] text-[#006AFF]">
              01 / SOBRE MÍ · {PROFILE.period}
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] leading-[1.2] text-[#111110]">
              {PROFILE.name}{' '}
              <span className="font-editorial italic font-normal text-[#474540]">
                — {PROFILE.location}.
              </span>
            </h1>

            <div className="space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#474540]">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <p className="font-eyebrow text-[11px] uppercase tracking-[0.08em] text-[#78746C]">
              Disciplinas &amp; herramientas
            </p>
            <ul className="divide-y divide-[#DFDDD6] border-t border-b border-[#DFDDD6]">
              {SKILLS.map((skill) => (
                <li
                  key={skill.area}
                  className="py-3.5 flex items-baseline justify-between gap-4 text-sm"
                >
                  <span className="font-medium text-[#111110]">{skill.area}</span>
                  <span className="font-eyebrow text-[12px] text-[#78746C] text-right">
                    {skill.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact block */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-eyebrow text-[11px] uppercase tracking-[0.08em] text-[#006AFF]">
              02 / CONTACTO
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#111110]">
              Hablemos
            </h2>
            <p className="text-sm sm:text-[15px] text-[#474540]">
              Disponible para nuevos proyectos de diseño gráfico, branding y desarrollo web.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#111110] text-[#FAF9F6] hover:bg-[#006AFF] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{PROFILE.email}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              disabled
              title="CV en actualización — próximamente"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#78746C] bg-[#EAE8E1]/50 border border-[#DFDDD6] opacity-65 cursor-not-allowed"
            >
              <Download className="w-3.5 h-3.5 text-[#78746C]" aria-hidden="true" />
              <span>CV — Próximamente</span>
            </button>
          </div>
        </div>

        <p className="font-eyebrow text-[11px] text-[#78746C] pt-4 border-t border-[#DFDDD6]">
          © 2026 Gian Spinali · Cumaná, Sucre, Venezuela · Proyectos 2010–2027
        </p>
      </div>
    </motion.section>
  );
}
