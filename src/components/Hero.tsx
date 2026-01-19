import { Mail, GraduationCap, ExternalLink, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import profilePhoto from "@/assets/profile-photo.jpeg";

const Hero = () => {
  // Mathematical symbols and formulas for animation
  const mathSymbols = [
    { symbol: "∑", x: "10%", y: "20%", delay: 0 },
    { symbol: "∫", x: "85%", y: "15%", delay: 0.5 },
    { symbol: "∂", x: "15%", y: "80%", delay: 1 },
    { symbol: "∇", x: "90%", y: "70%", delay: 1.5 },
    { symbol: "π", x: "5%", y: "50%", delay: 2 },
    { symbol: "λ", x: "92%", y: "40%", delay: 0.8 },
    { symbol: "θ", x: "8%", y: "65%", delay: 1.2 },
    { symbol: "σ", x: "88%", y: "85%", delay: 1.8 },
    { symbol: "μ", x: "12%", y: "35%", delay: 2.2 },
    { symbol: "α", x: "95%", y: "25%", delay: 0.3 },
    { symbol: "β", x: "3%", y: "90%", delay: 1.6 },
    { symbol: "φ", x: "85%", y: "55%", delay: 2.5 },
  ];

  const mathFormulas = [
    { text: "f(x) = mx + b", x: "7%", y: "25%", delay: 0.4 },
    { text: "∇·F = 0", x: "88%", y: "30%", delay: 1.2 },
    { text: "e^(iπ) + 1 = 0", x: "10%", y: "70%", delay: 2 },
    { text: "∫₀^∞ e^(-x²)dx", x: "85%", y: "75%", delay: 0.8 },
    { text: "∂f/∂x", x: "5%", y: "40%", delay: 1.5 },
    { text: "Σ(xᵢ - μ)²", x: "92%", y: "50%", delay: 2.3 },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Animated mathematical symbols */}
      <div className="absolute inset-0 pointer-events-none">
        {mathSymbols.map((item, index) => (
          <motion.div
            key={`symbol-${index}`}
            className="absolute text-5xl md:text-6xl font-serif text-primary/30"
            style={{ left: item.x, top: item.y }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: [0.25, 0.4, 0.25],
              y: [0, -30, 0],
              rotate: [0, 10, -10, 0]
            }}
            transition={{
              duration: 8,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {item.symbol}
          </motion.div>
        ))}

        {mathFormulas.map((item, index) => (
          <motion.div
            key={`formula-${index}`}
            className="absolute text-sm md:text-base font-mono text-accent/40"
            style={{ left: item.x, top: item.y }}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0.3, 0.5, 0.3],
              x: [0, 15, 0]
            }}
            transition={{
              duration: 10,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {item.text}
          </motion.div>
        ))}
      </div>

      {/* Subtle geometric background with pulsing effect */}
      <div className="absolute inset-0 opacity-10">
        <motion.div 
          className="absolute top-20 left-10 w-72 h-72 border border-primary rounded-full"
          animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-96 h-96 border border-primary rounded-full"
          animate={{ scale: [1, 0.9, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent rounded-full"
          animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Profile Photo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="relative inline-block">
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-accent/30 shadow-2xl mx-auto">
                <img 
                  src={profilePhoto} 
                  alt="Akshat Mishra"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-lg">
                <GraduationCap className="w-6 h-6 text-accent-foreground" />
              </div>
            </div>
          </motion.div>

          {/* Name with accent line */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
          >
            <div className="inline-block">
              <div className="w-12 h-0.5 bg-accent mx-auto mb-6" />
              <h1 className="text-5xl md:text-7xl font-serif font-semibold tracking-tight text-foreground">
                Akshat Mishra
              </h1>
            </div>
          </motion.div>

          {/* Title */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl md:text-2xl text-muted-foreground font-light mb-4"
          >
            Machine Learning Researcher
          </motion.p>

          {/* Institution */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center gap-2 text-muted-foreground mb-10"
          >
            <GraduationCap className="w-5 h-5 text-accent" />
            <span className="text-lg">M.Sc. Mathematics, IIT Indore</span>
          </motion.div>

          {/* Research focus tags */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {["Robust Learning", "Generative Modeling", "Large Language Models", "Anomaly Detection"].map((tag) => (
              <span 
                key={tag}
                className="px-4 py-2 text-sm border border-border bg-card text-foreground rounded-full hover:border-accent transition-colors duration-300"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a 
              href="mailto:akshatm430@gmail.com"
              className="group flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
            >
              <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              <span className="flex flex-col items-start">
                <span className="text-sm font-semibold">Get in Touch</span>
              </span>
            </a>
            <a 
              href="https://scholar.google.com/citations?user=xs_aO98AAAAJ&hl=en&oi=sra"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-8 py-3.5 border-2 border-primary text-primary rounded-full hover:bg-primary hover:text-primary-foreground hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
            >
              <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              Google Scholar
            </a>
            <a 
              href="https://www.linkedin.com/in/akshat-mishra-6270b32a2/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-8 py-3.5 border-2 border-primary text-primary rounded-full hover:bg-primary hover:text-primary-foreground hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
            >
              <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              LinkedIn
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
