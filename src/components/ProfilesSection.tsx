import { motion } from 'motion/react';
import { ArrowUpRight, Code2, Github, Linkedin } from 'lucide-react';
import { CODING_PROFILES, type ProfileLink } from '../data/portfolioData';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function ProfileIcon({ id }: { id: ProfileLink['id'] }) {
  switch (id) {
    case 'github':
      return <Github className="h-5 w-5" aria-hidden="true" />;
    case 'leetcode':
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ProfilesSection() {
  return (
    <section
      id="profiles"
      aria-labelledby="profiles-heading"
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
          <p className="text-sm font-semibold text-[#1D74F5]">
            06. Coding & Online Profiles
          </p>
          <h2
            id="profiles-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Where You Can Find My Work
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CODING_PROFILES.map((profile, index) => (
            <motion.a
              key={profile.id}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: index * 0.08, ease: EASE_OUT }}
              whileHover={{ y: -4, transition: { duration: 0.16 } }}
              className="group flex flex-col justify-between rounded-2xl border border-[#E5EEF9] bg-white p-6 shadow-[0_6px_22px_-10px_rgba(15,23,42,0.07)] transition-colors duration-150 hover:border-[#9CC2FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D74F5]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1D74F5] transition-transform duration-150 group-hover:scale-105">
                    <ProfileIcon id={profile.id} />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1D74F5]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-slate-900">
                  {profile.platform}
                </h3>
                <p className="mt-1 font-mono text-xs font-medium text-[#1D74F5]">
                  {profile.handle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {profile.description}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
