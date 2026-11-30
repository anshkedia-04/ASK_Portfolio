export interface MetricItem {
  id: string;
  value: string;
  label: string;
  sublabel?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Agentic AI' | 'Computer Vision' | 'Generative AI & RAG' | 'Machine Learning' | 'Full-Stack & AI';
  description: string;
  laymanDescription: string;
  technicalDescription: string;
  longDescription: string;
  metrics: string;
  tags: string[];
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  isMinor?: boolean;
  deliverables?: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  grade?: string;
  achievements?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  icon?: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level?: string }[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string[];
}

export interface InsightItem {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  link?: string;
  isPaper?: boolean;
  pdfUrl?: string;
  badge?: string;
  authors?: string;
  institution?: string;
}

export const portfolioData = {
  // Personal & Header
  personal: {
    name: "Ansh Kedia",
    firstName: "Ansh",
    lastName: "Kedia",
    role: "Machine Learning Engineer | Generative AI | Computer Vision | Python",
    headlineTagline: "Building practical AI systems, intelligent automation workflows and computer vision applications that solve real-world problems.",
    sidebarBadge: "CODE. CREATE. INNOVATE.",
    copyrightYear: "© 2026",
    location: "Vadodara, Gujarat, India (Open to Global Remote)",
    statusBadge: "Available for AI/ML Roles & High-Impact Deployments",
    email: "anshkedia.04@gmail.com",
    phone: "+91 8758838722",
    github: "https://github.com/anshkedia-04",
    linkedin: "https://www.linkedin.com/in/ansh-kedia-249843266/",
    twitter: "https://github.com/anshkedia-04",
    resumeUrl: "/Ansh_Kedia_Resume.pdf", // User's real resume PDF
    avatarImage: "/ansh_cutout.png", // Transparent cutout portrait
  },

  // Key Metrics on the Hero Section (Replicating the reference: 15+, 2000+, >99%)
  heroMetrics: [
    {
      id: "metric-1",
      value: "15+",
      label: "PROJECTS & AGENTS BUILT",
      sublabel: "End-to-end AI/ML systems and production models"
    },
    {
      id: "metric-2",
      value: "2000+",
      label: "ACTIVE STUDENTS SERVED",
      sublabel: "Adopted CourseRAG platform in under 48 hours"
    },
    {
      id: "metric-3",
      value: "99%+",
      label: "FACIAL RECOGNITION ACCURACY",
      sublabel: "Real-time FaceNet biometric accuracy score"
    }
  ] as MetricItem[],

  // About Section Details
  about: {
    sectionHeading: "ABOUT ME",
    title: "Bridging mathematical rigor with production-grade AI infrastructure.",
    paragraphs: [
      "I am a Machine Learning Engineer specializing in Generative AI, Computer Vision, and Python—building practical AI systems, intelligent automation workflows, and Retrieval-Augmented Generation (RAG) pipelines.",
      "From deploying CourseRAG—which autonomously parsed NPTEL coursework for over 2,000 students in 48 hours—to architecting FaceNet attendance engines with sub-second embedding retrieval, I focus on building AI products that solve tangible, real-world problems. Currently advancing through enterprise GenAI architectures and SAP ABAP Cloud at Capgemini, I bridge the gap between foundation models and resilient enterprise backends."
    ],
    highlights: [
      { label: "Core Expertise", value: "Generative AI, Agentic Workflows, RAG & Vector Search" },
      { label: "Vision & Deep Learning", value: "FaceNet, OpenCV, CNNs, Embedding Caching" },
      { label: "Academics & CGPA", value: "Parul University B.Tech CSE (8.55 CGPA)" },
      { label: "Target Roles", value: "Machine Learning Engineer, AI Engineer, Data Scientist" }
    ]
  },

  // Featured Projects / Works
  projects: [
    {
      id: "project-1",
      title: "CourseRAG",
      subtitle: "NPTEL Course Synthesizer & Autonomous Mock Exam Engine",
      category: "Generative AI & RAG",
      description: "Automated RAG intelligence platform that ingests complete NPTEL course PDF curricula, synthesizes structured chapter-by-chapter breakdowns, and dynamically creates exam-pattern mock tests.",
      laymanDescription: "An AI study companion built for college students. Instead of spending weeks sifting through hundreds of dense course slides and PDFs, students can upload their materials and instantly get easy chapter summaries along with generated mock exams that simulate the real test pattern. Used and trusted by over 2,000 students in its first 48 hours.",
      technicalDescription: "High-concurrency Retrieval-Augmented Generation (RAG) architecture. Features automated PDF text extraction, semantic hierarchical chunking, dense vector indexing via FAISS, and LangChain orchestration with LLM prompt templates to synthesize exam-pattern tests and evaluate responses with minimal token latency.",
      longDescription: "CourseRAG was built to resolve cognitive overload for students preparing for NPTEL certifications. By parsing complex technical syllabus PDFs, chunking content semantically, and indexing vector embeddings with FAISS, the system delivers precise summaries and dynamic mock test generation. Within 48 hours of initial deployment, it served over 2,000+ active university students.",
      metrics: "Scaled to 2,000+ active students in 48 hours with 0 downtime",
      tags: ["LangChain", "RAG", "FAISS", "Python", "FastAPI", "Streamlit", "LLMs"],
      image: "/projects/courserag.png",
      demoUrl: "https://nptelbot.streamlit.app/",
      githubUrl: "https://github.com/anshkedia-04/nptelbot",
      featured: true,
      deliverables: ["Automated PDF Vector Ingestion", "Semantic Topic Chunking", "Exam-Pattern Test Synthesizer", "Instant Feedback Engine"]
    },
    {
      id: "project-2",
      title: "FaceMask 360°",
      subtitle: "Biometric Real-Time Face Recognition Attendance System",
      category: "Computer Vision",
      description: "Low-latency facial recognition attendance pipeline leveraging FaceNet embeddings and OpenCV with live webcam feeds, real-time embedding caching, and audit logging.",
      laymanDescription: "A contactless attendance system that logs students and employees simply by having them look at a standard laptop or office camera. It replaces slow paper sign-in sheets and shared fingerprint scanners with instant, hygienic face recognition that verifies identity in under a second.",
      technicalDescription: "Deep metric learning computer vision pipeline combining FaceNet (InceptionResNetV1) and an SVM classifier. Generates 128-dimensional facial embedding vectors from live webcam frames, verified via cosine distance similarity and an in-memory vector cache, achieving 98% accuracy and seamless open-set enrollment without model retraining.",
      longDescription: "Developed to replace manual biometric scanners with non-intrusive vision verification. Uses FaceNet deep neural networks to extract 128-d face embeddings and matches against indexed staff/student vectors in real time with over 99% accuracy. Includes startup embedding caching to accelerate frame-to-prediction latency.",
      metrics: ">99% biometric recognition accuracy with sub-second latency",
      tags: ["OpenCV", "FaceNet", "PyTorch", "Python", "Streamlit", "Embedding Caching"],
      image: "/projects/facemask360.png",
      demoUrl: "https://facemask360.streamlit.app/",
      githubUrl: "https://github.com/anshkedia-04/Face_Mask_360",
      featured: true,
      deliverables: ["Live Webcam Stream Ingestion", "FaceNet Embedding Extractor", "Embedding Vector Cache", "Automated Attendance Logs"]
    },
    {
      id: "project-3",
      title: "VoyageAI",
      subtitle: "Agentic Multi-Step Smart Travel Planner",
      category: "Agentic AI",
      description: "Autonomous travel orchestration agent combining OpenAI GPT, LangChain, and Google Maps API to formulate hyper-personalized multi-day itineraries and real-time route plans.",
      laymanDescription: "An autonomous travel concierge that plans your entire vacation in seconds. Simply input your destination, dates, budget, and travel style, and it creates a personalized day-by-day travel plan complete with real transit times, schedules, and recommended spots shown on an interactive map.",
      technicalDescription: "Autonomous multi-agent system utilizing OpenAI GPT function calling, LangChain agents, and FAISS semantic vector retrieval. Interacts with Google Maps Geocoding & Directions APIs to solve spatial proximity constraints, balance budgets, and output an interactive Streamlit itinerary map.",
      longDescription: "VoyageAI eliminates the hassle of vacation logistics. Users input their preferences, constraints, and budget; the agentic workflow performs semantic searches using FAISS, queries Google Maps for geographic proximity and transit times, and outputs an interactive map-integrated day-by-day itinerary.",
      metrics: "Synthesizes multi-day personalized itineraries in under 10 seconds",
      tags: ["LangChain", "OpenAI GPT", "FAISS", "Google Maps API", "Python", "Streamlit"],
      image: "/projects/voyageai.png",
      demoUrl: "https://voyageaiai.streamlit.app/",
      githubUrl: "https://github.com/anshkedia-04/VoyageAI-Smart-Travel-Assistant",
      featured: true,
      deliverables: ["Autonomous Multi-Step Agent", "Semantic Travel Retrieval", "Google Maps Geocoding", "Interactive Map Visualization"]
    },
    {
      id: "project-4",
      title: "BrickWise",
      subtitle: "Bengaluru Real Estate Valuation & Predictive Modeling",
      category: "Machine Learning",
      description: "End-to-end predictive machine learning model engineered during Celebal Technologies internship to forecast house prices across diverse Bengaluru micro-markets.",
      laymanDescription: "An intelligent property value estimator for Bengaluru real estate. By analyzing factors like locality, square footage, bedroom count, and bathroom count, it accurately predicts fair market prices, helping prospective home buyers and realtors spot good deals and avoid overpriced listings.",
      technicalDescription: "End-to-end predictive machine learning pipeline constructed with Scikit-learn and Pandas. Incorporates location dimensionality reduction, price-per-square-foot outlier filtering, categorical one-hot encoding, and hyperparameter-tuned regression algorithms served through a real-time Flask API.",
      longDescription: "Built the foundational ML layer to predict residential property pricing across Bengaluru. Handled extensive data cleaning, dimensionality reduction, and spatial feature engineering (location clustering and price-per-square-foot outlier removal) using Scikit-learn and Pandas.",
      metrics: "Significantly enhanced prediction R² score via outlier treatment",
      tags: ["Scikit-learn", "Python", "Pandas", "NumPy", "Matplotlib", "Regression"],
      image: "/projects/brickwise.png",
      demoUrl: "https://brickwise.streamlit.app/",
      githubUrl: "https://github.com/anshkedia-04/BrickWise-Bengaluru-House-Price-Prediction",
      featured: false,
      deliverables: ["Spatial Feature Engineering", "Outlier Removal Pipeline", "Scikit-Learn Regression Tuning", "Evaluation Analytics"]
    },
    {
      id: "project-5",
      title: "AirTune",
      subtitle: "Touchless Hand-Gesture System Volume Controller",
      category: "Computer Vision",
      description: "Webcam-based computer vision application that lets users adjust system audio volume in real time using natural hand gestures—removing the need to reach for keyboards, mice, or physical remotes.",
      laymanDescription: "Solves the everyday friction of having to walk back to your laptop or fumble for hardware keys just to adjust audio during presentations, cooking, workouts, or across-the-room media playback. Using a standard webcam, AirTune tracks the distance between your thumb and index finger in mid-air and smoothly adjusts your system volume in real time.",
      technicalDescription: "Real-time webcam computer vision pipeline built with OpenCV and MediaPipe Hand Landmarker. Extracts 21 3D hand keypoints per frame, computes normalized Euclidean distance between thumb-tip and index-tip landmarks, applies smoothing interpolation to eliminate jitter, and maps the gesture range to OS-level master audio controls at ~50ms response latency.",
      longDescription: "AirTune replaces physical volume knobs and keyboard shortcuts with an intuitive, touchless audio interface powered solely by a standard webcam. Designed for hands-busy environments, accessibility, and remote media control, it uses MediaPipe hand landmark tracking and OpenCV to translate mid-air finger spacing into smooth, responsive system volume changes.",
      metrics: "~50ms real-time gesture response latency",
      tags: ["OpenCV", "MediaPipe", "Python", "Computer Vision", "Streamlit", "HCI"],
      image: "/projects/airtune.png",
      demoUrl: "https://airtune.streamlit.app/",
      githubUrl: "https://github.com/anshkedia-04/AirTune",
      featured: false,
      isMinor: true,
      deliverables: ["21-Point Hand Landmark Tracking", "Pinch-Distance Volume Mapping", "Jitter Smoothing Filter", "Real-Time Streamlit Interface"]
    },
    {
      id: "project-6",
      title: "Gesture Mouse Control",
      subtitle: "Hands-Free Virtual Mouse & Cursor Navigation System",
      category: "Computer Vision",
      description: "Contactless human-computer interaction system that translates real-time hand and finger gestures from a standard webcam into smooth cursor movement, clicking, and scrolling without physical hardware.",
      laymanDescription: "Eliminates dependency on a physical mouse or trackpad—solving accessibility barriers for users with limited mobility, hygiene concerns on shared kiosks, and awkward navigation during live presentations. Point your finger at the webcam to move the cursor and pinch to click, turning any standard camera into a responsive virtual mouse.",
      technicalDescription: "Webcam-first HCI computer vision stack powered by OpenCV and MediaPipe. Maps index-finger landmark coordinates within a bounded active tracking zone to screen resolution using exponential smoothing for stable cursor movement, while recognizing finger-pinch and multi-finger states to trigger left/right clicks and scrolling.",
      longDescription: "Gesture Mouse Control enables completely touchless desktop navigation using only a built-in webcam. By solving the need for physical contact hardware in shared, sterile, presentation, or accessibility-focused settings, it converts live hand landmark tracking into reliable cursor control, click actions, and smooth screen traversal.",
      metrics: "Real-time touchless cursor & click control",
      tags: ["OpenCV", "MediaPipe", "Python", "Computer Vision", "Streamlit", "HCI"],
      image: "/projects/gesturemouse.png",
      demoUrl: "https://gesturemousecontrol.streamlit.app/",
      githubUrl: "https://github.com/anshkedia-04/Gesture_Mouse_Control",
      featured: false,
      isMinor: true,
      deliverables: ["Active Frame Cursor Mapping", "Gesture-to-Click Detection", "Motion Stabilization Smoothing", "Interactive Streamlit Demo"]
    },
    {
      id: "project-7",
      title: "Nuvora",
      subtitle: "Collaborative Document Editor — Create. Collaborate. Get Work Done.",
      category: "Full-Stack & AI",
      description: "Built a full-stack collaborative document workspace featuring a TipTap rich-text editor with debounced auto-save, multi-format import/export (.docx, .pdf, .md, .html, .txt), role-based document sharing (Owner/Editor/Viewer), recoverable Trash, and a Groq-powered AI Writing Assistant with grounded Document Q&A.",
      laymanDescription: "A full-stack collaborative document workspace designed to create, collaborate, and get work done. Write with a rich-text editor featuring debounced auto-save, import or export across .docx, .pdf, .md, .html, and .txt formats, share documents with Owner/Editor/Viewer roles, recover files from Trash, and use a Groq-powered AI Writing Assistant with grounded Document Q&A.",
      technicalDescription: "Full-stack React, TypeScript, Vite, Tailwind CSS, Zustand, and TipTap application backed by Node.js, Express, and MongoDB Atlas. Implements JWT authentication, role-based access control (Owner/Editor/Viewer), optimistic version conflict detection, multi-format parsing/export (.docx, .pdf, Markdown, HTML, JSON, CSV), and inline/sidebar AI writing tools plus grounded Document Q&A via the Groq API.",
      longDescription: "Built a full-stack collaborative document workspace featuring a TipTap rich-text editor with debounced auto-save, multi-format import/export (.docx, .pdf, .md, .html, .txt), role-based document sharing (Owner/Editor/Viewer), recoverable Trash, and a Groq-powered AI Writing Assistant with grounded Document Q&A.",
      metrics: "Groq AI Assistant • RBAC • Multi-Format I/O",
      tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "TipTap", "Node.js", "Express", "MongoDB Atlas", "Groq API"],
      image: "/projects/nuvora.png",
      demoUrl: "https://nuvora-ruby.vercel.app",
      githubUrl: "https://github.com/anshkedia-04/Nuvora",
      featured: true,
      deliverables: [
        "Role-based access control & JWT authentication backed by MongoDB Atlas",
        "Multi-format file parsing & export (.docx, .pdf, Markdown, HTML, JSON, CSV)",
        "Inline & sidebar AI writing tools + document-grounded chat powered by Groq",
        "Optimistic version conflict detection and responsive bento-style dashboard UI"
      ]
    }
  ] as ProjectItem[],

  // Professional Experience
  experiences: [
    {
      id: "exp-1",
      role: "Software Engineer",
      company: "Capgemini",
      period: "August 2026 – Present",
      location: "India",
      description: [
        "Developing internal Generative AI and Retrieval-Augmented Generation (RAG) proof-of-concepts using Python, LangChain, and LLM APIs.",
        "Designing prompt engineering workflows, vector retrieval pipelines, and responsible AI guardrails to test response accuracy and mitigate hallucinations."
      ],
      technologies: ["Python", "LangChain", "LLM APIs", "RAG", "Prompt Engineering", "AI Guardrails", "Vector Retrieval"]
    },
    {
      id: "exp-2",
      role: "SAP ABAP S/4HANA Trainee",
      company: "Capgemini",
      period: "January 2026 – May 2026",
      location: "India",
      description: [
        "Completed a 4-month enterprise engineering program focused on backend data modelling and the RESTful ABAP Programming Model (RAP) on S/4 HANA.",
        "Built Core Data Services (CDS) views and implemented backend business logic (RAP behaviors) for structured enterprise data processing."
      ],
      technologies: ["SAP ABAP", "S/4 HANA", "RESTful ABAP (RAP)", "CDS Views", "Backend Data Modelling", "RAP Behaviors"]
    },
    {
      id: "exp-3",
      role: "Data Science Intern",
      company: "Celebal Technologies Pvt. Ltd.",
      period: "May 2025 – July 2025",
      location: "India / Remote",
      description: [
        "Built an end-to-end machine learning pipeline for a client to predict Bangalore house prices in real time using Python and Scikit-learn.",
        "Performed data cleaning and feature engineering on raw real estate datasets – handling missing values, outlier removal (price per sq. ft.) and categorical encoding for Bangalore localities.",
        "Trained, evaluated and hyperparameter-tuned regression models to reduce prediction error.",
        "Integrated the final model into a real-time inference workflow using Flask to serve instant price predictions from user inputs."
      ],
      technologies: ["Python", "Scikit-learn", "Flask", "Feature Engineering", "Regression", "Hyperparameter Tuning", "Data Preprocessing"]
    }
  ] as ExperienceItem[],

  // Education
  education: [
    {
      id: "edu-1",
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Parul University",
      period: "November 2022 – May 2026",
      location: "Vadodara, Gujarat",
      grade: "CGPA: 8.55",
      achievements: [
        "Academic Excellence with 8.55 CGPA in core CS, Data Structures, and AI specializations",
        "Lead developer and architect of CourseRAG, serving 2,000+ university peers",
        "Active member of Technical AI and Software Development Student Chapter"
      ]
    },
    {
      id: "edu-2",
      degree: "Higher Secondary Education (12th Grade)",
      institution: "Green Valley High School",
      period: "April 2021 – June 2022",
      location: "Vadodara, Gujarat",
      grade: "87.00%",
      achievements: [
        "Focused in Science, Mathematics, and Computer Science",
        "Ranked among the top echelon of the graduating batch"
      ]
    },
    {
      id: "edu-3",
      degree: "Secondary Education (10th Grade)",
      institution: "Tree House High School",
      period: "April 2019 – June 2020",
      location: "Vadodara, Gujarat",
      grade: "92.33%",
      achievements: [
        "Distinction honors with 92.33% aggregate score"
      ]
    }
  ] as EducationItem[],

  // Industry Certifications
  certifications: [
    {
      id: "cert-1",
      title: "Agentic AI Certified Foundations Associate",
      issuer: "Oracle",
      date: "September 2026"
    },
    {
      id: "cert-2",
      title: "Agents and Workflows",
      issuer: "OpenAI",
      date: "September 2026"
    },
    {
      id: "cert-3",
      title: "Back-End Developer - ABAP Cloud",
      issuer: "SAP",
      date: "May 2026"
    },
    {
      id: "cert-4",
      title: "Career Essentials in Generative AI",
      issuer: "Microsoft",
      date: "December 2025"
    },
    {
      id: "cert-5",
      title: "Python Essentials",
      issuer: "Cisco",
      date: "January 2024"
    }
  ] as CertificationItem[],

  // Technical Skills & Arsenal
  skills: [
    {
      title: "Languages & Databases",
      skills: [
        { name: "Python" },
        { name: "Java" },
        { name: "MySQL" },
        { name: "PostgreSQL" },
        { name: "MongoDB" }
      ]
    },
    {
      title: "Machine Learning & AI",
      skills: [
        { name: "Machine Learning" },
        { name: "Deep Learning" },
        { name: "CNNs" },
        { name: "Scikit-learn" },
        { name: "TensorFlow" },
        { name: "PyTorch" },
        { name: "OpenCV" },
        { name: "Predictive Modeling" },
        { name: "Statistical Modeling" },
        { name: "Hyperparameter Tuning" },
        { name: "LLMs" },
        { name: "Generative AI" },
        { name: "LangChain" },
        { name: "Hugging Face Transformers" },
        { name: "FAISS" },
        { name: "RAG" },
        { name: "Prompt Engineering" },
        { name: "NLTK" }
      ]
    },
    {
      title: "Data Analytics",
      skills: [
        { name: "Data Cleaning" },
        { name: "Data Preprocessing" },
        { name: "ETL" },
        { name: "Feature Engineering" },
        { name: "Pandas" },
        { name: "NumPy" },
        { name: "Matplotlib" },
        { name: "Seaborn" },
        { name: "Tableau" },
        { name: "Power BI" }
      ]
    },
    {
      title: "Web, APIs & Tools",
      skills: [
        { name: "FastAPI" },
        { name: "Flask" },
        { name: "REST APIs" },
        { name: "Docker" }
      ]
    },
    {
      title: "Cloud & Practices",
      skills: [
        { name: "Azure Fundamentals" },
        { name: "CI/CD Basics" },
        { name: "Agile Methodology" },
        { name: "OOP" },
        { name: "DSA" },
        { name: "System Design" }
      ]
    }
  ] as SkillCategory[],

  // Methodology / Process (Matching the "PROCESS" Nav Link)
  processSteps: [
    {
      number: "01",
      title: "Problem Framing & Data Curation",
      description: "Deconstructing core business objectives, identifying statistical boundaries, and engineering robust data ingestion and sanitization pipelines.",
      details: ["Objective Definition", "Data Cleaning & EDA", "Vector & Feature Strategy"]
    },
    {
      number: "02",
      title: "Model Architecture & Experimentation",
      description: "Selecting optimal foundation models, baseline algorithms, and embedding topologies with rapid hyperparameter tuning and ablation testing.",
      details: ["RAG / Agentic Orchestration", "PyTorch / Scikit-Learn Benchmarks", "Embedding Vector Indexing"]
    },
    {
      number: "03",
      title: "Guardrails & Integration",
      description: "Wrapping ML inference engines in high-throughput FastAPI/Express microservices equipped with hallucination filters and schema validation.",
      details: ["FastAPI Microservice Layer", "Responsible AI Guardrails", "Asynchronous Processing & Caching"]
    },
    {
      number: "04",
      title: "Telemetry & Production Deployment",
      description: "Deploying containerized models via Docker, setting up real-time telemetry, and monitoring latency, drift, and accuracy in live production.",
      details: ["Docker Containerization", "Inference Latency Tuning", "Real-Time Telemetry & Scaling"]
    }
  ] as ProcessStep[],

  // Insights & Technical Writing (Research Papers & Articles)
  insights: [
    {
      id: "paper-1",
      date: "Research Publication",
      title: "Real-Time Face Recognition Based Attendance System",
      authors: "Ansh Kedia, Falak Rana, Aniruddha Choudhary, Anshum Jani (Guided by Dr. Saurabh Shah)",
      institution: "Parul University, Dept. of Computer Science & Engineering",
      excerpt: "Introduces FaceMask 360°, a real-time contactless attendance system combining FaceNet deep metric learning (InceptionResNetV1 128-d embeddings) with a Support Vector Machine (SVM) classifier for open-set identification. Achieved 98% accuracy on local benchmark datasets, outperforming custom CNNs (18-20%) and MobileNetV2 (40%) with an interactive Streamlit deployment.",
      category: "Research Paper",
      readTime: "Research Paper",
      badge: "98% Accuracy • FaceNet+SVM",
      isPaper: true,
      pdfUrl: "/papers/real-time-face-recognition-attendance-system.pdf",
      link: "/papers/real-time-face-recognition-attendance-system.pdf"
    },
    {
      id: "paper-2",
      date: "Research Publication",
      title: "HCI Systems for Gesture Control, Communication and Affective Computing",
      authors: "Ansh Kedia, Falak Rana, Aniruddha Choudhary, Anshum Jani (Guided by Dr. Saurabh Shah)",
      institution: "Parul University, Dept. of Computer Science & Engineering",
      excerpt: "Presents a unified, webcam-first computer vision software stack integrating MediaPipe landmark tracking and compact CNNs across 5 systems: AirTune (volume control, ~50ms latency), VisionMouse (cursor control), Air Writing, ASLNet (American Sign Language alphabet classifier with 95.8% accuracy), and 7-class Facial Emotion Recognition.",
      category: "Research Paper",
      readTime: "Research Paper",
      badge: "5 NUI Systems • 95.8% ASL",
      isPaper: true,
      pdfUrl: "/papers/hci-systems-gesture-control-affective-computing.pdf",
      link: "/papers/hci-systems-gesture-control-affective-computing.pdf"
    },
    {
      id: "in-1",
      date: "Technical Architecture",
      title: "CourseRAG: Production RAG Architecture Serving 2,000+ Students",
      authors: "Ansh Kedia",
      institution: "Production AI Case Study",
      excerpt: "Engineering deep-dive into CourseRAG's semantic syllabus chunking, vector caching in FAISS, and high-concurrency LLM prompt orchestration that supported 2,000+ students in 48 hours with zero downtime.",
      category: "RAG & LLM Systems",
      readTime: "6 min read",
      badge: "Architecture Deep-Dive",
      isPaper: false,
      link: "#"
    }
  ] as InsightItem[]
};
