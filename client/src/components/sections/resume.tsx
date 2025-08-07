import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";

export default function Resume() {
  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Dhruv_Pabbi_Resume.pdf';
    link.click();
  };

  return (
    <section id="resume" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-8 gradient-text"
        >
          Resume
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="bg-[hsl(229,39%,9%)] border-[hsl(218,27%,12%)] rounded-xl p-8 mb-8">
            <CardContent className="p-0">
              <div className="text-center">
                <h3 className="text-2xl font-semibold mb-6 text-[hsl(188,94%,42%)]">
                  Education
                </h3>
                <div className="space-y-4 mb-8">
                  <Card className="bg-[hsl(227,71%,5%)]/50 rounded-lg">
                    <CardContent className="p-6">
                      <h4 className="text-lg font-medium text-[hsl(210,40%,98%)]">
                        Software Development Diploma
                      </h4>
                      <p className="text-[hsl(215,16%,59%)]">
                        Southern Alberta Institute of Technology (SAIT)
                      </p>
                      <p className="text-[hsl(215,16%,59%)] text-sm">
                        2024 – 2025
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="bg-[hsl(227,71%,5%)]/50 rounded-lg">
                    <CardContent className="p-6">
                      <h4 className="text-lg font-medium text-[hsl(210,40%,98%)]">
                        High School Diploma
                      </h4>
                      <p className="text-[hsl(215,16%,59%)]">
                        Apeejay School, Jalandhar Punjab, India
                      </p>
                      <p className="text-[hsl(215,16%,59%)] text-sm">
                        2020 – 2023
                      </p>
                    </CardContent>
                  </Card>
                </div>
                
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <FileText className="text-6xl text-[hsl(188,94%,42%)] mb-4 mx-auto" />
                </motion.div>
                <p className="text-[hsl(215,16%,59%)] mb-6">
                  Download my complete resume with detailed project descriptions, 
                  technical skills, and professional experience.
                </p>
                <Button
                  onClick={downloadResume}
                  className="bg-gradient-to-r from-[hsl(188,94%,42%)] to-[hsl(203,89%,53%)] text-white px-8 py-4 rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
                  size="lg"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF Resume
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
