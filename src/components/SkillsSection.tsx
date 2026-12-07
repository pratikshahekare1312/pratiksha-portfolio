import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

type SkillFilter = 'all' | 'development' | 'foundations';

const FILTER_OPTIONS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'development', label: 'Languages & Web' },
  { id: 'foundations', label: 'Data, Tools & Core CS' },
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('all');

  const filteredCategories = SKILL_CATEGORIES.filter((group) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'development') {
      return ['languages', 'frontend', 'backend'].includes(group.id);
    }
    return ['databases', 'tools', 'core-cs'].includes(group.id);
  });

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-sm font-semibold text-[#1D74F5]">
              03. Technical Skills
            </p>
            <h2
              id="skills-heading"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Core Stack & CS Fundamentals
            </h2>
          </div>

          {/* Interactive segmented filter control with animated active indicator */}
          <div
            role="group"
            aria-label="Filter skill categories"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-[#DCE7F7] bg-[#EDF4FF] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  aria-pressed={isSelected}
                  className={`relative min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'text-[#1D74F5]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skillFilterActivePill"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-[0_2px_8px_-2px_rgba(29,116,245,0.2)]"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Categorized Technical Skills Grid with animated layout & filter transitions */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((group, index) => (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                  ease: EASE_OUT,
                }}
                whileHover={{ y: -3, transition: { duration: 0.16 } }}
                className="flex flex-col justify-between rounded-2xl border border-[#E5EEF9] bg-white p-6 shadow-[0_6px_22px_-10px_rgba(15,23,42,0.07)] transition-colors duration-150 hover:border-[#C7DCFB]"
              >
                <div>
                  <h3 className="font-display text-base font-semibold tracking-tight text-slate-900">
                    {group.category}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                    {group.description}
                  </p>
                </div>

                <ul className="mt-5 divide-y divide-[#EEF4FC] border-t border-[#E8F0FA]">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="py-2.5 text-sm font-medium text-slate-800 first:pt-3 last:pb-0"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
