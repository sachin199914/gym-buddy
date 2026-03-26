import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gym Buddy AI",
  description:
    "An adaptive fitness planner that turns goals, schedule, and user feedback into personalized workouts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
