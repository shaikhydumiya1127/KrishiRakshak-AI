import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import type { Request, Response, NextFunction } from "express";
dotenv.config({ path: ".env.local" });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("plant_history.db");

function createRateLimiter(windowMs: number, maxRequests: number) {
  const requests = new Map<string, { count: number; resetAt: number }>();

  return (req: Request, res: Response, next: NextFunction) => {
    const key = `${req.ip || "unknown"}:${req.method}:${req.path}`;
    const now = Date.now();
    const existing = requests.get(key);

    if (!existing || now > existing.resetAt) {
      requests.set(key, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }

    if (existing.count >= maxRequests) {
      const retryAfterSeconds = Math.ceil((existing.resetAt - now) / 1000);
      res.setHeader("Retry-After", String(retryAfterSeconds));
      res.status(429).json({ error: "Too many requests. Please try again shortly." });
      return;
    }

    existing.count += 1;
    requests.set(key, existing);
    next();
  };
}

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS scan_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    disease_name TEXT,
    confidence REAL,
    description TEXT,
    treatment TEXT,
    image_data TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS community_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    author TEXT NOT NULL,
    question TEXT NOT NULL,
    image_data TEXT,
    likes INTEGER DEFAULT 0,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS community_comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER NOT NULL,
    comment TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES community_posts(id) ON DELETE CASCADE
  )
`);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '10mb' }));
  const communityReadLimiter = createRateLimiter(60_000, 60);
  const communityWriteLimiter = createRateLimiter(60_000, 30);

  // API Routes

  // Gemini API configuration — key stays on the backend
  const geminiApiKey = process.env.GEMINI_API_KEY;

  const aiRateLimiter = createRateLimiter(60_000, 10);

  // Plant disease detection
  app.post("/api/ai/analyze", aiRateLimiter, async (req, res) => {
    try {
      if (!geminiApiKey) {
        res.status(500).json({ error: "Gemini API key is not configured." });
        return;
      }

      const { base64Image, language = "English" } = req.body;

      if (typeof base64Image !== "string" || !base64Image.trim()) {
        res.status(400).json({ error: "Plant image is required." });
        return;
      }

      const imageParts = base64Image.match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/);
      const mimeType = imageParts?.[1] || "image/jpeg";
      const imageData = imageParts?.[2] || base64Image;

      if (imageData.length > 12_000_000) {
        res.status(413).json({ error: "Image is too large." });
        return;
      }

      const ai = new GoogleGenAI({ apiKey: geminiApiKey });

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{
          parts: [
            {
              text: `Analyze this plant image for diseases. Act as a professional plant pathologist. Provide the response in ${String(language).slice(0, 40)}. If a disease is found, identify it. If healthy, state "Healthy". Return diseaseName, confidence, description, treatmentSteps, youtubeSearchQuery, and structuredInfo containing cause, spread, and prevention.`
            },
            {
              inlineData: {
                mimeType,
                data: imageData
              }
            }
          ]
        }],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              diseaseName: { type: Type.STRING },
              confidence: { type: Type.NUMBER },
              description: { type: Type.STRING },
              treatmentSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              youtubeSearchQuery: { type: Type.STRING },
              structuredInfo: {
                type: Type.OBJECT,
                properties: {
                  cause: { type: Type.STRING },
                  spread: { type: Type.STRING },
                  prevention: { type: Type.STRING }
                },
                required: ["cause", "spread", "prevention"]
              }
            },
            required: [
              "diseaseName",
              "confidence",
              "description",
              "treatmentSteps",
              "youtubeSearchQuery",
              "structuredInfo"
            ]
          }
        }
      });

      res.json(JSON.parse(response.text || "{}"));
    } catch (error: any) {
      console.error("Plant analysis error:", error);
      const message = String(error?.message || "");
      if (message.includes("429") || message.toLowerCase().includes("quota")) {
        res.status(429).json({ error: "QUOTA_EXCEEDED" });
        return;
      }
      res.status(500).json({ error: "Plant analysis failed. Please try again." });
    }
  });

  // AI farming assistant chat
  app.post("/api/ai/chat", aiRateLimiter, async (req, res) => {
    try {
      if (!geminiApiKey) {
        res.status(500).json({ error: "Gemini API key is not configured." });
        return;
      }

      const { message, language = "English" } = req.body;

      if (typeof message !== "string" || !message.trim()) {
        res.status(400).json({ error: "Message is required." });
        return;
      }

      if (message.length > 4000) {
        res.status(400).json({ error: "Message is too long." });
        return;
      }

      const ai = new GoogleGenAI({ apiKey: geminiApiKey });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{
          role: "user",
          parts: [{ text: message.trim() }]
        }],
        config: {
          systemInstruction: `You are a helpful plant care assistant. Respond in ${String(language).slice(0, 40)}. Keep answers concise and practical.`
        }
      });

      res.json({ text: response.text || "" });
    } catch (error: any) {
      console.error("Assistant chat error:", error);
      const message = String(error?.message || "");
      if (message.includes("429") || message.toLowerCase().includes("quota")) {
        res.status(429).json({ error: "QUOTA_EXCEEDED" });
        return;
      }
      res.status(500).json({ error: "Assistant request failed. Please try again." });
    }
  });

  app.get("/api/history", (req, res) => {
    try {
      const history = db.prepare("SELECT * FROM scan_history ORDER BY timestamp DESC LIMIT 20").all();
      res.json(history);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch history" });
    }
  });

  app.post("/api/history", (req, res) => {
    const { disease_name, confidence, description, treatment, image_data } = req.body;
    try {
      const stmt = db.prepare(`
        INSERT INTO scan_history (disease_name, confidence, description, treatment, image_data)
        VALUES (?, ?, ?, ?, ?)
      `);
      stmt.run(disease_name, confidence, description, treatment, image_data);
      res.status(201).json({ success: true });
    } catch (error) {
      console.error("DB Error:", error);
      res.status(500).json({ error: "Failed to save history" });
    }
  });

  app.delete("/api/history", (req, res) => {
    try {
      db.prepare("DELETE FROM scan_history").run();
      res.status(200).json({ success: true });
    } catch (error) {
      console.error("DB Error:", error);
      res.status(500).json({ error: "Failed to clear history" });
    }
  });

  app.get("/api/community/posts", communityReadLimiter, (req, res) => {
    try {
      const rawPage = Number(req.query.page);
      const rawLimit = Number(req.query.limit);
      const rawSort = typeof req.query.sort === "string" ? req.query.sort : "newest";
      const sort = rawSort === "most-liked" ? "most-liked" : "newest";
      const orderBy = sort === "most-liked"
        ? "likes DESC, timestamp DESC"
        : "timestamp DESC";
      const page = Number.isFinite(rawPage) && rawPage > 0 ? Math.floor(rawPage) : 1;
      const limit = Number.isFinite(rawLimit) && rawLimit > 0
        ? Math.min(Math.floor(rawLimit), 20)
        : 8;
      const offset = (page - 1) * limit;

      const countRow = db
        .prepare("SELECT COUNT(*) as total FROM community_posts")
        .get() as { total: number };
      const total = countRow?.total ?? 0;

      const posts = db
        .prepare(
          `SELECT id, author, question, image_data, likes, timestamp
           FROM community_posts
           ORDER BY ${orderBy}
           LIMIT ? OFFSET ?`
        )
        .all(limit, offset) as Array<{
        id: number;
        author: string;
        question: string;
        image_data: string | null;
        likes: number;
        timestamp: string;
      }>;

      if (posts.length === 0) {
        res.json({
          items: [],
          page,
          limit,
          total,
          hasMore: false
        });
        return;
      }

      const postIds = posts.map((post) => post.id);
      const placeholders = postIds.map(() => "?").join(", ");
      const comments = db
        .prepare(
          `SELECT post_id, comment
           FROM community_comments
           WHERE post_id IN (${placeholders})
           ORDER BY timestamp ASC`
        )
        .all(...postIds) as Array<{ post_id: number; comment: string }>;

      const commentsByPost = comments.reduce<Record<number, string[]>>((acc, row) => {
        if (!acc[row.post_id]) acc[row.post_id] = [];
        acc[row.post_id].push(row.comment);
        return acc;
      }, {});

      const items = posts.map((post) => ({
          id: post.id,
          author: post.author,
          question: post.question,
          image: post.image_data || undefined,
          likes: post.likes,
          comments: commentsByPost[post.id] || []
        }));

      res.json({
        items,
        page,
        limit,
        total,
        sort,
        hasMore: offset + items.length < total
      });
    } catch (error) {
      console.error("Community fetch error:", error);
      res.status(500).json({ error: "Failed to fetch community posts" });
    }
  });

  app.post("/api/community/posts", communityWriteLimiter, (req, res) => {
    const { author, question, image } = req.body;

    if (!question || typeof question !== "string" || !question.trim()) {
      res.status(400).json({ error: "Question is required" });
      return;
    }

    if (question.trim().length > 500) {
      res.status(400).json({ error: "Question is too long" });
      return;
    }

    const safeAuthor = typeof author === "string" && author.trim() ? author.trim() : "Anonymous Grower";
    const safeQuestion = question.trim();
    const safeImage = typeof image === "string" ? image : null;

    try {
      const stmt = db.prepare(
        `INSERT INTO community_posts (author, question, image_data)
         VALUES (?, ?, ?)`
      );
      const result = stmt.run(safeAuthor, safeQuestion, safeImage);

      res.status(201).json({
        id: Number(result.lastInsertRowid),
        author: safeAuthor,
        question: safeQuestion,
        image: safeImage || undefined,
        likes: 0,
        comments: []
      });
    } catch (error) {
      console.error("Community create post error:", error);
      res.status(500).json({ error: "Failed to create post" });
    }
  });

  app.post("/api/community/posts/:id/like", communityWriteLimiter, (req, res) => {
    const postId = Number(req.params.id);
    if (!Number.isInteger(postId) || postId <= 0) {
      res.status(400).json({ error: "Invalid post id" });
      return;
    }

    try {
      const updateResult = db
        .prepare("UPDATE community_posts SET likes = likes + 1 WHERE id = ?")
        .run(postId);

      if (updateResult.changes === 0) {
        res.status(404).json({ error: "Post not found" });
        return;
      }

      const row = db
        .prepare("SELECT likes FROM community_posts WHERE id = ?")
        .get(postId) as { likes: number } | undefined;

      res.json({ likes: row?.likes ?? 0 });
    } catch (error) {
      console.error("Community like error:", error);
      res.status(500).json({ error: "Failed to like post" });
    }
  });

  app.post("/api/community/posts/:id/comments", communityWriteLimiter, (req, res) => {
    const postId = Number(req.params.id);
    const { comment } = req.body;

    if (!Number.isInteger(postId) || postId <= 0) {
      res.status(400).json({ error: "Invalid post id" });
      return;
    }

    if (!comment || typeof comment !== "string" || !comment.trim()) {
      res.status(400).json({ error: "Comment is required" });
      return;
    }

    if (comment.trim().length > 300) {
      res.status(400).json({ error: "Comment is too long" });
      return;
    }

    try {
      const exists = db
        .prepare("SELECT id FROM community_posts WHERE id = ?")
        .get(postId) as { id: number } | undefined;

      if (!exists) {
        res.status(404).json({ error: "Post not found" });
        return;
      }

      const safeComment = comment.trim();
      db.prepare(
        `INSERT INTO community_comments (post_id, comment)
         VALUES (?, ?)`
      ).run(postId, safeComment);

      res.status(201).json({ comment: safeComment });
    } catch (error) {
      console.error("Community comment error:", error);
      res.status(500).json({ error: "Failed to add comment" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
