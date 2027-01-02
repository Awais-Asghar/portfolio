/**
 * Single source of truth for everything about Awais that is not a project.
 * Consumed by the home page sections, the resume page, SEO metadata and the
 * chatbot system prompt (src/data/chat-knowledge.ts).
 */

export const profile = {
  name: "Awais Asghar",
  firstName: "Awais",
  headline: "AI engineer working on ML, LLMs and AI agents",
  /** What search engines and link previews show. The hero renders `headline` with its own accent styling. */
  seoTitle: "Awais Asghar - AI Engineer",
  seoDescription:
    "AI Engineer working on machine learning, deep learning, computer vision, LLMs and AI agents, from research models to FPGA and edge deployment. NUST 2026.",
  tagline:
    "Machine learning, deep learning, LLM apps and agents, from research models to systems that run on real hardware.",
  location: "Islamabad, Pakistan",
  recentLocation: "Victoria, BC, Canada (Mitacs Globalink, June to October 2026)",
  email: "awaisasghara786@gmail.com",
  links: {
    github: "https://github.com/Awais-Asghar",
    linkedin: "https://www.linkedin.com/in/awais--asghar",
    email: "mailto:awaisasghara786@gmail.com",
  },
  avatar: "/images/avatar.jpg",
  resumes: [
    {
      id: "ai",
      label: "AI / ML Engineer resume",
      file: "/resume/Awais_Asghar_AI_Engineer.pdf",
      note: "Machine learning, computer vision and LLM work. Best for AI and research roles.",
    },
    {
      id: "embedded",
      label: "Embedded Systems resume",
      file: "/resume/Awais_Asghar_Embedded_Systems.pdf",
      note: "Microcontrollers, sensors, control and firmware. Best for embedded and IoT roles.",
    },
    {
      id: "hardware",
      label: "FPGA / Hardware resume",
      file: "/resume/Awais_Asghar_Hardware.pdf",
      note: "SystemVerilog, RISC-V and accelerators. Best for FPGA and chip design roles.",
    },
  ],
  openTo: [
    "AI / ML engineering roles",
    "Research positions in ML, computer vision or edge AI",
    "Graduate study (MS / PhD) in machine learning or hardware acceleration",
    "Remote work or relocation, including Canada",
  ],
  about: {
    lead: "I am an electrical engineer from NUST, working on machine learning, computer vision and LLM applications. Because I also design digital hardware and write firmware, I think about memory, speed and cost while I am still choosing the model.",
    parts: [
      {
        label: "Research",
        text: "At the National Research Council of Canada, I built a PyTorch system that finds faint objects beyond Neptune by their slow movement between telescope images. On planted test objects, 98.5% of what it reported was correct.",
      },
      {
        label: "Hardware",
        text: "For my final year project, my team cut a driving-scene U-Net from 8.66M to 0.54M parameters and built a SystemVerilog accelerator prototype for it on a Zynq FPGA. I have also designed RISC-V processors and built embedded systems with Arduino, ATmega328P and Jetson.",
      },
      {
        label: "Products",
        text: "I founded CashFlow, a money tracker that reads receipts. I have also built SureSend, which holds a risky PayPal payment until someone you trust confirms it, and a tool that turns lecture slides into exam papers.",
      },
    ],
  },
  interests: [
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Generative AI",
    "LLMs & RAG",
    "Agentic AI",
    "Edge AI & FPGA acceleration",
    "Embedded System Design",
    "Data Science",
  ],
  education: [
    {
      school: "National University of Sciences & Technology (NUST)",
      degree: "BE Electrical Engineering",
      location: "Islamabad, Pakistan",
      period: "Sept 2022 - June 2026",
      details: [
        "CGPA 3.63 / 4.0, specialization GPA 3.94 / 4.0",
        "NUST SEECS Merit Scholarship for academic performance, 2024-2026",
        "Dean's Honor List four times, 2024-2026",
        "Prime Minister Youth Laptop Scheme (2025), a merit award received by only 12 out of 180 students",
        "Registered Engineer with the Pakistan Engineering Council",
        "Senior design thesis: ML-based hardware accelerator for real-time image segmentation on FPGA",
      ],
      docs: [
        { label: "Degree", url: "https://drive.google.com/file/d/1QUf9-kVhXMMDFkz2crAxtr70eEqo5_KD/view" },
        { label: "Transcript", url: "https://drive.google.com/file/d/1ZjWtIibjhEj63qYROHHc-FJQbRnBerab/view" },
      ],
    },
    {
      school: "City College of Science and Commerce, Multan",
      degree: "Intermediate (F.Sc.), Engineering Group",
      location: "Multan, Pakistan",
      period: "2020 - 2022",
      details: [
        "1064 / 1100 marks, grade A+",
        "3rd place in BISE Multan Pre-Engineering among 70,000+ students",
        "Intermediate Scholarship: 100% fee waiver for academic excellence",
      ],
      docs: [
        { label: "Certificate", url: "https://drive.google.com/file/d/1j8oYxGA-uWQaiSJteVZCLRrwK3pgM0NW/view" },
      ],
    },
    {
      school: "Board of Intermediate and Secondary Education (BISE) Multan",
      degree: "Matriculation, Science Group",
      location: "Multan, Pakistan",
      period: "2020",
      details: ["1063 / 1100 marks, grade A+"],
      docs: [
        { label: "Certificate", url: "https://drive.google.com/file/d/1df-BNNIY8Q8ye-ixoTGefVAzgA-tXfUF/view" },
      ],
    },
  ],
  experience: [
    {
      role: "Mitacs Globalink Research Intern",
      org: "NRC Herzberg Astronomy & Astrophysics Research Centre",
      location: "Victoria, BC, Canada",
      period: "June 2026 - Oct 2026",
      supervisor: "Dr. Sébastien Fabbro",
      bullets: [
        "Built a deep learning system in PyTorch that detects faint, icy objects in the outer solar system by spotting slow motion between telescope images taken hours apart, while stars stay fixed.",
        "Built a pipeline on data from the 29 TB CFHT CLASSY archive on the CANFAR GPU cloud platform, and trained on synthetic objects injected into real images so the model learned from known answers.",
        "Reached 98.5% precision on planted test objects: 1,000 of 1,015 reported objects matched the survey's answer key.",
        "Built a separate, fully automatic stacked search that recovers half of planted slow-moving objects to magnitude 26 on a test field (about 100 million times fainter than the faintest star visible by eye), against the survey's quoted limit of 26.25.",
      ],
      tags: ["PyTorch", "Astronomy", "CANFAR", "HDF5"],
      docs: [
        { label: "Completion certificate", url: "https://drive.google.com/file/d/16VagDWxlw2I0r-Jxf9JLty4mj5qz5dAT/view" },
        { label: "Award letter", url: "https://drive.google.com/file/d/1WQQ6U7vV2BOpOPwYLpR1c911uR_AJmAa/view" },
      ],
    },
    {
      role: "Chip Design Trainee Engineer",
      org: "NUST Chip Design Centre (NCDC)",
      location: "Islamabad, Pakistan",
      period: "Feb 2025 - May 2026",
      supervisor: "Dr. Hammad M. Cheema",
      bullets: [
        "RTL design, simulation and FPGA implementation in SystemVerilog; hands-on with RISC-V, computer architecture, Linux and C.",
        "Implemented single-cycle and 5-stage pipelined RV32I processors with hazard detection and forwarding, verified in simulation and targeting Artix-7 at 100 MHz.",
        "Designed an FPGA anti-theft car security system (RTL and simulation) with debounced sensors, a fuel-pump interlock and a siren generator module.",
        "Completed training in C/C++, digital logic design, RISC-V assembly and computer architecture, and contributed to the centre's FPGA project on an ML-based hardware accelerator for image segmentation using an encoder-decoder architecture (summer 2025 internship).",
      ],
      tags: ["SystemVerilog", "RISC-V", "Vivado", "Quartus"],
      docs: [
        { label: "Internship certificate", url: "https://drive.google.com/file/d/17EuF3Bd4ZU8XQvqHsoAaCnHCkvGCVy8-/view" },
      ],
    },
    {
      role: "Machine Learning Research Intern",
      org: "Deep Learning Lab (DLL), NUST SEECS",
      location: "Islamabad, Pakistan",
      period: "June 2024 - Aug 2024",
      supervisor: "Dr. Muhammad Jameel Nawaz",
      bullets: [
        "Completed a machine learning course covering supervised and unsupervised learning, deep neural networks, convolutional networks and image processing as part of a 12-week internship, and passed its exam.",
        "Capstone: learned the CUDA architecture and used it to train machine learning models on GPUs, tuning model performance with CUDA's parallel computing.",
      ],
      tags: ["Deep Learning", "CNNs", "CUDA"],
      docs: [
        { label: "Certificate", url: "https://drive.google.com/file/d/1686xZ2IDu_2av3IPY8WNXfyQLGANAISU/view" },
      ],
    },
    {
      role: "AI and ML Research Intern",
      org: "Murabbi & HamsanTech, NSTP",
      location: "Islamabad, Pakistan",
      period: "June 2024 - Aug 2024",
      supervisor: "Dr. Nazia Perwaiz",
      bullets: [
        "Capstone on a real healthcare problem, skin cancer detection: built a multi-model classification pipeline (XGBoost, AdaBoost, LightGBM, SVM, logistic regression) on lesion metadata, reaching 0.963 AUC with a soft-voting ensemble.",
        "Trained in and implemented a range of machine learning techniques, and took part in a Power BI workshop on data analysis and visualization.",
      ],
      tags: ["Scikit-learn", "XGBoost", "Power BI"],
      docs: [
        { label: "Certificate", url: "https://drive.google.com/file/d/1yeL4FOqfRAlLYOW_Gt-sP6P088JXYRkT/view" },
      ],
    },
    {
      role: "Assistant Trainer",
      org: "Murabbi",
      location: "Islamabad, Pakistan",
      period: "June 2024 - July 2024",
      supervisor: "Dr. Nazia Perwaiz",
      bullets: [
        "Assistant Trainer for the Murabbi STEAM Summer Camp 2024: taught and supported sessions in Math, Science, Robotics, AI, Information Security and Sports.",
        "Helped plan lessons and ran hands-on workshops and interactive sessions; received an Esteemed Trainer certificate for conducting all sessions.",
      ],
      tags: ["Teaching", "Robotics", "Mentoring"],
      docs: [
        { label: "Certificate", url: "https://drive.google.com/file/d/1_SOBdY7KokQV5xQRr9XR9CzUD_-_u3jY/view" },
        { label: "Letter", url: "https://drive.google.com/file/d/1YsoL_X1THMkGOZcsNGbmyA6A5sk0I1nS/view" },
      ],
    },
  ],
  publications: [
    {
      title: "Design of a Novel Lightweight U-Net Architecture for Efficient Semantic Segmentation",
      status: "In progress",
      note: "Based on the FPGA accelerator FYP and CARLA driving-scene segmentation work at NUST SEECS.",
    },
    {
      title: "Real-Time Fabric Defect Detection on Edge Devices Using Classical Computer Vision",
      status: "In progress",
      note: "Classical GLCM / FFT / Gabor detectors with IoU box merging, plus a lighter live camera script for a Jetson.",
    },
  ],
  leadership: [
    {
      title: "Millennium Fellow, BreatheSafe Initiative",
      org: "UN Academic Impact & Millennium Campus Network",
      detail:
        "Completed a community project on low-cost air quality monitors for dust, smoke and harmful gases, to protect vulnerable populations and push for cleaner air.",
      docs: [
        { label: "Certificate", url: "https://drive.google.com/file/d/1l0-tS35Gg2zSq--djjQ6pvWIRylC3p2x/view" },
      ],
    },
    {
      title: "Outreach Director",
      org: "Google Developer Groups on Campus (GDGoC), NUST",
      detail: "Ran outreach and partnerships for student developer events, 2024 to 2025 tenure.",
      docs: [
        { label: "Certificate", url: "https://drive.google.com/file/d/1fWGrFNHdwfPTjOMD7-6ki6HoCseRHnR6/view" },
      ],
    },
    {
      title: "Founder, CashFlow",
      org: "Startup · 2026",
      detail:
        "Building a personal finance app that reads receipts and bank statements with AI and keeps loans and savings out of income.",
      docs: [{ label: "Live app", url: "https://usecashflow.vercel.app" }],
    },
  ],
  skills: [
    {
      group: "Machine learning & AI",
      area: "ai",
      items: ["Python", "C / C++", "PyTorch", "TensorFlow", "Keras", "Scikit-learn", "XGBoost", "NumPy", "Pandas", "OpenCV", "SciPy", "CUDA"],
    },
    {
      group: "LLMs & GenAI",
      area: "ai",
      items: ["LLMs", "Prompt engineering", "Structured output (JSON)", "RAG", "Advanced RAG", "HyDE", "Multi-Query", "CRAG", "Self-RAG", "Hybrid search", "Reranking", "Groq API", "Llama 3"],
    },
    {
      group: "Fine-tuning",
      area: "ai",
      items: ["LoRA", "QLoRA", "PEFT", "Embedding fine-tuning", "Contrastive learning", "Unsloth", "Hugging Face Transformers", "Hugging Face Hub"],
    },
    {
      group: "LLM frameworks",
      area: "ai",
      items: ["LangChain (LCEL)", "LangGraph", "CrewAI", "Sentence-Transformers", "RAGAS", "DeepEval"],
    },
    {
      group: "Vector search",
      area: "ai",
      items: ["Qdrant", "FAISS", "Embeddings", "Semantic search", "BM25", "Chunking strategies"],
    },
    {
      group: "Evaluation & observability",
      area: "ai",
      items: ["RAG evaluation", "LLM-as-a-judge", "LangFuse", "Tracing", "Latency and cost monitoring"],
    },
    {
      group: "Backend & web",
      area: "software",
      items: ["FastAPI", "REST APIs", "Pydantic", "Async programming", "pytest", "Node.js", "TypeScript", "JavaScript", "Next.js", "React"],
    },
    {
      group: "Databases",
      area: "software",
      items: ["Supabase", "PostgreSQL", "MySQL", "SQL Server"],
    },
    {
      group: "MLOps & DevOps",
      area: "software",
      items: ["CI/CD", "GitHub Actions", "Docker", "GitHub Container Registry", "Secrets management", "Model deployment", "Hugging Face Spaces", "Vercel", "Render"],
    },
    {
      group: "Edge AI & FPGA",
      area: "hardware",
      items: ["Quantization", "Model compression", "Vivado", "SystemVerilog", "Verilog", "RISC-V", "Quartus", "ModelSim", "Zybo Z7-20", "Artix-7", "DE1-SoC"],
    },
    {
      group: "Embedded systems",
      area: "hardware",
      items: ["STM32", "ESP32", "FreeRTOS", "Arduino / AVR", "Jetson Nano", "Pixhawk", "Embedded C", "Assembly", "MATLAB / Simulink", "UART / I2C / SPI"],
    },
    {
      group: "Data & tools",
      area: "software",
      items: ["HDF5", "CANFAR", "Power BI", "Tableau", "Excel", "Matplotlib", "Seaborn", "Git / GitHub", "Linux", "Jupyter", "LaTeX"],
    },
  ],
  coursework: [
    { title: "Machine Learning Specialization (3 courses)", provider: "DeepLearning.AI" },
    { title: "Deep Learning Specialization (5 courses)", provider: "DeepLearning.AI" },
    { title: "Introduction to Deep Learning, 6.S191", provider: "MIT" },
    { title: "Advanced Python Programming", provider: "Udemy" },
    {
      title:
        "Machine Learning, Deep Learning, Computer Vision, Computer Architecture, Digital System Design, DSP, Embedded System Design, Control Systems, RISC-V, Linux",
      provider: "NUST & NCDC coursework",
    },
  ],
  /**
   * Hero ticker: two rows scrolling in opposite directions (see Marquee.tsx).
   * Row 1 is AI / ML / DL, row 2 is hardware. Order matters visually: alternate
   * fields and tools so neither row reads as a plain list.
   */
  marquee: {
    ai: [
      "Machine Learning", "PyTorch", "Deep Learning", "TensorFlow", "Computer Vision", "OpenCV",
      "LLMs", "LangChain", "RAG", "FAISS", "AI Agents", "LangGraph", "Fine-Tuning", "Hugging Face",
      "Vector Search", "Qdrant", "CrewAI", "Python", "Keras", "Scikit-learn", "FastAPI", "Docker",
      "CUDA", "Groq", "Llama 3",
    ],
    hardware: [
      "FPGA", "SystemVerilog", "RISC-V", "Vivado", "Zybo Z7-20", "Verilog", "Artix-7",
      "Quartus", "DE1-SoC", "STM32", "FreeRTOS", "ESP32", "Jetson Nano", "Embedded C", "C/C++",
      "UART / I2C / SPI", "MATLAB / Simulink",
    ],
  },
} as const;

export type Profile = typeof profile;
