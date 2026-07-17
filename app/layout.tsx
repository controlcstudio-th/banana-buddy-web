import type { Metadata } from "next";
import "@fontsource/kanit/400.css";
import "@fontsource/kanit/500.css";
import "@fontsource/kanit/600.css";
import "@fontsource/kanit/700.css";
import "@fontsource/kanit/800.css";
import "@fontsource/kanit/900.css";
import "./globals.css";

const productionHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(
    productionHost ? `https://${productionHost}` : "http://localhost:3000",
  ),
  title: "Banana Buddy Pro | AI Creative Buddy สำหรับครีเอเตอร์",
  description:
    "ไอเดีย ความรู้ และเทคนิคสร้างภาพ วิดีโอ และเพลงด้วย AI ที่ครีเอเตอร์มือใหม่ก็เริ่มใช้ได้ทันที",
  keywords: [
    "AI Creator",
    "AI Art",
    "AI Video",
    "AI Music",
    "Prompt",
    "Banana Buddy Pro",
  ],
  openGraph: {
    title: "Banana Buddy Pro — AI Creative Buddy",
    description:
      "เรื่อง AI ที่ดูยาก เราช่วยย่อยให้เป็นเรื่องง่ายสำหรับครีเอเตอร์",
    type: "website",
    locale: "th_TH",
    images: [
      {
        url: "/banana-buddy-pro.webp",
        width: 900,
        height: 900,
        alt: "Banana Buddy Pro",
      },
    ],
  },
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
