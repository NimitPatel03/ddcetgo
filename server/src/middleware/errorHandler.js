/**
 * Fallback 404 handler for unknown API routes.
 */
export function notFoundHandler(_req, res) {
  res.status(404).json({ error: "Route not found." });
}

/**
 * Centralized Express error handler that never exposes stack traces or internals.
 */
export function errorHandler(err, _req, res, _next) {
  const status = err.status || err.statusCode || 500;
  const message =
    status >= 500
      ? "Something went wrong on our end. Please try again later."
      : err.message || "Bad request.";

  res.status(status).json({ error: message });
}
