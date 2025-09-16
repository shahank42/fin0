import { useId } from "react";
import { Input } from "@/components/ui/input";

export default function SearchBar() {
  const id = useId();
  return (
    <div className="w-full *:not-first:mt-2">
      <div className="relative">
        <Input
          className="h-8 text-sm md:pe-11"
          id={id}
          placeholder="Ask or search..."
          type="search"
        />
        <div className="pointer-events-none absolute inset-y-0 end-0 hidden items-center justify-center pe-2 text-muted-foreground md:flex">
          <kbd className="inline-flex h-5 max-h-full items-center rounded border px-1 font-[inherit] font-medium text-[0.625rem] text-muted-foreground/70">
            ⌘K
          </kbd>
        </div>
      </div>
    </div>
  );
}
