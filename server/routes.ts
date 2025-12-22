import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import Stripe from "stripe";

// Initialize Stripe (will fail gracefully if no key)
const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

// Get client IP for geolocation
function getClientIp(req: Request): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string") {
    return forwarded.split(",")[0].trim();
  }
  return req.socket.remoteAddress || "unknown";
}

// Fetch country from IP using free geolocation API
async function getCountryFromIp(ip: string): Promise<{ country: string; countryCode: string }> {
  try {
    // Use ipapi.co free tier
    const response = await fetch(`https://ipapi.co/${ip}/json/`);
    if (!response.ok) {
      throw new Error("IP lookup failed");
    }
    const data = await response.json();
    return {
      country: data.country_name || "Unknown",
      countryCode: data.country_code || "XX",
    };
  } catch (error) {
    console.error("IP geolocation error:", error);
    return { country: "Unknown", countryCode: "XX" };
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Get stats (total wasted and waster count)
  app.get("/api/stats", async (req: Request, res: Response) => {
    try {
      const stats = await storage.getTotalWasted();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  // Get recent wasters for Wall of Shame
  app.get("/api/wasters", async (req: Request, res: Response) => {
    try {
      const wasters = await storage.getRecentWasters(50);
      res.json(wasters);
    } catch (error) {
      console.error("Error fetching wasters:", error);
      res.status(500).json({ error: "Failed to fetch wasters" });
    }
  });

  // Get country leaderboard
  app.get("/api/leaderboard", async (req: Request, res: Response) => {
    try {
      const leaderboard = await storage.getCountryLeaderboard();
      res.json(leaderboard);
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      res.status(500).json({ error: "Failed to fetch leaderboard" });
    }
  });

  // Create Stripe checkout session
  app.post("/api/checkout", async (req: Request, res: Response) => {
    if (!stripe) {
      return res.status(503).json({ 
        error: "Payment processing is not configured. Please add your Stripe API key." 
      });
    }

    try {
      const { name, reason } = req.body;
      
      // Get country from IP
      const clientIp = getClientIp(req);
      const { country, countryCode } = await getCountryFromIp(clientIp);

      // Create Stripe checkout session
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: "A Digital High Five",
                description: "Digital Performance Access Fee - 10 seconds of pure waste",
              },
              unit_amount: 100, // $1.00 in cents
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: `${req.protocol}://${req.get("host")}/thanks?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${req.protocol}://${req.get("host")}/`,
        statement_descriptor: "GOT-A-DOLLAR-G",
        metadata: {
          name: name || "",
          reason: reason || "",
          country,
          countryCode,
        },
      });

      // Store waster record (pending payment)
      await storage.createWaster({
        name: name || null,
        reason: reason || null,
        country,
        countryCode,
        stripeSessionId: session.id,
        amount: 100,
      });

      res.json({ url: session.url, sessionId: session.id });
    } catch (error) {
      console.error("Checkout error:", error);
      res.status(500).json({ error: "Failed to create checkout session" });
    }
  });

  // Verify payment
  app.get("/api/verify-payment", async (req: Request, res: Response) => {
    if (!stripe) {
      return res.json({ 
        success: true, 
        message: "Payment processing is not configured, but here's your thank you anyway!",
        name: "Anonymous Waster"
      });
    }

    try {
      const sessionId = req.query.session_id as string;
      if (!sessionId) {
        return res.status(400).json({ error: "No session ID provided" });
      }

      // Retrieve session from Stripe
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      
      if (session.payment_status !== "paid") {
        return res.status(400).json({ error: "Payment not completed" });
      }

      // Get waster record
      const waster = await storage.getWasterBySessionId(sessionId);
      
      const metadata = session.metadata || {};

      res.json({
        success: true,
        name: metadata.name || "Anonymous Waster",
        message: "Your dollar has been received and will be spent on something appropriately stupid.",
      });
    } catch (error) {
      console.error("Payment verification error:", error);
      res.status(500).json({ error: "Failed to verify payment" });
    }
  });

  return httpServer;
}
