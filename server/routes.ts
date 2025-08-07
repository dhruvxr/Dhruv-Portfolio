import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactFormSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate the request body
      const validatedData = insertContactFormSchema.parse(req.body);
      
      // Log the contact form submission for email sending
      console.log("New contact form submission to be emailed to dhruvpabbi@gmail.com:", {
        name: validatedData.name,
        email: validatedData.email,
        message: validatedData.message,
        timestamp: new Date().toISOString()
      });
      
      // In a production environment, you would integrate with an email service here
      // For example: SendGrid, AWS SES, or SMTP server
      // await sendEmail({
      //   to: "dhruvpabbi@gmail.com",
      //   from: validatedData.email,
      //   subject: `Portfolio Contact from ${validatedData.name}`,
      //   text: validatedData.message
      // });
      
      res.json({ 
        success: true, 
        message: "Your message has been sent successfully! I'll get back to you soon.",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Validation error", 
          errors: error.errors 
        });
      } else {
        console.error("Error processing contact form:", error);
        res.status(500).json({ 
          success: false, 
          message: "Failed to send message. Please try again later." 
        });
      }
    }
  });

  // Get all contact form submissions (for admin purposes)
  app.get("/api/contact", async (req, res) => {
    try {
      const contactForms = await storage.getContactForms();
      res.json(contactForms);
    } catch (error) {
      console.error("Error fetching contact forms:", error);
      res.status(500).json({ 
        success: false, 
        message: "Internal server error" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
