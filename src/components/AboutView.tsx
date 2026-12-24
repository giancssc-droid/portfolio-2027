import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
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
  onBackToWork: () => void;
}

export function AboutView({ lang, onBackToWork }: AboutViewProps) {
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
      className="flex-1 overflow-y-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14"
    >
      <div className="max-w-5xl mx-auto">
        {/* Top Hero 12-col Split: Editorial Profile Left + Contact & Dossier Card Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#DFDDD6] items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-eyebrow text-[12px] uppercase tracking-[0.06em] text-[#006AFF]">
              {t(PROFILE.infoEyebrow, lang)}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.03em] leading-[1.12] text-[#111110] text-balance">
              {t(PROFILE.infoTitleLead, lang)}{' '}
              <span className="font-editorial italic font-normal text-[#111110]">
                {t(PROFILE.infoTitleItalic, lang)}
              </span>
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.68] text-[#33312D] max-w-[56ch]">
              {t(PROFILE.summary, lang)}
            </p>

            {/* 4 Clean Borderless Typographic Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4">
              {METRICS.map((metric) => (
                <div key={metric.value.es} className="space-y-1">
                  <p className="text-xl sm:text-[1.4rem] font-semibold tracking-[-0.025em] text-[#111110] tabular-nums">
                    {t(metric.value, lang)}
                  </p>
                  <p className="text-[13px] leading-[1.45] text-[#535049]">
                    {t(metric.label, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Elevated Contact & Dossier Card */}
          <aside className="lg:col-span-5 bg-[#FAF9F6] border border-[#DFDDD6] p-6 sm:p-7 space-y-5">
            <p className="font-eyebrow text-[12px] uppercase tracking-[0.06em] text-[#006AFF] inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#006AFF]" aria-hidden="true" />
              <span>{t(UI.about.contactEyebrow, lang)}</span>
            </p>

            <p className="text-[14px] sm:text-[14.5px] leading-relaxed text-[#33312D]">
              {t(UI.about.contactSub, lang)}
            </p>

            <div className="divide-y divide-[#DFDDD6] border-t border-b border-[#DFDDD6]">
              {/* Email row with Copy */}
              <div className="py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-eyebrow text-[11px] uppercase tracking-[0.05em] text-[#535049]">
                    {t(UI.about.emailLabel, lang)}
                  </p>
                  <p className="text-[15px] font-medium text-[#111110] truncate mt-0.5">
                    {PROFILE.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-[#111110] bg-[#F3F2EE] border border-[#DFDDD6] hover:border-[#111110] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#006AFF]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#535049]" aria-hidden="true" />
                  )}
                  <span>{copied ? t(UI.about.copied, lang) : t(UI.about.copy, lang)}</span>
                </button>
              </div>

              {/* Phone / WhatsApp row */}
              <div className="py-3.5">
                <p className="font-eyebrow text-[11px] uppercase tracking-[0.05em] text-[#535049]">
                  {t(UI.about.phoneLabel, lang)}
                </p>
                <p className="text-[15px] font-medium text-[#111110] tabular-nums mt-0.5">
                  {PROFILE.phoneDisplay}
                </p>
              </div>

              {/* Location row */}
              <div className="py-3.5">
                <p className="font-eyebrow text-[11px] uppercase tracking-[0.05em] text-[#535049]">
                  {t(UI.about.locationLabel, lang)}
                </p>
                <p className="text-[15px] font-medium text-[#111110] mt-0.5">
                  {t(PROFILE.location, lang)}
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-1">
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`https://wa.me/${PROFILE.phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-[13px] font-medium text-white bg-[#006AFF] hover:bg-[#0057d6] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t(UI.about.whatsappBtn, lang)}</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-[13px] font-medium text-[#FAF9F6] bg-[#111110] hover:bg-[#006AFF] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{t(UI.about.emailBtn, lang)}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Trajectory — Sticky Left Header + Education | Right Experience Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 py-14 border-b border-[#DFDDD6]">
          <div className="lg:col-span-4 lg:sticky lg:top-8 self-start space-y-6">
            <div className="space-y-2.5">
              <p className="font-eyebrow text-[12px] uppercase tracking-[0.06em] text-[#006AFF]">
                {t(UI.about.expEyebrow, lang)}
              </p>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-[1.2] text-[#111110]">
                {t(UI.about.expTitle, lang)}
              </h2>
              <p className="text-[14.5px] leading-relaxed text-[#33312D]">
                {t(UI.about.expSub, lang)}
              </p>
            </div>

            <div className="pt-6 border-t border-[#DFDDD6] space-y-2">
              <p className="font-eyebrow text-[11.5px] uppercase tracking-[0.05em] text-[#535049]">
                {t(UI.about.education, lang)}
              </p>
              {EDUCATION.map((edu) => (
                <div key={edu.institution} className="space-y-0.5">
                  <p className="font-eyebrow text-[12px] text-[#006AFF] tabular-nums">
                    {edu.period}
                  </p>
                  <p className="text-[15px] font-semibold text-[#111110]">{t(edu.degree, lang)}</p>
                  <p className="text-[13.5px] text-[#535049]">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#DFDDD6]">
              {EXPERIENCE.map((item, idx) => (
                <article
                  key={item.id}
                  className={idx === 0 ? 'pb-8 space-y-3' : 'py-8 space-y-3'}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-eyebrow text-[12px] text-[#006AFF] tabular-nums">
                      {t(item.period, lang)}
                    </span>
                    <span className="font-eyebrow text-[12px] text-[#535049]">
                      {t(item.location, lang)}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#111110]">
                      {item.organization}
                    </h3>
                    <p className="font-editorial italic text-[19px] text-[#33312D] leading-snug">
                      {t(item.role, lang)}
                    </p>
                  </div>

                  <p className="text-[15px] text-[#33312D] leading-[1.62]">
                    {t(item.summary, lang)}
                  </p>

                  <ul className="space-y-2 pt-1 text-[15px] text-[#33312D]">
                    {item.highlights.map((hl) => (
                      <li key={hl.es} className="flex items-start gap-2.5 leading-[1.5]">
                        <span className="text-[#006AFF] font-semibold select-none">—</span>
                        <span>{t(hl, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Additional clients inline editorial line */}
            <div className="pt-7 border-t border-[#DFDDD6] space-y-2">
              <p className="font-eyebrow text-[11.5px] uppercase tracking-[0.05em] text-[#535049]">
                {t(UI.about.additionalClients, lang)}
              </p>
              <p className="text-[14.5px] leading-relaxed text-[#33312D]">
                {ADDITIONAL_CLIENTS.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* 3 Borderless Editorial Skill Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-14 border-b border-[#DFDDD6]">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="space-y-3.5">
              <p className="font-eyebrow text-[12px] text-[#006AFF] tabular-nums">{group.num}</p>
              <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[#111110]">
                {t(group.title, lang)}
              </h3>
              <ul className="space-y-2.5 text-[14.5px] text-[#33312D]">
                {group.items.map((item) => (
                  <li key={item.es} className="flex items-start gap-2 leading-[1.45]">
                    <span className="text-[#535049] select-none">—</span>
                    <span>{t(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 3-Column Languages Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-10 border-b border-[#DFDDD6]">
          <div className="space-y-1">
            <p className="font-eyebrow text-[11.5px] uppercase tracking-[0.05em] text-[#535049]">
              {t(UI.about.languagesTitle, lang)}
            </p>
          </div>
          {LANGUAGES.map((l) => (
            <div key={l.name.es} className="space-y-1">
              <p className="text-[15.5px] font-semibold text-[#111110]">{t(l.name, lang)}</p>
              <p className="text-[14px] leading-relaxed text-[#535049]">{t(l.detail, lang)}</p>
            </div>
          ))}
        </div>

        {/* Bottom Footer Row */}
        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 font-eyebrow text-[12px] text-[#535049]">
          <span>{t(UI.about.footerCredit, lang)}</span>
          <button
            type="button"
            onClick={onBackToWork}
            className="text-[#111110] hover:text-[#006AFF] transition-colors cursor-pointer"
          >
            {t(UI.about.backToGallery, lang)}
          </button>
        </div>
      </div>
    </motion.section>
  );
}
