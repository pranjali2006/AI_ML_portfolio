export interface Project {
  id: string;
  title: string;
  category: 'Machine Learning' | 'Data Analytics & EDA' | 'Python & Math';
  problemStatement: string;
  dataset: string;
  datasetLink?: string;
  businessObjective: string;
  techStack: string[];
  mlAlgorithm: string;
  metrics: {
    label: string;
    value: string;
  }[];
  myContribution?: string;
  challenges?: string[];
  keyLearnings?: string[];
  futureImprovements?: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  docsUrl?: string;
  image: string;
  featured: boolean;
  inProgress?: boolean;
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  publicationYear: string;
  journalOrConf: string;
  problemAddressed: string;
  coreIdea: string;
  keyContributions: string[];
  myUnderstanding: string;
  implementationNotes?: string;
  codeRepoUrl: string;
  relatedBlogUrl?: string;
  lessonsLearned?: string;
  status: string;
}

export interface Blog {
  id: string;
  title: string;
  summary: string;
  category: 'Machine Learning' | 'Research' | 'Python' | 'Projects' | 'Data Science' | 'Algorithms' | 'Deployment' | 'Career Journey';
  readTime: string;
  publishDate: string;
  tags: string[];
  coverImage: string;
  content: string;
  comingSoon?: boolean;
}

export interface RoadmapNode {
  id: string;
  topic: string;
  category: 'Fundamentals' | 'Data Analysis' | 'Supervised ML' | 'Ensembles' | 'Advanced Roadmap';
  status: 'Completed' | 'In Progress' | 'Upcoming Roadmap';
  description: string;
  keyConcepts: string[];
  completedDate?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'Internship' | 'Training Program' | 'Academic Project';
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
}

export interface Certification {
  id: string;
  name: string;
  provider: string;
  issueDate: string;
  expiryDate?: string;
  credentialUrl: string;
  credentialId: string;
  category: string;
  badgeImage?: string;
}

export interface ExtracurricularActivity {
  id: string;
  title: string;
  category: 'Dance' | 'Martial Arts' | 'Art & Craft' | 'Music';
  description: string;
  iconName: string;
}

export interface SkillCategory {
  title: string;
  isFutureSection?: boolean;
  skills: {
    name: string;
    level: number;
    isFuture?: boolean;
    badge?: string;
  }[];
}

export interface PortfolioConfig {
  personalInfo: {
    fullName: string;
    professionalTitle: string;
    tagline: string;
    shortBio: string;
    careerObjective: string;
    learningPhilosophy: string;
    researchMindset: string;
    location: string;
    availability: string;
    email: string;
    phone: string;
    photoUrl: string;
    resumeUrl: string;
    socialLinks: {
      github: string;
      linkedin: string;
      email: string;
    };
  };
  stats: {
    projectsCompleted: number;
    algorithmsImplemented: number;
    researchPapersStudied: number;
    blogsWritten: number;
    githubContributions: number;
    internshipsCompleted: number;
  };
  skills: SkillCategory[];
  mlRoadmap: RoadmapNode[];
  projects: Project[];
  researchPapers: ResearchPaper[];
  blogs: Blog[];
  experiences: ExperienceItem[];
  certifications: Certification[];
  extracurriculars: ExtracurricularActivity[];
  githubStats: {
    username: string;
    repoCount: number;
    starsCount: number;
    followersCount: number;
    topLanguages: { name: string; percentage: number; color: string }[];
    repositories: {
      name: string;
      description: string;
      url: string;
      language: string;
      updated: string;
    }[];
  };
  education: {
    degree: string;
    institution: string;
    university: string;
    location: string;
    period: string;
    cgpa: string;
    relevantCoursework: string[];
  }[];
}

export const portfolioConfig: PortfolioConfig = {
  personalInfo: {
    fullName: "Pranjali Pradeep Yewale",
    professionalTitle: "Aspiring Data Scientist | AI & Machine Learning Engineer | AI Research Enthusiast",
    tagline: "I am an AI & Data Science student passionate about Machine Learning, Data Science, and AI research.",
    shortBio: "I enjoy learning new technologies, building practical projects, understanding algorithms, reading research papers, and solving real-world problems using data.",
    careerObjective: "Build a strong foundation in Artificial Intelligence, Machine Learning, and Data Science while gaining practical industry experience through internships and real-world projects.",
    learningPhilosophy: "First-principles approach: Implement algorithms, clean and analyze real-world datasets, and derive machine learning model metrics step-by-step.",
    researchMindset: "Curious and empirical. Dissecting Decision Tree induction paper, CART split criteria, and preparing for Random Forest study.",
    location: "Pune, Maharashtra",
    availability: "Available for ML & Data Science Internships",
    email: "yeolepranjali@gmail.com",
    phone: "8805160168",
    photoUrl: "/profile.png",
    resumeUrl: "#resume",
    socialLinks: {
      github: "https://github.com/pranjali2006/pranjali2006",
      linkedin: "https://www.linkedin.com/in/pranjali-yewale",
      email: "mailto:yeolepranjali@gmail.com"
    }
  },
  stats: {
    projectsCompleted: 6,
    algorithmsImplemented: 6,
    researchPapersStudied: 1,
    blogsWritten: 1,
    githubContributions: 180,
    internshipsCompleted: 4
  },
  education: [
    {
      degree: "B.Tech Artificial Intelligence & Data Science",
      institution: "Zeal College of Engineering and Research, Pune",
      university: "Savitribai Phule Pune University (SPPU)",
      location: "Pune, Maharashtra",
      period: "2024 – 2028 (Second Year, Entering 3rd Semester)",
      cgpa: "9.57",
      relevantCoursework: [
        "Python Programming",
        "Exploratory Data Analysis",
        "NumPy & Pandas",
        "Probability & Statistics",
        "Linear Algebra",
        "Machine Learning Fundamentals",
        "Supervised ML Algorithms",
        "Ensemble Learning",
        "Power BI & Data Analytics"
      ]
    }
  ],
  skills: [
    {
      title: "Programming & Math (Current)",
      skills: [
        { name: "Python", level: 92 },
        { name: "SQL", level: 85 },
        { name: "Git & GitHub", level: 88 },
        { name: "Probability & Statistics", level: 88 },
        { name: "Linear Algebra", level: 85 }
      ]
    },
    {
      title: "Data Science & Analytics (Current)",
      skills: [
        { name: "NumPy", level: 90 },
        { name: "Pandas", level: 92 },
        { name: "Matplotlib & Seaborn", level: 88 },
        { name: "Scikit-Learn", level: 85 },
        { name: "Power BI", level: 85 },
        { name: "Excel", level: 88 },
        { name: "Exploratory Data Analysis (EDA)", level: 92 }
      ]
    },
    {
      title: "Machine Learning (Current)",
      skills: [
        { name: "Linear Regression", level: 90 },
        { name: "Logistic Regression", level: 88 },
        { name: "Decision Trees", level: 88 },
        { name: "Random Forest", level: 80 },
        { name: "Ensemble Learning (Voting, Bagging, Boosting, Stacking)", level: 80 }
      ]
    },
    {
      title: "Future Learning Roadmap",
      isFutureSection: true,
      skills: [
        { name: "Unsupervised Learning", level: 40, isFuture: true, badge: "Future Learning" },
        { name: "PCA (Principal Component Analysis)", level: 35, isFuture: true, badge: "Future Learning" },
        { name: "Clustering (K-Means, Hierarchical)", level: 35, isFuture: true, badge: "Future Learning" },
        { name: "Natural Language Processing (NLP)", level: 35, isFuture: true, badge: "Future Learning" },
        { name: "TensorFlow", level: 35, isFuture: true, badge: "Future Learning" },
        { name: "PyTorch", level: 40, isFuture: true, badge: "Future Learning" },
        { name: "Deep Learning", level: 40, isFuture: true, badge: "Future Learning" }
      ]
    },
    {
      title: "Languages & Soft Skills",
      skills: [
        { name: "English", level: 95 },
        { name: "Marathi", level: 100 },
        { name: "Hindi", level: 95 },
        { name: "Problem Solving", level: 90 },
        { name: "Technical Paper Study", level: 85 }
      ]
    }
  ],
  mlRoadmap: [
    {
      id: "rm-1",
      topic: "Python Foundations & Data Structures",
      category: "Fundamentals",
      status: "Completed",
      description: "Mastered core Python data structures, functions, object-oriented programming, and file handling.",
      keyConcepts: ["Data Structures", "Functions", "OOP Basics", "File I/O"],
      completedDate: "2024"
    },
    {
      id: "rm-2",
      topic: "NumPy Vectorized Scientific Computing",
      category: "Fundamentals",
      status: "Completed",
      description: "Learned multidimensional array manipulation, vectorization, indexing, boolean masking, and matrix math.",
      keyConcepts: ["NumPy Arrays", "Vectorization", "Boolean Masking", "Matrix Math"],
      completedDate: "2024"
    },
    {
      id: "rm-3",
      topic: "Pandas Data Wrangling & Preprocessing",
      category: "Data Analysis",
      status: "Completed",
      description: "Hands-on data cleaning, handling missing values, filtering, aggregation, and merging dataframes.",
      keyConcepts: ["DataFrames", "Missing Value Imputation", "GroupBy", "Feature Extraction"],
      completedDate: "2024"
    },
    {
      id: "rm-4",
      topic: "Exploratory Data Analysis & Business Intelligence (Power BI & Excel)",
      category: "Data Analysis",
      status: "Completed",
      description: "Created interactive business dashboards, casualty analysis reports, and correlation heatmaps with Seaborn & Power BI.",
      keyConcepts: ["Power BI Dashboards", "Excel Data Analysis", "Matplotlib & Seaborn", "EDA Heatmaps"],
      completedDate: "2025"
    },
    {
      id: "rm-5",
      topic: "Supervised ML: Linear & Logistic Regression",
      category: "Supervised ML",
      status: "Completed",
      description: "Building predictive regression models and classification algorithms using Scikit-Learn.",
      keyConcepts: ["Linear Regression", "Logistic Regression", "Confusion Matrix", "Scikit-Learn"],
      completedDate: "2025"
    },
    {
      id: "rm-6",
      topic: "Decision Trees, Random Forests & Ensemble Learning",
      category: "Ensembles",
      status: "In Progress",
      description: "Currently mastering Decision Tree splitting (Gini Impurity & Entropy), Voting, Bagging, Boosting, Stacking, and Random Forest.",
      keyConcepts: ["Gini Impurity", "Information Gain", "Random Forest", "Voting, Bagging, Boosting, Stacking"],
      completedDate: "2026"
    },
    {
      id: "rm-7",
      topic: "Unsupervised Learning, PCA & Clustering",
      category: "Advanced Roadmap",
      status: "Upcoming Roadmap",
      description: "Planned roadmap to explore K-Means clustering, hierarchical clustering, and PCA dimensionality reduction.",
      keyConcepts: ["Unsupervised Learning", "PCA", "Clustering", "Dimensionality Reduction"]
    },
    {
      id: "rm-8",
      topic: "Natural Language Processing (NLP)",
      category: "Advanced Roadmap",
      status: "Upcoming Roadmap",
      description: "Planned roadmap for text vectorization, sentiment mining, and NLP language models.",
      keyConcepts: ["Text Preprocessing", "TF-IDF Vectorization", "NLP Fundamentals", "Tokenization"]
    },
    {
      id: "rm-9",
      topic: "Deep Learning (TensorFlow & PyTorch)",
      category: "Advanced Roadmap",
      status: "Upcoming Roadmap",
      description: "Future roadmap: neural network architectures, PyTorch, TensorFlow, and deep learning models.",
      keyConcepts: ["Neural Networks", "TensorFlow", "PyTorch", "Deep Learning Architectures"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Credit Card Fraud Analysis (EDA)",
      category: "Data Analytics & EDA",
      problemStatement: "Financial transactions contain rare fraudulent activities requiring early detection amidst extreme class imbalance.",
      dataset: "Credit Card Transaction Dataset",
      datasetLink: "https://github.com/pranjali2006/credit_card_fraud_detection",
      businessObjective: "Perform thorough exploratory data analysis, transaction profiling, and feature correlation to uncover fraud patterns.",
      techStack: ["Python", "Jupyter Notebook", "Pandas", "Matplotlib", "Seaborn"],
      mlAlgorithm: "Exploratory Data Analysis & Statistical Profiling",
      metrics: [
        { label: "Domain", value: "Financial EDA" },
        { label: "Tech", value: "Pandas & Seaborn" },
        { label: "Status", value: "Completed" }
      ],
      myContribution: "Cleaned transaction logs, conducted exploratory data analysis, handled class imbalance analysis, and built feature visualizations.",
      challenges: [
        "Addressing extreme class imbalance where normal transactions heavily outweigh fraudulent cases.",
        "Selecting appropriate visualization angles for anonymized features."
      ],
      keyLearnings: [
        "Data distribution analysis reveals subtle transaction anomalies.",
        "Feature scaling and outlier filtering improve clarity during EDA."
      ],
      futureImprovements: [
        "Build predictive machine learning models using SMOTE oversampling and Random Forest ensembles."
      ],
      githubUrl: "https://github.com/pranjali2006/credit_card_fraud_detection",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
      featured: true
    },
    {
      id: "proj-2",
      title: "Student Depression Analysis (EDA)",
      category: "Data Analytics & EDA",
      problemStatement: "Investigating academic pressure, sleep duration, financial stress, and lifestyle factors correlated with student depression.",
      dataset: "Student Mental Health & Behavioral Survey Dataset",
      datasetLink: "https://github.com/pranjali2006/student_depression_analysis",
      businessObjective: "Uncover key risk factors influencing student well-being through bivariate and multivariate exploratory data analysis.",
      techStack: ["Python", "Jupyter Notebook", "Pandas", "Matplotlib", "Seaborn"],
      mlAlgorithm: "Exploratory Data Analysis & Feature Correlation",
      metrics: [
        { label: "Domain", value: "Student Health EDA" },
        { label: "Insights", value: "Multivariate Stats" },
        { label: "Status", value: "Completed" }
      ],
      myContribution: "Conducted bivariate and multivariate analysis, generated distribution plots, and extracted key behavioral correlation insights.",
      challenges: [
        "Encoding ordinal survey responses (e.g. stress ratings) for statistical correlation computation."
      ],
      keyLearnings: [
        "Study satisfaction and sleep duration show strong negative correlation with reported depression levels.",
        "Seaborn pairplots accelerate multivariate relationship exploration."
      ],
      futureImprovements: [
        "Build a machine learning classifier to predict high-risk student stress profiles."
      ],
      githubUrl: "https://github.com/pranjali2006/student_depression_analysis",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
      featured: true
    },
    {
      id: "proj-3",
      title: "Road Accident Analysis (EDA + Power BI)",
      category: "Data Analytics & EDA",
      problemStatement: "Analyzing traffic collision patterns, severe crash locations, and time-of-day risks to recommend road safety measures.",
      dataset: "Road Traffic Casualty & Accident Dataset",
      datasetLink: "https://github.com/pranjali2006/road_accident_analysis",
      businessObjective: "Create an executive Power BI dashboard visualizing collision hot spots, weather impact, and casualty severity metrics.",
      techStack: ["Python", "Excel", "Power BI", "Pandas", "SQL"],
      mlAlgorithm: "Exploratory Data Analysis & Business Intelligence",
      metrics: [
        { label: "Tool", value: "Power BI & Excel" },
        { label: "Domain", value: "Data Analytics" },
        { label: "Status", value: "Completed" }
      ],
      myContribution: "Performed data cleaning in Python/Excel, created DAX measures, and designed interactive Power BI dashboard views.",
      challenges: [
        "Aggregating casualty logs into a unified relational model in Power BI."
      ],
      keyLearnings: [
        "DAX measures enable dynamic KPI filtering across urban vs rural accident categories.",
        "Visual storytelling translates raw casualty data into actionable safety insights."
      ],
      futureImprovements: [
        "Integrate geospatial mapping visualizations for accident pinpointing."
      ],
      githubUrl: "https://github.com/pranjali2006/road_accident_analysis",
      image: "https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&q=80&w=800",
      featured: true
    },
    {
      id: "proj-4",
      title: "Temperature Analysis using NumPy",
      category: "Python & Math",
      problemStatement: "Analyzing daily weather temperature matrices to compute monthly averages, anomaly thresholds, and extreme weather spikes.",
      dataset: "Daily Regional Temperature Data",
      datasetLink: "https://github.com/pranjali2006/daily-temperature-analyzer",
      businessObjective: "Demonstrate pure NumPy array indexing, boolean masking, and vectorized matrix math without slow Python loops.",
      techStack: ["Python", "NumPy", "Matplotlib"],
      mlAlgorithm: "Vectorized Scientific Computing & Statistical Aggregations",
      metrics: [
        { label: "Core", value: "NumPy Vectorization" },
        { label: "Speedup", value: "Loopless Math" },
        { label: "Status", value: "Completed" }
      ],
      myContribution: "Designed NumPy array processing pipeline, computed rolling statistics, and plotted temperature trend graphs.",
      challenges: [
        "Manipulating 2D temperature matrices using array slicing and broadcasting rules."
      ],
      keyLearnings: [
        "NumPy boolean masking is orders of magnitude faster than standard Python loops.",
        "Understanding array shapes and memory layout is fundamental for scalable data science."
      ],
      futureImprovements: [
        "Incorporate time series forecasting models for future temperature trends."
      ],
      githubUrl: "https://github.com/pranjali2006/daily-temperature-analyzer",
      image: "https://images.unsplash.com/photo-1504386106331-3e4e71712b38?auto=format&fit=crop&q=80&w=800",
      featured: false
    },
    {
      id: "proj-5",
      title: "Heart Disease Prediction (End-to-End ML)",
      category: "Machine Learning",
      problemStatement: "Predicting the likelihood of cardiovascular disease based on clinical patient health indicators.",
      dataset: "Heart Disease Health Indicator Dataset (14 medical features)",
      datasetLink: "https://github.com/pranjali2006/heart_disease_prediction_ml",
      businessObjective: "Build a reliable machine learning classification pipeline to assist in early cardiovascular risk assessment.",
      techStack: ["Python", "Jupyter Notebook", "Pandas", "Scikit-Learn", "Matplotlib"],
      mlAlgorithm: "Logistic Regression & Decision Tree Classifier",
      metrics: [
        { label: "Pipeline", value: "End-to-End ML" },
        { label: "Model", value: "LogReg & Decision Trees" },
        { label: "Status", value: "Completed" }
      ],
      myContribution: "Engineered feature preprocessing pipeline, trained classification models, evaluated confusion matrices, and documented workflow.",
      challenges: [
        "Handling missing clinical attributes and identifying collinear medical metrics."
      ],
      keyLearnings: [
        "Feature correlation heatmaps highlight key predictors like cholesterol and max heart rate.",
        "Pruning tree depth helps control model overfitting."
      ],
      futureImprovements: [
        "Deploy model as an interactive web app for real-time risk assessment."
      ],
      githubUrl: "https://github.com/pranjali2006/heart_disease_prediction_ml",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
      featured: true
    },
    {
      id: "proj-6",
      title: "Email Spam Detection (End-to-End ML)",
      category: "Machine Learning",
      problemStatement: "Automatically classifying incoming email messages as Spam or Ham to reduce phishing and clutter.",
      dataset: "SMS & Email Spam Text Dataset",
      datasetLink: "https://github.com/pranjali2006/machine_learning_algorithms",
      businessObjective: "Extract text features and train NLP classification models for accurate spam filtering.",
      techStack: ["Python", "Scikit-Learn", "TF-IDF Vectorizer", "Jupyter Notebook"],
      mlAlgorithm: "Naive Bayes & Logistic Regression",
      metrics: [
        { label: "Domain", value: "NLP Text Mining" },
        { label: "Vectorization", value: "TF-IDF" },
        { label: "Status", value: "Completed" }
      ],
      myContribution: "Implemented text cleaning, stop-word removal, TF-IDF vectorization, and model performance comparisons.",
      challenges: [
        "Tokenizing text messages and filtering noise characters efficiently."
      ],
      keyLearnings: [
        "TF-IDF feature extraction effectively down-weights common English stop words.",
        "Naive Bayes performs exceptionally fast for sparse text data."
      ],
      futureImprovements: [
        "Deploy model endpoint for real-time email spam detection."
      ],
      githubUrl: "https://github.com/pranjali2006/machine_learning_algorithms",
      image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&q=80&w=800",
      featured: false
    }
  ],
  researchPapers: [
    {
      id: "paper-1",
      title: "Decision Tree Research Paper Study (CART Foundations)",
      authors: "Leo Breiman, Jerome Friedman, Richard Olshen, Charles Stone",
      publicationYear: "Classic ML Algorithmic Literature",
      journalOrConf: "Decision Tree Induction & Partitioning Study",
      status: "Completed Study & Summarized",
      problemAddressed: "Understanding recursive binary partitioning, split selection criteria (Gini Impurity, Information Gain), and preventing tree overfitting.",
      coreIdea: "Selecting optimal feature split points using mathematical criteria like Gini Impurity and Shannon Entropy.",
      keyContributions: [
        "Analyzed Gini Impurity formula: 1 - sum(p_i^2) for binary and multi-class splits.",
        "Studied Information Gain via Shannon Entropy: -sum(p_i * log2(p_i)).",
        "Prepared detailed technical blog summary (publication pending)."
      ],
      myUnderstanding: "Decision trees construct orthogonal decision boundaries. Studying split criteria makes ensemble learning algorithms like Random Forests and Gradient Boosting intuitive.",
      implementationNotes: "Writing custom Python decision node functions and testing split selection on classification datasets.",
      codeRepoUrl: "https://github.com/pranjali2006/decision-tree-paper-review",
      relatedBlogUrl: "#blogs",
      lessonsLearned: "First-principles understanding of tree splits makes random forests and ensemble methods transparent."
    }
  ],
  blogs: [
    {
      id: "blog-1",
      title: "Understanding Decision Tree Induction & Splitting Criteria",
      summary: "A comprehensive technical breakdown of decision tree induction, Gini Impurity formulas, Entropy calculations, and feature partitioning prepared from research paper study.",
      category: "Machine Learning",
      readTime: "Prepared",
      publishDate: "Publication Pending",
      tags: ["Decision Trees", "Machine Learning", "Research", "Python"],
      coverImage: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=800",
      content: "This technical article was prepared while dissecting the Decision Tree induction research paper. It covers Gini Impurity equations, Information Gain, decision node splits, and Python implementation notes.",
      comingSoon: true
    }
  ],
  experiences: [
    {
      id: "exp-1",
      role: "Data Analyst & Junior ML Data Scientist Intern (Taluka Head Data Analyst)",
      organization: "DASP Digital Pvt. Ltd.",
      location: "Pune, Maharashtra",
      period: "Current Role",
      type: "Internship",
      responsibilities: [
        "Serving as Taluka Head Data Analyst managing regional data analytics reporting and KPI metrics.",
        "Cleaning transactional datasets, performing exploratory data analysis, and building visual dashboards.",
        "Collaborating with data science teams on analytical workflows and machine learning data pipelines."
      ],
      technologies: ["Data Analytics", "Machine Learning", "Python", "SQL", "Excel", "Data Cleaning"],
      achievements: [
        "Active internship serving as Taluka Head Data Analyst managing data analytics projects."
      ]
    },
    {
      id: "exp-2",
      role: "AI Development Intern",
      organization: "Gadget Dash",
      location: "India",
      period: "Jan 2026 – Feb 2026",
      type: "Internship",
      responsibilities: [
        "Explored artificial intelligence modules and machine learning script development.",
        "Assisted in preprocessing user interaction data and evaluating AI model features.",
        "Documented code modules and collaborated on technical tasks."
      ],
      technologies: ["AI Fundamentals", "Python", "Data Preprocessing", "Git"],
      achievements: [
        "Earned Internship Completion Certificate for AI development contribution."
      ]
    },
    {
      id: "exp-3",
      role: "AI & Data Science Trainee",
      organization: "AI & Data Science Training Program",
      location: "Pune, India",
      period: "Sep 2025 – Nov 2025",
      type: "Training Program",
      responsibilities: [
        "Completed structured training covering machine learning foundations, statistical analysis, and model building.",
        "Built hands-on Python projects implementing linear regression, logistic regression, and EDA workflows."
      ],
      technologies: ["Python", "Machine Learning", "Scikit-Learn", "EDA", "Statistics"],
      achievements: [
        "Earned Training Program Certificate with practical project evaluations."
      ]
    },
    {
      id: "exp-4",
      role: "Junior Data Analyst Intern",
      organization: "Affinity Automation",
      location: "India",
      period: "Jun 2025 – Jul 2025",
      type: "Internship",
      responsibilities: [
        "Assisted in exploratory data analysis and data entry verification.",
        "Created basic visual reports and summary charts using Excel and Python.",
        "Learned industry data hygiene and reporting best practices."
      ],
      technologies: ["Data Analysis", "Excel", "Python", "Data Visualization"],
      achievements: [
        "Awarded Internship Completion Certificate for diligent data analysis support."
      ]
    }
  ],
  certifications: [
    {
      id: "cert-1",
      name: "Python Certificate",
      provider: "GeeksforGeeks",
      issueDate: "2025",
      credentialUrl: "https://github.com/pranjali2006/pranjali2006",
      credentialId: "GFG-PYTHON",
      category: "Programming"
    },
    {
      id: "cert-2",
      name: "Cisco Cybersecurity Essentials",
      provider: "Cisco Networking Academy",
      issueDate: "2025",
      credentialUrl: "https://github.com/pranjali2006/pranjali2006",
      credentialId: "CISCO-CS",
      category: "IT & Security"
    },
    {
      id: "cert-3",
      name: "Internship Completion Certificate - Data Analyst & Junior ML Data Scientist",
      provider: "DASP Digital Pvt. Ltd.",
      issueDate: "2026",
      credentialUrl: "https://github.com/pranjali2006/pranjali2006",
      credentialId: "DASP-INT-2026",
      category: "Data Science"
    },
    {
      id: "cert-4",
      name: "Internship Completion Certificate - AI Development",
      provider: "Gadget Dash",
      issueDate: "Feb 2026",
      credentialUrl: "https://github.com/pranjali2006/pranjali2006",
      credentialId: "GD-AI-2026",
      category: "AI Development"
    },
    {
      id: "cert-5",
      name: "AI & Data Science Training Program Certificate",
      provider: "AI & Data Science Training Program",
      issueDate: "Nov 2025",
      credentialUrl: "https://github.com/pranjali2006/pranjali2006",
      credentialId: "AIDS-2025",
      category: "AI & Data Science"
    },
    {
      id: "cert-6",
      name: "Internship Completion Certificate - Junior Data Analyst",
      provider: "Affinity Automation",
      issueDate: "Jul 2025",
      credentialUrl: "https://github.com/pranjali2006/pranjali2006",
      credentialId: "AA-INT-2025",
      category: "Data Analytics"
    },
    {
      id: "cert-7",
      name: "Hackathon Participation Certificate",
      provider: "Academic Hackathon Event",
      issueDate: "2025",
      credentialUrl: "https://github.com/pranjali2006/pranjali2006",
      credentialId: "HACK-2025",
      category: "Hackathon"
    }
  ],
  extracurriculars: [
    {
      id: "extra-1",
      title: "Bharatanatyam Classical Dancer",
      category: "Dance",
      description: "3 examinations completed in classical Indian Bharatanatyam dance demonstrating discipline, rhythm, cultural heritage, and artistic poise.",
      iconName: "Sparkles"
    },
    {
      id: "extra-2",
      title: "Karate Player",
      category: "Martial Arts",
      description: "Karate belts completed in martial arts practice, instilling physical endurance, tactical agility, mental focus, and self-discipline.",
      iconName: "Shield"
    },
    {
      id: "extra-3",
      title: "Professional Resin Artist",
      category: "Art & Craft",
      description: "Professional Resin Artist creating custom resin artwork, fine color blending, precision molding, and composition.",
      iconName: "Palette"
    },
    {
      id: "extra-4",
      title: "Harmonium Player",
      category: "Music",
      description: "Harmonium examination completed in classical musical performance, developing auditory harmony, scale recognition, and cognitive focus.",
      iconName: "Music"
    }
  ],
  githubStats: {
    username: "pranjali2006",
    repoCount: 12,
    starsCount: 1,
    followersCount: 0,
    topLanguages: [
      { name: "Jupyter Notebook", percentage: 65, color: "#DA5B0B" },
      { name: "Python", percentage: 25, color: "#3572A5" },
      { name: "SQL & PHP", percentage: 10, color: "#e34c26" }
    ],
    repositories: [
      {
        name: "credit_card_fraud_detection",
        description: "Credit Card Fraud Analysis (EDA) notebook detailing transaction profiling & imbalanced feature distributions.",
        url: "https://github.com/pranjali2006/credit_card_fraud_detection",
        language: "Jupyter Notebook",
        updated: "Mar 2026"
      },
      {
        name: "student_depression_analysis",
        description: "Student Depression Analysis (EDA) investigating academic pressure, sleep, and lifestyle factors.",
        url: "https://github.com/pranjali2006/student_depression_analysis",
        language: "Jupyter Notebook",
        updated: "May 2026"
      },
      {
        name: "road_accident_analysis",
        description: "Road accident data analysis using Python, SQL & Power BI dashboards.",
        url: "https://github.com/pranjali2006/road_accident_analysis",
        language: "Jupyter Notebook",
        updated: "Mar 2026"
      },
      {
        name: "daily-temperature-analyzer",
        description: "NumPy based Python project to analyze daily temperature data using loopless matrix math.",
        url: "https://github.com/pranjali2006/daily-temperature-analyzer",
        language: "Jupyter Notebook",
        updated: "Dec 2025"
      },
      {
        name: "heart_disease_prediction_ml",
        description: "End-to-End machine learning predictive pipeline for cardiovascular disease risk classification.",
        url: "https://github.com/pranjali2006/heart_disease_prediction_ml",
        language: "Jupyter Notebook",
        updated: "May 2026"
      },
      {
        name: "machine_learning_algorithms",
        description: "Implementations of core ML algorithms, classification models, and email spam filtering.",
        url: "https://github.com/pranjali2006/machine_learning_algorithms",
        language: "Jupyter Notebook",
        updated: "Aug 2026"
      },
      {
        name: "decision-tree-paper-review",
        description: "Decision Tree Induction research paper analysis, Gini Impurity formulas, and split criteria breakdown.",
        url: "https://github.com/pranjali2006/decision-tree-paper-review",
        language: "Jupyter Notebook",
        updated: "Aug 2026"
      },
      {
        name: "ML_preprocessing_and_feature_engineering",
        description: "Data cleaning and feature engineering techniques for machine learning.",
        url: "https://github.com/pranjali2006/ML_preprocessing_and_feature_engineering",
        language: "Jupyter Notebook",
        updated: "May 2026"
      }
    ]
  }
};
