import cors from "cors";
import express from "express";
import authRouter from "./modules/auth/auth.routes";
import fileRouter from "./modules/files/file.routes";

export const app = express();

app.use(cors({ origin: "http://localhost:4000" }));
app.use(express.json());

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/files", fileRouter);

app.use((req, _res, next) => {
  console.log(req.method, JSON.stringify(req.originalUrl));
  next();
});

app.use((_req, res) => {
  res.status(404).json({ message: "Route not found" });
});
