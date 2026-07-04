import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Corporate Games UAE | Officially Owned by S7 Group",
  description: "corporategames.ae is officially owned by S7 Group, a Dubai-based group creating culture-led experiences across sport, communities, corporates, education, lifestyle, and events.",
  openGraph: {
    title: "Corporate Games UAE | S7 Group",
    description: "Official domain notice for corporategames.ae, owned by S7 Group.",
    type: "website",
    url: "https://corporategames.ae/",
  },
  icons: {
    icon: "https://s7group.ae/assets/images/s7-fav.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ scrollBehavior: 'smooth' }} suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}
