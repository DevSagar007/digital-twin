import "server-only"

import { createHmac, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { cache } from "react"

import type { User } from "@/lib/types"
import { findUser } from "@/server/data/users"

const COOKIE = "twin_session"
const MAX_AGE_SECONDS = 8 * 60 * 60

function getSecret(): string {
  const secret = process.env.SESSION_SECRET
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must be set to at least 32 characters. See .env.example")
  }
  return secret
}

const sign = (value: string) => createHmac("sha256", getSecret()).update(value).digest("base64url")

function createToken(userId: string, now = Date.now()): string {
  const payload = Buffer.from(
    JSON.stringify({ userId, expiresAt: now + MAX_AGE_SECONDS * 1000 })
  ).toString("base64url")
  return `${payload}.${sign(payload)}`
}

/** Returns the user id, or null when the token is malformed, altered or expired. */
function readToken(token: string, now = Date.now()): string | null {
  const [payload, signature] = token.split(".")
  if (!payload || !signature) return null
  const expected = Buffer.from(sign(payload))
  const actual = Buffer.from(signature)
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null
  const { userId, expiresAt } = JSON.parse(Buffer.from(payload, "base64url").toString())
  return expiresAt > now ? userId : null
}

export async function startSession(userId: string) {
  const store = await cookies()
  store.set(COOKIE, createToken(userId), {
    httpOnly: true, // not readable from JavaScript
    sameSite: "lax", // not sent with cross-site POST requests
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  })
}

export async function endSession() {
  const store = await cookies()
  store.delete(COOKIE)
}

/** The cookie holds only a user id. The role is looked up on every request. */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(COOKIE)?.value
  const userId = token ? readToken(token) : null
  return userId ? (findUser(userId) ?? null) : null
})

/** For pages: sends visitors without a session to the sign-in page. */
export async function requireUser(): Promise<User> {
  return (await getCurrentUser()) ?? redirect("/login")
}
