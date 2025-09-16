"use client";

import { usePathname } from "next/navigation";
import {
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";

export default function NavSubItem({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarMenuSubItem>
      <SidebarMenuSubButton
        asChild
        isActive={pathname === to}
        onClick={() => setOpenMobile(false)}
      >
        {children}
      </SidebarMenuSubButton>
    </SidebarMenuSubItem>
  );
}
