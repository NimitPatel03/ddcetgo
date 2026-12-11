import { Router } from "express";

const router = Router();

/**
 * GET /api/health
 * Lightweight readiness probe for local verification and hosting platforms.
 */
router.get("/", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "ddcetgo-api",
    timestamp: new Date().toISOString(),
  });
});

export default router;
