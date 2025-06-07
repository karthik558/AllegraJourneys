import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Allegra | Blogs",
  description: "Explore spiritual insights, wisdom, and guidance through our collection of transformative blog posts on Jyotish, Somatic healing, and the Yogic Path.",
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
