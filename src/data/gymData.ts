export type DisciplineCategory = 'Strength' | 'Conditioning' | 'Mobility' | 'Hypertrophy';

export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface StudioMetric {
  value: string;
  label: string;
  detail: string;
}

export interface DisciplineItem {
  id: string;
  number: string;
  category: DisciplineCategory;
  title: string;
  duration: string;
  capacity: string;
  summary: string;
  equipment: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface ClassSession {
  id: string;
  day: DayKey;
  time: string;
  duration: string;
  title: string;
  category: DisciplineCategory;
  coach: string;
  room: string;
  spotsTotal: number;
  spotsTaken: number;
}

export interface CoachProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  credentials: string;
  specialty: string;
  bio: string;
  image?: string;
}

export interface MemberOutcome {
  id: string;
  memberName: string;
  program: string;
  duration: string;
  metric: string;
  quote: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  cadenceNote: string;
  summary: string;
  features: string[];
  highlighted?: boolean;
}

export const HERO_IMAGE = '/src/assets/images/hero_gym_interior_1797095553530.jpg';

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: '18,500 sq ft',
    label: 'Training Floor',
    detail: '14 calibrated oak lifting platforms and 40m indoor sled turf',
  },
  {
    value: '12 Max',
    label: 'Athletes per Session',
    detail: 'Capped small-group coaching for form feedback on every set',
  },
  {
    value: '05:00 – 22:30',
    label: 'Daily Open Hours',
    detail: 'Keyless member access 365 days a year in the Pearl District',
  },
  {
    value: '94%',
    label: '12-Month Retention',
    detail: 'Measured across active studio and coaching members in 2026',
  },
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'olympic-strength',
    number: '01.',
    category: 'Strength',
    title: 'Olympic Strength & Barbell',
    duration: '60 min',
    capacity: 'Cap 12',
    summary:
      'Structured 12-week progressive overload cycles built around squat, press, hinge, and Olympic pull mechanics using competition-grade Eleiko bars and calibrated plates.',
    equipment: '14 Oak Platforms · Competition Plates · Velocity Trackers',
    image: '/src/assets/images/discipline_strength_1797095558459.jpg',
    imageAlt: 'Calibrated barbell plates on a dark oak Olympic lifting platform',
    featured: true,
  },
  {
    id: 'metabolic-conditioning',
    number: '02.',
    category: 'Conditioning',
    title: 'Metabolic Conditioning',
    duration: '50 min',
    capacity: 'Cap 14',
    summary:
      'Threshold intervals combining heavy sled drives, SkiErgs, Concept2 rowers, and kettlebell complexes to expand aerobic capacity and anaerobic repeatability.',
    equipment: '40m Sprint Turf · Prowler Sleds · Concept2 Ergs',
    image: '/src/assets/images/discipline_conditioning_1797095558621.jpg',
    imageAlt: 'Athlete driving a weighted sled across indoor black sprint turf',
  },
  {
    id: 'recovery-lab',
    number: '03.',
    category: 'Mobility',
    title: 'Mobility & Recovery Lab',
    duration: '45 min',
    capacity: 'Cap 10',
    summary:
      'Guided end-range joint control, breathwork, and contrast hydrotherapy pairing a 39°F slate cold plunge with full-spectrum cedar infrared saunas.',
    equipment: '39°F Slate Plunge · Cedar Saunas · End-Range Mobility',
    image: '/src/assets/images/discipline_recovery_1797095557729.jpg',
    imageAlt: 'Minimalist concrete recovery suite with cold plunge pool and cedarwood sauna',
  },
  {
    id: 'athletic-hypertrophy',
    number: '04.',
    category: 'Hypertrophy',
    title: 'Athletic Hypertrophy',
    duration: '55 min',
    capacity: 'Cap 12',
    summary:
      'Controlled eccentric tempo training and unilateral accessory blocks engineered to add resilient lean mass, tendon stiffness, and shoulder-hip symmetry.',
    equipment: 'Prime Plate-Loaded Machines · Dumbbells to 150 lb · Cable Towers',
  },
];

export const DAYS_OF_WEEK: {key: DayKey; label: string}[] = [
  {key: 'Mon', label: 'Monday'},
  {key: 'Tue', label: 'Tuesday'},
  {key: 'Wed', label: 'Wednesday'},
  {key: 'Thu', label: 'Thursday'},
  {key: 'Fri', label: 'Friday'},
  {key: 'Sat', label: 'Saturday'},
  {key: 'Sun', label: 'Sunday'},
];

export const CLASS_SCHEDULE: ClassSession[] = [
  // Monday
  {id: 'mon-0600', day: 'Mon', time: '06:00', duration: '60 min', title: 'Foundational Barbell Strength', category: 'Strength', coach: 'Marcus Vance', room: 'Main Platform Bay', spotsTotal: 12, spotsTaken: 9},
  {id: 'mon-0730', day: 'Mon', time: '07:30', duration: '50 min', title: 'Turf Engine & Sled Intervals', category: 'Conditioning', coach: 'Elena Rostova', room: '40m Sprint Turf', spotsTotal: 14, spotsTaken: 10},
  {id: 'mon-1200', day: 'Mon', time: '12:00', duration: '55 min', title: 'Upper Push / Pull Hypertrophy', category: 'Hypertrophy', coach: 'Devon Brooks', room: 'Accessory Floor', spotsTotal: 12, spotsTaken: 7},
  {id: 'mon-1730', day: 'Mon', time: '17:30', duration: '60 min', title: 'Olympic Strength & Barbell', category: 'Strength', coach: 'Marcus Vance', room: 'Main Platform Bay', spotsTotal: 12, spotsTaken: 11},
  {id: 'mon-1900', day: 'Mon', time: '19:00', duration: '45 min', title: 'Joint Mobility & Contrast Reset', category: 'Mobility', coach: 'Elena Rostova', room: 'Recovery Suite', spotsTotal: 10, spotsTaken: 6},
  // Tuesday
  {id: 'tue-0600', day: 'Tue', time: '06:00', duration: '50 min', title: 'Threshold Erg & Kettlebell', category: 'Conditioning', coach: 'Elena Rostova', room: '40m Sprint Turf', spotsTotal: 14, spotsTaken: 8},
  {id: 'tue-0800', day: 'Tue', time: '08:00', duration: '55 min', title: 'Lower Body Hypertrophy', category: 'Hypertrophy', coach: 'Devon Brooks', room: 'Accessory Floor', spotsTotal: 12, spotsTaken: 5},
  {id: 'tue-1730', day: 'Tue', time: '17:30', duration: '60 min', title: 'Deadlift & Posterior Chain', category: 'Strength', coach: 'Marcus Vance', room: 'Main Platform Bay', spotsTotal: 12, spotsTaken: 9},
  {id: 'tue-1845', day: 'Tue', time: '18:45', duration: '45 min', title: 'Thoracic & Hip Capsule Lab', category: 'Mobility', coach: 'Elena Rostova', room: 'Recovery Suite', spotsTotal: 10, spotsTaken: 4},
  // Wednesday
  {id: 'wed-0600', day: 'Wed', time: '06:00', duration: '60 min', title: 'Squat Velocity & Power', category: 'Strength', coach: 'Marcus Vance', room: 'Main Platform Bay', spotsTotal: 12, spotsTaken: 8},
  {id: 'wed-1200', day: 'Wed', time: '12:00', duration: '50 min', title: 'Aerobic Base 45', category: 'Conditioning', coach: 'Devon Brooks', room: '40m Sprint Turf', spotsTotal: 14, spotsTaken: 9},
  {id: 'wed-1730', day: 'Wed', time: '17:30', duration: '55 min', title: 'Athletic Hypertrophy Split', category: 'Hypertrophy', coach: 'Devon Brooks', room: 'Accessory Floor', spotsTotal: 12, spotsTaken: 10},
  {id: 'wed-1900', day: 'Wed', time: '19:00', duration: '45 min', title: 'Sauna Breathwork & Plunge', category: 'Mobility', coach: 'Elena Rostova', room: 'Recovery Suite', spotsTotal: 10, spotsTaken: 8},
  // Thursday
  {id: 'thu-0600', day: 'Thu', time: '06:00', duration: '50 min', title: 'Heavy Sled & Carry Matrix', category: 'Conditioning', coach: 'Elena Rostova', room: '40m Sprint Turf', spotsTotal: 14, spotsTaken: 7},
  {id: 'thu-1200', day: 'Thu', time: '12:00', duration: '60 min', title: 'Overhead Press & Pulls', category: 'Strength', coach: 'Marcus Vance', room: 'Main Platform Bay', spotsTotal: 12, spotsTaken: 6},
  {id: 'thu-1800', day: 'Thu', time: '18:00', duration: '55 min', title: 'Unilateral Power & Core', category: 'Hypertrophy', coach: 'Devon Brooks', room: 'Accessory Floor', spotsTotal: 12, spotsTaken: 9},
  // Friday
  {id: 'fri-0600', day: 'Fri', time: '06:00', duration: '60 min', title: 'Full-Body Barbell Benchmark', category: 'Strength', coach: 'Marcus Vance', room: 'Main Platform Bay', spotsTotal: 12, spotsTaken: 10},
  {id: 'fri-0730', day: 'Fri', time: '07:30', duration: '50 min', title: 'Partner Turf Conditioning', category: 'Conditioning', coach: 'Elena Rostova', room: '40m Sprint Turf', spotsTotal: 14, spotsTaken: 11},
  {id: 'fri-1630', day: 'Fri', time: '16:30', duration: '45 min', title: 'Week-End Decompression', category: 'Mobility', coach: 'Elena Rostova', room: 'Recovery Suite', spotsTotal: 10, spotsTaken: 5},
  // Saturday
  {id: 'sat-0800', day: 'Sat', time: '08:00', duration: '60 min', title: 'Saturday Olympic Lifting Club', category: 'Strength', coach: 'Marcus Vance', room: 'Main Platform Bay', spotsTotal: 12, spotsTaken: 9},
  {id: 'sat-0930', day: 'Sat', time: '09:30', duration: '50 min', title: '90-Minute Engine Builder', category: 'Conditioning', coach: 'Devon Brooks', room: '40m Sprint Turf', spotsTotal: 14, spotsTaken: 12},
  {id: 'sat-1100', day: 'Sat', time: '11:00', duration: '55 min', title: 'Arm, Shoulder & Posterior Focus', category: 'Hypertrophy', coach: 'Devon Brooks', room: 'Accessory Floor', spotsTotal: 12, spotsTaken: 6},
  // Sunday
  {id: 'sun-0900', day: 'Sun', time: '09:00', duration: '45 min', title: 'Sunday Mobility & Contrast Lab', category: 'Mobility', coach: 'Elena Rostova', room: 'Recovery Suite', spotsTotal: 10, spotsTaken: 7},
  {id: 'sun-1030', day: 'Sun', time: '10:30', duration: '60 min', title: 'Open Barbell Coaching Hour', category: 'Strength', coach: 'Marcus Vance', room: 'Main Platform Bay', spotsTotal: 12, spotsTaken: 5},
];

export const COACHES: CoachProfile[] = [
  {
    id: 'marcus-vance',
    name: 'Marcus Vance',
    initials: 'MV',
    role: 'Head of Strength & Programming',
    credentials: 'CSCS · USAW-L2 · 14 Years Coaching',
    specialty: 'Barbell biomechanics & periodized strength cycles',
    bio: 'Former collegiate strength coordinator who designs Foundry Athletic’s 12-week progressive programming blocks and leads morning Olympic lifting sessions.',
    image: '/src/assets/images/coach_portrait_lead_1797095557280.jpg',
  },
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    initials: 'ER',
    role: 'Director of Conditioning & Recovery',
    credentials: 'M.S. Exercise Physiology · FRCms',
    specialty: 'Lactate threshold pacing & joint mobility',
    bio: 'Specializes in bridging high-output turf conditioning with nervous system downregulation through controlled breathwork and contrast hydrotherapy.',
  },
  {
    id: 'devon-brooks',
    name: 'Devon Brooks',
    initials: 'DB',
    role: 'Senior Hypertrophy Coach',
    credentials: 'NSCA-CPT · Precision Nutrition L2',
    specialty: 'Structural balance & lean mass development',
    bio: 'Focuses on tempo-driven resistance training, joint-friendly mechanical tension, and sustainable nutrition habits for busy professionals.',
  },
];

export const MEMBER_OUTCOMES: MemberOutcome[] = [
  {
    id: 'outcome-1',
    memberName: 'Claire Henderson',
    program: 'Olympic Strength & Barbell',
    duration: '16 Weeks',
    metric: '+65 lb Squat / Zero Lower-Back Flare-Ups',
    quote:
      'Before joining Foundry, I stalled on my squat for two years. After a biomechanical brace review and two 8-week blocks with Marcus, my back squat moved from 145 lb to 210 lb completely pain-free.',
  },
  {
    id: 'outcome-2',
    memberName: 'Tariq Al-Mansoor',
    program: 'Conditioning + Recovery Lab',
    duration: '12 Weeks',
    metric: '-18 sec 2K Row / Resting HR 64 to 52 bpm',
    quote:
      'The capped class sizes changed everything. Elena adjusted my pacing splits on the erg and paired Tuesday intervals with structured plunge recovery so I actually recovered between heavy sessions.',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'open-floor',
    name: 'Open Floor',
    monthlyPrice: 145,
    annualPrice: 125,
    cadenceNote: 'Full keyless floor access',
    summary: 'Unlimited access to all 14 lifting platforms, turf lanes, and plate-loaded strength equipment from 05:00 to 22:30.',
    features: [
      'Daily access 05:00 – 22:30, 365 days',
      '14 calibrated Eleiko barbell platforms',
      '40m indoor sled turf & Concept2 erg bay',
      'Quarterly movement & mobility screening',
    ],
  },
  {
    id: 'all-access',
    name: 'All-Access Studio',
    monthlyPrice: 225,
    annualPrice: 195,
    cadenceNote: 'Most popular for structured progress',
    summary: 'Unlimited small-group coached classes across all four disciplines, full Open Floor access, and daily Recovery Lab reservations.',
    features: [
      'Unlimited Strength, Conditioning & Hypertrophy classes',
      'Daily Cedar Infrared Sauna & 39°F Cold Plunge',
      'Full Open Floor access + digital programming log',
      '1 monthly 30-minute coach check-in',
    ],
    highlighted: true,
  },
  {
    id: 'performance',
    name: '1-on-1 Performance',
    monthlyPrice: 480,
    annualPrice: 430,
    cadenceNote: 'Dedicated coach & custom periodization',
    summary: 'Everything in All-Access Studio paired with four private 60-minute coaching sessions per month and individualized programming.',
    features: [
      '4 private 60-min coaching sessions monthly',
      'Custom 12-week strength & conditioning block',
      'Unlimited classes, Open Floor & Recovery Lab',
      'Body composition & force-plate asymmetry testing',
    ],
  },
];
