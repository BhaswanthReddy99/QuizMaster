import { Router, type Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "../config/env";
import { User } from "../models/User";
import { requireAuth } from "../middleware/auth";
import { AppError } from "../middleware/errors";

const router = Router();
const signupSchema = z.object({
  username: z.string().trim().min(3, "Username must be at least 3 characters.").max(24).regex(/^[a-zA-Z0-9_]+$/, "Use only letters, numbers, and underscores for your username."),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  password: z.string().min(8, "Password must be at least 8 characters.").regex(/[A-Za-z]/, "Password must include a letter.").regex(/[0-9]/, "Password must include a number."),
  confirmPassword: z.string(),
}).refine((value) => value.password === value.confirmPassword, { message: "Passwords do not match.", path: ["confirmPassword"] });
const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

const sessionCookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: env.NODE_ENV === "production" ? "none" as const : "lax" as const,
  path: "/",
};

function setSessionCookie(res: Response, userId: string): void {
  const token = jwt.sign({ sub: userId }, env.JWT_SECRET, { expiresIn: "7d" });
  res.cookie("quizmaster_token", token, {
    ...sessionCookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

router.post("/signup", async (req, res, next) => {
  try {
    const input = signupSchema.parse(req.body);
    const passwordHash = await bcrypt.hash(input.password, 12);
    const user = await User.create({
      username: input.username,
      email: input.email.toLowerCase(),
      passwordHash,
    });
    setSessionCookie(res, user.id);
    res.status(201).json({ user: { id: user.id, username: user.username, email: user.email, createdAt: user.createdAt } });
  } catch (error) {
    next(error);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const input = loginSchema.parse(req.body);
    const user = await User.findOne({ email: input.email.toLowerCase() }).select("+passwordHash");
    if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
      throw new AppError(401, "Email or password is incorrect.");
    }
    setSessionCookie(res, user.id);
    res.json({ user: { id: user.id, username: user.username, email: user.email, createdAt: user.createdAt } });
  } catch (error) {
    next(error);
  }
});

router.post("/logout", (_req, res) => {
  res.clearCookie("quizmaster_token", sessionCookieOptions);
  res.json({ message: "Signed out successfully." });
});

router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).select("username email createdAt");
    if (!user) throw new AppError(401, "Your account could not be found.");
    res.json({ user: { id: user.id, username: user.username, email: user.email, createdAt: user.createdAt } });
  } catch (error) {
    next(error);
  }
});

export default router;
