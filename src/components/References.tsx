import { User, Mail, Phone, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const References = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const references = [
    {
      name: "Prof. M. Tanveer",
      title: "Professor",
      department: "Department of Mathematics",
      institution: "Indian Institute of Technology (IIT) Indore",
      email: "mtanveer@iiti.ac.in",
      website: "https://mtanveer.profiles.iiti.ac.in/phd.php",
      phone: "+91 9413259268",
    },
    {
      name: "Dr. Bibekananda Maji",
      title: "Associate Professor",
      department: "Department of Mathematics",
      institution: "Indian Institute of Technology (IIT) Indore",
      email: "bmaji@iiti.ac.in",
      website: "https://sites.google.com/site/bibekiithri87/",
      phone: "+91 8511869294",
    },
  ];

  return (
    <section id="references" className="py-24 bg-background" ref={ref}>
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
              References
            </h2>
            <p className="text-muted-foreground text-lg">
              Academic mentors and supervisors who can provide recommendations.
            </p>
          </motion.div>

          {/* References grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {references.map((ref, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                className="p-6 bg-card border border-border rounded-2xl hover:border-accent/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{ref.name}</h3>
                    <p className="text-sm text-accent">{ref.title}</p>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <p className="text-muted-foreground">{ref.department}</p>
                  <p className="text-muted-foreground">{ref.institution}</p>
                  
                  <div className="pt-4 space-y-2">
                    <a 
                      href={`mailto:${ref.email}`}
                      className="flex items-center gap-2 text-foreground hover:text-accent transition-colors duration-300"
                    >
                      <Mail className="w-4 h-4 text-accent" />
                      {ref.email}
                    </a>
                    <a 
                      href={ref.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-foreground hover:text-accent transition-colors duration-300"
                    >
                      <Globe className="w-4 h-4 text-accent" />
                      Website
                    </a>
                    <div className="flex items-center gap-2 text-foreground">
                      <Phone className="w-4 h-4 text-accent" />
                      {ref.phone}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default References;
