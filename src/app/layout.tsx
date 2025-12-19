import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Teacher - Interactive Kazakh Lesson",
  description: "An interactive AI-led lesson with voice commands in Kazakh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="kk">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
