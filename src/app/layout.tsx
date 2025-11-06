import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "尾牙抽獎神器 | Year-end Party Lottery System",
  description: "企業尾牙、春酒活動專用線上抽獎系統。支援 Google 登入、獎品與員工管理、雙模式抽獎（員工自抽輪盤、長官抽員工）及重抽功能。",
  openGraph: {
    title: "尾牙抽獎神器 | Year-end Party Lottery System",
    description: "企業尾牙、春酒活動專用線上抽獎系統。支援 Google 登入、獎品與員工管理、雙模式抽獎（員工自抽輪盤、長官抽員工）及重抽功能。",
    type: "website",
    locale: "zh_TW",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
