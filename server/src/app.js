import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { apiLimiter } from "./middleware/rateLimiter.js";
import contactRouter from "./routes/contact.js";
import healthRouter from "./routes/health.js";

const app = express();

app.disable("x-powered-by");

// Trust first proxy when deployed behind Render, Railway, or reverse proxies.
app.set("trust proxy", 1);

// Force HTTPS in production (honoring x-forwarded-proto from reverse proxies).
if (env.nodeEnv === "production") {
  app.use((req, res, next) => {
    const proto = req.headers["x-forwarded-proto"];
    const host = req.headers.host || "";
    const isLocal =
      host.startsWith("localhost") || host.startsWith("127.0.0.1");
    if (!isLocal && proto === "http") {
      return res.redirect(301, `https://${host}${req.originalUrl}`);
    }
    return next();
  });
}

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'none'"],
        formAction: ["'none'"],
      },
    },
    xContentTypeOptions: true,
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    hsts:
      env.nodeEnv === "production"
        ? { maxAge: 31536000, includeSubDomains: true }
        : false,
  })
);

app.use((_req, res, next) => {
  res.setHeader(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );
  next();
});

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.clientOrigins.includes(origin)) {
        return callback(null, true);
      }
      const err = new Error("Origin not allowed by CORS");
      err.status = 403;
      return callback(err);
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json({ limit: "10kb" }));
app.use("/api", apiLimiter);

app.use("/api/health", healthRouter);
app.use("/api/contact", contactRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
