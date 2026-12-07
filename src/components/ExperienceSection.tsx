import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-[0.18em] text-[#E86A28]">
            03. Professional Experience
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F1EA] sm:text-4xl">
            Shinobi Mission History
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#A1A6B3]">
            Chronological record of hands-on roles in campaign execution, reporting, competitor
            research, and AI workflow prototyping.
          </p>
        </motion.div>

        {/* Visual Storytelling Progression Arc: Academy -> Genin -> Chunin -> Jonin */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 rounded-xl border border-white/10 bg-[#101218] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-2 border-b border-white/10 pb-5 md:flex-row md:items-center">
            <h3 className="font-display text-base font-semibold text-[#F4F1EA]">
              Storytelling Growth Arc
            </h3>
            <p className="text-xs text-[#A1A6B3]">{experience.storytellingDisclaimer}</p>
          </div>

          <div className="relative mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Desktop Horizontal Connecting Rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-5 left-6 right-6 hidden h-px bg-gradient-to-r from-[#E86A28]/70 via-[#E86A28]/50 to-white/15 lg:block"
            />

            {experience.progressionArc.map((node) => {
              const isCurrent = node.status === 'current';
              const isHorizon = node.status === 'horizon';

              return (
                <div key={node.stage} className="relative flex flex-col">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-display text-sm ${
                        isCurrent
                          ? 'border-[#E86A28] bg-[#E86A28] text-[#08090C] font-bold'
                          : isHorizon
                            ? 'border-white/15 bg-[#08090C] text-[#A1A6B3]'
                            : 'border-[#E86A28]/55 bg-[#151821] text-[#E86A28]'
                      }`}
                    >
                      {node.kanji}
                    </span>
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          isCurrent
                            ? 'text-[#E86A28]'
                            : isHorizon
                              ? 'text-[#A1A6B3]'
                              : 'text-[#F4F1EA]'
                        }`}
                      >
                        {node.stage}
                      </p>
                      <p className="text-xs text-[#A1A6B3]">
                        {isCurrent
                          ? 'Current Chapter'
                          : isHorizon
                            ? 'Future Horizon'
                            : 'Completed Stage'}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#D8D6CF]/85">{node.meaning}</p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Chronological Experience Archive */}
        <div className="mt-10 space-y-6">
          {experience.roles.map((role, index) => (
            <motion.article
              key={role.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-white/10 bg-[#101218] p-7 sm:p-9 transition-colors duration-200 hover:border-white/20"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left Meta Column */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 text-xs text-[#E86A28]">
                    <span>{role.missionCode}</span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className="text-[#A1A6B3]">Story Arc: {role.storyStage}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#F4F1EA]">
                    {role.roleTitle}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#D8D6CF]">
                    {role.company}, {role.location}
                  </p>

                  <p className="mt-1.5 font-mono text-xs tabular-nums text-[#A1A6B3]">
                    {role.period}
                  </p>
                </div>

                {/* Right Responsibilities Column */}
                <div className="lg:col-span-8 lg:border-l lg:border-white/10 lg:pl-8">
                  <p className="text-xs font-medium text-[#A1A6B3]">Key Responsibilities</p>
                  <ul className="mt-4 space-y-3.5 text-[15px] leading-[1.7] text-[#D8D6CF]">
                    {role.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E86A28]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
