import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Allegra | Contact",
  description: "Get in touch for spiritual guidance, healing sessions, or to learn more about our services. We're here to support your journey.",
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
