import jwt from "jsonwebtoken";

const JWT_SECRET = import.meta.env.JWT_SECRET;

export type JWTPayload = {
  id: number;
  role: "admin" | "seller" | "buyer" | "nouser";
  email: string;
};

export function signToken(payload: JWTPayload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
}

export function verifyToken(token: string): JWTPayload {
  return jwt.verify(token, JWT_SECRET) as JWTPayload;
}
