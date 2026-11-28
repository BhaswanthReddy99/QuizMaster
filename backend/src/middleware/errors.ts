import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";

export class AppError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
    this.name = "AppError";
  }
}

export const notFound: RequestHandler = (_req, res) => {
  res.status(404).json({ message: "The requested resource was not found." });
};

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    res.status(400).json({ message: error.issues[0]?.message ?? "Invalid request." });
    return;
  }
  if (error instanceof AppError) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }
  if (error?.code === 11000) {
    const field = Object.keys(error.keyPattern ?? {})[0];
    res.status(409).json({ message: field === "username" ? "That username is already taken." : "An account with that email already exists." });
    return;
  }
  console.error(error);
  res.status(500).json({ message: "An unexpected server error occurred." });
};
