import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Monastery360",
  description: "An MVP showcasing monasteries, events, and a future 360° tour.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="border-b border-black/10 dark:border-white/15">
          <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
            <a href="/" className="text-lg font-semibold">Monastery360</a>
            <nav className="flex items-center gap-4 text-sm">
              <a className="hover:underline" href="/">Home</a>
              <a className="hover:underline" href="/monasteries">Monasteries</a>
              <a className="hover:underline" href="/events">Events</a>
              <a className="hover:underline" href="/profile">Profile</a>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mt-16 border-t border-black/10 dark:border-white/15">
          <div className="mx-auto max-w-5xl px-4 py-6 text-xs text-black/60 dark:text-white/60">
            © {new Date().getFullYear()} Monastery360 • MVP demo
          </div>
        </footer>
      </body>
    </html>
  );
}
