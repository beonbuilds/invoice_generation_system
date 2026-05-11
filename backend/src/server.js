import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { connectDatabase } from "./config/db.js";
import { createInvoiceRepository } from "./repositories/invoiceRepository.js";
import { invoiceRoutes } from "./routes/invoices.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app = express();
const port = Number(process.env.PORT) || 4000;
const clientOrigins = [
  process.env.CLIENT_ORIGIN || "http://localhost:5173",
  "http://127.0.0.1:5173",
];
const useDatabase = await connectDatabase();
const invoiceRepository = createInvoiceRepository(useDatabase);

app.use(
  cors({
    origin(origin, callback) {
      const isLocalDevOrigin =
        origin?.startsWith("http://localhost:") ||
        origin?.startsWith("http://127.0.0.1:");

      if (!origin || clientOrigins.includes(origin) || isLocalDevOrigin) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked request from ${origin}`));
    },
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
    database: useDatabase ? "mongodb" : "memory",
  });
});

app.use("/api/invoices", invoiceRoutes(invoiceRepository));

app.use((error, _request, response, _next) => {
  console.error(error);

  if (error.code === 11000) {
    return response.status(409).json({ message: "Invoice number already exists." });
  }

  response.status(500).json({ message: "Unexpected server error." });
});

app.listen(port, () => {
  console.log(`Backend API running at http://localhost:${port}`);
});
