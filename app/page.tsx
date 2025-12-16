/**
 * Homepage
 * Main landing page with all health articles
 */

import Link from 'next/link'
import { getAllArticles, formatDate } from '@/lib/articles'

export default function HomePage() {
  const articles = getAllArticles()

  return (
    <div className="min-h-screen">
      {/* Hero Section with Gradient Background */}
      <section className="relative bg-gradient-to-br from-primary-800 via-primary-700 to-accent-600 text-white py-20 mb-16 overflow-hidden">
        {/* Abstract Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container-premium relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight">
              Welcome to Clarivahealth
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
              Evidence-based health information and wellness guidance for everyday living.
            </p>
          </div>
        </div>
      </section>

      <div className="container-premium py-12">

        {/* All Articles Section */}
        <section>
          <div className="mb-8">
            <h2 className="text-3xl font-serif font-bold text-gray-900">
              Latest Health Articles
            </h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => {
              return (
                <Link
                  key={article.slug}
                  href={`/article/${article.slug}`}
                  className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
                >
                  {/* Image Header with Grey Gradient */}
                  <div className="h-48 bg-gradient-to-br from-gray-400 to-gray-600 relative overflow-hidden">
                    {/* Abstract Pattern Overlay */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-2xl"></div>
                      <div className="absolute bottom-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                    </div>
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                        {article.category}
                      </span>
                    </div>
                    
                    {/* Reading Time Badge */}
                    {article.readingTime && (
                      <div className="absolute top-4 right-4">
                        <span className="bg-black/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                          {article.readingTime} min
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-serif font-bold text-gray-900 mb-3 group-hover:text-primary-800 transition-colors line-clamp-2 leading-tight">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3 text-sm leading-relaxed">
                      {article.description}
                    </p>
                    
                    {/* Author & Date */}
                    <div className="flex items-center justify-between text-sm pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-accent-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {article.author.name.charAt(0)}
                        </div>
                        <span className="text-gray-700 font-medium truncate">{article.author.name.split(' ')[0]}</span>
                      </div>
                      <span className="text-gray-500 text-xs">{formatDate(article.datePublished)}</span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        {/* About Section with Gradient */}
        <section className="mt-16 bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-100 rounded-2xl p-8 md:p-12 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-100 rounded-full blur-3xl opacity-30"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
              About Clarivahealth
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Clarivahealth is dedicated to providing evidence-based health information to help you make informed decisions about your wellbeing. Our content is created and reviewed by healthcare professionals committed to accuracy and clarity.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center text-primary-800 font-semibold hover:text-primary-600 transition-colors bg-white px-6 py-3 rounded-lg shadow-sm hover:shadow-md"
            >
              Learn more about us
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

