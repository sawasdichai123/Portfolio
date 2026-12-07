import type {
  ActivityGroup,
  CertificateItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  ProfileData,
  ProjectSummary,
  SkillGroup,
} from '../types';

export const profileData: ProfileData = {
  firstName: 'Sawasdichai',
  lastName: 'Amornpradubkool',
  initials: 'S.A.',
  subtitle: 'Information Technology | Aspiring Software Tester',
  statusBadge: 'Seeking Co-op · Software Tester / QA',
  phone: '062-749-9966',
  phoneHref: 'tel:0627499966',
  email: 'sawasdichai.amor@bumail.net',
  emailHref: 'mailto:sawasdichai.amor@bumail.net',
  githubHandle: '@sawasdichai123',
  githubUrl: 'https://github.com/sawasdichai123',
  profileImage: '/Sawasdichai Amornpradubkool.png',
  aboutParagraphs: {
    lead: "I am Sawasdichai Amornpradubkool, a final-year Information Technology student at Bangkok University's School of Information Technology and Innovation, seeking a Cooperative Education (Co-op) position as a Software Tester / QA.",
    body: 'Selected for the JASSO program, I traveled to Japan to research "Robot Motion Command Generation Using a Local LLM and YOLO for Bilingual Voice-Controlled Manipulation" (Advisor: KAWARAZAKI Noriyuki), an experience that sharpened my attention to detail and habit of rigorously verifying that a system behaves as expected before trusting it. Through Co-op, I hope to grow those skills in a real organization, as I believe verifying the correctness of the code an organization ships is indispensable.',
  },
};

export const experienceData: ExperienceItem[] = [
  {
    id: 'kait-2026',
    dates: 'June–July 2026',
    role: 'Short-Term Exchange & Research Intern',
    organization: 'Kanagawa Institute of Technology (KAIT)',
    location: 'Japan',
    heroImage: {
      src: '/assets/activities/kait/Cohort-Group-Photo.jpg',
      alt: 'KAIT short-term exchange and research cohort, 2026',
      caption: 'KAIT Short-Term Exchange & Research Cohort, 2026',
    },
    intro:
      "Joined KAIT's international short-term exchange and research program, engaging in lectures, campus visits, and cross-cultural academic exchange alongside KAIT buddy students and partner-university interns.",
    researchHighlight: {
      title: 'Research — Offline Bilingual Voice-Controlled Robot Arm',
      meta: 'Advisor: Prof. KAWARAZAKI Noriyuki · Target: IEEE RO-MAN / SII / RA-L',
      description:
        'Built a system that turns Thai/English voice commands into robot-arm actions: a local LLM (Qwen2.5 7B) decides whether to execute, ask for clarification, or reject each command, grounded by YOLOv8s vision and run on ROS 2. In live trials it reached 100% decision accuracy — matching a cloud model (Claude Sonnet 5) while running fully offline — and the experiments showed that clarification is necessary and that a ~7B model is the threshold for reliable bilingual ambiguity handling. I later hand-built a physical 5-DOF robot arm (ESP32 + PCA9685) and connected the same pipeline to it for real voice-commanded pick-and-place.',
      route: '/projects/robot',
      linkLabel: 'View research overview',
    },
    highlightsLabel: 'Exchange program highlights',
    highlights: [
      {
        date: '22 June 2026',
        text: 'Joined the Scientific and Technical English class and the English for International Community Bio class at KAIT.',
      },
      {
        date: '23 June 2026',
        text: "Visited Atsugi High School's Super Science High School (SSH) presentation event for an international exchange with Japanese high school students.",
      },
      {
        date: '24 June 2026',
        text: 'Paid a courtesy visit to President Inoue with fellow exchange students, sharing experiences studying and living in Japan.',
      },
      {
        date: '17 July 2026',
        text: 'Presented action plans and reflections in the second session of Mr. Ueno\'s lecture, "Realizing Your DREAMS!"',
      },
    ],
    gallery: [
      {
        src: '/assets/activities/kait/English-Class-1.jpg',
        alt: 'International English class activity at KAIT',
        caption: 'KAIT — International English Classes',
      },
      {
        src: '/assets/activities/kait/Atsugi-Visit-1.jpg',
        alt: 'Visit to Atsugi High School',
        caption: 'KAIT — Visit to Atsugi High School',
      },
      {
        src: '/assets/activities/kait/President-Visit-2.jpg',
        alt: 'Courtesy visit to KAIT President Inoue',
        caption: 'KAIT — Courtesy Visit to President Inoue',
      },
      {
        src: '/assets/activities/kait/Ueno-Lecture-1.jpg',
        alt: "Mr. Ueno's lecture at KAIT",
        caption: "KAIT — Mr. Ueno's Lecture, Realizing Your DREAMS",
      },
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    dates: '2023 - Present',
    institution: 'Bangkok University',
    degree: 'Bachelor of Science in Information Technology',
    faculty: 'School of Information Technology and Innovation',
    gpa: '3.81',
  },
  {
    dates: '2019 - 2021',
    institution: 'Siam Business Administration Technological College (SBAC)',
    degree: 'Vocational Certificate in Business Computer (English Program)',
    gpa: '3.94',
  },
];

export const skillsData: SkillGroup[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    items: ['TypeScript', 'Python', 'JavaScript', 'C#', 'SQL / PL-pgSQL', 'HTML / CSS'],
  },
  {
    id: 'frameworks-libraries-databases',
    title: 'Frameworks, Libraries & Databases',
    items: [
      'React',
      'Next.js',
      '.NET 8 (MAUI)',
      'FastAPI',
      'Tailwind CSS',
      'LlamaIndex (RAG)',
      'Supabase',
      'PostgreSQL',
      'SQLite',
      'Redis',
    ],
  },
  {
    id: 'tools-technologies',
    title: 'Tools & Technologies',
    items: [
      'Git / GitHub',
      'Docker & Docker Compose',
      'Ollama (local LLM serving)',
      'Google Gemini API',
      'Nginx / Caddy',
      'AWS Lambda',
      'AWS EC2',
      'AWS API Gateway',
      'AWS S3 / DynamoDB',
      'AWS Amplify',
    ],
    notes: [
      {
        label: 'AI Architecture',
        text: 'RAG (Retrieval-Augmented Generation) pipelines for bilingual chatbot systems (Sundae AI, Qwen3 + Thai NLP).',
      },
      {
        label: 'AI-Assisted Development',
        text: 'using LLMs (Gemini, ChatGPT) for code generation, debugging, and refactoring.',
      },
    ],
  },
  {
    id: 'software-used',
    title: 'Software Used',
    items: ['VS Code', 'Figma', 'Vercel', 'Docker Desktop', 'GitHub Desktop'],
  },
  {
    id: 'spoken-languages',
    title: 'Spoken Languages',
    items: ['English (CEFR B1)', 'Thai (Native)'],
  },
];

export const projectsData: ProjectSummary[] = [
  {
    id: 'pos-system',
    title: 'Stock Management & POS System',
    category: 'Mobile Application',
    tags: ['C#', '.NET 8 (MAUI)', 'SQLite'],
    description:
      'Cross-platform mobile application for inventory management and POS operations.',
    coverType: 'mobile',
    coverImages: [
      { src: '/assets/projects/pos/Dashboard.jpg', alt: 'POS Dashboard' },
      { src: '/assets/projects/pos/Menu Items.jpg', alt: 'POS Menu' },
      { src: '/assets/projects/pos/Orders.jpg', alt: 'POS Orders' },
    ],
    route: '/projects/pos',
    ctaLabel: 'View Project',
  },
  {
    id: 'sundae-project',
    title: 'The Sundae Project',
    category: 'AI Platform',
    tags: ['React', 'FastAPI', 'Supabase', 'RAG', 'LINE API'],
    description:
      'A team-built AI customer-support platform: a RAG chatbot answers questions from a knowledge base over LINE and web chat, with handoff to a human agent. I built the multi-tenant organization system, auth & security, and the admin inbox.',
    coverType: 'web',
    coverImages: [
      { src: '/assets/projects/sundae/Dashboard.jpg', alt: 'Sundae Dashboard' },
    ],
    route: '/projects/sundae',
    ctaLabel: 'View Project',
  },
  {
    id: 'cryptopulse-dashboard',
    title: 'CryptoPulse Dashboard',
    category: 'Web Application',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Alpha Vantage API'],
    description:
      'A React dashboard for tracking live cryptocurrency prices and historical charts, using the Alpha Vantage API, with a terminal-style interface.',
    coverType: 'web',
    coverImages: [
      {
        src: '/assets/projects/CryptoPlus/CryptoPlus Dashboard.jpg',
        alt: 'CryptoPulse Dashboard',
      },
    ],
    route: '/projects/crypto',
    ctaLabel: 'View Project',
  },
  {
    id: 'luxion-cli',
    title: 'Luxion CLI',
    category: 'CLI Tool',
    tags: ['Node.js', 'TypeScript', 'Google Gemini API'],
    description:
      'A cross-platform command-line tool that checks hardware health, monitors processes for security risks (SHA-256 + VirusTotal), and uses AI to rate system risk — with a rule-based offline fallback. Published on npm.',
    coverType: 'cli',
    terminalLines: [
      { type: 'prompt', text: 'luxion monitor' },
      { type: 'ok', text: '✔ CPU 34% · RAM 61% · TEMP 52°C' },
      { type: 'ok', text: '✔ SMART OK · 3 startup items scanned' },
      { type: 'ai', label: '🧠 AI Risk:', badge: 'LOW' },
    ],
    externalUrl: 'https://github.com/sawasdichai123/luxion-cli',
    ctaLabel: 'View on GitHub',
  },
  {
    id: 'sentinel-cli',
    title: 'Sentinel — Web QA Checker',
    category: 'QA Automation CLI',
    tags: ['Node.js', 'zero-dependency CLI'],
    description:
      'A command-line tool that audits any URL for reachability, HTTPS, security headers, SEO, and broken links, then prints a scored QA report. Exits non-zero on failure, so it works as a CI quality gate.',
    coverType: 'cli',
    terminalLines: [
      { type: 'prompt', text: 'sentinel mysite.com' },
      { type: 'ok', text: '✔ 200 OK · 153 ms' },
      { type: 'ok', text: '✔ HTTPS valid · 71 days left' },
      { type: 'ai', label: 'Score', badge: '92/100 (A)' },
    ],
    externalUrl: 'https://github.com/sawasdichai123/sentinel-cli',
    ctaLabel: 'View on GitHub',
  },
];

export const activityGroupsData: ActivityGroup[] = [
  {
    id: 'competitions-innovation',
    title: 'Competitions & Innovation Challenges',
    items: [
      {
        id: 'it-empowering-day-2026',
        title: 'IT Empowering Day 2026: In the Era of AI',
        meta: '21 May 2026 · Final 10 Teams, Pitching Round',
        description:
          'Selected among the final 10 teams in the Industry-Driven Innovation Project category to pitch live at BU Diamond Hall, Bangkok University, presenting SUNDAE — an AI RAG platform that auto-answers organizational queries — competing for the Best AI Prototype for Real-World Impact Award.',
        coverImage: {
          src: '/assets/activities/it-empowering-day/Pitching-Presentation-1.jpg',
          alt: 'Pitching SUNDAE at IT Empowering Day 2026',
          caption: 'IT Empowering Day 2026 — Pitching SUNDAE',
        },
      },
      {
        id: 'kait-technical-internship',
        title: 'KAIT Technical Internship Program',
        meta: '16 September 2026 · Featured on Bangkok University News',
        description:
          "Selected as 1 of 3 BU-ITI students for the KAIT Technical Internship Program at Kanagawa Institute of Technology, Japan, under a JASSO scholarship — a 2-month robotics research placement in KAIT's Robotics Lab under Prof. KAWARAZAKI Noriyuki.",
        coverImage: {
          src: '/assets/activities/kait-technical-internship/BU-News-Cover.jpg',
          alt: 'Receiving the KAIT Technical Internship Program folder at Kanagawa Institute of Technology, Japan',
          caption:
            'KAIT Technical Internship Program — Featured on Bangkok University News',
        },
        gallery: [
          {
            src: '/assets/activities/kait-technical-internship/BU-News-Cover.jpg',
            alt: 'Receiving the KAIT Technical Internship Program folder at Kanagawa Institute of Technology, Japan',
            caption:
              'KAIT Technical Internship Program — Featured on Bangkok University News',
          },
          {
            src: '/assets/activities/kait-technical-internship/Certificate-Handover.png',
            alt: 'Receiving the Certificate of Technical Practice from Prof. KAWARAZAKI Noriyuki',
            caption:
              'Receiving the Certificate of Technical Practice from Prof. KAWARAZAKI Noriyuki',
          },
          {
            src: '/assets/activities/kait-technical-internship/Selection-Interview-Panel.jpg',
            alt: 'KAIT Technical Internship Program — Selection Interview, Bangkok University',
            caption:
              'KAIT Technical Internship Program — Selection Interview, Bangkok University',
          },
          {
            src: '/assets/activities/kait-technical-internship/Portfolio-Presentation.jpg',
            alt: 'KAIT Technical Internship Program — Presentation During the Selection Process',
            caption:
              'KAIT Technical Internship Program — Presentation During the Selection Process',
          },
        ],
        details: {
          paragraphs: [
            'Selection ran through a Portfolio and GPA review followed by a faculty interview covering past projects, technical knowledge, and readiness to live and work in Japan.',
            "In KAIT's Robotics Lab, developed an AI layer that screens and interprets voice commands — including a Thai-language command path — to control a wheelchair-assistive robot arm more precisely, the same line of work behind my offline bilingual voice-controlled robot arm research.",
          ],
          internalLink: {
            label: 'offline bilingual voice-controlled robot arm research',
            to: '/projects/robot',
          },
          externalLink: {
            label: 'Read the full story on BU News',
            href: 'https://www.bu.ac.th/th/featured-stories/2593',
          },
        },
      },
    ],
  },
  {
    id: 'seminars-conferences',
    title: 'Seminars & Conferences',
    items: [
      {
        id: 'reactor-entrecamp-asia',
        title: 'Reactor EntreCamp Asia',
        meta: 'Virtual Edition · 22 December 2020',
        description:
          "Attended Reactor School's virtual entrepreneurship & technology camp for Asia, focused on startup building and pitching skills.",
        coverImage: {
          src: '/Reactor EntreCamp Asia Vurtual Edition 2020 (Reactor School on 22 December 2020.jpg',
          alt: 'Reactor EntreCamp Asia 2020',
          caption: 'Reactor EntreCamp Asia 2020',
        },
      },
    ],
  },
  {
    id: 'robotics-competitions-camps',
    title: 'Robotics Competitions & Camps',
    items: [
      {
        id: 'wro-thailand-2015',
        title: 'World Robot Olympiad Thailand',
        meta: '25–26 June 2015 · Nakhon Pathom Rajabhat University',
        description:
          'Competed in the Robot Explorer category, designing and programming an autonomous robot to navigate and complete mission tasks.',
        coverImage: {
          src: '/WORLD ROBOT OLYMPAID THAILAND 2015 (Robot Explorer).jpg',
          alt: 'WRO Thailand 2015',
          caption: 'WRO Thailand 2015',
        },
      },
      {
        id: 'zeer-robotics-open-2015',
        title: 'Zeer Robotics Open',
        meta: '18–20 February 2015 · 1st Runner-up',
        description:
          'Robokit BEAM Race, integrated circuit category (age 14 and under), held at Zeer Rangsit, Pathum Thani.',
        coverImage: {
          src: '/Zeer Robotics Open 2015 (1st runner-up age 14 and under Robokit BEAM Race 2015 intergrated Circuit).jpg',
          alt: 'Zeer Robotics Open 2015',
          caption: 'Zeer Robotics Open 2015',
        },
      },
      {
        id: 'pantip-robot-contest-2014',
        title: 'Pantip Robot Contest',
        meta: '2014 · 2nd Runner-up',
        description: 'BEAM Race category at the 3rd Pantip Robot Contest.',
        coverImage: {
          src: '/3rd Pantip Robot Contest 2014 2rd runner-up BEAM Race.jpg',
          alt: '3rd Pantip Robot Contest 2014',
          caption: '3rd Pantip Robot Contest 2014',
        },
      },
    ],
  },
];

export const certificationsData: CertificationItem[] = [
  {
    id: 'nt-industrial-innovation-project-2026',
    category: 'Industry-Driven Project',
    title: 'Industrial Innovation Project Participant',
    date: '19 November 2026',
    issuer: 'National Telecom (NT) & Bangkok University Graduate School',
    description:
      'Recognized for participating in a 10-month industry-driven project (15 January – 20 November 2026), gaining practical learning experiences through real industry challenges in collaboration with experts from National Telecom (NT) and Bangkok University.',
    image: {
      src: '/assets/certifications/NT-Industrial-Innovation-Project-2026.jpg',
      alt: 'Certificate of Industrial Innovation Project Participant from National Telecom (NT) and Bangkok University Graduate School',
      caption:
        'Certificate of Industrial Innovation Project Participant — National Telecom (NT) & Bangkok University (Nov 2026)',
    },
  },
  {
    id: 'ncsa-cybersecurity-foundation',
    category: 'IT Certifications',
    title: 'Cybersecurity Foundation Course',
    date: '23 January 2026',
    issuer: 'Office of the National Cyber Security Committee (NCSA), Thailand',
    verificationCode: '5252678653SX',
    description:
      'Completed a 21-hour foundation course on cybersecurity via NCSA e-Learning, issued by the Office of the National Cyber Security Committee, Thailand (Verification code: 5252678653SX).',
    image: {
      src: '/assets/certifications/Cybersecurity-Foundation-Course.jpg',
      alt: 'Cybersecurity Foundation Course certificate from Thailand NCSA',
      caption: 'Cybersecurity Foundation Course — NCSA',
    },
  },
];

export const certificatesData: CertificateItem[] = [
  {
    id: 'global-robot-camp-2014-1',
    title: 'Global Robot Camp 2014',
    subtitle: 'Award of Excellence - Future City Planning',
    year: '2014',
    category: 'Robotics',
    image: {
      src: '/2014 Global Robot Camp (Award of Excellence for outstanding performance in Future City Planing).jpg',
      alt: 'Global Robot Camp 2014',
      caption: 'Global Robot Camp 2014 - Future City Planning',
    },
  },
  {
    id: 'global-robot-camp-2014-2',
    title: 'Global Robot Camp 2014',
    subtitle: 'Award of Excellence (Pt 2)',
    year: '2014',
    category: 'Robotics',
    image: {
      src: '/2014 Global Robot Camp (Award of Excellence for outstanding performance in Future City Planing)2.jpg',
      alt: 'Global Robot Camp 2014',
      caption: 'Global Robot Camp 2014 - Future City Planning (Page 2)',
    },
  },
  {
    id: 'green-energy-robotics-camp-2014',
    title: 'Green Energy Robotics Camp 2014',
    subtitle: 'Participation & Excellence',
    year: '2014',
    category: 'Robotics',
    image: {
      src: '/2014 Green Energy Robotics Camp.jpg',
      alt: 'Green Energy Robotics Camp',
      caption: 'Green Energy Robotics Camp 2014',
    },
  },
  {
    id: 'pantip-robot-contest-2014',
    title: 'Pantip Robot Contest 2014',
    subtitle: '2nd Runner-up, BEAM Race',
    year: '2014',
    category: 'Robotics',
    image: {
      src: '/3rd Pantip Robot Contest 2014 2rd runner-up BEAM Race.jpg',
      alt: '3rd Pantip Robot Contest 2014',
      caption: '3rd Pantip Robot Contest 2014',
    },
  },
  {
    id: 'robot-project-sbac',
    title: 'Robot Project at SBAC',
    subtitle: 'Hands-on Robotics Experience',
    year: '2019–2021',
    category: 'Robotics',
    image: {
      src: '/Activity Robot.jpg',
      alt: 'Activity Robot',
      caption: 'Activity Robot',
    },
  },
  {
    id: 'flight-training-2018',
    title: 'Flight Training 2018',
    subtitle: 'U-Tapao Rayong International Airport',
    year: '2018',
    category: 'Aviation & Science',
    image: {
      src: '/D-0507 Flight Training on 20 March 2018 at U-Tapao Rayoung International Airport Thailand.jpg',
      alt: 'Flight Training 2018',
      caption: 'Flight Training 2018',
    },
  },
  {
    id: 'mackenzie-school-english-2015',
    title: 'Mackenzie School of English',
    subtitle: 'Language Course, Edinburgh 2015',
    year: '2015',
    category: 'International & Camps',
    image: {
      src: '/English Language Course on 5-16 October 2015 (The Mackenzie School of English, Edinburgh).jpg',
      alt: 'English Language Course 2015',
      caption: 'English Language Course 2015',
    },
  },
  {
    id: 'inex-robotics-league-2015',
    title: 'INEX Robotics League 2015',
    subtitle: 'Sumo Robot (Age 14 & Under)',
    year: '2015',
    category: 'Robotics',
    image: {
      src: '/INEX Robotics School League 2015 (Sumo Robot age 14 and under).jpg',
      alt: 'INEX Robotics School League 2015',
      caption: 'INEX Robotics School League 2015',
    },
  },
  {
    id: 'reactor-entrecamp-asia-2020',
    title: 'Reactor EntreCamp Asia',
    subtitle: 'Virtual Edition 2020',
    year: '2020',
    category: 'International & Camps',
    image: {
      src: '/Reactor EntreCamp Asia Vurtual Edition 2020 (Reactor School on 22 December 2020.jpg',
      alt: 'Reactor EntreCamp Asia 2020',
      caption: 'Reactor EntreCamp Asia 2020',
    },
  },
  {
    id: 'science-project-contest-grade-6',
    title: 'Science Project Contest',
    subtitle: 'Award Winning Project (Grade 6)',
    year: 'Grade 6',
    category: 'Aviation & Science',
    image: {
      src: '/Science Project Contest for Grade 6 (Award Winning).jpg',
      alt: 'Science Project Contest',
      caption: 'Science Project Contest',
    },
  },
  {
    id: 'smart-robot-camp-2015',
    title: 'Smart Robot Camp 2015',
    subtitle: 'Oct 20-22, 2015',
    year: '2015',
    category: 'Robotics',
    image: {
      src: '/Smart Robot Camp on 20-22 October 2015.jpg',
      alt: 'Smart Robot Camp 2015',
      caption: 'Smart Robot Camp 2015',
    },
  },
  {
    id: 'robot-maid-contest-2013',
    title: 'Robot Maid Contest 2013',
    subtitle: 'Communication Robot Contest',
    year: '2013',
    category: 'Robotics',
    image: {
      src: '/The Robot Maid and Communucation Robot Contest 2013.jpg',
      alt: 'Robot Maid Concept',
      caption: 'Robot Maid Contest 2013',
    },
  },
  {
    id: 'young-prodigy-singapore-2014',
    title: 'Young Prodigy Singapore',
    subtitle: 'English Holiday Programme 2014',
    year: '2014',
    category: 'International & Camps',
    image: {
      src: '/The YOUNG PRODIGY LANGUAGE SCHOOL SINGAPORE English Holiday Programme on 21 April - 2 May 2014.jpg',
      alt: 'Language School Singapore',
      caption: 'Young Prodigy Language School',
    },
  },
  {
    id: 'wro-thailand-2014-central',
    title: 'WRO Thailand 2014',
    subtitle: 'Central Championship Stadium',
    year: '2014',
    category: 'Robotics',
    image: {
      src: '/WORLD ROBOT OLYMPAID THAILAND 2014(Central Championship Stadium).jpg',
      alt: 'WRO Thailand 2014 Central',
      caption: 'WRO Thailand 2014 Central',
    },
  },
  {
    id: 'wro-thailand-2014-championship',
    title: 'WRO Thailand 2014',
    subtitle: 'Thailand Championship Stadium',
    year: '2014',
    category: 'Robotics',
    image: {
      src: '/WORLD ROBOT OLYMPAID THAILAND 2014(Thailand Championship Stadium).jpg',
      alt: 'WRO Thailand 2014 Championship',
      caption: 'WRO Thailand 2014 Championship',
    },
  },
  {
    id: 'wro-thailand-2015',
    title: 'WRO Thailand 2015',
    subtitle: 'Robot Explorer',
    year: '2015',
    category: 'Robotics',
    image: {
      src: '/WORLD ROBOT OLYMPAID THAILAND 2015 (Robot Explorer).jpg',
      alt: 'WRO Thailand 2015',
      caption: 'WRO Thailand 2015',
    },
  },
  {
    id: 'zeer-robotics-open-2015',
    title: 'Zeer Robotics Open 2015',
    subtitle: '1st Runner-up, BEAM Race',
    year: '2015',
    category: 'Robotics',
    image: {
      src: '/Zeer Robotics Open 2015 (1st runner-up age 14 and under Robokit BEAM Race 2015 intergrated Circuit).jpg',
      alt: 'Zeer Robotics Open 2015',
      caption: 'Zeer Robotics Open 2015',
    },
  },
];
