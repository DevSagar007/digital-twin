import { Waypoints } from "lucide-react"

import { NavLinks } from "@/components/layout/nav-links"
import { SignOutButton } from "@/components/layout/sign-out-button"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarHeader } from "@/components/ui/sidebar"
import { roleLabel } from "@/lib/labels"
import type { User } from "@/lib/types"

export function AppSidebar({ user }: { user: User }) {
  return (
    <Sidebar>
      <SidebarHeader className="h-14 flex-row items-center gap-2.5 border-b border-sidebar-border px-4">
        <Waypoints className="size-5 text-sidebar-primary" aria-hidden="true" />
        <span className="font-semibold text-white">Twin Operations</span>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <NavLinks />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="gap-3 border-t border-sidebar-border p-3">
        <div className="px-2 text-sm">
          <p className="truncate font-medium text-white">{user.name}</p>
          <p className="text-sidebar-foreground/80">{roleLabel[user.role]}</p>
        </div>
        <SignOutButton />
      </SidebarFooter>
    </Sidebar>
  )
}
