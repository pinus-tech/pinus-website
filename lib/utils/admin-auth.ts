import type { NextRequest } from "next/server";
import { verifyToken, type JWTPayload } from "@/lib/utils/auth";

export function requireAdmin(req: NextRequest): JWTPayload | null {
  const token = req.cookies.get("auth-token")?.value;
  if (!token) return null;
  const decoded = verifyToken(token);
  if (!decoded || (!decoded.isAdmin && !decoded.isSuperAdmin)) return null;
  return decoded;
}
