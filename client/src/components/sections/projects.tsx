import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Shifa",
    description: "Mobile app built with React Native and Firebase providing community support for mental health awareness and peer connections.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    technologies: ["React Native", "Firebase", "Community"],
    githubUrl: "#",
    demoUrl: "#",
    colors: {
      tech1: "bg-[hsl(188,94%,42%)]/20 text-[hsl(188,94%,42%)]",
      tech2: "bg-[hsl(203,89%,53%)]/20 text-[hsl(203,89%,53%)]",
      tech3: "bg-purple-500/20 text-purple-400"
    }
  },
  {
    title: "FitForecast",
    description: "Web application that recommends outfits based on weather conditions using Next.js and OpenWeatherMap API integration.",
    image: "https://images.unsplash.com/photo-1504691342899-4d92b50853e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    technologies: ["Next.js", "Weather API", "Fashion"],
    githubUrl: "#",
    demoUrl: "#",
    colors: {
      tech1: "bg-[hsl(188,94%,42%)]/20 text-[hsl(188,94%,42%)]",
      tech2: "bg-[hsl(203,89%,53%)]/20 text-[hsl(203,89%,53%)]",
      tech3: "bg-green-500/20 text-green-400"
    }
  },
  {
    title: "MyCalculator App",
    description: "Comprehensive Expo-based mobile application featuring calculator functionality, graph plotting capabilities, and unit converter tools.",
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    technologies: ["Expo", "React Native", "Math Tools"],
    githubUrl: "#",
    demoUrl: "#",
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
                <div className="relative overflow-hidden rounded-t-xl">
                  <img
                    src={project.image}
                    alt={`${project.title} interface`}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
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
                  
                  <div className="flex gap-3">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-[hsl(188,94%,42%)]/20 text-[hsl(188,94%,42%)] hover:bg-[hsl(188,94%,42%)] hover:text-white transition-colors duration-300 border-[hsl(188,94%,42%)]/30"
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        GitHub
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-[hsl(203,89%,53%)]/20 text-[hsl(203,89%,53%)] hover:bg-[hsl(203,89%,53%)] hover:text-white transition-colors duration-300 border-[hsl(203,89%,53%)]/30"
                    >
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Demo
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
