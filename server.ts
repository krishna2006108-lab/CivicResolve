import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Google Gen AI
const apiKey = process.env.GEMINI_API_KEY || "";
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// API Endpoint to perform Civic Intelligence analysis on an issue
app.post("/api/gemini/analyze", async (req, res) => {
  try {
    const { title, description, category, imageUrl } = req.body;

    if (!ai) {
      // Graceful fallback when API key is missing
      return res.json({
        success: true,
        fallback: true,
        analysis: {
          classification: category || "Civic Infrastructure",
          severity: "MEDIUM",
          priority: "HIGH",
          department: "Public Works",
          riskLevel: "MEDIUM",
          estimatedResponseTime: "24-48 Hours",
          publicImpact: "Moderate impact on local neighborhood commuters.",
          reasoning: "API Key not configured. Using standard dynamic safety classification heuristic.",
          summary: `Analyze & dispatch field officers to inspect ${title || "reported site"}.`
        }
      });
    }

    const prompt = `
      Analyze the following civic issue report submitted by a citizen:
      Title: ${title}
      Description: ${description}
      User Category: ${category || "Unclassified"}

      Perform an expert AI assessment. Provide values that make sense for a civic municipal service.
      Return a clean JSON object following this exact structure:
      {
        "classification": "Specific sub-category (e.g. Pothole, Water Main Break, Streetlight Outage, Illegal Dumping)",
        "severity": "LOW" | "MEDIUM" | "HIGH" | "CRITICAL",
        "priority": "LOW" | "MEDIUM" | "HIGH" | "URGENT",
        "department": "Road" | "Water" | "Electricity" | "Sanitation" | "Traffic",
        "riskLevel": "LOW" | "MEDIUM" | "HIGH" | "SEVERE",
        "estimatedResponseTime": "Time estimate (e.g. '2 hours', '12 hours', '2 days')",
        "publicImpact": "Description of civic impact on citizens and public safety",
        "reasoning": "Reasoning for the assigned severity, risk level, and department allocation",
        "summary": "Concise high-level action summary for dispatching field officers"
      }
    `;

    const contents: any[] = [prompt];

    // If an image is provided in base64, send it to Gemini for multimodal analysis
    if (imageUrl && imageUrl.startsWith("data:image/")) {
      const base64Data = imageUrl.split(",")[1];
      const mimeType = imageUrl.split(";")[0].split(":")[1];
      contents.push({
        inlineData: {
          mimeType,
          data: base64Data,
        },
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            classification: { type: Type.STRING },
            severity: { type: Type.STRING, enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"] },
            priority: { type: Type.STRING, enum: ["LOW", "MEDIUM", "HIGH", "URGENT"] },
            department: { type: Type.STRING, enum: ["Road", "Water", "Electricity", "Sanitation", "Traffic"] },
            riskLevel: { type: Type.STRING, enum: ["LOW", "MEDIUM", "HIGH", "SEVERE"] },
            estimatedResponseTime: { type: Type.STRING },
            publicImpact: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            summary: { type: Type.STRING },
          },
          required: [
            "classification",
            "severity",
            "priority",
            "department",
            "riskLevel",
            "estimatedResponseTime",
            "publicImpact",
            "reasoning",
            "summary",
          ],
        },
      },
    });

    const text = response.text || "{}";
    const analysis = JSON.parse(text.trim());

    res.json({
      success: true,
      analysis,
    });
  } catch (error: any) {
    console.error("Gemini analysis error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to analyze issue report.",
    });
  }
});

// Setup Vite Dev Server / Static Assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[CommunityHero AI Server] running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer();
