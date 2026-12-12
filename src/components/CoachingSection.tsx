import {COACHES, MEMBER_OUTCOMES} from '../data/gymData';
import {MediaFrame} from './MediaFrame';

export function CoachingSection() {
  const leadCoach = COACHES[0];
  const assistantCoaches = COACHES.slice(1);

  return (
    <section
      id="coaching"
      className="border-b border-white/10 bg-[#0B0C0E] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#E14D2A]">Coaching &amp; Outcomes</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F0] sm:text-4xl text-balance">
            Credentialed coaches accountable to measurable member progress.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
            Every coach on our floor holds accredited strength or exercise physiology credentials and conducts quarterly movement assessments for active members.
          </p>
        </div>

        {/* Coaching Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Lead Coach Feature Card */}
          <article className="lg:col-span-7 grid grid-cols-1 overflow-hidden rounded-lg border border-white/10 bg-[#131518] sm:grid-cols-5">
            <div className="sm:col-span-2">
              <MediaFrame
                src={leadCoach.image}
                alt={`Portrait of ${leadCoach.name}, ${leadCoach.role}`}
                aspectClass="h-full min-h-[280px]"
                fallbackTitle={leadCoach.name}
                fallbackSubtitle={leadCoach.role}
              />
            </div>
            <div className="flex flex-col justify-between p-6 sm:col-span-3 lg:p-8">
              <div>
                <p className="text-xs text-[#9CA3AF]">{leadCoach.credentials}</p>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F0]">
                  {leadCoach.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#E14D2A]">
                  {leadCoach.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#D1D5DB]">
                  {leadCoach.bio}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="text-xs text-[#9CA3AF]">Primary Focus</p>
                <p className="mt-1 text-sm font-medium text-[#F4F4F0]">
                  {leadCoach.specialty}
                </p>
              </div>
            </div>
          </article>

          {/* Fellow Coaches Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {assistantCoaches.map((coach) => (
              <article
                key={coach.id}
                className="flex flex-1 flex-col justify-between rounded-lg border border-white/10 bg-[#131518] p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#9CA3AF]">{coach.credentials}</p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F4F4F0]">
                        {coach.name}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#E14D2A]">
                        {coach.role}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-white/10 bg-[#1A1D22] font-display text-base font-bold text-[#F4F4F0]"
                    >
                      {coach.initials}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#B4B9C2]">
                    {coach.bio}
                  </p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <p className="text-xs text-[#9CA3AF]">
                    Specialty: <span className="text-[#D1D5DB]">{coach.specialty}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Claim-to-Proof Adjacency: Member Outcomes */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {MEMBER_OUTCOMES.map((outcome) => (
            <blockquote
              key={outcome.id}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#111316] p-6 lg:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <span className="font-mono text-sm font-medium text-[#F4F4F0] tabular-nums">
                    {outcome.metric}
                  </span>
                  <span className="text-xs text-[#9CA3AF] tabular-nums">
                    {outcome.program} · {outcome.duration}
                  </span>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
                  “{outcome.quote}”
                </p>
              </div>
              <footer className="mt-5 text-xs font-medium text-[#9CA3AF]">
                {outcome.memberName} · Active Member
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
