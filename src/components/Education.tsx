import { GraduationCap, Award, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const education = [
    {
      degree: "M.Sc. Mathematics",
      institution: "Indian Institute of Technology Indore",
      year: "2023 - 2025",
      score: "CGPA: 7.89",
    },
    {
      degree: "B.Sc. (Maths, Physics)",
      institution: "University of Allahabad (AU), Uttar Pradesh",
      year: "2020 - 2023",
      score: "68.44%",
    },
  ];

  const achievements = [
    {
      title: "IIT JAM",
      description: "Joint Admission Test for Masters: All India Rank 532 out of 12,716 students",
      year: "2023",
    },
    {
      title: "TOEFL iBT",
      description: "Score of 89, demonstrating English language proficiency for academic studies",
      year: "2025",
    },
  ];

  const leadership = [
    { role: "Club Head of Volleyball at IIT Indore", period: "Aug. 2024 - Jun. 2025" },
    { role: "Captain, Volleyball Team - 57th Inter IIT Sports Meet", period: "Dec. 2024" },
    { role: "Member, Volleyball Team - 56th Inter IIT Sports Meet", period: "Dec. 2023" },
    { role: "Volunteer in IDM 2025 at IIT Indore", period: "14 Mar. 2024" },
  ];

  return (
    <section id="education" className="py-24 bg-card" ref={ref}>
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
              Education & Achievements
            </h2>
          </motion.div>

          {/* Education Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-semibold text-foreground">Education</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {education.map((edu, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="p-6 bg-background border border-border rounded-xl hover:border-accent/50 transition-colors duration-300"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                    <span className="text-sm text-accent font-medium whitespace-nowrap ml-2">{edu.year}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-2">{edu.institution}</p>
                  <p className="text-sm font-medium text-foreground bg-accent/10 inline-block px-3 py-1 rounded-full">{edu.score}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-5 h-5 text-accent" />
                <h3 className="text-xl font-semibold text-foreground">Achievements</h3>
              </div>
              <div className="space-y-4">
                {achievements.map((ach, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="p-6 bg-background border border-border rounded-xl hover:border-accent/50 transition-colors duration-300"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-foreground">{ach.title}</h4>
                      <span className="text-sm text-accent font-medium">{ach.year}</span>
                    </div>
                    <p className="text-muted-foreground text-sm">{ach.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Leadership */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Trophy className="w-5 h-5 text-accent" />
                <h3 className="text-xl font-semibold text-foreground">Position of Responsibility</h3>
              </div>
              <div className="space-y-3">
                {leadership.map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
                    className="flex items-start gap-3 p-4 bg-background border border-border rounded-lg hover:border-accent/50 transition-colors duration-300"
                  >
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-foreground text-sm">{item.role}</p>
                      <p className="text-xs text-muted-foreground mt-1">{item.period}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
