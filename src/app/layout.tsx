import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Corporate Games UAE | Owned by Sports 7 Group",
  description: "corporategames.ae is officially owned by Sports 7 Group, a UAE-based sports events and sports management group.",
  icons: {
    icon: "https://sport7uae.com/wp-content/uploads/2024/05/Sport-7-logo-01-80x80.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ scrollBehavior: 'smooth' }} suppressHydrationWarning>
      <body className={manrope.variable}>
        {children}
      </body>
    </html>
  );
}
