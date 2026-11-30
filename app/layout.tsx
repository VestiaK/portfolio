import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kevin Dwi Mahendra — Full-stack & Mobile Developer",
  description: "Portfolio Kevin Dwi Mahendra, full-stack developer dan mobile developer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
