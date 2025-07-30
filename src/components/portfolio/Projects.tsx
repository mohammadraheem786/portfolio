import { motion } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, Play } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Drive Clone (Backend)",
      description: "A comprehensive cloud storage solution with file upload, sharing, and management capabilities. Built with Node.js, Express, and MongoDB with JWT authentication.",
      image: "/api/placeholder/400/250",
      technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "Multer", "AWS S3"],
      githubUrl: "https://github.com/mohammadraheem/drive-clone-backend",
      liveUrl: "https://drive-clone-demo.vercel.app",
      featured: true
    },
    {
      title: "YouTube Video Summarizer",
      description: "AI-powered tool that extracts and summarizes key points from YouTube videos. Uses NLP to provide concise summaries and timestamps.",
      image: "/api/placeholder/400/250",
      technologies: ["Python", "React", "OpenAI API", "YouTube API", "Flask"],
      githubUrl: "https://github.com/mohammadraheem/youtube-summarizer",
      liveUrl: "https://youtube-summarizer-demo.vercel.app",
      featured: true
    },
    {
      title: "URL Shortener",
      description: "Modern URL shortening service with analytics, custom aliases, and QR code generation. Features real-time click tracking and user dashboards.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "Node.js", "MongoDB", "Redis", "Chart.js"],
      githubUrl: "https://github.com/mohammadraheem/url-shortener",
      liveUrl: "https://short-url-demo.vercel.app",
      featured: false
    },
    {
      title: "Bubble Game",
      description: "Interactive browser game with smooth animations and score tracking. Features responsive design and local storage for high scores.",
      image: "/api/placeholder/400/250",
      technologies: ["JavaScript", "HTML5", "CSS3", "Canvas API", "GSAP"],
      githubUrl: "https://github.com/mohammadraheem/bubble-game",
      liveUrl: "https://bubble-game-demo.vercel.app",
      featured: false
    },
    {
      title: "Portfolio Website",
      description: "This responsive portfolio website built with React, TypeScript, and Tailwind CSS. Features animations, dark mode, and optimized performance.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      githubUrl: "https://github.com/mohammadraheem/portfolio",
      liveUrl: "https://mohammadraheem.dev",
      featured: false
    },
    {
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates, file attachments, and team collaboration features.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "Node.js", "Socket.io", "PostgreSQL", "Redux"],
      githubUrl: "https://github.com/mohammadraheem/task-manager",
      liveUrl: "https://task-manager-demo.vercel.app",
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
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
            Here are some of my recent projects that showcase my skills in full-stack development, 
            from backend APIs to interactive frontend experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={project.featured ? "md:col-span-2 lg:col-span-2" : ""}
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group hover:shadow-glow">
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {project.featured && (
                      <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                        Featured
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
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

                <CardFooter className="p-6 pt-0">
                  <div className="flex gap-3 w-full">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-primary/20 hover:border-primary hover:bg-primary/10"
                      asChild
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-primary hover:bg-primary-glow shadow-glow hover:shadow-xl transition-all duration-300"
                      asChild
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    </Button>
                  </div>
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