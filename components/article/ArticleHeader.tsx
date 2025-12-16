/**
 * ArticleHeader Component
 * Displays article title, author, reviewer, and publication dates
 * 
 * E-E-A-T Compliance:
 * - Clear author attribution (Experience)
 * - Medical reviewer disclosure (Expertise)
 * - Publication dates (transparency)
 * - Professional presentation (Trust)
 */

import { ArticleAuthor, formatDate } from '@/lib/articles'

interface ArticleHeaderProps {
  title: string
  author: ArticleAuthor
  reviewer?: ArticleAuthor
  datePublished: string
  dateModified: string
  readingTime?: number
  category?: string
}

export default function ArticleHeader({
  title,
  author,
  reviewer,
  datePublished,
  dateModified,
  readingTime,
  category,
}: ArticleHeaderProps) {
  return (
    <header className="mb-8">
      {/* Article Title */}
      <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight mb-6">
        {title}
      </h1>

      {/* Category Badge */}
      {category && (
        <div className="mb-4">
          <span className="inline-block bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-semibold">
            {category}
          </span>
        </div>
      )}

      {/* Author and Metadata */}
      <div className="flex flex-col space-y-4 text-sm text-gray-600">
        {/* Author */}
        <div className="flex items-center space-x-2">
          <span className="font-medium text-gray-700">By</span>
          <span className="font-semibold text-gray-900">{author.name}</span>
          {author.credentials && (
            <span className="text-gray-500">({author.credentials})</span>
          )}
        </div>

        {/* Medical Reviewer */}
        {reviewer && (
          <div className="flex items-center space-x-2">
            <span className="font-medium text-gray-700">Medically reviewed by</span>
            <span className="font-semibold text-gray-900">{reviewer.name}</span>
            {reviewer.credentials && (
              <span className="text-gray-500">({reviewer.credentials})</span>
            )}
          </div>
        )}

        {/* Publication Dates and Reading Time */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-gray-500">
          <div>
            <span className="font-medium">Published:</span>{' '}
            <time dateTime={datePublished}>{formatDate(datePublished)}</time>
          </div>
          {dateModified !== datePublished && (
            <div>
              <span className="font-medium">Updated:</span>{' '}
              <time dateTime={dateModified}>{formatDate(dateModified)}</time>
            </div>
          )}
          {readingTime && (
            <div>
              <span className="font-medium">Reading time:</span> {readingTime} min
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

