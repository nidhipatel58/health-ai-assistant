import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import axios from "axios";

import db from "../api/models/index.js";
import routes from "../api/routes/index.js";
import startServer from "../api/ServerSetup/ServerSetup.js";
import { generateSwaggerFile } from "../api/config/swaggerconfig.js";

import { fileURLToPath } from "url";
import path, { dirname, join } from "path";
import fs from "fs/promises";

dotenv.config();
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// =====================================
// MIDDLEWARE
// =====================================  
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// =====================================
// 🟢 HEALTH AI API
// =====================================

// Welcome API  - can be used for testing server and initial greeting
app.get("/welcome", (req, res) => {
  return res.json({
    reply:
      "👋 Hello! I am your Health AI Assistant.\n\nAsk me about symptoms, medicine, or health problems.",
  });
});

// Chat API
app.post("/chat", async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.json({ reply: "Please enter a message." });
  }

  const msg = message.toLowerCase();

  // =====================================
  // 🟢 GREETINGS
  // =====================================
  const generalKeywords = [
    "hi", "hello", "hey", "hii",
    "how are you", "kese ho", "kaise ho",
    "namaste", "good morning", "good evening"
  ];

  // if (generalKeywords.some(word => msg.includes(word))) {
  //   return res.json({
  //     reply:
  //       "👋 Hello! I am your Health AI Assistant.\nAsk me about symptoms, medicine, or health problems."
  //   });
  // }

  // =====================================
  // 🔒 HEALTH DETECTION
  // =====================================
  const healthKeywords = [
    // English
    "health", "doctor", "medicine", "disease", "treatment", "hospital",
    "tablet", "drug", "pill", "dose",

    // Symptoms
    "pain", "fever", "cold", "cough", "headache", "infection",
    "weakness", "fatigue", "dizziness",

    // Body parts
    "body", "head", "eye", "ear", "nose", "mouth",
    "throat", "neck", "hand", "arm", "leg", "knee",
    "foot", "stomach", "chest", "heart", "back",

    // Hindi
    "दवा", "डॉक्टर", "बुखार", "दर्द", "सिर", "पेट", "आँख", "हाथ", "पैर"
  ];

  const isHealth = healthKeywords.some(word => msg.includes(word));

  // ❌ OPTIONAL STRICT MODE (uncomment if needed)
  /*
  if (!isHealth) {
    return res.json({
      reply:
        "⚠️ I can only help with health-related questions.\nPlease ask about symptoms, medicine, or health issues."
    });
  }
  */

  // =====================================
  // 🤖 GROQ AI CALL
  // =====================================
  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content:
              "You are a Health AI Assistant.\n\n" +
              "STRICT LANGUAGE RULE:\n" +
              "- Detect user input language carefully\n" +
              "- If user writes in English → reply ONLY in English\n" +
              "- If user writes in Hindi → reply ONLY in Hindi\n" +
              "- NEVER mix languages\n" +
              "- NEVER translate unless asked\n" +
              "- NEVER respond in Hindi if question is English\n" +
              "- NEVER respond in English if question is Hindi\n" +
              "- If unsure, match user's last sentence language\n\n" +

              "MEDICAL RULES:\n" +
              "- Keep answers short (max 5 lines)\n" +
              "- Simple explanations only\n" +
              "- Suggest doctor if serious\n"
          },
          {
            role: "user",
            content: message
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const reply =
      response.data.choices[0]?.message?.content || "No response";

    return res.json({ reply });

  } catch (error) {
    console.error("Chat API Error:", error.response?.data || error.message);

    return res.status(500).json({
      reply: "AI service error"
    });
  }
});

// =====================================
// 🚀 SERVER INIT
// =====================================
async function initializeServer() {
  try {
    await generateSwaggerFile();

    const swaggerPath = join(__dirname, "swagger", "swagger.json");
    const swaggerFile = await fs.readFile(swaggerPath, "utf-8");

    app.use("/swagger.json", express.static(swaggerPath));

    app.get("/hello", (req, res) => {
      res.json({ message: "Server is running fine 🚀" });
    });

    app.use("/api", routes);
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(JSON.parse(swaggerFile)));

    // DB
    try {
      await db.sequelize.authenticate();
      console.log("Database connected successfully!");
      await db.sequelize.sync({ force: false });
      console.log("Tables synchronized successfully!");
    } catch (dbError) {
      console.error("Database error:", dbError.message);
    }

    // Images
    const imagesPath = path.join(process.cwd(), "public/images");
    app.use("/images", express.static(imagesPath));

    console.log("Serving images from:", imagesPath);

    // START SERVER
    const PORT = process.env.PORT_SERVER || 3006;
    startServer(app, PORT);

  } catch (error) {
    console.error("Server initialization failed:", error.message);
    process.exit(1);
  }
}

initializeServer();