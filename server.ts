import 'dotenv/config';
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI ROUTINE GENERATOR ENDPOINT
  app.post("/api/ai/suggest-plan", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({
          error: "GEMINI_API_KEY environment variable is missing. Please configure it in AI Studio secrets.",
          fallback: true
        });
      }

      const { goal, experience, daysPerWeek, equipment, muscleFocus } = req.body;

      const ai = new GoogleGenAI({ apiKey });

      const prompt = `You are an expert Certified Strength and Conditioning Specialist (CSCS).
Create a structured training plan based on the user's requirements:
- Goal: ${goal || 'Hypertrophy & Muscle Building'}
- Experience Level: ${experience || 'Intermediate'}
- Frequency: ${daysPerWeek || 3} days per week
- Available Equipment: ${equipment || 'Dumbbell and Barbell'}
- Targeted Muscle Focus: ${muscleFocus ? muscleFocus.join(', ') : 'Full Body'}

Return ONLY valid JSON matching this schema format (no markdown formatting, no text before or after):
{
  "name": "Name of Plan",
  "description": "Short 2 sentence breakdown of the routine strategy.",
  "category": "Hypertrophy",
  "muscleFocus": ["Chest", "Back", "Quads"],
  "exercises": [
    {
      "exerciseName": "Barbell Bench Press",
      "muscleGroup": "Chest",
      "equipment": "Barbell",
      "targetSets": 4,
      "targetRepsRange": "8-10",
      "defaultWeight": 60,
      "targetRestSeconds": 90
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      const text = response.text || '';
      // Clean potential code fences
      const jsonText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const planData = JSON.parse(jsonText);

      return res.json({ success: true, plan: planData });
    } catch (err: any) {
      console.error("AI Plan Generation Error:", err);
      return res.status(500).json({ error: err.message || "Failed to generate AI plan." });
    }
  });

  // AI PROGRESS OVERLOAD ANALYZER ENDPOINT
  app.post("/api/ai/analyze-progress", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({
          error: "GEMINI_API_KEY environment variable is missing.",
          fallback: true
        });
      }

      const { recentLogs, exerciseName } = req.body;

      const ai = new GoogleGenAI({ apiKey });

      const prompt = `You are a fitness coach analyzing workout performance data.
Exercise to analyze: ${exerciseName || 'Overall Routine'}
Recent workout session logs data: ${JSON.stringify(recentLogs || []).slice(0, 2000)}

Provide:
1. Short analysis of current strength trajectory.
2. 3 specific action steps for progressive overload (e.g. weight increments, tempo, set additions).
3. Recommended target weight and rep range for the next workout.

Keep the advice direct, encouraging, and actionable in bullet points.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      return res.json({ success: true, advice: response.text });
    } catch (err: any) {
      console.error("AI Progress Analysis Error:", err);
      return res.status(500).json({ error: err.message || "Failed to generate AI advice." });
    }
  });

  // Vite Middleware in dev, static serving in prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
