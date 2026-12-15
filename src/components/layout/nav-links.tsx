"use client"

import { LayoutDashboard, Network, TriangleAlert } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar"

const navItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Testbeds", url: "/testbeds", icon: Network },
  { title: "Incidents", url: "/incidents", icon: TriangleAlert },
]

export function NavLinks() {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()

  return (
    <nav aria-label="Main">
      <SidebarMenu>
        {navItems.map((item) => (
          <SidebarMenuItem key={item.url}>
            <SidebarMenuButton
              // The bar marks the current page without relying on the background colour.
              className="h-9 gap-3 px-3 data-active:shadow-[inset_3px_0_0_var(--sidebar-primary)] data-active:[&>svg]:text-sidebar-primary"
              isActive={pathname.startsWith(item.url)}
              render={<Link href={item.url} onClick={() => setOpenMobile(false)} />}
            >
              <item.icon />
              <span>{item.title}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </nav>
  )
}
