/**
 * Footer Component
 * Site footer with legal links and copyright information
 * 
 * AdSense Compliance:
 * - Clear access to Privacy Policy (required)
 * - Medical Disclaimer visibility (health content requirement)
 * - About Us page link (site legitimacy)
 * - Professional design signals credibility
 */

import Link from 'next/link'
import { SITE_CONFIG, LEGAL_PAGES } from '@/lib/constants'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    {
      title: 'About',
      links: [
        { label: 'About Us', href: LEGAL_PAGES.about },
        { label: 'Contact', href: LEGAL_PAGES.contact },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: LEGAL_PAGES.privacy },
        { label: 'Terms of Service', href: LEGAL_PAGES.terms },
        { label: 'Medical Disclaimer', href: LEGAL_PAGES.disclaimer },
        { label: 'Affiliate Disclosure', href: LEGAL_PAGES.affiliate },
      ],
    },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container-premium py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h2 className="text-xl font-serif font-bold text-white mb-3">
              {SITE_CONFIG.name}
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              {SITE_CONFIG.description}
            </p>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <p className="text-xs text-gray-500">
              This site is for informational purposes only. Always consult a qualified healthcare provider.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

