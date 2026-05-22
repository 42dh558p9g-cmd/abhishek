import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bharat Media - Premium Global & National News",
  description: "Bharat Media delivers high-quality, unbiased, and dynamic news coverage from India and around the world. Stay informed with the latest updates in politics, tech, business, and sports.",
  keywords: "India news, world news, technology, politics, business, sports, Bharat Media",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
