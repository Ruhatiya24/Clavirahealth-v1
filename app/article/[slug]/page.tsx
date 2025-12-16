/**
 * Article Page Template
 * Dynamic route for all article pages
 * 
 * AdSense Compliance Features:
 * - Long-form content (800-1200 words minimum)
 * - Clear author attribution and medical reviewer
 * - Prominent medical disclaimer
 * - Strategic ad placements
 * - Schema.org markup for E-E-A-T
 * - Professional editorial design
 * 
 * To add new articles:
 * 1. Add article metadata to ARTICLES array in lib/articles.ts
 * 2. Add article content to components/article/ArticleContent.tsx
 * 3. Ensure minimum 800 words and 300 words between ad slots
 */

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ArticleLayout from '@/components/article/ArticleLayout'
import { getArticleBySlug, ARTICLES } from '@/lib/articles'
import { getArticleContent } from '@/components/article/ArticleContent'

// Get article metadata based on slug
function getArticleMetadata(slug: string) {
  const article = getArticleBySlug(slug)
  if (!article) return null
  return article
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const article = getArticleMetadata(params.slug)
  
  if (!article) {
    return {
      title: 'Article Not Found',
    }
  }
  
  return {
    title: article.title,
    description: article.description,
    authors: [{ name: article.author.name }],
    keywords: article.tags,
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.description,
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      authors: [article.author.name],
      tags: article.tags,
    },
  }
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticleMetadata(params.slug)
  
  if (!article) {
    notFound()
  }

  const content = getArticleContent(params.slug)
  
  if (!content) {
    notFound()
  }

  return (
    <ArticleLayout metadata={article}>
      {content}
    </ArticleLayout>
  )
}

// Generate static paths for all articles (for static export)
export async function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }))
}
