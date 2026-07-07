import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CyberSA Learning Suite — Demo",
  description: "South Africa's first cybersecurity awareness training platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#0a1628] text-white">
        {children}
      </body>
    </html>
  );
}
