import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Allegra | Admin",
  description: "Administrative dashboard for managing blog posts, user inquiries, and website content.",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
