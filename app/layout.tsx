import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ElegantBackground } from "@/components/elegant-background"
import { StarField } from "@/components/star-field"
import { MoonPhases } from "@/components/moon-phases"
import { EarthElements } from "@/components/earth-elements"
import { AstrologicalSymbols } from "@/components/astrological-symbols"
import { EarthMandala } from "@/components/earth-mandala"
import { CosmicHerbsCrystals } from "@/components/cosmic-herbs-crystals"
import { AstrologyScrollToTop } from "@/components/astrology-scroll-to-top"
import { AstrologyScrollProgress } from "@/components/astrology-scroll-progress"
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
          <AstrologyScrollProgress />
          <div className="relative min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
            <ElegantBackground />
            <StarField />
            <EarthElements />
            <AstrologicalSymbols />
            <CosmicHerbsCrystals />
            <MoonPhases />
            <EarthMandala />
            <Header />
            {children}
            <Footer />
            <CookieConsent />
            <AstrologyScrollToTop />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
