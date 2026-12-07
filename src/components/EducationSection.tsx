import { motion } from 'motion/react';
import { EDUCATION } from '../data/portfolioData';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mb-10"
        >
          <p className="text-sm font-semibold text-[#1D74F5]">02. Education</p>
          <h2
            id="education-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Academic Foundation
          </h2>
        </motion.div>

        <ol className="divide-y divide-[#E8F0FA] overflow-hidden rounded-2xl border border-[#E5EEF9] bg-white shadow-[0_8px_28px_-12px_rgba(15,23,42,0.07)]">
          {EDUCATION.map((item, index) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08, ease: EASE_OUT }}
              className="grid grid-cols-1 gap-4 px-6 py-6 transition-colors duration-150 hover:bg-[#FAFDFE] sm:px-8 sm:py-7 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              {/* Timeline Period */}
              <div className="md:col-span-3">
                <p className="font-mono text-sm font-medium text-slate-600 tabular-nums">
                  {item.period}
                </p>
                {item.currentStatus && (
                  <p className="mt-1 text-xs font-semibold text-[#1D74F5]">
                    {item.currentStatus}
                  </p>
                )}
              </div>

              {/* Institution & Degree */}
              <div className="md:col-span-6">
                <h3 className="font-display text-lg font-semibold tracking-tight text-slate-900">
                  {item.institution}
                </h3>
                <p className="mt-1 text-[15px] text-slate-700">{item.degree}</p>
                <p className="mt-1 text-sm text-slate-500">{item.location}</p>
              </div>

              {/* Verified Score */}
              <div className="md:col-span-3 md:text-right">
                <p className="text-xs font-medium text-slate-500">
                  {item.scoreLabel}
                </p>
                <p className="mt-0.5 font-mono text-base font-semibold text-[#1D74F5] tabular-nums">
                  {item.scoreValue}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
