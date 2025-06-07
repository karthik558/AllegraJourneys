import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Allegra | Somatic Healing",
  description: "Experience transformative Somatic-Emotional Release therapy to heal trauma, release tension, and restore your natural vitality.",
}

export default function SomaticLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
