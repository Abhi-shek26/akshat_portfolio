import { FileText, ExternalLink, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Publications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const publications = [
    {
      title: "BLS-CIL: Class Imbalance Broad Learning System via Dual Weighting and Layer Trimming",
      authors: "M. Tanveer, A. Mishra, M. Sajid & A. Quadir",
      venue: "Pattern Recognition (Elsevier)",
      status: "Published",
      period: "Aug. 2024 - May 2025",
      supervisor: "Prof. M. Tanveer",
      description: "Developed robust learning methods for class-imbalanced and noisy supervision, proposing trimming-based and dual-weighting schemes that improve stability and generalization under imperfect labels. BLS-CIL employs a dual-level weighting scheme to emphasize minority and representative samples, while BLS-CIL-TRIM proposes a trimming scheme to reduce the influence of extreme sample values. Evaluated on KEEL benchmark datasets, biomedical datasets (BreakHis), and Alzheimer's disease (ADNI) datasets, showing improved robustness, accuracy, and generalization.",
      link: "https://www.sciencedirect.com/science/article/pii/S0031320325016036",
    },
    {
      title: "EDA-OCBLS: An Error-Distribution Aware One-Class Broad Learning System for Anomaly Detection",
      authors: "M. Tanveer, A. Mishra, A. Quadir & M. Sajid",
      venue: "Neural Networks (Elsevier)",
      status: "Under Revision",
      period: "Aug. 2024 - Present",
      supervisor: "Prof. M. Tanveer",
      description: "A novel anomaly detection model designed to handle noisy and outlier-contaminated data. The method improves upon traditional OCBLS by using a loss function that reduces both the average error and the variance of errors, making the model more robust and stable. Evaluated on diverse benchmark datasets, EDA-OCBLS consistently achieved higher accuracy and better generalization than existing one-class classification models.",
      link: null,
    },
  ];

  return (
    <section id="publications" className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="w-12 h-0.5 bg-accent mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
              Projects & Publications
            </h2>
            <p className="text-muted-foreground text-lg">
              Peer-reviewed research contributions in machine learning and pattern recognition.
            </p>
          </motion.div>

          {/* Publications list */}
          <div className="space-y-6">
            {publications.map((pub, index) => (
              <motion.article 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                className="group p-8 bg-card border border-border rounded-2xl hover:border-accent/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        pub.status === "Published" 
                          ? "bg-green-100 text-green-700" 
                          : "bg-amber-100 text-amber-700"
                      }`}>
                        {pub.status === "Published" ? (
                          <span className="flex items-center gap-1">
                            <ExternalLink className="w-3 h-3" />
                            {pub.status}
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {pub.status}
                          </span>
                        )}
                      </span>
                      <span className="text-sm text-muted-foreground">{pub.venue}</span>
                    </div>
                    
                    <div className="text-xs text-accent mb-2">
                      {pub.period} | Supervisor: {pub.supervisor}
                    </div>
                    
                    <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                      {pub.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-3">
                      {pub.authors}
                    </p>
                    
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {pub.description}
                    </p>

                    {pub.link && (
                      <a 
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-4 text-accent hover:underline font-medium"
                      >
                        View Paper
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Publications;
