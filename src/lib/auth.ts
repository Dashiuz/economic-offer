import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "mega_admin_session";

function getExpectedPassword(): string {
  return process.env.CLIENT_SELECT_PASSWORD || "c0tizaci0nesretr0chimba";
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

export function getExpectedSessionToken(): string {
  return createHash("sha256")
    .update(`mega-admin-v1:${getExpectedPassword()}`, "utf8")
    .digest("hex");
}

export function verifyAdminPassword(input: string): boolean {
  const inputHash = sha256(input);
  const expectedHash = sha256(getExpectedPassword());
  return timingSafeEqual(inputHash, expectedHash);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  return timingSafeEqual(sha256(token), sha256(getExpectedSessionToken()));
}
