/**
 * Site-wide constants for CareNext
 * Centralized configuration for easy updates
 */

export const SITE_CONFIG = {
  name: 'Clarivahealth',
  tagline: 'Your trusted source for health information',
  description: 'Evidence-based health information and wellness guidance for everyday living.',
  url: 'https://clarivahealth.com',
  email: 'contact@clarivahealth.com',
  
  // Social media (optional - add when ready)
  social: {
    twitter: '',
    facebook: '',
  },
  
  // Editorial standards
  editorial: {
    minWordCount: 800,
    readingTimeWPM: 200, // Words per minute for reading time calculation
  },
  
  // AdSense compliance settings
  adsense: {
    // Positions where ad slots can appear
    adPositions: ['after-intro', 'mid-article', 'near-end', 'sidebar'] as const,
    // Minimum content between ads (in words)
    minContentBetweenAds: 300,
  },
} as const

export const LEGAL_PAGES = {
  about: '/about',
  privacy: '/privacy-policy',
  terms: '/terms-of-service',
  disclaimer: '/medical-disclaimer',
  contact: '/contact',
  affiliate: '/affiliate-disclosure',
} as const

export const NAVIGATION_LINKS = [
  { label: 'About', href: LEGAL_PAGES.about },
  { label: 'Privacy Policy', href: LEGAL_PAGES.privacy },
  { label: 'Contact', href: LEGAL_PAGES.contact },
] as const

