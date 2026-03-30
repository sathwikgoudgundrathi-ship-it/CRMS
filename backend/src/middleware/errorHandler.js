function errorHandler(err, req, res, next) {
  // eslint-disable-next-line no-unused-vars
  const _next = next;

  const statusCode = Number(err.statusCode || err.status || 500);
  const message =
    statusCode >= 500
      ? "Internal server error"
      : (err.message || "Request failed");

  const payload = { message };

  if (process.env.NODE_ENV !== "production" && err) {
    payload.details = {
      name: err.name,
      message: err.message,
    };
  }

  return res.status(statusCode).json(payload);
}

module.exports = { errorHandler };

