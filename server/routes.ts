import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./auth";
import { 
  insertFoodPostSchema, insertReservationSchema,
  type InsertFoodPost, type InsertReservation 
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Remove password from response
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Food post routes
  app.post("/api/food-posts", isAuthenticated, async (req: any, res) => {
    try {
      const foodPostData = insertFoodPostSchema.parse({
        ...req.body,
        donorId: req.user.id,
        availableUntil: new Date(req.body.availableUntil)
      });

      const foodPost = await storage.createFoodPost(foodPostData);
      
      // Award points for donation
      await storage.updateUserPoints(req.user.id, 50);
      await storage.checkAndAwardBadges(req.user.id);

      res.status(201).json(foodPost);
    } catch (error) {
      console.error("Create food post error:", error);
      res.status(400).json({ message: "Invalid food post data" });
    }
  });

  app.get("/api/food-posts", async (req, res) => {
    try {
      const foodPosts = await storage.getActiveFoodPosts();
      res.json(foodPosts);
    } catch (error) {
      console.error("Get food posts error:", error);
      res.status(500).json({ message: "Failed to fetch food posts" });
    }
  });

  app.get("/api/food-posts/:id", async (req, res) => {
    try {
      const foodPost = await storage.getFoodPost(req.params.id);
      if (!foodPost) {
        return res.status(404).json({ message: "Food post not found" });
      }
      res.json(foodPost);
    } catch (error) {
      console.error("Get food post error:", error);
      res.status(500).json({ message: "Failed to fetch food post" });
    }
  });

  app.get("/api/my-posts", isAuthenticated, async (req: any, res) => {
    try {
      const foodPosts = await storage.getFoodPostsByDonor(req.user.id);
      res.json(foodPosts);
    } catch (error) {
      console.error("Get my posts error:", error);
      res.status(500).json({ message: "Failed to fetch your posts" });
    }
  });

  // Reservation routes
  app.post("/api/reservations", isAuthenticated, async (req: any, res) => {
    try {
      const reservationData = insertReservationSchema.parse({
        ...req.body,
        recipientId: req.user.id
      });

      // Check if food post exists and is available
      const foodPost = await storage.getFoodPost(reservationData.foodPostId);
      if (!foodPost) {
        return res.status(404).json({ message: "Food post not found" });
      }

      if (!foodPost.isActive || foodPost.isReserved) {
        return res.status(400).json({ message: "Food post is no longer available" });
      }

      if (new Date() > foodPost.availableUntil) {
        return res.status(400).json({ message: "Food post has expired" });
      }

      const reservation = await storage.createReservation(reservationData);
      
      // Mark food post as reserved
      await storage.updateFoodPostStatus(reservationData.foodPostId, true, true);
      
      // Award points for pickup
      await storage.updateUserPoints(req.user.id, 25);
      await storage.checkAndAwardBadges(req.user.id);

      res.status(201).json(reservation);
    } catch (error) {
      console.error("Create reservation error:", error);
      res.status(400).json({ message: "Failed to create reservation" });
    }
  });

  app.get("/api/my-reservations", isAuthenticated, async (req: any, res) => {
    try {
      const reservations = await storage.getReservationsByUser(req.user.id);
      res.json(reservations);
    } catch (error) {
      console.error("Get reservations error:", error);
      res.status(500).json({ message: "Failed to fetch reservations" });
    }
  });

  app.patch("/api/reservations/:id/status", isAuthenticated, async (req: any, res) => {
    try {
      const { status } = req.body;
      const reservation = await storage.getReservation(req.params.id);
      
      if (!reservation) {
        return res.status(404).json({ message: "Reservation not found" });
      }

      // Only the recipient or donor can update status
      if (reservation.recipientId !== req.user.id && reservation.foodPost.donorId !== req.user.id) {
        return res.status(403).json({ message: "Not authorized" });
      }

      await storage.updateReservationStatus(req.params.id, status);
      
      // If completed, award extra points and mark food post as inactive
      if (status === 'completed') {
        await storage.updateUserPoints(reservation.recipientId, 10);
        await storage.updateFoodPostStatus(reservation.foodPostId, false, true);
      }

      res.json({ message: "Status updated successfully" });
    } catch (error) {
      console.error("Update reservation status error:", error);
      res.status(500).json({ message: "Failed to update status" });
    }
  });

  // User routes
  app.get("/api/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUserWithBadges(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Remove password from response
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Get profile error:", error);
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  // Update profile route
  app.patch("/api/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const updateData = req.body;
      
      // Validate required fields
      const updateSchema = z.object({
        firstName: z.string().min(1, "First name is required"),
        lastName: z.string().min(1, "Last name is required"),
        email: z.string().email("Invalid email address"),
        userType: z.enum(['donor', 'ngo', 'volunteer']),
        phone: z.string().optional(),
        address: z.string().optional(),
      });

      const validatedData = updateSchema.parse(updateData);
      
      const updatedUser = await storage.updateUser(userId, validatedData);
      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Remove password from response
      const { password, ...userWithoutPassword } = updatedUser;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Update profile error:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Leaderboard routes
  app.get("/api/leaderboard", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const leaderboard = await storage.getLeaderboard(limit);
      
      // Remove passwords from response
      const cleanLeaderboard = leaderboard.map(user => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
      });
      
      res.json(cleanLeaderboard);
    } catch (error) {
      console.error("Get leaderboard error:", error);
      res.status(500).json({ message: "Failed to fetch leaderboard" });
    }
  });

  // Stats routes
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      console.error("Get stats error:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Badges routes
  app.get("/api/badges", async (req, res) => {
    try {
      const badges = await storage.getBadges();
      res.json(badges);
    } catch (error) {
      console.error("Get badges error:", error);
      res.status(500).json({ message: "Failed to fetch badges" });
    }
  });

  // Initialize default badges
  app.post("/api/init-badges", async (req, res) => {
    try {
      const defaultBadges = [
        { name: "First Donation", description: "Posted your first food donation", icon: "fas fa-star", requirement: 1, type: "donation" },
        { name: "Community Helper", description: "Completed 10 food rescues", icon: "fas fa-trophy", requirement: 10, type: "pickup" },
        { name: "Super Contributor", description: "Made 25 donations", icon: "fas fa-crown", requirement: 25, type: "donation" },
        { name: "Points Master", description: "Earned 1000 points", icon: "fas fa-medal", requirement: 1000, type: "points" },
        { name: "Waste Warrior", description: "Made 50 donations", icon: "fas fa-shield-alt", requirement: 50, type: "donation" },
      ];

      const createdBadges = [];
      for (const badge of defaultBadges) {
        const created = await storage.createBadge(badge);
        createdBadges.push(created);
      }

      res.json({ message: "Badges initialized", badges: createdBadges });
    } catch (error) {
      console.error("Init badges error:", error);
      res.status(500).json({ message: "Failed to initialize badges" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
