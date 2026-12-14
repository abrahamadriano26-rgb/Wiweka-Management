"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/library/navbar";
import Footer from "@/components/library/footer";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Cek apakah halaman berada di dashboard admin
  const isAdmin = pathname.startsWith("/admin");

  return (
    <>
      {!isAdmin && <Navbar />}

      <main className={!isAdmin ? "pt-21.5 flex-1" : "flex-1"}>
        {children}
      </main>

      {!isAdmin && <Footer />}
    </>
  );
}