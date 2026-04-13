// routes/problem.routes.ts
import express from "express";
import { createProblem } from "../controllers/problem.controller.js";


const router = express.Router();

router.post("/", createProblem);

export default router;