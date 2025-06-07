import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Allegra | Terms of Service",
  description: "Terms and conditions for using our spiritual healing and guidance services.",
}

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
