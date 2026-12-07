import { ArrowUp, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { CODING_PROFILES, PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const githubProfile = CODING_PROFILES.find((p) => p.id === 'github');
  const linkedinProfile = CODING_PROFILES.find((p) => p.id === 'linkedin');
  const leetcodeProfile = CODING_PROFILES.find((p) => p.id === 'leetcode');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E4EDF9] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-base font-bold tracking-tight text-slate-900">
              {PERSONAL_INFO.fullName}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {PERSONAL_INFO.title} · {PERSONAL_INFO.collegeShort}
            </p>
          </div>

          {/* Verified Social Links */}
          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-600">
            {githubProfile && (
              <a
                href={githubProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#1D74F5] whitespace-nowrap shrink-0"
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
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#1D74F5] whitespace-nowrap shrink-0"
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
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#1D74F5] whitespace-nowrap shrink-0"
              >
                <Code2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>LeetCode</span>
              </a>
            )}

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#1D74F5] whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-[#E8F0FA] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {PERSONAL_INFO.fullName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[38px] w-fit items-center gap-1.5 rounded-full border border-[#DCE7F7] bg-[#F6F9FE] px-4 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-[#EAF2FF] hover:text-[#1D74F5] focus-visible:outline-2 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0"
          >
            <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
