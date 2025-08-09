import { motion } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Drive Clone (Backend)",
      description:
        "A comprehensive cloud storage solution with file upload, sharing, and management capabilities. Built with Node.js, Express, and MongoDB with JWT authentication.",
      technologies: ["ReactJS","Node.js", "Express.js", "MongoDB", "JWT", "Multer", "Cloudinary"],
      githubUrl: "https://github.com/mohammadraheem786/Drive-clone",
      featured: true
    },
    {
      title: "Url Shortner",
      description:
        "Engineered a responsive URL shortener with analytics dashboard and expiration feature. Integrated user authentication, session management, and scalable backend architecture.",
      technologies: ["ReactJS","NodeJs", "ExpressJs", "MongoDB", "JWT","NanoID", "JavaScript"],
      githubUrl: "https://github.com/mohammadraheem786/url-shortener-mern",
      featured: true
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-text bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A glimpse into some of my backend-focused development work. Each project highlights key features and practical implementation using the MERN stack and related technologies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="hover:scale-[1.02] transition-transform duration-300"
            >
              <Card className="h-full bg-card/60 backdrop-blur-sm border border-border/40 hover:border-primary/60 rounded-xl shadow-md hover:shadow-primary/30 transition-all duration-300">
                <CardHeader className="flex justify-between items-start px-6 pt-6">
                  <div className="flex items-center gap-3">
                    {project.featured && (
                      <Badge className="bg-primary text-primary-foreground text-xs">
                        Featured
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="px-6 pb-4">
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="text-xs border-border/50 hover:border-primary/50 transition-colors duration-300"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="px-6 pb-6 pt-0">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-center border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300"
                    asChild
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Github className="w-4 h-4" />
                      View Code
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            size="lg"
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground px-8"
            asChild
          >
            <a
              href="https://github.com/mohammadraheem"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Github className="w-5 h-5" />
              View More on GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
