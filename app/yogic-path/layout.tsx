import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Allegra | Yogic Path",
  description: "Explore the transformative practices of yoga, meditation, and spiritual growth to awaken your inner wisdom and connection.",
}

export default function YogicPathLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
