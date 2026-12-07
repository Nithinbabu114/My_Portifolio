import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/resumeDownload';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const { personal, socials, contact } = portfolioData;

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: 'ready' | 'copied' | 'error';
    text: string;
  } | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [resumeDownloaded, setResumeDownloaded] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject line.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const formatBody = () =>
    `Hi Nithin,\n\n${form.message.trim()}\n\n—\nFrom: ${form.name.trim()}\nEmail: ${form.email.trim()}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage({
        type: 'error',
        text: 'Please review the highlighted fields before continuing.',
      });
      return;
    }

    const subjectEncoded = encodeURIComponent(form.subject.trim());
    const bodyEncoded = encodeURIComponent(formatBody());
    const mailtoHref = `mailto:${socials.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;

    window.location.href = mailtoHref;
    setStatusMessage({
      type: 'ready',
      text: `Opened your email app addressed to ${socials.email}. If it did not open, use "Copy Message" below and paste it into your inbox.`,
    });
  };

  const handleCopyMessage = async () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage({
        type: 'error',
        text: 'Fill in all fields first so the formatted message can be copied.',
      });
      return;
    }

    const fullText = `To: ${socials.email}\nSubject: ${form.subject.trim()}\n\n${formatBody()}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setStatusMessage({
        type: 'copied',
        text: `Message copied to clipboard. Paste it into an email to ${socials.email}.`,
      });
    } catch {
      setStatusMessage({
        type: 'error',
        text: `Clipboard access was blocked by the browser. You can email directly at ${socials.email}.`,
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      // Fallback: focus mailto link
      window.location.href = `mailto:${socials.email}`;
    }
  };

  const handleDownloadResume = () => {
    triggerResumeDownload();
    setResumeDownloaded(true);
    window.setTimeout(() => setResumeDownloaded(false), 2600);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-[0.18em] text-[#E86A28]">
            06. Communication Scroll
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F1EA] sm:text-4xl">
            {contact.headline}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A1A6B3]">{contact.subheading}</p>
        </motion.div>

        {/* Two-Column Contact Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Direct Details, Social Profiles, Resume Download */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-xl border border-white/10 bg-[#101218] p-7 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-[#F4F1EA]">
                Direct Channels
              </h3>

              <div className="mt-6 space-y-5">
                {/* Email */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5 sm:flex-nowrap">
                  <div className="flex min-w-0 items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E86A28]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#A1A6B3]">Email</p>
                      <a
                        href={`mailto:${socials.email}`}
                        className="mt-0.5 block break-all text-sm font-medium text-[#F4F1EA] transition-colors hover:text-[#E86A28]"
                      >
                        {socials.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/15 px-3.5 text-xs font-medium text-[#D8D6CF] whitespace-nowrap shrink-0 transition-colors hover:border-[#E86A28] hover:text-[#F4F1EA] sm:min-h-[36px]"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#3F8F5F]" aria-hidden="true" />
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

                {/* Location */}
                <div className="flex items-start gap-3 border-b border-white/10 pb-5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E86A28]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#A1A6B3]">Location</p>
                    <p className="mt-0.5 text-sm font-medium text-[#F4F1EA]">{personal.location}</p>
                  </div>
                </div>

                {/* Social Profiles (Editable in portfolioData.ts) */}
                <div className="space-y-3">
                  <p className="text-xs text-[#A1A6B3]">Online Profiles</p>
                  <div className="flex flex-wrap gap-3">
                    {socials.linkedinUrl ? (
                      <a
                        href={socials.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors hover:border-[#E86A28]"
                      >
                        <Linkedin className="h-4 w-4 text-[#E86A28]" aria-hidden="true" />
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#A1A6B3]" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-dashed border-white/15 px-4 py-2 text-xs text-[#A1A6B3]">
                        <Linkedin className="h-4 w-4 text-white/40" aria-hidden="true" />
                        <span>LinkedIn (Add URL in config)</span>
                      </span>
                    )}

                    {socials.githubUrl ? (
                      <a
                        href={socials.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors hover:border-[#E86A28]"
                      >
                        <Github className="h-4 w-4 text-[#E86A28]" aria-hidden="true" />
                        <span>GitHub</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#A1A6B3]" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-dashed border-white/15 px-4 py-2 text-xs text-[#A1A6B3]">
                        <Github className="h-4 w-4 text-white/40" aria-hidden="true" />
                        <span>GitHub (Add URL in config)</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Downloadable Resume Panel */}
            <div className="rounded-xl border border-white/10 bg-[#101218] p-7 sm:p-8">
              <p className="text-xs font-medium text-[#E86A28]">Resume Document</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#F4F1EA]">
                Download Curriculum Vitae
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A6B3]">
                Save a clean, print-ready copy of Nithin Babu&apos;s resume covering experience,
                projects, skills, education, and conference achievements.
              </p>

              <button
                type="button"
                onClick={handleDownloadResume}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#E86A28] px-5 py-2.5 text-sm font-semibold text-[#08090C] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F58549]"
              >
                {resumeDownloaded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Resume Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Honest Validated Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#101218] p-7 sm:p-9 lg:col-span-7"
          >
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F4F1EA]">
                Compose a Message
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A1A6B3]">{contact.directNote}</p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#D8D6CF]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Alex Rivera"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-2 w-full rounded-lg border bg-[#08090C] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#A1A6B3]/45 focus:outline-none ${
                      errors.name
                        ? 'border-[#C83E3B]'
                        : 'border-white/15 focus:border-[#E86A28]'
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-[#F87171]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#D8D6CF]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="alex@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-2 w-full rounded-lg border bg-[#08090C] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#A1A6B3]/45 focus:outline-none ${
                      errors.email
                        ? 'border-[#C83E3B]'
                        : 'border-white/15 focus:border-[#E86A28]'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-[#F87171]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#D8D6CF]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="Opportunity, collaboration, or project inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className={`mt-2 w-full rounded-lg border bg-[#08090C] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#A1A6B3]/45 focus:outline-none ${
                    errors.subject
                      ? 'border-[#C83E3B]'
                      : 'border-white/15 focus:border-[#E86A28]'
                  }`}
                />
                {errors.subject && (
                  <p role="alert" className="mt-1.5 text-xs text-[#F87171]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#D8D6CF]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share details about the role, project, or collaboration idea..."
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-2 w-full resize-y rounded-lg border bg-[#08090C] px-4 py-3 text-sm leading-relaxed text-[#F4F1EA] placeholder:text-[#A1A6B3]/45 focus:outline-none ${
                    errors.message
                      ? 'border-[#C83E3B]'
                      : 'border-white/15 focus:border-[#E86A28]'
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-[#F87171]">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honest Delivery Feedback Banner */}
              {statusMessage && (
                <div
                  role="status"
                  className={`mt-5 rounded-lg border px-4 py-3 text-xs leading-relaxed ${
                    statusMessage.type === 'error'
                      ? 'border-[#C83E3B]/60 bg-[#C83E3B]/10 text-[#FCA5A5]'
                      : 'border-[#3F8F5F]/60 bg-[#3F8F5F]/10 text-[#A7F3D0]'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E86A28] px-5 py-2.5 text-sm font-semibold text-[#08090C] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F58549]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Open in Email App</span>
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-[#D8D6CF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/35 hover:text-[#F4F1EA]"
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
