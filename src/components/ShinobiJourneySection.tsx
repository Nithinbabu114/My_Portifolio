import { useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_ASSETS, portfolioData } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export function ShinobiJourneySection() {
  const { about, personal } = portfolioData;
  const [selectedChapterId, setSelectedChapterId] = useState<string>(about.chapters[0].id);

  const activeChapter =
    about.chapters.find((chapter) => chapter.id === selectedChapterId) ?? about.chapters[0];

  return (
    <section id="journey" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-[0.18em] text-[#E86A28]">
            01. Shinobi Profile
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F1EA] sm:text-4xl">
            {about.sectionTitle}
          </h2>
          <p className="mt-3 text-sm text-[#A1A6B3]">
            {personal.philosophyQuote}
          </p>
        </motion.div>

        {/* Balanced 2-Column Shinobi Dossier Split */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Narrative + Character Dossier Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#101218] p-7 sm:p-9 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F4F1EA]">
                    {personal.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#A1A6B3]">
                    {personal.identityRoles.join(' · ')}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E86A28]/35 bg-[#151821] font-display text-lg text-[#E86A28]"
                >
                  忍
                </span>
              </div>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#D8D6CF]">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Academic Credential Strip (Clean hairline separation, tabular numerals) */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#A1A6B3]">Degree</p>
                <p className="mt-1.5 text-sm font-semibold text-[#F4F1EA]">
                  {about.academicHighlight.degree}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A1A6B3]">Academy</p>
                <p className="mt-1.5 text-sm font-semibold text-[#F4F1EA]">
                  {about.academicHighlight.institution}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A1A6B3]">Class & Standing</p>
                <p className="mt-1.5 font-mono text-sm font-medium tabular-nums text-[#E86A28]">
                  {about.academicHighlight.graduationYear} · CGPA {about.academicHighlight.cgpa}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Original Editorial Artwork matching height */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative min-h-[320px] overflow-hidden rounded-xl border border-white/10 bg-[#101218] lg:col-span-5"
          >
            <SafeImage
              src={PORTFOLIO_ASSETS.journeyDesk}
              alt="Twilight study combining a traditional scroll and modern laptop overlooking misty mountains"
              fallbackTitle="Craft & Technology"
              className="h-full w-full object-cover object-center lg:h-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090C]/90 via-[#08090C]/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-xs font-medium text-[#F58549]">
                Where Creative Craft Meets Engineering
              </p>
              <p className="mt-1 text-sm text-[#D8D6CF]">
                Marketing insight, structured analysis, and applied AI development in one path.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Interactive Storytelling Timeline */}
        <div className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-xl font-semibold text-[#F4F1EA]">
              Interactive Path Timeline
            </h3>
            <p className="text-xs text-[#A1A6B3]">
              Select a chapter to inspect each stage of the journey
            </p>
          </div>

          {/* Interactive Chapter Selector Strip */}
          <div
            role="tablist"
            aria-label="Shinobi journey chapters"
            className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {about.chapters.map((chapter) => {
              const isSelected = chapter.id === activeChapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedChapterId(chapter.id)}
                  className={`group flex flex-col items-start rounded-xl border p-5 text-left transition-colors duration-150 ${
                    isSelected
                      ? 'border-[#E86A28]/75 bg-[#151821]'
                      : 'border-white/10 bg-[#101218] hover:border-white/25 hover:bg-[#131620]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <span className="font-mono text-xs tabular-nums text-[#A1A6B3]">
                      Chapter {chapter.chapterNumber}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`font-display text-base transition-colors ${
                        isSelected ? 'text-[#E86A28]' : 'text-white/30 group-hover:text-white/60'
                      }`}
                    >
                      {chapter.kanji}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#F4F1EA]">{chapter.stageLabel}</p>
                  <p className="mt-1 font-mono text-xs tabular-nums text-[#A1A6B3]">
                    {chapter.timeframe}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Chapter Narrative Panel */}
          <motion.div
            key={activeChapter.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="tabpanel"
            className="mt-5 rounded-xl border border-white/10 bg-[#101218] p-7 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#E86A28]">
                  <span>Chapter {activeChapter.chapterNumber}</span>
                  <span aria-hidden="true" className="text-white/25">·</span>
                  <span>{activeChapter.stageLabel}</span>
                  <span aria-hidden="true" className="text-white/25">·</span>
                  <span className="font-mono tabular-nums text-[#A1A6B3]">
                    {activeChapter.timeframe}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-2xl font-semibold text-[#F4F1EA]">
                  {activeChapter.title}
                </h4>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#D8D6CF]">
                  {activeChapter.summary}
                </p>
              </div>

              <div className="shrink-0 md:min-w-[220px] md:border-l md:border-white/10 md:pl-7">
                <p className="text-xs font-medium text-[#A1A6B3]">Key Focus Areas</p>
                <ul className="mt-3 space-y-2 text-sm text-[#F4F1EA]">
                  {activeChapter.focusAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-1 w-3 bg-[#E86A28]/80"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
