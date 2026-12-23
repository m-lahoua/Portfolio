// All the text on your site lives here. Edit this file to change content.

export const profile = {
  name: "Mohammed Lahoua",
  role: "AI, Data Engineering & Analytics",
  status: "Seeking a PFE internship . Rabat, Morocco",
  headline: "I turn messy data into clear insights and working AI models.",
  intro:
    "Master's student who builds ETL pipelines and data warehouses, engineers clean features, and uses them for analytics dashboards and machine learning models. Looking for a PFE internship in AI, data engineering or data analysis.",
  about: [
    "I'm studying Intelligent Processing Systems speciality AI & Data Science at the Faculty of Science in Rabat, after a Bachelor's in Big Data and AI and a DUT in Computer Systems and Networks.",
    "I enjoy the whole data journey: cleaning raw sources, modeling the database, building the pipeline and presenting results people can use. I also work with machine learning and computer vision.",
  ],
  // Add a photo later: put it in the "public" folder and write "/photo.jpg" here.
  photo: "/Photos/photo.jpg",
  email: "mohamedlahoua178@gmail.com",
  github: "https://github.com/m-lahoua",
  linkedin: "https://www.linkedin.com/in/m-lahoua/",
};

export const featured = [
  {
    title: "Library Management & Business Intelligence",
    summary:
      "Merged French and Arabic university library catalogs into one normalized database, with a web app for daily operations and an analytics dashboard.",
    result: "About 25,000 books, 10 tables in 3NF and 7 key indicators.",
    tags: ["Python", "PowerBI", "SQLite", "ETL"],
    // Put the file in public/Photos and write "/Photos/SIGB.png"
    image: "/Photos/SIGB.png",
    link: "https://github.com/m-lahoua/sigb-library-bi",
  },
  {
    title: "Bilingual Course Search & QA",
    summary:
      "Semantic search and extractive question answering in French and English across 8 semesters of course materials, built with Multilingual E5-base, XLM-RoBERTa and FastAPI.",
    result:
      "14,166 passages from 604 files (13 recovered via OCR). E5-base reached 0.683 test MRR (0.875 val R@5), with 62.5% end-to-end answer containment.",
    tags: ["NLP", "PyTorch", "Transformers", "OCR", "spaCy"],
    image: "/Photos/NLP.png",
    link: "https://github.com/m-lahoua/academic-semantic-qa",
  },
  {
    title: "Digital Workspace (ENT)",
    summary:
      "A digital work environment for EST Salé: course files, announcements, real-time messaging and email notifications, built as microservices.",
    result: "Role-based access and an AI assistant that runs locally, with no external AI API.",
    tags: ["FastAPI", "PostgreSQL", "Keycloak", "MinIO", "Docker", "Ollama"],
    image: "/Photos/ENT.jpg",
    link: "https://github.com/m-lahoua/Digital-Work-Space",
  },
  {
    title: "Arabic Sign Language Recognition",
    summary:
      "Real-time recognition of 45 Arabic sign classes from a webcam, using a 108-feature description of hand geometry and a Random Forest classifier.",
    result:
      "99.89% baseline accuracy on 2,250 images. Cross-person testing showed a drop to 53% on unseen signers, so I proposed a user-enrollment step.",
    tags: ["Python", "OpenCV", "MediaPipe", "scikit-learn"],
    image: "/Photos/ASLR.jpg",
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
  { group: "Data", items: ["ETL pipelines", "Data warehousing", "Talend", "Power BI", "Tableau", "Pandas", "NumPy"] },
  { group: "Databases", items: ["SQL", "PostgreSQL", "SQLite", "MongoDB", "MinIO"] },
  { group: "AI & Machine Learning", items: ["Computer Vision", "NLP", "Feature Engineering", "scikit-learn", "XGBoost", "OpenCV", "MediaPipe"] },
  { group: "Programming & Tools", items: ["Python", "Flask", "Linux", "Docker", "Keycloak", "Git"] },
];

export const timeline = [
  { when: "2025 – 2027", title: "Master's in Intelligent Processing Systems", where: "Faculty of Science, Rabat" },
  { when: "2024 – 2025", title: "Bachelor's in Big Data and Artificial Intelligence", where: "EST Salé" },
  { when: "May – Jun 2024", title: "Technical Support & Network Intern", where: "Substancium (Holding Al Omrane)" },
  { when: "Jun 2023", title: "Technical Support Intern", where: "Substancium (Haut-Commissariat au Plan)" },
  { when: "2022 – 2024", title: "DUT in Computer Systems and Networks", where: "EST Salé" },
];

export const certifications = [
  { issuer: "IBM", items: ["Deep Learning Essentials", "Data Visualization with Python", "Applied Data Science (Level 2)", "SQL and Relational Databases 101", "Machine Learning with Python"] },
  { issuer: "Cisco", items: ["Introduction to IoT", "Introduction to Cybersecurity", "Python Essentials 1"] },
];

export const languages = "Arabic (native), English (C2, EF SET), French (intermediate)";
