import type React from "react";
import type { Metadata } from "next";
import "@/app/globals.css";
import { DM_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const title = "Nidhin Mohan | Software Engineer";
const siteUrl = new URL("https://nidhinm.vercel.app");
const description =
  "Software engineer in Kochi, India. I build backend services for hotel billing, room pricing and booking integrations with Node.js and TypeScript.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  description,
  authors: [{ name: "Nidhin Mohan" }],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Nidhin Mohan",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={sans.variable}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
