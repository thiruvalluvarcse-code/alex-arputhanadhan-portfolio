export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  score?: string;
  status?: string;
  level: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  level: 'Ph.D Research' | 'PG Project' | 'UG Project';
  title: string;
  domain: string;
  tools: string[];
  summary: string;
  methodology: string[];
  visualType: 'condenser' | 'refrigerant' | 'composite';
  institution: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  duration: string;
  organization: string;
  category: 'Teaching' | 'Research' | 'Industrial';
  details: string[];
}

export interface PublicationItem {
  id: string;
  index: string;
  authors: string;
  title: string;
  journal: string;
  year: string;
  citationMeta: string;
  fullCitation: string;
  focusTag: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  detail: string;
  organization?: string;
  metric?: string;
}

export interface FDPItem {
  sno: number;
  title: string;
  institute: string;
  duration: string;
  year: string;
  category: 'Thermal & Energy' | 'Manufacturing & EV' | 'IP & Research' | 'Pedagogy & Computing';
}

export interface InterestItem {
  id: string;
  title: string;
  code: string;
  subtitle: string;
  description: string;
  concepts: string[];
}

export const PROFILE = {
  name: 'ALEX ARPUTHANATHAN R',
  shortName: 'Alex Arputhanathan R',
  qualification: 'M.E. THERMAL ENGINEERING',
  roles: ['M.E. Thermal Engineering', 'Engineering Researcher', 'Academic Professional'],
  tagline: 'Exploring Innovation Through Thermal Engineering & Research.',
  objective:
    'Seeking an opportunity to contribute in a challenging academic and research environment that fosters intellectual thrust, resource stimulation, creativity, originality, and engineering professionalism.',
  email: 'arputhanathan17@gmail.com',
  phone: '+91-6382221345',
  phoneHref: 'tel:+916382221345',
  location: 'Salem, Tamil Nadu, India',
  languages: ['English', 'Tamil'],
  resumeUrl: '/Alex_Arputhanathan_R_Resume.pdf',
  photoUrl: '/profile.jpg',
};

export const KEY_METRICS = [
  { label: 'M.E. Thermal Score', value: 79.6, suffix: '%', decimals: 1 },
  { label: 'B.E. Mechanical Score', value: 82.25, suffix: '%', decimals: 2 },
  { label: 'GATE 2015 Score', value: 443, suffix: '', decimals: 0 },
  { label: 'Journal Publications', value: 4, suffix: '', decimals: 0 },
  { label: 'Published Patent', value: 1, suffix: '', decimals: 0 },
  { label: 'FDPs Completed', value: 10, suffix: '', decimals: 0 },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'phd',
    degree: 'Ph.D in Mechanical / Thermal Engineering',
    institution: 'Anna University, Chennai',
    year: 'Research Scholar',
    status: 'Doctoral Research',
    level: 'Doctorate',
    highlights: [
      'Doctoral Thesis: Experimental Analysis on Temperature Distribution in Evaporative Condenser',
      'Focus on coupled heat and mass transfer phenomena and evaporative cooling performance',
    ],
  },
  {
    id: 'me',
    degree: 'M.E. Thermal Engineering',
    institution: 'Government College of Engineering, Salem',
    year: '2015',
    score: '79.6%',
    level: 'Postgraduate',
    highlights: [
      'PG Project: Analysis of Mixture of Refrigerant Using CYCLE_D & IMST-ART Software',
      'Qualified GATE 2015 with Score 443',
    ],
  },
  {
    id: 'be',
    degree: 'B.E. Mechanical Engineering',
    institution: 'SSM College of Engineering, Komarapalayam',
    year: '2012',
    score: '82.25%',
    level: 'Undergraduate',
    highlights: [
      'UG Project: Analysis of Mechanical Behavior of Hybrid Composite Materials',
      'In-plant Industrial Training at Steel Complex Limited – Calicut',
    ],
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'A.E.T. Hr. Sec. School, Attur',
    year: '2008',
    score: '75.75%',
    level: 'Higher Secondary',
    highlights: ['Strong academic foundation in Physics, Chemistry, and Mathematics'],
  },
  {
    id: 'sslc',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'A.E.T. Hr. Sec. School, Attur',
    year: '2006',
    score: '79.6%',
    level: 'Secondary',
    highlights: ['Consistent academic distinction across foundational sciences'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'evaporative-condenser',
    level: 'Ph.D Research',
    title: 'Experimental Analysis on Temperature Distribution in Evaporative Condenser',
    domain: 'Heat & Mass Transfer · Two-Phase Thermal Systems',
    tools: ['Thermal Instrumentation', 'Evaporative Cooling Rig', 'Heat Transfer Analysis', 'Regression Modelling'],
    summary:
      'Doctoral investigation examining spatial temperature profiles, air-water interfacial heat rejection, and thermal distribution patterns across evaporative condenser tube bundles.',
    methodology: [
      'Experimental characterization of temperature distribution across condenser surfaces under varying operating conditions.',
      'Evaluation of combined sensible and latent heat transfer mechanisms between refrigerant coil, spray water film, and counter-flow air stream.',
      'Thermodynamic performance assessment aimed at enhancing heat rejection efficiency in industrial refrigeration systems.',
    ],
    visualType: 'condenser',
    institution: 'Anna University, Chennai',
  },
  {
    id: 'refrigerant-mixture',
    level: 'PG Project',
    title: 'Analysis of Mixture of Refrigerant Using CYCLE_D & IMST-ART Software',
    domain: 'Refrigeration & Air Conditioning · Cycle Simulation',
    tools: ['CYCLE_D', 'IMST-ART', 'MATLAB-Simulink', 'Thermodynamic Modelling'],
    summary:
      'Postgraduate computational study evaluating vapor-compression refrigeration cycles and drop-in refrigerant mixtures using NIST CYCLE_D and IMST-ART simulation environments.',
    methodology: [
      'Comparative cycle simulation of refrigerant mixtures for window air-conditioning and vapor compression systems.',
      'Evaluation of thermodynamic operating parameters, COP behavior, and heat exchanger performance.',
      'Extended into peer-reviewed research publications and international conference presentations.',
    ],
    visualType: 'refrigerant',
    institution: 'Government College of Engineering, Salem',
  },
  {
    id: 'hybrid-composite',
    level: 'UG Project',
    title: 'Analysis of Mechanical Behavior of Hybrid Composite Materials',
    domain: 'Materials Engineering · Structural Mechanics',
    tools: ['Mechanical Testing', 'Composite Fabrication', 'Strength Characterization'],
    summary:
      'Undergraduate experimental investigation analyzing the mechanical response, load-bearing strength, and structural behavior of multi-constituent hybrid composite laminates.',
    methodology: [
      'Preparation and evaluation of hybrid composite specimens combining complementary reinforcement phases.',
      'Systematic testing of mechanical properties to understand structural synergy and failure characteristics.',
      'Assessed suitability for lightweight engineering and mechanical structural applications.',
    ],
    visualType: 'composite',
    institution: 'SSM College of Engineering, Komarapalayam',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'research-gce',
    role: 'Engineering Researcher',
    duration: '3 Years Research Experience',
    organization: 'Government College of Engineering, Salem',
    category: 'Research',
    details: [
      'Conducted experimental and computational thermal engineering investigations over a three-year research tenure.',
      'Published peer-reviewed research on refrigerant modelling, thermoelastic cooling systems, and building thermal performance.',
      'Presented technical papers across national and international engineering conferences.',
    ],
  },
  {
    id: 'teaching-ksr',
    role: 'Academic Faculty / Teaching Professional',
    duration: '2 Years and 11 Months Teaching Experience',
    organization: 'KSR College of Engineering, Tiruchengode',
    category: 'Teaching',
    details: [
      'Delivered undergraduate mechanical and thermal engineering coursework and laboratory instruction.',
      'Mentored engineering students on academic projects, problem-solving, and Outcome Based Education practices.',
      'Supported institutional academic development and technical workshop participation.',
    ],
  },
  {
    id: 'industrial-calicut',
    role: 'In-Plant Industrial Trainee',
    duration: 'Industrial Exposure',
    organization: 'Steel Complex Limited – Calicut',
    category: 'Industrial',
    details: [
      'Gained practical industrial exposure to steel manufacturing operations, plant thermal processes, and heavy mechanical systems.',
    ],
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-2023',
    index: '01',
    authors: 'Alex Arputhanathan R, Periyasamy M, Dineshkumar P.',
    title: 'MATHEMATICAL MODELLING FOR WINDOW AIR–CONDITIONING USING R–290 DROP–IN REPLACEMENT OF R–22.',
    journal: 'Acta Technica Corviniensis – Bulletin of Engineering',
    year: '2023',
    citationMeta: '2023; 16(1): 83–86',
    fullCitation:
      'Alex Arputhanathan R, Periyasamy M, Dineshkumar P. MATHEMATICAL MODELLING FOR WINDOW AIR–CONDITIONING USING R–290 DROP–IN REPLACEMENT OF R–22. Acta Technica Corviniensis-Bulletin of Engineering. 2023;16(1):83-6.',
    focusTag: 'Refrigerant Modelling',
  },
  {
    id: 'pub-2022',
    index: '02',
    authors: 'Venkatesan M, Raja M, Sivalaksmi S, Dineshkumar P, Alex Arputhanathan R.',
    title: 'EXPERIMENTAL STUDY OF THERMAL PERFORMANCE ON WASTE IN-FILLED BUILDING WALL CONSTRUCTION.',
    journal: 'International Journal of Thermophysics',
    year: '2022',
    citationMeta: '2022 Oct; 43(10): 156',
    fullCitation:
      'Venkatesan M, Raja M, Sivalaksmi S, Dineshkumar P, Alex Arputhanathan R. EXPERIMENTAL STUDY OF THERMAL PERFORMANCE ON WASTE IN-FILLED BUILDING WALL CONSTRUCTION. International Journal of Thermophysics. 2022 Oct;43(10):156.',
    focusTag: 'Building Thermophysics',
  },
  {
    id: 'pub-2015-1',
    index: '03',
    authors: 'Pasumpon M, Alex Arputhanathan R, Vijayan R.',
    title: 'ANALYSIS OF MIXTURE OF REFRIGERANTS OF VAPOUR COMPRESSION CYCLE USING MATLAB-SIMULINK.',
    journal: 'International Journal of Research and Innovation in Engineering Technology',
    year: '2015',
    citationMeta: '2015; (9): 10–17',
    fullCitation:
      'Pasumpon M, Alex Arputhanathan R, Vijayan R "ANALYSIS OF MIXTURE OF REFRIGERANTS OF VAPOUR COMPRESSION CYCLE USING MATLAB-SIMULINK" International journal of Research and Innovation in Engineering Technology, 2015 (9)10-17.',
    focusTag: 'Cycle Simulation',
  },
  {
    id: 'pub-2015-2',
    index: '04',
    authors: 'Dr. R. Vijayan, M. Pasumpon, V. Loganathan, R. Alex Arputhanathan.',
    title: 'COOLING PERFORMANCE OF THERMOELASTIC COOLING AIR CONDITIONING SYSTEM.',
    journal: 'International Journal of Applied Engineering Research',
    year: '2015',
    citationMeta: '2015; 10(19): 14767–14772',
    fullCitation:
      'Dr.R.Vijayan, M. Pasumpon, V. Loganathan, R.Alex Arputhanathan "COOLING PERFORMANCE OF THERMOELASTIC COOLING AIR CONDITIONING SYSTEM" International Journal of Applied Engineering Research, 2015- 10(19) 14767-14772.',
    focusTag: 'Thermoelastic Cooling',
  },
];

export const PATENT = {
  title: 'SMART AGRI BOT FOR MULTI-CROP HARVESTING',
  office: 'Patent Office, Chennai',
  applicationNo: '202441011222 A',
  publicationDate: '08/03/2024',
  status: 'Published Patent',
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'gate',
    title: 'GATE 2015 Qualified',
    category: 'National Examination',
    metric: 'Score: 443',
    detail: 'Secured GATE Score 443 in the 2015 Graduate Aptitude Test in Engineering (GATE).',
  },
  {
    id: 'iit-kgp',
    title: 'ISTE Workshop Teaching Assistant',
    category: 'IIT Kharagpur Collaboration',
    organization: 'IIT Kharagpur',
    detail: 'Contributed as a Teaching Assistant in a two-week ISTE workshop on "Fluid Mechanics" conducted by IIT Kharagpur.',
  },
  {
    id: 'conf-karpagam',
    title: 'International Conference Presentation',
    category: 'Research Dissemination',
    organization: 'Karpagam College of Engineering, Coimbatore',
    detail: 'Presented paper in International Level Conference on "Advanced Engineering and Technology for Sustainable Development".',
  },
  {
    id: 'conf-ganesh',
    title: 'International Conference on Refrigerant Mixtures',
    category: 'Research Dissemination',
    organization: 'Sri Ganesh College of Engineering',
    detail: 'Presented paper in International Level Conference on "Analysis of Mixture of Refrigerant Using CYCLE_D and IMST ART".',
  },
  {
    id: 'conf-ssm',
    title: 'National Conference Presentation',
    category: 'Research Dissemination',
    organization: 'SSM College of Engineering',
    detail: 'Presented paper in National Level Conference on "Recent Trends in Mechanical Engineering".',
  },
  {
    id: 'workshop-bannari',
    title: 'Mathematical Modelling Workshop',
    category: 'Research Methodology',
    organization: 'Bannari Amman Institute of Technology',
    detail: 'Participated in two-day workshop on "Regression Based Mathematical Modelling: Synthesis and Implementation for Engineering Research".',
  },
  {
    id: 'fdp-gce',
    title: 'Green Energy Technologies FDP',
    category: 'Faculty Development',
    organization: 'GCE, Salem',
    detail: 'Attended Faculty Development Programme on "State of the Art Green Energy Technologies" organized by Government College of Engineering, Salem.',
  },
];

export const FDP_PROGRAMMES: FDPItem[] = [
  {
    sno: 1,
    title: 'Intellectual Property Right & Patent Drafting',
    institute: 'AMET University',
    duration: '4th Jan 2024 – 12th Jan 2024',
    year: '2024',
    category: 'IP & Research',
  },
  {
    sno: 2,
    title: 'Electric Vehicle',
    institute: 'Skill Dzire',
    duration: '1st Sep 2024 – 30th Sep 2024',
    year: '2024',
    category: 'Manufacturing & EV',
  },
  {
    sno: 3,
    title: 'Additive Manufacturing Advancements In Different Applications',
    institute: 'SRM Institute of Science and Technology',
    duration: '26th Dec 2023 – 31st Dec 2023',
    year: '2023',
    category: 'Manufacturing & EV',
  },
  {
    sno: 4,
    title: 'NEP 2020 Orientation & Sensitization Programme',
    institute: 'UGC Organized by CIT',
    duration: '21st Nov 2024 – 29th Nov 2024',
    year: '2024',
    category: 'Pedagogy & Computing',
  },
  {
    sno: 5,
    title: 'Energizing Sustainability through Renewable Energy Systems',
    institute: 'Swami Keshvanand Institute of Technology, Management & Gramothan, Jaipur',
    duration: '18th March 2024 – 22nd March 2024',
    year: '2024',
    category: 'Thermal & Energy',
  },
  {
    sno: 6,
    title: 'Futuristic Research in Mechanical Engineering',
    institute: 'SRM Institute of Science and Technology',
    duration: '8th Aug 2022 – 13th Aug 2022',
    year: '2022',
    category: 'IP & Research',
  },
  {
    sno: 7,
    title: 'Digital Frontiers in Manufacturing Excellence (ATAL)',
    institute: 'Sri Ramakrishna Engineering College',
    duration: '2nd Dec 2024 – 7th Dec 2024',
    year: '2024',
    category: 'Manufacturing & EV',
  },
  {
    sno: 8,
    title: 'Blockchain',
    institute: 'NSE Academy and Tamil Nadu Skill Development Corporation',
    duration: '13th Feb 2023 – 17th Feb 2023',
    year: '2023',
    category: 'Pedagogy & Computing',
  },
  {
    sno: 9,
    title: 'Outcome Based Education',
    institute: 'PPG Institute of Technology',
    duration: '1st Feb 2023 – 09th Feb 2023',
    year: '2023',
    category: 'Pedagogy & Computing',
  },
  {
    sno: 10,
    title: 'MATLAB EXPO',
    institute: 'MathWorks',
    duration: '13th Nov 2024 – 14th Nov 2024',
    year: '2024',
    category: 'Pedagogy & Computing',
  },
];

export const AREAS_OF_INTEREST: InterestItem[] = [
  {
    id: 'thermodynamics',
    title: 'Thermodynamics',
    code: 'THM-01',
    subtitle: 'Laws of Energy Conversion & Exergy Analysis',
    description:
      'Fundamental thermodynamic cycle modeling, energy balance optimization, and second-law efficiency in power and cooling architectures.',
    concepts: ['Vapor Compression Cycles', 'Exergy & Entropy', 'Thermodynamic Properties', 'Cycle Modelling'],
  },
  {
    id: 'heat-mass-transfer',
    title: 'Heat and Mass Transfer',
    code: 'HMT-02',
    subtitle: 'Coupled Convective & Evaporative Transport',
    description:
      'Experimental and analytical study of conduction, convection, phase-change transport, and spatial temperature distribution in thermal equipment.',
    concepts: ['Evaporative Condensers', 'Thermal Conductivity', 'Boundary Layer Flow', 'Building Thermophysics'],
  },
  {
    id: 'rac',
    title: 'Refrigeration and Air Conditioning',
    code: 'RAC-03',
    subtitle: 'Eco-Friendly Refrigerants & Cooling Systems',
    description:
      'Performance analysis of low-GWP drop-in refrigerants (R-290), refrigerant mixtures, and novel thermoelastic cooling air-conditioning systems.',
    concepts: ['CYCLE_D & IMST-ART', 'R-290 / R-22 Drop-In', 'Thermoelastic Cooling', 'COP Optimization'],
  },
  {
    id: 'thermal-engineering',
    title: 'Thermal Engineering',
    code: 'THE-04',
    subtitle: 'Applied Energy Systems & Sustainable Design',
    description:
      'Integrated design, instrumentation, and experimental validation of thermal systems, sustainable energy technologies, and industrial heat exchangers.',
    concepts: ['Heat Exchangers', 'Green Energy Systems', 'MATLAB-Simulink', 'Experimental Testing'],
  },
];
