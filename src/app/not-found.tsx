import Link from "next/link"

import { EmptyState } from "@/components/shared/empty-state"
import { buttonVariants } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-2xl flex-col justify-center p-6">
      <EmptyState title="Page not found" action={<Link href="/dashboard" className={buttonVariants()}>Go to dashboard</Link>}>
        The address may be wrong, or the item was removed.
      </EmptyState>
    </main>
  )
}
