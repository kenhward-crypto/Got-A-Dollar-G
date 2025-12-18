import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import Stripe from "stripe";
import { Resend } from "resend";

// Initialize Stripe (will fail gracefully if no key)
const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2024-06-20" })
  : null;

// Initialize Resend (will fail gracefully if no key)
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

// Stupid use messages for emails
const STUPID_USES = [
  "Your dollar just covered 1/5 of a coffee I'm about to spill, gratias.",
  "This dollar is being put toward a single gold-plated paperclip.",
  "I'm using your dollar to pay someone to tell me I look 'okay' today.",
  "Your dollar funded my attempt to teach a fish how to ride a tiny bicycle.",
  "This will cover the electricity used to display this exact email.",
  "Congratulations! Your dollar is now part of my 'impulse buy' jar.",
  "I'm investing this in a really ugly piece of abstract art.",
  "Your dollar is going toward my collection of slightly damaged fruit.",
];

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

// Send notification emails
async function sendNotificationEmails(
  wasterName: string,
  userEmail?: string,
  friendEmail?: string
): Promise<void> {
  if (!resend) {
    console.log("Resend not configured, skipping emails");
    return;
  }

  const stupidUse = STUPID_USES[Math.floor(Math.random() * STUPID_USES.length)];
  const name = wasterName || "An Anonymous Waster";

  const emailFooter = `\n\n---\nYou received this because ${name} paid $1.00 to annoy you. This is a one-time joke email.`;

  try {
    // Send to user if email provided
    if (userEmail) {
      await resend.emails.send({
        from: "WastedBucks <noreply@wastedbucks.com>",
        to: userEmail,
        subject: "Congratulations! You Wasted a Dollar",
        text: `Hey ${name},\n\nYou actually did it. You wasted $1.00 on absolutely nothing.\n\n${stupidUse}\n\nThank you for your contribution to our "doing nothing useful" fund.\n\nYou're officially a Certified Waster.\n\n- The WastedBucks Team${emailFooter}`,
      });
    }

    // Send to friend if email provided
    if (friendEmail) {
      await resend.emails.send({
        from: "WastedBucks <noreply@wastedbucks.com>",
        to: friendEmail,
        subject: `${name} Wasted $1 and Blamed You`,
        text: `Hello,\n\n${name} just wasted $1.00 on the internet and for some reason, they want you to know about it.\n\n${stupidUse}\n\nWe have no idea what you did to deserve this, but apparently ${name} felt strongly enough to spend actual money to tell you.\n\nCongratulations? We guess?\n\n- The WastedBucks Team${emailFooter}`,
      });
    }
  } catch (error) {
    console.error("Email sending error:", error);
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
      const { name, reason, userEmail, friendEmail } = req.body;
      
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
        metadata: {
          name: name || "",
          reason: reason || "",
          userEmail: userEmail || "",
          friendEmail: friendEmail || "",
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
        userEmail: userEmail || null,
        friendEmail: friendEmail || null,
        stripeSessionId: session.id,
        amount: 100,
      });

      res.json({ url: session.url, sessionId: session.id });
    } catch (error) {
      console.error("Checkout error:", error);
      res.status(500).json({ error: "Failed to create checkout session" });
    }
  });

  // Verify payment and trigger emails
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
      
      // Send notification emails
      const metadata = session.metadata || {};
      await sendNotificationEmails(
        metadata.name || undefined,
        metadata.userEmail || undefined,
        metadata.friendEmail || undefined
      );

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
