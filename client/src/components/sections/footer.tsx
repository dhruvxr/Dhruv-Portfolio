import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-[hsl(218,27%,12%)]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-[hsl(215,16%,59%)] mb-4 md:mb-0">
            © 2025 Dhruv Pabbi – Built with passion
          </p>
          
          <div className="flex space-x-6">
            <motion.a
              href="https://www.linkedin.com/in/dhruv-pabbi-b498172b9/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[hsl(215,16%,59%)] hover:text-[hsl(188,94%,42%)] transition-colors duration-300"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Linkedin className="text-xl" />
            </motion.a>
            <motion.a
              href="https://github.com/dhruvxr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[hsl(215,16%,59%)] hover:text-[hsl(188,94%,42%)] transition-colors duration-300"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Github className="text-xl" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
