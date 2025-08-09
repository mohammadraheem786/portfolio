import { motion } from "framer-motion";
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { Briefcase, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Experience = () => {
  const experiences = [
    {
      title: "Backend Developer Intern",
      company: "Devaus Software Solutions (Remote)",
      period: "2025",
      type: "work",
      description: "Developing and deploying RESTful APIs for EdTech modules, securing endpoints with JWT authentication, and collaborating cross-functionally in an Agile environment.",
      technologies: ["ReactJS","Node.js", "Express.js", "MongoDB", "JWT", "Authentication", "Agile","Authorization"],
      icon: Briefcase,
      color: "#3b82f6"
    },
  ];

  const certifications = [
    {
      title: "Managed Services Launchpad Program – Cloud",
      issuer: "PwC Acceleration Center India",
      date: "July 2025",
      description: "Completed a hands-on training program focused on cloud-managed services, enterprise IT environments, and scalable infrastructure solutions.",
      skills: ["Cloud Computing", "Managed Services", "Enterprise IT", "Scalable Infrastructure"]
    },
    {
      title: "Data Analytics Essentials",
      issuer: "Cisco Networking Academy",
      date: "2024",
      description: "Gained foundational knowledge of data analytics, data visualization, data wrangling, and using analytics tools to drive data-driven decision making.",
      skills: ["Data Analytics", "Data Visualization", "Data Wrangling", "Analytics Tools"]
    },
    {
      title: "Java Programming",
      issuer: "Simplilearn",
      date: "2024",
      description: "Covered core Java programming concepts including OOP, data structures, and application development.",
      skills: ["Java", "Object-Oriented Programming", "Core Java", "Application Development"]
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-text bg-clip-text text-transparent">
            Experience & Journey
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            My professional journey showcasing growth as a developer, along with continuous learning and upskilling through hands-on programs and certifications.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <VerticalTimeline lineColor="rgba(59, 130, 246, 0.3)">
            {experiences.map((exp, index) => (
              <VerticalTimelineElement
                key={index}
                className="vertical-timeline-element--work"
                contentStyle={{
                  background: 'rgba(6, 6, 6, 0.8)',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  borderRadius: '12px',
                  backdropFilter: 'blur(10px)',
                  color: '#fff',
                  boxShadow: '0 0 20px rgba(59, 130, 246, 0.1)'
                }}
                contentArrowStyle={{ 
                  borderRight: '7px solid rgba(6, 6, 6, 0.8)' 
                }}
                date={exp.period}
                dateClassName="text-primary"
                iconStyle={{ 
                  background: exp.color, 
                  color: '#fff',
                  boxShadow: `0 0 20px ${exp.color}40`
                }}
                icon={<exp.icon />}
              >
                <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                <h4 className="text-primary font-medium mb-3">{exp.company}</h4>
                <p className="text-gray-300 leading-relaxed mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="outline" 
                      className="border-primary/30 text-primary text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-semibold text-center mb-12 text-foreground">
            Certifications & Achievements
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                          <Award className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg group-hover:text-primary transition-colors duration-300">
                            {cert.title}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {cert.date}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      {cert.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill) => (
                        <Badge 
                          key={skill} 
                          variant="secondary" 
                          className="text-xs bg-muted/50"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;