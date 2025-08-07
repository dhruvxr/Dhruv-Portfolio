import { motion } from "framer-motion";

export default function About() {

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16 gradient-text"
        >
          About Me
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <p className="text-lg text-[hsl(215,16%,59%)] mb-6 leading-relaxed">
              I'm a passionate Software Development student at SAIT (Southern Alberta Institute of Technology), 
              based in Calgary, Canada. My journey in tech is driven by a deep commitment to mental health awareness 
              and creating community-driven solutions that make a real difference.
            </p>
            
            <p className="text-lg text-[hsl(215,16%,59%)] mb-8 leading-relaxed">
              I specialize in full-stack development with expertise in React, Firebase, Next.js, and React Native. 
              I believe in building applications that are not just functional, but also secure, scalable, and 
              user-centric.
            </p>
            
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="w-64 h-64 rounded-full bg-gradient-to-br from-[hsl(188,94%,42%)]/30 to-[hsl(203,89%,53%)]/30 border-4 border-[hsl(188,94%,42%)]/30 shadow-2xl hover:scale-105 transition-transform duration-300 flex items-center justify-center">
              <div className="w-56 h-56 rounded-full bg-[hsl(229,39%,9%)] flex items-center justify-center">
                <span className="text-6xl font-bold gradient-text">DP</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
