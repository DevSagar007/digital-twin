"use client"

import { ArrowRight, ShieldCheck, Wrench } from "lucide-react"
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

const roleIcon = { engineer: Wrench, administrator: ShieldCheck }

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
      <ul className="flex flex-col gap-3">
        {accounts.map((account) => {
          const Icon = roleIcon[account.role]
          return (
            <li key={account.id}>
              <button
                type="button"
                disabled={pendingId !== null}
                onClick={() => signIn(account.id)}
                className="group flex w-full items-center gap-4 rounded-lg border bg-card p-4 text-left shadow-card transition-colors outline-none hover:border-primary hover:bg-accent focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-60"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-md bg-accent text-primary group-hover:bg-card">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="font-semibold">{account.name}, {roleLabel[account.role]}</span>
                  <span className="text-sm text-muted-foreground">
                    {pendingId === account.id ? "Signing in…" : roleHelp[account.role]}
                  </span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
