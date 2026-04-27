import express from "express";
import { searchRoutes } from "../controllers/routeController.js";

const router = express.Router();

router.get("/search", searchRoutes);

export default router;