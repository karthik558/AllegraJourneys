import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Allegra | Jyotish",
  description: "Discover the ancient wisdom of Jyotish (Vedic Astrology) and how it can guide your spiritual journey and life decisions.",
}

export default function JyotishLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
