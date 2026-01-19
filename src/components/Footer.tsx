import { Mail, MapPin, ExternalLink, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <footer className="py-16 bg-primary text-primary-foreground" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="w-12 h-0.5 bg-accent mx-auto mb-8" />
          
          <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-6">
            Let's Connect
          </h2>
          
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            I'm always interested in discussing research collaborations, academic opportunities, 
            or machine learning challenges.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <a 
              href="mailto:akshatm430@gmail.com"
              className="flex items-center gap-2 text-primary-foreground/90 hover:text-accent transition-colors duration-300"
            >
              <Mail className="w-5 h-5" />
              akshatm430@gmail.com
            </a>
            <span className="hidden sm:block text-primary-foreground/40">|</span>
            <div className="flex items-center gap-2 text-primary-foreground/90">
              <MapPin className="w-5 h-5" />
              IIT Indore, India
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 mb-12">
            <a 
              href="https://scholar.google.com/citations?user=xs_aO98AAAAJ&hl=en&oi=sra"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent hover:underline font-medium"
            >
              <ExternalLink className="w-4 h-4" />
              Google Scholar
            </a>
            <a 
              href="https://www.linkedin.com/in/akshat-mishra-6270b32a2/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent hover:underline font-medium"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>

          <div className="border-t border-primary-foreground/20 mt-12 pt-8">
            <p className="text-primary-foreground/60 text-sm">
              © {new Date().getFullYear()} Akshat Mishra. All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
