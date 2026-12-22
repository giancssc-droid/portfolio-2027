import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import {
  ADDITIONAL_CLIENTS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  METRICS,
  PROFILE,
  SKILL_GROUPS,
  t,
  UI,
  type Lang,
} from '../data/projects';

interface AboutViewProps {
  lang: Lang;
}

export function AboutView({ lang }: AboutViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 overflow-y-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-12"
    >
      <div className="max-w-5xl mx-auto space-y-14">
        {/* 01 / Profile + Metrics */}
        <div className="space-y-8 pb-12 border-b border-[#DFDDD6]">
          <div className="space-y-4 max-w-3xl">
            <p className="font-eyebrow text-[11px] uppercase tracking-[0.08em] text-[#006AFF]">
              {t(UI.about.profileEyebrow, lang)} · {t(PROFILE.location, lang)}
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-[2rem] font-semibold tracking-[-0.025em] leading-[1.2] text-[#111110]">
              {t(PROFILE.headlineLead, lang)}{' '}
              <span className="font-editorial italic font-normal text-[#474540]">
                {t(PROFILE.headlineEditorial, lang)}
              </span>
            </h1>
            <p className="text-[15px] sm:text-base leading-[1.7] text-[#474540]">
              {t(PROFILE.summary, lang)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#DFDDD6] border border-[#DFDDD6]">
            {METRICS.map((metric) => (
              <div key={metric.value.es} className="bg-[#FAF9F6] p-5 space-y-1.5">
                <p className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[#111110] tabular-nums">
                  {t(metric.value, lang)}
                </p>
                <p className="text-xs leading-relaxed text-[#63605A]">{t(metric.label, lang)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 02 / Trajectory (sym.team CRM + Qwerty + TECH4Web) */}
        <div className="space-y-8 pb-12 border-b border-[#DFDDD6]">
          <div className="space-y-2 max-w-2xl">
            <p className="font-eyebrow text-[11px] uppercase tracking-[0.08em] text-[#006AFF]">
              {t(UI.about.expEyebrow, lang)}
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[#111110]">
              {t(UI.about.expTitle, lang)}
            </h2>
            <p className="text-sm text-[#474540] leading-relaxed">
              {t(UI.about.expSub, lang)}
            </p>
          </div>

          <div className="divide-y divide-[#DFDDD6] border-t border-b border-[#DFDDD6]">
            {EXPERIENCE.map((item) => (
              <article
                key={item.id}
                className="py-7 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4 lg:gap-8"
              >
                <div className="space-y-1">
                  <p className="font-eyebrow text-[11px] uppercase tracking-[0.06em] text-[#006AFF] tabular-nums">
                    {t(item.period, lang)}
                  </p>
                  <p className="text-sm font-semibold text-[#111110]">{item.organization}</p>
                  <p className="font-eyebrow text-[11px] text-[#78746C]">
                    {t(item.location, lang)}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-base sm:text-[17px] font-semibold tracking-[-0.02em] text-[#111110]">
                    {t(item.role, lang)}
                  </h3>
                  <p className="text-sm text-[#474540] leading-relaxed">
                    {t(item.summary, lang)}
                  </p>
                  <ul className="space-y-1.5 pt-1 text-sm text-[#474540]">
                    {item.highlights.map((hl) => (
                      <li key={hl.es} className="flex items-start gap-2.5 leading-snug">
                        <span className="text-[#006AFF] font-semibold select-none">—</span>
                        <span>{t(hl, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Education + Additional clients */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
            <div className="space-y-3">
              <p className="font-eyebrow text-[11px] uppercase tracking-[0.07em] text-[#78746C]">
                {t(UI.about.education, lang)}
              </p>
              {EDUCATION.map((edu) => (
                <div
                  key={edu.institution}
                  className="p-4 bg-[#FAF9F6] border border-[#DFDDD6] flex items-baseline justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#111110]">{t(edu.degree, lang)}</p>
                    <p className="text-xs text-[#63605A] mt-0.5">{edu.institution}</p>
                  </div>
                  <span className="font-eyebrow text-[11px] text-[#78746C] tabular-nums shrink-0">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <p className="font-eyebrow text-[11px] uppercase tracking-[0.07em] text-[#78746C]">
                {t(UI.about.additionalClients, lang)}
              </p>
              <div className="flex flex-wrap gap-2">
                {ADDITIONAL_CLIENTS.map((client) => (
                  <span
                    key={client}
                    className="font-eyebrow text-[11px] px-2.5 py-1 bg-[#FAF9F6] border border-[#DFDDD6] text-[#474540]"
                  >
                    {client}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 03 / Skills (3 pillars including CRM & IA) + Languages */}
        <div className="space-y-8 pb-12 border-b border-[#DFDDD6]">
          <p className="font-eyebrow text-[11px] uppercase tracking-[0.08em] text-[#006AFF]">
            {t(UI.about.skillsEyebrow, lang)}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="bg-[#FAF9F6] border border-[#DFDDD6] p-5 space-y-3.5"
              >
                <h3 className="text-sm font-semibold tracking-[-0.015em] text-[#111110] pb-2.5 border-b border-[#DFDDD6]">
                  {t(group.title, lang)}
                </h3>
                <ul className="space-y-2 text-sm text-[#474540]">
                  {group.items.map((item) => (
                    <li key={item.es} className="flex items-start gap-2 leading-snug">
                      <span className="text-[#006AFF] select-none">·</span>
                      <span>{t(item, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-[#FAF9F6] border border-[#DFDDD6] p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h3 className="text-sm font-semibold text-[#111110]">
                {t(UI.about.languagesTitle, lang)}
              </h3>
              <p className="text-xs text-[#78746C]">{t(UI.about.languagesSub, lang)}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-[#DFDDD6]">
              {LANGUAGES.map((l) => (
                <div key={l.name.es} className="space-y-0.5">
                  <p className="text-sm font-medium text-[#111110]">{t(l.name, lang)}</p>
                  <p className="text-xs text-[#63605A] leading-relaxed">{t(l.detail, lang)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 04 / Contact */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="font-eyebrow text-[11px] uppercase tracking-[0.08em] text-[#006AFF]">
              {t(UI.about.contactEyebrow, lang)}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#111110]">
              {t(UI.about.contactTitle, lang)}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#474540] leading-relaxed">
              {t(UI.about.contactSub, lang)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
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
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-[#111110] bg-[#FAF9F6] border border-[#C9C6BD] hover:border-[#111110] transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#006AFF]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#78746C]" aria-hidden="true" />
              )}
              <span>{copied ? t(UI.about.copied, lang) : t(UI.about.copy, lang)}</span>
            </button>

            <button
              type="button"
              disabled
              title={t(UI.nav.cvDisabledTitle, lang)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#78746C] bg-[#EAE8E1]/50 border border-[#DFDDD6] opacity-65 cursor-not-allowed"
            >
              <Download className="w-3.5 h-3.5 text-[#78746C]" aria-hidden="true" />
              <span>{t(UI.nav.cvSoon, lang)}</span>
            </button>
          </div>
        </div>

        <p className="font-eyebrow text-[11px] text-[#78746C] pt-4 border-t border-[#DFDDD6]">
          {t(UI.about.footerNote, lang)}
        </p>
      </div>
    </motion.section>
  );
}
