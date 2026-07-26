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
import teamRoutes from "./routes/team";
import reportRoutes from "./routes/reports";
import uploadRoutes from "./routes/uploads";
import listingRoutes, { publicListingsRouter } from "./routes/listings";
import applicationRoutes, { publicApplicationsRouter } from "./routes/applications";
import vendorRoutes from "./routes/vendors";
import messageRoutes, { leaseMessagesRouter } from "./routes/messages";
import { startScheduler } from "./jobs/scheduler";
import { authRateLimit, paymentsRateLimit } from "./middleware/rateLimit";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = [
  "http://localhost:5173",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

app.use("/webhooks", express.raw({ type: "application/json" }), webhookRoutes);

app.use(express.json());

app.use("/auth", authRateLimit, authRoutes);
app.use("/properties", propertyRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/units", unitRoutes);
app.use("/leases", leaseRoutes);
app.use("/leases/:leaseId/payments", paymentsRateLimit, leasePaymentsRouter);
app.use("/leases/:leaseId/messages", leaseMessagesRouter);
app.use("/payments", paymentsRateLimit, paymentRoutes);
app.use("/maintenance-requests", maintenanceRoutes);
app.use("/notifications", notificationRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/tenants", tenantRoutes);
app.use("/team", teamRoutes);
app.use("/reports", reportRoutes);
app.use("/uploads", uploadRoutes);
app.use("/listings", listingRoutes);
app.use("/public/listings", publicListingsRouter);
app.use("/applications", applicationRoutes);
app.use("/public/apply", publicApplicationsRouter);
app.use("/vendors", vendorRoutes);
app.use("/messages", messageRoutes);

startScheduler();

app.listen(PORT, () => {
  console.log(`Keystead backend listening on port ${PORT}`);
});

app.use(errorHandler);

export default app;