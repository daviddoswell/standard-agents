import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { NavMenu } from "@/components/nav-menu";
import { PasswordGate } from "@/components/password-gate";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Standard Agents — Futures trading with AI agents",
  description: "An open company making it easy to research, simulate, and trade futures with AI agents.",
  metadataBase: new URL("https://standard.agents"),
  openGraph: {
    title: "Standard Agents",
    description:
      "An open company making it easy to research, simulate, and trade futures with AI agents.",
    type: "website",
    url: "https://standard.agents",
  },
  twitter: {
    card: "summary",
    title: "Standard Agents",
    description:
      "Research, simulate, and trade futures with AI agents — fast, safe, open.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <PasswordGate>
            <NavMenu />
            {children}
          </PasswordGate>
        </ThemeProvider>
      </body>
    </html>
  );
}
