import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const token = req.cookies?.quizmaster_token as string | undefined;
  if (!token) {
    res.status(401).json({ message: "Please sign in to continue." });
    return;
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET);
    if (typeof payload === "string" || typeof payload.sub !== "string") {
      throw new Error("Invalid session token.");
    }
    req.userId = payload.sub;
    next();
  } catch {
    res.clearCookie("quizmaster_token");
    res.status(401).json({ message: "Your session has expired. Please sign in again." });
  }
}
