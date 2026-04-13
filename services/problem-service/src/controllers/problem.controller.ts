// controllers/problem.controller.ts
import { Request, Response } from "express";
import { createProblemService } from "../services/problem.service";

export const createProblem = async (req: Request, res: Response) => {
  try {
    const result = await createProblemService(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to create problem" });
  }
};