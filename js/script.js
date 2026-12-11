/**
 * Jitendra Sharma — Premium 2026 Portfolio Core Script
 * Architecture: ES6+ Modular, Theme Controller, i18n Engine, Canvas Tech Ecosystem,
 * Projects Case Study Engine, GitHub Activity Fetcher, Cloud Database Sync
 */

(function () {
  'use strict';

  // ==========================================================================
  // 1. Multi-Language Dictionary (English & Nepali)
  // ==========================================================================
  const translations = {
    en: {
      nav_home: "Home",
      nav_about: "About",
      nav_projects: "Projects",
      nav_experience: "Experience",
      nav_skills: "Skills",
      nav_certifications: "Certifications",
      nav_blog: "Blog",
      nav_learning: "Learning",
      nav_contact: "Contact",
      download_cv: "Download CV",
      status_badge: "Available for technical roles & high-impact projects",
      hero_headline: "Building secure, scalable, and intelligent digital solutions.",
      hero_desc: "Multidisciplinary technology professional bridging enterprise software development, resilient IT infrastructure, cloud fundamentals, cybersecurity, and AI-enabled operations.",
      view_projects: "View Projects",
      connect_cta: "Let's Connect",
      about_kicker: "Multidisciplinary Professional",
      about_title: "Bridging Software, Infrastructure & Artificial Intelligence",
      about_desc1: "I specialize in architecting and supporting end-to-end digital ecosystems. From designing customer-facing enterprise CRM platforms to administering high-availability Linux networks, securing critical financial data, and deploying AI-driven pipelines.",
      about_desc2: "With a strong background in Electronics & Communication Engineering paired with 5+ years of practical IT operations, I bring rare cross-functional agility to modern engineering teams.",
      stat_exp: "5+ Years",
      stat_exp_desc: "Enterprise IT, full-stack development, and network infrastructure.",
      stat_trained: "400+",
      stat_trained_desc: "IT professionals, engineers, and students trained in technology.",
      projects_kicker: "Featured Work",
      projects_title: "Production Systems & Engineering Showcase",
      projects_subtitle: "Curated selection of enterprise CRMs, healthcare systems, AI pipelines, and IoT solutions.",
      filter_all: "All",
      filter_software: "Software / CRM",
      filter_ai: "AI & Data",
      filter_infra: "Infrastructure",
      filter_iot: "Electronics / IoT",
      exp_kicker: "Career Trajectory",
      exp_title: "Professional Experience",
      exp_subtitle: "Verified chronological history from enterprise IT management to software engineering.",
      skills_kicker: "Technical Ecosystem",
      skills_title: "Capabilities & Tooling",
      skills_subtitle: "An interactive overview of core competencies across modern technology domains.",
      contact_kicker: "Get In Touch",
      contact_title: "Let's Build Something Meaningful",
      contact_subtitle: "Open to software development opportunities, IT infrastructure roles, cloud/networking projects, and technical consulting.",
      send_message: "Send Message",
      msg_success: "Thank you! Your message has been sent successfully.",
      msg_error: "Please fill all required fields correctly."
    },
    ne: {
      nav_about: "बारेमा",
      nav_projects: "परियोजनाहरू",
      nav_experience: "अनुभव",
      nav_skills: "दक्षता",
      nav_certifications: "प्रमाणपत्र",
      nav_blog: "ब्लग",
      nav_learning: "सिकाइ",
      nav_contact: "सम्पर्क",
      download_cv: "सीभी डाउनलोड",
      status_badge: "नयाँ प्राविधिक अवसर तथा परियोजनाका लागि उपलब्ध",
      hero_headline: "सुरक्षित, भरपर्दो र आधुनिक डिजिटल प्रणाली निर्माण।",
      hero_desc: "सफ्टवेयर विकास, सूचना प्रविधि पूर्वाधार, क्लाउड, साइबर सुरक्षा, र एआई प्रणालीमा काम गर्ने बहुआयामिक प्रविधि इन्जिनियर।",
      view_projects: "परियोजनाहरू हेर्नुहोस्",
      connect_cta: "सम्पर्क गरौं",
      about_kicker: "व्यावसायिक परिचय",
      about_title: "सफ्टवेयर, पूर्वाधार र एआई प्रविधिको संयोजन",
      about_desc1: "म आधुनिक डिजिटल प्रणालीहरूको विकास र व्यवस्थापनमा विशेषज्ञता राख्छु—जसमा इन्टरप्राइज सीआरएम, लिनक्स सर्भर पूर्वाधार, डाटा सुरक्षा र एआई-सञ्चालित कार्यप्रवाहहरू पर्दछन्।",
      about_desc2: "इलेक्ट्रोनिक्स तथा सञ्चार इन्जिनियरिङ पृष्ठभूमि र ५+ वर्षको व्यावहारिक अनुभवका साथ, म जटिल प्राविधिक चुनौतीहरू समाधान गर्न सक्षम छु।",
      stat_exp: "५+ वर्ष",
      stat_exp_desc: "इन्टरप्राइज आईटी, सफ्टवेयर विकास र नेटवर्क पूर्वाधार।",
      stat_trained: "४००+",
      stat_trained_desc: "प्रविधि क्षेत्रमा तालिम प्राप्त विद्यार्थी तथा इन्जिनियरहरू।",
      projects_kicker: "प्रमुख कार्यहरू",
      projects_title: "उत्पादन प्रणाली र परियोजना प्रदर्शन",
      projects_subtitle: "सीआरएम सफ्टवेयर, स्वास्थ्य सूचना प्रणाली, एआई र आईओटी कार्यहरूको संग्रह।",
      filter_all: "सबै",
      filter_software: "सफ्टवेयर / सीआरएम",
      filter_ai: "एआई तथा डाटा",
      filter_infra: "पूर्वाधार",
      filter_iot: "इलेक्ट्रोनिक्स / आईओटी",
      exp_kicker: "कार्य अनुभव",
      exp_title: "व्यावसायिक अनुभव",
      exp_subtitle: "आईटी व्यवस्थापनदेखि सफ्टवेयर विकाससम्मको प्रमाणित कार्य अनुभव।",
      skills_kicker: "प्राविधिक दक्षता",
      skills_title: "क्षमता तथा उपकरणहरू",
      skills_subtitle: "आधुनिक प्रविधि क्षेत्रहरूमा मेरा मुख्य सीप तथा ज्ञानको अवलोकन।",
      contact_kicker: "सम्पर्क",
      contact_title: "आउनुहोस्, सँगै केही नयाँ निर्माण गरौं",
      contact_subtitle: "सफ्टवेयर विकास, पूर्वाधार व्यवस्थापन, क्लाउड/नेटवर्किङ र प्राविधिक सल्लाहका लागि म सधैं तयार छु।",
      send_message: "सन्देश पठाउनुहोस्",
      msg_success: "धन्यवाद! तपाईंको सन्देश सफलतापूर्वक पठाइयो।",
      msg_error: "कृपया सबै आवश्यक विवरणहरू सही भर्नुहोस्।"
    }
  };

  let currentLang = localStorage.getItem('site_lang') || 'en';

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('site_lang', lang);
    const dict = translations[lang] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    const langBtnText = document.getElementById('langBtnText');
    if (langBtnText) {
      langBtnText.textContent = lang === 'ne' ? 'नेपाली' : 'EN';
    }
  }

  // ==========================================================================
  // 2. Comprehensive Projects Dataset (With Rich Case Studies)
  // ==========================================================================
  const projectsData = [
    {
      id: "dreams-care-home-crm",
      title: "Dreams Care Home CRM",
      category: "software",
      categoryDisplay: "Software / CRM / Enterprise",
      featured: true,
      overview: "An enterprise-grade CRM and care management platform built to streamline patient logs, caregiver scheduling, multi-tier billing, and role-based auditing.",
      problem: "Healthcare residential homes frequently suffer from scattered paperwork, compliance oversights, and asynchronous staff communication that delay urgent care coordination.",
      role: "Lead Software Developer & System Architect. Responsible for database architecture, workflow automation, secure authentication, and frontend integration.",
      techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "REST APIs", "Tailwind CSS"],
      features: [
        "Patient intake, automated health telemetry logs, and dietary trackers.",
        "Role-Based Access Control (Admin, Nurse, Family Representative, Auditor).",
        "Automated recurring invoicing and financial ledger reporting.",
        "Real-time shift notifications and medication dispense reminders."
      ],
      process: "Conducted stakeholder interviews with care supervisors, modeled normalized relational schemas in PostgreSQL, built modular React frontend components with strict TypeScript safety, and established automated audit trail logs for medical data compliance.",
      results: "Reduced administrative operational overhead by 40%, eliminated manual charting errors, and provided an auditable digital trail for care audits.",
      challenges: "Ensuring sensitive resident health records met stringent privacy constraints while maintaining sub-second query speeds across historical medical records.",
      github: "https://github.com/Jitendra83-coder",
      demo: "https://www.jitendra-sharma.com.np/"
    },
    {
      id: "route2uni-crm",
      title: "Route2Uni CRM & Student Portal",
      category: "software",
      categoryDisplay: "Software / CRM / EdTech",
      featured: true,
      overview: "Comprehensive international education consultancy CRM handling university admissions, course catalogues, multi-country visa pipelines, and applicant tracking.",
      problem: "Education consultancies managing hundreds of global applications lose high-value prospects due to fragmented follow-ups and uncoordinated document reviews.",
      role: "Information Technology Officer & Full-Stack Developer. Designed end-to-end applicant tracking, automated milestone notifications, and secure credential storage.",
      techStack: ["JavaScript (ES6+)", "React", "REST APIs", "MySQL", "Cloud Document Storage", "CSS Modules"],
      features: [
        "Interactive applicant pipeline Kanban with status progression.",
        "University search database indexing requirements across US, UK, Australia, and Canada.",
        "Document verification checklist with automated applicant alert emails.",
        "Counselor performance metrics and conversion analytics."
      ],
      process: "Designed a centralized workflow engine that maps every stage from initial IELTS counseling to final visa issuance. Built REST endpoints with input validation and indexed search queries for rapid university retrieval.",
      results: "Accelerated application submission turnaround by 35% and centralized documentation for multi-branch counseling teams.",
      challenges: "Handling heterogeneous university requirements and dynamic visa checklist rules across multiple international jurisdictions.",
      github: "https://github.com/Jitendra83-coder",
      demo: "https://www.jitendra-sharma.com.np/"
    },
    {
      id: "ehr-ehmis-systems",
      title: "e-HMIS & EHR Healthcare Systems",
      category: "infra",
      categoryDisplay: "Healthcare Technology / Infrastructure",
      featured: false,
      overview: "Implementation, testing, end-user training, and infrastructure support for national-standard Electronic Health Records (EHR) and Health Management Information Systems (e-HMIS).",
      problem: "Primary healthcare clinics and hospitals in regional hubs faced severe data fragmentation and manual reporting lag for essential medical statistics and epidemiological reporting.",
      role: "Technical Specialist & Trainer at Citizen Infotech. Deployed system configurations, validated data integrity, trained medical staff, and resolved live operational issues.",
      techStack: ["e-HMIS", "EHR Frameworks", "Database Management", "Linux Server Admin", "Healthcare Telemetry"],
      features: [
        "Electronic patient registration, outpatient/inpatient management, and diagnostic records.",
        "Standardized medical coding, pharmacy inventory tracking, and billing.",
        "Automated epidemiological aggregate report generation for health ministries.",
        "High-reliability local database synchronization and backup protocols."
      ],
      process: "Conducted on-site implementations across clinical environments, configured server instances, resolved network latency bottlenecks, and conducted comprehensive hands-on workshops for clinical personnel.",
      results: "Successfully trained dozens of healthcare administrators and ensured flawless reporting continuity across clinical deployments.",
      challenges: "Managing reliable data synchronization in environments with intermittent broadband connectivity.",
      github: "https://github.com/Jitendra83-coder",
      demo: "https://nepalehmis.com/"
    },
    {
      id: "ai-data-intelligence",
      title: "AI & Data Intelligence Workflows",
      category: "ai",
      categoryDisplay: "AI / Data Science / Automation",
      featured: false,
      overview: "Automated data pipelines, machine learning evaluation scripts, and intelligent reporting tools designed for high-accuracy analytics and operational decision-making.",
      problem: "Organizations amass large volumes of unstructured operational data that remain unanalyzed, leading to delayed decision cycles and manual spreadsheet bottlenecks.",
      role: "AI Engineer & Data Analyst. Formulated data cleaning pipelines, exploratory models, statistical evaluations, and API integration for predictive metrics.",
      techStack: ["Python", "Pandas", "NumPy", "Scikit-Learn", "SQL", "LLM APIs", "Data Visualization"],
      features: [
        "Automated data extraction, anomaly detection, and schema reconciliation.",
        "Predictive classification models for customer churn and demand estimation.",
        "Automated text summarization and categorization via modern AI APIs.",
        "Interactive KPI dashboards highlighting actionable trends."
      ],
      process: "Developed reproducible Python pipelines utilizing vectorization, established data validation rules, benchmarked regression and classification models, and deployed scheduled batch jobs.",
      results: "Cut repetitive reporting cycles from days to minutes while revealing operational efficiencies through statistical insights.",
      challenges: "Preventing data leakage and optimizing ETL memory footprints when processing large tabular datasets.",
      github: "https://github.com/Jitendra83-coder",
      demo: "https://www.jitendra-sharma.com.np/"
    },
    {
      id: "smart-home-automation",
      title: "Smart Home Automation & IoT Ecosystem",
      category: "iot",
      categoryDisplay: "Electronics / Embedded Systems",
      featured: false,
      overview: "An IoT-based automation and telemetry platform utilizing ESP32 microcontrollers, environmental sensors, and mobile dashboards for intelligent appliance control.",
      problem: "Traditional home electrical infrastructures lack remote intelligence, energy consumption awareness, and proactive safety shutoffs.",
      role: "Hardware & Firmware Engineer. Designed relay switching circuits, programmed ESP32 firmware, and integrated MQTT wireless protocol.",
      techStack: ["ESP32", "C/C++", "Arduino IDE", "MQTT Protocol", "IoT Sensors", "Circuit Design"],
      features: [
        "Low-latency wireless control of lighting, ventilation, and power relays.",
        "Live temperature, humidity, and atmospheric telemetry reporting.",
        "Safety triggers for automatic cutoff upon abnormal heat or current spikes.",
        "Mobile dashboard interface with low bandwidth footprint."
      ],
      process: "Breadboard prototyping followed by custom PCB layout, firmware state-machine optimization for power efficiency, and MQTT broker setup with lightweight payloads.",
      results: "Delivered responsive, ultra-reliable hardware control with 99.8% wireless packet delivery over standard Wi-Fi.",
      challenges: "Mitigating electrical interference and voltage back-EMF from inductive relay coils.",
      github: "https://github.com/Jitendra83-coder",
      demo: "https://www.jitendra-sharma.com.np/"
    },
    {
      id: "rfid-attendance-system",
      title: "RFID-Based Enterprise Attendance System",
      category: "iot",
      categoryDisplay: "Electronics / IoT / Database",
      featured: false,
      overview: "Automated contact-free identification and attendance tracking system integrating RC522 RFID readers, Arduino microcontrollers, and central MySQL logging.",
      problem: "Manual attendance registers and optical scanners cause entrance congestion and suffer from clock-in inaccuracies or buddy-punching.",
      role: "Embedded Developer & Systems Integrator. Developed serial communication protocols between reader hardware and backend database scripts.",
      techStack: ["Arduino", "RFID (RC522)", "C++", "Python Serial Sync", "MySQL Database"],
      features: [
        "Sub-second contactless card authentication with auditory and visual confirmation.",
        "Automatic timestamping and shift allocation in a centralized database.",
        "Daily automated summary reports and absence flagging.",
        "Tamper-proof local buffer storing offline swipes during network drops."
      ],
      process: "Configured SPI communication between the RC522 and MCU, authored Python listener service to parse serial datagrams, and implemented database transactions with uniqueness constraints.",
      results: "Streamlined personnel check-in with instantaneous verification and zero manual transcription errors.",
      challenges: "Ensuring offline card scans were buffered securely in EEPROM during power or network hiccups and synced upon reconnection.",
      github: "https://github.com/Jitendra83-coder",
      demo: "https://www.jitendra-sharma.com.np/"
    },
    {
      id: "dsp-audio-processing",
      title: "Digital Signal Processing Suite",
      category: "iot",
      categoryDisplay: "Electronics / DSP / Audio",
      featured: false,
      overview: "Computational signal processing suite implementing digital filters (FIR/IIR), FFT spectral analysis, noise cancellation, and equalization.",
      problem: "Analog audio capture in noisy environments introduces broadband static and harmonics that degrade speech intelligibility.",
      role: "Algorithm Developer. Programmed MATLAB and Python algorithms for signal decomposition and frequency transformation.",
      techStack: ["MATLAB", "Python (SciPy)", "FFT Algorithms", "Filter Design", "Signal Simulation"],
      features: [
        "Band-pass and notch filtering targeting 50/60 Hz electrical hum.",
        "Fast Fourier Transform (FFT) real-time spectral visualization.",
        "Adaptive noise suppression using least-mean-squares (LMS) filtering.",
        "Audio dynamic range compression and harmonic enhancement."
      ],
      process: "Designed filter transfer functions in MATLAB Filter Designer, benchmarked impulse response stability in frequency domain, and ported algorithms to Python for batch processing.",
      results: "Achieved a 16 dB signal-to-noise ratio (SNR) improvement on degraded voice recordings.",
      challenges: "Balancing filter transition steepness with phase distortion and computational delay.",
      github: "https://github.com/Jitendra83-coder",
      demo: "https://www.jitendra-sharma.com.np/"
    },
    {
      id: "wireless-power-transfer",
      title: "Wireless Power Transfer System",
      category: "iot",
      categoryDisplay: "Electronics / Power Engineering",
      featured: false,
      overview: "Resonant inductive coupling system engineered to transmit electrical energy across air gaps without physical wire connections.",
      problem: "Mechanical charging ports in wearable and medical devices suffer from corrosion, dirt accumulation, and mechanical wear over repetitive cycles.",
      role: "Circuit & Simulation Designer. Modeled resonance tanks, simulated magnetic flux linkage, and verified thermal dissipation.",
      techStack: ["Proteus VSM", "Circuit Design", "Resonant Inductive Coupling", "Power Electronics"],
      features: [
        "High-frequency LC tank oscillation producing resonant electromagnetic fields.",
        "Receiver rectification and smoothing circuitry for 5V regulated output.",
        "Thermal protection and over-current shutdown.",
        "Optimal distance and alignment calibration."
      ],
      process: "Calculated primary and secondary coil inductance ratios, simulated sinusoidal waveforms in Proteus, constructed physical coil prototypes, and tested coupling efficiencies.",
      results: "Demonstrated efficient contactless power delivery capable of powering sensors and charging lithium-ion battery modules across a 15mm gap.",
      challenges: "Minimizing eddy current heat losses in surrounding conductive surfaces.",
      github: "https://github.com/Jitendra83-coder",
      demo: "https://www.jitendra-sharma.com.np/"
    },
    {
      id: "voice-controlled-robot",
      title: "Voice-Controlled Robotic Platform",
      category: "iot",
      categoryDisplay: "Electronics / Robotics / Embedded",
      featured: false,
      overview: "Autonomous mobile robotic chassis driven by real-time speech commands, ultrasonic obstacle avoidance, and dual H-bridge motor controllers.",
      problem: "Industrial and service environments often require hands-free navigation in hazardous or remote inspection quarters.",
      role: "Robotics Engineer. Programmed speech recognition modules, motor control PWM routines, and safety override interrupts.",
      techStack: ["Arduino", "Speech Recognition Module", "L298N Motor Driver", "Ultrasonic Sensors", "Embedded C"],
      features: [
        "Real-time voice parsing for multi-directional motion (Forward, Reverse, Turn, Halt).",
        "Hardware interrupt safety override preventing collisions via ultrasonic distance sensor.",
        "Pulse-Width Modulation (PWM) variable speed governor.",
        "Autonomous obstacle avoidance fallback mode."
      ],
      process: "Trained voice acoustic models for specific operator commands, built microcontroller interrupt routines for collision safety, and calibrated motor PWM curves for smooth acceleration.",
      results: "Achieved over 92% speech command accuracy in moderate ambient noise with zero wall collisions.",
      challenges: "Eliminating sensor false positives generated by motor electrical noise.",
      github: "https://github.com/Jitendra83-coder",
      demo: "https://www.jitendra-sharma.com.np/"
    },
    {
      id: "heart-rate-monitoring",
      title: "Portable Heart Rate Monitoring Device",
      category: "iot",
      categoryDisplay: "Biomedical / Embedded Systems",
      featured: false,
      overview: "Wearable biomedical sensor telemetry unit measuring photoplethysmogram (PPG) pulses and calculating real-time BPM with abnormal rhythm alerts.",
      problem: "Conventional clinical ECG equipment is bulky and inaccessible for continuous, mobile patient vital sign monitoring.",
      role: "Biomedical Firmware Developer. Formulated peak-detection algorithms, calibrated optical noise rejection, and integrated display drivers.",
      techStack: ["Optical Pulse Sensor", "Arduino", "Embedded C", "OLED Display", "I2C Protocol"],
      features: [
        "Optical pulse detection via infrared absorption changes in capillary tissue.",
        "Dynamic moving average peak calculation for accurate BPM filtering.",
        "Live waveform plotting on OLED display via I2C interface.",
        "Audible and visual threshold warnings for tachycardia and bradycardia."
      ],
      process: "Designed moving average and noise rejection filters in firmware, implemented battery-saving sleep cycles, and verified pulse readings against calibrated medical finger pulse oximeters.",
      results: "Delivered reliable heart rate measurements within +/- 2 BPM of hospital-grade benchmark equipment.",
      challenges: "Filtering out motion artifacts during patient movement.",
      github: "https://github.com/Jitendra83-coder",
      demo: "https://www.jitendra-sharma.com.np/"
    }
  ];

  // ==========================================================================
  // 2b. Content Store — admin-managed datasets (localStorage + Firestore)
  // ==========================================================================
  // Records saved from the Admin Command Center live in localStorage first and
  // are mirrored to Firestore. Resolution order for every section below:
  //   localStorage  ->  Firestore  ->  built-in defaults (site-defaults.js)
  const PORTFOLIO_DEFAULTS = window.PORTFOLIO_DEFAULTS || {};

  // localStorage key -> { doc, field } inside the portfolioData collection
  const CLOUD_SOURCES = {
    experience_items: { doc: 'experienceItems', field: 'items' },
    skill_pillars: { doc: 'skillPillars', field: 'pillars' },
    certification_items: { doc: 'certifications', field: 'items' },
    education_items: { doc: 'educationItems', field: 'items' },
    blog_items: { doc: 'blogItems', field: 'items' },
    learning_items: { doc: 'learningCourses', field: 'courses' },
    custom_projects: { doc: 'projectsList', field: 'projects' }
  };

  function esc(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function splitList(raw) {
    if (Array.isArray(raw)) return raw.map(v => String(v).trim()).filter(Boolean);
    return String(raw || '').split(',').map(v => v.trim()).filter(Boolean);
  }

  function defaultsFor(key, fallback) {
    if (Array.isArray(fallback)) return fallback;
    return Array.isArray(PORTFOLIO_DEFAULTS[key]) ? PORTFOLIO_DEFAULTS[key] : [];
  }

  /** Returns the local record (even when empty), or null when nothing is stored. */
  function readLocal(key) {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : null;
    } catch (e) {
      console.warn(`Ignoring unreadable local record: ${key}`, e);
      return null;
    }
  }

  function readCollection(key, fallback) {
    const local = readLocal(key);
    return local !== null ? local : defaultsFor(key, fallback);
  }

  function fetchCloud(key) {
    const source = CLOUD_SOURCES[key];
    if (!source || !window.db) return Promise.resolve(null);

    return window.db.collection('portfolioData').doc(source.doc).get()
      .then(doc => {
        if (!doc.exists) return null;
        const value = doc.data()[source.field];
        return Array.isArray(value) ? value : null;
      })
      .catch(err => {
        console.log(`Cloud read unavailable for ${source.doc}`, err);
        return null;
      });
  }

  function cacheLocal(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Could not cache cloud record locally:', e);
    }
  }

  /**
   * Always attempt to read from Firestore for all managed collections.
   * Merges cloud data with local data (cloud wins for freshness),
   * caches the merged result locally, and returns true if anything changed.
   */
  function hydrateFromCloud() {
    if (!window.db) return Promise.resolve(false);

    return Promise.all(Object.keys(CLOUD_SOURCES).map(key =>
      fetchCloud(key).then(cloud => {
        if (!cloud || !Array.isArray(cloud) || cloud.length === 0) return false;

        const local = readLocal(key);
        // If local exists and is identical to cloud, no update needed
        if (local && JSON.stringify(local) === JSON.stringify(cloud)) return false;

        cacheLocal(key, cloud);
        return true;
      })
    )).then(results => results.some(Boolean));
  }

  // ==========================================================================
  // 3. Theme Controller (Dark / Light) with Zero-FOUC & Persistence
  // ==========================================================================
  function initTheme() {
    const themeBtn = document.getElementById('themeToggleBtn');
    const savedTheme = localStorage.getItem('site_theme') || 'dark';

    function setTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      document.documentElement.style.colorScheme = theme;
      localStorage.setItem('site_theme', theme);
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'dark' ? '#07090e' : '#f8fafc');
      }
    }

    setTheme(savedTheme);

    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        setTheme(next);
      });
    }

    // System preference change listener
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      if (!localStorage.getItem('site_theme')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  // ==========================================================================
  // 4. Interactive Hero Canvas (Subtle Particle & Network Visualization)
  // ==========================================================================
  function initHeroCanvas() {
    const canvas = document.getElementById('heroTechCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const particleCount = 45;
    let mouse = { x: -1000, y: -1000 };

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
      createParticles();
    }

    function createParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.7,
          vy: (Math.random() - 0.5) * 0.7,
          radius: Math.random() * 2 + 1.2,
          color: i % 3 === 0 ? '#38bdf8' : i % 3 === 1 ? '#3b82f6' : '#6366f1'
        });
      }
    }

    canvas.parentElement.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    canvas.parentElement.addEventListener('mouseleave', () => {
      mouse.x = -1000;
      mouse.y = -1000;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);

      // Connect particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const alpha = (1 - dist / 110) * 0.22;
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw and update particles
      particles.forEach(p => {
        // Subtle mouse pull
        const mdx = mouse.x - p.x;
        const mdy = mouse.y - p.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 120 && mdist > 0) {
          p.x += (mdx / mdist) * 0.8;
          p.y += (mdy / mdist) * 0.8;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(draw);
  }

  // ==========================================================================
  // 5. Projects Rendering & Filter Controller
  // ==========================================================================
  function getProjects() {
    const local = readLocal('custom_projects');
    return local !== null ? local : projectsData;
  }

  function renderProjects(category = 'all', containerId = null, useRouteClasses = false) {
    const grid = document.getElementById(containerId || 'projectsGrid');
    if (!grid) return;

    const allProjects = getProjects();

    const filtered = category === 'all'
      ? allProjects
      : allProjects.filter(p => p.category === category);

    if (useRouteClasses) {
      grid.innerHTML = '';
      filtered.forEach(p => {
        const techBadges = splitList(p.techStack).map(t => `<span class="tech-tag">${esc(t)}</span>`).join('');
        const imageHtml = p.image
          ? `<img src="${esc(p.image)}" alt="${esc(p.title)}">`
          : `<div class="img-placeholder">${esc(p.title)}</div>`;
        const card = document.createElement('article');
        card.className = 'project-page-card';
        card.setAttribute('data-id', p.id);
        card.innerHTML = `
          <div class="project-card-media">${imageHtml}</div>
          <div class="project-card-body">
            <span class="project-card-category">${esc(p.categoryDisplay || p.category)}</span>
            <h3 class="project-card-title">${esc(p.title)}</h3>
            <p class="project-card-excerpt">${esc(p.overview)}</p>
            <div style="margin-top:10px;">${techBadges}</div>
          </div>
          <div class="project-card-footer">
            <button type="button" class="project-action-link view-case-study-btn" data-project-id="${esc(p.id)}" style="flex:1;">
              <span>View Case Study</span>
              <i class="fas fa-arrow-right"></i>
            </button>
            ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer" class="project-action-link" style="margin-left:8px;"><span>Source</span><i class="fab fa-github"></i></a>` : ''}
          </div>
        `;
        grid.appendChild(card);
      });

      grid.querySelectorAll('.view-case-study-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = e.currentTarget.getAttribute('data-project-id');
          openCaseStudyModal(id);
        });
      });
      return;
    }

    grid.innerHTML = '';

    filtered.forEach((p, idx) => {
      const card = document.createElement('div');
      // Assign featured sizing to top items or items explicitly marked featured
      const isLarge = (category === 'all' && (idx === 0 || idx === 1)) || p.featured;
      card.className = `bento-card ${isLarge ? 'project-card-featured' : 'project-card-standard'}`;
      card.setAttribute('data-id', p.id);

      const techBadges = splitList(p.techStack).map(t => `<span class="tech-tag">${esc(t)}</span>`).join('');

      card.innerHTML = `
        <div>
          <div class="project-header-meta">
            <span class="project-category-tag">${esc(p.categoryDisplay || p.category)}</span>
            <div class="project-links">
              ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer" class="social-icon-btn" style="width:34px; height:34px; font-size:0.9rem;" title="View Source"><i class="fab fa-github"></i></a>` : ''}
              ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer" class="social-icon-btn" style="width:34px; height:34px; font-size:0.9rem;" title="Live Demo"><i class="fas fa-external-link-alt"></i></a>` : ''}
            </div>
          </div>
          <h3 class="project-title">${esc(p.title)}</h3>
          <p class="project-overview">${esc(p.overview)}</p>
        </div>
        <div>
          <div class="project-tech-tags">${techBadges}</div>
          <div class="project-footer-actions">
            <button type="button" class="project-action-link view-case-study-btn" data-project-id="${esc(p.id)}">
              <span>View Case Study</span>
              <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `;

      grid.appendChild(card);
    });

    // Attach click handlers to open case study modal
    grid.querySelectorAll('.view-case-study-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-project-id');
        openCaseStudyModal(id);
      });
    });
  }

  function initProjectFilters() {
    const buttons = document.querySelectorAll('.project-filter-bar .filter-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        const isOnProjectsPage = document.getElementById('projectsPageGrid') &&
          !document.getElementById('projectsPageGrid').classList.contains('route-hidden') &&
          document.querySelector('.route-section[data-route="projects"].route-active');
        if (isOnProjectsPage) {
          renderProjects(filter, 'projectsPageGrid', true);
        } else {
          renderProjects(filter);
        }
      });
    });
  }

  // ==========================================================================
  // 6. Case Study Modal Engine
  // ==========================================================================
  function openCaseStudyModal(projectId) {
    const project = getProjects().find(p => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById('caseStudyModal');
    if (!modal) return;

    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalCategory').textContent = project.categoryDisplay || project.category;
    document.getElementById('modalOverview').textContent = project.overview || '';
    document.getElementById('modalProblem').textContent = project.problem || "Information detailed in case study.";
    document.getElementById('modalRole').textContent = project.role || "Lead technical execution & development.";
    document.getElementById('modalProcess').textContent = project.process || "Agile sprints, architecture modeling, code implementation, and integration testing.";
    document.getElementById('modalResults').textContent = project.results || "Production-grade operational stability and measurable efficiency gains.";
    document.getElementById('modalChallenges').textContent = project.challenges || "Managing distributed latency and edge-case failure tolerance.";

    // Tech Tags
    const tagsContainer = document.getElementById('modalTechTags');
    if (tagsContainer) {
      tagsContainer.innerHTML = splitList(project.techStack).map(t => `<span class="tech-tag">${esc(t)}</span>`).join('');
    }

    // Features List
    const featuresList = document.getElementById('modalFeaturesList');
    if (featuresList) {
      const features = Array.isArray(project.features) ? project.features : splitList(project.features);
      featuresList.innerHTML = features.map(f => `<li style="margin-bottom:8px; display:flex; align-items:flex-start; gap:8px;"><i class="fas fa-check-circle" style="color:var(--accent-primary); margin-top:4px;"></i><span>${esc(f)}</span></li>`).join('');
    }

    // Links
    const githubLink = document.getElementById('modalGithubLink');
    if (githubLink) {
      githubLink.href = project.github || 'https://github.com/Jitendra83-coder';
    }
    const demoLink = document.getElementById('modalDemoLink');
    if (demoLink) {
      demoLink.href = project.demo || '#';
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCaseStudyModal() {
    const modal = document.getElementById('caseStudyModal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  function initCaseStudyModal() {
    const modal = document.getElementById('caseStudyModal');
    if (!modal) return;

    const closeBtn = modal.querySelector('.case-study-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeCaseStudyModal);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeCaseStudyModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeCaseStudyModal();
      }
    });
  }

  // ==========================================================================
  // 7. GitHub Activity API Integration with Graceful Fallback
  // ==========================================================================
  async function fetchGitHubData() {
    const username = 'Jitendra83-coder';
    const reposContainer = document.getElementById('githubFeaturedRepos');
    const repoCountEl = document.getElementById('githubTotalRepos');
    const starCountEl = document.getElementById('githubTotalStars');

    // Default verified fallback data
    const fallbackRepos = [
      { name: "Electronics-Engineer-Personal-website", desc: "Production portfolio and personal brand website with cloud synchronization.", lang: "JavaScript", stars: 1 },
      { name: "smart-home-esp32", desc: "IoT home automation system using ESP32, sensor telemetry, and MQTT.", lang: "C++", stars: 2 },
      { name: "rfid-attendance-system", desc: "Hardware RFID badge attendance tracking with MySQL database logging.", lang: "C++", stars: 1 },
      { name: "dsp-audio-processing", desc: "Digital signal processing audio analysis algorithms in MATLAB and Python.", lang: "Python", stars: 1 }
    ];

    try {
      const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
        headers: { Accept: 'application/vnd.github.v3+json' }
      });

      if (!response.ok) throw new Error('Rate limit or API issue');
      const repos = await response.json();

      if (Array.isArray(repos) && repos.length > 0) {
        if (repoCountEl) repoCountEl.textContent = repos.length;
        let totalStars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
        if (starCountEl) starCountEl.textContent = totalStars;

        if (reposContainer) {
          reposContainer.innerHTML = repos.slice(0, 4).map(r => `
            <div class="tech-ecosystem-card">
              <div class="tech-eco-head">
                <i class="fas fa-code-branch tech-eco-icon"></i>
                <a href="${r.html_url}" target="_blank" rel="noopener noreferrer" class="tech-eco-name" style="text-decoration:underline;">${r.name}</a>
              </div>
              <p class="tech-eco-desc">${r.description || 'Public technical repository.'}</p>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:0.78rem; color:var(--text-muted);">
                <span><i class="fas fa-circle" style="color:var(--accent-cyan); font-size:0.6rem; margin-right:4px;"></i>${r.language || 'Code'}</span>
                <span><i class="fas fa-star" style="margin-right:3px;"></i>${r.stargazers_count}</span>
              </div>
            </div>
          `).join('');
        }
        return;
      }
    } catch (err) {
      console.log('GitHub API offline or rate-limited; using cached verified data.');
    }

    // Render fallback data
    if (reposContainer) {
      reposContainer.innerHTML = fallbackRepos.map(r => `
        <div class="tech-ecosystem-card">
          <div class="tech-eco-head">
            <i class="fas fa-code-branch tech-eco-icon"></i>
            <span class="tech-eco-name">${r.name}</span>
          </div>
          <p class="tech-eco-desc">${r.desc}</p>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:0.78rem; color:var(--text-muted);">
            <span><i class="fas fa-circle" style="color:var(--accent-cyan); font-size:0.6rem; margin-right:4px;"></i>${r.lang}</span>
            <span><i class="fas fa-star" style="margin-right:3px;"></i>${r.stars}</span>
          </div>
        </div>
      `).join('');
    }
  }

  // ==========================================================================
  // 8. Contact Form Handler (Validation + Spam Shield + Notifications)
  // ==========================================================================
  function initContactForm() {
    const form = document.getElementById('portfolioContactForm');
    const statusMsg = document.getElementById('contactStatusMsg');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Honeypot spam protection
      const honeypot = form.querySelector('input[name="website_shield"]');
      if (honeypot && honeypot.value.trim() !== '') {
        console.warn('Spam submission detected and blocked.');
        return;
      }

      const name = form.querySelector('#contactName').value.trim();
      const email = form.querySelector('#contactEmail').value.trim();
      const subject = form.querySelector('#contactSubject').value.trim();
      const message = form.querySelector('#contactMessage').value.trim();

      if (!name || !email || !message) {
        if (statusMsg) {
          statusMsg.className = 'form-status-msg error';
          statusMsg.textContent = translations[currentLang]?.msg_error || 'Please fill in all required fields.';
        }
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      // Save to local submission ledger for admin review
      const submission = {
        name,
        email,
        subject: subject || 'Portfolio Inquiry',
        message,
        date: new Date().toISOString()
      };

      const existing = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
      existing.unshift(submission);
      localStorage.setItem('contact_submissions', JSON.stringify(existing));

      // Cloud copy: append with arrayUnion so a visitor can never overwrite or
      // truncate messages that other visitors have already submitted.
      if (window.db) {
        try {
          const append = firebase.firestore.FieldValue.arrayUnion(submission);
          window.db.collection('portfolioData').doc('contactMessages')
            .set({ messages: append })
            .catch(err => console.warn('Firestore message sync notice:', err));
        } catch (err) {
          console.warn('Firestore message sync unavailable:', err);
        }
      }

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        form.reset();

        if (statusMsg) {
          statusMsg.className = 'form-status-msg success';
          statusMsg.textContent = translations[currentLang]?.msg_success || 'Thank you! Your message has been sent successfully.';
        }

        // Direct mailto fallback link for instant contact
        window.location.href = `mailto:jitendra.citizeninfotechnepal@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry from ' + name)}&body=${encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')')}`;
      }, 700);
    });
  }

  function initContactPageForm() {
    const form = document.getElementById('contactFormPage');
    const statusMsg = document.getElementById('contactPageStatusMsg');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const honeypot = form.querySelector('input[name="website_shield"]');
      if (honeypot && honeypot.value.trim() !== '') {
        console.warn('Spam submission detected and blocked.');
        return;
      }

      const name = form.querySelector('#contactPageName').value.trim();
      const email = form.querySelector('#contactPageEmail').value.trim();
      const subject = form.querySelector('#contactPageSubject').value.trim();
      const message = form.querySelector('#contactPageMessage').value.trim();

      if (!name || !email || !message) {
        if (statusMsg) {
          statusMsg.className = 'form-status-msg error';
          statusMsg.textContent = translations[currentLang]?.msg_error || 'Please fill in all required fields.';
        }
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const sendText = document.getElementById('contactPageSendText');
      const originalBtnText = submitBtn.innerHTML;
      const originalSendText = sendText ? sendText.textContent : '';
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      if (sendText) sendText.textContent = 'Sending...';
      submitBtn.disabled = true;

      const submission = {
        name,
        email,
        subject: subject || 'Portfolio Inquiry',
        message,
        date: new Date().toISOString()
      };

      const existing = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
      existing.unshift(submission);
      localStorage.setItem('contact_submissions', JSON.stringify(existing));

      if (window.db) {
        try {
          const append = firebase.firestore.FieldValue.arrayUnion(submission);
          window.db.collection('portfolioData').doc('contactMessages')
            .set({ messages: append })
            .catch(err => console.warn('Firestore message sync notice:', err));
        } catch (err) {
          console.warn('Firestore message sync unavailable:', err);
        }
      }

      setTimeout(() => {
        submitBtn.innerHTML = originalBtnText;
        if (sendText) sendText.textContent = originalSendText;
        submitBtn.disabled = false;
        form.reset();

        if (statusMsg) {
          statusMsg.className = 'form-status-msg success';
          statusMsg.textContent = translations[currentLang]?.msg_success || 'Thank you! Your message has been sent successfully.';
        }

        window.location.href = `mailto:jitendra.citizeninfotechnepal@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry from ' + name)}&body=${encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')')}`;
      }, 700);
    });
  }

  // ==========================================================================
  // 9. Navbar Scroll & Mobile Navigation
  // ==========================================================================
  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileOverlay = document.getElementById('mobileOverlay');

    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    if (hamburger && mobileOverlay) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = mobileOverlay.classList.contains('active') ? 'hidden' : '';
      });

      // Close mobile overlay when any tab trigger is clicked
      mobileOverlay.querySelectorAll('.tab-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
          hamburger.classList.remove('active');
          mobileOverlay.classList.remove('active');
          document.body.style.overflow = '';
        });
      });
    }

    // Scroll-based section highlighting removed - using tabbed interface instead
  }

  // ==========================================================================
  // 10. Admin-Managed Section Renderers (Experience, Skills, Certifications,
  //     Education, Blog Articles & Learning Hub)
  // ==========================================================================
  function emptyNote(message) {
    return `<p class="section-empty-note">${esc(message)}</p>`;
  }

  function renderExperience(containerId = null, useRouteClasses = false) {
    const wrap = document.getElementById(containerId || 'experienceTimeline');
    if (!wrap) return;

    const items = readCollection('experience_items');
    if (items.length === 0) {
      wrap.innerHTML = emptyNote('Professional experience records are being refreshed. Please check back shortly.');
      return;
    }

    const isModernTimeline = containerId === 'pageAboutTimeline' || containerId === 'pageExperienceTimeline';

    wrap.innerHTML = items.map(item => {
      const tags = splitList(item.tags).map(t => `<span class="tech-tag">${esc(t)}</span>`).join('');
      const achievements = Array.isArray(item.achievements) ? item.achievements : [];

      if (isModernTimeline) {
        const isCurrent = /present/i.test(item.duration || '');
        const highlightsHtml = achievements.length > 0
          ? `<ul class="about-exp-highlights">${achievements.map(a => `<li>${esc(a)}</li>`).join('')}</ul>`
          : '';
        return `
          <article class="about-exp-item${isCurrent ? ' is-current' : ''}">
            <div class="about-exp-node" aria-hidden="true">
              <i class="${esc(item.icon || 'fas fa-building')}"></i>
            </div>
            <div class="about-exp-card">
              <div class="about-exp-head">
                <div class="about-exp-title-group">
                  <h3 class="about-exp-role">${esc(item.role)}</h3>
                  <div class="about-exp-company">
                    <span class="about-exp-company-icon" aria-hidden="true"><i class="${esc(item.icon || 'fas fa-building')}"></i></span>
                    <span>${esc(item.company)}</span>
                  </div>
                </div>
                ${item.duration ? `
                  <div class="about-exp-meta">
                    <span class="about-exp-period${isCurrent ? ' is-current' : ''}">
                      ${isCurrent ? '<span class="about-exp-live-dot" aria-hidden="true"></span>' : '<i class="far fa-calendar-alt" aria-hidden="true"></i>'}
                      ${esc(item.duration)}
                    </span>
                  </div>
                ` : ''}
              </div>
              ${item.description ? `<p class="about-exp-desc">${esc(item.description)}</p>` : ''}
              ${highlightsHtml}
              ${tags ? `<div class="about-exp-tags">${tags}</div>` : ''}
            </div>
          </article>
        `;
      }

      if (useRouteClasses) {
        return `
          <div class="route-timeline-item">
            <div class="route-timeline-marker"></div>
            <div class="route-timeline-content">
              <div class="route-timeline-head">
                <h3 class="route-timeline-role">${esc(item.role)}</h3>
                ${item.duration ? `<span class="timeline-date-badge">${esc(item.duration)}</span>` : ''}
              </div>
              <div class="route-timeline-org">
                <i class="${esc(item.icon || 'fas fa-building')}"></i> ${esc(item.company)}
              </div>
              ${item.description ? `<p class="route-timeline-desc">${esc(item.description)}</p>` : ''}
              ${tags ? `<div class="route-timeline-tags">${tags}</div>` : ''}
            </div>
          </div>
        `;
      }
      return `
        <div class="timeline-card-item">
          <div class="timeline-marker"></div>
          <div class="timeline-content-card">
            <div class="timeline-card-top">
              <h3 class="timeline-role">${esc(item.role)}</h3>
              ${item.duration ? `<span class="timeline-date-badge">${esc(item.duration)}</span>` : ''}
            </div>
            <div class="timeline-company">
              <i class="${esc(item.icon || 'fas fa-building')}"></i> ${esc(item.company)}
            </div>
            ${item.description ? `<p class="timeline-desc">${esc(item.description)}</p>` : ''}
            ${tags ? `<div class="project-tech-tags" style="margin-bottom:0;">${tags}</div>` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderSkillPillars(containerId = null, useRouteClasses = false) {
    const wrap = document.getElementById(containerId || 'skillsPillars');
    if (!wrap) return;

    const pillars = readCollection('skill_pillars');
    if (pillars.length === 0) {
      wrap.innerHTML = emptyNote('The skills ecosystem is being updated.');
      return;
    }

    if (useRouteClasses) {
      const allSkills = pillars.flatMap(p => Array.isArray(p.skills) ? p.skills : []);
      wrap.innerHTML = allSkills.map(skill => `
        <div class="skill-competency-card">
          <div class="skill-comp-head">
            <div class="skill-comp-icon"><i class="${esc(skill.icon || 'fas fa-code')}"></i></div>
            <span class="skill-comp-name">${esc(skill.name)}</span>
          </div>
          ${skill.description ? `<p class="skill-comp-desc">${esc(skill.description)}</p>` : ''}
          <div class="skill-comp-meta">
            <span class="badge">${esc(skill.category || 'Technology')}</span>
          </div>
        </div>
      `).join('');
      return;
    }

    wrap.innerHTML = pillars.map(pillar => {
      const skills = Array.isArray(pillar.skills) ? pillar.skills : [];
      const cards = skills.map(skill => `
            <div class="tech-ecosystem-card">
              <div class="tech-eco-head">
                <i class="${esc(skill.icon || 'fas fa-code')} tech-eco-icon"></i>
                <span class="tech-eco-name">${esc(skill.name)}</span>
              </div>
              ${skill.description ? `<p class="tech-eco-desc">${esc(skill.description)}</p>` : ''}
            </div>
        `).join('');

      return `
        <div class="skill-pillar-group">
          <div class="skill-pillar-header">
            <div class="skill-pillar-icon"><i class="${esc(pillar.icon || 'fas fa-layer-group')}"></i></div>
            <h3 class="skill-pillar-name">${esc(pillar.name)}</h3>
          </div>
          <div class="skills-cards-subgrid">${cards}</div>
        </div>
      `;
    }).join('');
  }

  let certModalInitialized = false;

  function openCertPreviewModal(item) {
    const modal = document.getElementById('certPreviewModal');
    if (!modal || !item) return;

    const titleEl = document.getElementById('certModalTitle');
    const issuerEl = document.getElementById('certModalIssuer');
    const imageWrap = document.getElementById('certModalImageWrap');
    const metaEl = document.getElementById('certModalMeta');
    const verifyBtn = document.getElementById('certModalVerifyBtn');

    if (titleEl) titleEl.textContent = item.name || 'Certificate';
    if (issuerEl) issuerEl.textContent = item.issuer || '';
    if (imageWrap) {
      imageWrap.innerHTML = item.image
        ? `<img src="${esc(item.image)}" alt="${esc(item.name)} certificate">`
        : `<div class="img-placeholder">${esc(item.name)}</div>`;
    }
    if (metaEl) {
      const parts = [item.year || 'Verified'];
      if (item.credentialId) parts.push(`Credential ID: ${item.credentialId}`);
      metaEl.textContent = parts.join(' • ');
    }
    if (verifyBtn) {
      if (item.link) {
        verifyBtn.href = item.link;
        verifyBtn.style.display = 'inline-block';
      } else {
        verifyBtn.style.display = 'none';
      }
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function initCertPreviewModal() {
    if (certModalInitialized) return;
    const modal = document.getElementById('certPreviewModal');
    const closeBtn = document.getElementById('certModalClose');
    if (!modal) return;

    certModalInitialized = true;
    const closeModal = () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', e => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  function bindCertPreviewCards(grid, items, selector) {
    grid.querySelectorAll(selector).forEach(card => {
      const open = e => {
        if (e.target.closest('a')) return;
        const cert = items.find(c => c.id === card.getAttribute('data-cert-id'));
        if (cert) openCertPreviewModal(cert);
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open(e);
        }
      });
    });
  }

  function renderCertifications(containerId = null, useRouteClasses = false) {
    const grid = document.getElementById(containerId || 'certificationsGrid');
    if (!grid) return;

    const items = readCollection('certification_items');
    if (items.length === 0) {
      grid.innerHTML = emptyNote('Certification records are being refreshed.');
      return;
    }

    if (useRouteClasses) {
      initCertPreviewModal();
      grid.innerHTML = items.map(item => {
        const imageHtml = item.image
          ? `<img src="${esc(item.image)}" alt="${esc(item.name)} certificate" loading="lazy">`
          : `<div class="img-placeholder">${esc(item.name)}</div>`;
        const verifyHtml = item.link
          ? `<a href="${esc(item.link)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm cert-preview-btn"><i class="fas fa-link"></i> Verify</a>`
          : '';
        return `
          <div class="cert-page-card" data-cert-id="${esc(item.id)}" role="button" tabindex="0" aria-label="Preview ${esc(item.name)} certificate" style="cursor:pointer;">
            <div class="cert-card-media">${imageHtml}</div>
            <div class="cert-card-body">
              <span class="cert-card-category">${esc(item.category || 'Certification')}</span>
              <h3 class="cert-card-title">${esc(item.name)}</h3>
              <p class="cert-card-issuer">${esc(item.issuer)}</p>
              <div class="cert-card-meta">
                <span>${esc(item.year || 'Verified')}</span>
                <span>${esc(item.credentialId ? `ID: ${item.credentialId}` : (item.status || 'Active'))}</span>
              </div>
              ${verifyHtml}
            </div>
          </div>
        `;
      }).join('');

      bindCertPreviewCards(grid, items, '.cert-page-card');
      return;
    }

    initCertPreviewModal();
    grid.innerHTML = items.map(item => {
      const imageHtml = item.image
        ? `<img src="${esc(item.image)}" alt="${esc(item.name)} certificate" loading="lazy">`
        : `<div class="img-placeholder">${esc(item.name)}</div>`;
      const credentialHtml = item.credentialId
        ? `<p class="cert-id"><span>Credential ID</span><strong>${esc(item.credentialId)}</strong></p>`
        : '';
      const verifyHtml = item.link
        ? `<a href="${esc(item.link)}" target="_blank" rel="noopener noreferrer" class="cert-verify-link"><i class="fas fa-link"></i> Verify credential</a>`
        : '';

      return `
        <article class="cert-card cert-home-card" data-cert-id="${esc(item.id)}" role="button" tabindex="0" aria-label="Preview ${esc(item.name)} certificate" style="cursor:pointer;">
          <div class="cert-card-media cert-home-media">${imageHtml}</div>
          <div class="cert-card-content">
            <div class="cert-card-top">
              <span class="badge">${esc(item.category || 'Certification')}</span>
              <span class="cert-date">${esc(item.year || 'Verified')}</span>
            </div>
            <h3 class="cert-title">${esc(item.name)}</h3>
            <p class="cert-issuer">${esc(item.issuer)}</p>
            ${credentialHtml}
            ${verifyHtml}
          </div>
          <div class="cert-card-foot">
            <span><i class="fas fa-award" style="color:var(--accent-primary); margin-right:6px;"></i>Certified</span>
            <span class="cert-status">${esc(item.status || 'Active')}</span>
          </div>
        </article>
      `;
    }).join('');

    bindCertPreviewCards(grid, items, '.cert-home-card');
  }

  function renderEducation(containerId = null) {
    const grid = document.getElementById(containerId || 'educationGrid');
    if (!grid) return;

    const items = readCollection('education_items');
    if (items.length === 0) {
      grid.innerHTML = emptyNote('Academic background records are being refreshed.');
      return;
    }

    const isAboutEducation = containerId === 'pageAboutEducation';

    grid.innerHTML = items.map(item => {
      if (isAboutEducation) {
        return `
          <article class="about-edu-card">
            <div class="about-edu-top">
              <div class="about-edu-icon" aria-hidden="true">
                <i class="${esc(item.icon || 'fas fa-graduation-cap')}"></i>
              </div>
              <div class="about-edu-meta">
                ${item.level ? `<span class="about-edu-level">${esc(item.level)}</span>` : ''}
                ${item.period ? `<span class="about-edu-period"><i class="far fa-calendar-alt" aria-hidden="true"></i> ${esc(item.period)}</span>` : ''}
              </div>
            </div>
            <div class="about-edu-body">
              <h3 class="about-edu-degree">${esc(item.degree)}</h3>
              <div class="about-edu-institution">
                <i class="fas fa-university" aria-hidden="true"></i>
                <span>${esc(item.institution)}</span>
              </div>
              ${item.description ? `<p class="about-edu-desc">${esc(item.description)}</p>` : ''}
            </div>
          </article>
        `;
      }

      const isSecondary = item.accent === 'secondary';
      const iconBg = isSecondary ? 'rgba(99,102,241,0.15)' : 'rgba(var(--accent-primary-rgb),0.15)';
      const iconColor = isSecondary ? 'var(--accent-secondary)' : 'var(--accent-primary)';
      const institutionColor = isSecondary ? 'var(--accent-secondary)' : 'var(--accent-primary)';

      return `
        <div class="bento-card" style="grid-column:span 6;">
          <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
            <div class="about-pillar-icon" style="background:${iconBg}; color:${iconColor};">
              <i class="${esc(item.icon || 'fas fa-graduation-cap')}"></i>
            </div>
            <div>
              ${item.level ? `<span class="badge">${esc(item.level)}</span>` : ''}
              <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-muted); margin-left:8px;">${esc(item.period || '')}</span>
            </div>
          </div>
          <h4 style="font-family:var(--font-heading); font-size:1.3rem; margin-bottom:8px; color:var(--text-primary);">
            ${esc(item.degree)}
          </h4>
          <p style="font-size:0.95rem; color:${institutionColor}; font-weight:600; margin-bottom:12px;">
            ${esc(item.institution)}
          </p>
          ${item.description ? `<p style="font-size:0.9rem; color:var(--text-secondary); line-height:1.6;">${esc(item.description)}</p>` : ''}
        </div>
      `;
    }).join('');
  }

  function blogEmptyState() {
    return `
      <div class="blog-empty-state">
        <i class="fas fa-feather-pointed blog-empty-icon"></i>
        <h3 style="font-family:var(--font-heading); font-size:1.25rem; margin-bottom:8px; color:var(--text-primary);">
          Articles in Preparation
        </h3>
        <p style="font-size:0.92rem; color:var(--text-secondary); max-width:480px; margin:0 auto 16px auto;">
          New technical writeups on enterprise CRM design, e-HMIS healthcare implementation, and Linux infrastructure are being published shortly.
        </p>
        <a href="admin/" class="btn btn-secondary btn-sm">
          <i class="fas fa-pen-to-square"></i> Manage in Admin Panel
        </a>
      </div>
    `;
  }

  let blogSearchQuery = '';
  let currentBlogSlug = '';

  function makeBlogSlug(value, fallback = 'article') {
    const generated = String(value || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return generated || fallback;
  }

  function getBlogSlug(post) {
    return String((post && post.slug) || '').trim() || makeBlogSlug(post && post.title);
  }

  function isPublishedBlogPost(post) {
    return !post || !post.status || String(post.status).toLowerCase() !== 'draft';
  }

  function getBlogTimestamp(post) {
    const parsed = Date.parse((post && (post.publishedAt || post.date || post.createdAt)) || '');
    return Number.isNaN(parsed) ? 0 : parsed;
  }

  function visibleBlogPosts() {
    const posts = readCollection('blog_items');
    return (Array.isArray(posts) ? posts : [])
      .map((post, index) => ({ post, index }))
      .filter(({ post }) => isPublishedBlogPost(post))
      .sort((a, b) => {
        const featuredDiff = Number(!!b.post.featured) - Number(!!a.post.featured);
        if (featuredDiff !== 0) return featuredDiff;
        const dateDiff = getBlogTimestamp(b.post) - getBlogTimestamp(a.post);
        return dateDiff !== 0 ? dateDiff : a.index - b.index;
      })
      .map(({ post }) => post);
  }

  function safeBlogUrl(url) {
    const value = String(url || '').trim();
    if (!value) return '';
    if (value.startsWith('#') || value.startsWith('/')) return value;
    if (/^[a-z0-9._~/-]+(?:[?#][^\s]*)?$/i.test(value) && !value.includes(':')) return value;
    try {
      const parsed = new URL(value);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : '';
    } catch (e) {
      return '';
    }
  }

  function getBlogTags(post) {
    if (Array.isArray(post && post.tags)) return post.tags.map(t => String(t).trim()).filter(Boolean);
    return String((post && post.tags) || '').split(',').map(t => t.trim()).filter(Boolean);
  }

  function stripBlogMarkdown(markdown) {
    return String(markdown || '')
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[#>*_`]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getBlogExcerpt(post) {
    const body = String((post && post.content) || '');
    const excerpt = String((post && post.excerpt) || '').trim()
      || (body ? `${body.slice(0, 140).trim()}...` : '');
    return stripBlogMarkdown(excerpt);
  }

  function getBlogPermalinkBySlug(slugValue) {
    const base = window.location.href.split('#')[0];
    return `${base}#${makeBlogSlug(slugValue)}`;
  }

  async function copyBlogPermalink(slugValue) {
    const url = getBlogPermalinkBySlug(slugValue);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        return true;
      }
    } catch (e) { /* fall back to the textarea copy method below */ }

    const textarea = document.createElement('textarea');
    textarea.value = url;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (e) {
      copied = false;
    }
    textarea.remove();
    return copied;
  }

  function bindBlogCardActions(grid) {
    grid.querySelectorAll('.read-article-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const slugValue = btn.getAttribute('data-article-slug');
        const idx = parseInt(btn.getAttribute('data-article-idx'), 10);
        const posts = visibleBlogPosts();
        const post = posts.find(p => getBlogSlug(p) === slugValue) || posts[idx];
        if (post) openBlogArticlePost(post);
      });
    });

    grid.querySelectorAll('[data-copy-blog-link]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const copied = await copyBlogPermalink(btn.getAttribute('data-copy-blog-link'));
        const label = btn.querySelector('span');
        const original = label ? label.textContent : '';
        if (label) label.textContent = copied ? 'Copied!' : 'Copy Link';
        btn.disabled = true;
        window.setTimeout(() => {
          btn.disabled = false;
          if (label) label.textContent = original;
        }, 1600);
      });
    });
  }

  function renderBlogPosts(containerId = null, useRouteClasses = false) {
    const blogGrid = document.getElementById(containerId || 'blogPostsGrid');
    if (!blogGrid) return;

    const allPosts = visibleBlogPosts();

    if (useRouteClasses) {
      const filteredPosts = blogSearchQuery
        ? allPosts.filter(post => [post.title, post.category, post.author, post.excerpt, post.content, getBlogTags(post).join(' '), post.date]
          .join(' ')
          .toLowerCase()
          .includes(blogSearchQuery))
        : allPosts;

      const countEl = document.getElementById('blogPageCount');
      if (countEl) {
        countEl.textContent = allPosts.length
          ? (blogSearchQuery ? `${filteredPosts.length} of ${allPosts.length} article(s)` : `${filteredPosts.length} article(s)`)
          : '';
      }
      const emptyEl = document.getElementById('pageBlogEmpty');
      if (emptyEl) emptyEl.style.display = allPosts.length === 0 ? '' : 'none';

      if (allPosts.length === 0) {
        blogGrid.innerHTML = '';
        return;
      }
      if (filteredPosts.length === 0) {
        blogGrid.innerHTML = '<p class="section-empty-note">No articles match your search. Try a different keyword.</p>';
        return;
      }

      blogGrid.innerHTML = filteredPosts.map(post => {
        const slugValue = getBlogSlug(post);
        const imageHtml = post.image
          ? `<img src="${esc(post.image)}" alt="${esc(post.imageAlt || post.title)}" loading="lazy">`
          : `<div class="img-placeholder">${esc(post.title)}</div>`;
        const featuredHtml = post.featured
          ? `<span class="blog-featured-badge"><i class="fas fa-star"></i> Featured</span>`
          : '';
        const tags = getBlogTags(post);
        const tagsHtml = tags.length
          ? `<div class="blog-tags">${tags.slice(0, 4).map(tag => `<span class="blog-tag">${esc(tag)}</span>`).join('')}</div>`
          : '';
        const externalUrl = safeBlogUrl(post.link);
        const externalLabel = String(post.linkLabel || 'Reference').trim() || 'Reference';
        const externalHtml = externalUrl
          ? `<a href="${esc(externalUrl)}" target="_blank" rel="noopener noreferrer" class="project-action-link" aria-label="${esc(externalLabel)}"><span>${esc(externalLabel)}</span><i class="fas fa-external-link-alt"></i></a>`
          : '';

        return `
          <article class="blog-page-card" data-blog-slug="${esc(slugValue)}">
            <div class="blog-page-media">${imageHtml}${featuredHtml}</div>
            <div class="blog-page-body">
              <span class="blog-page-category">${esc(post.category || 'Engineering')}</span>
              <h3 class="blog-page-title">${esc(post.title)}</h3>
              <p class="blog-page-excerpt">${esc(getBlogExcerpt(post))}</p>
              ${tagsHtml}
              <div class="blog-page-footer">
                <span>${esc(post.date || 'Recent Article')}</span>
                <span style="color:var(--accent-primary); font-weight:600;"><i class="fas fa-book-reader" style="margin-right:4px;"></i>${esc(post.readTime || '5 min read')}</span>
              </div>
              <div class="blog-card-actions">
                <button type="button" class="project-action-link read-article-btn" data-article-slug="${esc(slugValue)}" style="flex:1; justify-content:center;">
                  <span>${post.content ? 'Read Article' : 'Preview Summary'}</span>
                  <i class="fas fa-arrow-right"></i>
                </button>
                ${externalHtml}
                <button type="button" class="project-action-link" data-copy-blog-link="${esc(slugValue)}" aria-label="Copy link to ${esc(post.title)}">
                  <span>Copy Link</span><i class="fas fa-link"></i>
                </button>
              </div>
              ${post.author ? `<span class="blog-author">By ${esc(post.author)}</span>` : ''}
            </div>
          </article>
        `;
      }).join('');
      bindBlogCardActions(blogGrid);
      return;
    }

    if (allPosts.length === 0) {
      blogGrid.innerHTML = blogEmptyState();
      return;
    }

    blogGrid.innerHTML = allPosts.map(post => {
      const slugValue = getBlogSlug(post);
      const mediaHtml = post.image
        ? `<div class="blog-card-media"><img src="${esc(post.image)}" alt="${esc(post.imageAlt || post.title)}" loading="lazy">${post.featured ? '<span class="blog-featured-badge"><i class="fas fa-star"></i> Featured</span>' : ''}</div>`
        : '';
      const tags = getBlogTags(post);
      const tagsHtml = tags.length
        ? `<div class="blog-tags">${tags.slice(0, 4).map(tag => `<span class="blog-tag">${esc(tag)}</span>`).join('')}</div>`
        : '';
      const externalUrl = safeBlogUrl(post.link);
      const externalLabel = String(post.linkLabel || 'Reference').trim() || 'Reference';
      const externalHtml = externalUrl
        ? `<a href="${esc(externalUrl)}" target="_blank" rel="noopener noreferrer" class="project-action-link"><span>${esc(externalLabel)}</span><i class="fas fa-external-link-alt"></i></a>`
        : '';

      return `
        <article class="blog-card" data-blog-slug="${esc(slugValue)}">
          ${mediaHtml}
          <div>
            <div class="blog-card-top">
              <span class="badge">${esc(post.category || 'Engineering')}</span>
              ${!post.image && post.featured ? '<span class="blog-featured-inline"><i class="fas fa-star"></i> Featured</span>' : ''}
            </div>
            <h3 class="blog-card-title">${esc(post.title)}</h3>
            <p class="blog-card-excerpt">${esc(getBlogExcerpt(post))}</p>
            ${tagsHtml}
          </div>
          <div class="blog-card-meta">
            <span>${esc(post.date || 'Recent Article')}</span>
            <span style="color:var(--accent-primary); font-weight:600;"><i class="fas fa-book-reader" style="margin-right:4px;"></i>${esc(post.readTime || '5 min read')}</span>
          </div>
          ${post.author ? `<div class="blog-author">By ${esc(post.author)}</div>` : ''}
          <div class="blog-card-actions">
            <button type="button" class="project-action-link read-article-btn" data-article-slug="${esc(slugValue)}">
              <span>${post.content ? 'Read Article' : 'Preview Summary'}</span>
              <i class="fas fa-arrow-right"></i>
            </button>
            ${externalHtml}
            <button type="button" class="project-action-link" data-copy-blog-link="${esc(slugValue)}" aria-label="Copy link to ${esc(post.title)}">
              <span>Copy Link</span><i class="fas fa-link"></i>
            </button>
          </div>
        </article>
      `;
    }).join('');

    bindBlogCardActions(blogGrid);
  }

  /** Minimal safe Markdown formatter: escapes first, then applies safe markup. */
  function formatArticleContent(text) {
    const inline = value => {
      let out = esc(value);

      out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (match, alt, url) => {
        const safeUrl = safeBlogUrl(url.replace(/&amp;/g, '&'));
        return safeUrl ? `<img src="${esc(safeUrl)}" alt="${alt}">` : alt;
      });

      out = out.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;([^\"]*?)&quot;)?\)/g, (match, label, url, title) => {
        const safeUrl = safeBlogUrl(url.replace(/&amp;/g, '&'));
        if (!safeUrl) return label;
        const titleAttr = title ? ` title="${title}"` : '';
        return `<a href="${esc(safeUrl)}"${titleAttr} target="_blank" rel="noopener noreferrer">${label}</a>`;
      });

      return out
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/(^|\s)\*([^*]+)\*/g, '$1<em>$2</em>');
    };

    let html = '';
    let listType = '';
    let inCodeBlock = false;
    let codeLines = [];

    const closeList = () => {
      if (listType) {
        html += `</${listType}>`;
        listType = '';
      }
    };
    const flushCodeBlock = () => {
      if (inCodeBlock) {
        html += `<pre><code>${esc(codeLines.join('\n'))}</code></pre>`;
        codeLines = [];
        inCodeBlock = false;
      }
    };

    String(text || '').split(/\r?\n/).forEach(rawLine => {
      const line = rawLine.trim();

      if (line.startsWith('```')) {
        if (inCodeBlock) {
          flushCodeBlock();
        } else {
          closeList();
          inCodeBlock = true;
          codeLines = [];
        }
        return;
      }
      if (inCodeBlock) {
        codeLines.push(rawLine);
        return;
      }
      if (!line) {
        closeList();
        return;
      }
      if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) {
        closeList();
        html += '<hr>';
        return;
      }

      const heading = line.match(/^(#{1,4})\s+(.*)$/);
      if (heading) {
        closeList();
        const level = Math.min(heading[1].length + 2, 5);
        html += `<h${level}>${inline(heading[2])}</h${level}>`;
        return;
      }

      const quote = line.match(/^>\s?(.*)$/);
      if (quote) {
        closeList();
        html += `<blockquote>${inline(quote[1])}</blockquote>`;
        return;
      }

      const bullet = line.match(/^[-*]\s+(.*)$/);
      if (bullet) {
        if (listType !== 'ul') {
          closeList();
          html += '<ul>';
          listType = 'ul';
        }
        html += `<li>${inline(bullet[1])}</li>`;
        return;
      }

      const numbered = line.match(/^\d+[.)]\s+(.*)$/);
      if (numbered) {
        if (listType !== 'ol') {
          closeList();
          html += '<ol>';
          listType = 'ol';
        }
        html += `<li>${inline(numbered[1])}</li>`;
        return;
      }

      closeList();
      html += `<p>${inline(line)}</p>`;
    });

    flushCodeBlock();
    closeList();
    return html || '<p>Full text coming soon.</p>';
  }

  function openBlogArticlePost(post) {
    const modal = document.getElementById('blogArticleModal');
    if (!post || !modal) return;

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value || '';
    };

    setText('blogModalCategory', post.category || 'Engineering');
    setText('blogModalTitle', post.title);
    setText('blogModalAuthor', post.author ? `By ${post.author}` : '');
    setText('blogModalDate', post.date || '');
    setText('blogModalReadTime', post.readTime || '5 min read');
    setText('blogModalExcerpt', getBlogExcerpt(post));

    const contentEl = document.getElementById('blogModalContent');
    if (contentEl) contentEl.innerHTML = formatArticleContent(post.content);

    const mediaEl = document.getElementById('blogModalMedia');
    const imageEl = document.getElementById('blogModalImage');
    if (mediaEl && imageEl) {
      if (post.image) {
        imageEl.src = post.image;
        imageEl.alt = post.imageAlt || post.title || '';
        mediaEl.hidden = false;
      } else {
        imageEl.removeAttribute('src');
        imageEl.alt = '';
        mediaEl.hidden = true;
      }
    }

    const tagsEl = document.getElementById('blogModalTags');
    if (tagsEl) {
      const tags = getBlogTags(post);
      tagsEl.innerHTML = tags.length
        ? `<span class="blog-modal-tags-label">Tags</span>${tags.map(tag => `<span class="blog-tag">${esc(tag)}</span>`).join('')}`
        : '';
      tagsEl.hidden = tags.length === 0;
    }

    const linkEl = document.getElementById('blogModalLink');
    const linkLabelEl = document.getElementById('blogModalLinkLabel');
    const externalUrl = safeBlogUrl(post.link);
    if (linkEl) {
      linkEl.href = externalUrl || '#';
      linkEl.hidden = !externalUrl;
    }
    if (linkLabelEl) linkLabelEl.textContent = String(post.linkLabel || 'Reference').trim() || 'Reference';

    const copyBtn = document.getElementById('blogModalCopyLink');
    if (copyBtn) copyBtn.setAttribute('data-copy-blog-link', getBlogSlug(post));

    currentBlogSlug = getBlogSlug(post);
    if (currentBlogSlug) {
      history.replaceState(null, '', `#${currentBlogSlug}`);
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    const closeBtn = document.getElementById('blogModalClose');
    if (closeBtn) closeBtn.focus();
  }

  function openBlogArticle(index) {
    const post = visibleBlogPosts()[index];
    if (post) openBlogArticlePost(post);
  }

  function openBlogArticleFromHash() {
    const slugValue = decodeURIComponent(window.location.hash.slice(1) || '');
    if (!slugValue) return;
    const post = visibleBlogPosts().find(p => getBlogSlug(p) === slugValue);
    if (post) openBlogArticlePost(post);
  }

  function closeBlogArticle() {
    const modal = document.getElementById('blogArticleModal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
    if (currentBlogSlug && window.location.hash === `#${currentBlogSlug}`) {
      history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
    currentBlogSlug = '';
  }

  function initBlogModal() {
    const modal = document.getElementById('blogArticleModal');
    if (!modal) return;

    const closeBtn = document.getElementById('blogModalClose');
    if (closeBtn) closeBtn.addEventListener('click', closeBlogArticle);

    modal.addEventListener('click', e => {
      if (e.target === modal) closeBlogArticle();
    });

    const copyBtn = document.getElementById('blogModalCopyLink');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const slugValue = copyBtn.getAttribute('data-copy-blog-link') || currentBlogSlug;
        const copied = await copyBlogPermalink(slugValue);
        const label = copyBtn.querySelector('span');
        const original = label ? label.textContent : '';
        if (label) label.textContent = copied ? 'Copied!' : 'Copy Link';
        copyBtn.disabled = true;
        window.setTimeout(() => {
          copyBtn.disabled = false;
          if (label) label.textContent = original;
        }, 1600);
      });
    }
  }

  function initBlogSearch() {
    const searchInput = document.getElementById('blogPageSearch');
    if (!searchInput) return;
    searchInput.addEventListener('input', () => {
      blogSearchQuery = searchInput.value.trim().toLowerCase();
      renderBlogPosts('pageBlogGrid', true);
    });
  }

  function renderLearningCourses(containerId = null, useRouteClasses = false) {
    const container = document.getElementById(containerId || 'learningCoursesList');
    if (!container) return;

    const courses = readCollection('learning_items');
    if (courses.length === 0) {
      container.innerHTML = emptyNote('The knowledge base is being curated.');
      return;
    }

    if (useRouteClasses) {
      container.innerHTML = courses.map(c => `
        <div class="learning-topic-card">
          <div class="learning-topic-head">
            <div class="learning-topic-icon"><i class="${esc(c.icon || 'fas fa-graduation-cap')}"></i></div>
            <span class="learning-topic-title">${esc(c.title)}</span>
          </div>
          ${c.description ? `<p class="learning-topic-desc">${esc(c.description)}</p>` : ''}
          <div class="learning-topic-meta">
            <span class="status-badge ${c.progress || 'completed'}">${esc(c.progress || 'Completed')}</span>
            <span class="status-badge learning">${esc(c.category || 'Technology')}</span>
          </div>
        </div>
      `).join('');
      return;
    }

    container.innerHTML = courses.map(c => `
      <div class="tech-ecosystem-card">
        <div class="tech-eco-head">
          <i class="${esc(c.icon || 'fas fa-graduation-cap')} tech-eco-icon"></i>
          ${c.link
        ? `<a href="${esc(c.link)}" target="_blank" rel="noopener noreferrer" class="tech-eco-name" style="text-decoration:underline;">${esc(c.title)}</a>`
        : `<span class="tech-eco-name">${esc(c.title)}</span>`}
        </div>
        ${c.description ? `<p class="tech-eco-desc">${esc(c.description)}</p>` : ''}
        <div class="tech-eco-meta">
          <span class="badge">${esc(c.category || 'Technology')}</span>
          <span class="progress">${esc(c.progress || 'Completed')}</span>
        </div>
      </div>
    `).join('');
  }

  function renderManagedSections() {
    renderExperience();
    renderSkillPillars();
    renderCertifications();
    renderEducation();
    renderBlogPosts();
    renderLearningCourses();
  }

  // ==========================================================================
  // 10b. Multi-Page Router (Dedicated Route Pages)
  // ==========================================================================

  const ROUTE_META = {
    home: {
      title: 'Jitendra Sharma | Software Developer, AI Engineer & IT Infrastructure Professional',
      desc: 'Portfolio of Jitendra Sharma — Software Developer, AI Engineer, and IT Infrastructure Professional specializing in software development, cloud, networking, security, and intelligent digital solutions.',
      ogTitle: 'Jitendra Sharma | Software Developer & AI Engineer',
      ogDesc: 'Building secure, scalable, and intelligent digital solutions across software, infrastructure, cloud, security, and AI operations.',
      twTitle: 'Jitendra Sharma | Software Developer & AI Engineer',
      twDesc: 'Building secure, scalable, and intelligent digital solutions across software, infrastructure, cloud, security, and AI operations.',
    },
    about: {
      title: 'Jitendra Sharma | About Me',
      desc: 'Professional profile of Jitendra Sharma — Electronics Engineer & IT Professional bridging software, infrastructure, and artificial intelligence.',
      ogTitle: 'Jitendra Sharma | About Me',
      ogDesc: 'Professional profile of Jitendra Sharma — bridging software, infrastructure, and AI.',
      twTitle: 'Jitendra Sharma | About Me',
      twDesc: 'Professional profile of Jitendra Sharma — bridging software, infrastructure, and AI.',
    },
    projects: {
      title: 'Jitendra Sharma | Projects',
      desc: 'Featured projects and engineering showcase by Jitendra Sharma — enterprise CRMs, healthcare systems, AI pipelines, and IoT solutions.',
      ogTitle: 'Jitendra Sharma | Projects',
      ogDesc: 'Featured projects and engineering showcase by Jitendra Sharma.',
      twTitle: 'Jitendra Sharma | Projects',
      twDesc: 'Featured projects and engineering showcase by Jitendra Sharma.',
    },
    experience: {
      title: 'Jitendra Sharma | Experience & Skills',
      desc: 'Professional experience and technical skills of Jitendra Sharma — verified chronological history, software engineering, cloud infrastructure, cybersecurity, AI, and electronics.',
      ogTitle: 'Jitendra Sharma | Experience & Skills',
      ogDesc: 'Professional experience and technical skills of Jitendra Sharma.',
      twTitle: 'Jitendra Sharma | Experience & Skills',
      twDesc: 'Professional experience and technical skills of Jitendra Sharma.',
    },
    certifications: {
      title: 'Jitendra Sharma | Certifications',
      desc: 'Certifications and accreditations of Jitendra Sharma — cybersecurity, AI, data analytics, hardware, and database.',
      ogTitle: 'Jitendra Sharma | Certifications',
      ogDesc: 'Certifications and accreditations of Jitendra Sharma.',
      twTitle: 'Jitendra Sharma | Certifications',
      twDesc: 'Certifications and accreditations of Jitendra Sharma.',
    },
    blog: {
      title: 'Jitendra Sharma | Blog',
      desc: 'Technical articles and insights by Jitendra Sharma — software engineering, cloud infrastructure, network security, and AI operations.',
      ogTitle: 'Jitendra Sharma | Blog',
      ogDesc: 'Technical articles and insights by Jitendra Sharma.',
      twTitle: 'Jitendra Sharma | Blog',
      twDesc: 'Technical articles and insights by Jitendra Sharma.',
    },
    learning: {
      title: 'Jitendra Sharma | Learning',
      desc: 'Personal knowledge base of Jitendra Sharma — curated notes, active labs, course completions, and technical research.',
      ogTitle: 'Jitendra Sharma | Learning',
      ogDesc: 'Personal knowledge base of Jitendra Sharma.',
      twTitle: 'Jitendra Sharma | Learning',
      twDesc: 'Personal knowledge base of Jitendra Sharma.',
    },
    contact: {
      title: 'Jitendra Sharma | Contact',
      desc: 'Get in touch with Jitendra Sharma — open to software development, IT infrastructure, cloud/networking projects, and technical consulting.',
      ogTitle: 'Jitendra Sharma | Contact',
      ogDesc: 'Get in touch with Jitendra Sharma.',
      twTitle: 'Jitendra Sharma | Contact',
      twDesc: 'Get in touch with Jitendra Sharma.',
    },
  };

  function getRouteFromPath(path) {
    const clean = path.replace(/\/+$/, '') || '/';
    const segments = clean.split('/').filter(Boolean);
    if (segments.length === 0) return 'home';
    return segments[0] === 'skills' ? 'experience' : segments[0];
  }

  function updateSEO(route) {
    const meta = ROUTE_META[route] || ROUTE_META.home;
    const base = 'https://www.jitendra-sharma.com.np';
    const url = route === 'home' ? base : `${base}/${route}`;

    const byId = id => document.getElementById(id);
    byId('pageTitle').textContent = meta.title;
    byId('metaDesc').setAttribute('content', meta.desc);
    byId('ogUrl').setAttribute('content', url);
    byId('ogTitle').setAttribute('content', meta.ogTitle);
    byId('ogDesc').setAttribute('content', meta.ogDesc);
    byId('twTitle').setAttribute('content', meta.twTitle);
    byId('twDesc').setAttribute('content', meta.twDesc);
    byId('canonicalUrl').setAttribute('href', url);
  }

  function setActiveNav(route) {
    document.querySelectorAll('.nav-link').forEach(link => {
      const linkRoute = link.getAttribute('data-route');
      if (linkRoute === route) {
        link.classList.add('route-active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('route-active');
        link.removeAttribute('aria-current');
      }
    });
  }

  function renderRouteContent(route) {
    switch (route) {
      case 'about':
        renderExperience('pageAboutTimeline', true);
        renderEducation('pageAboutEducation');
        break;
      case 'projects':
        renderProjects('all', 'projectsPageGrid', true);
        break;
      case 'experience':
        renderExperience('pageExperienceTimeline', true);
        renderSkillPillars('pageExperienceSkills', false);
        break;
      case 'certifications':
        renderCertifications('pageCertsGallery', true);
        break;
      case 'blog':
        renderBlogPosts('pageBlogGrid', true);
        break;
      case 'learning':
        renderLearningCourses('pageLearningDashboard', true);
        break;
    }
  }

  function renderRoute(route, fromDirectUrl = false) {
    document.querySelectorAll('section[data-route="home"]').forEach(el => {
      if (route === 'home') {
        el.classList.remove('route-hidden');
      } else {
        el.classList.add('route-hidden');
      }
    });

    document.querySelectorAll('.route-section').forEach(section => {
      const sectionRoute = section.getAttribute('data-route');
      if (sectionRoute === route) {
        section.classList.add('route-active');
      } else {
        section.classList.remove('route-active');
      }
    });

    setActiveNav(route);
    updateSEO(route);
    renderRouteContent(route);
    window.scrollTo({ top: 0, behavior: 'auto' });

    const navbar = document.getElementById('navbar');
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }

    // Fix URL bar for direct URL access via GitHub Pages 404 fallback
    if (fromDirectUrl) {
      const url = route === 'home' ? '/' : `/${route}`;
      history.replaceState(null, '', url);
    }
  }

  function navigateTo(route) {
    const url = route === 'home' ? '/' : `/${route}`;
    history.pushState(null, '', url);
    renderRoute(route);
  }

  function initRouter() {
    document.addEventListener('click', e => {
      const link = e.target.closest('a[data-route]');
      if (!link) return;
      const route = link.getAttribute('data-route');
      if (route) {
        e.preventDefault();

        const hamburger = document.getElementById('hamburger');
        const mobileOverlay = document.getElementById('mobileOverlay');
        if (hamburger && mobileOverlay) {
          hamburger.classList.remove('active');
          mobileOverlay.classList.remove('active');
          document.body.style.overflow = '';
        }

        // Close any open modals
        const caseStudyModal = document.getElementById('caseStudyModal');
        const blogModal = document.getElementById('blogArticleModal');
        const certModal = document.getElementById('certPreviewModal');
        if (caseStudyModal) caseStudyModal.classList.remove('active');
        if (blogModal) blogModal.classList.remove('active');
        if (certModal) certModal.classList.remove('active');
        document.body.style.overflow = '';

        navigateTo(route);
      }
    });

    window.addEventListener('popstate', () => {
      renderRoute(getRouteFromPath(window.location.pathname));
    });

    // Handle direct URL access via GitHub Pages 404 fallback (sessionStorage set by 404.html)
    const storedRoute = sessionStorage.getItem('portfolio_initial_route');
    if (storedRoute) {
      sessionStorage.removeItem('portfolio_initial_route');
      renderRoute(getRouteFromPath(storedRoute), true);
    } else {
      renderRoute(getRouteFromPath(window.location.pathname));
    }
  }
  document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('pageLoader');
    if (loader) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => loader.classList.add('loaded'), 220);
      });
    }
    initRouter();
    initTheme();
    initNavigation();
    renderProjects('all');
    initProjectFilters();
    initCaseStudyModal();
    fetchGitHubData();
    initContactForm();
    initContactPageForm();
    initBlogModal();
    initBlogSearch();

    // Admin-managed sections: paint immediately from localStorage / defaults,
    // then upgrade to cloud records saved from another device.
    renderManagedSections();
    openBlogArticleFromHash();
    hydrateFromCloud().then(updated => {
      if (updated) {
        renderManagedSections();
        renderProjects('all');
        openBlogArticleFromHash();
      }
    });

    // Language switcher toggle
    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const nextLang = currentLang === 'en' ? 'ne' : 'en';
        applyLanguage(nextLang);
      });
    }

    // Apply saved language
    applyLanguage(currentLang);

    // Dynamic current year in footer
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  });

})();
