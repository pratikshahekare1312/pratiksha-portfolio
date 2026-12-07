import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Code2,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
} from 'lucide-react';
import { CODING_PROFILES, PERSONAL_INFO, PROJECTS } from '../data/portfolioData';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  const githubProfile = CODING_PROFILES.find((p) => p.id === 'github');
  const linkedinProfile = CODING_PROFILES.find((p) => p.id === 'linkedin');
  const leetcodeProfile = CODING_PROFILES.find((p) => p.id === 'leetcode');

  const summaryItems = [
    {
      label: 'Institution',
      value: PERSONAL_INFO.collegeShort,
      sub: 'B.Tech Computer Engineering',
      Icon: GraduationCap,
    },
    {
      label: 'Academic Standing',
      value: `${PERSONAL_INFO.cgpa} / 10`,
      sub: 'Current CGPA',
      Icon: Award,
    },
    {
      label: 'Graduation Cohort',
      value: `Class of ${PERSONAL_INFO.graduationYear}`,
      sub: PERSONAL_INFO.currentYear,
      Icon: BookOpen,
    },
    {
      label: 'Featured Work',
      value: `${PROJECTS.length} Projects`,
      sub: 'AI, PWA & Web Systems',
      Icon: FolderGit2,
    },
  ];

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="pb-12 pt-8 lg:pb-16 lg:pt-12"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Soft Sky-Blue Featured Hero Card: Name & Circular Image ALWAYS side by side */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="overflow-hidden rounded-3xl border border-[#D4E4FC] bg-gradient-to-br from-[#F4F8FF] via-[#EBF3FF] to-[#D8E9FF] p-6 shadow-[0_14px_38px_-14px_rgba(29,116,245,0.18)] sm:p-9 lg:p-12"
        >
          {/* Side-by-side layout at all viewport widths */}
          <div className="flex flex-row items-center justify-between gap-4 sm:gap-8 lg:gap-12">
            {/* Left Side: Name, Title, Headline (+ desktop intro & actions) */}
            <div className="min-w-0 flex-1">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06, ease: EASE_OUT }}
                className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:mb-3 sm:text-sm"
              >
                <span className="font-semibold text-[#1D74F5]">
                  {PERSONAL_INFO.title}
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="text-slate-600">{PERSONAL_INFO.location}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: EASE_OUT }}
                className="font-display text-[clamp(1.5rem,3.8vw,3.3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-slate-900"
              >
                {PERSONAL_INFO.fullName}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18, ease: EASE_OUT }}
                className="mt-2 font-display text-sm font-semibold text-slate-700 sm:mt-3 sm:text-base lg:text-lg"
              >
                {PERSONAL_INFO.headline}
              </motion.p>

              {/* Desktop / Tablet Intro & Actions inline on the left */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24, ease: EASE_OUT }}
                className="hidden md:block"
              >
                <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.7] text-slate-600">
                  {PERSONAL_INFO.shortIntro}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    href="#projects"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1D74F5] px-6 py-2.5 text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(29,116,245,0.6)] transition-colors duration-150 hover:bg-[#1565D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0"
                  >
                    <span>View Projects</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </motion.a>

                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    href="#contact"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C9DDFB] bg-white px-5 py-2.5 text-sm font-medium text-slate-800 shadow-[0_4px_12px_-4px_rgba(15,23,42,0.06)] transition-colors duration-150 hover:border-[#9CC2FA] hover:text-[#1D74F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Contact Me</span>
                  </motion.a>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#CBE0FC] pt-5 text-sm">
                  {githubProfile && (
                    <a
                      href={githubProfile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium text-slate-600 transition-colors hover:text-[#1D74F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0"
                    >
                      <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {linkedinProfile && (
                    <a
                      href={linkedinProfile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium text-slate-600 transition-colors hover:text-[#1D74F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0"
                    >
                      <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  )}

                  {leetcodeProfile && (
                    <a
                      href={leetcodeProfile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium text-slate-600 transition-colors hover:text-[#1D74F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0"
                    >
                      <Code2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>LeetCode</span>
                    </a>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Right Side: Circular Portrait Photo with gentle float & hover scale */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT }}
              className="shrink-0"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.03 }}
                className="relative rounded-full bg-gradient-to-b from-[#60A5FA]/80 via-[#3B82F6]/65 to-[#93C5FD]/80 p-[3px] shadow-[0_18px_44px_-12px_rgba(29,116,245,0.34)]"
              >
                <div className="h-28 w-28 overflow-hidden rounded-full bg-[#DCEBFF] ring-4 ring-[#EAF3FF] sm:h-44 sm:w-44 md:h-56 md:w-56 lg:h-72 lg:w-72">
                  {!imageError ? (
                    <img
                      src={PERSONAL_INFO.profilePhoto}
                      alt={`Portrait of ${PERSONAL_INFO.fullName}`}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                      onError={() => setImageError(true)}
                      className="h-full w-full origin-[50%_28%] scale-[1.26] object-cover object-[50%_26%]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAF2FF] to-[#D6E7FF] p-4 text-center">
                      <span className="font-display text-2xl font-bold tracking-tight text-[#1D74F5] sm:text-4xl">
                        PH
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Mobile Intro & Actions neatly below the side-by-side header row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: EASE_OUT }}
            className="mt-5 md:hidden"
          >
            <p className="text-sm leading-[1.7] text-slate-600">
              {PERSONAL_INFO.shortIntro}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#1D74F5] px-5 py-2 text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(29,116,245,0.6)] transition-colors hover:bg-[#1565D8] whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#C9DDFB] bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-[#9CC2FA] hover:text-[#1D74F5] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#CBE0FC] pt-4 text-sm">
              {githubProfile && (
                <a
                  href={githubProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-[#1D74F5]"
                >
                  <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
              {linkedinProfile && (
                <a
                  href={linkedinProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-[#1D74F5]"
                >
                  <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              )}
              {leetcodeProfile && (
                <a
                  href={leetcodeProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-[#1D74F5]"
                >
                  <Code2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>LeetCode</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* 4-Card Crisp White Overview Strip below hero with staggered entrance & hover lift */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summaryItems.map(({ label, value, sub, Icon }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24 + index * 0.06, ease: EASE_OUT }}
              whileHover={{ y: -3, transition: { duration: 0.16 } }}
              className="flex items-start gap-4 rounded-2xl border border-[#E5EEF9] bg-white p-5 shadow-[0_6px_22px_-10px_rgba(15,23,42,0.08)]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1D74F5]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">{label}</p>
                <p className="mt-0.5 font-display text-lg font-bold tracking-tight text-slate-900 tabular-nums">
                  {value}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
