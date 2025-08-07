import { motion } from "framer-motion";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Projects from "@/components/sections/projects";
import Experience from "@/components/sections/experience";
import Skills from "@/components/sections/skills";
import Resume from "@/components/sections/resume";
import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[hsl(227,71%,5%)] text-[hsl(210,40%,98%)] overflow-x-hidden"
    >
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Resume />
      <Contact />
      <Footer />
    </motion.div>
  );
}
