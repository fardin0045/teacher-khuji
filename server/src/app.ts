import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import pinoHttp from "pino-http";
import { allowedOrigins, env } from "./config/env";
import { logger } from "./lib/logger";
import { errorHandler, notFoundHandler } from "./middleware/error-handler";
import { catalogRouter } from "./routes/catalog.routes";
import { prisma } from "./lib/prisma";
import { asyncHandler } from "./utils/async-handler";

export function createApp() {
  const app = express();
  const apiRouter = express.Router();

  app.disable("x-powered-by");
  app.use(pinoHttp({ logger }));
  app.use(helmet());
  app.use(cors({
    credentials: true,
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error("Origin not allowed"));
    },
  }));
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: false, limit: "1mb" }));

  apiRouter.get("/health", (_request, response) => {
    response.status(200).json({ status: "ok", service: "teacher-khuji-api", timestamp: new Date().toISOString() });
  });

  apiRouter.get("/ready", asyncHandler(async (_request, response) => {
    if (!env.DATABASE_URL) {
      response.status(503).json({ status: "not_ready", database: "not_configured" });
      return;
    }

    await prisma.$queryRaw`SELECT 1`;
    response.status(200).json({ status: "ready", database: "connected" });
  }));

  apiRouter.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 120,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { error: { code: "RATE_LIMITED", message: "Too many requests. Please try again later." } },
  }));

  apiRouter.use("/catalog", catalogRouter);
  app.use("/api/v1", apiRouter);
  app.use(notFoundHandler);
  app.use(errorHandler);

  if (env.NODE_ENV === "development") {
    logger.info({ allowedOrigins }, "API CORS allowlist configured");
  }

  return app;
}
