
import type { Metadata } from "next";
import "./globals.css";
import SideBar from "@/components/admin/sidebar";

export const metadata: Metadata = {
  title: "Wiweka Management",
  description:
    "Professional business management solutions for sustainable growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex bg-white font-inter">
        {/* Sidebar */}
        <SideBar />

        {/* Main Content */}
        <main className="flex-1 min-w-0 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
