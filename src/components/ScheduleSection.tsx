import {Check, Calendar} from 'lucide-react';
import {
  CLASS_SCHEDULE,
  DAYS_OF_WEEK,
  type DayKey,
  type DisciplineCategory,
} from '../data/gymData';

interface ScheduleSectionProps {
  selectedDay: DayKey;
  onSelectDay: (day: DayKey) => void;
  selectedCategory: DisciplineCategory | 'All';
  onSelectCategory: (category: DisciplineCategory | 'All') => void;
  reservedIds: string[];
  onToggleReservation: (sessionId: string) => void;
}

const CATEGORIES: (DisciplineCategory | 'All')[] = [
  'All',
  'Strength',
  'Conditioning',
  'Hypertrophy',
  'Mobility',
];

export function ScheduleSection({
  selectedDay,
  onSelectDay,
  selectedCategory,
  onSelectCategory,
  reservedIds,
  onToggleReservation,
}: ScheduleSectionProps) {
  const filteredSessions = CLASS_SCHEDULE.filter((session) => {
    const dayMatches = session.day === selectedDay;
    const categoryMatches =
      selectedCategory === 'All' || session.category === selectedCategory;
    return dayMatches && categoryMatches;
  });

  const reservedCount = reservedIds.length;

  return (
    <section
      id="schedule"
      className="border-b border-white/10 bg-[#111316] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#E14D2A]">Weekly Timetable</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F0] sm:text-4xl text-balance">
              Small-group sessions capped at twelve athletes.
            </h2>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#D1D5DB]">
            <Calendar className="w-4 h-4 text-[#E14D2A]" aria-hidden="true" />
            <span className="tabular-nums">
              {reservedCount === 0
                ? 'No sessions reserved yet'
                : `${reservedCount} session${reservedCount === 1 ? '' : 's'} reserved`}
            </span>
          </div>
        </div>

        {/* Controls Bar: Day Selector + Discipline Filter */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Day Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter schedule by day"
            className="flex items-center gap-1 overflow-x-auto rounded-lg border border-white/10 bg-[#0B0C0E] p-1"
          >
            {DAYS_OF_WEEK.map((day) => {
              const active = selectedDay === day.key;
              return (
                <button
                  key={day.key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onSelectDay(day.key)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E14D2A] cursor-pointer ${
                    active
                      ? 'bg-[#E14D2A] text-white'
                      : 'text-[#9CA3AF] hover:text-[#F4F4F0] hover:bg-white/5'
                  }`}
                >
                  {day.key}
                </button>
              );
            })}
          </div>

          {/* Discipline Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filter schedule by discipline"
            className="flex items-center gap-1 overflow-x-auto rounded-lg border border-white/10 bg-[#0B0C0E] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectCategory(category)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E14D2A] cursor-pointer ${
                    active
                      ? 'bg-[#22262C] text-[#F4F4F0]'
                      : 'text-[#9CA3AF] hover:text-[#F4F4F0] hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timetable Rows */}
        <div className="mt-6 overflow-hidden rounded-lg border border-white/10 bg-[#0B0C0E]">
          {filteredSessions.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-base font-medium text-[#F4F4F0]">
                No {selectedCategory} classes scheduled for {selectedDay}.
              </p>
              <p className="mt-1 text-sm text-[#9CA3AF]">
                Open Floor access remains available from 05:00 to 22:30, or view all disciplines for this day.
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                className="mt-5 inline-flex items-center justify-center rounded-md border border-white/15 px-4 py-2 text-xs font-medium text-[#F4F4F0] hover:bg-white/5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Show All Disciplines
              </button>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {filteredSessions.map((session) => {
                const isReserved = reservedIds.includes(session.id);
                const spotsRemaining = Math.max(
                  0,
                  session.spotsTotal - session.spotsTaken - (isReserved ? 1 : 0)
                );

                return (
                  <div
                    key={session.id}
                    className="grid grid-cols-1 items-center gap-4 px-6 py-5 transition-colors duration-150 hover:bg-white/[0.02] md:grid-cols-[120px_1fr_200px_160px]"
                  >
                    {/* Time & Duration */}
                    <div>
                      <p className="font-mono text-lg font-medium text-[#F4F4F0] tabular-nums">
                        {session.time}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#9CA3AF] tabular-nums">
                        {session.duration}
                      </p>
                    </div>

                    {/* Class Name & Unboxed Metadata */}
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#F4F4F0]">
                        {session.title}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#9CA3AF]">
                        <span>{session.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{session.room}</span>
                        <span aria-hidden="true">·</span>
                        <span>Coach {session.coach}</span>
                      </div>
                    </div>

                    {/* Remaining Spots */}
                    <div className="text-left md:text-right">
                      <p className="font-mono text-sm text-[#D1D5DB] tabular-nums">
                        {spotsRemaining} / {session.spotsTotal} open
                      </p>
                      <p className="mt-0.5 text-xs text-[#9CA3AF]">
                        {isReserved
                          ? 'Spot held for your trial'
                          : spotsRemaining <= 2
                          ? 'Filling quickly'
                          : 'Spots available'}
                      </p>
                    </div>

                    {/* Reserve Action */}
                    <div className="flex md:justify-end">
                      <button
                        type="button"
                        onClick={() => onToggleReservation(session.id)}
                        className={`inline-flex w-full md:w-auto items-center justify-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E14D2A] cursor-pointer ${
                          isReserved
                            ? 'border border-[#E14D2A] bg-[#E14D2A]/15 text-[#F4F4F0] hover:bg-[#E14D2A]/25'
                            : 'bg-[#1D2026] text-[#F4F4F0] hover:bg-[#E14D2A] hover:text-white'
                        }`}
                      >
                        {isReserved && (
                          <Check className="w-3.5 h-3.5 text-[#E14D2A]" aria-hidden="true" />
                        )}
                        <span>{isReserved ? 'Reserved' : 'Reserve Spot'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
