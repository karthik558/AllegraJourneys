import { Heart, Star, Flower2, Moon, Sparkles, Quote, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { FloatingZodiacSigns } from "@/components/astrology-signs"
import { AboutImageGallery } from "@/components/about-image-gallery"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function AboutPage() {
	return (
		<main className="min-h-screen pt-20 relative overflow-hidden">
			{/* Background */}
			<div className="absolute inset-0">
				<div className="absolute inset-0 bg-gradient-to-br from-background via-background/90 to-primary/5" />
				<div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-accent/5 to-transparent rounded-full blur-3xl" />
				<div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gradient-to-tr from-primary/5 to-transparent rounded-full blur-2xl" />
			</div>

			{/* Floating Zodiac Signs */}
			<FloatingZodiacSigns />

			<div className="container mx-auto px-4 py-12 relative z-10">
				
				{/* Hero Section */}
				<section className="text-center mb-20 pt-12">
					<div className="max-w-4xl mx-auto space-y-8">
						<div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 backdrop-blur-sm">
							<div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
							<span className="text-sm font-medium text-accent tracking-wide">Your Guide to Transformation</span>
						</div>

						<h1 className="text-5xl md:text-7xl font-playfair font-bold leading-tight">
							Coming Back to
							<span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-4">
								Who You Really Are
							</span>
						</h1>

						<p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
							I help souls remember their true essence through ancient wisdom, modern healing, and the sacred art of deep listening.
						</p>

						<div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
							<a
								href="#journey"
								className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-accent to-primary text-white font-medium hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-accent/25"
							>
								Discover My Journey
								<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
							</a>
							<a
								href="/contact"
								className="inline-flex items-center px-8 py-4 rounded-full border border-accent/30 text-accent hover:bg-accent/10 font-medium transition-all duration-300"
							>
								Start Your Transformation
							</a>
						</div>
					</div>
				</section>

				{/* Image Gallery Section */}
				<AboutImageGallery />

				{/* About Me Section */}
				<section id="journey" className="mb-20">
					<div className="max-w-6xl mx-auto">
						<div className="grid lg:grid-cols-2 gap-16 items-center">
							<div className="space-y-8">
								<div>
									<h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
										The Soul Behind
										<span className="block text-accent mt-2">The Sacred Work</span>
									</h2>
									<p className="text-xl text-muted-foreground leading-relaxed">
										I am Allegra, and I believe in the profound intelligence that lives within you. 
										My work is not about fixing or changing you — it's about creating space for your 
										true self to emerge, clear and free.
									</p>
								</div>

								<div className="space-y-6">
									<div className="flex items-start gap-4">
										<div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
											<Heart className="w-4 h-4 text-accent" />
										</div>
										<div>
											<h3 className="font-semibold text-lg mb-2">Deep Listening & Presence</h3>
											<p className="text-muted-foreground">I listen beyond words to the deeper part of you that already knows the way forward.</p>
										</div>
									</div>

									<div className="flex items-start gap-4">
										<div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
											<Star className="w-4 h-4 text-accent" />
										</div>
										<div>
											<h3 className="font-semibold text-lg mb-2">Ancient Wisdom Meets Modern Life</h3>
											<p className="text-muted-foreground">I bridge timeless practices with contemporary understanding to support real, lasting change.</p>
										</div>
									</div>

									<div className="flex items-start gap-4">
										<div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
											<Sparkles className="w-4 h-4 text-accent" />
										</div>
										<div>
											<h3 className="font-semibold text-lg mb-2">Vibrational Alignment</h3>
											<p className="text-muted-foreground">I help you align with your natural frequency, because how you feel shapes what you attract.</p>
										</div>
									</div>
								</div>
							</div>

							<div className="relative">
								<Card className="glass-effect bg-gradient-to-br from-accent/5 to-primary/5 border-accent/20 p-8">
									<CardContent className="p-0 space-y-6">
										<div className="text-center">
											<Quote className="w-12 h-12 text-accent mx-auto mb-4" />
											<blockquote className="text-2xl font-playfair italic text-foreground mb-4">
												"You are not broken. You are not lost. You are simply remembering."
											</blockquote>
											<cite className="text-accent font-medium">— My Core Belief</cite>
										</div>
									</CardContent>
								</Card>
							</div>
						</div>
					</div>
				</section>

				{/* Core Values Section */}
				<section className="mb-20">
					<div className="text-center mb-16">
						<h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
							Pillars of
							<span className="block text-accent mt-2">Sacred Transformation</span>
						</h2>
						<p className="text-xl text-muted-foreground max-w-3xl mx-auto">
							Each pillar represents a pathway back to your authentic self.
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
						{[
							{
								icon: Moon,
								title: "Silence as Source",
								description: "From silence everything rises. In stillness, the mind remembers its true nature.",
								practices: ["Meditation", "Japa", "Breath Work"]
							},
							{
								icon: Heart,
								title: "Somatic Intelligence",
								description: "The body holds supreme intelligence. Through it, we reclaim our sovereignty and freedom.",
								practices: ["Somatic Awareness", "Emotional Release", "Body Work"]
							},
							{
								icon: Star,
								title: "Celestial Guidance",
								description: "The stars don't define you — they remind you of your inner wisdom and cosmic rhythm.",
								practices: ["Jyotish", "Gene Keys", "Soul Guidance"]
							},
							{
								icon: Sparkles,
								title: "Vibrational Medicine",
								description: "Sound, breath, and frequency are medicine that recalibrates your entire being.",
								practices: ["Mantra", "Kriya", "Sound Healing"]
							}
						].map((value, index) => {
							const IconComponent = value.icon;
							return (
								<Card
									key={value.title}
									className="group h-full transition-all duration-500 hover:scale-105 hover:shadow-2xl glass-effect bg-gradient-to-br from-background/50 to-background border-accent/20 hover:border-accent/40 relative overflow-hidden"
									style={{ animationDelay: `${index * 150}ms` }}
								>
									<CardContent className="p-8 space-y-6 relative z-10 text-center">
										<div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform border border-accent/30">
											<IconComponent className="w-8 h-8 text-accent" />
										</div>

										<h3 className="text-xl font-playfair font-bold text-foreground">
											{value.title}
										</h3>

										<p className="text-sm text-muted-foreground leading-relaxed">
											{value.description}
										</p>

										<div className="space-y-2">
											{value.practices.map((practice, practiceIndex) => (
												<div key={practiceIndex} className="flex justify-center">
													<span className="inline-flex items-center px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-xs font-medium text-accent">
														{practice}
													</span>
												</div>
											))}
										</div>
									</CardContent>
								</Card>
							);
						})}
					</div>
				</section>

				{/* How We Work Together Section */}
				<section className="mb-20">
					<div className="max-w-4xl mx-auto text-center">
						<h2 className="text-4xl md:text-5xl font-playfair font-bold mb-8">
							How We Journey
							<span className="block text-accent mt-2">Together</span>
						</h2>
						
						<Card className="glass-effect bg-gradient-to-br from-background/80 to-accent/5 border-accent/20 p-12">
							<CardContent className="p-0 space-y-8">
								<div className="grid md:grid-cols-3 gap-8">
									<div className="text-center space-y-4">
										<div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center mx-auto">
											<span className="text-2xl font-bold text-accent">1</span>
										</div>
										<h3 className="font-semibold text-lg">Deep Listening</h3>
										<p className="text-muted-foreground text-sm">I create sacred space to hear what your soul is really saying.</p>
									</div>

									<div className="text-center space-y-4">
										<div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center mx-auto">
											<span className="text-2xl font-bold text-accent">2</span>
										</div>
										<h3 className="font-semibold text-lg">Gentle Unraveling</h3>
										<p className="text-muted-foreground text-sm">Together we dissolve what no longer serves with compassion and wisdom.</p>
									</div>

									<div className="text-center space-y-4">
										<div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center mx-auto">
											<span className="text-2xl font-bold text-accent">3</span>
										</div>
										<h3 className="font-semibold text-lg">Authentic Emergence</h3>
										<p className="text-muted-foreground text-sm">Your true self emerges naturally, aligned with your deepest purpose.</p>
									</div>
								</div>

								<div className="border-t border-accent/20 pt-8">
									<p className="text-lg text-muted-foreground italic">
										This is not therapy. This is not coaching. This is sacred work — a return to wholeness.
									</p>
								</div>
							</CardContent>
						</Card>
					</div>
				</section>

				{/* Sacred Wisdom Quote */}
				<section className="mb-20">
					<div className="max-w-4xl mx-auto text-center">
						<Card className="glass-effect bg-gradient-to-br from-amber-50/30 to-orange-50/20 dark:from-amber-950/20 dark:to-orange-950/10 border-accent/20 p-12">
							<CardContent className="p-0">
								<Quote className="w-16 h-16 text-accent/40 mx-auto mb-8" />
								<blockquote className="text-3xl md:text-4xl font-playfair italic text-foreground leading-relaxed mb-8">
									"You are the only one who truly knows. That wisdom has always lived inside you."
								</blockquote>
								<p className="text-xl text-muted-foreground">
									Leave behind the outer seeker. Tune in. Become the discoverer.
								</p>
							</CardContent>
						</Card>
					</div>
				</section>

				{/* Call to Action */}
				<section className="text-center mb-20">
					<div className="max-w-3xl mx-auto space-y-8">
						<h2 className="text-4xl font-playfair font-bold">
							Ready to Remember
							<span className="block text-accent mt-2">Who You Really Are?</span>
						</h2>
						
						<p className="text-xl text-muted-foreground leading-relaxed">
							Your journey home to yourself begins with a single step. I'm here to walk beside you.
						</p>

						<div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
							<a
								href="/#offerings"
								className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-accent to-primary text-white font-medium hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-accent/25"
							>
								Explore Sacred Offerings
								<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
							</a>
							<a
								href="/contact"
								className="inline-flex items-center px-8 py-4 rounded-full border border-accent/30 text-accent hover:bg-accent/10 font-medium transition-all duration-300"
							>
								Connect with Allegra
							</a>
						</div>

						<div className="flex items-center justify-center gap-4 pt-12">
							<div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent w-32"></div>
							<div className="w-3 h-3 rounded-full bg-accent animate-pulse"></div>
							<div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent w-32"></div>
						</div>
					</div>
				</section>
			</div>
		</main>
	)
}
