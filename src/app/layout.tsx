import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevGraph",
  description:
    "Explore connections between developers, skills, projects, and companies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
