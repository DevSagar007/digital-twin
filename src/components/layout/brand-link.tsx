"use client"

import Link from "next/link"

import { BrandMark } from "@/components/shared/brand-mark"
import { useSidebar } from "@/components/ui/sidebar"

/** Logo and name in the sidebar. Opens the dashboard and closes the menu on a phone. */
export function BrandLink() {
  const { setOpenMobile } = useSidebar()

  return (
    <Link
      href="/dashboard"
      onClick={() => setOpenMobile(false)}
      className="flex items-center gap-2.5 rounded-md pr-2 font-semibold tracking-tight text-white outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
    >
      <BrandMark />
      Twin Operations
    </Link>
  )
}
