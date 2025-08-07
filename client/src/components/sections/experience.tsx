import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const experiences = [
  {
    title: "Volunteer Developer",
    company: "Shifa",
    period: "Jan 2025 – Present",
    description: "Developing Firebase backend solutions and UI components using Agile methodology for community mental health support platform.",
    color: "bg-[hsl(188,94%,42%)]"
  },
  {
    title: "Volunteer Developer",
    company: "FitForecast",
    period: "Mar – Apr 2025",
    description: "Built Next.js web application integrating weather APIs and image upload functionality for outfit recommendations based on weather conditions.",
    color: "bg-[hsl(203,89%,53%)]"
  },
  {
    title: "Volunteer Developer",
    company: "MyCalculator App",
    period: "Mar – Apr 2025",
    description: "Designed and built a mobile calculator app using Expo, React Native, and TypeScript. Implemented three key modules: basic arithmetic calculator, graph generator for equations, and a unit converter with responsive UI/UX and accessibility focus.",
    color: "bg-[hsl(188,94%,42%)]"
  },
  {
    title: "Hardware Associate / Customer Service",
    company: "RONA",
    period: "Jun 2024 – Aug 2025",
    description: "Delivered exceptional in-store customer service and product knowledge in tools, hardware, and seasonal departments. Assisted customers with DIY project guidance and managed POS transactions in a fast-paced retail environment.",
    color: "bg-[hsl(203,89%,53%)]"
  },
  {
    title: "Admin Intern",
    company: "Equium Group",
    period: "Apr – May 2024",
    description: "Managed data entry processes and facilitated tenant communication systems to improve operational efficiency.",
    color: "bg-[hsl(188,94%,42%)]"
  },
  {
    title: "Social Media Manager",
    company: "AMYgration",
    period: "2023 – Present",
    description: "Developing analytics-based content strategies and managing social media presence to increase engagement and reach.",
    color: "bg-[hsl(203,89%,53%)]"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16 gradient-text"
        >
          Experience
        </motion.h2>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 h-full w-0.5 bg-gradient-to-b from-[hsl(188,94%,42%)] to-[hsl(203,89%,53%)] transform md:-translate-x-1/2"></div>
          
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative flex items-center mb-12"
            >
              {/* Timeline dot */}
              <div className={`absolute left-4 md:left-1/2 w-4 h-4 ${experience.color} rounded-full transform md:-translate-x-1/2 border-4 border-[hsl(227,71%,5%)] z-10`}></div>
              
              {/* Content */}
              <div className={`ml-12 md:ml-0 ${index % 2 === 0 ? 'md:w-1/2 md:pr-8 md:text-right' : 'md:w-1/2 md:pl-8 md:ml-auto'}`}>
                <Card className="bg-[hsl(229,39%,9%)] border-[hsl(218,27%,12%)] rounded-xl hover:border-[hsl(188,94%,42%)]/50 transition-colors duration-300">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-[hsl(188,94%,42%)] mb-2">
                      {experience.title}
                    </h3>
                    <h4 className="text-lg font-medium mb-2 text-[hsl(210,40%,98%)]">
                      {experience.company}
                    </h4>
                    <p className="text-[hsl(215,16%,59%)] text-sm mb-3">
                      {experience.period}
                    </p>
                    <p className="text-[hsl(215,16%,59%)] leading-relaxed">
                      {experience.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
