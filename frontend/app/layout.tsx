import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LinuxLab AI - Intelligent Linux Command Assistant",
  description: "AI-powered Linux command assistant using Machine Learning and Natural Language Processing. Learn Linux commands through natural language queries.",
  keywords: ["Linux", "AI", "Machine Learning", "NLP", "Commands", "Terminal", "Learning"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
