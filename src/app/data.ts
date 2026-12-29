import library from "../../public/Photos/SIGB.png";
import search from "../../public/Photos/NLP.png";
import workspace from "../../public/Photos/ENT.jpg";
import signs from "../../public/Photos/ASLR.jpg";

// All the text on your site lives here. Edit this file to change content.

export const profile = {
  name: "Mohammed Lahoua",
  role: "AI, Data Engineering & Analytics",
  status: "Available for a PFE internship",
  headline: "AI & Data Engineering",
  intro: "I’m a master’s student building data pipelines, analytics dashboards and machine learning systems.",
  about: [
    "I’m studying Intelligent Processing Systems at the Faculty of Science in Rabat, where I specialize in AI and data science.",
    "I like following a problem from the raw data to the people who use it. For a university library, that meant bringing Arabic and French catalogs together so staff could manage books and explore the collection in one place.",
    "My background in computer systems and networks also shapes how I build and test machine learning tools.",
  ],
  email: "mohamedlahoua178@gmail.com",
  github: "https://github.com/m-lahoua",
  linkedin: "https://www.linkedin.com/in/m-lahoua/",
};

export const featured = [
  {
    title: "Library Management & Business Intelligence",
    summary:
      "Merged French and Arabic university library catalogs into one normalized database, with a web app for daily operations and an analytics dashboard.",
    category: "Data engineering",
    metrics: [
      { value: "≈25,000", label: "Books" },
      { value: "10", label: "Tables in 3NF" },
      { value: "7", label: "Key indicators" },
    ],
    tags: ["Python", "Power BI", "SQLite", "ETL"],
    image: library,
    link: "https://github.com/m-lahoua/sigb-library-bi",
  },
  {
    title: "Bilingual Course Search & QA",
    summary:
      "Semantic search and extractive question answering in French and English across 8 semesters of course materials, built with Multilingual E5-base, XLM-RoBERTa and FastAPI.",
    category: "Natural language processing",
    metrics: [
      { value: "14,166", label: "Passages" },
      { value: "0.683", label: "Test MRR" },
      { value: "62.5%", label: "Answer containment" },
    ],
    note: "OCR recovered 13 of the 604 files. E5-base achieved 0.875 recall@5 on validation data.",
    tags: ["NLP", "PyTorch", "Transformers", "OCR", "spaCy"],
    image: search,
    link: "https://github.com/m-lahoua/academic-semantic-qa",
  },
  {
    title: "Digital Workspace (ENT)",
    summary:
      "A digital work environment for EST Salé: course files, announcements, real-time messaging and email notifications, built as microservices.",
    category: "Software engineering",
    metrics: [
      { value: "Local", label: "AI inference" },
      { value: "Role-based", label: "Access control" },
    ],
    note: "The AI assistant runs without an external AI API.",
    tags: ["FastAPI", "PostgreSQL", "Keycloak", "MinIO", "Docker", "Ollama"],
    image: workspace,
    link: "https://github.com/m-lahoua/Digital-Work-Space",
  },
  {
    title: "Arabic Sign Language Recognition",
    summary:
      "Real-time recognition of 45 Arabic sign classes from a webcam, using a 108-feature description of hand geometry and a Random Forest classifier.",
    category: "Computer vision",
    metrics: [
      { value: "2,250", label: "Images" },
      { value: "99.89%", label: "Baseline accuracy" },
      { value: "53%", label: "Unseen signers" },
    ],
    note: "Accuracy dropped on new signers, so I proposed a user enrollment step.",
    tags: ["Python", "OpenCV", "MediaPipe", "scikit-learn"],
    image: signs,
    link: "https://github.com/m-lahoua/MediaPipe-Arabic-Sign-Language-Classifier",
  },
];

export const others = [
  {
    title: "LinkedIn Profiles Data Warehouse",
    summary:
      "Built a data warehouse of LinkedIn profiles from Rabat: cleaned and loaded the data with Talend into a PostgreSQL star schema, analyzed it with SQL and visualized it in Tableau.",
    tags: ["Talend", "PostgreSQL", "SQL", "Tableau"],
    link: "",
  },
  {
    title: "Bank Loan Prediction",
    summary:
      "Compared Logistic Regression, Random Forest and XGBoost, handled class imbalance with SMOTE and deployed the model as a web app. Peak accuracy 78.9%.",
    tags: ["scikit-learn", "XGBoost", "Flask"],
    link: "https://github.com/m-lahoua/Predictive-Model-for-Bank-Loans_v2",
  },
  {
    title: "Smart Traffic Light",
    summary:
      "Raspberry Pi 4 prototype that adapts two-lane signal phases to activity detected by motion sensors.",
    tags: ["Raspberry Pi", "Python", "IoT"],
    link: "https://github.com/m-lahoua/Smart_Traffic_Light",
  },
  {
    title: "Enterprise VoIP Network",
    summary:
      "Four-department voice and data network simulated in Packet Tracer, with VLANs, OSPF and IP telephony on 80 phones.",
    tags: ["Cisco", "VoIP", "OSPF"],
    link: "https://github.com/m-lahoua/ICT-VoIP-Peering-Architecture",
  },
];

export const skills = [
  { group: "Data engineering", icon: "pipeline", items: ["ETL pipelines", "Data warehousing", "Talend", "SQL"] },
  { group: "AI & machine learning", icon: "network", items: ["Computer vision", "NLP", "Feature engineering", "scikit-learn", "XGBoost", "OpenCV", "MediaPipe"] },
  { group: "Databases & storage", icon: "database", items: ["PostgreSQL", "SQLite", "MongoDB", "MinIO"] },
  { group: "Development & infrastructure", icon: "code", items: ["Python", "Flask", "Linux", "Docker", "Keycloak", "Git"] },
  { group: "Analytics & visualization", icon: "chart", items: ["Power BI", "Tableau", "Pandas", "NumPy"] },
] as const;

export const timeline = [
  { kind: "Education", when: "2025 – 2027", title: "Master's in Intelligent Processing Systems", where: "Faculty of Science, Rabat" },
  { kind: "Education", when: "2024 – 2025", title: "Bachelor's in Big Data and Artificial Intelligence", where: "EST Salé" },
  { kind: "Internship", when: "May – Jun 2024", title: "Technical Support & Network Intern", where: "Substancium (Holding Al Omrane)" },
  { kind: "Internship", when: "Jun 2023", title: "Technical Support Intern", where: "Substancium (Haut-Commissariat au Plan)" },
  { kind: "Education", when: "2022 – 2024", title: "DUT in Computer Systems and Networks", where: "EST Salé" },
];

export const certifications = [
  { issuer: "IBM", items: ["Deep Learning Essentials", "Data Visualization with Python", "Applied Data Science (Level 2)", "SQL and Relational Databases 101", "Machine Learning with Python"] },
  { issuer: "Cisco", items: ["Introduction to IoT", "Introduction to Cybersecurity", "Python Essentials 1"] },
];

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "C2 · EF SET" },
  { name: "French", level: "Intermediate" },
];
