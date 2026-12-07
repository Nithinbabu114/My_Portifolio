/**
 * Centralized Portfolio Data Configuration — Nithin Babu
 *
 * Edit any personal details, job titles, project links, social URLs,
 * certification links, or resume URL directly in this single file.
 */

export interface SocialLinksConfig {
  email: string;
  /** Replace empty string with your live LinkedIn profile URL */
  linkedinUrl: string;
  /** Replace empty string with your live GitHub profile URL */
  githubUrl: string;
}

export interface JourneyChapter {
  id: string;
  chapterNumber: string;
  stageLabel: string;
  kanji: string;
  title: string;
  timeframe: string;
  summary: string;
  focusAreas: string[];
}

export type ChakraAccent = 'fire' | 'wind' | 'lightning' | 'earth' | 'special';

export interface ChakraNature {
  id: ChakraAccent;
  styleName: string;
  kanji: string;
  domain: string;
  description: string;
  skills: string[];
}

export interface ExperienceRole {
  id: string;
  company: string;
  location: string;
  /** Editable: listed as Digital Marketing Associate in resume, update if final title changes */
  roleTitle: string;
  roleTitleEditableNote?: string;
  period: string;
  storyStage: 'Genin' | 'Chunin' | 'Jonin';
  missionCode: string;
  responsibilities: string[];
}

export interface StorytellingRank {
  stage: string;
  kanji: string;
  meaning: string;
  status: 'completed' | 'current' | 'horizon';
}

export interface MissionProject {
  id: string;
  number: string;
  rankLabel: string;
  kanji: string;
  title: string;
  status: string;
  technologies: string[];
  shortDescription: string;
  imageUrl: string;
  imageAlt: string;
  capabilities: string[];
  /** Editable URLs — add live or repository links when ready */
  githubUrl: string;
  liveUrl: string;
  report: {
    problemStatement: string;
    objective: string;
    technologyStack: string[];
    implementation: string;
    myContribution: string[];
    results: string;
  };
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  year: string;
  gradeLabel: string;
  gradeValue: string;
  highlight: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  kanji: string;
  /** Replace empty string with a direct verification or PDF URL */
  certificateUrl: string;
}

export interface AchievementEntry {
  id: string;
  title: string;
  event: string;
  institution: string;
  year?: string;
  recognitionType: string;
  summary: string;
}

export const PORTFOLIO_ASSETS = {
  heroVillage: '/src/assets/images/hero_hidden_leaf_twilight_1796655930886.jpg',
  journeyDesk: '/src/assets/images/journey_shinobi_scroll_1796655918961.jpg',
  missionAdAnalyzer: '/src/assets/images/mission_ad_analyzer_1796655935675.jpg',
  missionCrmNetwork: '/src/assets/images/mission_crm_network_1796655920455.jpg',
  academyCourtyard: '/src/assets/images/academy_courtyard_dusk_1796655934383.jpg',
} as const;

export const portfolioData = {
  personal: {
    name: 'Nithin Babu',
    greeting: "Hello, I'm Nithin Babu",
    headline: 'Creativity Meets Technology.',
    identityRoles: [
      'Digital Marketing Executive',
      'Computer Science Graduate',
      'AI Application Developer',
    ],
    introduction:
      'I combine digital marketing experience with a computer science background to explore how technology and AI can solve practical business problems. From analysing campaigns and creating digital content to developing AI-powered applications, I enjoy bringing ideas to life.',
    availabilityStatus: 'Currently Exploring New Opportunities',
    location: 'Gudur, Andhra Pradesh, India',
    philosophyQuote:
      'Not every shinobi follows the same path. Mine combines creativity, technology, and continuous learning.',
    centralQuestion:
      'What if a shinobi from the Hidden Leaf Village combined creativity, technology, and intelligence to build something meaningful?',
    /**
     * Configure a direct path or URL to your PDF resume (e.g. "/Nithin_Babu_Resume.pdf").
     * When left empty, the Download Resume button generates and downloads a clean,
     * print-ready resume document directly from this portfolio configuration.
     */
    resumeUrl: '' as string,
    resumeFileName: 'Nithin_Babu_Resume.html' as string,
  },

  socials: {
    email: 'nithinbabu1017@gmail.com',
    linkedinUrl: '',
    githubUrl: '',
  } satisfies SocialLinksConfig,

  about: {
    sectionTitle: 'The Shinobi Journey',
    paragraphs: [
      "I'm a Computer Science graduate with hands-on experience in digital marketing, content creation, campaign analysis, and AI-powered application development.",
      'My professional journey has allowed me to work across creative and technical domains.',
      'I enjoy understanding business problems, analysing information, experimenting with technology, and building solutions that improve workflows.',
    ],
    academicHighlight: {
      degree: 'B.E. Computer Science and Engineering',
      institution: 'Saveetha School of Engineering, Chennai',
      graduationYear: '2026',
      cgpa: '8.5/10',
    },
    chapters: [
      {
        id: 'academy',
        chapterNumber: '01',
        stageLabel: 'Academy Foundations',
        kanji: '学',
        title: 'Computer Science Engineering',
        timeframe: '2022 – 2026',
        summary:
          'Built core fundamentals in software engineering, databases, data structures, and human-computer interaction at Saveetha School of Engineering, Chennai.',
        focusAreas: ['Python & SQL', 'Systems Thinking', 'Conference Research'],
      },
      {
        id: 'analytics',
        chapterNumber: '02',
        stageLabel: 'First Field Deployment',
        kanji: '析',
        title: 'Performance Analysis & Workflow Automation',
        timeframe: 'July 2025 – January 2026',
        summary:
          'Joined Dive Digital in Chennai as a Digital Marketing Intern—structuring recurring performance reports, catching anomalies, and prototyping AI workflows with Eigent.',
        focusAreas: ['Dataset Reporting', 'Anomaly Detection', 'AI Workflow Prototyping'],
      },
      {
        id: 'campaigns',
        chapterNumber: '03',
        stageLabel: 'Creative & Strategic Execution',
        kanji: '創',
        title: 'Digital Campaigns & Client Strategy',
        timeframe: 'February 2026 – Present',
        summary:
          'Expanded into campaign storytelling, banner design, video scripting, and competitor analysis for healthcare and digital clients at Dive Digital.',
        focusAreas: ['Instagram & Facebook Scripts', 'Competitor Analysis', 'Healthcare Marketing'],
      },
      {
        id: 'builders-path',
        chapterNumber: '04',
        stageLabel: 'Applied AI Building',
        kanji: '術',
        title: 'AI Applications & Business Tools',
        timeframe: 'Ongoing Craft',
        summary:
          'Bridging real marketing challenges with software engineering by building practical tools such as the Ad Creative Analyzer & Compliance Validator and a MySQL-backed CRM.',
        focusAreas: ['Ad Creative Compliance', 'AI Automation', 'Centralized Lead Systems'],
      },
    ] satisfies JourneyChapter[],
  },

  chakraSkills: [
    {
      id: 'fire',
      styleName: 'Fire Style',
      kanji: '火',
      domain: 'Digital Marketing',
      description:
        'Strategic campaign execution, audience awareness, and structured market evaluation built around clear brand objectives.',
      skills: [
        'Social Media Marketing',
        'Content Creation',
        'Competitor Analysis',
        'Ad Creative Analysis',
      ],
    },
    {
      id: 'wind',
      styleName: 'Wind Style',
      kanji: '風',
      domain: 'Content & Design',
      description:
        'Crafting tailored visual banners, short-form social scripts, and creative assets aligned to client scenarios.',
      skills: ['Banner Creation', 'Video Scripting', 'Social Media Creatives'],
    },
    {
      id: 'lightning',
      styleName: 'Lightning Style',
      kanji: '雷',
      domain: 'Programming',
      description:
        'Translating workflow challenges into working scripts, structured queries, and responsive web interfaces.',
      skills: ['Python', 'SQL', 'JavaScript', 'HTML', 'CSS'],
    },
    {
      id: 'earth',
      styleName: 'Earth Style',
      kanji: '土',
      domain: 'Data & Analytics',
      description:
        'Grounding decisions in structured datasets, clear recurring reports, and proactive anomaly escalation.',
      skills: ['Performance Reporting', 'Data Analysis', 'Anomaly Detection'],
    },
    {
      id: 'special',
      styleName: 'Special Jutsu',
      kanji: '術',
      domain: 'AI & Automation Tools',
      description:
        'Exploring modern AI studio environments, agentic automation platforms, and version-controlled engineering tools.',
      skills: [
        'Google AI Studio',
        'Eigent',
        'Langflow',
        'Activepieces',
        'Git',
        'GitHub',
        'MySQL',
      ],
    },
  ] satisfies ChakraNature[],

  experience: {
    storytellingDisclaimer:
      'Academy to Jonin ranks below are used purely as a Naruto storytelling metaphor to frame career growth, not formal corporate titles.',
    progressionArc: [
      {
        stage: 'Ninja Academy',
        kanji: '校',
        meaning: 'Computer Science Foundations & Research',
        status: 'completed',
      },
      {
        stage: 'Genin',
        kanji: '下',
        meaning: 'Digital Marketing Intern — Reporting & AI Workflows',
        status: 'completed',
      },
      {
        stage: 'Chunin',
        kanji: '中',
        meaning: 'Digital Marketing Associate — Client Campaigns & Analysis',
        status: 'current',
      },
      {
        stage: 'Jonin',
        kanji: '上',
        meaning: 'Next Horizon — Leading Creative, Data & AI Solutions',
        status: 'horizon',
      },
    ] satisfies StorytellingRank[],
    roles: [
      {
        id: 'dive-digital-associate',
        company: 'Dive Digital',
        location: 'Chennai',
        roleTitle: 'Digital Marketing Associate',
        roleTitleEditableNote: 'Role title configurable in central portfolio data',
        period: 'February 2026 – Present',
        storyStage: 'Chunin',
        missionCode: 'Mission 02',
        responsibilities: [
          'Create banners and Instagram and Facebook video scripts tailored to individual client scenarios and campaign goals.',
          'Collaborate with the team on digital marketing activities for Mithra Heart Institute and Multi Speciality Hospital, Kakinada.',
          'Conduct website, department, and competitor analysis.',
        ],
      },
      {
        id: 'dive-digital-intern',
        company: 'Dive Digital',
        location: 'Chennai',
        roleTitle: 'Digital Marketing Intern',
        period: 'July 2025 – January 2026',
        storyStage: 'Genin',
        missionCode: 'Mission 01',
        responsibilities: [
          'Structured and analysed performance datasets to produce recurring reports.',
          'Identified anomalies in performance metrics and escalated them for timely resolution.',
          'Evaluated the AI tool Eigent and prototyped automation workflows to reduce manual effort in content drafting and analysis.',
          'Collaborated with cross-functional teams on documentation and reporting.',
        ],
      },
    ] satisfies ExperienceRole[],
  },

  projects: [
    {
      id: 'ad-creative-analyzer',
      number: '01',
      rankLabel: 'Featured Mission',
      kanji: '審',
      title: 'Ad Creative Analyzer and Compliance Validator',
      status: 'Live',
      technologies: ['Python', 'AI Application Development'],
      shortDescription:
        'An AI-powered application designed to analyse advertising creatives and provide actionable suggestions.',
      imageUrl: PORTFOLIO_ASSETS.missionAdAnalyzer,
      imageAlt:
        'Conceptual twilight observatory with luminous amber and blue inspection filaments representing advertising creative analysis',
      capabilities: [
        'Analyses ad creatives',
        'Generates keyword suggestions',
        'Provides optimization feedback',
        'Generates an ad score',
        'Performs compliance checks against organizational and intellectual property rules',
      ],
      githubUrl: '',
      liveUrl: '',
      report: {
        problemStatement:
          'Reviewing advertising creatives manually for messaging clarity, keyword relevance, and compliance with organizational and intellectual property guidelines is time-consuming and prone to inconsistent feedback.',
        objective:
          'Build an accessible AI-powered application that evaluates advertising creatives systematically, offers actionable optimization advice, generates relevant keyword suggestions, and flags potential policy or intellectual property issues before launch.',
        technologyStack: ['Python', 'AI Application Development', 'Structured Evaluation Workflows'],
        implementation:
          'Designed an end-to-end analysis pipeline that ingests ad creative inputs, runs structured creative evaluation and keyword generation prompts, calculates an interpretable ad score, and validates outputs against organizational and intellectual property rule criteria.',
        myContribution: [
          'Designed the complete workflow independently.',
          'Built the application logic and analysis workflow.',
          'Implemented compliance validation capabilities.',
        ],
        results:
          'Delivered a live, usable AI application that unifies creative feedback, keyword discovery, scoring, and compliance review into a single repeatable workflow.',
      },
    },
    {
      id: 'crm-lead-customer-management',
      number: '02',
      rankLabel: 'Featured Mission',
      kanji: '繋',
      title: 'CRM for Lead and Customer Management',
      status: 'Live',
      technologies: ['JavaScript', 'MySQL'],
      shortDescription:
        'A CRM prototype developed for centralized lead tracking, communication, and customer engagement management.',
      imageUrl: PORTFOLIO_ASSETS.missionCrmNetwork,
      imageAlt:
        'Aerial dusk Japanese courtyard connected by luminous golden and sapphire pathways representing centralized CRM workflows',
      capabilities: [
        'Centralized lead tracking',
        'Customer record management',
        'Communication tracking',
        'MySQL-backed data workflows',
        'Faster access to lead and customer records',
      ],
      githubUrl: '',
      liveUrl: '',
      report: {
        problemStatement:
          'Tracking leads, customer details, and ongoing communications across scattered spreadsheets or disconnected notes slows down follow-ups and makes customer history harder to inspect.',
        objective:
          'Develop a structured CRM prototype that centralizes lead tracking, customer profiles, and communication records on a dependable relational database.',
        technologyStack: ['JavaScript', 'MySQL', 'Relational Data Workflows'],
        implementation:
          'Built a web-based CRM workflow backed by MySQL schemas to store and retrieve lead records, customer profiles, and communication touchpoints through organized database queries.',
        myContribution: [
          'Designed the centralized lead and customer data structure in MySQL.',
          'Implemented JavaScript-driven interfaces and workflows for managing records and communication tracking.',
          'Structured retrieval flows for faster access to lead and customer information.',
        ],
        results:
          'Produced a live CRM prototype demonstrating centralized lead management, structured customer record storage, and streamlined access to communication history.',
      },
    },
  ] satisfies MissionProject[],

  education: [
    {
      id: 'saveetha-be-cse',
      degree: 'B.E. Computer Science and Engineering',
      institution: 'Saveetha School of Engineering',
      location: 'Chennai',
      year: '2026',
      gradeLabel: 'CGPA',
      gradeValue: '8.5/10',
      highlight: 'Undergraduate engineering foundation combining software systems, databases, and applied research.',
    },
    {
      id: 'akshara-class-12',
      degree: 'Class XII — CBSE',
      institution: 'Akshara Vidyalaya',
      location: 'Nellore',
      year: '2022',
      gradeLabel: 'Score',
      gradeValue: '77%',
      highlight: 'Higher secondary studies in science and mathematics.',
    },
    {
      id: 'little-angels-class-10',
      degree: 'Class X — CBSE',
      institution: 'Little Angels Public School',
      location: 'Nellore',
      year: '2020',
      gradeLabel: 'Score',
      gradeValue: '93%',
      highlight: 'Secondary schooling with strong academic distinction.',
    },
  ] satisfies EducationEntry[],

  certifications: [
    {
      id: 'google-cloud-fundamentals',
      title: 'Google Cloud Fundamentals',
      issuer: 'Google',
      year: '2024',
      kanji: '雲',
      certificateUrl: '',
    },
    {
      id: 'nptel-iot',
      title: 'Internet of Things (IoT)',
      issuer: 'NPTEL / IIT',
      kanji: '網',
      certificateUrl: '',
    },
    {
      id: 'nptel-hci',
      title: 'Human-Computer Interaction',
      issuer: 'NPTEL / IIT',
      kanji: '人',
      certificateUrl: '',
    },
  ] satisfies CertificationEntry[],

  achievements: [
    {
      id: 'icisas-best-presenter',
      title: 'Best Presenter Award',
      event: 'ICISAS 2025',
      institution: 'Curtin University Dubai',
      year: '2025',
      recognitionType: 'International Conference Honour',
      summary:
        'Recognized for clear research communication and presentation delivery at the International Conference on Intelligent Systems and Applied Sciences.',
    },
    {
      id: 'mgu-national-presenter',
      title: 'National Conference Presenter',
      event: 'National Conference',
      institution: 'Mahatma Gandhi University',
      recognitionType: 'Academic Presentation',
      summary:
        'Presented academic work at a national conference hosted by Mahatma Gandhi University.',
    },
  ] satisfies AchievementEntry[],

  contact: {
    headline: 'Every Great Journey Begins With a Connection.',
    subheading: "Have an opportunity, collaboration, or interesting idea? Let's connect.",
    directNote:
      'This portfolio runs without a third-party mail server. Submitting the form prepares your message for your email app or lets you copy it in one click so nothing is ever lost.',
  },
} as const;
