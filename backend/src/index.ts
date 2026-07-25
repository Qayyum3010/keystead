import express from "express";
import cors from "cors";
import { validate, sampleTestSchema } from "./middleware/validate";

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

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Keystead backend listening on port ${PORT}`);
});

app.post("/_test-validate", validate(sampleTestSchema), (req, res) => {
  res.json({ ok: true, received: req.body });
});

export default app;
