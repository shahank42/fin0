import NavMobile from "@/components/layout/navbar/nav-mobile";
import { AppSidebar } from "@/components/layout/sidebar/app-sidebar";
import { SearchBoxDialog } from "@/components/search-box-dialog";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset>
        <div className="block md:hidden">
          <NavMobile />
        </div>
        {children}
      </SidebarInset>

      <SearchBoxDialog />
    </SidebarProvider>
  );
}
