// ============================================================
// PORTFOLIO DATA — Single source of truth.
// Edit anything here and the UI will update automatically.
// ============================================================

import type { IconType } from "react-icons";

import {
  SiPython,
  SiMysql,
  SiGit,
  SiGithub,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiTensorflow,
  SiKeras,
  SiLangchain,
  // RiOpenaiFill ,
  SiHuggingface,
  SiDocker,
  SiFastapi,
  SiStreamlit,
  SiRender,
  SiVercel,
  SiGithubactions,
  // SiVisualstudiocode,
  SiJupyter,
  SiGooglecolab,
  SiPostman,
} from "react-icons/si";

import { RiOpenaiFill } from "react-icons/ri";
import { VscVscode } from "react-icons/vsc";

import {
  FaChartBar,
  FaBrain,
  FaRobot,
} from "react-icons/fa";

import { TbVector } from "react-icons/tb";

export const personal = {
  name: "HK",
  fullName: "Harshil Kareliya",
  title: "AI Engineer",
  subtitle:
    "I build AI-powered applications using Machine Learning, Deep Learning, LLMs, and Generative AI.",
  location: "Gujarat, India",
  email: "kareliyaharshil2111@gmail.com",
  github: "https://github.com/harshilkareliya",
  linkedin: "https://www.linkedin.com/in/harshil-kareliya-b36a2b294/",
  resumeUrl: "/Harshil_Kareliya_Resume.pdf",
  roles: ["AI Enthusiast", "ML Developer"],
};

export const stats = [
  { value: "10+", label: "Projects" },
  { value: "5+", label: "Certificates" },
  { value: "15+", label: "Repositories" },
  { value: "30+", label: "Technologies" },
];

export const interests = [
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "NLP",
  "Generative AI",
  "LLMs",
  "RAG",
  "AI Automation",
];

export type Skill = { name: string; icon: IconType };
export type SkillCategory = { category: string; accent: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming",
    accent: "from-sky-400 to-blue-500",
    skills: [
      { name: "Python", icon: SiPython },
      { name: "SQL", icon: SiMysql },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
    ],
  },
  {
    category: "Data Science",
    accent: "from-cyan-400 to-teal-500",
    skills: [
      { name: "NumPy", icon: SiNumpy },
      { name: "Pandas", icon: SiPandas },
      { name: "Data Analysis", icon: FaChartBar },
      { name: "Data Visualization", icon: FaChartBar },
      { name: "Feature Engineering", icon: FaBrain },
    ],
  },
  {
    category: "Machine Learning",
    accent: "from-indigo-400 to-violet-500",
    skills: [
      { name: "Scikit-Learn", icon: SiScikitlearn },
      { name: "XGBoost", icon: FaBrain },
      { name: "Preprocessing Pipeline", icon: FaRobot },
      { name: "Predictive Models", icon: FaBrain },
    ],
  },
  {
    category: "Deep Learning",
    accent: "from-violet-400 to-fuchsia-500",
    skills: [
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "Keras", icon: SiKeras },
      { name: "ANN", icon: FaBrain },
      { name: "CNN", icon: FaRobot },
    ],
  },
  {
    category: "Generative AI",
    accent: "from-fuchsia-400 to-pink-500",
    skills: [
      { name: "LangChain", icon: SiLangchain },
      { name: "OpenAI API", icon: RiOpenaiFill },
      { name: "RAG", icon: TbVector },
      { name: "Embeddings", icon: TbVector },
      { name: "Vector DBs", icon: TbVector },
      { name: "HuggingFace", icon: SiHuggingface },
    ],
  },
  {
    category: "Deployment",
    accent: "from-blue-400 to-cyan-500",
    skills: [
      { name: "FastAPI", icon: SiFastapi },
      { name: "Docker", icon: SiDocker },
      { name: "Streamlit", icon: SiStreamlit },
      { name: "Render", icon: SiRender },
      { name: "Vercel", icon: SiVercel },
      { name: "GitHub Pages", icon: SiGithubactions },
    ],
  },
  {
    category: "Automation",
    accent: "from-amber-400 to-orange-500",
    skills: [
      { name: "CI/CD Pipeline", icon: SiGithubactions },
      { name: "GitHub Actions", icon: SiGithubactions },
    ],
  },
  {
    category: "Other Tools",
    accent: "from-green-400 to-lime-500",
    skills: [
      { name: "VS Code", icon: VscVscode },
      { name: "Jupyter Notebook", icon: SiJupyter },
      { name: "Google Colab", icon: SiGooglecolab },
      { name: "Postman", icon: SiPostman },
    ],
  },
];


export type Project = {
  title: string;
  description: string;
  tech: string[];
  image: string;
  github: string;
  demo: string;
};

export const projects: Project[] = [
  {
    title: "QA Chatbot using RAG",
    description:
      "Conversational interface over PDFs,Docs,Txt using retrieval-augmented generation with vector search and citations.",
    tech: ["LangChain", "FAISS", "Gemini", "HuggingFace"],
    image:
      "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/harshilkareliya/qa_chatbot",
    demo: "https://example.com",
  },
  // {
  //   title: "House Price Prediction",
  //   description:
  //     "Gradient-boosted regression model with feature engineering pipeline and SHAP-based explainability.",
  //   tech: ["XGBoost", "Pandas", "Scikit-Learn"],
  //   image:
  //     "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1200&q=80",
  //   github: "https://github.com/harshilkareliya",
  //   demo: "https://example.com",
  // },
  // {
  //   title: "Image Classification",
  //   description:
  //     "CNN trained on a custom dataset achieving 96% accuracy, served via FastAPI with a Streamlit demo.",
  //   tech: ["TensorFlow", "Keras", "Streamlit"],
  //   image:
  //     "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
  //   github: "https://github.com/harshilkareliya",
  //   demo: "https://example.com",
  // },
];

export type TimelineItem = { year: string; title: string; description: string };

export const timeline: TimelineItem[] = [
  { year: "2022", title: "Started Python", description: "Began my journey with Python, scripting, and problem solving." },
  { year: "2023", title: "Learned Data Science", description: "Mastered NumPy, Pandas, Matplotlib, and statistical analysis." },
  { year: "2023", title: "Completed Machine Learning", description: "Built end-to-end ML pipelines with Scikit-Learn and XGBoost." },
  { year: "2024", title: "Completed Deep Learning", description: "Trained CNNs, RNNs, and Transformers with TensorFlow and PyTorch." },
  { year: "2024", title: "Learned LLMs", description: "Worked with OpenAI, HuggingFace, LangChain, and RAG architectures." },
  { year: "2025", title: "Built AI Projects", description: "Shipped 20+ AI applications spanning NLP, CV, and Generative AI." },
  { year: "2025", title: "AI Engineering Program", description: "Completed an intensive AI engineering program with distinction." },
];

export type Certificate = { title: string; issuer: string; image: string };

export const certificates: Certificate[] = [
  { title: "AI Engineering", issuer: "Professional Program", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80" },
  { title: "Python", issuer: "Certified Developer", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80" },
  { title: "Machine Learning", issuer: "Specialization", image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80" },
  { title: "Deep Learning", issuer: "Specialization", image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80" },
  { title: "Generative AI", issuer: "Advanced Track", image: "https://images.unsplash.com/photo-1684369175809-f9642140a1bf?auto=format&fit=crop&w=1200&q=80" },
];

export const githubStats = {
  username: "harshilkareliya",
  totalCommits: 1240,
  totalRepos: 18,
  totalStars: 64,
  followers: 42,
  topLanguages: [
    { name: "Python", percent: 62, color: "#3b82f6" },
    { name: "TypeScript", percent: 14, color: "#06b6d4" },
    { name: "Jupyter", percent: 12, color: "#a855f7" },
    { name: "JavaScript", percent: 8, color: "#facc15" },
    { name: "Other", percent: 4, color: "#64748b" },
  ],
  activity: [12, 18, 9, 22, 31, 24, 17, 28, 35, 30, 26, 33],
};

export const achievements = [
  { value: 10, suffix: "+", label: "AI Projects" },
  { value: 1000, suffix: "+", label: "Commits" },
  { value: 5, suffix: "+", label: "Certificates" },
  { value: 1, suffix: "", label: "Open Source Contributor" },
];

export const testimonials = [
  {
    name: "Aarav Mehta",
    role: "Senior ML Engineer",
    quote:
      "HK ships AI features end-to-end with the polish of a senior engineer. His RAG pipelines are production-grade.",
  },
  {
    name: "Sofia Lindqvist",
    role: "Product Lead, AI",
    quote:
      "Rare combination of strong ML intuition and clean engineering. Delivered a chatbot in a week that scaled to thousands.",
  },
  {
    name: "Daniel Park",
    role: "CTO, Startup",
    quote:
      "Thoughtful, fast, and obsessed with quality. HK is the kind of AI engineer every team wants on day one.",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certificates" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];

// ============================================================
// EmailJS configuration — replace with your own values.
// Sign up at https://www.emailjs.com/
// ============================================================
export const emailjsConfig = {
  serviceId: "YOUR_SERVICE_ID",
  templateId: "YOUR_TEMPLATE_ID",
  publicKey: "YOUR_PUBLIC_KEY",
};
