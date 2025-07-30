import { motion } from "framer-motion";
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { Briefcase, GraduationCap, Award, Users, Code, Video } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Experience = () => {
  const experiences = [
    {
      title: "Tech-Lead Intern",
      company: "Liquidity Systems Pvt Ltd",
      period: "2024 - Present",
      type: "work",
      description: "Leading a team of developers in building scalable fintech solutions. Implementing best practices, mentoring junior developers, and driving technical decisions for high-impact projects.",
      technologies: ["React", "Node.js", "MongoDB", "Docker", "AWS"],
      icon: Briefcase,
      color: "#3b82f6"
    },
    {
      title: "Campus Ambassador",
      company: "The Student Spot",
      period: "2024 - Present",
      type: "leadership",
      description: "Representing the organization on campus, organizing tech events, and building community engagement among students interested in technology and innovation.",
      technologies: ["Leadership", "Event Management", "Community Building"],
      icon: Users,
      color: "#8b5cf6"
    },
    {
      title: "Content Creator",
      company: "Thunder Strike 771",
      period: "2023 - Present",
      type: "creative",
      description: "Creating engaging tech content, tutorials, and Instagram reels. Developing video editing skills using Adobe Premiere Pro and building an online presence.",
      technologies: ["Adobe Premiere Pro", "Content Strategy", "Social Media"],
      icon: Video,
      color: "#f59e0b"
    },
    {
      title: "Full-Stack Developer",
      company: "Freelance Projects",
      period: "2023 - 2024",
      type: "work",
      description: "Developed various web applications including Drive Clone, URL Shortener, and YouTube Video Summarizer. Gained expertise in MERN stack and modern web technologies.",
      technologies: ["MERN Stack", "REST APIs", "Database Design", "UI/UX"],
      icon: Code,
      color: "#10b981"
    }
  ];

  const certifications = [
    {
      title: "Salesforce Platform Developer I",
      issuer: "Salesforce Trailhead",
      date: "2024",
      credentialId: "SFD-2024-001",
      skills: ["Apex", "Lightning Web Components", "SOQL", "Platform Development"]
    },
    {
      title: "MongoDB Developer Path",
      issuer: "MongoDB University",
      date: "2023",
      credentialId: "MDB-2023-DEV",
      skills: ["MongoDB", "Aggregation", "Indexing", "Performance Optimization"]
    },
    {
      title: "Docker Certified Associate",
      issuer: "Docker",
      date: "2023",
      credentialId: "DCA-2023-CR",
      skills: ["Containerization", "Docker Compose", "Kubernetes Basics", "DevOps"]
    },
    {
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2023",
      credentialId: "AWS-CP-2023",
      skills: ["Cloud Computing", "AWS Services", "Security", "Cost Optimization"]
    }
  ];

  const getIconColor = (type: string) => {
    switch (type) {
      case 'work': return '#3b82f6';
      case 'leadership': return '#8b5cf6';
      case 'creative': return '#f59e0b';
      default: return '#10b981';
    }
  };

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
            My professional journey showcasing growth from developer to tech lead, 
            along with leadership roles and content creation endeavors.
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
                      Credential ID: {cert.credentialId}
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