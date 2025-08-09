import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Briefcase, Users, Video } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Briefcase,
      title: "Backend Developer Intern",
      subtitle: "Devaus Software Solutions (Remote)",
      description:
        "Developing and deploying RESTful APIs for EdTech modules, securing endpoints with JWT authentication, and collaborating cross-functionally in an Agile environment."
    },
    {
      icon: Code,
      title: "MERN Stack Projects",
      subtitle: "Full-Stack Web Development",
      description:
        "Built production-ready applications including a Google Drive Clone, URL Shortener App, and E-commerce Cart, focusing on scalability, security, and clean code."
    },
    {
      icon: Users,
      title: "Diploma Graduate",
      subtitle: "Electronics & Communication, SBTET Board",
      description:
        "Completed diploma with strong academic performance, building foundational knowledge in engineering and technology."
    },
    
  ];

  const skills = [
    "Java", "Python", "JavaScript", "C", "Python (familiar)",
    "React.js", "Node.js", "Express.js", "JSP", "Servlets",
    "MySQL", "MongoDB",
    "REST APIs", "JWT", "Git", "GitHub", "Postman",
    "n8n", "Azure AI Foundry",
    "OOPS", "DSA", "Operating Systems", "DBMS", "Computer Networks",
    "Problem Solving", "Team Collaboration", "Adaptability", "Communication", "Leadership"
  ];

  return (
    <section id="about" className="py-20 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-text bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I am a detail-oriented and performance-focused Full Stack Developer skilled in Java, Python, and modern web technologies. Experienced in designing and developing robust, scalable applications with a strong emphasis on code quality and security. I thrive in collaborative Agile teams and am passionate about continuous learning and sharing knowledge with the tech community.
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-8 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                      <p className="text-primary text-sm mb-3">{item.subtitle}</p>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-semibold mb-8 text-foreground">
            Technologies & Skills
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <Badge
                  variant="secondary"
                  className="px-4 py-2 text-sm bg-card/50 hover:bg-primary/10 hover:text-primary border border-border/50 hover:border-primary/50 transition-all duration-300"
                >
                  {skill}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;