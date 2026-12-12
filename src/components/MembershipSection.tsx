import {useState} from 'react';
import {Check} from 'lucide-react';
import {MEMBERSHIP_PLANS} from '../data/gymData';

interface MembershipSectionProps {
  selectedPlanId: string;
  onSelectPlan: (planId: string) => void;
}

export function MembershipSection({
  selectedPlanId,
  onSelectPlan,
}: MembershipSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  return (
    <section
      id="membership"
      className="border-b border-white/10 bg-[#111316] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#E14D2A]">Membership Tiers</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F0] sm:text-4xl text-balance">
              Transparent pricing with zero initiation fees.
            </h2>
          </div>

          {/* Billing Cadence Segmented Control */}
          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex items-center gap-1 self-start rounded-lg border border-white/10 bg-[#0B0C0E] p-1 md:self-auto"
          >
            <button
              type="button"
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
              className={`rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E14D2A] cursor-pointer ${
                billing === 'monthly'
                  ? 'bg-[#22262C] text-[#F4F4F0]'
                  : 'text-[#9CA3AF] hover:text-[#F4F4F0]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={billing === 'annual'}
              onClick={() => setBilling('annual')}
              className={`rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E14D2A] cursor-pointer ${
                billing === 'annual'
                  ? 'bg-[#E14D2A] text-white'
                  : 'text-[#9CA3AF] hover:text-[#F4F4F0]'
              }`}
            >
              Annual (Save up to 14%)
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MEMBERSHIP_PLANS.map((plan) => {
            const price =
              billing === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
            const isSelected = selectedPlanId === plan.id;

            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-lg border p-6 lg:p-8 transition-colors duration-150 ${
                  plan.highlighted || isSelected
                    ? 'border-[#E14D2A]/70 bg-[#15181D]'
                    : 'border-white/10 bg-[#0B0C0E]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#F4F4F0]">
                      {plan.name}
                    </h3>
                    {plan.highlighted && (
                      <span className="text-xs font-medium text-[#E14D2A] whitespace-nowrap">
                        Recommended
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs text-[#9CA3AF]">{plan.cadenceNote}</p>

                  <div className="mt-6 flex items-baseline gap-2 border-b border-white/10 pb-6">
                    <span className="font-mono text-4xl font-medium tracking-tight text-[#F4F4F0] tabular-nums">
                      ${price}
                    </span>
                    <span className="text-sm text-[#9CA3AF]">
                      / month {billing === 'annual' ? '(billed annually)' : ''}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#B4B9C2]">
                    {plan.summary}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#D1D5DB]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#E14D2A]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.id)}
                  className={`mt-8 w-full rounded-md px-5 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer ${
                    plan.highlighted || isSelected
                      ? 'bg-[#E14D2A] text-white hover:bg-[#C94020]'
                      : 'border border-white/15 bg-[#16191F] text-[#F4F4F0] hover:bg-white/10'
                  }`}
                >
                  {isSelected ? 'Selected — Complete Trial Below' : `Start 7-Day Trial with ${plan.name}`}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
