import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertContactFormSchema, type InsertContactForm } from "@shared/schema";

export default function Contact() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertContactForm>({
    resolver: zodResolver(insertContactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const submitContactForm = useMutation({
    mutationFn: (data: InsertContactForm) => 
      apiRequest('POST', '/api/contact', data),
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Failed to send message",
        description: error.message || "Please try again later.",
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: InsertContactForm) => {
    submitContactForm.mutate(data);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[hsl(229,39%,9%)]/30">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16 gradient-text"
        >
          Get In Touch
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-[hsl(188,94%,42%)]">
              Let's Connect
            </h3>
            <p className="text-lg text-[hsl(215,16%,59%)] mb-8">
              I'm always interested in new opportunities and collaborations. 
              Whether you want to discuss a project, job opportunity, or just say hello, 
              feel free to reach out!
            </p>
            
            <div className="space-y-4">
              <motion.a
                href="https://github.com/dhruvxr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-[hsl(215,16%,59%)] hover:text-[hsl(188,94%,42%)] transition-colors duration-300"
                whileHover={{ x: 10 }}
              >
                <Github className="text-2xl mr-4" />
                <span>github.com/dhruvxr</span>
              </motion.a>
              
              <motion.a
                href="https://www.linkedin.com/in/dhruv-pabbi-b498172b9/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-[hsl(215,16%,59%)] hover:text-[hsl(188,94%,42%)] transition-colors duration-300"
                whileHover={{ x: 10 }}
              >
                <Linkedin className="text-2xl mr-4" />
                <span>linkedin.com/in/dhruv-pabbi-b498172b9</span>
              </motion.a>
              
              <motion.a
                href="mailto:dhruvpabbi@gmail.com"
                className="flex items-center text-[hsl(215,16%,59%)] hover:text-[hsl(188,94%,42%)] transition-colors duration-300"
                whileHover={{ x: 10 }}
              >
                <Mail className="text-2xl mr-4" />
                <span>dhruvpabbi@gmail.com</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="bg-[hsl(229,39%,9%)] border-[hsl(218,27%,12%)] rounded-xl">
              <CardContent className="p-6">
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="block text-sm font-medium text-[hsl(215,16%,59%)] mb-2">
                      Name
                    </Label>
                    <Input
                      id="name"
                      {...form.register("name")}
                      className="w-full bg-[hsl(227,71%,5%)] border-[hsl(218,27%,12%)] rounded-lg text-[hsl(210,40%,98%)] focus:border-[hsl(188,94%,42%)] transition-colors duration-300"
                      placeholder="Your name"
                    />
                    {form.formState.errors.name && (
                      <p className="text-red-400 text-sm mt-1">{form.formState.errors.name.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="block text-sm font-medium text-[hsl(215,16%,59%)] mb-2">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      {...form.register("email")}
                      className="w-full bg-[hsl(227,71%,5%)] border-[hsl(218,27%,12%)] rounded-lg text-[hsl(210,40%,98%)] focus:border-[hsl(188,94%,42%)] transition-colors duration-300"
                      placeholder="your.email@example.com"
                    />
                    {form.formState.errors.email && (
                      <p className="text-red-400 text-sm mt-1">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="message" className="block text-sm font-medium text-[hsl(215,16%,59%)] mb-2">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      rows={4}
                      {...form.register("message")}
                      className="w-full bg-[hsl(227,71%,5%)] border-[hsl(218,27%,12%)] rounded-lg text-[hsl(210,40%,98%)] focus:border-[hsl(188,94%,42%)] transition-colors duration-300 resize-none"
                      placeholder="Tell me about your project or just say hello!"
                    />
                    {form.formState.errors.message && (
                      <p className="text-red-400 text-sm mt-1">{form.formState.errors.message.message}</p>
                    )}
                  </div>
                  
                  <Button
                    type="submit"
                    disabled={submitContactForm.isPending}
                    className="w-full bg-gradient-to-r from-[hsl(188,94%,42%)] to-[hsl(203,89%,53%)] text-white py-3 rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitContactForm.isPending ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
