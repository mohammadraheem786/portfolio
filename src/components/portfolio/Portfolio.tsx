import { Helmet } from "react-helmet-async";
import Navigation from "./Navigation";
import Hero from "./Hero";
import About from "./About";
import Projects from "./Projects";
import Skills from "./Skills";
import Experience from "./Experience";
import Contact from "./Contact";
import Footer from "./Footer";

// Correct path for images inside public folder
const PROFILE_PHOTO_PLACEHOLDER = "/images/profile.jpg";

const Portfolio = () => (
  <>
    <Helmet>
      <title>Mohammad Raheem - Full Stack Developer | Backend Developer Intern </title>
      <meta
        name="description"
        content="Mohammad Raheem is a Full Stack Developer and Backend Developer Intern at Devaus Software Solutions. Experienced in the MERN stack, Java, and building high-performance web applications. Passionate about innovative web solutions and sharing knowledge."
      />
      <meta 
        name="keywords" 
        content="Full Stack Developer, Backend Developer Intern, Java, JavaScript, MERN Stack, React.js, Node.js, MongoDB, Express.js, MySQL, REST API, Git, Agile, Content Creator, Team Player"
      />
      <meta name="author" content="Mohammad Raheem" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content="Mohammad Raheem - Full Stack Developer | Backend Developer Intern | Content Creator" />
      <meta property="og:description" content="Full Stack Developer and Backend Developer Intern at Devaus Software Solutions. MERN stack specialist, Java and C++ programmer, and passionate about building scalable, secure applications." />
      <meta property="og:url" content="https://mohammadraheem.dev" />
      <meta property="og:image" content="https://mohammadraheem.dev/og-image.jpg" />
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content="Mohammad Raheem - Full Stack Developer" />
      <meta property="twitter:description" content="Backend Developer Intern at Devaus Software Solutions. MERN Stack | Java | React | Node.js | MongoDB | MySQL | Content Creator" />
      <meta property="twitter:image" content="https://mohammadraheem.dev/og-image.jpg" />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="canonical" href="https://mohammadraheem.dev" />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Mohammad Raheem",
          "jobTitle": "Full Stack Developer",
          "url": "https://mohammadraheem.dev",
          "sameAs": [
            "https://github.com/mohammadraheem786",
            "https://www.linkedin.com/in/mohammad-raheem"
          ],
          "knowsAbout": [
            "Java",
            "Python",
            "JavaScript",
            "React.js",
            "Node.js",
            "MongoDB",
            "Express.js",
            "MySQL",
            "REST API Development",
            "Authentication",
            "Agile Development",
            "Content Creation"
          ],
          "alumniOf": [
            {
              "@type": "CollegeOrUniversity",
              "name": "Vidya Jyothi Institute of Technology"
            }
          ]
        })}
      </script>
    </Helmet>

    <div className="min-h-screen bg-background text-foreground flex flex-col relative">
      {/* Navigation */}
      <Navigation />

      {/* Responsive Profile Photo */}
      <div className="flex flex-col md:flex-row md:items-start md:gap-6 md:pl-10 mt-6">
        {/* Glowing profile image */}
        <div className="relative flex justify-center md:justify-start">
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full blur-3xl bg-primary opacity-30 animate-pulse"></div>
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full border-4 border-primary shadow-xl bg-muted overflow-hidden hover:scale-105 transition-transform duration-300">
            <img
              src={PROFILE_PHOTO_PLACEHOLDER}
              alt="Mohammad Raheem Profile"
              className="object-cover w-full h-full"
              draggable={false}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  </>
);

export default Portfolio;
