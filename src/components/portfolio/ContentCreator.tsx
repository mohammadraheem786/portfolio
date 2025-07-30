import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Instagram, Youtube, Play, Edit3, Camera, TrendingUp } from "lucide-react";

const ContentCreator = () => {
  const contentStats = [
    { label: "Instagram Followers", value: "2.5K+", icon: Instagram },
    { label: "YouTube Subscribers", value: "1.2K+", icon: Youtube },
    { label: "Content Views", value: "50K+", icon: Play },
    { label: "Videos Edited", value: "100+", icon: Edit3 },
  ];

  const recentContent = [
    {
      title: "MERN Stack Tutorial Series",
      platform: "YouTube",
      views: "15K",
      duration: "45 min",
      description: "Complete beginner-friendly tutorial on building full-stack applications with MongoDB, Express, React, and Node.js."
    },
    {
      title: "Tech Tips & Tricks",
      platform: "Instagram",
      views: "8.2K",
      duration: "60 sec",
      description: "Quick tech tips and coding tricks shared through engaging Instagram reels with smooth transitions."
    },
    {
      title: "Day in Life of a Developer",
      platform: "Instagram",
      views: "12K",
      duration: "90 sec",
      description: "Behind-the-scenes content showing the daily routine of a tech lead intern and development workflow."
    }
  ];

  const editingSkills = [
    "Adobe Premiere Pro",
    "Motion Graphics",
    "Color Grading",
    "Sound Design",
    "Transitions",
    "Text Animations",
    "Green Screen",
    "Multi-cam Editing"
  ];

  return (
    <section id="content" className="py-20 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-text bg-clip-text text-transparent">
            Content Creation
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Sharing knowledge and building community through engaging tech content. 
            From tutorials to behind-the-scenes, I create content that inspires and educates.
          </p>
        </motion.div>

        {/* Content Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {contentStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-3">
                    <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                      <stat.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Thunder Strike 771 Brand */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-pink-500 to-orange-500">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                  Thunder Strike 771
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  My content creation brand where I share tech tutorials, coding tips, and 
                  behind-the-scenes content. Focused on making complex tech concepts 
                  accessible and engaging for aspiring developers.
                </p>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Content Focus Areas:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      MERN Stack Development Tutorials
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-accent"></div>
                      Career Guidance for Developers
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-tech"></div>
                      Tech Industry Insights
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-orange"></div>
                      Day-in-the-Life Content
                    </li>
                  </ul>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-pink-500/20 text-pink-500 hover:bg-pink-500/10"
                    asChild
                  >
                    <a
                      href="https://instagram.com/thunder_strike_771"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Instagram className="w-4 h-4" />
                      Instagram
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-red-500/20 text-red-500 hover:bg-red-500/10"
                    asChild
                  >
                    <a
                      href="https://youtube.com/@thunder_strike_771"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Youtube className="w-4 h-4" />
                      YouTube
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Video Editing Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/20">
                    <Edit3 className="w-6 h-6 text-purple-500" />
                  </div>
                  Video Editing Expertise
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Proficient in Adobe Premiere Pro with a focus on creating engaging, 
                  high-quality content that resonates with tech audiences.
                </p>
                
                <div className="grid grid-cols-2 gap-2">
                  {editingSkills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="text-xs bg-muted/50 hover:bg-primary/10 hover:text-primary transition-colors duration-300"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="space-y-3 pt-4">
                  <h4 className="font-semibold text-foreground">Signature Style:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Clean, modern transitions</li>
                    <li>• Dynamic text animations</li>
                    <li>• Balanced color grading</li>
                    <li>• Engaging pace and rhythm</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-semibold text-center mb-8 text-foreground">
            Recent Content Highlights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentContent.map((content, index) => (
              <motion.div
                key={content.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg group-hover:text-primary transition-colors duration-300">
                        {content.title}
                      </CardTitle>
                      <Badge variant="outline" className="text-xs">
                        {content.platform}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {content.description}
                    </p>
                    <div className="flex justify-between items-center text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        {content.views} views
                      </span>
                      <span>{content.duration}</span>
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

export default ContentCreator;