import fs from "fs";
import path from "path";
import morgan from "morgan";

export const morganLogger = morgan("dev");

export function fileErrorLogger(err, req, res, next) {
  const status = err.status || 500;
  if (status < 400) return next(err);

  const dir = path.join(process.cwd(), "logs");
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, new Date().toISOString().slice(0, 10) + ".log");

  const line = [
    new Date().toISOString(),
    String(status),
    (err.message || "Error").replace(/\s+/g, " ").trim(),
    req.method,
    req.originalUrl,
  ].join(" | ") + "\n";

  fs.appendFile(file, line, () => {});
  next(err);
}
