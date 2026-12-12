export function Footer() {
  return (
    <footer className="bg-[#0B0C0E] py-12">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <p className="font-display text-xl font-bold tracking-tight text-[#F4F4F0]">
            Foundry Athletic Club
          </p>
          <p className="mt-1 text-xs text-[#9CA3AF]">
            418 NW 11th Ave, Portland, OR · Open 05:00 – 22:30 Daily
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs text-[#9CA3AF]"
        >
          <a href="#disciplines" className="hover:text-[#F4F4F0] transition-colors">
            Disciplines
          </a>
          <a href="#schedule" className="hover:text-[#F4F4F0] transition-colors">
            Schedule
          </a>
          <a href="#coaching" className="hover:text-[#F4F4F0] transition-colors">
            Coaching
          </a>
          <a href="#membership" className="hover:text-[#F4F4F0] transition-colors">
            Membership
          </a>
          <a href="#trial" className="hover:text-[#F4F4F0] transition-colors">
            Book Trial
          </a>
        </nav>

        <p className="text-xs text-[#6B7280]">
          © 2026 Foundry Athletic Club. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
