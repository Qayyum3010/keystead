import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import propertyRoutes from "./routes/properties";
import unitRoutes from "./routes/units";
import leaseRoutes from "./routes/leases";
import paymentRoutes, { leasePaymentsRouter } from "./routes/payments";
import webhookRoutes from "./routes/webhooks";
import maintenanceRoutes from "./routes/maintenance";
import notificationRoutes from "./routes/notifications";
import dashboardRoutes from "./routes/dashboard";
import tenantRoutes from "./routes/tenants";
import { startScheduler } from "./jobs/scheduler";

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

// Stripe webhook needs the raw body for signature verification — must be
// mounted BEFORE express.json() below, or the body will already be parsed.
app.use("/webhooks", express.raw({ type: "application/json" }), webhookRoutes);

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/properties", propertyRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/units", unitRoutes);
app.use("/leases", leaseRoutes);
app.use("/leases/:leaseId/payments", leasePaymentsRouter);
app.use("/payments", paymentRoutes);
app.use("/maintenance-requests", maintenanceRoutes);
app.use("/notifications", notificationRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/tenants", tenantRoutes);

startScheduler();

app.listen(PORT, () => {
  console.log(`Keystead backend listening on port ${PORT}`);
});

export default app;
