import {ArrowRight} from 'lucide-react';
import {HERO_IMAGE, STUDIO_METRICS} from '../data/gymData';
import {MediaFrame} from './MediaFrame';

interface HeroSectionProps {
  onOpenTrial: () => void;
}

export function HeroSection({onOpenTrial}: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-white/10 bg-[#0B0C0E]">
      {/* Architectural Full-Width Split / Cinematic Frame */}
      <div className="relative overflow-hidden">
        <div className="relative min-h-[560px] lg:min-h-[640px] flex items-end">
          <div className="absolute inset-0">
            <MediaFrame
              src={HERO_IMAGE}
              alt="Foundry Athletic Club main strength training floor with Olympic lifting racks and oak platforms"
              aspectClass="h-full w-full"
              fallbackTitle="Foundry Athletic Club"
              fallbackSubtitle="Strength · Conditioning · Recovery"
            />
            {/* Measured contrast scrim ensuring > 4.5:1 text legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/70 to-[#0B0C0E]/30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B0C0E]/90 via-[#0B0C0E]/45 to-transparent"
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-16 lg:px-10 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#D1D5DB] tracking-wide">
                Pearl District Flagship · Strength, Conditioning &amp; Recovery
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.75rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-tight text-[#F4F4F0] text-balance">
                Built for measurable strength and durable conditioning.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
                Fourteen calibrated barbell platforms, a 40-meter indoor turf lane, and a slate cold-plunge recovery suite—paired with small-group coaching capped at twelve athletes.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onOpenTrial}
                  className="inline-flex items-center gap-2 rounded-md bg-[#E14D2A] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C94020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <span>Book a 7-Day Trial</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#schedule"
                  className="inline-flex items-center py-2 text-sm font-medium text-[#F4F4F0] underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E14D2A] rounded-sm"
                >
                  Explore Class Schedule
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-Column Studio KPI Strip */}
      <div className="border-t border-white/10 bg-[#111316]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="px-6 py-7 lg:px-8">
              <p className="font-mono text-2xl font-medium tracking-tight text-[#F4F4F0] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#E5E7EB]">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
