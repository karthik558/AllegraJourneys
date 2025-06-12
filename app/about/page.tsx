"use client"

import { Heart, Star, Flower2, Sun, Moon, Sparkles, TreePine, Waves, Wind, Compass, Mountain } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { FloatingZodiacSigns } from "@/components/astrology-signs"
import { useTranslations } from "next-intl"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function AboutPage() {
	const t = useTranslations('about')
	
	// Generate pillars from translation data
	const pillars = t.raw('pillars.items').map((pillar: any, index: number) => ({
		...pillar,
		icon: [Moon, Heart, Star, Sparkles, Flower2, TreePine, Sun][index] || Star,
		gradient: [
			"from-slate-200/40 via-slate-100/30 to-slate-200/40 dark:from-slate-700/20 dark:to-slate-600/20",
			"from-rose-200/40 via-pink-100/30 to-rose-200/40 dark:from-rose-700/20 dark:to-pink-600/20",
			"from-amber-200/40 via-yellow-100/30 to-amber-200/40 dark:from-amber-700/20 dark:to-yellow-600/20",
			"from-purple-200/40 via-violet-100/30 to-purple-200/40 dark:from-purple-700/20 dark:to-violet-600/20",
			"from-emerald-200/40 via-green-100/30 to-emerald-200/40 dark:from-emerald-700/20 dark:to-green-600/20",
			"from-stone-200/40 via-stone-100/30 to-stone-200/40 dark:from-stone-700/20 dark:to-stone-600/20",
			"from-orange-200/40 via-amber-100/30 to-orange-200/40 dark:from-orange-700/20 dark:to-amber-600/20"
		][index] || "from-slate-200/40 via-slate-100/30 to-slate-200/40",
		iconBg: [
			"from-slate-300/50 to-slate-200/50 dark:from-slate-700/30 dark:to-slate-600/30",
			"from-rose-300/50 to-pink-200/50 dark:from-rose-700/30 dark:to-pink-600/30",
			"from-amber-300/50 to-yellow-200/50 dark:from-amber-700/30 dark:to-yellow-600/30",
			"from-purple-300/50 to-violet-200/50 dark:from-purple-700/30 dark:to-violet-600/30",
			"from-emerald-300/50 to-green-200/50 dark:from-emerald-700/30 dark:to-green-600/30",
			"from-stone-300/50 to-stone-200/50 dark:from-stone-700/30 dark:to-stone-600/30",
			"from-orange-300/50 to-amber-200/50 dark:from-orange-700/30 dark:to-amber-600/30"
		][index] || "from-slate-300/50 to-slate-200/50",
		badgeBg: [
			"bg-slate-200/60 dark:bg-slate-700/40 border-slate-300/60 dark:border-slate-600/60",
			"bg-rose-200/60 dark:bg-rose-700/40 border-rose-300/60 dark:border-rose-600/60",
			"bg-amber-200/60 dark:bg-amber-700/40 border-amber-300/60 dark:border-amber-600/60",
			"bg-purple-200/60 dark:bg-purple-700/40 border-purple-300/60 dark:border-purple-600/60",
			"bg-emerald-200/60 dark:bg-emerald-700/40 border-emerald-300/60 dark:border-emerald-600/60",
			"bg-stone-200/60 dark:bg-stone-700/40 border-stone-300/60 dark:border-stone-600/60",
			"bg-orange-200/60 dark:bg-orange-700/40 border-orange-300/60 dark:border-orange-600/60"
		][index] || "bg-slate-200/60 dark:bg-slate-700/40"
	}))
	
	return (
		<main className="min-h-screen pt-20 relative overflow-hidden">
			{/* Astrology Background */}
			<div className="absolute inset-0">
				<div
					className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15"
					style={{
						backgroundImage: 'url(/img/astro/bg-star.png)',
					}}
				/>
				<div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-primary/10" />
			</div>

			{/* Floating Zodiac Signs */}
			<FloatingZodiacSigns />

			<div className="container mx-auto px-4 py-12 relative z-10">
				{/* Hero Section */}
				<div className="text-center mb-20 pt-12">
					<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
						<Heart className="w-4 h-4 text-accent" />
						<span className="text-sm font-medium text-accent">{t('badge')}</span>
					</div>

					<h1 className="text-5xl md:text-7xl font-playfair font-bold mb-8">
						{t('title')}
						<span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
							{t('titleHighlight')}
						</span>
					</h1>

					<p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-12">
						{t('description')}
					</p>

					<div className="flex justify-center space-x-4 mb-16">
						<div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
						<div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-1000"></div>
						<div className="w-2 h-2 rounded-full bg-accent animate-pulse delay-700"></div>
					</div>
				</div>

				{/* Essence Section */}
				<div className="max-w-4xl mx-auto mb-24">
					<Card className="glass-effect bg-gradient-to-br from-amber-800/10 to-amber-700/10 border-accent/20 hover:border-accent/40 relative overflow-hidden">
						<CardContent className="p-12 text-center space-y-8">
							<div className="mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center border border-accent/20">
								<Flower2 className="w-8 h-8 text-accent" />
							</div>

							<h2 className="text-3xl md:text-4xl font-playfair font-bold">{t('essence.title')}</h2>

							<div className="prose prose-lg max-w-none text-foreground leading-relaxed space-y-6">
								<p>
									{t('essence.description1')}
								</p>
								<p>
									{t('essence.description2')}
								</p>
							</div>

							<div className="flex justify-center space-x-2 opacity-70">
								<div className="w-2 h-2 rounded-full bg-accent"></div>
								<div className="w-2 h-2 rounded-full bg-accent"></div>
								<div className="w-2 h-2 rounded-full bg-accent"></div>
							</div>
						</CardContent>
					</Card>
				</div>

				{/* How I Work Section */}
				<div className="max-w-4xl mx-auto mb-24">
					<div className="text-center mb-16">
						<h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">{t('howIWork.title')}</h2>
						<p className="text-xl text-muted-foreground">{t('howIWork.subtitle')}</p>
					</div>

					<div className="grid md:grid-cols-2 gap-8">
						{t.raw('howIWork.points').map((point: string, index: number) => (
							<Card key={index} className="glass-effect bg-gradient-to-br from-stone-600/10 to-stone-500/10 border-accent/20 hover:border-accent/40 hover:scale-105 transition-all duration-300">
								<CardContent className="p-6">
									<div className="flex items-start gap-4">
										<div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center text-accent text-sm font-bold border border-accent/20 flex-shrink-0 mt-1">
											{index + 1}
										</div>
										<p className="text-foreground leading-relaxed">{point}</p>
									</div>
								</CardContent>
							</Card>
						))}
					</div>
				</div>

				{/* Who I Work With Section */}
				<div className="max-w-4xl mx-auto mb-24">
					<Card className="glass-effect bg-gradient-to-br from-green-800/10 to-green-700/10 border-accent/20 hover:border-accent/40 relative overflow-hidden">
						<CardContent className="p-12 text-center space-y-8">
							<div className="mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br from-green-700/20 to-emerald-600/20 flex items-center justify-center border border-accent/20">
								<Heart className="w-8 h-8 text-accent" />
							</div>

							<h2 className="text-3xl md:text-4xl font-playfair font-bold">{t('whoIWorkWith.title')}</h2>

							<div className="prose prose-lg max-w-none text-foreground leading-relaxed space-y-4">
								<p>
									{t('whoIWorkWith.description1')}
								</p>
								<p>
									{t('whoIWorkWith.description2')}
								</p>
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Seven Pillars Section */}
				<div className="mb-24">
					<div className="text-center mb-16">
						<h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
							{t('pillars.title')}
							<span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
								{t('pillars.titleHighlight')}
							</span>
						</h2>
						<p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
							{t('pillars.subtitle')}
						</p>
					</div>

					{/* First 6 pillars in grid */}
					<div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto mb-8">
						{pillars.slice(0, 6).map((pillar: any, index: number) => {
							const IconComponent = pillar.icon;
							return (
								<Card
									key={pillar.title}
									className={`h-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 cursor-pointer glass-effect bg-gradient-to-br ${pillar.gradient} border-accent/30 hover:border-accent/50 relative overflow-hidden group`}
									style={{
										animationDelay: `${index * 100}ms`
									}}
								>
									<CardContent className="p-8 space-y-6 relative z-10">
										{/* Icon */}
										<div className="mb-6">
											<div className={`mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br ${pillar.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform border border-accent/30`}>
												<IconComponent className="w-8 h-8 text-accent" />
											</div>
										</div>

										{/* Title */}
										<h3 className="text-xl font-playfair font-bold text-center mb-4 text-foreground">{pillar.title}</h3>

										{/* Description */}
										<p className="text-sm text-muted-foreground leading-relaxed text-center mb-6">
											{pillar.description}
										</p>

										{/* Practices */}
										<div className="space-y-2">
											{pillar.practices.map((practice: string, practiceIndex: number) => (
												<div key={practiceIndex} className="flex justify-center">
													<span className={`inline-flex items-center px-3 py-1 rounded-full ${pillar.badgeBg} text-xs font-medium text-accent backdrop-blur-sm`}>
														{practice}
													</span>
												</div>
											))}
										</div>

										{/* Decorative element */}
										<div className="flex justify-center space-x-2 opacity-50 group-hover:opacity-100 transition-opacity pt-4">
											<div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
											<div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
											<div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
										</div>
									</CardContent>
								</Card>
							);
						})}
					</div>

					{/* 7th pillar centered */}
					<div className="flex justify-center max-w-7xl mx-auto">
						<div className="w-full max-w-md">
							{(() => {
								const pillar = pillars[6]; // 7th pillar
								const IconComponent = pillar.icon;
								return (
									<Card
										className={`h-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 cursor-pointer glass-effect bg-gradient-to-br ${pillar.gradient} border-accent/30 hover:border-accent/50 relative overflow-hidden group`}
										style={{
											animationDelay: '600ms'
										}}
									>
										<CardContent className="p-8 space-y-6 relative z-10">
											{/* Icon */}
											<div className="mb-6">
												<div className={`mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br ${pillar.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform border border-accent/30`}>
													<IconComponent className="w-8 h-8 text-accent" />
												</div>
											</div>

											{/* Title */}
											<h3 className="text-xl font-playfair font-bold text-center mb-4 text-foreground">{pillar.title}</h3>

											{/* Description */}
											<p className="text-sm text-muted-foreground leading-relaxed text-center mb-6">
												{pillar.description}
											</p>

											{/* Practices */}
											<div className="space-y-2">
												{pillar.practices.map((practice: string, practiceIndex: number) => (
													<div key={practiceIndex} className="flex justify-center">
														<span className={`inline-flex items-center px-3 py-1 rounded-full ${pillar.badgeBg} text-xs font-medium text-accent backdrop-blur-sm`}>
															{practice}
														</span>
													</div>
												))}
											</div>

											{/* Decorative element */}
											<div className="flex justify-center space-x-2 opacity-50 group-hover:opacity-100 transition-opacity pt-4">
												<div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
												<div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
												<div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
											</div>
										</CardContent>
									</Card>
								);
							})()}
						</div>
					</div>
				</div>

				{/* The Journey Section */}
				<div className="max-w-4xl mx-auto mb-24">
					<Card className="glass-effect bg-gradient-to-br from-purple-800/10 to-violet-700/10 border-accent/20 hover:border-accent/40 relative overflow-hidden">
						<CardContent className="p-12 space-y-8">
							<div className="text-center">
								<div className="mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br from-purple-700/20 to-violet-600/20 flex items-center justify-center border border-accent/20 mb-6">
									<Star className="w-8 h-8 text-accent" />
								</div>

								<h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">The Journey We Take</h2>
								<p className="text-xl text-muted-foreground mb-8">This is a path of coming home to yourself.</p>
							</div>

							<div className="grid md:grid-cols-2 gap-6">
								{[
									"inner calm and presence",
									"emotional clarity",
									"trust in life's timing",
									"a personal connection with the Mystery",
									"living with purpose",
									"making space for joy, creativity and love",
									"becoming the creator of your own experience"
								].map((item, index) => (
									<div key={index} className="flex items-center gap-3">
										<div className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: `${index * 200}ms` }}></div>
										<span className="text-foreground">{item}</span>
									</div>
								))}
							</div>

							<div className="text-center pt-8 border-t border-accent/20 space-y-4">
								<p className="text-lg text-foreground italic">
									You are not alone on this path. Life walks with you.
								</p>
								<p className="text-lg text-foreground">
									And when you align with her, she moves through you— <br />
									<em>with beauty, grace, and power.</em>
								</p>
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Sacred Quote Section */}
				<div className="text-center mb-24">
					<div className="max-w-4xl mx-auto">
						<Card className="glass-effect bg-gradient-to-br from-amber-800/10 to-orange-700/10 border-accent/20 hover:border-accent/40 relative overflow-hidden">
							<CardContent className="p-12 text-center space-y-8">
								<blockquote className="text-2xl md:text-3xl font-playfair font-light leading-relaxed relative">
									<span className="text-accent/40 text-4xl absolute -top-4 -left-4">"</span>
									<span className="relative z-10 text-foreground italic">
										The more still you are, the more love flows into the world through you.
									</span>
									<span className="text-accent/40 text-4xl absolute -bottom-8 -right-4">"</span>
								</blockquote>
								<cite className="text-accent font-medium">— Richard Rudd</cite>
							</CardContent>
						</Card>
					</div>
				</div>

				{/* Final Wisdom Section */}
				<div className="text-center mb-24">
					<div className="max-w-4xl mx-auto space-y-8">
						<p className="text-xl text-muted-foreground leading-relaxed">
							{t('finalWisdom.intro')}
						</p>

						<div className="text-2xl md:text-3xl font-playfair font-bold text-accent space-y-4">
							<p>{t('finalWisdom.wisdom1')}</p>
							<p>{t('finalWisdom.wisdom2')}</p>
						</div>

						<p className="text-xl text-muted-foreground leading-relaxed">
							{t('finalWisdom.conclusion')}
						</p>

						<div className="flex items-center justify-center gap-6 pt-8">
							<div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-accent w-20"></div>
							<div className="w-3 h-3 rounded-full bg-accent animate-pulse"></div>
							<div className="h-px bg-gradient-to-r from-accent via-accent/50 to-transparent w-20"></div>
						</div>
					</div>
				</div>

				{/* Call to Action */}
				<div className="text-center mb-24">
					<div className="max-w-2xl mx-auto">
						<p className="text-lg text-muted-foreground mb-8 leading-relaxed">
							{t('callToAction.text')}
						</p>
						<div className="flex flex-col sm:flex-row items-center justify-center gap-4">
							<a
								href="/#offerings"
								className="inline-flex items-center px-8 py-3 rounded-full bg-gradient-to-r from-accent to-primary text-white dark:text-white hover:text-white font-medium hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-accent/25 [&:hover]:text-white"
							>
								{t('callToAction.exploreButton')}
							</a>
							<a
								href="/contact"
								className="inline-flex items-center px-8 py-3 rounded-full border border-accent/30 text-accent hover:bg-accent/10 font-medium transition-all duration-300"
							>
								{t('callToAction.connectButton')}
							</a>
						</div>
						<div className="flex items-center justify-center gap-4 mt-8">
							<div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-accent w-16"></div>
							<div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
							<div className="h-px bg-gradient-to-r from-accent via-accent/50 to-transparent w-16"></div>
						</div>
					</div>
				</div>
			</div>
		</main>
	)
}
