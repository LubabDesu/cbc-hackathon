import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CBC Hackathon Scaffold",
  description: "FastAPI and Next.js scaffold for Claude Builder Club hackathon prototypes"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
