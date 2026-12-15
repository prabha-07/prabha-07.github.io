export const AboutSection = () => {
  const stats = [
    { number: "3.5", label: "Years Experience" },
    { number: "15+", label: "Projects Delivered" },
    { number: "2", label: "Certifications" },
    { number: "3.9", label: "GPA (MS)" },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-4">
          <span className="text-sm text-muted-foreground uppercase tracking-wider">About Me</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Turning Data Into <span className="text-gradient">Impact</span>
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl border border-border p-8 md:p-12 mb-12">
            <p className="text-muted-foreground leading-relaxed mb-6">
              I’m a data and analytics engineer with 3.5 years of experience building data pipelines, analyzing marketing performance, and automating reporting. I’m pursuing an M.S. in Data Science at Indiana University Bloomington with a 3.9/4.0 GPA and expect to graduate in May 2027.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              At Viatris, I built a LangGraph proof of concept that replicated a standard SAP extractor and integrated it into an existing Azure Synapse and Azure Data Factory pipeline. I also developed an LLM-powered tool to convert T-SQL stored procedures to PySpark. At LatentView Analytics, I built Power BI and Tableau dashboards, investigated revenue changes, and modeled ad click-through rates. Campaign testing supported 20% year-over-year revenue growth during a seasonal offer window, and reporting automation saved about two hours a day.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I use Databricks, Azure Synapse, and SQL for data engineering, and I work with machine learning, generative AI, LLMs, and agentic AI. I enjoy using analytics and automation to solve practical business problems. At LatentView, I also participated in Toastmasters and corporate social responsibility initiatives.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card bg-card rounded-xl border border-border">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label text-center">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
