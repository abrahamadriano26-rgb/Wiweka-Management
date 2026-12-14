import type { Metadata } from "next";
import "./globals.css"; 
import Navbar from "@/components/library/navbar";
import Footer from "@/components/library/footer";
import LayoutWrapper from "@/components/library/layout-wrapper";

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
      <body className="min-h-full flex flex-col">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}