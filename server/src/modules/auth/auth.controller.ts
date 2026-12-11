import { Request, Response, NextFunction } from "express";
import { registerSchema, loginSchema } from "./auth.schema.js";
import * as authService from "./auth.service.js";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 jours
};

export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const data = registerSchema.parse(req.body);
    const { user, token } = await authService.registerUser(data);

    res.cookie(
      process.env.COOKIE_NAME || "lacasa_token",
      token,
      COOKIE_OPTIONS,
    );
    res.status(201).json({ user });
  } catch (error) {
    next(error);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const data = loginSchema.parse(req.body);
    const { user, token } = await authService.loginUser(data);

    res.cookie(
      process.env.COOKIE_NAME || "lacasa_token",
      token,
      COOKIE_OPTIONS,
    );
    res.json({ user });
  } catch (error) {
    next(error);
  }
}

export async function logout(req: Request, res: Response) {
  res.clearCookie(process.env.COOKIE_NAME || "lacasa_token");
  res.json({ message: "Déconnecté avec succès" });
}
