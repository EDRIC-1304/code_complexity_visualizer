import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/analyze", (req, res) => {
    const { code, language } = req.body;
    
    // Simple mock analysis for now - will implement real logic later
    // Cyclomatic Complexity: 1 + number of decision points
    const decisionPoints = (code.match(/\b(if|for|while|switch|case|&&|\|\|)\b/g) || []).length;
    const complexity = 1 + decisionPoints;
    
    // Readability Score: 0-100
    const lines = code.split('\n');
    const avgLineLength = lines.reduce((acc: number, line: string) => acc + line.length, 0) / lines.length;
    const readability = Math.max(0, Math.min(100, 100 - (avgLineLength / 2) - (lines.length / 10)));

    const insights = [];
    if (complexity > 10) insights.push({ type: 'complexity', text: 'High complexity detected. Consider refactoring into smaller functions.' });
    if (lines.length > 50) insights.push({ type: 'length', text: 'Function length exceeds 50 lines. Splitting this into modular sub-tasks will improve testability.' });
    if (code.includes('var ')) insights.push({ type: 'style', text: 'Use "let" or "const" instead of "var" for better scoping.' });

    res.json({
      complexity,
      readability: Math.round(readability),
      functions: (code.match(/\b(function|=>)\b/g) || []).length || 1,
      insights
    });
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
