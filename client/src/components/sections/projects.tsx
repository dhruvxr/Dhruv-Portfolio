import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github } from "lucide-react";

const projects = [
  {
    title: "Shifa",
    description: "Mobile app built with React Native and Firebase providing community support for mental health awareness and peer connections.",
    technologies: ["React Native", "Firebase", "Community"],
    githubUrl: "https://github.com/Pushpreet01/Shifa",
    colors: {
      tech1: "bg-[hsl(188,94%,42%)]/20 text-[hsl(188,94%,42%)]",
      tech2: "bg-[hsl(203,89%,53%)]/20 text-[hsl(203,89%,53%)]",
      tech3: "bg-purple-500/20 text-purple-400"
    }
  },
  {
    title: "FitForecast",
    description: "Web application that recommends outfits based on weather conditions using Next.js and OpenWeatherMap API integration.",
    technologies: ["Next.js", "Weather API", "Fashion"],
    githubUrl: "https://github.com/dhruvxr/FitForecast",
    colors: {
      tech1: "bg-[hsl(188,94%,42%)]/20 text-[hsl(188,94%,42%)]",
      tech2: "bg-[hsl(203,89%,53%)]/20 text-[hsl(203,89%,53%)]",
      tech3: "bg-green-500/20 text-green-400"
    }
  },
    {
    title: "Choom.AI - AI Live Transcriptor",
    description: "Real-time AI speech transcription platform built for a client, with live speech-to-text, AI question detection, and response generation using Azure OpenAI. Includes a Chrome/Firefox extension for transcription across web pages with session sync.",
    technologies: ["React + TypeScript", "Azure Speech", "Azure OpenAI"],
    githubUrl: "https://github.com/dhruvxr/AI-live-transcriptor",
    colors: {
      tech1: "bg-[hsl(188,94%,42%)]/20 text-[hsl(188,94%,42%)]",
      tech2: "bg-[hsl(203,89%,53%)]/20 text-[hsl(203,89%,53%)]",
      tech3: "bg-orange-500/20 text-orange-400"
    }
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[hsl(229,39%,9%)]/30">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16 gradient-text"
        >
          Featured Projects
        </motion.h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-[hsl(229,39%,9%)] border-[hsl(218,27%,12%)] rounded-xl hover:border-[hsl(188,94%,42%)]/50 transition-all duration-500 hover:transform hover:-translate-y-2 hover:shadow-xl hover:shadow-black/30 group">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-[hsl(188,94%,42%)]">
                    {project.title}
                  </h3>
                  <p className="text-[hsl(215,16%,59%)] mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={tech}
                        className={`px-2 py-1 rounded text-sm ${
                          techIndex === 0 ? project.colors.tech1 :
                          techIndex === 1 ? project.colors.tech2 :
                          project.colors.tech3
                        }`}
                        variant="secondary"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex justify-center">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="bg-[hsl(188,94%,42%)]/20 text-[hsl(188,94%,42%)] hover:bg-[hsl(188,94%,42%)] hover:text-white transition-colors duration-300 border-[hsl(188,94%,42%)]/30 px-8"
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        GitHub
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
