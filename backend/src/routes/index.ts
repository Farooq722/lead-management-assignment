import { Router } from "express";
import { leadRouter } from "./lead";

export const router = Router();

router.use("/lead", leadRouter);
