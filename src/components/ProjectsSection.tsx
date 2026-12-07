import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Compass,
  ExternalLink,
  FileText,
  Github,
  Layers,
  MapPin,
  Mic,
  PenTool,
  Receipt,
  ShieldAlert,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function ProjectPreviewVisual({ project }: { project: ProjectItem }) {
  if (project.screenshotUrl) {
    return (
      <img
        src={project.screenshotUrl}
        alt={`${project.title} preview`}
        referrerPolicy="no-referrer"
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  if (project.id === 'storybuddy-ai') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#F4F8FF] via-[#EBF3FF] to-[#DCEBFF] p-3 lg:p-4">
        <div className="flex items-center justify-between gap-2 border-b border-[#CFE2FC] pb-2">
          <div className="flex min-w-0 items-center gap-1.5 text-[10px] font-semibold text-slate-800 lg:text-[11px]">
            <PenTool className="h-3 w-3 shrink-0 text-[#1D74F5] lg:h-3.5 lg:w-3.5" aria-hidden="true" />
            <span className="truncate">StoryBuddy AI</span>
          </div>
          <span className="shrink-0 font-mono text-[9px] font-medium text-[#1D74F5] lg:text-[10px]">
            EN · हिन्दी · मराठी
          </span>
        </div>

        <div className="my-auto grid grid-cols-12 gap-2 pt-2.5">
          <div className="col-span-7 min-w-0 rounded-lg border border-[#D4E4FC] bg-white p-2.5 shadow-[0_4px_14px_-6px_rgba(29,116,245,0.16)] lg:rounded-xl">
            <p className="truncate text-[9px] font-semibold text-[#1D74F5] lg:text-[10px]">
              Writing Wizard
            </p>
            <p className="mt-0.5 truncate text-[10px] font-semibold text-slate-800 lg:text-[11px]">
              Story & Essay Flow
            </p>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-[#E8F1FF]" />
              <div className="h-1.5 w-5/6 rounded-full bg-[#DCEBFF]" />
              <div className="h-1.5 w-2/3 rounded-full bg-[#EAF2FF]" />
            </div>
          </div>

          <div className="col-span-5 flex min-w-0 flex-col justify-between gap-1.5">
            <div className="rounded-lg border border-[#D4E4FC] bg-white/95 p-2 lg:rounded-xl">
              <div className="flex items-center gap-1 text-[9px] font-semibold text-slate-800 lg:text-[10px]">
                <Mic className="h-3 w-3 shrink-0 text-[#1D74F5]" aria-hidden="true" />
                <span className="truncate">Voice Input</span>
              </div>
              <p className="mt-0.5 truncate text-[9px] text-slate-500">
                Web Speech
              </p>
            </div>
            <div className="rounded-lg border border-[#C9DDFB] bg-[#1D74F5] p-2 text-white lg:rounded-xl">
              <p className="truncate text-[9px] font-semibold lg:text-[10px]">
                Gemini AI
              </p>
              <p className="mt-0.5 truncate text-[9px] text-blue-100">
                Smart prompts
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'warimitra-warios') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#F4F8FF] via-[#EBF3FF] to-[#DCEBFF] p-3 lg:p-4">
        <div className="flex items-center justify-between gap-2 border-b border-[#CFE2FC] pb-2">
          <div className="flex min-w-0 items-center gap-1.5 text-[10px] font-semibold text-slate-800 lg:text-[11px]">
            <ShieldAlert className="h-3 w-3 shrink-0 text-[#1D74F5] lg:h-3.5 lg:w-3.5" aria-hidden="true" />
            <span className="truncate">WariMitra × WariOS</span>
          </div>
          <span className="shrink-0 font-mono text-[9px] font-medium text-[#1D74F5] lg:text-[10px]">
            PWA · Offline
          </span>
        </div>

        <div className="my-auto grid grid-cols-12 gap-2 pt-2.5">
          <div className="col-span-7 min-w-0 rounded-lg border border-[#D4E4FC] bg-white p-2.5 shadow-[0_4px_14px_-6px_rgba(29,116,245,0.16)] lg:rounded-xl">
            <div className="flex items-center justify-between gap-1 text-[9px] font-semibold text-slate-800 lg:text-[10px]">
              <span className="inline-flex min-w-0 items-center gap-1 text-[#1D74F5]">
                <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate">Live Map</span>
              </span>
              <span className="shrink-0 font-mono text-[8px] text-slate-400">
                Leaflet
              </span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1 rounded-md bg-[#F4F8FF] p-1.5">
              <div className="h-7 rounded border border-[#DCE8FA] bg-white" />
              <div className="flex h-7 items-center justify-center rounded border border-[#BFD7FA] bg-[#EAF2FF]">
                <MapPin className="h-3 w-3 text-[#1D74F5]" aria-hidden="true" />
              </div>
              <div className="h-7 rounded border border-[#DCE8FA] bg-white" />
            </div>
          </div>

          <div className="col-span-5 flex min-w-0 flex-col justify-between gap-1.5">
            <div className="rounded-lg border border-[#C9DDFB] bg-[#1D74F5] p-2 text-white lg:rounded-xl">
              <p className="truncate text-[9px] font-semibold lg:text-[10px]">
                SOS Alerts
              </p>
              <p className="mt-0.5 truncate text-[9px] text-blue-100">
                Live dispatch
              </p>
            </div>
            <div className="rounded-lg border border-[#D4E4FC] bg-white/95 p-2 lg:rounded-xl">
              <p className="truncate text-[9px] font-semibold text-slate-800 lg:text-[10px]">
                Auto-Sync
              </p>
              <p className="mt-0.5 truncate text-[9px] text-slate-500">
                Supabase AI
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#F4F8FF] via-[#EBF3FF] to-[#DCEBFF] p-3 lg:p-4">
      <div className="flex items-center justify-between gap-2 border-b border-[#CFE2FC] pb-2">
        <div className="flex min-w-0 items-center gap-1.5 text-[10px] font-semibold text-slate-800 lg:text-[11px]">
          <Compass className="h-3 w-3 shrink-0 text-[#1D74F5] lg:h-3.5 lg:w-3.5" aria-hidden="true" />
          <span className="truncate">TripSorted</span>
        </div>
        <span className="shrink-0 font-mono text-[9px] font-medium text-[#1D74F5] lg:text-[10px]">
          AI · OSM
        </span>
      </div>

      <div className="my-auto grid grid-cols-12 gap-2 pt-2.5">
        <div className="col-span-7 min-w-0 rounded-lg border border-[#D4E4FC] bg-white p-2.5 shadow-[0_4px_14px_-6px_rgba(29,116,245,0.16)] lg:rounded-xl">
          <p className="truncate text-[9px] font-semibold text-[#1D74F5] lg:text-[10px]">
            Day Itinerary
          </p>
          <p className="mt-0.5 truncate text-[10px] font-semibold text-slate-800 lg:text-[11px]">
            Places & Polls
          </p>
          <div className="mt-2 flex items-center gap-1 text-[9px] text-slate-500">
            <MapPin className="h-3 w-3 shrink-0 text-[#1D74F5]" aria-hidden="true" />
            <span className="truncate">Overpass POIs</span>
          </div>
        </div>

        <div className="col-span-5 flex min-w-0 flex-col justify-between gap-1.5">
          <div className="rounded-lg border border-[#D4E4FC] bg-white/95 p-2 lg:rounded-xl">
            <div className="flex items-center gap-1 text-[9px] font-semibold text-slate-800 lg:text-[10px]">
              <Receipt className="h-3 w-3 shrink-0 text-[#1D74F5]" aria-hidden="true" />
              <span className="truncate">Expenses</span>
            </div>
            <p className="mt-0.5 truncate text-[9px] text-slate-500">
              Split & settle
            </p>
          </div>
          <div className="rounded-lg border border-[#C9DDFB] bg-[#1D74F5] p-2 text-white lg:rounded-xl">
            <div className="flex items-center gap-1 text-[9px] font-semibold lg:text-[10px]">
              <FileText className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="truncate">PDF Export</span>
            </div>
            <p className="mt-0.5 truncate text-[9px] text-blue-100">
              jsPDF plans
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Centered Header matching reference layout */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mb-10 text-center lg:mb-12"
        >
          <p className="text-sm font-semibold text-[#1D74F5]">04. Projects</p>
          <h2
            id="projects-heading"
            className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Projects
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-3.5 h-1 w-10 rounded-full bg-[#1D74F5]"
          />
        </motion.div>

        {/* Single Horizontal Line: 3 equal columns side-by-side on md+ (768px+), smooth horizontal scroll row on mobile */}
        <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-3 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:gap-6">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: EASE_OUT,
              }}
              whileHover={{ y: -5, transition: { duration: 0.18 } }}
              className="group flex w-[276px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EEF9] bg-white shadow-[0_8px_28px_-12px_rgba(15,23,42,0.08)] transition-colors duration-200 hover:border-[#BFD7FA] sm:w-[300px] md:w-auto md:min-w-0"
            >
              <div className="flex flex-1 flex-col">
                {/* Top 16:10 Preview Banner */}
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E3EEFC]">
                  <ProjectPreviewVisual project={project} />
                </div>

                {/* Card Content — compactly scaled to fit 3 across cleanly */}
                <div className="flex flex-1 flex-col p-4 lg:p-5">
                  <h3 className="font-display text-base font-bold tracking-tight text-slate-900 lg:text-lg">
                    {project.title}
                  </h3>

                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 lg:text-sm">
                    {project.summary}
                  </p>

                  {/* Concise Tech Stack Line (clean unboxed text) */}
                  <p className="mt-4 font-mono text-[11px] leading-5 text-[#1D74F5] lg:text-xs">
                    {project.cardTechnologies.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Bottom Divider + Dual Action Buttons */}
              <div className="border-t border-[#E8F0FA] px-4 py-3.5 lg:px-5 lg:py-4">
                <div className="flex items-center gap-2.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#D4E2F7] bg-[#F8FBFF] px-2.5 py-2 text-xs font-semibold text-slate-800 transition-colors duration-150 hover:border-[#9CC2FA] hover:bg-[#EAF2FF] hover:text-[#1D74F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0 lg:min-h-[40px] lg:px-3"
                    >
                      <Github className="h-3.5 w-3.5 shrink-0 lg:h-4 lg:w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1D74F5] px-2.5 py-2 text-xs font-semibold text-white shadow-[0_6px_16px_-6px_rgba(29,116,245,0.55)] transition-colors duration-150 hover:bg-[#1565D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0 lg:min-h-[40px] lg:px-3"
                    >
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 lg:h-4 lg:w-4" aria-hidden="true" />
                      <span>Demo</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1D74F5] px-2.5 py-2 text-xs font-semibold text-white shadow-[0_6px_16px_-6px_rgba(29,116,245,0.55)] transition-colors duration-150 hover:bg-[#1565D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0 lg:min-h-[40px] lg:px-3"
                    >
                      <Layers className="h-3.5 w-3.5 shrink-0 lg:h-4 lg:w-4" aria-hidden="true" />
                      <span>Details</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Subtle swipe hint on narrow mobile screens only */}
        <p className="mt-2 text-center text-xs text-slate-400 md:hidden">
          Swipe horizontally to view all 3 projects
        </p>
      </div>

      {/* Animated Project Detail Modal with full features & categorized tech stack */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#DCE7F7] bg-white p-6 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)] sm:p-8"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-medium text-[#1D74F5] tabular-nums">
                    {selectedProject.date
                      ? `${selectedProject.date} · ${selectedProject.category}`
                      : selectedProject.category}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F8FF] text-slate-500 transition-colors hover:bg-[#EAF2FF] hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#1D74F5]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600">
                {selectedProject.summary}
              </p>

              <div className="mt-6 rounded-2xl border border-[#E3EEFC] bg-[#F6F9FE] p-5">
                <h4 className="font-display text-sm font-semibold text-slate-900">
                  System Architecture Overview
                </h4>
                <dl className="mt-3 divide-y divide-[#DCE8FA]">
                  {selectedProject.architectureNodes.map((node) => (
                    <div
                      key={node.label}
                      className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3"
                    >
                      <dt className="text-xs font-semibold text-[#1D74F5]">
                        {node.label}
                      </dt>
                      <dd className="text-sm text-slate-700 sm:col-span-2">
                        {node.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 border-t border-[#E8F0FA] pt-5">
                <h4 className="font-display text-sm font-semibold text-slate-900">
                  Key Features & Implementation
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D74F5]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#E8F0FA] pt-5">
                <h4 className="font-display text-sm font-semibold text-slate-900">
                  Technologies
                </h4>

                {selectedProject.techGroups ? (
                  <dl className="mt-3 divide-y divide-[#E8F0FA]">
                    {selectedProject.techGroups.map((group) => (
                      <div
                        key={group.label}
                        className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3"
                      >
                        <dt className="text-xs font-semibold text-slate-500">
                          {group.label}
                        </dt>
                        <dd className="font-mono text-xs leading-6 text-slate-800 sm:col-span-2">
                          {group.items.join(' · ')}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="mt-2 font-mono text-xs leading-6 text-slate-700">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#E8F0FA] pt-5">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#1D74F5] px-5 py-2 text-sm font-medium text-white shadow-[0_6px_18px_-6px_rgba(29,116,245,0.55)] transition-colors hover:bg-[#1565D8] whitespace-nowrap shrink-0"
                  >
                    <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>View GitHub Profile</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[42px] items-center rounded-full border border-[#D4E2F7] bg-white px-5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-[#F4F8FF] whitespace-nowrap shrink-0"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
