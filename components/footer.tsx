import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-playfair font-bold text-foreground">Allegra Journeys</h3>
            <p className="text-sm text-muted-foreground">
              Guiding souls toward healing, wisdom, and spiritual awakening through ancient practices and modern
              understanding.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Pillars</h4>
            <div className="space-y-2 text-sm">
              <Link href="/jyotish" className="block hover:text-accent transition-colors">
                Jyotish
              </Link>
              <Link href="/somatic" className="block hover:text-accent transition-colors">
                Somatic-Emotional Release
              </Link>
              <Link href="/yogic-path" className="block hover:text-accent transition-colors">
                Yogic Path
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Connect</h4>
            <div className="space-y-2 text-sm">
              <Link href="/contact" className="block hover:text-accent transition-colors">
                Contact
              </Link>
              <Link href="/about" className="block hover:text-accent transition-colors">
                About
              </Link>
              <Link href="/testimonials" className="block hover:text-accent transition-colors">
                Testimonials
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Legal</h4>
            <div className="space-y-2 text-sm">
              <Link href="/privacy" className="block hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="block hover:text-accent transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Allegra Journeys. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
