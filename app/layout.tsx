import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NaturalEnvironment } from "@/components/natural-environment"
import { EarthScrollToTop } from "@/components/earth-scroll-to-top"
import { EarthScrollProgress } from "@/components/earth-scroll-progress"
import { CookieConsent } from "@/components/cookie-consent"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })

export const metadata: Metadata = {
  description:
    "Discover your path through Jyotish, Somatic-Emotional Release, and the Yogic Path. Book your transformative session today.",
  generator: 'v0.dev',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
}

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <ThemeProvider 
          attribute="class" 
          defaultTheme="system" 
          enableSystem 
          disableTransitionOnChange={false}
          storageKey="allegra-theme"
          themes={['light', 'dark', 'system']}
        >
          <EarthScrollProgress />
          <div className="relative min-h-screen bg-gradient-to-br from-background via-background/95 to-primary/10">
            <NaturalEnvironment />
            <Header />
            {children}
            <Footer />
            <CookieConsent />
            <EarthScrollToTop />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
