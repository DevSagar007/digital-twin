import { Activity, ClipboardCheck, Network } from "lucide-react"
import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { AccountPicker } from "@/components/auth/account-picker"
import { BrandMark } from "@/components/shared/brand-mark"
import { listDemoAccounts } from "@/server/data/users"
import { getCurrentUser } from "@/server/session"

export const metadata: Metadata = { title: "Sign in" }

const features = [
  { icon: Network, text: "See the state of every testbed and device" },
  { icon: Activity, text: "Follow live telemetry and its limits" },
  { icon: ClipboardCheck, text: "Report incidents and review them" },
]

export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/dashboard")

  return (
    <main className="grid min-h-svh grid-rows-[auto_1fr] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-1">
      {/* Brand area: a band on top on small screens, the left side on large ones. */}
      <div className="flex flex-col justify-center gap-8 bg-sidebar px-6 py-8 text-sidebar-foreground sm:px-10 lg:px-14">
        <div className="mx-auto flex w-full max-w-md flex-col gap-4 lg:mx-0">
          <BrandMark className="lg:size-11 lg:[&>svg]:size-6" />
          <h1 className="text-2xl font-semibold tracking-tight text-balance text-white lg:text-4xl">Digital Twin Operations</h1>
          <p className="lg:text-lg">Monitor testbeds, devices, telemetry and incidents.</p>
        </div>
        <ul className="hidden max-w-md flex-col gap-4 border-t border-sidebar-border pt-8 lg:flex">
          {features.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <Icon className="size-5 shrink-0 text-sidebar-primary" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col px-6 py-8 sm:px-10 sm:py-12 lg:justify-center">
        <div className="mx-auto flex w-full max-w-md flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-xl font-semibold tracking-tight">Choose a demo account</h2>
            <p className="text-muted-foreground">Each role sees different testbeds and actions.</p>
          </div>
          <AccountPicker accounts={listDemoAccounts()} />
          <p className="border-t pt-5 text-sm text-muted-foreground">
            This sign-in is a mock without passwords. The session itself is a signed cookie, checked on the server for every request.
          </p>
        </div>
      </div>
    </main>
  )
}
