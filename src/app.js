import express from "express";
import cors from "cors";

import matchesRoutes from "./routes/matches.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/matches", matchesRoutes);

export default app;