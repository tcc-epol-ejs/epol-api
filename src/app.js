import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import candidatosRoutes from "./routes/candidatos.routes.js";
import partidosRoutes from "./routes/partidos.routes.js";
import perguntasRoutes from "./routes/perguntas.routes.js";
import respostasRoutes from "./routes/respostasMatch.routes.js";
import favoritosRoutes from "./routes/favoritos.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

const allowedOrigins = [
  "http://localhost:5173", // front local (Vite). Se for CRA, use 3000
  process.env.FRONTEND_URL, // front em produção (Vercel)
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/candidatos", candidatosRoutes);
app.use("/api/partidos", partidosRoutes);
app.use("/api/perguntas", perguntasRoutes);
app.use("/api/respostas", respostasRoutes);
app.use("/api/favoritos", favoritosRoutes);
app.use(errorHandler);

export default app;
