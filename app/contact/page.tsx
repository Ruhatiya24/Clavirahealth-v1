/**
 * Contact Page
 * Required for AdSense approval - provides way for users to reach the site
 */

import type { Metadata } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Get in touch with the ${SITE_CONFIG.name} team.`,
}

export default function ContactPage() {
  return (
    <div className="py-12">
      <div className="container-premium max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
          Contact Us
        </h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-700 leading-relaxed mb-8">
            We welcome your questions, feedback, and suggestions. Please reach out to us using the information below.
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Email
            </h2>
            <p className="text-gray-700 leading-relaxed">
              For general inquiries, editorial questions, or feedback:
            </p>
            <p className="text-xl font-medium text-primary-800 mt-2">
              <a href={`mailto:${SITE_CONFIG.email}`} className="underline hover:text-primary-600">
                {SITE_CONFIG.email}
              </a>
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              What We Can Help With
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>General questions about our content</li>
              <li>Feedback on articles</li>
              <li>Editorial inquiries</li>
              <li>Partnership opportunities</li>
              <li>Technical issues with the website</li>
              <li>Privacy or data concerns</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Response Time
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We strive to respond to all inquiries within 2-3 business days. During peak periods, response times may be longer. Thank you for your patience.
            </p>
          </section>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Important Notice
            </h3>
            <p className="text-gray-700 leading-relaxed">
              <strong>We cannot provide medical advice, diagnoses, or treatment recommendations via email or any other means.</strong> If you have a medical question or concern, please consult with a qualified healthcare provider. In case of emergency, call 911 or your local emergency services immediately.
            </p>
          </div>

          <section className="mt-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Professional Inquiries
            </h2>
            <p className="text-gray-700 leading-relaxed">
              If you are a healthcare professional interested in contributing to {SITE_CONFIG.name} or have partnership proposals, please include relevant credentials and details in your initial email.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

