import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Allegra | Privacy Policy",
  description: "Our privacy policy outlines how we protect and handle your personal information with care and respect.",
}

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
