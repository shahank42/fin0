import SearchBar from "@/components/search-bar";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function NavMobile() {
  return (
    <header className="border-b px-2">
      <div className="flex h-11 items-center justify-between gap-1">
        <SidebarTrigger />
        <SearchBar />
      </div>
    </header>
  );
}
