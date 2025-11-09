"use client";
import { Settings } from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import DashboardIcon from "@/components/icons/DashboardIcon";
import DocumentIcon from "@/components/icons/DocumentIcon";
import Logo from "@/components/icons/Logo";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const navItems = [
  {
    name: "Dashboard",
    icon: <DashboardIcon size={24} />,
    href: "/dashboard",
    segment: null,
  },
  {
    name: "Document",
    icon: <DocumentIcon size={24} />,
    href: "/dashboard/settings",
    segment: "settings",
  },
];

const Sidebar = () => {
  const segment = useSelectedLayoutSegment();

  return (
    <aside className="flex flex-col h-screen w-[87px] bg-secondary-light text-white items-center py-4">
      {/* Logo */}
      <div className="mb-6">
        <div className="w-max-[54px] h-max-[54px] text-primary">
          <Logo stroke="black" size={24} />
        </div>
      </div>

      {/* Links */}
      <div className="flex-1 flex flex-col justify-center w-full">
        {navItems.map((item, i) => {
          const active = segment === item.segment;
          return (
            <div key={i.toString()}>
              <div className={`${active ? "bg-white" : "bg-secondary-light"}`}>
                <div className="w-full h-[13px] rounded-br-2xl bg-secondary-light" />
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href={item.href}>
                    <span
                      className={`flex items-center justify-center py-[23px] relative ${
                        active
                          ? "bg-white text-primary rounded-l-full ml-[17px]"
                          : "text-secondary rounded-l-full"
                      }`}
                    >
                      {item.icon}
                    </span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>{item.name}</p>
                </TooltipContent>
              </Tooltip>
              <div className={`${active ? "bg-white" : "bg-secondary-light"}`}>
                <div className="w-full h-[13px] rounded-tr-2xl bg-secondary-light" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-auto mb-4 w-full">
        <Link href={"/"} className="flex items-center justify-center py-[17px] relative">
          <Settings size={24} className="text-secondary" />
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
