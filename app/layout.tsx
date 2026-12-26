import type React from "react"
import type { Metadata } from "next"
import "@/app/globals.css"
import { Anton, Martian_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { MotionProvider } from "@/components/motion-provider"
import { cn } from "@/lib/utils"

// Display: ultra-bold condensed impact face — poster/brutalist headlines
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
})

// Everything else: a squared, technical monospace
const martianMono = Martian_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
})

const title = "Nidhin Mohan | Software Engineer"
const siteUrl = new URL("https://nidhinm.vercel.app")
const description =
  "Software engineer in Kochi, India. I build backend services for hotel billing, room pricing and booking integrations with Node.js and TypeScript."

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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={cn(anton.variable, martianMono.variable, "font-mono antialiased")}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
