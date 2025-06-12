import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "../globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AstrologyBackground } from "@/components/astrology-background"
import { EarthScrollToTop } from "@/components/earth-scroll-to-top"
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

export default async function LocaleLayout({
  children,
  params: {locale}
}: {
  children: React.ReactNode;
  params: {locale: string};
}) {
  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
 
  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Apply initial direction based on stored preferences
              const locale = '${locale}';
              const rtl = document.cookie.split('; ').find(row => row.startsWith('rtl='))?.split('=')[1] === 'true';
              if (rtl && locale === 'it') {
                document.documentElement.dir = 'rtl';
                document.documentElement.lang = 'it';
              } else {
                document.documentElement.dir = 'ltr';
                document.documentElement.lang = locale;
              }
            `,
          }}
        />
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider 
            attribute="class" 
            defaultTheme="system" 
            enableSystem 
            disableTransitionOnChange={false}
            storageKey="allegra-theme"
            themes={['light', 'dark', 'system']}
          >
            <div className="relative min-h-screen bg-gradient-to-br from-background via-background/95 to-accent/5">
              <AstrologyBackground />
              <Header />
              {children}
              <Footer />
              <EarthScrollToTop />
              <CookieConsent />
            </div>
            <Toaster />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
