const counters = {
  requestsTotal: 0,
  byRoute: {}
};

export function metricsMiddleware(req, res, next) {
  const startedAt = Date.now();
  counters.requestsTotal += 1;

  res.on('finish', () => {
    const key = `${req.method} ${req.route?.path || req.path}`;
    counters.byRoute[key] = counters.byRoute[key] || {
      count: 0,
      errors: 0,
      lastDurationMs: 0
    };
    counters.byRoute[key].count += 1;
    counters.byRoute[key].lastDurationMs = Date.now() - startedAt;
    if (res.statusCode >= 400) counters.byRoute[key].errors += 1;
  });

  next();
}

export function getMetrics() {
  return counters;
}
