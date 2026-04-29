export const errorHandler = (err, req, res, next) => {
  console.error("🔥 Error detectado:", err);

  const statusCode = err.status || 500;
  const message = err.message || "Error interno del servidor";

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack })
  });
};