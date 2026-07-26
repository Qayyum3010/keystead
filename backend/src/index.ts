import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import propertyRoutes from "./routes/properties";
import unitRoutes from "./routes/units";
import leaseRoutes from "./routes/leases";

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = [
  "http://localhost:5173", // Vite dev server
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/properties", propertyRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/units", unitRoutes);
app.use("/leases", leaseRoutes);

app.listen(PORT, () => {
  console.log(`Keystead backend listening on port ${PORT}`);
});

export default app;
