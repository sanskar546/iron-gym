import {useEffect, useRef, useState} from 'react';
import {CoachingSection} from './components/CoachingSection';
import {DisciplinesSection} from './components/DisciplinesSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {MembershipSection} from './components/MembershipSection';
import {ScheduleSection} from './components/ScheduleSection';
import {TrialSection, type TrialSubmission} from './components/TrialSection';
import type {DayKey, DisciplineCategory} from './data/gymData';

const RESERVED_STORAGE_KEY = 'foundry_reserved_classes_v1';
const TRIAL_STORAGE_KEY = 'foundry_trial_submission_v1';

export default function App() {
  const [selectedDay, setSelectedDay] = useState<DayKey>('Mon');
  const [selectedCategory, setSelectedCategory] = useState<DisciplineCategory | 'All'>('All');
  const [selectedPlanId, setSelectedPlanId] = useState<string>('all-access');

  const [reservedIds, setReservedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(RESERVED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [savedSubmission, setSavedSubmission] = useState<TrialSubmission | null>(() => {
    try {
      const raw = localStorage.getItem(TRIAL_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as TrialSubmission) : null;
    } catch {
      return null;
    }
  });

  const trialNameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(RESERVED_STORAGE_KEY, JSON.stringify(reservedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [reservedIds]);

  function handleSaveSubmission(submission: TrialSubmission | null) {
    setSavedSubmission(submission);
    try {
      if (submission) {
        localStorage.setItem(TRIAL_STORAGE_KEY, JSON.stringify(submission));
      } else {
        localStorage.removeItem(TRIAL_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }

  function handleToggleReservation(sessionId: string) {
    setReservedIds((prev) =>
      prev.includes(sessionId)
        ? prev.filter((id) => id !== sessionId)
        : [...prev, sessionId]
    );
  }

  function handleJumpToTrial(planId?: string) {
    if (planId) {
      setSelectedPlanId(planId);
    }
    const trialEl = document.getElementById('trial');
    if (trialEl) {
      trialEl.scrollIntoView({behavior: 'smooth'});
    }
    window.setTimeout(() => {
      trialNameInputRef.current?.focus();
    }, 350);
  }

  function handleSelectDisciplineFromGrid(category: DisciplineCategory) {
    setSelectedCategory(category);
    const scheduleEl = document.getElementById('schedule');
    if (scheduleEl) {
      scheduleEl.scrollIntoView({behavior: 'smooth'});
    }
  }

  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#F4F4F0]">
      <Header onOpenTrial={() => handleJumpToTrial()} />
      <main>
        <HeroSection onOpenTrial={() => handleJumpToTrial()} />
        <DisciplinesSection onSelectDiscipline={handleSelectDisciplineFromGrid} />
        <ScheduleSection
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          reservedIds={reservedIds}
          onToggleReservation={handleToggleReservation}
        />
        <CoachingSection />
        <MembershipSection
          selectedPlanId={selectedPlanId}
          onSelectPlan={(planId) => handleJumpToTrial(planId)}
        />
        <TrialSection
          selectedPlanId={selectedPlanId}
          onSelectPlan={setSelectedPlanId}
          nameInputRef={trialNameInputRef}
          savedSubmission={savedSubmission}
          onSaveSubmission={handleSaveSubmission}
        />
      </main>
      <Footer />
    </div>
  );
}
