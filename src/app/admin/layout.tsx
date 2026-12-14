
"use client";

import { usePathname } from "next/navigation";
import SideBar from "@/components/admin/sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isLoginPage = pathname === "/admin";

  return (
    <div className="min-h-screen">
      {!isLoginPage && <SideBar />}

      <main className={!isLoginPage ? "ml-[15rem]" : ""}>
        {children}
      </main>
    </div>
  );
}
