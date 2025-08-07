import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: "Languages",
    icon: "💻",
    skills: [
      { name: "JavaScript", color: "bg-yellow-500/20 text-yellow-400" },
      { name: "Python", color: "bg-blue-500/20 text-blue-400" },
      { name: "HTML", color: "bg-red-500/20 text-red-400" },
      { name: "CSS", color: "bg-purple-500/20 text-purple-400" },
      { name: "SQL", color: "bg-orange-500/20 text-orange-400" }
    ]
  },
  {
    title: "Frameworks",
    icon: "🔧",
    skills: [
      { name: "React", color: "bg-cyan-500/20 text-cyan-400" },
      { name: "React Native", color: "bg-purple-500/20 text-purple-400" },
      { name: "Node.js", color: "bg-green-500/20 text-green-400" },
      { name: "Next.js", color: "bg-gray-500/20 text-gray-400" }
    ]
  },
  {
    title: "Tools",
    icon: "🛠️",
    skills: [
      { name: "Firebase", color: "bg-yellow-500/20 text-yellow-400" },
      { name: "Figma", color: "bg-pink-500/20 text-pink-400" },
      { name: "Git", color: "bg-red-500/20 text-red-400" },
      { name: "VS Code", color: "bg-blue-500/20 text-blue-400" }
    ]
  },
  {
    title: "Concepts",
    icon: "💡",
    skills: [
      { name: "REST APIs", color: "bg-green-500/20 text-green-400" },
      { name: "UI/UX", color: "bg-purple-500/20 text-purple-400" },
      { name: "CRUD", color: "bg-orange-500/20 text-orange-400" },
      { name: "Agile", color: "bg-cyan-500/20 text-cyan-400" },
      { name: "OOP", color: "bg-indigo-500/20 text-indigo-400" }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[hsl(229,39%,9%)]/30">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16 gradient-text"
        >
          Skills & Technologies
        </motion.h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-[hsl(229,39%,9%)] border-[hsl(218,27%,12%)] rounded-xl h-full">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-6 text-[hsl(188,94%,42%)] flex items-center">
                    <span className="text-2xl mr-2">{category.icon}</span>
                    {category.title}
                  </h3>
                  <div className="space-y-3">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                        viewport={{ once: true }}
                        whileHover={{ y: -2 }}
                        className="cursor-pointer"
                      >
                        <Badge
                          className={`${skill.color} px-3 py-2 rounded-lg text-center transition-all duration-300 w-full block hover:shadow-lg hover:shadow-[hsl(188,94%,42%)]/20`}
                          variant="secondary"
                        >
                          {skill.name}
                        </Badge>
                      </motion.div>
                    ))}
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
