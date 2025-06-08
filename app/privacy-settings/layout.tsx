import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Allegra | Privacy Settings",
  description: "Manage your privacy preferences and control how we use cookies to enhance your experience with our spiritual services.",
}

export default function PrivacySettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
