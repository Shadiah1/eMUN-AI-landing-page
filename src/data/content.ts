import { TrackStep, ResearchMilestone } from '../types';

export const HERO_CONTENT = {
  badge: "AI-Powered Sickle Cell & Chronic Care Companion",
  headline: "Meet eMuN — Your AI Health Companion.",
  subheadline: "Turning everyday health data into personalized insights and meaningful action.",
  summary: "eMuN bridges the crucial gap between hospital visits with friendly conversational AI, gamified daily check-ins, and actionable risk pattern detection — empowering patients, caregivers, and clinicians together.",
  stats: [
    { label: "Research Pilot Participants", value: "90+", suffix: "Patients & Caregivers" },
    { label: "Daily Data Check-in Time", value: "< 90s", suffix: "Gamified & Frictionless" },
    { label: "Mulago Hospital Clinic Pilot", value: "Nov '23 – Nov '24", suffix: "12-Month Research Cycle" },
    { label: "Global Reach Vision", value: "Uganda → Worldwide", suffix: "Universal Chronic Care" }
  ]
};

export const CORE_JOURNEY_STEPS: TrackStep[] = [
  {
    id: "track",
    stepNumber: "01",
    title: "Track",
    subtitle: "Effortless Daily Check-ins",
    description: "Instead of overwhelming medical forms, users track hydration, sleep, pain levels, mood, and medications through intuitive taps, emojis, voice notes, and friendly chats with eMuN Doctor.",
    iconName: "Sparkles",
    metric: "Under 90 seconds daily",
    badgeColor: "bg-teal-50 text-teal-700 border-teal-200"
  },
  {
    id: "understand",
    stepNumber: "02",
    title: "Understand",
    subtitle: "Contextual Health Baselines",
    description: "eMuN normalizes patient-generated health data (PGHD) alongside local weather, temperature shifts, physical exertion, and hydration patterns to map each person's unique baseline.",
    iconName: "BrainCircuit",
    metric: "Contextual correlation engine",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200"
  },
  {
    id: "predict",
    stepNumber: "03",
    title: "Predict",
    subtitle: "Early Pattern & Risk Alerts",
    description: "Machine learning models identify subtle deviations in sleep quality, fluid intake, and reported stiffness days before a painful vaso-occlusive crisis (VOC) episode typically triggers.",
    iconName: "TrendingUp",
    metric: "Proactive risk indicators",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200"
  },
  {
    id: "recommend",
    stepNumber: "04",
    title: "Recommend",
    subtitle: "Personalized Nudges",
    description: "Delivers tailored, bite-sized micro-recommendations — such as targeted hydration goals, warm layer reminders, pacing physical tasks, or prompt medication adherence.",
    iconName: "HeartHandshake",
    metric: "Context-aware health tips",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200"
  },
  {
    id: "act",
    stepNumber: "05",
    title: "Act",
    subtitle: "Empowered Patient & Clinician Action",
    description: "Generates clean, structured health summary reports for clinic visits, enabling doctors and caregivers to make informed clinical decisions based on real longitudinal data.",
    iconName: "Activity",
    metric: "Clinician-ready PDF & charts",
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200"
  }
];

export const PROBLEM_POINTS = [
  {
    title: "The 90-Day Clinical Blind Spot",
    description: "Patients only see their specialist every 3 to 6 months. Between visits, subtle health declines and daily fluctuations remain invisible until an emergency hospital admission occurs.",
    icon: "ClockAlert",
    tag: "Care Discontinuity"
  },
  {
    title: "High Cognitive Burden of Manual Tracking",
    description: "Paper logs and dense spreadsheets are exhausting for patients and caregivers during pain episodes or busy school/work schedules, leading to low adherence and fragmented data.",
    icon: "FileX2",
    tag: "Patient Fatigue"
  },
  {
    title: "Invisible Environmental & Lifestyle Triggers",
    description: "In sickle cell disease, sudden cold temperatures, dehydration, physical fatigue, and stress are prime crisis triggers, yet patients lack real-time predictive warnings.",
    icon: "CloudSunRain",
    tag: "Unseen Triggers"
  },
  {
    title: "Fragmented Caregiver-Doctor Communication",
    description: "Clinicians often rely on vague patient recall during 10-minute consultations, making it difficult to assess chronic medication efficacy or disease trajectory.",
    icon: "UsersRound",
    tag: "Information Asymmetry"
  }
];

export const RESEARCH_MILESTONES: ResearchMilestone[] = [
  {
    period: "Nov 2023 – Nov 2024",
    title: "Mulago Sickle Cell Clinic Pilot Study",
    partner: "Mulago National Referral Hospital Sickle Cell Clinic",
    description: "Conducted field research and pilot validation directly with patients and healthcare workers at Uganda's foremost sickle cell center, focusing on patient tracking adherence and user experience.",
    badge: "12-Month Clinical Engagement",
    highlights: [
      "Engaged 90 active research participants (patients & caregivers)",
      "Tested conversational AI check-in feasibility in low-bandwidth environments",
      "Mapped user preferences for emoji vs text vs voice inputs",
      "Gathered feedback from practicing hematologists and clinical officers"
    ]
  },
  {
    period: "2024 – 2025",
    title: "Makerere Innovation and Incubation Centre (MIIC)",
    partner: "Makerere University / MIIC Incubator",
    description: "Supported through rigorous technical mentoring, venture incubation, and health-tech prototyping frameworks at East Africa's premier academic innovation hub.",
    badge: "Ecosystem Incubation",
    highlights: [
      "Architecture design for resilient low-power mobile synchronization",
      "Ethics and data governance framework for African pediatric health data",
      "Product design iteration based on patient community feedback"
    ]
  },
  {
    period: "2024 – 2026",
    title: "GGNET Academic Research & Conference Presentations",
    partner: "Global Genomics and Health Networks",
    description: "Presented research abstracts, scientific posters, and participatory health-tech findings at regional and international biomedical conferences.",
    badge: "Scientific Peer Engagement",
    highlights: [
      "Scientific poster presentations highlighting digital health companion adoption",
      "Abstract submissions on AI-assisted chronic disease longitudinal tracking",
      "Collaborative dialogue with international sickle cell research consortiums"
    ]
  },
  {
    period: "2026 & Beyond (Ongoing)",
    title: "AI Pattern Modeling & Wearable Sensor Integration",
    partner: "eMuN AI R&D Labs",
    description: "Advancing machine learning pattern recognition algorithms and prototyping non-invasive low-cost wearable sensor integrations tailored for African and global resource constraints.",
    badge: "Active R&D",
    highlights: [
      "Passive pulse and SpO2 skin temperature data aggregation models",
      "Personalized crisis risk scoring engines currently in development",
      "Interoperable FHIR / HL7 clinical export protocols"
    ]
  }
];

export const RECOGNITIONS = [
  {
    title: "Junior Achievement Uganda — Afriinnovate Challenge",
    award: "US$ 2,500 Innovation Prize Winner",
    year: "Verified Achievement",
    type: "Award",
    description: "Recognized as a standout young health-tech innovation emerging from Uganda, awarded seed grant funding to accelerate early mobile app prototyping and patient testing.",
    icon: "Trophy",
    verified: true
  },
  {
    title: "Makerere Innovation and Incubation Centre (MIIC)",
    award: "Incubation Cohort & Mentorship",
    year: "Ecosystem Partner",
    type: "Incubation",
    description: "Admitted into MIIC's health innovation pipeline for specialized business coaching, clinical governance advisory, and technical architecture reviews.",
    icon: "Building2",
    verified: true
  },
  {
    title: "Global Health Innovation Accelerators & Fellowships",
    award: "Active Application & Development Programs",
    year: "Ongoing Development",
    type: "Pipeline",
    description: "Actively participating in pan-African and global health-tech challenge pipelines, academic fellowship programs, and non-dilutive research grant applications.",
    icon: "Rocket",
    verified: true
  }
];

export const MOTHER_ORG_INFO = {
  name: "Malaika Children Initiative (MCI)",
  tagline: "Rooted in Community. Driven by Empathy.",
  description: "eMuN AI was conceived out of the lived grassroots realities witnessed by the team at Malaika Children Initiative — a registered community non-profit organization in Uganda dedicated to vulnerable children, youth empowerment, education, and healthcare outreach.",
  lineage: [
    {
      title: "Malaika Children Initiative",
      role: "Grassroots Foundation",
      desc: "Direct community outreach, supporting families affected by chronic illness, educational sponsorship, and youth advocacy in Uganda."
    },
    {
      title: "Education + Youth + Community Impact",
      role: "Identifying Unmet Needs",
      desc: "Witnessing children with sickle cell repeatedly missing school, enduring excruciating pain crises in silence, and facing stigma."
    },
    {
      title: "Health + Innovation Incubation",
      role: "The Technological Spark",
      desc: "Asking the crucial question: How can modern AI and mobile technology empower every child and family to anticipate pain crises before they strike?"
    },
    {
      title: "eMuN AI (Distinct Global Health-Tech Startup)",
      role: "Dedicated Technology Entity",
      desc: "Operating as an independent, scalable health-tech venture with dedicated governance, R&D, and engineering to serve patients worldwide."
    }
  ]
};

export const GLOBAL_VISION = {
  headline: "Born in Uganda. Built for the world.",
  subtext: "While sickle cell disease has its highest genetic prevalence in Sub-Saharan Africa (where over 300,000 babies are born with the condition annually), chronic pain, thalassemia, and long-term care management are urgent global crises spanning Africa, India, the Middle East, the Mediterranean, the Americas, and Europe.",
  pillars: [
    {
      region: "Sub-Saharan Africa",
      stat: "300,000+",
      sub: "Annual SCD Births",
      desc: "Deploying lightweight, offline-first mobile AI companions accessible on entry-level Android devices and via SMS/USSD bridges."
    },
    {
      region: "India & Middle East",
      stat: "Millions",
      sub: "Affected Populations",
      desc: "Addressing tribal and regional sickle cell and thalassemia belts with culturally adaptive multi-lingual conversational models."
    },
    {
      region: "Americas & Europe",
      stat: "150,000+",
      sub: "Active Patients",
      desc: "Integrating with modern electronic health records (EHR) and continuous wearable biometrics to reduce emergency readmissions."
    },
    {
      region: "Universal Chronic Care",
      stat: "Global Expansion",
      sub: "Multi-Condition Engine",
      desc: "Adapting eMuN's underlying PGHD pattern engine to asthma, hypertension, diabetes, and adolescent chronic pain."
    }
  ]
};

export const PARTNERSHIP_TRACKS = [
  {
    id: "patients_caregivers",
    title: "Patients & Caregivers",
    badge: "Community & Beta Testers",
    description: "Join our early-access community circle. Share your everyday experiences, test new mobile features, and help shape how eMuN Doctor talks and guides families.",
    icon: "Heart",
    cta: "Join Patient Advisory"
  },
  {
    id: "clinicians",
    title: "Healthcare Professionals",
    badge: "Hematologists & Nurses",
    description: "Collaborate on clinical decision-support parameters, review patient longitudinal summary formats, and pilot eMuN in your outpatient practice or clinic.",
    icon: "Stethoscope",
    cta: "Request Clinical Demo"
  },
  {
    id: "researchers_universities",
    title: "Researchers & Universities",
    badge: "Academic & Data Science",
    description: "Partner with us on observational studies, PGHD validation, digital biomarker discovery, and joint grant applications in global health informatics.",
    icon: "GraduationCap",
    cta: "Propose Research Study"
  },
  {
    id: "hospitals",
    title: "Hospitals & Health Systems",
    badge: "Institutional Pilot",
    description: "Integrate eMuN into your chronic disease transition programs to improve between-visit visibility and patient clinic attendance.",
    icon: "Building",
    cta: "Discuss Hospital Pilot"
  },
  {
    id: "tech_partners",
    title: "Technology & Wearables",
    badge: "Hardware & AI Infrastructure",
    description: "Integrate non-invasive SpO2, pulse rate, temperature, or hydration sensors with our open API and data streaming pipelines.",
    icon: "Cpu",
    cta: "Integrate Hardware / API"
  },
  {
    id: "investors_health_orgs",
    title: "Investors & Global Health Orgs",
    badge: "Catalytic Capital & Grants",
    description: "Support our mission to build world-class, clinically grounded digital health infrastructure originating from Africa with universal global impact.",
    icon: "Globe",
    cta: "Connect With Leadership"
  }
];

export const FAQS = [
  {
    q: "Does eMuN provide emergency medical care or replace my doctor?",
    a: "No. eMuN is an AI-assisted health management, lifestyle tracking, and decision-support tool. It is designed to work alongside patients, caregivers, and licensed healthcare professionals. In case of acute pain crisis or emergency, patients must immediately seek professional clinical care."
  },
  {
    q: "How does eMuN protect patient health data and privacy?",
    a: "We implement strict encryption in transit and at rest, adhere to national health data regulations in Uganda, and are designing our systems in alignment with international standards (such as GDPR health provisions and HIPAA best practices). Patients maintain full ownership and control over their health data."
  },
  {
    q: "What makes eMuN tailored for sickle cell disease?",
    a: "Unlike generic fitness trackers, eMuN is specifically calibrated around sickle cell pathophysiology — tracking temperature extremes, hydration targets, fatigue indexes, localized vaso-occlusive pain mapping, and medication adherence routines."
  },
  {
    q: "Who is the eMuN Doctor mascot?",
    a: "The eMuN Doctor mascot is a warm, friendly turquoise sheep-like AI character wearing round glasses, a white doctor's coat, and African kitenge print clothing. It is designed to reduce medical anxiety, especially for young patients and adolescents, transforming clinical tracking into an engaging, empathetic daily ritual."
  }
];
