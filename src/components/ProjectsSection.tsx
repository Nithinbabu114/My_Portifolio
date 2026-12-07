import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioData, type MissionProject } from '../data/portfolioData';
import { MissionReportModal } from './MissionReportModal';
import { SafeImage } from './SafeImage';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<MissionProject | null>(null);

  return (
    <section id="missions" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#E86A28]">
              04. Completed Shinobi Missions
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F1EA] sm:text-4xl">
              Selected Projects
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#A1A6B3]">
              Practical applications built to solve marketing analysis, compliance validation, and
              centralized customer workflow challenges. Select any mission scroll to read the full
              report.
            </p>
          </div>
        </motion.div>

        {/* Interactive Mission Scroll Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {portfolioData.projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open full mission report for ${project.title}`}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101218] transition-all duration-200 hover:-translate-y-1 hover:border-[#E86A28]/60 focus-visible:border-[#E86A28]"
            >
              {/* Artwork Preview */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141720]">
                <SafeImage
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101218] via-[#101218]/25 to-transparent" />

                {/* Subtle Japanese Kanji Seal Emblem */}
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#08090C]/80 font-display text-base text-[#E86A28] backdrop-blur-sm"
                >
                  {project.kanji}
                </span>
              </div>

              {/* Mission Card Content — Clean Unboxed Metadata */}
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A6B3]">
                    <span className="font-mono tabular-nums text-[#E86A28]">
                      Project {project.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#3F8F5F] font-medium">Status: {project.status}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.technologies.join(' / ')}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-[#F4F1EA] transition-colors group-hover:text-[#F58549]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-[#D8D6CF]">
                    {project.shortDescription}
                  </p>

                  {/* Capabilities Preview */}
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm text-[#A1A6B3]">
                    {project.capabilities.slice(0, 3).map((capability) => (
                      <li key={capability} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E86A28]/85"
                        />
                        <span className="text-[#D8D6CF]">{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Affordance */}
                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-sm font-semibold text-[#F4F1EA] transition-colors group-hover:text-[#E86A28]">
                    Read Mission Report
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#E86A28] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Mission Detail Modal */}
      <MissionReportModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
