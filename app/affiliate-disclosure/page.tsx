/**
 * Affiliate Disclosure Page
 * Transparency about potential affiliate relationships and monetization
 */

import type { Metadata } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Affiliate Disclosure',
  description: `Affiliate and advertising disclosure for ${SITE_CONFIG.name}.`,
}

export default function AffiliateDisclosurePage() {
  return (
    <div className="py-12">
      <div className="container-premium max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
          Affiliate Disclosure
        </h1>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Advertising and Monetization
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {SITE_CONFIG.name} displays advertisements to help support the cost of producing quality health content. We may participate in advertising programs including, but not limited to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 my-4">
              <li>Google AdSense</li>
              <li>Other display advertising networks</li>
              <li>Affiliate marketing programs</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Affiliate Links
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Some links on {SITE_CONFIG.name} may be affiliate links. This means we may earn a commission if you click on the link and make a purchase, at no additional cost to you. We only recommend products or services that we believe may be helpful to our readers.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our affiliate relationships do not influence our editorial content. All articles are written and reviewed independently, based on evidence and expert guidance, not on potential affiliate earnings.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Display Advertising
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We use third-party advertising companies to serve ads when you visit our website. These companies may use information about your visits to this and other websites to provide advertisements about goods and services that may interest you.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Editorial Independence
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We maintain strict separation between our editorial content and advertising. Our content is created to educate and inform, not to promote products. Health information is based on scientific evidence and medical expertise, regardless of advertising relationships.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              No Medical Product Endorsements
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {SITE_CONFIG.name} does not endorse specific medical treatments, drugs, or healthcare products. Any mention of products or services is for informational purposes only and should not be construed as medical advice or recommendation.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Questions
            </h2>
            <p className="text-gray-700 leading-relaxed">
              If you have questions about our advertising practices or affiliate relationships, please contact us at:
            </p>
            <p className="text-gray-700 mt-2">
              Email: <a href={`mailto:${SITE_CONFIG.email}`} className="text-primary-800 underline hover:text-primary-600">{SITE_CONFIG.email}</a>
            </p>
          </section>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mt-8">
            <p className="text-sm text-gray-700 leading-relaxed">
              This disclosure is provided in accordance with the Federal Trade Commission's 16 CFR, Part 255: "Guides Concerning the Use of Endorsements and Testimonials in Advertising."
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

