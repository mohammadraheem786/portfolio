import { HelmetProvider, Helmet } from "react-helmet-async";
import Navigation from "./Navigation";
import Hero from "./Hero";
import About from "./About";
import Projects from "./Projects";
import Skills from "./Skills";
import Experience from "./Experience";
import ContentCreator from "./ContentCreator";
import Contact from "./Contact";
import Footer from "./Footer";

const Portfolio = () => {
  return (
    <HelmetProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Helmet>
          <title>Mohammad Raheem - MERN Stack Developer | Tech Lead | Content Creator</title>
          <meta 
            name="description" 
            content="Mohammad Raheem is a MERN Stack Developer, Tech-Lead Intern at Liquidity Systems, and Content Creator. Passionate about building innovative web solutions and sharing knowledge." 
          />
          <meta name="keywords" content="MERN Stack Developer, React Developer, Node.js, MongoDB, Tech Lead, Content Creator, Full Stack Developer, JavaScript, TypeScript" />
          <meta name="author" content="Mohammad Raheem" />
          
          {/* Open Graph / Facebook */}
          <meta property="og:type" content="website" />
          <meta property="og:title" content="Mohammad Raheem - MERN Stack Developer | Tech Lead | Content Creator" />
          <meta property="og:description" content="MERN Stack Developer, Tech-Lead Intern, and Content Creator passionate about building innovative web solutions." />
          <meta property="og:url" content="https://mohammadraheem.dev" />
          <meta property="og:image" content="https://mohammadraheem.dev/og-image.jpg" />
          
          {/* Twitter */}
          <meta property="twitter:card" content="summary_large_image" />
          <meta property="twitter:title" content="Mohammad Raheem - MERN Stack Developer" />
          <meta property="twitter:description" content="MERN Stack Developer, Tech-Lead Intern, and Content Creator passionate about building innovative web solutions." />
          <meta property="twitter:image" content="https://mohammadraheem.dev/og-image.jpg" />
          
          {/* Additional SEO */}
          <meta name="robots" content="index, follow" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <link rel="canonical" href="https://mohammadraheem.dev" />
          
          {/* JSON-LD Structured Data */}
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Mohammad Raheem",
              "jobTitle": "MERN Stack Developer",
              "worksFor": {
                "@type": "Organization",
                "name": "Liquidity Systems Pvt Ltd"
              },
              "url": "https://mohammadraheem.dev",
              "sameAs": [
                "https://github.com/mohammadraheem",
                "https://linkedin.com/in/mohammadraheem",
                "https://instagram.com/thunder_strike_771",
                "https://youtube.com/@thunder_strike_771"
              ],
              "knowsAbout": [
                "JavaScript",
                "React.js",
                "Node.js",
                "MongoDB",
                "Express.js",
                "TypeScript",
                "MERN Stack Development",
                "Content Creation",
                "Video Editing"
              ]
            })}
          </script>
        </Helmet>

        <Navigation />
        
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <ContentCreator />
          <Contact />
        </main>
        
        <Footer />
      </div>
    </HelmetProvider>
  );
};

export default Portfolio;