/**
 * Schema.org structured data generators for SEO and E-E-A-T compliance
 * Helps search engines understand our content structure
 */

import { SITE_CONFIG } from './constants'

interface ArticleSchemaProps {
  headline: string
  description: string
  datePublished: string
  dateModified: string
  authorName: string
  reviewerName?: string
  imageUrl?: string
  url: string
}

export function generateArticleSchema(props: ArticleSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: props.headline,
    description: props.description,
    image: props.imageUrl || `${SITE_CONFIG.url}/images/default-article.jpg`,
    datePublished: props.datePublished,
    dateModified: props.dateModified,
    author: {
      '@type': 'Person',
      name: props.authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/images/logo.png`,
      },
    },
    ...(props.reviewerName && {
      reviewedBy: {
        '@type': 'Person',
        name: props.reviewerName,
      },
    }),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': props.url,
    },
  }
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/images/logo.png`,
    description: SITE_CONFIG.description,
    contactPoint: {
      '@type': 'ContactPoint',
      email: SITE_CONFIG.email,
      contactType: 'Customer Service',
    },
  }
}

export function generateMedicalWebPageSchema(props: { name: string; description: string; url: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: props.name,
    description: props.description,
    url: props.url,
    medicalAudience: {
      '@type': 'MedicalAudience',
      audienceType: 'Patient',
    },
  }
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

