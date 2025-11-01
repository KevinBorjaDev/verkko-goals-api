import { getGoals } from "../controllers/goal.controller.js";
import express from "express";


const router = express.Router();

router.get("/", getGoals)

export default router;