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
