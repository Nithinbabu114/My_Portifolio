import { useState } from 'react';
import { motion } from 'motion/react';
import { portfolioData, type ChakraAccent } from '../data/portfolioData';

const CHAKRA_THEME: Record<
  ChakraAccent,
  {
    accentText: string;
    ringStroke: string;
    hoverBorder: string;
    glowBg: string;
    barBg: string;
  }
> = {
  fire: {
    accentText: 'text-[#E86A28]',
    ringStroke: '#E86A28',
    hoverBorder: 'hover:border-[#E86A28]/70',
    glowBg: 'from-[#E86A28]/14 via-[#E86A28]/4 to-transparent',
    barBg: 'bg-[#E86A28]',
  },
  wind: {
    accentText: 'text-[#3F8F5F]',
    ringStroke: '#3F8F5F',
    hoverBorder: 'hover:border-[#3F8F5F]/70',
    glowBg: 'from-[#3F8F5F]/14 via-[#3F8F5F]/4 to-transparent',
    barBg: 'bg-[#3F8F5F]',
  },
  lightning: {
    accentText: 'text-[#3B82F6]',
    ringStroke: '#3B82F6',
    hoverBorder: 'hover:border-[#3B82F6]/70',
    glowBg: 'from-[#3B82F6]/14 via-[#3B82F6]/4 to-transparent',
    barBg: 'bg-[#3B82F6]',
  },
  earth: {
    accentText: 'text-[#D4A15E]',
    ringStroke: '#D4A15E',
    hoverBorder: 'hover:border-[#D4A15E]/70',
    glowBg: 'from-[#D4A15E]/14 via-[#D4A15E]/4 to-transparent',
    barBg: 'bg-[#D4A15E]',
  },
  special: {
    accentText: 'text-[#C83E3B]',
    ringStroke: '#C83E3B',
    hoverBorder: 'hover:border-[#C83E3B]/70',
    glowBg: 'from-[#C83E3B]/14 via-[#C83E3B]/4 to-transparent',
    barBg: 'bg-[#C83E3B]',
  },
};

export function ChakraSkillsSection() {
  const [activeFilter, setActiveFilter] = useState<'all' | ChakraAccent>('all');

  const visibleNatures =
    activeFilter === 'all'
      ? portfolioData.chakraSkills
      : portfolioData.chakraSkills.filter((item) => item.id === activeFilter);

  return (
    <section id="chakra" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Header & Interactive Chakra Nature Filter */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs font-medium tracking-[0.18em] text-[#E86A28]">
              02. Skill Architecture
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F1EA] sm:text-4xl">
              Chakra Nature Transformation
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#A1A6B3]">
              Five complementary disciplines spanning digital marketing, creative production,
              programming, data analysis, and AI automation workflows.
            </p>
          </motion.div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter skills by chakra nature"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-white/10 bg-[#101218] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`min-h-[44px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 sm:min-h-[38px] ${
                activeFilter === 'all'
                  ? 'bg-[#E86A28] text-[#08090C]'
                  : 'text-[#A1A6B3] hover:text-[#F4F1EA]'
              }`}
            >
              All Natures
            </button>
            {portfolioData.chakraSkills.map((nature) => {
              const isSelected = activeFilter === nature.id;
              return (
                <button
                  key={nature.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(nature.id)}
                  className={`min-h-[44px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 sm:min-h-[38px] ${
                    isSelected
                      ? 'bg-[#1D2230] text-[#F4F1EA]'
                      : 'text-[#A1A6B3] hover:text-[#F4F1EA]'
                  }`}
                >
                  {nature.styleName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Chakra Cards Grid */}
        <div
          className={`mt-12 grid gap-6 ${
            activeFilter === 'all'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 max-w-3xl'
          }`}
        >
          {visibleNatures.map((nature, index) => {
            const theme = CHAKRA_THEME[nature.id];
            const isSpecialFullWidth =
              activeFilter === 'all' && nature.id === 'special';

            return (
              <motion.article
                key={nature.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative overflow-hidden rounded-xl border border-white/10 bg-[#101218] p-7 transition-colors duration-200 ${theme.hoverBorder} ${
                  isSpecialFullWidth ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Subtle Chakra Gradient Aura on Hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.glowBg} opacity-45 transition-opacity duration-200 group-hover:opacity-100`}
                />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    {/* Nature Header with Rotating Seal Geometry */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className={`text-xs font-semibold tracking-wider ${theme.accentText}`}>
                          {nature.styleName}
                        </p>
                        <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F4F1EA]">
                          {nature.domain}
                        </h3>
                      </div>

                      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                        <svg
                          viewBox="0 0 48 48"
                          className="animate-seal-spin absolute inset-0 h-full w-full opacity-55 transition-opacity duration-200 group-hover:opacity-100"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle
                            cx="24"
                            cy="24"
                            r="21"
                            stroke={theme.ringStroke}
                            strokeWidth="1"
                            strokeDasharray="4 5"
                          />
                        </svg>
                        <span
                          aria-hidden="true"
                          className={`font-display text-lg font-semibold ${theme.accentText}`}
                        >
                          {nature.kanji}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#A1A6B3]">
                      {nature.description}
                    </p>
                  </div>

                  {/* Skills List — Clean Unboxed Hairline Grid (No Pill Badges or Fake Percentages) */}
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <ul
                      className={`grid gap-x-6 gap-y-2.5 ${
                        isSpecialFullWidth || activeFilter !== 'all'
                          ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
                          : 'grid-cols-1 sm:grid-cols-2'
                      }`}
                    >
                      {nature.skills.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-center gap-2.5 text-sm font-medium text-[#F4F1EA]"
                        >
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rotate-45 ${theme.barBg}`}
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
