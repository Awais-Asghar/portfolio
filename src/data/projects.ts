import type { CategoryId, Motif } from "./categories";

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  /** URL slug: /projects/<slug>. Also the thumbnail file name. */
  slug: string;
  /** GitHub repository name under Awais-Asghar. */
  repo: string;
  title: string;
  /** One line, shown on cards. */
  tagline: string;
  /** Two or three sentences, shown on the detail page. */
  summary: string;
  category: CategoryId;
  tags: string[];
  tech: string[];
  year: number;
  period?: string;
  live?: string;
  /** Lower number = earlier on the home page. Undefined = not featured. */
  featured?: number;
  /** Repository is private: no README render, no source link. */
  isPrivate?: boolean;
  fork?: { owner: string; note: string };
  metrics?: Metric[];
  /**
   * Custom thumbnail image (16:10, e.g. "/thumbnails/<slug>.jpg").
   * When absent, the generated SVG from `npm run thumbs` is used.
   */
  thumbnail?: string;
  /** Generated-thumbnail overrides. Defaults come from the category. */
  motif?: Motif;
  accent?: string;
}

const GH = "https://github.com/Awais-Asghar/";

export const projects: Project[] = [
  // ───────────────────────── Featured ─────────────────────────
  {
    slug: "fpga-unet-accelerator",
    repo: "FPGA-U-Net-Accelerator",
    thumbnail: "/thumbnails/fpga-unet-accelerator.jpg",
    title: "FPGA U-Net Accelerator",
    tagline: "A compact U-Net for driving scenes and a SystemVerilog accelerator prototype on a Zybo Z7-20.",
    summary:
      "Final year project in hardware-software co-design. A 0.54M parameter U-Net trained on CARLA driving scenes reaches 97% pixel accuracy and 72% mean IoU (floating-point model, 200 test images), and a SystemVerilog accelerator prototype implements its convolution, pooling and upsampling with unit-tested blocks. A reduced 16×16 build ran on a Zybo Z7-20, completing in about 34 ms at 40 MHz. The accuracy of the hardware output is not yet validated.",
    category: "fpga",
    tags: ["Edge AI", "Segmentation", "Hardware accelerator", "Quantization", "FYP"],
    tech: ["SystemVerilog", "Vivado", "TensorFlow", "Python", "C", "Zybo Z7-20"],
    year: 2026,
    featured: 5,
    period: "2025 – 2026",
    isPrivate: true,
    metrics: [
      { value: "97%", label: "pixel accuracy, float model" },
      { value: "0.54M", label: "parameters" },
      { value: "34 ms", label: "16×16 run at 40 MHz" },
    ],
    accent: "#1F4E79",
  },
  {
    slug: "pipelined-risc-v",
    repo: "5-Stage-Pipelined-RISC-V-Processor-on-FPGA",
    thumbnail: "/thumbnails/pipelined-risc-v.jpg",
    title: "5-Stage Pipelined RISC-V Processor",
    tagline: "An RV32I pipeline with hazard detection and forwarding, targeting 100 MHz on Artix-7.",
    summary:
      "A classic five-stage pipeline (IF, ID, EX, MEM, WB) written in SystemVerilog for the Nexys A7, with a hazard unit, data forwarding and pipeline registers, checked in simulation with module testbenches and a test program. It covers most of RV32I; a few branch, jump-and-link, shift and upper-immediate cases still need fixes.",
    category: "fpga",
    tags: ["Computer architecture", "RISC-V", "Pipelining", "Processor design"],
    tech: ["SystemVerilog", "Vivado", "Nexys A7", "Assembly", "Python"],
    year: 2025,
    metrics: [
      { value: "5", label: "pipeline stages" },
      { value: "100 MHz", label: "target clock on Artix-7" },
    ],
  },
  {
    slug: "exam-generator-rag",
    repo: "AI-Based-Exam-Paper-Generator-using-RAG",
    title: "AI Exam Paper Generator (RAG)",
    tagline: "Turns lecture slides into structured exam papers with FAISS retrieval and Llama 3.1.",
    summary:
      "An end-to-end retrieval-augmented generation pipeline: PDF ingestion with PyMuPDF, chunking, sentence-transformer embeddings, FAISS vector search and Groq-hosted Llama 3.1 for question generation. It produces MCQ, true/false, short answer, fill-in-the-blank and descriptive questions with configurable difficulty, and checks the format of every generated item, retrying when a check fails.",
    category: "llm-rag",
    tags: ["RAG", "LLM", "Vector search", "Education"],
    tech: ["Python", "LangChain", "FAISS", "Groq API", "Llama 3.1", "Sentence Transformers"],
    year: 2026,
    featured: 4,
    metrics: [{ value: "5", label: "question types" }],
  },
  {
    slug: "fabric-defect-detection",
    repo: "Real-Time-Fabric-Defect-Detection-on-Jetson-Nano",
    thumbnail: "/thumbnails/fabric-defect-detection.jpg",
    title: "Fabric Defect Detection",
    tagline: "Classical detectors for textile defects, plus a live camera hole detector on a Jetson.",
    summary:
      "Textile inspection with classical computer vision and no deep learning. A notebook builds six detectors (GLCM texture statistics, FFT, Gabor filters, local variance, background subtraction and edge-Hough analysis), and its final pipeline merges the boxes from three of them by IoU. A separate, lighter script on a Jetson finds holes in live camera video by colour thresholding. Detection accuracy has not been measured yet; the work is the basis of a paper in progress.",
    category: "computer-vision",
    tags: ["Classical CV", "Edge AI", "Industrial inspection", "Paper in progress"],
    tech: ["Python", "OpenCV", "NumPy", "SciPy", "scikit-image", "Jetson"],
    year: 2025,
    featured: 6,
    metrics: [
      { value: "6", label: "classical detectors built" },
      { value: "0", label: "neural networks" },
    ],
    accent: "#5B4B8A",
  },
  {
    slug: "driving-scene-segmentation",
    repo: "Autonomous-Driving-Scene-Segmentation-with-U-Net",
    thumbnail: "/thumbnails/driving-scene-segmentation.jpg",
    title: "U-Net for Driving Scenes",
    tagline: "A U-Net that labels every pixel of a simulated street scene into 13 classes.",
    summary:
      "Pixel-wise semantic segmentation of CARLA simulator scenes into 13 classes, including roads, vehicles, pedestrians, buildings and vegetation. The 8.65M parameter U-Net in this repository, built in TensorFlow, reaches 98.6% pixel accuracy and 0.86 mean IoU on 200 test images, with pedestrians the hardest class. A much lighter 0.54M parameter variant was carried into the FPGA accelerator project.",
    category: "computer-vision",
    tags: ["Segmentation", "Autonomous driving", "U-Net", "Paper in progress"],
    tech: ["Python", "TensorFlow", "OpenCV", "NumPy", "Kaggle"],
    year: 2025,
    featured: 3,
    metrics: [
      { value: "98.6%", label: "test pixel accuracy" },
      { value: "0.86", label: "mean IoU" },
      { value: "13", label: "classes" },
    ],
  },
  {
    slug: "smart-energy-monitor",
    repo: "FreeRTOS-Based-Smart-Energy-Monitor-using-STM32",
    thumbnail: "/thumbnails/smart-energy-monitor.jpg",
    title: "Smart Energy Monitor (STM32 + ESP32)",
    tagline: "An STM32F746 samples mains voltage; an ESP32 running FreeRTOS feeds a cloud dashboard.",
    summary:
      "A prototype energy monitoring and billing system. Mbed OS threads on an STM32F746 sample a ZMPT101B voltage sensor and compute RMS values with DC-offset removal, then pass readings over UART to an ESP32 whose FreeRTOS tasks handle energy, billing and Firebase upload. The current channel is still a placeholder with simulated values, so the power and billing figures are demonstrations, not measurements.",
    category: "embedded",
    tags: ["RTOS", "IoT", "Power electronics", "Cloud"],
    tech: ["STM32F746", "Mbed OS", "ESP32", "FreeRTOS", "C/C++", "Firebase", "UART"],
    year: 2025,
  },
  {
    slug: "tno-detection",
    repo: "tno_detection",
    thumbnail: "/thumbnails/faintrail.jpg",
    title: "Faintrail: Trans-Neptunian Object Detection",
    tagline: "Deep learning that spots faint, icy objects beyond Neptune by their slow motion between telescope images.",
    summary:
      "Mitacs Globalink research at NRC Herzberg, Victoria. Trans-Neptunian Objects are faint, icy bodies in the outer solar system, so the PyTorch network looks for slow motion between telescope images taken hours apart, while stars stay fixed. It is built on data from the 29 TB CFHT CLASSY archive on the CANFAR GPU cloud and trains on synthetic objects injected into real images, so it learns from known answers. Its filtered detections reach 98.5% precision on planted test objects (1,000 of 1,015 matched the survey's answer key, and 98% on sky not used to set the filter). A separate, fully automatic stacked search recovers half of planted slow movers to magnitude 26 on a test field, against the survey's quoted limit of 26.25.",
    category: "ai-ml",
    tags: ["Research", "Astronomy", "Segmentation", "Mitacs"],
    tech: ["PyTorch", "Python", "HDF5", "CANFAR", "Astropy"],
    year: 2026,
    featured: 1,
    period: "June 2026 – Oct 2026",
    isPrivate: true,
    fork: {
      owner: "sfabbro",
      note: "Developed with Dr. Sébastien Fabbro at NRC Herzberg.",
    },
    metrics: [
      { value: "98.5%", label: "precision on planted objects" },
      { value: "29 TB", label: "CLASSY survey archive" },
      { value: "Mag 26", label: "stacked search depth" },
    ],
    motif: "segmentation",
    accent: "#2F5F63",
  },
  {
    slug: "cashflow",
    repo: "cashflow",
    thumbnail: "/thumbnails/cashflow.jpg",
    title: "CashFlow",
    tagline: "A personal ledger that reads your receipts and keeps borrowed money out of your income.",
    summary:
      "A shipped web app. Photograph a receipt or upload a bank statement and a vision model fills in the entries for review. Eight transaction kinds keep debt and savings separate from income and expenses, balances are summed by Postgres in exact numeric types, and every currency is tracked without conversion. A small chat assistant answers questions about your own records.",
    category: "web",
    tags: ["Product", "LLM vision", "Full-stack", "Supabase"],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Supabase", "Groq", "Vercel"],
    year: 2026,
    live: "https://usecashflow.vercel.app",
    isPrivate: true,
    metrics: [
      { value: "8", label: "transaction kinds" },
      { value: "160", label: "currencies" },
      { value: "3-tier", label: "receipt reader" },
    ],
    accent: "#0D7355",
  },

  // ───────────────────── AI & Machine Learning ─────────────────────
  {
    slug: "credit-behavior",
    repo: "credit-behavior-intelligence",
    thumbnail: "/thumbnails/credit-behavior.jpg",
    title: "Credit Behavior Intelligence",
    tagline: "A leakage-aware study of 30,000 credit-card customers with PCA, K-Means, DBSCAN and calibrated gradient boosting.",
    summary:
      "An end-to-end ML study of the UCI credit-card default dataset that keeps four questions separate: can the variables be compressed, do customers form groups, which records are unusual, and can past behavior estimate default. PCA keeps 95.6% of the variance in 13 components, K-Means finds two stable but overlapping segments, and DBSCAN flags 2.1% of records as sparse. A calibrated histogram gradient boosting model on 54 engineered features reaches 78.8% ROC-AUC and 55.1% F1 on a test set opened only once, with demographic fields left out of prediction. It is an educational analysis, not a credit-decision system.",
    category: "ai-ml",
    tags: ["Unsupervised learning", "Classification", "Calibration", "Credit risk", "Data science"],
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Kaggle"],
    year: 2026,
    metrics: [
      { value: "78.8%", label: "test ROC-AUC" },
      { value: "30,000", label: "customer records" },
      { value: "54", label: "engineered features" },
    ],
  },
  {
    slug: "skinsense",
    repo: "SkinSense-Multi-Model-Skin-Cancer-Classifier",
    thumbnail: "/thumbnails/skinsense.jpg",
    title: "SkinSense: Skin Cancer Classifier",
    tagline: "A soft-voting ensemble that scores skin lesions as benign or malignant from lesion measurements.",
    summary:
      "Built during a research internship at HamsanTech. The pipeline covers data cleaning, exploratory analysis and a comparison of five models on the lesion metadata table (the models do not read the images). A soft-voting ensemble of logistic regression, XGBoost and LightGBM reaches 0.963 AUC. Malignant cases are very rare in the data, so plain accuracy says little here.",
    category: "ai-ml",
    tags: ["Medical", "Ensemble", "Classification"],
    tech: ["Python", "Scikit-learn", "XGBoost", "LightGBM", "Pandas"],
    year: 2024,
    featured: 7,
    metrics: [
      { value: "0.963", label: "AUC" },
      { value: "5", label: "models compared" },
    ],
  },
  {
    slug: "recyclevision",
    repo: "RecycleVision-Automated-Waste-Classification-using-EfficientlNet",
    thumbnail: "/thumbnails/recyclevision.jpg",
    title: "RecycleVision",
    tagline: "EfficientNetB0 transfer learning sorts waste into ten categories.",
    summary:
      "An image classifier for smart bins and recycling plants. Transfer learning on EfficientNetB0 with augmentation reaches 92.9% test accuracy and a 0.92 macro F1 across battery, biological, cardboard, clothes, glass, metal, paper, plastic, shoes and trash.",
    category: "ai-ml",
    tags: ["Transfer learning", "Classification", "Sustainability"],
    tech: ["Python", "TensorFlow", "Keras", "EfficientNetB0", "OpenCV", "Kaggle"],
    year: 2025,
    featured: 8,
    metrics: [
      { value: "92.9%", label: "test accuracy" },
      { value: "0.92", label: "macro F1" },
    ],
  },
  {
    slug: "cifar100-wideresnet",
    repo: "CIFAR100-WideResNet-Classification-Pipeline",
    thumbnail: "/thumbnails/cifar100-wideresnet.jpg",
    title: "CIFAR-100 with WideResNet-28×10",
    tagline: "A WideResNet training pipeline with MixUp, CutMix and RandAugment.",
    summary:
      "Trains a WideResNet-28×10 on CIFAR-100 with strong augmentation, reaching 79.3% top-1 test accuracy after about 150 epochs.",
    category: "ai-ml",
    tags: ["Image classification", "Augmentation", "Deep learning"],
    tech: ["Python", "PyTorch", "WideResNet", "NumPy"],
    year: 2025,
    metrics: [
      { value: "79.3%", label: "top-1 test accuracy" },
      { value: "100", label: "classes" },
    ],
  },
  {
    slug: "outfit-classifier",
    repo: "Outfit-Classifier-using-CNN",
    thumbnail: "/thumbnails/outfit-classifier.jpg",
    title: "Outfit Classifier (Fashion-MNIST)",
    tagline: "A from-scratch CNN that recognizes ten clothing categories.",
    summary:
      "A complete classification pipeline on Fashion-MNIST: preprocessing, a compact convolutional network, training curves and evaluation across T-shirts, trousers, dresses, sneakers, bags and more.",
    category: "ai-ml",
    tags: ["CNN", "Classification"],
    tech: ["Python", "PyTorch", "NumPy", "Matplotlib"],
    year: 2025,
    metrics: [{ value: "10", label: "classes" }],
  },
  {
    slug: "banknote-svm",
    repo: "Banknote-Authentication-Using-Linear-SVM",
    thumbnail: "/thumbnails/banknote-svm.jpg",
    title: "Banknote Authentication with a Hand-Coded SVM",
    tagline: "A linear SVM written in pure NumPy that separates genuine notes from counterfeits.",
    summary:
      "No scikit-learn: the training loop, vectorized gradients, metrics and a decision-boundary visualizer are all implemented by hand to make the model fully transparent. Using all four features it reaches 97.6% training accuracy on the banknote authentication dataset; the test split needs shuffling before its score means anything.",
    category: "ai-ml",
    tags: ["SVM", "From scratch", "Classification"],
    tech: ["Python", "NumPy", "Matplotlib"],
    year: 2025,
    metrics: [{ value: "97.6%", label: "training accuracy" }],
  },
  {
    slug: "shroomsafe",
    repo: "ShroomSafe-Predicting-Mushroom-Toxicity",
    thumbnail: "/thumbnails/shroomsafe.jpg",
    title: "ShroomSafe",
    tagline: "A hand-written decision tree and random forest decide whether a mushroom is edible or poisonous.",
    summary:
      "A binary classifier on physical mushroom features where the cost of a false negative is severe. The decision tree and random forest are written from scratch, then compared on accuracy, F1 and confusion matrices with a focus on precision for the edible class.",
    category: "ai-ml",
    tags: ["Tree models", "Classification", "Safety"],
    tech: ["Python", "NumPy", "Pandas"],
    year: 2025,
    metrics: [{ value: "100%", label: "test accuracy" }],
  },
  {
    slug: "carddefender",
    repo: "CardDefender-Credit-Card-Fraud-Detection-Pipeline",
    thumbnail: "/thumbnails/carddefender.jpg",
    title: "CardDefender: Fraud Detection",
    tagline: "A neural network fraud detector for an extremely imbalanced transaction dataset.",
    summary:
      "Trains a PyTorch network on card transactions where only 0.17% are fraud, and judges it on precision, recall and F1 because accuracy alone is misleading. A second notebook runs the approach on a separate, balanced 2023 dataset, so the two results are not directly comparable.",
    category: "ai-ml",
    tags: ["Imbalanced data", "Classification", "Finance"],
    tech: ["Python", "PyTorch", "Scikit-learn", "Pandas"],
    year: 2025,
  },
  {
    slug: "sentimentflow",
    repo: "SentimentFlow-RNN-and-LSTM-Powered-Tweet-Analysis",
    thumbnail: "/thumbnails/sentimentflow.jpg",
    title: "SentimentFlow",
    tagline: "RNN and LSTM models for tweet sentiment.",
    summary:
      "Trains a simple recurrent network and an LSTM on tweets to classify sentiment as positive or negative, reporting accuracy, F1 and confusion matrices. The two runs use different splits and settings, so the comparison is indicative rather than controlled.",
    category: "ai-ml",
    tags: ["NLP", "Sequence models", "Deep learning"],
    tech: ["Python", "PyTorch", "NumPy"],
    year: 2025,
    metrics: [{ value: "83%", label: "LSTM validation accuracy" }],
  },
  {
    slug: "breastnet",
    repo: "BreastNet-Early-Breast-Cancer-Detection",
    title: "BreastNet",
    tagline: "A neural network written from scratch for breast cancer detection from clinical measurements.",
    summary:
      "Classifies tissue samples as benign or malignant from 30 numerical features with a small neural network written from scratch in NumPy. The project covers loading, preprocessing, network design, training, evaluation and result visualization.",
    category: "ai-ml",
    tags: ["Medical", "Neural network", "Classification"],
    tech: ["Python", "NumPy"],
    year: 2025,
    metrics: [{ value: "0.91", label: "F1 score" }],
  },
  {
    slug: "movie-recommender",
    repo: "Hybrid-Movie-Recommender-System",
    thumbnail: "/thumbnails/movie-recommender.jpg",
    title: "Hybrid Movie Recommender",
    tagline: "Content-based, collaborative and hybrid recommenders for 2015–2025 releases.",
    summary:
      "Collects movie data through APIs and scraping, engineers features, models text with TF-IDF, factorizes the rating matrix and fuses both scores into a hybrid recommender, with exploratory analysis of the collected data.",
    category: "ai-ml",
    tags: ["Recommender systems", "Data science", "Web scraping"],
    tech: ["Python", "Pandas", "Scikit-learn", "PyTorch"],
    year: 2025,
    metrics: [{ value: "3", label: "recommender strategies" }],
  },
  {
    slug: "music-genre-classifier",
    repo: "DSP-Based-Music-Genre-Classifier",
    thumbnail: "/thumbnails/music-genre-classifier.jpg",
    title: "DSP Music Genre Classifier",
    tagline: "Handcrafted DSP features plus a mel-spectrogram CNN for real-time genre detection.",
    summary:
      "A hybrid system in MATLAB that combines classical models (KNN, SVM, boosted trees) on DSP features with a CNN on mel-spectrograms, trading off the accuracy of deep learning against the low latency of classical classifiers.",
    category: "ai-ml",
    tags: ["Audio", "DSP", "Ensemble"],
    tech: ["MATLAB", "Signal Processing Toolbox", "CNN"],
    year: 2025,
  },
  {
    slug: "induction-motor-fault-detection",
    repo: "Early-Fault-Detection-for-Induction-Motor-Using-ML",
    thumbnail: "/thumbnails/induction-motor-fault-detection.jpg",
    title: "Induction Motor Fault Detection",
    tagline: "Simulink motor models and ML classifiers for early fault detection.",
    summary:
      "Studies eccentricity, overload, stator short circuit, broken rotor bars, ground faults and unbalanced supply. Broken rotor bars, stator short circuit and eccentricity are classified with machine learning in MATLAB on separate datasets, while overload, ground faults and unbalanced supply are handled by rule-based checks.",
    category: "ai-ml",
    tags: ["Predictive maintenance", "Signal processing", "Simulink"],
    tech: ["MATLAB", "Simulink", "Diagnostic Feature Designer", "Classification Learner"],
    year: 2024,
    metrics: [{ value: "6", label: "fault types studied" }],
  },

  // ───────────────────────── Computer Vision ─────────────────────────
  {
    slug: "retina-vessel-segmentation",
    repo: "U-Net-Retina-Blood-Vessel-Segmentation",
    thumbnail: "/thumbnails/retina-vessel-segmentation.jpg",
    title: "Retinal Vessel Segmentation",
    tagline: "A clean, reproducible U-Net pipeline for segmenting blood vessels in fundus images.",
    summary:
      "Pairs fundus images with vessel masks, trains a U-Net in PyTorch and visualizes predicted vessel maps. Accurate vessel segmentation supports early diagnosis of diabetic retinopathy and related conditions.",
    category: "computer-vision",
    tags: ["Medical imaging", "Segmentation", "U-Net"],
    tech: ["Python", "PyTorch", "OpenCV"],
    year: 2025,
  },
  {
    slug: "stereo-depth-estimation",
    repo: "Stereo-Depth-Estimation",
    thumbnail: "/thumbnails/stereo-depth-estimation.jpg",
    title: "Stereo Depth Estimation",
    tagline: "Calibration, rectification and disparity from stereo image pairs, with classical vision only.",
    summary:
      "Computer vision lab work covering camera and stereo calibration, rectification, epipolar geometry and disparity computation. The disparity output still needs fixing before it can be turned into a metric depth map.",
    category: "computer-vision",
    tags: ["3D vision", "Calibration", "Classical CV"],
    tech: ["Python", "OpenCV", "NumPy"],
    year: 2025,
  },
  {
    slug: "vehicle-detection",
    repo: "Vehicle-Detection-and-Counting-System",
    thumbnail: "/thumbnails/vehicle-detection.jpg",
    title: "Vehicle Detection & Counting",
    tagline: "YOLOv4 detects vehicles in traffic images and video.",
    summary:
      "My first repository, a course project: pre-trained YOLOv4 weights run through OpenCV, with non-max suppression and score thresholding. It counts the detections in an image and gives them simple tracking IDs in video.",
    category: "computer-vision",
    tags: ["Object detection", "Tracking", "YOLO"],
    tech: ["Python", "OpenCV", "YOLOv4"],
    year: 2024,
  },

  // ───────────────────────── LLMs, RAG & Agents ─────────────────────────
  {
    slug: "suresend",
    repo: "paypal-ai-hackathon",
    thumbnail: "/thumbnails/suresend.jpg",
    title: "SureSend: Scam-Safe Payments",
    tagline: "An AI agent checks a held PayPal payment, and high-risk ones wait for a trusted family member.",
    summary:
      "Built for the PayPal AI Hackathon, for scams where victims are tricked into sending the money themselves, like voice-clone family emergencies and fake CRA threats. The payment is held through PayPal while an AI agent reviews the scam message or voicemail. High-risk payments wait for the family member the story names, who answers with their own PayPal login; medium-risk ones wait out a 24-hour cooling-off period and then go through. Fixed red-flag rules set a minimum risk level that the AI can raise but never lower, and the AI has no direct access to payments. The demo runs on the PayPal sandbox with fake money, deployed on Render with Postgres and a scheduled job.",
    category: "llm-rag",
    tags: ["AI agents", "Hackathon", "Fraud prevention", "Payments", "Human in the loop"],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Groq", "Gemini", "PayPal API", "Drizzle", "Render", "Vitest"],
    year: 2026,
    featured: 2,
    live: "https://suresend-71bi.onrender.com/judge",
    metrics: [
      { value: "0", label: "direct AI access to payments" },
      { value: "3", label: "guided demo scenarios" },
    ],
  },
  {
    slug: "ai-agents-workshop",
    repo: "AI-Agents-From-Idea-to-Deployment",
    thumbnail: "/thumbnails/ai-agents-workshop.jpg",
    title: "AI Agents: From Idea to Deployment",
    tagline: "A CrewAI workshop template with planning, research, writing and review agents.",
    summary:
      "A hands-on template that orchestrates multiple CrewAI agents with LangChain tools, a FAISS-backed RAG pipeline, live web search and deterministic calculators, all behind a Streamlit front end. Built to teach how multi-agent systems are structured end to end.",
    category: "llm-rag",
    tags: ["Agents", "CrewAI", "RAG", "Teaching"],
    tech: ["Python", "CrewAI", "LangChain", "FAISS", "Llama 3", "Streamlit"],
    year: 2025,
    metrics: [{ value: "4", label: "cooperating agents" }],
  },
  {
    slug: "techstore-chatbot",
    repo: "TechStore-Chatbot",
    thumbnail: "/thumbnails/techstore-chatbot.jpg",
    title: "TechStore Chatbot",
    tagline: "A serverless LLM chat backend for a Pakistani electronics retailer, deployed on Vercel.",
    summary:
      "A minimal, production-focused chatbot backend for techstore.com.pk: one serverless function, secrets kept in the Vercel dashboard, and an embeddable chat window that can drop into the store's WordPress site.",
    category: "llm-rag",
    tags: ["Serverless", "Chatbot", "Deployment"],
    tech: ["JavaScript", "Node.js", "Vercel Functions", "LLM API"],
    year: 2026,
    live: "https://techstore-chatbot.vercel.app/Techbot.html",
  },

  // ───────────────────────── FPGA & Digital Design ─────────────────────────
  {
    slug: "fyp-ai-accelerator",
    repo: "FYP-AI-Accelerator",
    thumbnail: "/thumbnails/fyp-ai-accelerator.jpg",
    title: "AI Accelerator: Co-Design Pipeline",
    tagline: "The step-by-step hardware-software flow behind the U-Net accelerator on Zybo Z7-20.",
    summary:
      "The engineering companion to the FPGA U-Net accelerator: environment setup, model export, RTL blocks, and the ARM Cortex-A9 processing-system side of the Zynq-7000 that feeds the programmable logic. Written as a guide so the flow can be reproduced.",
    category: "fpga",
    tags: ["Hardware accelerator", "Zynq", "RTL", "FYP"],
    tech: ["SystemVerilog", "Vivado", "C", "Python", "Zybo Z7-20"],
    year: 2026,
    isPrivate: true,
    metrics: [{ value: "667 MHz", label: "dual-core ARM PS" }],
  },
  {
    slug: "single-cycle-risc-v",
    repo: "Single-Cycle-RISC-V-Processor-Implemented-on-FPGA",
    thumbnail: "/thumbnails/single-cycle-risc-v.jpg",
    title: "Single-Cycle RISC-V Processor",
    tagline: "An RV32I datapath and control unit for the Nexys A7.",
    summary:
      "Instruction memory, data memory, ALU, immediate generator, branch comparator and control logic in SystemVerilog, covering the R, I, S, B, U and J instruction formats, with a testbench for each module. A couple of instructions (slli, and lui in some cases) still need fixes. The foundation the pipelined core was built on.",
    category: "fpga",
    tags: ["Computer architecture", "RISC-V", "Processor design"],
    tech: ["SystemVerilog", "Vivado", "Nexys A7", "Assembly"],
    year: 2025,
    metrics: [{ value: "RV32I", label: "base instruction set" }],
  },
  {
    slug: "car-security-system",
    repo: "FPGA-Based-Smart-Car-Security-System",
    thumbnail: "/thumbnails/car-security-system.jpg",
    title: "FPGA Smart Car Security System",
    tagline: "A concealed anti-theft FSM with debounced sensors and a fuel-pump interlock.",
    summary:
      "Designed in Verilog and SystemVerilog with the DE1-SoC in mind: a finite state machine detects unauthorized entry, with debounced sensor inputs and a fuel-pump interlock, checked in ModelSim. A siren generator and reprogrammable timing exist as separate modules; integrating them and testing on a board are the next steps.",
    category: "fpga",
    tags: ["FSM", "Verilog", "Security"],
    tech: ["Verilog", "SystemVerilog", "Quartus", "ModelSim", "DE1-SoC"],
    year: 2025,
  },
  {
    slug: "cache-simulator",
    repo: "Cache-Architecture-Simulator-Design",
    title: "Cache Architecture Simulator",
    tagline: "LRU replacement added to the cache model of a RISC-V emulator.",
    summary:
      "Computer architecture coursework in C++: a least-recently-used replacement policy in the cache model of a RISC-V emulator, measured on assembly benchmarks. On the quicksort benchmark, the 4-way cache with LRU cut misses from 9,339 to 2,412 against a baseline that always replaces the first way.",
    category: "hpc",
    tags: ["Computer architecture", "Memory hierarchy", "C++"],
    tech: ["C++", "Make", "RISC-V"],
    year: 2025,
    motif: "grid",
  },

  // ───────────────────────── Embedded & IoT ─────────────────────────
  {
    slug: "aqi-monitoring",
    repo: "Crowd-Sourced-AQI-Monitoring-System",
    title: "Low-Cost AQI Monitor",
    tagline: "Six sensors on one Arduino node; at one comparison its AQI was within 1% of the US Embassy value.",
    summary:
      "A low-cost air-quality node built around PMS5003, MQ7, MQ2, MQ135, DHT11 and BMP280 sensors that measures particulates, gases, temperature, humidity and pressure and shows the AQI on an LCD. At one comparison its AQI (212) was within about 1% of the US Embassy Islamabad reading (214). Crowd-sourcing readings from many such nodes is the design goal, and the work seeded the BreatheSafe initiative.",
    category: "embedded",
    tags: ["Sensors", "Environment", "BreatheSafe"],
    tech: ["Arduino UNO", "C/C++", "PMS5003", "MQ-series", "BMP280", "DHT11"],
    year: 2024,
    metrics: [{ value: "6", label: "sensors" }],
  },
  {
    slug: "egg-incubator",
    repo: "Fully-Automated-Egg-Incubator",
    thumbnail: "/thumbnails/egg-incubator.jpg",
    title: "Fully Automated Egg Incubator",
    tagline: "ATmega328P humidity control, climate alarms and automatic egg turning that hatched a pigeon chick.",
    summary:
      "An ATmega328P reads temperature and humidity, switches a relay to manage humidity, turns the eggs on a schedule with a stepper motor, and reports status and alarms on an LCD and buzzer. In the demonstration run a pigeon chick hatched successfully.",
    category: "embedded",
    tags: ["Control", "Automation", "AVR"],
    tech: ["ATmega328P", "Arduino IDE", "Atmel Studio", "Proteus", "DHT11", "DS18B20", "Stepper motor"],
    year: 2024,
  },
  {
    slug: "health-tracker",
    repo: "Smart-Health-Tracking-System",
    title: "Smart Health Tracking System",
    tagline: "ECG, SpO₂, heart rate, temperature and fall detection on one Arduino prototype.",
    summary:
      "A course-project patient monitor built on Arduino with an AD8232 ECG front end, MAX30100 pulse oximeter, DS18B20 temperature sensor and an MPU6050 for fall detection, with readings shown on a 16x2 LCD and the serial port. It is a prototype, not a medical device.",
    category: "embedded",
    tags: ["Healthcare", "Wearable", "Sensors"],
    tech: ["Arduino UNO", "C/C++", "AD8232", "MAX30100", "MPU6050", "DS18B20"],
    year: 2024,
    metrics: [{ value: "4", label: "sensors" }],
  },
  {
    slug: "electricity-theft-detection",
    repo: "IoT-Based-Electricity-Theft-Detection",
    thumbnail: "/thumbnails/electricity-theft-detection.jpg",
    title: "Electricity Theft Detection",
    tagline: "An Arduino compares two current sensors and disconnects the load when they disagree.",
    summary:
      "Addresses a real problem for Pakistani utilities: an Arduino reads two ACS712 current sensors on the same line and, when they differ beyond a threshold, shows a theft warning, opens a relay and sounds a buzzer. Remote alerts over GSM are a possible extension, not yet built.",
    category: "embedded",
    tags: ["Energy", "Sensors", "Anomaly detection"],
    tech: ["Arduino UNO", "C/C++", "ACS712", "Relay", "Proteus"],
    year: 2024,
  },
  {
    slug: "ball-balancing-pid",
    repo: "PID-Controlled-One-Axis-Ball-Balancing-System",
    title: "PID Ball Balancing System",
    tagline: "A one-axis beam that settles a ball at a target distance in under 30 seconds.",
    summary:
      "An ultrasonic sensor measures ball position, a PID loop drives a servo to tilt the beam, and Kp, Ki and Kd can be tuned live over serial. Includes stability detection and an automatic reset to neutral.",
    category: "embedded",
    tags: ["Control systems", "PID", "Arduino"],
    tech: ["Arduino UNO", "C/C++", "Ultrasonic sensor", "Servo"],
    year: 2025,
    metrics: [{ value: "<30 s", label: "settling time" }],
  },
  {
    slug: "am-superheterodyne",
    repo: "AM-Modulator-and-Superheterodyne-AM-Receiver",
    title: "AM Transmitter & Superheterodyne Receiver",
    tagline: "A MOSFET AM modulator and a 455 kHz IF receiver, designed and simulated in Proteus.",
    summary:
      "A medium-wave communication chain designed around a 1.2 MHz carrier: a MOSFET modulation stage, then a superheterodyne receiver that mixes down to a 455 kHz intermediate frequency and recovers the signal with an envelope detector. Simulated in Proteus, with waveforms viewed on its oscilloscope.",
    category: "embedded",
    tags: ["Analog", "RF", "Communication systems"],
    tech: ["Proteus", "MOSFET", "LC tank", "Envelope detector"],
    year: 2025,
    motif: "pcb",
    metrics: [
      { value: "1.2 MHz", label: "carrier" },
      { value: "455 kHz", label: "IF" },
    ],
  },

  // ───────────────────────── Robotics ─────────────────────────
  {
    slug: "obstacle-avoiding-robot",
    repo: "Obstacle-Avoiding-Robot",
    thumbnail: "/thumbnails/obstacle-avoiding-robot.jpg",
    title: "Obstacle-Avoiding Robot",
    tagline: "An ultrasonic rover that stops, reverses and turns around anything in its way.",
    summary:
      "An Arduino robot with an ultrasonic range finder and motor driver that navigates autonomously by detecting obstacles within a set distance and re-planning its heading.",
    category: "robotics",
    tags: ["Autonomous", "Sensors", "Arduino"],
    tech: ["Arduino UNO", "C/C++", "HC-SR04", "L298N"],
    year: 2024,
  },
  {
    slug: "line-following-robot",
    repo: "Line-Following-Robot",
    thumbnail: "/thumbnails/line-following-robot.jpg",
    title: "Line-Following Robot",
    tagline: "Two IR sensors and a decision loop keep the car on a black line.",
    summary:
      "A classic line follower on Arduino UNO with dual infrared sensors and real-time direction control, demonstrating sensor integration and closed-loop decision making.",
    category: "robotics",
    tags: ["Autonomous", "IR sensors", "Arduino"],
    tech: ["Arduino UNO", "C/C++", "IR sensors"],
    year: 2024,
  },
  {
    slug: "human-following-robot",
    repo: "Human-Following-Robot",
    thumbnail: "/thumbnails/human-following-robot.jpg",
    title: "Human-Following Robot",
    tagline: "A compact robot that follows a nearby object, such as a person's leg, with three IR sensors.",
    summary:
      "Three infrared proximity sensors detect where a nearby object is, so the robot turns left, right or drives straight to stay with it. It does not recognise people as such; it is a first step towards assistance, retail and warehouse ideas.",
    category: "robotics",
    tags: ["Autonomous", "IR sensors", "Arduino"],
    tech: ["Arduino UNO", "C/C++", "IR sensors"],
    year: 2024,
  },

  // ───────────────────────── Web & Product ─────────────────────────
  {
    slug: "verre-optics",
    repo: "Verre-Optics",
    thumbnail: "/thumbnails/verre-optics.jpg",
    title: "Verre Optics",
    tagline: "Private, in-browser eyewear styling from a single photo. No uploads, no account.",
    summary:
      "An editorial web app that reads face shape, features and skin tone entirely client-side with 68-landmark face detection, then recommends frame shapes and colors with a printable report. Full light and dark themes, scroll-driven GSAP motion and reduced-motion support.",
    category: "web",
    tags: ["Product", "Face analysis", "Front-end"],
    tech: ["React", "Vite", "Tailwind", "GSAP", "face-api"],
    year: 2026,
    live: "https://verre-optics.vercel.app",
    metrics: [
      { value: "68", label: "facial landmarks" },
      { value: "0", label: "photos leave the browser" },
    ],
  },

  // ───────────────────────── HPC & Systems ─────────────────────────
  {
    slug: "laplace-solver",
    repo: "Laplace-Solver-Supercomputer",
    thumbnail: "/thumbnails/laplace-solver.jpg",
    title: "Parallel Laplace Solver on HPC",
    tagline: "MPI versus OpenMP for a 2D Jacobi solver on a 128-core AMD EPYC cluster.",
    summary:
      "Benchmarks distributed-memory (MPI) against shared-memory (OpenMP) parallelism for a 2D Laplace equation solver on the NUST RCMS supercomputer, with correctness checks, cluster mapping scripts and speedup and efficiency plots. MPI scaled to 3.06× at eight processes where OpenMP flattened out.",
    category: "hpc",
    tags: ["Parallel computing", "MPI", "OpenMP", "Benchmarking"],
    tech: ["C++", "MPI", "OpenMP", "CMake", "Python", "AMD EPYC 7452"],
    year: 2026,
    metrics: [
      { value: "3.06×", label: "MPI speedup, 8 ranks" },
      { value: "128", label: "CPUs mapped" },
    ],
  },
  {
    slug: "maketensor",
    repo: "maketensor",
    thumbnail: "/thumbnails/maketensor.jpg",
    title: "maketensor",
    tagline: "The data pipeline that turns telescope FITS frames into training-ready HDF5 tensors.",
    summary:
      "Contributed to during the NRC Herzberg internship: converts CLASSY survey difference images into cutout shards, stages them to scratch storage, injects synthetic moving objects, and loads sequences for the TNO detection network.",
    category: "hpc",
    tags: ["Data pipeline", "Astronomy", "HDF5"],
    tech: ["Python", "HDF5", "Astropy", "NumPy"],
    year: 2026,
    fork: { owner: "sfabbro", note: "Forked from Dr. Sébastien Fabbro's repository." },
    motif: "grid",
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured !== undefined)
  .sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99));

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const githubUrl = (p: Project) => `${GH}${p.repo}`;

/** Image shown on the card and the project page: the custom one if set, else the generated SVG. */
export const thumbnailSrc = (p: Project) => p.thumbnail ?? `/thumbnails/${p.slug}.svg`;

export const projectsByCategory = (id: CategoryId) => projects.filter((p) => p.category === id);
