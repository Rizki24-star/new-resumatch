import type { ReactNode } from "react";
import Sidebar from "@/components/dashboard/Sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="font-nunito flex min-h-screen font-nunitoSans">
      <Sidebar />
      <main className="flex-1 bg-white mx-[41px] my-[20px]">{children}</main>
    </div>
  );
}
