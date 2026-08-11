import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "آسان‌خرید | خرید آسان از فروشگاه‌های معتبر",
  description: "خرید آسان از بهترین فروشگاه‌های ایرانی و جهانی",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
