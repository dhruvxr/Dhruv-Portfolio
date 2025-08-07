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
      
      // Store the contact form submission
      const contactForm = await storage.createContactForm(validatedData);
      
      // Log the contact form submission (in a real app, you might send an email here)
      console.log("New contact form submission:", {
        id: contactForm.id,
        name: contactForm.name,
        email: contactForm.email,
        message: contactForm.message.substring(0, 100) + "...",
        createdAt: contactForm.createdAt
      });
      
      res.json({ 
        success: true, 
        message: "Contact form submitted successfully",
        id: contactForm.id 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Validation error", 
          errors: error.errors 
        });
      } else {
        console.error("Error submitting contact form:", error);
        res.status(500).json({ 
          success: false, 
          message: "Internal server error" 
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
