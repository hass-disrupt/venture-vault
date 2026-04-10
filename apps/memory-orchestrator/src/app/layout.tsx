import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Venture Vault — Cognitive Memory",
  description:
    "Five-layer cognitive memory system with research, analytics, and CRM integrations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-gray-950 text-gray-100 antialiased">{children}</body>
    </html>
  );
}
