import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Todo List - Stay Organized",
  description: "A modern, minimal todo list app to help you stay organized and get things done.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
