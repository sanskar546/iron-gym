import {useState, type FormEvent, type RefObject} from 'react';
import {CheckCircle2, AlertCircle} from 'lucide-react';
import {MEMBERSHIP_PLANS} from '../data/gymData';

export interface TrialSubmission {
  fullName: string;
  email: string;
  phone: string;
  planId: string;
  goal: string;
  submittedAt: string;
}

interface TrialSectionProps {
  selectedPlanId: string;
  onSelectPlan: (planId: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
  savedSubmission: TrialSubmission | null;
  onSaveSubmission: (submission: TrialSubmission | null) => void;
}

export function TrialSection({
  selectedPlanId,
  onSelectPlan,
  nameInputRef,
  savedSubmission,
  onSaveSubmission,
}: TrialSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('Strength & Barbell');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedPlan =
    MEMBERSHIP_PLANS.find((plan) => plan.id === selectedPlanId) ??
    MEMBERSHIP_PLANS[1];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (digitsOnly.length < 7) {
      setErrorMessage('Please enter a valid phone number with at least 7 digits.');
      return;
    }

    const submission: TrialSubmission = {
      fullName: trimmedName,
      email: trimmedEmail,
      phone: phone.trim(),
      planId: selectedPlan.id,
      goal,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    onSaveSubmission(submission);
  }

  return (
    <section
      id="trial"
      className="border-b border-white/10 bg-[#0B0C0E] py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-10">
        {/* Left Context */}
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#E14D2A]">7-Day Intro Pass</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F0] sm:text-4xl text-balance">
            Book your onboarding session and first week on the floor.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#B4B9C2]">
            Every 7-day trial begins with a 25-minute movement screen and equipment walkthrough with a coach so your first training session is calibrated to your current mechanics.
          </p>

          <dl className="mt-8 space-y-5 border-t border-white/10 pt-6 text-sm">
            <div>
              <dt className="text-xs text-[#9CA3AF]">Studio Location</dt>
              <dd className="mt-1 font-medium text-[#F4F4F0]">
                418 NW 11th Ave, Pearl District, Portland
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#9CA3AF]">Member Access Hours</dt>
              <dd className="mt-1 font-mono text-[#F4F4F0] tabular-nums">
                05:00 – 22:30 Daily (Mon–Sun)
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#9CA3AF]">Direct Desk</dt>
              <dd className="mt-1 font-mono text-[#F4F4F0] tabular-nums">
                (503) 555-0194 · hello@foundryathletic.club
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Form or Confirmation */}
        <div className="lg:col-span-7">
          {savedSubmission ? (
            <div
              role="status"
              className="rounded-lg border border-white/15 bg-[#131518] p-6 sm:p-8"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#E14D2A]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#F4F4F0]">
                    7-Day Trial Pass Reserved
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D1D5DB]">
                    We’ve logged your onboarding request for{' '}
                    <span className="font-semibold text-white">
                      {savedSubmission.fullName}
                    </span>{' '}
                    and sent check-in instructions to{' '}
                    <span className="font-mono text-white">
                      {savedSubmission.email}
                    </span>
                    .
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 border-y border-white/10 py-5 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-[#9CA3AF]">Selected Track</p>
                  <p className="mt-1 text-sm font-medium text-[#F4F4F0]">
                    {MEMBERSHIP_PLANS.find((p) => p.id === savedSubmission.planId)
                      ?.name ?? 'All-Access Studio'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#9CA3AF]">Primary Goal</p>
                  <p className="mt-1 text-sm font-medium text-[#F4F4F0]">
                    {savedSubmission.goal}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#9CA3AF]">Submitted</p>
                  <p className="mt-1 font-mono text-sm text-[#F4F4F0] tabular-nums">
                    {savedSubmission.submittedAt}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSaveSubmission(null)}
                  className="rounded-md border border-white/15 px-4 py-2 text-xs font-medium text-[#F4F4F0] hover:bg-white/5 cursor-pointer"
                >
                  Update Details
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-white/10 bg-[#131518] p-6 sm:p-8"
            >
              {errorMessage && (
                <div
                  role="alert"
                  className="mb-6 flex items-center gap-2.5 rounded-md border border-[#E14D2A]/60 bg-[#E14D2A]/10 px-4 py-3 text-sm text-[#FCA5A5]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#E14D2A]" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="trial-full-name"
                    className="block text-xs font-medium text-[#D1D5DB]"
                  >
                    Full Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="trial-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jordan Mercer"
                    className="mt-2 w-full rounded-md border border-white/15 bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#F4F4F0] placeholder:text-[#6B7280] focus:border-[#E14D2A] focus:outline-none focus:ring-1 focus:ring-[#E14D2A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="trial-email"
                    className="block text-xs font-medium text-[#D1D5DB]"
                  >
                    Email Address
                  </label>
                  <input
                    id="trial-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@example.com"
                    className="mt-2 w-full rounded-md border border-white/15 bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#F4F4F0] placeholder:text-[#6B7280] focus:border-[#E14D2A] focus:outline-none focus:ring-1 focus:ring-[#E14D2A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="trial-phone"
                    className="block text-xs font-medium text-[#D1D5DB]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="trial-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(503) 555-0148"
                    className="mt-2 w-full rounded-md border border-white/15 bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#F4F4F0] placeholder:text-[#6B7280] focus:border-[#E14D2A] focus:outline-none focus:ring-1 focus:ring-[#E14D2A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="trial-plan"
                    className="block text-xs font-medium text-[#D1D5DB]"
                  >
                    Membership Interest
                  </label>
                  <select
                    id="trial-plan"
                    value={selectedPlanId}
                    onChange={(e) => onSelectPlan(e.target.value)}
                    className="mt-2 w-full rounded-md border border-white/15 bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#F4F4F0] focus:border-[#E14D2A] focus:outline-none focus:ring-1 focus:ring-[#E14D2A]"
                  >
                    {MEMBERSHIP_PLANS.map((plan) => (
                      <option key={plan.id} value={plan.id}>
                        {plan.name} (${plan.monthlyPrice}/mo)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="trial-goal"
                  className="block text-xs font-medium text-[#D1D5DB]"
                >
                  Primary Training Focus
                </label>
                <select
                  id="trial-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="mt-2 w-full rounded-md border border-white/15 bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#F4F4F0] focus:border-[#E14D2A] focus:outline-none focus:ring-1 focus:ring-[#E14D2A]"
                >
                  <option value="Strength & Barbell">Strength &amp; Barbell</option>
                  <option value="Metabolic Conditioning">Metabolic Conditioning</option>
                  <option value="Athletic Hypertrophy">Athletic Hypertrophy</option>
                  <option value="Mobility & Contrast Recovery">Mobility &amp; Contrast Recovery</option>
                  <option value="1-on-1 Performance Coaching">1-on-1 Performance Coaching</option>
                </select>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#9CA3AF]">
                  No credit card required for your 7-day studio trial.
                </p>
                <button
                  type="submit"
                  className="rounded-md bg-[#E14D2A] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C94020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  Confirm 7-Day Trial
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
