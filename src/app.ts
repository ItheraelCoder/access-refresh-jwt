import express, { type Application } from "express";
import cors from "cors";
import morgan from "morgan";

const app: Application = express();

app.disable("x-powered-by");
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", uptime: process.uptime });
});

export default app;
