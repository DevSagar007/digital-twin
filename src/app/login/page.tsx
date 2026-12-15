import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { AccountPicker } from "@/components/auth/account-picker"
import { BrandMark } from "@/components/shared/brand-mark"
import { listDemoAccounts } from "@/server/data/users"
import { getCurrentUser } from "@/server/session"

export const metadata: Metadata = { title: "Sign in" }

export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/dashboard")

  return (
    <main className="grid min-h-svh place-items-center p-6">
      <div className="flex w-full max-w-md flex-col gap-6">
        <div className="flex flex-col gap-2">
          <BrandMark />
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">Digital Twin Operations</h1>
          <p className="text-muted-foreground">
            Choose a demo account. Each role sees different testbeds and actions.
          </p>
        </div>
        <AccountPicker accounts={listDemoAccounts()} />
        <p className="text-xs leading-relaxed text-muted-foreground">
          This sign-in is a mock without passwords. The session itself is a signed cookie, checked on the server for every request.
        </p>
      </div>
    </main>
  )
}
