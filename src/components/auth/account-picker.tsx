"use client"

import { ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { Notice } from "@/components/shared/notice"
import { roleLabel } from "@/lib/labels"
import type { User } from "@/lib/types"
import { errorMessage } from "@/services/api-client"
import { login } from "@/services/auth"

const roleHelp: Record<User["role"], string> = {
  engineer: "Sees assigned testbeds and reports incidents",
  administrator: "Manages all testbeds and reviews incidents",
}

export function AccountPicker({ accounts }: { accounts: User[] }) {
  const router = useRouter()
  const [pendingId, setPendingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function signIn(userId: string) {
    setPendingId(userId)
    setError(null)
    try {
      await login(userId)
      router.replace("/dashboard")
    } catch (cause) {
      setError(errorMessage(cause))
      setPendingId(null)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      {error && <Notice tone="error" title="Could not sign in"><p>{error}</p></Notice>}
      <ul className="divide-y overflow-hidden rounded-lg border bg-card shadow-card">
        {accounts.map((account) => (
          <li key={account.id}>
            <button
              type="button"
              disabled={pendingId !== null}
              onClick={() => signIn(account.id)}
              className="flex w-full items-center gap-4 p-4 text-left outline-none hover:bg-accent focus-visible:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:opacity-60"
            >
              <span className="flex flex-1 flex-col gap-0.5">
                <span className="font-medium">{account.name}, {roleLabel[account.role]}</span>
                <span className="text-sm text-muted-foreground">
                  {pendingId === account.id ? "Signing in…" : roleHelp[account.role]}
                </span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-primary" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
