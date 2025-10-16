import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertLocationRequestSchema, 
  insertFoodieApplicationSchema,
  insertAdvertiserApplicationSchema 
} from "@shared/schema";
import { z } from "zod";
import "./types";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Location Requests
  app.post("/api/location-requests", async (req, res) => {
    try {
      const data = insertLocationRequestSchema.parse(req.body);
      const locationRequest = await storage.createLocationRequest(data);
      res.json(locationRequest);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error creating location request:", error);
      res.status(500).json({ error: "Failed to create location request" });
    }
  });

  app.get("/api/location-requests", async (req, res) => {
    try {
      const requests = await storage.getAllLocationRequests();
      res.json(requests);
    } catch (error) {
      console.error("Error fetching location requests:", error);
      res.status(500).json({ error: "Failed to fetch location requests" });
    }
  });

  // Foodie Applications
  app.post("/api/foodie-applications", async (req, res) => {
    try {
      const data = insertFoodieApplicationSchema.parse(req.body);
      const application = await storage.createFoodieApplication(data);
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error creating foodie application:", error);
      res.status(500).json({ error: "Failed to create foodie application" });
    }
  });

  app.get("/api/foodie-applications", async (req, res) => {
    try {
      const applications = await storage.getAllFoodieApplications();
      res.json(applications);
    } catch (error) {
      console.error("Error fetching foodie applications:", error);
      res.status(500).json({ error: "Failed to fetch foodie applications" });
    }
  });

  // Advertiser Applications
  app.post("/api/advertiser-applications", async (req, res) => {
    try {
      const data = insertAdvertiserApplicationSchema.parse(req.body);
      const application = await storage.createAdvertiserApplication(data);
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error creating advertiser application:", error);
      res.status(500).json({ error: "Failed to create advertiser application" });
    }
  });

  app.get("/api/advertiser-applications", async (req, res) => {
    try {
      const applications = await storage.getAllAdvertiserApplications();
      res.json(applications);
    } catch (error) {
      console.error("Error fetching advertiser applications:", error);
      res.status(500).json({ error: "Failed to fetch advertiser applications" });
    }
  });

  // Admin Authentication
  app.post("/api/auth/login", async (req, res) => {
    const { username, password } = req.body;
    
    if (username === "admin" && password === "123456") {
      req.session.isAdmin = true;
      res.json({ success: true, message: "Logged in successfully" });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Failed to logout" });
      }
      res.json({ success: true, message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/me", (req, res) => {
    if (req.session.isAdmin) {
      res.json({ isAdmin: true });
    } else {
      res.json({ isAdmin: false });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
