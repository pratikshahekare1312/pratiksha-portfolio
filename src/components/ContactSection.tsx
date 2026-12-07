import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CODING_PROFILES, PERSONAL_INFO } from '../data/portfolioData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'sent-endpoint'; note: string }
  | { state: 'opened-mailto'; draftBody: string }
  | { state: 'error'; message: string };

const FORM_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() || '';
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const githubProfile = CODING_PROFILES.find((p) => p.id === 'github');
  const linkedinProfile = CODING_PROFILES.find((p) => p.id === 'linkedin');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setCopiedDraft(false);
    }
  };

  const validate = (): Partial<FormValues> => {
    const nextErrors: Partial<FormValues> = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    if (FORM_ENDPOINT) {
      setStatus({ state: 'submitting' });
      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error('The contact service returned an error response.');
        }

        setStatus({
          state: 'sent-endpoint',
          note: 'Your message has been delivered via the configured form endpoint.',
        });
        setValues({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus({
          state: 'error',
          message:
            'Could not reach the configured contact service. You can email directly using the address on the left.',
        });
      }
      return;
    }

    const subjectLine = values.subject.trim();
    const formattedBody = [
      `Name: ${values.name.trim()}`,
      `Reply Email: ${values.email.trim()}`,
      '',
      values.message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(formattedBody)}`;

    window.location.href = mailtoHref;
    setStatus({ state: 'opened-mailto', draftBody: formattedBody });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 pb-20 lg:py-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mb-10"
        >
          <p className="text-sm font-semibold text-[#1D74F5]">07. Contact</p>
          <h2
            id="contact-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Get In Touch
          </h2>
          <p className="mt-3 max-w-[60ch] text-[15px] text-slate-600">
            Open to software engineering internships, collaborative projects, and
            technical conversations. Reach out directly by email or compose a
            message below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Verified Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="flex flex-col justify-between rounded-2xl border border-[#E5EEF9] bg-white p-6 shadow-[0_6px_22px_-10px_rgba(15,23,42,0.07)] sm:p-7 lg:col-span-5"
          >
            <div className="divide-y divide-[#E8F0FA]">
              <div className="pb-5">
                <p className="text-xs font-medium text-slate-500">Email</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-2.5 font-mono text-sm text-slate-900 transition-colors hover:text-[#1D74F5] break-all"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1D74F5]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{PERSONAL_INFO.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#DCE7F7] bg-[#F6F9FE] px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-[#EAF2FF] hover:text-[#1D74F5] focus-visible:outline-2 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5">
                <p className="text-xs font-medium text-slate-500">Location</p>
                <p className="mt-2 inline-flex items-center gap-2.5 text-sm text-slate-900">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1D74F5]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{PERSONAL_INFO.location}</span>
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E8F0FA] pt-6">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1D74F5] px-5 py-2.5 text-sm font-medium text-white shadow-[0_6px_18px_-6px_rgba(29,116,245,0.55)] transition-colors hover:bg-[#1565D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D74F5] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send Email</span>
              </motion.a>

              {linkedinProfile && (
                <a
                  href={linkedinProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4E2F7] bg-[#F6F9FE] px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-[#EAF2FF] hover:text-[#1D74F5] whitespace-nowrap shrink-0"
                >
                  <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              )}

              {githubProfile && (
                <a
                  href={githubProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4E2F7] bg-[#F6F9FE] px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-[#EAF2FF] hover:text-[#1D74F5] whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Column: Honest Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
            className="rounded-2xl border border-[#E5EEF9] bg-white p-6 shadow-[0_6px_22px_-10px_rgba(15,23,42,0.07)] sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, name: event.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Jane Doe"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#DCE7F7] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1D74F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D74F5]/20"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, email: event.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#DCE7F7] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1D74F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D74F5]/20"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-800"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(event) => {
                    setValues((prev) => ({ ...prev, subject: event.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="Internship opportunity / Project collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#DCE7F7] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1D74F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D74F5]/20"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-red-600">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(event) => {
                    setValues((prev) => ({ ...prev, message: event.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share details about the role, project, or question..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="mt-1.5 block w-full resize-y rounded-xl border border-[#DCE7F7] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1D74F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D74F5]/20"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-slate-500">
                  {FORM_ENDPOINT
                    ? 'Submits directly through the configured form endpoint.'
                    : `Opens your email client pre-addressed to ${PERSONAL_INFO.email}.`}
                </p>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  type="submit"
                  disabled={status.state === 'submitting'}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1D74F5] px-6 py-2.5 text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(29,116,245,0.6)] transition-colors hover:bg-[#1565D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D74F5] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {status.state === 'submitting'
                      ? 'Sending...'
                      : FORM_ENDPOINT
                        ? 'Send Message'
                        : 'Compose Email'}
                  </span>
                </motion.button>
              </div>

              <AnimatePresence mode="wait">
                {status.state === 'sent-endpoint' && (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-800"
                  >
                    {status.note}
                  </motion.div>
                )}

                {status.state === 'opened-mailto' && (
                  <motion.div
                    key="mailto"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="flex flex-col gap-3 rounded-xl border border-[#D4E4FC] bg-[#F4F8FF] p-4 text-xs text-slate-700 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span>
                      Email draft opened in your default mail app. If no mail app
                      opened, copy your message below and send it to{' '}
                      <span className="font-mono font-medium text-[#1D74F5]">
                        {PERSONAL_INFO.email}
                      </span>
                      .
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyDraft(status.draftBody)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#C9DDFB] bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-[#EAF2FF] hover:text-[#1D74F5] whitespace-nowrap shrink-0"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          <span>Copied Message</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </motion.div>
                )}

                {status.state === 'error' && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700"
                  >
                    {status.message}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
