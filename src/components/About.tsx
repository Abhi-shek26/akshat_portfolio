import { BookOpen, Target, Lightbulb, Code, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const interests = [
    "Generative Modelling & Multi-Objective Optimization",
    "Robust learning under noisy, weak, and imperfect supervision",
    "Multimodal and foundation models",
    "Annotation strategies & evaluation under uncertainty",
    "Broad Learning Systems & randomized neural networks",
    "Anomaly detection in high-dimensional data",
  ];

  const researchSkills = [
    "Robust loss design",
    "Error distribution modeling",
    "Stability analysis",
    "Evaluation under noisy labels",
    "Reading and Writing Research articles",
  ];

  const technicalSkills = {
    programming: ["Python", "PyTorch", "C/C++", "R", "MATLAB", "Mathematica"],
    writing: ["LaTeX", "MS Office"],
  };

  const courses = {
    pure: ["Real Analysis", "Linear Algebra", "Complex Analysis", "Group Theory", "Topology", "Functional Analysis", "Galois Theory"],
    applied: ["Ordinary Differential Equations", "Discrete Mathematics", "Probability & Statistics", "Partial Differential Equations", "Computational Techniques", "Numerical Analysis"],
    cs: ["Machine Learning", "Computer Vision", "Theory of Computation", "Graph Theory"],
  };

  return (
    <section id="about" className="py-24 bg-card" ref={ref}>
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
              About My Research
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Exploring the intersection of mathematics and machine learning to build robust, 
              interpretable, and efficient AI systems.
            </p>
          </motion.div>

          {/* Current work highlight */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-secondary/50 border border-border rounded-2xl p-8 mb-12"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Current Focus (Dec. 2025 – Present)</h3>
                <p className="text-sm text-accent mb-2">Ongoing Research – Large Language Models | Supervisor: Prof. M. Tanveer</p>
                <p className="text-muted-foreground leading-relaxed">
                  Working as a research intern on LLM-focused projects involving model compression and 
                  optimization of reasoning (Chain-of-Thought) representations for efficient learning. 
                  Exposure to multimodal data settings with noisy and indirect supervision, motivating 
                  interest in scalable annotation and evaluation strategies.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Research interests grid */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <Lightbulb className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-semibold text-foreground">Research Interests</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {interests.map((interest, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                  className="flex items-start gap-3 p-4 rounded-lg bg-background border border-border hover:border-accent/50 transition-colors duration-300"
                >
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <span className="text-foreground">{interest}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Research Skills */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-semibold text-foreground">Research Skills</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {researchSkills.map((skill) => (
                <span 
                  key={skill}
                  className="px-4 py-2 bg-accent/10 text-accent border border-accent/20 rounded-lg text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Technical Skills */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="border-t border-border pt-12 mb-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <Code className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-semibold text-foreground">Technical Skills</h3>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Programming</p>
                <div className="flex flex-wrap gap-3">
                  {technicalSkills.programming.map((skill) => (
                    <span 
                      key={skill}
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Writing & Documentation</p>
                <div className="flex flex-wrap gap-3">
                  {technicalSkills.writing.map((skill) => (
                    <span 
                      key={skill}
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Key Courses */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="border-t border-border pt-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-semibold text-foreground">Key Courses</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm font-medium text-accent mb-3">Pure Mathematics</p>
                <ul className="space-y-1">
                  {courses.pure.map((course) => (
                    <li key={course} className="text-sm text-muted-foreground flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0" />
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-medium text-accent mb-3">Applied Mathematics</p>
                <ul className="space-y-1">
                  {courses.applied.map((course) => (
                    <li key={course} className="text-sm text-muted-foreground flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0" />
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-medium text-accent mb-3">Computer Science</p>
                <ul className="space-y-1">
                  {courses.cs.map((course) => (
                    <li key={course} className="text-sm text-muted-foreground flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0" />
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
