import { ExternalLink } from "lucide-react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  link: string;
  linkLabel?: string;
};

const projectCategories: { title: string; projects: Project[] }[] = [
  {
    title: "AI and Data Engineering",
    projects: [
      {
        title: "FraudGuardAI",
        description:
          "Distributed real-time fraud analytics and investigation. Apache Kafka and Flink stream and enrich test transactions, and CrewAI prepares evidence-backed cases for analyst review.",
        tags: ["Apache Kafka", "Apache Flink", "CrewAI", "Streaming Analytics"],
        link: "https://github.com/prabha-07/FraudGuard-AI",
      },
      {
        title: "Agentic AI Compliance Auditing",
        description:
          "Adversarial multi-agent debate (Advocate–Challenger–Arbiter) with Retrieval Augmented Generation (RAG) for compliance auditing, improving audit classification performance by +22 F1 points over single-agent baselines.",
        tags: ["Agentic AI", "RAG", "LLMs", "Multi-agent"],
        link: "https://github.com/prabha-07/Agentic_Audit",
      },
      {
        title: "Personalized Qwen 2.5 LLM Fine-tuning",
        description:
          "Quantized a Qwen 2.5 base model and fine-tuned it on data from local app usage to personalize the model.",
        tags: ["Qwen 2.5", "Quantization", "Fine-tuning", "LLMs"],
        link: "https://thellmstore-qno3.onrender.com/index.html",
        linkLabel: "View Project",
      },
    ],
  },
  {
    title: "Analytics and Applied ML",
    projects: [
      {
        title: "Dimensionality Reduction & Clustering",
        description: "Comprehensive analysis of image data through dimensionality reduction (PCA, t-SNE, LLE, UMAP), clustering (K-Means, GMM) and generative modeling techniques.",
        tags: ["PCA", "t-SNE", "UMAP", "K-Means", "GMM"],
        link: "https://github.com/prabha-07/Dimensionality-reduction-clustering-and-generative-modeling-of-image-data",
      },
      {
        title: "Multi-class Classification Comparison",
        description: "In-depth comparison of classification algorithms (Softmax, SVM, Random Forest, Ensemble) with hyperparameter tuning on the Dry Bean Dataset, achieving 93% average F-1 score.",
        tags: ["SVM", "Random Forest", "Ensemble", "Classification"],
        link: "https://github.com/prabha-07/Multi-class-classification-using-SVM-RF-Ensemble-and-their-evaluation",
      },
      {
        title: "Powerlifting Performance Prediction",
        description: "Predictive modeling to forecast powerlifting performance using Wilks Score. Achieved 2.7% average prediction error using regression ML techniques including Linear Regression, Ridge, Lasso, and Gradient Boosting.",
        tags: ["Machine Learning", "Regression", "Python", "Scikit-learn"],
        link: "https://github.com/prabha-07/Predictive-Modeling-for-Powerlifting-Performance-Using-Regression-ML-techniques",
      },
      {
        title: "Fourier Sine Wave Visualizer",
        description: "Browser-based visualizer that performs Fourier Transform on audio files using Python (Flask + librosa + scipy), then animates individual sine wave components in sync with playback.",
        tags: ["Python", "Flask", "JavaScript", "Signal Processing"],
        link: "https://github.com/prabha-07/Fourier-Sine-Wave-Visualizer",
      },
      {
        title: "Canal Discharge Prediction",
        description: "ML techniques to predict water discharge in Thevara-Perandoor canal using historical rainfall data. Leveraged SARIMA, LSTM, SANN and FNN neural network models.",
        tags: ["Time Series", "LSTM", "SARIMA", "Neural Networks"],
        link: "https://github.com/prabha-07/Canal-Discharge-Prediction-using-SARIMA-LSTM-FNN-SANN",
      },
    ],
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-4">
          <span className="text-sm text-muted-foreground uppercase tracking-wider">Featured Projects</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Things I've <span className="text-gradient">Built</span>
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          A selection of projects showcasing my expertise in agentic AI, machine learning, and data engineering
        </p>

        <div className="max-w-6xl mx-auto space-y-12">
          {projectCategories.map((category) => (
            <div key={category.title}>
              <h3 className="text-xl font-semibold mb-5 text-sky-700 dark:text-primary">{category.title}</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.projects.map((project) => (
                  <div
                    key={project.title}
                    className="group bg-card rounded-2xl border border-border p-6 card-hover relative overflow-hidden"
                  >
                    <h4 className="font-semibold text-lg mb-3">{project.title}</h4>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag text-xs">{tag}</span>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                    >
                      {project.linkLabel ?? "View on GitHub"} <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
