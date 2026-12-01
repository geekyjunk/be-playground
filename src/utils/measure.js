// Logs time, CPU and memory used by a request. Usage: router.get("/zip", measure, handler)
function measure(req, res, next) {
  const start = Date.now();
  const cpu = process.cpuUsage();
  const mem = process.memoryUsage().rss;

  res.on("finish", () => {
    const { user, system } = process.cpuUsage(cpu);
    console.log(
      `${req.originalUrl} | time ${Date.now() - start}ms | ` +
        `cpu ${Math.round((user + system) / 1000)}ms | ` +
        `memory +${Math.round((process.memoryUsage().rss - mem) / 1024 / 1024)}MB`
    );
  });
  next();
}

module.exports = measure;
