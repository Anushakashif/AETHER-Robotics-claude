import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AETHER Robotics | Autonomous Humanoid Robots for Enterprise",
  description: "AETHER Prime delivers autonomous labor at human scale. 8-hour shifts, $2.50/hour, deployable today in manufacturing, warehousing, and logistics.",
  keywords: ["humanoid robot", "automation", "manufacturing", "warehousing", "logistics", "AI", "robotics", "enterprise automation"],
  openGraph: {
    title: "AETHER Robotics | Autonomous Humanoid Robots",
    description: "Autonomous labor at human scale. Deploy AETHER Prime today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${inter.className} dark`}>{children}</body>
    </html>
  );
}
