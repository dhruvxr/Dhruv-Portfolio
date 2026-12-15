import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const experiences = [
  {
    title: "Wireless Consultant Lead",
    company: "Staples, Calgary, AB",
    period: "Aug 2025 – Sep 2026",
    description: "Troubleshot hardware and software issues on laptops, mobile devices, and smartphones, and resolved connectivity, network, and configuration problems for customers. Delivered sales and customer service on wireless plans and devices while meeting sales targets. Supervised a team of 4 associates and trained new staff.",
    color: "bg-[hsl(188,94%,42%)]"
  },
  {
    title: "Volunteer Devloper",
    company: "Shifa, Calgary Islamic Association",
    period: "Jan 2025 – Aug 2025",
    description: "Delivered a mobile-first app supporting mental health and addiction resources, building registration forms, community event listings, and resource modules with React Native, Figma, and Firebase. Took part in Agile standups, sprint reviews, and client documentation.",
    color: "bg-[hsl(188,94%,42%)]"
  },
  {
    title: "Volunteer Devloper",
    company: "Choom.AI",
    period: "May 2025 – Aug 2025",
    description: "Delivered a real-time AI speech transcription platform with AI question detection and response generation using Azure OpenAI. Built a React + TypeScript app with Azure Speech Services and a Chrome/Firefox extension for transcription across web pages with session sync.",
    color: "bg-[hsl(203,89%,53%)]"
  },
  {
    title: "Volunteer Devloper",
    company: "FitForecast",
    period: "Mar 2025 – Apr 2025",
    description: "Built a responsive web app that recommends outfits from real-time weather data (OpenWeatherMap API) using Next.js, React, Tailwind CSS, and Firebase, with authentication, Firestore storage, and image uploads. Deployed on Vercel.",
    color: "bg-[hsl(188,94%,42%)]"
  },
  {
    title: "Administrative Support Assistant",
    company: "RONA, Calgary, AB",
    period: "Jun 2024 – Aug 2025",
    description: "Managed a team of 7, overseeing daily department operations, task assignments, and inventory management. Processed high-volume transactions and handled administrative workflows accurately and efficiently.",
    color: "bg-[hsl(203,89%,53%)]"
  },
  {
    title: "Administrative Assistant (Internship)",
    company: "Equium Group, Calgary, AB",
    period: "Apr 2024 – May 2024",
    description: "Maintained structured documentation and handled sensitive data with confidentiality. Organized electronic filing systems to speed up document retrieval and coordinate maintenance and service requests.",
    color: "bg-[hsl(188,94%,42%)]"
  },
  {
    title: "Web Developer & IT Support (Hybrid)",
    company: "Kundan Traders, India",
    period: "Jun 2023 – May 2024",
    description: "Delivered IT support for internal systems, resolving hardware and software issues for staff. Built and maintained the company website using HTML, CSS, JavaScript, and Tailwind CSS, designed layouts in Figma, and used Firebase for forms and data handling.",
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
