export const STUDY_MISSION_URL = 'https://mission-quiz.vercel.app/';

export const HERO_BANNER_IMAGE =
  '/src/assets/images/hero_science_exhibition_1798218800162.jpg';

export const STUDY_MISSION_IMAGE =
  '/src/assets/images/study_mission_learning_1798218800412.jpg';

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Study Mission', href: '#study-mission', id: 'study-mission' },
  { label: 'About Us', href: '#about-us', id: 'about-us' },
  { label: 'Project Features', href: '#project-features', id: 'project-features' },
  { label: 'Science Exhibition', href: '#science-exhibition', id: 'science-exhibition' },
  { label: 'Contact Us', href: '#contact-us', id: 'contact-us' },
];

export type ExhibitionCategory =
  | 'All Projects'
  | 'Energy & Physics'
  | 'Robotics & Sensors'
  | 'Environment & Chemistry';

export const EXHIBITION_CATEGORIES: ExhibitionCategory[] = [
  'All Projects',
  'Energy & Physics',
  'Robotics & Sensors',
  'Environment & Chemistry',
];

export interface ExhibitionProject {
  id: string;
  index: string;
  title: string;
  category: Exclude<ExhibitionCategory, 'All Projects'>;
  subtitle: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  principle: string;
  materials: string[];
  learningOutcome: string;
  illustrationType?: 'optics' | 'magnetism';
}

export const EXHIBITION_PROJECTS: ExhibitionProject[] = [
  {
    id: 'solar-microgrid',
    index: '01',
    title: 'Solar & Wind Microgrid Model',
    category: 'Energy & Physics',
    subtitle: 'Renewable Energy Demonstration',
    summary:
      'A working tabletop hybrid power station comparing photovoltaic solar capture and miniature turbine output across changing light and airflow conditions.',
    image: '/src/assets/images/exhibit_solar_energy_1798218798686.jpg',
    imageAlt:
      'Student-built miniature solar panel and wind turbine renewable energy model on a white exhibition table',
    principle:
      'Conversion of radiant solar energy and kinetic wind energy into regulated direct-current electrical power.',
    materials: [
      'Mini photovoltaic solar cell',
      'Acrylic 3-blade wind turbine',
      'Low-voltage LED indicator board',
      'Insulated jumper leads and mount base',
    ],
    learningOutcome:
      'Students measure how panel angle and wind speed change real-time energy output and understand why hybrid grids stay balanced.',
  },
  {
    id: 'ultrasonic-rover',
    index: '02',
    title: 'Ultrasonic Sensor Rover',
    category: 'Robotics & Sensors',
    subtitle: 'Automation & Distance Mapping',
    summary:
      'An educational wheeled rover equipped with an ultrasonic rangefinder and breadboard microcontroller circuit to detect obstacles safely.',
    image: '/src/assets/images/exhibit_robotics_sensor_1798218800217.jpg',
    imageAlt:
      'Translucent blue and purple educational robot rover with ultrasonic distance sensor and breadboard circuit',
    principle:
      'Time-of-flight measurement using high-frequency sound waves reflected from nearby surfaces.',
    materials: [
      'Microcontroller development board',
      'Ultrasonic distance sensor module',
      'Solderless breadboard and jumper wires',
      '3D-printed dual-tone chassis and geared motors',
    ],
    learningOutcome:
      'Students connect hardware wiring, read distance thresholds, and test how sensors guide autonomous classroom robots.',
  },
  {
    id: 'water-filtration',
    index: '03',
    title: 'Multi-Stage Water Filtration Tower',
    category: 'Environment & Chemistry',
    subtitle: 'Clean Water Engineering',
    summary:
      'A transparent cylindrical filtration column demonstrating sequential mechanical straining and adsorption using gravel, fine sand, and activated carbon.',
    image: '/src/assets/images/exhibit_water_filtration_1798218798831.jpg',
    imageAlt:
      'Multi-layer acrylic water filtration column with gravel, sand, and activated charcoal flowing into a clear beaker',
    principle:
      'Graded particle separation followed by surface adsorption inside porous activated charcoal media.',
    materials: [
      'Stacked clear acrylic cylinders',
      'Washed river gravel and fine silica sand',
      'Activated carbon granules',
      'Laboratory receiving beakers and mesh screens',
    ],
    learningOutcome:
      'Students observe water clarity across each filtration stage and discuss why physical filtration pairs with proper purification for drinking safety.',
  },
  {
    id: 'prism-optics',
    index: '04',
    title: 'Prism Optics & Light Dispersion',
    category: 'Energy & Physics',
    subtitle: 'Wave Optics Study',
    summary:
      'An exploration of how white light separates into its visible spectrum as each wavelength bends at a distinct angle through glass prisms.',
    principle:
      'Wavelength-dependent refraction described by Snell’s Law as light moves between air and glass.',
    materials: [
      'Equilateral optical glass prisms',
      'Narrow-beam white LED source',
      'Matte projection screen',
      'Protractor angle template',
    ],
    learningOutcome:
      'Students map entry and exit angles, measure spectrum spread, and connect dispersion directly to natural rainbows and fiber optics.',
    illustrationType: 'optics',
  },
  {
    id: 'electromagnetic-induction',
    index: '05',
    title: 'Electromagnetic Induction Lab',
    category: 'Robotics & Sensors',
    subtitle: 'Electricity & Magnetism',
    summary:
      'A hands-on coil-and-magnet station showing how changing magnetic flux induces electric current inside coiled copper wire.',
    principle:
      'Faraday’s Law of Induction linking the rate of magnetic field change to induced voltage across a conductor.',
    materials: [
      'Enamel-coated copper wire coils',
      'Bar and neodymium magnets',
      'Analog galvanometer or LED test loop',
      'Insulated coil spool mount',
    ],
    learningOutcome:
      'Students compare coil turns and motion speed to discover the physical principle powering generators, transformers, and chargers.',
    illustrationType: 'magnetism',
  },
];

export interface StudentActivity {
  index: string;
  title: string;
  format: string;
  description: string;
}

export const STUDENT_ACTIVITIES: StudentActivity[] = [
  {
    index: '01',
    title: 'Live Model Demonstrations',
    format: 'Exhibition Floor · Interactive Q&A',
    description:
      'Student teams present working apparatus, walk visitors through scientific principles, and answer questions directly at their station.',
  },
  {
    index: '02',
    title: 'Guided Observation Sheets',
    format: 'Small Group · Inquiry Learning',
    description:
      'Visiting students record hypotheses, test variable changes, and compare measured observations across energy, robotics, and water stations.',
  },
  {
    index: '03',
    title: 'Digital Quiz Challenges',
    format: 'Online · Study Mission',
    description:
      'Reinforce core concepts after walking the exhibition using interactive topic quizzes hosted on the Study Mission learning platform.',
  },
  {
    index: '04',
    title: 'Peer Design Feedback',
    format: 'Collaborative · Reflection',
    description:
      'Students review each other’s engineering choices, materials efficiency, and explanation clarity to improve future project iterations.',
  },
];

export interface AboutPillar {
  index: string;
  title: string;
  description: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    index: '01',
    title: 'Innovative Learning Ideas',
    description:
      'Encouraging students to move beyond memorization by designing experiments that explain real-world science clearly and practically.',
  },
  {
    index: '02',
    title: 'School Science Projects',
    description:
      'Highlighting structured research, safe tabletop engineering, and clear presentation methods across physics, robotics, chemistry, and environmental science.',
  },
  {
    index: '03',
    title: 'Digital Education Access',
    description:
      'Connecting classroom exhibitions with online tools such as Study Mission so curiosity continues beyond a single school day.',
  },
];
