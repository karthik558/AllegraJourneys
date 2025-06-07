// Blog service for managing blog posts across the application
export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  publishedAt: string
  readTime: number
  category: string
  tags: string[]
  featured: boolean
  status: 'draft' | 'published'
}

// Centralized blog data - this would normally come from a database or CMS
const blogPosts: BlogPost[] = [
  {
    id: "understanding-jyotish-birth-chart",
    title: "Understanding Your Jyotish Birth Chart",
    excerpt: "Discover the ancient wisdom of Vedic astrology and how your birth chart reveals your life's purpose and karmic patterns.",
    content: `# Understanding Your Jyotish Birth Chart

Jyotish, also known as Vedic astrology, is an ancient system of divination that has been practiced in India for thousands of years. Unlike Western astrology, Jyotish is based on the sidereal zodiac and incorporates the concept of karma and dharma into its interpretations.

## What is a Birth Chart?

Your birth chart, or *Janma Kundali*, is a cosmic snapshot of the heavens at the exact moment and location of your birth. It serves as a blueprint of your soul's journey, revealing:

- Your inherent strengths and challenges
- Life purpose and dharmic path
- Karmic patterns from past lives
- Optimal timing for major life decisions
- Relationship compatibility
- Career and financial potential

## The Nine Planets (Grahas)

In Jyotish, we work with nine celestial bodies, each representing different aspects of consciousness:

1. **Surya (Sun)** - Soul, ego, father, authority
2. **Chandra (Moon)** - Mind, emotions, mother, nurturing
3. **Mangal (Mars)** - Energy, courage, siblings, conflict
4. **Budha (Mercury)** - Intelligence, communication, friends
5. **Guru (Jupiter)** - Wisdom, spirituality, teachers, children
6. **Shukra (Venus)** - Love, beauty, relationships, luxury
7. **Shani (Saturn)** - Discipline, karma, delays, lessons
8. **Rahu (North Node)** - Desires, obsessions, foreign influences
9. **Ketu (South Node)** - Liberation, spirituality, past-life karma

## Reading Your Chart

Understanding your birth chart requires knowledge of:
- House meanings and planetary placements
- Planetary aspects and conjunctions
- Dasha (planetary periods) and timing
- Yogas (planetary combinations)
- Transits and their effects

A skilled Jyotish practitioner can help you navigate these complex layers of meaning and provide guidance for your spiritual and material journey.`,
    author: "Allegra Journey",
    publishedAt: "2024-12-01",
    readTime: 8,
    category: "Jyotish",
    tags: ["Astrology", "Birth Chart", "Vedic"],
    featured: true,
    status: "published"
  },
  {
    id: "power-of-somatic-release",
    title: "The Power of Somatic Release",
    excerpt: "Learn how stored emotions in the body can be released through conscious breathwork and movement practices.",
    content: `# The Power of Somatic Release

Our bodies hold the wisdom of every experience we've ever had. Trauma, stress, and unexpressed emotions become stored in our cellular memory, creating patterns of tension and dis-ease that can persist for years or even decades.

## Understanding Somatic Experience

Somatic therapy recognizes that the body and mind are inseparable. When we experience overwhelming stress or trauma, our nervous system activates survival responses - fight, flight, or freeze.

### Signs Your Body is Holding Trauma

- Chronic tension in specific areas
- Unexplained physical symptoms
- Feeling disconnected from your body
- Difficulty breathing deeply
- Hypervigilance or anxiety
- Depression or emotional numbness

## The Release Process

Somatic release work involves:

1. **Awareness** - Learning to notice bodily sensations
2. **Breathing** - Using breath to create safety and flow
3. **Movement** - Allowing natural movement expressions
4. **Integration** - Processing and integrating the experience

### Techniques for Release

- **Breathwork**: Conscious breathing patterns to activate the parasympathetic nervous system
- **Shaking and tremoring**: Allowing the body's natural discharge mechanisms
- **Gentle movement**: Yoga, dance, or intuitive movement
- **Touch and massage**: Professional bodywork or self-massage
- **Vocalization**: Allowing sounds and expressions to emerge

## Creating Safety

The most important aspect of somatic work is creating a sense of safety in the body. This allows the nervous system to relax and begin its natural healing process.`,
    author: "Allegra Journey",
    publishedAt: "2024-11-28",
    readTime: 6,
    category: "Somatic",
    tags: ["Healing", "Breathwork", "Embodiment"],
    featured: false,
    status: "published"
  },
  {
    id: "walking-yogic-path-modern-times",
    title: "Walking the Yogic Path in Modern Times",
    excerpt: "Integrating ancient yogic principles into contemporary life for spiritual growth and inner peace.",
    content: `# Walking the Yogic Path in Modern Times

In our fast-paced modern world, the ancient wisdom of yoga offers a timeless path to inner peace, self-realization, and authentic living. The yogic path is not just about physical postures—it's a complete lifestyle philosophy that can transform every aspect of our being.

## The Eight Limbs of Yoga

Patanjali's eight-limbed path provides a comprehensive framework for spiritual development:

### 1. Yamas (Ethical Restraints)
- **Ahimsa**: Non-violence in thought, word, and action
- **Satya**: Truthfulness and authenticity
- **Asteya**: Non-stealing, including time and energy
- **Brahmacharya**: Moderation and conservation of vital energy
- **Aparigraha**: Non-possessiveness and contentment

### 2. Niyamas (Observances)
- **Saucha**: Cleanliness of body and mind
- **Santosha**: Contentment and gratitude
- **Tapas**: Disciplined practice and self-control
- **Svadhyaya**: Self-study and spiritual reading
- **Ishvara pranidhana**: Surrender to the divine

## Modern Applications

### Mindful Technology Use
In our digital age, practicing digital detox and mindful consumption of media aligns with the principle of ahimsa (non-violence) toward our mental state.

### Conscious Consumption
Choosing ethical, sustainable products reflects the yamas of non-stealing and non-possessiveness.

### Daily Practices
- Morning meditation or pranayama
- Mindful eating with gratitude
- Evening reflection and journaling
- Regular asana practice for physical wellness

The yogic path is a journey of continuous growth and self-discovery, perfectly adaptable to modern life while maintaining its timeless wisdom.`,
    author: "Allegra Journey",
    publishedAt: "2024-11-25",
    readTime: 10,
    category: "Yogic Path",
    tags: ["Yoga", "Spirituality", "Lifestyle"],
    featured: true,
    status: "published"
  },
  {
    id: "moon-cycles-emotional-healing",
    title: "Moon Cycles and Emotional Healing",
    excerpt: "How lunar phases affect our emotional states and can be used for deeper healing work.",
    content: `# Moon Cycles and Emotional Healing

The moon has been humanity's celestial companion since the beginning of time, influencing not just the tides of our oceans but the tides of our emotions. Understanding lunar cycles can become a powerful tool for emotional healing and personal transformation.

## The Four Primary Phases

### New Moon - Setting Intentions
The new moon represents new beginnings and fresh starts. This is an ideal time for:
- Setting intentions for the lunar month ahead
- Planting seeds of new projects or relationships
- Introspective practices like meditation and journaling
- Releasing what no longer serves

### Waxing Moon - Building Energy
As the moon grows, so does our capacity for manifestation:
- Taking action on our intentions
- Building momentum in projects
- Increasing physical activity and energy work
- Strengthening relationships and connections

### Full Moon - Peak Energy and Release
The full moon brings heightened energy and emotions:
- Completing projects and goals
- Celebrating achievements
- Major emotional releases and catharsis
- Enhanced intuition and psychic sensitivity

### Waning Moon - Letting Go
As the moon decreases, we focus on release:
- Letting go of old patterns and habits
- Forgiving and healing past wounds
- Cleansing and purification practices
- Rest and regeneration

## Emotional Healing Practices

### Moon Bathing
Spending time in moonlight, especially during the full moon, can help balance emotions and provide clarity.

### Lunar Journaling
Tracking your emotional patterns alongside moon phases can reveal important insights about your inner rhythms.

### Crystal Work
Different crystals resonate with different moon phases:
- New Moon: Black tourmaline, obsidian
- Waxing Moon: Clear quartz, citrine
- Full Moon: Moonstone, selenite
- Waning Moon: Amethyst, rose quartz

By aligning our healing work with lunar cycles, we tap into natural rhythms that support profound emotional transformation.`,
    author: "Allegra Journey",
    publishedAt: "2024-11-22",
    readTime: 7,
    category: "Astrology",
    tags: ["Moon", "Emotions", "Cycles", "Healing"],
    featured: false,
    status: "published"
  }
]

class BlogService {
  private posts: BlogPost[] = [...blogPosts]

  // Get all posts
  getAllPosts(): BlogPost[] {
    return [...this.posts]
  }

  // Get published posts only
  getPublishedPosts(): BlogPost[] {
    return this.posts.filter(post => post.status === 'published')
  }

  // Get post by ID
  getPostById(id: string): BlogPost | undefined {
    return this.posts.find(post => post.id === id)
  }

  // Get posts by category
  getPostsByCategory(category: string): BlogPost[] {
    return this.posts.filter(post => post.category === category && post.status === 'published')
  }

  // Get featured posts
  getFeaturedPosts(): BlogPost[] {
    return this.posts.filter(post => post.featured && post.status === 'published')
  }

  // Search posts
  searchPosts(query: string): BlogPost[] {
    const searchTerm = query.toLowerCase()
    return this.posts.filter(post => 
      post.status === 'published' && (
        post.title.toLowerCase().includes(searchTerm) ||
        post.excerpt.toLowerCase().includes(searchTerm) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      )
    )
  }

  // Admin functions
  createPost(postData: Omit<BlogPost, 'id'>): BlogPost {
    const newPost: BlogPost = {
      ...postData,
      id: Date.now().toString()
    }
    this.posts.unshift(newPost) // Add to beginning
    return newPost
  }

  updatePost(id: string, postData: Partial<BlogPost>): BlogPost | null {
    const index = this.posts.findIndex(post => post.id === id)
    if (index === -1) return null
    
    this.posts[index] = { ...this.posts[index], ...postData }
    return this.posts[index]
  }

  deletePost(id: string): boolean {
    const index = this.posts.findIndex(post => post.id === id)
    if (index === -1) return false
    
    this.posts.splice(index, 1)
    return true
  }

  // Get statistics
  getStats() {
    const published = this.posts.filter(p => p.status === 'published')
    const drafts = this.posts.filter(p => p.status === 'draft')
    
    return {
      total: this.posts.length,
      published: published.length,
      drafts: drafts.length,
      featured: this.posts.filter(p => p.featured).length,
      categories: [...new Set(this.posts.map(p => p.category))]
    }
  }

  // Get available categories
  getCategories(): string[] {
    return [...new Set(this.posts.map(post => post.category))]
  }
}

// Export singleton instance
export const blogService = new BlogService()
export default blogService
