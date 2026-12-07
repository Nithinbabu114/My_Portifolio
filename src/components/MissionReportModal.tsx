import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { MissionProject } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface MissionReportModalProps {
  project: MissionProject | null;
  onClose: () => void;
}

export function MissionReportModal({ project, onClose }: MissionReportModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="mission-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040507]/85 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mission-report-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0E1016] shadow-2xl"
          >
            {/* Header Artwork Banner */}
            <div className="relative h-52 w-full overflow-hidden sm:h-64">
              <SafeImage
                src={project.imageUrl}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                loading="eager"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1016] via-[#0E1016]/55 to-[#08090C]/30" />

              {/* High-Contrast Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close mission report"
                className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-[#08090C]/85 text-[#F4F1EA] backdrop-blur-sm transition-colors hover:border-[#E86A28] hover:text-[#E86A28]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute inset-x-0 bottom-0 px-6 pb-6 sm:px-9">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#E86A28]">
                  <span className="font-mono tabular-nums">Mission {project.number}</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span>Status: {project.status}</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="text-[#D8D6CF]">{project.technologies.join(' / ')}</span>
                </div>
                <h3
                  id="mission-report-title"
                  className="mt-2 font-display text-2xl font-bold text-[#F4F1EA] sm:text-3xl"
                >
                  {project.title}
                </h3>
              </div>
            </div>

            {/* Structured 7-Part Mission Report Body */}
            <div className="space-y-7 px-6 py-7 sm:px-9 sm:py-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-[#E86A28]">
                    Problem Statement
                  </h4>
                  <p className="mt-2 text-sm leading-[1.7] text-[#D8D6CF]">
                    {project.report.problemStatement}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-[#E86A28]">
                    Objective
                  </h4>
                  <p className="mt-2 text-sm leading-[1.7] text-[#D8D6CF]">
                    {project.report.objective}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <h4 className="text-xs font-semibold tracking-wider text-[#E86A28]">
                  Technology Stack
                </h4>
                <p className="mt-2 text-sm font-medium text-[#F4F1EA]">
                  {project.report.technologyStack.join('  ·  ')}
                </p>
              </div>

              <div className="border-t border-white/10 pt-6">
                <h4 className="text-xs font-semibold tracking-wider text-[#E86A28]">
                  Implementation
                </h4>
                <p className="mt-2 text-sm leading-[1.7] text-[#D8D6CF]">
                  {project.report.implementation}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-6 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-[#E86A28]">
                    My Contribution
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#D8D6CF]">
                    {project.report.myContribution.map((line, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E86A28]"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-[#E86A28]">
                    Key Capabilities & Results
                  </h4>
                  <p className="mt-3 text-sm leading-[1.7] text-[#D8D6CF]">
                    {project.report.results}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs text-[#A1A6B3]">
                    {project.capabilities.map((cap) => (
                      <li key={cap}>— {cap}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Editable Project Links Section */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#E86A28] px-4 py-2 text-xs font-semibold text-[#08090C] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F58549]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Open Live Project</span>
                    </a>
                  ) : (
                    <span className="text-xs text-[#A1A6B3]">
                      Live URL: configurable in portfolio data
                    </span>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors hover:border-[#E86A28]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>View Repository</span>
                    </a>
                  ) : (
                    <span className="text-xs text-[#A1A6B3]">
                      · GitHub URL: configurable in portfolio data
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[42px] items-center rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#D8D6CF] whitespace-nowrap shrink-0 transition-colors hover:border-white/35 hover:text-[#F4F1EA]"
                >
                  Close Report
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
