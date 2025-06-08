import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Allegra - Spiritual Guide & Healer | Soulful Journeys",
  description: "Discover Allegra's journey and approach to spiritual guidance through ancient wisdom and modern healing. Learn about her unique blend of Jyotish, somatic healing, and yogic practices that help souls return to their true essence.",
  keywords: ["spiritual guide", "vedic astrology", "somatic healing", "yogic path", "gene keys", "spiritual awakening", "consciousness", "transformation"],
  openGraph: {
    title: "About Allegra - Spiritual Guide & Healer",
    description: "Meet Allegra, your guide for coming back to who you really are—free, alive, and true. Discover her unique approach to spiritual transformation.",
    type: "website",
  },
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
