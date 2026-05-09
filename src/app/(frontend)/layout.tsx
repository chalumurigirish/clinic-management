import type { Metadata } from "next";

import "../globals.css";

export const metadata: Metadata = {
  title: "Clinic Management Admin",
  description: "Payload-powered clinic administration workspace.",
};

export default function FrontendLayout({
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
