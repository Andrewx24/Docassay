import type { Metadata } from "next";
import "./globals.css";

const description =
  "Score any document parser against your own labeled documents, catch regressions in CI, and verify that extracted values match their sources.";

export const metadata: Metadata = {
  title: "docassay — pytest for document ingestion",
  description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
