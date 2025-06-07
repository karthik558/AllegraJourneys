import type { Metadata } from "next"

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  // You can fetch the blog post data here to get the actual title
  // For now, using a generic format
  return {
    title: `Allegra | Blog`,
    description: "Read our latest spiritual insights and wisdom.",
  }
}

export default function BlogPostLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
