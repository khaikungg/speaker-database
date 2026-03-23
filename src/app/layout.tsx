import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Speaker Database",
  description: "ฐานข้อมูลวิทยากรและอีเวนต์",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className="font-sarabun bg-navy-950 text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
