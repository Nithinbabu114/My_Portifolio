import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const { personal, socials } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#08090C] py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-6 md:flex-row md:items-center md:px-10">
        <div>
          <p className="font-display text-base font-semibold tracking-[0.14em] text-[#F4F1EA]">
            {personal.name}
          </p>
          <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#A1A6B3]">
            {personal.philosophyQuote}
          </p>
        </div>

        <div className="flex flex-col gap-2 text-xs text-[#A1A6B3] md:items-end">
          <div className="flex flex-wrap items-center gap-4">
            <a href="#journey" className="transition-colors hover:text-[#F4F1EA]">
              Journey
            </a>
            <a href="#chakra" className="transition-colors hover:text-[#F4F1EA]">
              Skills
            </a>
            <a href="#experience" className="transition-colors hover:text-[#F4F1EA]">
              Experience
            </a>
            <a href="#missions" className="transition-colors hover:text-[#F4F1EA]">
              Projects
            </a>
            <a href={`mailto:${socials.email}`} className="transition-colors hover:text-[#E86A28]">
              {socials.email}
            </a>
          </div>
          <p className="font-mono text-[11px] tabular-nums text-[#A1A6B3]/70">
            © {year} {personal.name} · {personal.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
