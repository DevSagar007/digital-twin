"use client"

import { LogOut } from "lucide-react"
import { useState } from "react"

import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"
import { logout } from "@/services/auth"
import { clearDrafts } from "@/state/draft-storage"

export function SignOutButton() {
  const [hasFailed, setHasFailed] = useState(false)

  async function signOut() {
    setHasFailed(false)
    try {
      await logout()
    } catch {
      setHasFailed(true)
      return
    }
    clearDrafts()
    // A full page load drops every cached query of this user from memory.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/login")
  }

  return (
    <>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton onClick={signOut}>
            <LogOut />
            <span>Sign out</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
      {hasFailed && <p role="alert" className="px-2 text-sm text-red-200">Could not sign out. Try again.</p>}
    </>
  )
}
