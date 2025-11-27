// src/app.js
// Top-level app loader for the application.
// This file exposes the configured Express application instance and
// keeps the project wired consistently from `src/models/server.js`.

import express from "express";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/errorHandler.js";
import handler404 from "./middleware/404handler.js";

import menuRouter from "./routes/menuRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import customerRouter from "./routes/customerRoutes.js";
import authRouter from "./routes/authRoutes.js";

const app = express();

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => res.json({ message: "Welcome to Restaurant Ordering API" }));

// Mount routes
app.use("/menu", menuRouter);
app.use("/customers", customerRouter);
app.use("/orders", orderRouter);
app.use("/auth", authRouter);

// Not found + error handler
app.use(handler404);
app.use(errorHandler);

export default app;
