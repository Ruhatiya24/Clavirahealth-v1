/**
 * ArticleLayout Component
 * Wrapper for all article pages with consistent structure and SEO
 * 
 * Features:
 * - Two-column layout with sidebar for related articles
 * - Consistent max-width and spacing
 * - Schema.org markup injection
 * - Meta tags optimization
 * - AdSense-compliant article structure
 */

import { ReactNode } from 'react'
import ArticleHeader from './ArticleHeader'
import ArticleDisclaimer from './ArticleDisclaimer'
import RelatedArticles from './RelatedArticles'
import StructuredData from '@/components/seo/StructuredData'
import { ArticleMetadata, getRelatedArticles } from '@/lib/articles'
import { generateArticleSchema } from '@/lib/schema'
import { SITE_CONFIG } from '@/lib/constants'

interface ArticleLayoutProps {
  metadata: ArticleMetadata
  children: ReactNode
}

export default function ArticleLayout({ metadata, children }: ArticleLayoutProps) {
  const articleSchema = generateArticleSchema({
    headline: metadata.title,
    description: metadata.description,
    datePublished: metadata.datePublished,
    dateModified: metadata.dateModified,
    authorName: metadata.author.name,
    reviewerName: metadata.reviewer?.name,
    imageUrl: metadata.imageUrl,
    url: `${SITE_CONFIG.url}/article/${metadata.slug}`,
  })

  // Get related articles for sidebar
  const relatedArticles = getRelatedArticles(metadata.slug, 4)

  return (
    <article className="py-12">
      {/* Inject JSON-LD Schema */}
      <StructuredData data={articleSchema} />

      <div className="container-premium">
        {/* Two-Column Layout: Main Content + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Article Content (Left Side) */}
          <div className="lg:col-span-8">
            <div className="max-w-article">
              {/* Article Header with Author Info */}
              <ArticleHeader
                title={metadata.title}
                author={metadata.author}
                reviewer={metadata.reviewer}
                datePublished={metadata.datePublished}
                dateModified={metadata.dateModified}
                readingTime={metadata.readingTime}
                category={metadata.category}
              />

              {/* Medical Disclaimer */}
              <ArticleDisclaimer />

              {/* Article Content */}
              <div className="article-content">
                {children}
              </div>
            </div>
          </div>

          {/* Sidebar (Right Side) */}
          <aside className="lg:col-span-4">
            <RelatedArticles articles={relatedArticles} />
          </aside>
        </div>
      </div>
    </article>
  )
}

