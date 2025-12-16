/**
 * Article data management utilities
 * Handles article metadata and content organization
 */

export interface ArticleAuthor {
  name: string
  bio: string
  credentials?: string
  imageUrl?: string
}

export interface ArticleMetadata {
  slug: string
  title: string
  description: string
  author: ArticleAuthor
  reviewer?: ArticleAuthor
  datePublished: string
  dateModified: string
  category: string
  tags: string[]
  imageUrl?: string
  readingTime?: number
}

/**
 * Calculate estimated reading time based on word count
 */
export function calculateReadingTime(wordCount: number, wordsPerMinute: number = 200): number {
  return Math.ceil(wordCount / wordsPerMinute)
}

/**
 * Format date for display (e.g., "January 15, 2025")
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Sample authors (replace with real team members later)
 */
export const SAMPLE_AUTHORS: Record<string, ArticleAuthor> = {
  'dr-sarah-johnson': {
    name: 'Dr. Sarah Johnson',
    credentials: 'MD, FACP',
    bio: 'Board-certified internal medicine physician with 15 years of experience in patient care and health education.',
    imageUrl: '/images/authors/placeholder.jpg',
  },
  'michael-chen': {
    name: 'Michael Chen',
    credentials: 'MS, RD',
    bio: 'Registered dietitian and nutrition educator specializing in evidence-based wellness strategies.',
    imageUrl: '/images/authors/placeholder.jpg',
  },
  'emily-roberts': {
    name: 'Emily Roberts',
    credentials: 'PhD',
    bio: 'Health researcher and science communicator with a focus on translating medical research for public understanding.',
    imageUrl: '/images/authors/placeholder.jpg',
  },
}

/**
 * All articles in the system
 */
export const ARTICLES: ArticleMetadata[] = [
  {
    slug: 'understanding-sleep-patterns',
    title: 'Understanding Healthy Sleep Patterns: A Guide to Better Rest',
    description: 'Learn about the science of sleep cycles, factors affecting sleep quality, and evidence-based strategies for improving your nightly rest.',
    author: SAMPLE_AUTHORS['emily-roberts'],
    reviewer: SAMPLE_AUTHORS['dr-sarah-johnson'],
    datePublished: '2025-01-15',
    dateModified: '2025-01-15',
    category: 'Sleep Health',
    tags: ['sleep', 'wellness', 'health education'],
    readingTime: 6,
  },
  {
    slug: 'hydration-and-water-intake',
    title: 'Understanding Hydration: How Much Water Do You Really Need?',
    description: 'Explore the science of hydration, factors affecting water needs, and practical tips for staying properly hydrated throughout the day.',
    author: SAMPLE_AUTHORS['michael-chen'],
    reviewer: SAMPLE_AUTHORS['dr-sarah-johnson'],
    datePublished: '2025-01-14',
    dateModified: '2025-01-14',
    category: 'Nutrition',
    tags: ['hydration', 'nutrition', 'wellness'],
    readingTime: 5,
  },
  {
    slug: 'stress-and-relaxation-techniques',
    title: 'The Science of Stress: Understanding and Managing Daily Pressures',
    description: 'Learn how stress affects your body and mind, plus evidence-based relaxation techniques for managing everyday stress.',
    author: SAMPLE_AUTHORS['emily-roberts'],
    reviewer: SAMPLE_AUTHORS['dr-sarah-johnson'],
    datePublished: '2025-01-13',
    dateModified: '2025-01-13',
    category: 'Mental Health',
    tags: ['stress', 'mental health', 'wellness'],
    readingTime: 7,
  },
  {
    slug: 'building-healthy-eating-habits',
    title: 'Building Sustainable Healthy Eating Habits',
    description: 'Practical guidance on developing long-term healthy eating patterns based on nutrition science and behavioral research.',
    author: SAMPLE_AUTHORS['michael-chen'],
    reviewer: SAMPLE_AUTHORS['dr-sarah-johnson'],
    datePublished: '2025-01-12',
    dateModified: '2025-01-12',
    category: 'Nutrition',
    tags: ['nutrition', 'healthy eating', 'lifestyle'],
    readingTime: 6,
  },
  {
    slug: 'understanding-seasonal-allergies',
    title: 'Understanding Common Seasonal Allergies',
    description: 'Learn about seasonal allergies, their causes, common symptoms, and strategies for managing allergy season.',
    author: SAMPLE_AUTHORS['emily-roberts'],
    reviewer: SAMPLE_AUTHORS['dr-sarah-johnson'],
    datePublished: '2025-01-11',
    dateModified: '2025-01-11',
    category: 'Allergies',
    tags: ['allergies', 'seasonal health', 'immune system'],
    readingTime: 5,
  },
  {
    slug: 'importance-of-physical-activity',
    title: 'The Importance of Regular Physical Activity for Health',
    description: 'Discover how regular physical activity benefits your body and mind, with guidance on building sustainable exercise habits.',
    author: SAMPLE_AUTHORS['michael-chen'],
    reviewer: SAMPLE_AUTHORS['dr-sarah-johnson'],
    datePublished: '2025-01-10',
    dateModified: '2025-01-10',
    category: 'Fitness',
    tags: ['exercise', 'fitness', 'wellness'],
    readingTime: 6,
  },
  {
    slug: 'managing-screen-time-eye-health',
    title: 'Managing Screen Time for Better Eye Health',
    description: 'Learn about digital eye strain, blue light exposure, and practical strategies for protecting your vision in the digital age.',
    author: SAMPLE_AUTHORS['emily-roberts'],
    reviewer: SAMPLE_AUTHORS['dr-sarah-johnson'],
    datePublished: '2025-01-09',
    dateModified: '2025-01-09',
    category: 'Eye Health',
    tags: ['eye health', 'screen time', 'digital wellness'],
    readingTime: 5,
  },
  {
    slug: 'understanding-immune-system',
    title: 'Understanding Your Immune System: How Your Body Fights Illness',
    description: 'Explore how your immune system works, factors that influence immunity, and lifestyle practices that support immune health.',
    author: SAMPLE_AUTHORS['emily-roberts'],
    reviewer: SAMPLE_AUTHORS['dr-sarah-johnson'],
    datePublished: '2025-01-08',
    dateModified: '2025-01-08',
    category: 'Immune Health',
    tags: ['immune system', 'health education', 'wellness'],
    readingTime: 7,
  },
]

/**
 * Get article by slug
 */
export function getArticleBySlug(slug: string): ArticleMetadata | undefined {
  return ARTICLES.find(article => article.slug === slug)
}

/**
 * Get related articles based on category and tags
 */
export function getRelatedArticles(currentSlug: string, limit: number = 3): ArticleMetadata[] {
  const currentArticle = getArticleBySlug(currentSlug)
  if (!currentArticle) return []

  // Score articles by relevance
  const scoredArticles = ARTICLES
    .filter(article => article.slug !== currentSlug)
    .map(article => {
      let score = 0
      
      // Same category = +3 points
      if (article.category === currentArticle.category) {
        score += 3
      }
      
      // Shared tags = +1 point per tag
      const sharedTags = article.tags.filter(tag => 
        currentArticle.tags.includes(tag)
      ).length
      score += sharedTags
      
      return { article, score }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.article)

  return scoredArticles
}

/**
 * Get all articles sorted by date (newest first)
 */
export function getAllArticles(): ArticleMetadata[] {
  return [...ARTICLES].sort((a, b) => 
    new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime()
  )
}

// Legacy export for backward compatibility
export const SAMPLE_ARTICLE = ARTICLES[0]

