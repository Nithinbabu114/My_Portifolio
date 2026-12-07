import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_ASSETS, portfolioData } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export function AcademySection() {
  const { education, certifications, achievements } = portfolioData;

  return (
    <section id="academy" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Part A: Education — Ninja Academy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-medium tracking-[0.18em] text-[#E86A28]">
            05. Education & Credentials
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F1EA] sm:text-4xl">
            Ninja Academy & Unlocked Jutsu
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#A1A6B3]">
            Academic foundations in computer science engineering, specialized certifications, and
            conference honours.
          </p>
        </motion.div>

        {/* Atmospheric Academy Courtyard Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-10 h-52 overflow-hidden rounded-2xl border border-white/10 sm:h-64"
        >
          <SafeImage
            src={PORTFOLIO_ASSETS.academyCourtyard}
            alt="Serene Japanese mountain academy courtyard at golden hour"
            fallbackTitle="Ninja Academy"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090C]/90 via-[#08090C]/55 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-9">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#F58549]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Academic Timeline</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F1EA] sm:text-3xl">
              Foundations in Engineering & Inquiry
            </h3>
          </div>
        </motion.div>

        {/* Education Timeline Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {education.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#101218] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <span className="font-mono text-xs tabular-nums text-[#E86A28]">
                    Class of {item.year}
                  </span>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#F4F1EA]">
                    {item.gradeLabel}: {item.gradeValue}
                  </span>
                </div>

                <h4 className="mt-4 font-display text-lg font-semibold text-[#F4F1EA]">
                  {item.degree}
                </h4>
                <p className="mt-1.5 text-sm font-medium text-[#D8D6CF]">
                  {item.institution}, {item.location}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#A1A6B3]">{item.highlight}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Part B: Certifications — Unlocked Jutsu */}
        <div className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#F4F1EA]">
                Unlocked Jutsu — Certifications
              </h3>
              <p className="mt-1 text-sm text-[#A1A6B3]">
                Verified learning across cloud fundamentals, IoT systems, and human-computer
                interaction.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {certifications.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#101218] p-6 transition-colors duration-150 hover:border-[#3B82F6]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-[#A1A6B3]">
                      <span>{cert.issuer}</span>
                      {cert.year && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums text-[#E86A28]">{cert.year}</span>
                        </>
                      )}
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#151821] font-display text-sm text-[#3B82F6]"
                    >
                      {cert.kanji}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-lg font-semibold leading-snug text-[#F4F1EA]">
                    {cert.title}
                  </h4>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  {cert.certificateUrl ? (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E86A28] transition-colors hover:text-[#F58549]"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs text-[#A1A6B3]">
                      Certificate URL configurable in portfolio data
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Part C: Achievements — Hall of Fame */}
        <div className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#F4F1EA]">
                Hall of Fame — Conference Recognition
              </h3>
              <p className="mt-1 text-sm text-[#A1A6B3]">
                Academic honours awarded for international and national conference presentations.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {achievements.map((ach, idx) => (
              <motion.article
                key={ach.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden rounded-xl border border-[#E86A28]/25 bg-gradient-to-br from-[#141720] via-[#101218] to-[#15100D] p-7 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#E86A28]">
                      {ach.recognitionType}
                      {ach.year ? ` · ${ach.year}` : ''}
                    </p>
                    <h4 className="mt-2 font-display text-xl font-semibold text-[#F4F1EA] sm:text-2xl">
                      {ach.title}
                    </h4>
                    <p className="mt-1.5 text-sm font-medium text-[#D8D6CF]">
                      {ach.event} — {ach.institution}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E86A28]/35 bg-[#08090C]/70 text-[#E86A28]"
                  >
                    <Award className="h-5 w-5" />
                  </span>
                </div>

                <p className="mt-4 text-sm leading-[1.7] text-[#A1A6B3]">{ach.summary}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
