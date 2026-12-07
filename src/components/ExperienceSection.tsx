import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, ExternalLink, Eye, X } from 'lucide-react';
import { EXPERIENCES, type ExperienceItem } from '../data/portfolioData';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function ExperienceSection() {
  const [activeCertificate, setActiveCertificate] = useState<ExperienceItem | null>(
    null
  );

  useEffect(() => {
    if (!activeCertificate) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCertificate(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCertificate]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mb-10 flex flex-col gap-2 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-sm font-semibold text-[#1D74F5]">
              05. Experience & Certifications
            </p>
            <h2
              id="experience-heading"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Leadership, Outreach & Credentials
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Campus responsibilities and STEM mentorship
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EXPERIENCES.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1, ease: EASE_OUT }}
              whileHover={{ y: -3, transition: { duration: 0.16 } }}
              className="flex flex-col justify-between rounded-2xl border border-[#E5EEF9] bg-white p-6 shadow-[0_6px_22px_-10px_rgba(15,23,42,0.07)] transition-colors duration-150 hover:border-[#C7DCFB] sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#1D74F5]">
                    {item.type}
                  </p>
                  {item.period && (
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {item.period}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-900">
                  {item.role}
                </h3>

                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {item.organization}
                </p>

                {item.subtitle && (
                  <p className="mt-1 text-xs text-slate-500">{item.subtitle}</p>
                )}

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              {item.credential && (
                <div className="mt-6 border-t border-[#E8F0FA] pt-4">
                  {item.certificateUrl ? (
                    <button
                      type="button"
                      onClick={() => setActiveCertificate(item)}
                      className="group flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border border-[#DCE7F7] bg-[#F6F9FE] px-3.5 py-2.5 text-left transition-colors duration-150 hover:border-[#9CC2FA] hover:bg-[#EAF2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D74F5]"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1D74F5] transition-colors group-hover:bg-white">
                          <Award className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="truncate text-xs font-semibold text-slate-800 group-hover:text-[#1D74F5]">
                          {item.credential}
                        </span>
                      </span>

                      <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#1D74F5] whitespace-nowrap">
                        <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>View Certificate</span>
                      </span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1D74F5]">
                        <Award className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>{item.credential}</span>
                    </div>
                  )}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>

      {/* Original Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCertificate && activeCertificate.certificateUrl && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setActiveCertificate(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#DCE7F7] bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#E5EEF9] px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <h3
                    id="certificate-modal-title"
                    className="truncate font-display text-base font-bold text-slate-900"
                  >
                    {activeCertificate.certificateTitle || activeCertificate.credential}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-slate-500">
                    {activeCertificate.subtitle}
                    {activeCertificate.period ? ` · ${activeCertificate.period}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeCertificate.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D4E2F7] bg-[#F6F9FE] px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-[#EAF2FF] hover:text-[#1D74F5] whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="hidden sm:inline">Open Original</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveCertificate(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F8FF] text-slate-500 transition-colors hover:bg-[#EAF2FF] hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#1D74F5]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="overflow-auto bg-[#F6F9FE] p-4 sm:p-6">
                <img
                  src={activeCertificate.certificateUrl}
                  alt={
                    activeCertificate.certificateTitle ||
                    `${activeCertificate.credential} certificate`
                  }
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[72vh] w-auto rounded-2xl border border-[#DCE7F7] bg-white object-contain shadow-[0_12px_32px_-12px_rgba(15,23,42,0.14)]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
