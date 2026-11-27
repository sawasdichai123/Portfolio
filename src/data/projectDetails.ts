import type { LightboxImage } from '../types';

export interface RobotProjectDetail {
  title: string;
  highlight: string;
  subtitle: string;
  meta: string;
  liveUrl: string;
  repoUrl: string;
  overview: string;
  metrics: Array<{ value: string; label: string }>;
  tools: string[];
  findings: Array<{ title: string; body: string }>;
  results: Array<{
    condition: string;
    sublabel?: string;
    accuracy: string;
    takeaway: string;
  }>;
  video: {
    src: string;
    poster: string;
    caption: string;
  };
}

export interface SundaeProjectDetail {
  title: string;
  subtitle: string;
  repoUrl: string;
  overview: string;
  contributions: Array<{ title: string; detail: string }>;
  attribution: string;
  tags: string[];
  screenshots: LightboxImage[];
}

export interface PosProjectDetail {
  title: string;
  subtitle: string;
  repoUrl: string;
  tags: string[];
  screenshots: LightboxImage[];
}

export interface CryptoProjectDetail {
  title: string;
  subtitle: string;
  repoUrl: string;
  tags: string[];
  screenshots: LightboxImage[];
}

export const robotProject: RobotProjectDetail = {
  title: 'Offline Bilingual Voice-Controlled Robot Arm',
  highlight: 'Voice-Controlled Robot Arm',
  subtitle:
    'A robot arm that takes spoken Thai/English commands and uses a local LLM to decide whether to execute, ask for clarification, or reject each one — grounded by vision, running fully offline.',
  meta: 'KAIT (Kanagawa Institute of Technology), Japan · June–July 2026 · Advisor: Prof. KAWARAZAKI Noriyuki · Target: IEEE RO-MAN / SII / RA-L',
  liveUrl: 'https://robot-overview.vercel.app',
  repoUrl: 'https://github.com/sawasdichai123/robot-overview',
  overview:
    'During my research internship at KAIT, I built an offline robot-arm system that takes spoken commands in Thai or English and decides how to act. Speech is transcribed with faster-whisper, a local LLM (Qwen2.5 7B on Ollama) classifies each command as EXECUTE, ASK (clarification), or REJECT, and a YOLOv8s + HSV vision pipeline grounds the decision in the objects actually on the table. The chosen action drives an OpenMANIPULATOR-X arm in RViz2 simulation over ROS 2 — with no internet connection required. The same decision pipeline was later wired up to a self-built physical 5-DOF arm (ESP32 + PCA9685, custom inverse kinematics), which picked up real bottles from spoken commands end-to-end.',
  metrics: [
    { value: '100%', label: 'Decision accuracy, local (30/30 trials)' },
    { value: '3', label: 'Decisions: Execute / Ask / Reject' },
    { value: '2', label: 'Languages (Thai & English)' },
    { value: '7B', label: 'Local model, fully offline' },
  ],
  tools: [
    'Qwen2.5 7B (Ollama)',
    'YOLOv8s + HSV',
    'faster-whisper (STT)',
    'gTTS (TTS)',
    'ROS 2 Humble',
    'OpenMANIPULATOR-X (sim)',
    'ESP32 + PCA9685 (real arm)',
    'Intel RealSense',
    'Custom IK (Python)',
    'Python',
    'Mac M3 (Metal GPU)',
    'Ubuntu 22.04 ARM64',
  ],
  findings: [
    {
      title: 'Clarification is necessary (H1).',
      body: 'Removing the clarification step drops decision accuracy to 63.3%, and on ambiguous commands the system\'s "first-match" guess is systematically biased toward whichever object vision detects most confidently (14.3% vs 78.6% task success depending on scene layout, averaging 46.4%) — not a random error.',
    },
    {
      title: 'A local ≤7B model matches cloud-tier accuracy (H2).',
      body: 'The local Qwen2.5 7B and a cloud model (Claude Sonnet 5) both reach 100% on the same 30 cases; the local system trades ~7 s of latency for fully offline operation and zero per-token cost.',
    },
    {
      title: '~7B is the capability threshold.',
      body: 'Across the Qwen2.5 size ladder (0.5B → 7B), every sub-7B model collapses to EXECUTE 0% (it over-asks even fully-specified commands); all three decision states only arrive reliably at 7B — a threshold, not smooth scaling.',
    },
    {
      title: 'Beyond simulation — a real robot picks things up.',
      body: 'I hand-built a 5-DOF arm (ESP32 + PCA9685, DS3218 servos, custom geometric IK) and wired the same voice → LLM → vision decision pipeline into it over serial. With an Intel RealSense for metric depth, it completed full voice-commanded pick-and-place — standby → pick → place → standby — repeatably. This is a qualitative hardware demonstration alongside the RViz2-simulated results above, not a replacement for them.',
    },
  ],
  results: [
    {
      condition: 'C1 — Local + clarification',
      sublabel: '(qwen2.5:7b, proposed system)',
      accuracy: '100% (30/30)',
      takeaway: 'Proposed system; re-validated 3×. ~11.8 s avg, later tuned to 9.4 s.',
    },
    {
      condition: 'C2 — No-clarification baseline',
      accuracy: '63.3%',
      takeaway:
        'Ambiguous task success ≈46.4% (bias-controlled) → clarification is needed (H1).',
    },
    {
      condition: 'C3 — Cloud reference',
      sublabel: '(Claude Sonnet 5)',
      accuracy: '100% (30/30)',
      takeaway:
        'Same prompt/cases as C1 → local matches cloud, faster per-call but online-only (H2).',
    },
  ],
  video: {
    src: '/assets/video/esp32-pickplace.mp4',
    poster: '/assets/video/esp32-pickplace-poster.jpg',
    caption:
      'Real ESP32/PCA9685 arm executing a voice command end-to-end, controlled through the Robot Control Center GUI (live YOLO detection shown on-screen).',
  },
};

export const sundaeProject: SundaeProjectDetail = {
  title: 'The Sundae Project',
  subtitle:
    "An AI RAG platform that answers customer questions from an organization's knowledge base across LINE and web chat, handing off to a human agent when needed.",
  repoUrl: 'https://github.com/sawasdichai123/Sundae-Al-Rag-Qwen3',
  overview:
    "Sundae is a customer-support platform where an AI RAG chatbot answers questions from an organization's uploaded knowledge base and talks to customers over LINE and a website chat widget, handing the conversation to a human agent when needed. It is multi-tenant, so each organization manages its own bots, team, and knowledge base. Built as a team project with React, FastAPI, and Supabase.",
  contributions: [
    {
      title: 'Multi-tenant organization system',
      detail:
        'organization management, multi-admin and role-based access control, transfer ownership, member and bot counts, email invitations, and org logo upload.',
    },
    {
      title: 'Authentication & security',
      detail:
        'JWT auth, Row-Level Security policies, AES-GCM encryption for LINE secrets, the password-reset flow, and input validation.',
    },
    {
      title: 'Admin inbox & human handoff',
      detail:
        'a realtime inbox with status tracking and filters, cancel-handoff, and message source references.',
    },
    {
      title: 'Omnichannel integration',
      detail:
        'LINE webhook postbacks, an embeddable web chat widget, and the integration embed-code page.',
    },
    {
      title: 'Knowledge base',
      detail: 'document upload (PDF/DOCX), storage display, and the PDF viewer.',
    },
    {
      title: 'Internationalization',
      detail: 'a full Thai/English language toggle across every page.',
    },
  ],
  attribution:
    'The core RAG engine (Thai text splitting, vector search, embedding + reranker, and LLM generation) and the initial project scaffolding were built by a teammate.',
  tags: ['React', 'FastAPI', 'Supabase', 'LlamaIndex (RAG)', 'LINE API'],
  screenshots: [
    {
      src: '/assets/projects/sundae/Dashboard.jpg',
      alt: 'Dashboard',
      caption: 'Dashboard',
    },
    {
      src: '/assets/projects/sundae/Inbox.jpg',
      alt: 'Inbox',
      caption: 'Inbox',
    },
    {
      src: '/assets/projects/sundae/Web Chat.jpg',
      alt: 'Web Chat',
      caption: 'Web Chat',
    },
    {
      src: '/assets/projects/sundae/Bots.jpg',
      alt: 'Bots',
      caption: 'Bots Configuration',
    },
    {
      src: '/assets/projects/sundae/Knowledge Base.jpg',
      alt: 'Knowledge Base',
      caption: 'Knowledge Base',
    },
    {
      src: '/assets/projects/sundae/Integration.jpg',
      alt: 'Integration',
      caption: 'Integrations',
    },
    {
      src: '/assets/projects/sundae/Approvals.jpg',
      alt: 'Approvals',
      caption: 'Approvals',
    },
    {
      src: '/assets/projects/sundae/Login.jpg',
      alt: 'Login',
      caption: 'Login',
    },
  ],
};

export const posProject: PosProjectDetail = {
  title: 'Stock Management & POS System',
  subtitle:
    'A cross-platform mobile application for inventory management and Point of Sale operations using .NET 8 (MAUI).',
  repoUrl: 'https://github.com/sawasdichai123/POS_Application-.net8-',
  tags: ['C#', '.NET 8 (MAUI)', 'SQLite'],
  screenshots: [
    {
      src: '/assets/projects/pos/Dashboard.jpg',
      alt: 'Dashboard',
      caption: 'Dashboard',
    },
    {
      src: '/assets/projects/pos/Orders.jpg',
      alt: 'Orders',
      caption: 'Orders',
    },
    {
      src: '/assets/projects/pos/Menu Items.jpg',
      alt: 'Menu Items',
      caption: 'Menu Items',
    },
    {
      src: '/assets/projects/pos/Stock Inventory.jpg',
      alt: 'Stock Inventory',
      caption: 'Stock Inventory',
    },
    {
      src: '/assets/projects/pos/Payments.jpg',
      alt: 'Payments',
      caption: 'Payments',
    },
    {
      src: '/assets/projects/pos/Customers.jpg',
      alt: 'Customers',
      caption: 'Customers',
    },
    {
      src: '/assets/projects/pos/Suppliers.jpg',
      alt: 'Suppliers',
      caption: 'Suppliers',
    },
    {
      src: '/assets/projects/pos/Staff Managment.jpg',
      alt: 'Staff Management',
      caption: 'Staff Management',
    },
    {
      src: '/assets/projects/pos/Reports.jpg',
      alt: 'Reports',
      caption: 'Reports',
    },
    {
      src: '/assets/projects/pos/User Management.jpg',
      alt: 'User Management',
      caption: 'User Management',
    },
    {
      src: '/assets/projects/pos/Change Password.jpg',
      alt: 'Change Password',
      caption: 'Change Password',
    },
  ],
};

export const cryptoProject: CryptoProjectDetail = {
  title: 'CryptoPulse Dashboard',
  subtitle:
    'A React dashboard for tracking cryptocurrency markets — live prices and historical price charts from the Alpha Vantage API — with a terminal-style interface.',
  repoUrl: 'https://github.com/sawasdichai123/Dashboard-Crypto',
  tags: ['React', 'Vite', 'Tailwind CSS', 'Alpha Vantage API'],
  screenshots: [
    {
      src: '/assets/projects/CryptoPlus/CryptoPlus Dashboard.jpg',
      alt: 'Dashboard',
      caption: 'Dashboard',
    },
    {
      src: '/assets/projects/CryptoPlus/CryptoPlus Information price.jpg',
      alt: 'Coin Information',
      caption: 'Coin Information & Price Chart',
    },
  ],
};
