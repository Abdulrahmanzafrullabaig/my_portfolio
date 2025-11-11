export const portfolioData = {
  name: "Abdul Rahman Zafrulla Baig",
  title: "Aspiring AI/ML Engineer",
  subtitle: "Healthcare AI & Medical Imaging",
  dateOfBirth: "26/11/2004",
  location: "Mysore, India",
  phone: "+91 9731303697",
  email: "abdulrahmanzafrullabaig@gmail.com",
  github: "https://github.com/Abdulrahmanzafrullabaig",
  linkedin: "https://www.linkedin.com/in/abdul-rahman-zafrulla-baig/",
  
  summary: "Motivated and detail-oriented AI/ML Engineer with hands-on experience in medical imaging, computer vision, and explainable AI. Proven ability to design and deploy deep learning models for healthcare applications including diabetic retinopathy detection, OCR, and signature verification. Proficient in Python, PyTorch, OpenCV, and neural networks. Seeking internships or entry-level roles to drive innovation in AI-powered healthcare solutions.",
  
  education: {
    degree: "B.E. in Computer Science (AI Specialization)",
    institution: "Maharaja Institute of Technology, Mysore",
    duration: "Oct 2022 – Jun 2026",
    coursework: ["Deep Learning", "Neural Networks", "Medical Imaging", "Computer Vision"],
    projects: ["AI-based diagnostics", "Image classification", "OCR systems", "Model interpretability"]
  },
  
  technicalSkills: {
    languages: ["Python", "JavaScript", "HTML", "CSS"],
    frameworks: ["PyTorch"],
    libraries: ["OpenCV", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Grad-CAM"],
    domains: ["Computer Vision", "Explainable AI (XAI)", "Optical Character Recognition (OCR)", "Neural Networks", "Medical Imaging"],
    webTech: ["HTML", "CSS"],
    softSkills: ["Problem Solving", "Team Collaboration", "Technical Communication", "Agile Development"]
  },
  
  projects: [
    {
      id: 1,
      title: "Diabetic Retinopathy Detection with Explainable AI",
      tech: "Python, PyTorch, Grad-CAM",
      colorClass: "bg-vibrant-purple",
      points: [
        "Designed and trained ensemble deep learning models (EfficientNet, ResNet, VGG, MobileNet) for automated diagnosis of diabetic retinopathy",
        "Integrated Grad-CAM for model interpretability, enabling clinicians to visualize regions influencing predictions",
        "Achieved high diagnostic accuracy (>90%) on benchmark datasets (e.g., APTOS, Messidor-2)"
      ]
    },
    {
      id: 2,
      title: "Signature Verification using Siamese Networks",
      tech: "PyTorch, OpenCV, Contrastive Loss",
      colorClass: "bg-vibrant-blue",
      points: [
        "Built a Siamese neural network for one-shot signature authentication using contrastive loss",
        "Implemented preprocessing and feature extraction pipelines to handle handwriting variations",
        "Achieved robust verification performance across forged and genuine signature pairs"
      ]
    },
    {
      id: 3,
      title: "OCR System for Document Analysis",
      tech: "Python, OpenCV, Tesseract",
      colorClass: "bg-vibrant-coral",
      points: [
        "Engineered end-to-end OCR pipeline for extracting text from scanned documents and forms",
        "Applied image preprocessing (binarization, noise removal, skew correction) to enhance recognition accuracy",
        "Optimized system for diverse document layouts and fonts, achieving >95% character-level accuracy"
      ]
    }
  ],
  
  languages: [
    { name: "English", proficiency: "Professional" },
    { name: "Hindi", proficiency: "Fluent" },
    { name: "Kannada", proficiency: "Native" },
    { name: "Urdu", proficiency: "Conversational" }
  ]
};
