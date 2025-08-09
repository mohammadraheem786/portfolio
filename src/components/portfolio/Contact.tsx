import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "mohammadraheem359@gmail.com",
      href: "mailto:mohammadraheem359@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 7780468200",
      href: "tel:+917780468200"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Hyderabad, India",
      href: "https://maps.google.com/?q=Hyderabad,India"
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/mohammadraheem786",
      color: "hover:text-gray-400"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mohammad-raheem-400783294/",
      color: "hover:text-blue-500"
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Want to collaborate or have a question? <br />
            Reach out directly via email or phone, or connect with me on GitHub or LinkedIn!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="space-y-8 max-w-xl mx-auto"
        >
          {/* Contact Information */}
          <Card className="bg-gradient-to-br from-card/70 to-accent/10 backdrop-blur-sm border border-border/50 shadow-md">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-foreground">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {contactInfo.map((info) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-3 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors duration-300 group"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">{info.label}</div>
                    <div className="font-medium group-hover:text-primary transition-colors duration-300">
                      {info.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </CardContent>
          </Card>

          {/* Social Media Links */}
          <Card className="bg-gradient-to-br from-card/70 to-secondary/10 backdrop-blur-sm border border-border/50 shadow-md">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-foreground">Connect with Me</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 p-3 rounded-lg bg-muted/20 hover:bg-muted/40 transition-all duration-300 group ${social.color}`}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <social.icon className="w-5 h-5 transition-colors duration-300" />
                    <span className="font-medium transition-colors duration-300">
                      {social.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Response Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 shadow-inner">
              <CardContent className="p-6 text-center">
                <h3 className="text-lg font-semibold mb-2 text-primary">Quick Response Guaranteed</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  I typically respond to messages within 24 hours. For urgent queries, feel free to connect on LinkedIn or call directly.
                </p>
                <div className="flex justify-center">
                  <Badge className="bg-primary/20 text-primary border-primary/30 shadow">
                    Usually responds in a few hours
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;