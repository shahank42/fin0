import {
  BanknoteX,
  ChartNoAxesCombined,
  ChevronRight,
  Landmark,
  type LucideIcon,
  Shapes,
  Tags,
  Target,
  UserPen,
} from "lucide-react";
import Link from "next/link";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
} from "@/components/ui/sidebar";
import NavItem from "./nav-item";
import NavSubItem from "./nav-sub-item";

const data: {
  navMain: {
    title: string;
    url: string;
    icon?: LucideIcon;
    isActive?: boolean;
    items?: {
      title: string;
      url: string;
    }[];
  }[];
} = {
  navMain: [
    {
      title: "Accounts",
      url: "/dashboard/accounts",
      icon: Landmark,
    },
    {
      title: "Tags",
      url: "/dashboard/tags",
      icon: Tags,
    },
    {
      title: "Categories",
      url: "/dashboard/categories",
      icon: Shapes,
    },
    {
      title: "Investments",
      url: "#",
      icon: ChartNoAxesCombined,
      items: [
        {
          title: "Shares",
          url: "/dashboard/investments/shares",
        },
        {
          title: "Mutual Funds",
          url: "/dashboard/investments/mutual-funds",
        },
        {
          title: "Cryptocurrencies",
          url: "/dashboard/investments/cryptocurrencies",
        },
      ],
    },
    {
      title: "Goals",
      url: "/dashboard/goals",
      icon: Target,
    },
    {
      title: "Budgets",
      url: "/dashboard/budgets",
      icon: BanknoteX,
    },
    {
      title: "Debts & Settlements",
      url: "/dashboard/debts-settlements",
      icon: UserPen,
    },
  ],
};

export function NavMain() {
  return (
    <SidebarGroup>
      <SidebarMenu className="gap-2">
        {data.navMain.map((item) => {
          if (item.items?.length) {
            return (
              <Collapsible
                asChild
                className="group/collapsible"
                defaultOpen={true}
                key={item.title}
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip={item.title}>
                      {item.icon && <item.icon />}
                      <span>{item.title}</span>
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.items?.map((subItem) => (
                        <NavSubItem key={subItem.title} to={subItem.url}>
                          <Link href={{ pathname: subItem.url }}>
                            {subItem.title}
                          </Link>
                        </NavSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            );
          }

          return (
            <NavItem key={item.title} to={item.url}>
              <span>
                {item.icon && <item.icon />}
                <Link
                  className="w-full font-medium"
                  href={{ pathname: item.url }}
                >
                  {item.title}
                </Link>
              </span>
            </NavItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
