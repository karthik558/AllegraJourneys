"use client"

export function QuoteBackground() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/img/image3.jpg" 
          alt="Sacred background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="text-2xl md:text-4xl font-playfair italic text-white leading-relaxed">
            "The path home is not a journey to some distant place, but a remembering of what has always been here, waiting in the sacred chambers of your own heart."
          </blockquote>
          <cite className="block mt-6 text-white/80 text-lg font-light">
            — Ancient Wisdom, Modern Hearts
          </cite>
        </div>
      </div>
    </section>
  )
}
