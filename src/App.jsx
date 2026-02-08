import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Skills from "./sections/Skills";
import Education from "./components/Education";
import Certifications from "./components/Certifications/Certifications";
import Achievements from "./components/Achievements/Achievements";
import Internships from "./components/Internships/Internships";
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Education/>
      <Skills/>
      <Projects />
      <Internships/>
      <Certifications />
      <Achievements/>
      <Contact />
    </>
  );
}
