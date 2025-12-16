/**
 * RelatedArticles Component
 * Sidebar showing related content to improve engagement and reduce bounce rate
 * 
 * SEO Benefits:
 * - Internal linking
 * - Increased page views
 * - Lower bounce rate
 * - Better user experience
 */

import Link from 'next/link'
import { ArticleMetadata, formatDate } from '@/lib/articles'

interface RelatedArticlesProps {
  articles: ArticleMetadata[]
  title?: string
}

export default function RelatedArticles({ 
  articles, 
  title = 'See Also' 
}: RelatedArticlesProps) {
  if (articles.length === 0) return null

  return (
    <aside className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
      <h3 className="text-lg font-serif font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">
        {title}
      </h3>
      
      <div className="space-y-5">
        {articles.map((article) => (
          <article key={article.slug} className="group">
            <Link 
              href={`/article/${article.slug}`}
              className="block space-y-2"
            >
              {/* Category Badge */}
              <div className="text-xs font-medium text-primary-600 uppercase tracking-wide">
                {article.category}
              </div>
              
              {/* Article Title */}
              <h4 className="text-sm font-semibold text-gray-900 group-hover:text-primary-800 transition-colors leading-tight line-clamp-2">
                {article.title}
              </h4>
              
              {/* Meta Info */}
              <div className="flex items-center text-xs text-gray-500 space-x-2">
                <span>{formatDate(article.datePublished)}</span>
                {article.readingTime && (
                  <>
                    <span>•</span>
                    <span>{article.readingTime} min read</span>
                  </>
                )}
              </div>
            </Link>
          </article>
        ))}
      </div>

      {/* Optional: Back to Homepage Link */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <Link 
          href="/"
          className="text-sm font-medium text-primary-800 hover:text-primary-600 transition-colors inline-flex items-center"
        >
          <svg 
            className="w-4 h-4 mr-1" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          All Articles
        </Link>
      </div>
    </aside>
  )
}

