import {ArrowUpRight} from 'lucide-react';
import {DISCIPLINES, type DisciplineCategory} from '../data/gymData';
import {MediaFrame} from './MediaFrame';

interface DisciplinesSectionProps {
  onSelectDiscipline: (category: DisciplineCategory) => void;
}

export function DisciplinesSection({onSelectDiscipline}: DisciplinesSectionProps) {
  return (
    <section
      id="disciplines"
      className="border-b border-white/10 bg-[#0B0C0E] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#E14D2A]">Training Architecture</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F0] sm:text-4xl text-balance">
              Four focused training tracks under one roof.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9CA3AF]">
            Every class runs on a progressive 12-week training calendar so members build measurable capacity instead of random daily workouts.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {DISCIPLINES.map((item) => {
            const isFeatured = Boolean(item.featured);
            return (
              <article
                key={item.id}
                className={`group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#131518] transition-colors duration-150 hover:border-white/25 ${
                  isFeatured ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                {item.image ? (
                  <div className="overflow-hidden border-b border-white/10">
                    <MediaFrame
                      src={item.image}
                      alt={item.imageAlt ?? item.title}
                      aspectClass={isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                      fallbackTitle={item.title}
                      fallbackSubtitle={`${item.category} · ${item.duration}`}
                      className="group-hover:[&_img]:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <div className="border-b border-white/10 bg-gradient-to-br from-[#181B20] to-[#111316] p-6 lg:p-8">
                    <p className="font-mono text-xs text-[#9CA3AF]">
                      {item.equipment}
                    </p>
                    <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
                      <div>
                        <p className="font-mono text-lg font-medium text-[#F4F4F0] tabular-nums">
                          3–4s
                        </p>
                        <p className="text-xs text-[#9CA3AF]">Eccentric tempo</p>
                      </div>
                      <div>
                        <p className="font-mono text-lg font-medium text-[#F4F4F0] tabular-nums">
                          8–12
                        </p>
                        <p className="text-xs text-[#9CA3AF]">Target rep range</p>
                      </div>
                      <div>
                        <p className="font-mono text-lg font-medium text-[#F4F4F0] tabular-nums">
                          150 lb
                        </p>
                        <p className="text-xs text-[#9CA3AF]">Dumbbell ceiling</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6 lg:p-7">
                  <div>
                    {/* Unboxed typographic metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3AF]">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.capacity}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F4F4F0]">
                      {item.number} {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#B4B9C2]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="truncate text-xs text-[#9CA3AF] pr-4">
                      {item.equipment}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectDiscipline(item.category)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F4F0] hover:text-[#E14D2A] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E14D2A] rounded-sm cursor-pointer"
                    >
                      <span>View {item.category} Times</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
