import { motion } from 'motion/react';
import { ABOUT_DETAILS, PERSONAL_INFO } from '../data/portfolioData';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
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
            <p className="text-sm font-semibold text-[#1D74F5]">01. About</p>
            <h2
              id="about-heading"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Background & Engineering Perspective
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            {PERSONAL_INFO.location} · {PERSONAL_INFO.currentYear}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="rounded-2xl border border-[#E5EEF9] bg-white p-7 shadow-[0_8px_28px_-12px_rgba(15,23,42,0.07)] sm:p-9"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Narrative Introduction */}
            <div className="space-y-5 lg:col-span-7">
              {ABOUT_DETAILS.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-[66ch] text-[15px] leading-[1.75] text-slate-600"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Core Approach & Aspirations (Hairline separated) */}
            <div className="divide-y divide-[#E8F0FA] border-t border-[#E8F0FA] lg:col-span-5 lg:border-t-0">
              {ABOUT_DETAILS.focusAreas.map((area, index) => (
                <motion.div
                  key={area.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.08, ease: EASE_OUT }}
                  className={`${index === 0 ? 'pt-6 lg:pt-0' : 'pt-5'} pb-5 last:pb-0`}
                >
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {area.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {area.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
