/**
 * Privacy Policy Page
 * REQUIRED for AdSense approval - GDPR/CCPA compliant
 */

import type { Metadata } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy policy for ${SITE_CONFIG.name} - How we collect, use, and protect your information.`,
}

export default function PrivacyPolicyPage() {
  const lastUpdated = 'January 15, 2025'

  return (
    <div className="py-12">
      <div className="container-premium max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
          Privacy Policy
        </h1>
        <p className="text-gray-600 mb-8">Last updated: {lastUpdated}</p>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Introduction
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {SITE_CONFIG.name} ("we," "our," or "us") respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website {SITE_CONFIG.url}.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Information We Collect
            </h2>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Automatically Collected Information
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              When you visit our website, we automatically collect certain information about your device, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>IP address</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring website</li>
              <li>Date and time of visit</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Information You Provide
            </h3>
            <p className="text-gray-700 leading-relaxed">
              We may collect information you voluntarily provide when you contact us, subscribe to newsletters, or participate in surveys. This may include your name, email address, and any other information you choose to share.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              How We Use Your Information
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Operate and maintain our website</li>
              <li>Improve user experience and website functionality</li>
              <li>Analyze website traffic and usage patterns</li>
              <li>Respond to your inquiries and requests</li>
              <li>Send newsletters or updates (with your consent)</li>
              <li>Detect and prevent fraud or abuse</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Cookies and Tracking Technologies
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We use cookies and similar tracking technologies to improve your browsing experience. Cookies are small text files stored on your device that help us:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
              <li>Remember your preferences</li>
              <li>Understand how you interact with our website</li>
              <li>Deliver relevant advertisements</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              You can control cookies through your browser settings. Note that disabling cookies may affect website functionality.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Third-Party Services
            </h2>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Advertising Partners
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              We may use third-party advertising services (such as Google AdSense) to display ads on our website. These partners may use cookies and similar technologies to serve ads based on your browsing activity. We do not control these third-party technologies.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              To learn more about interest-based advertising and opt-out options:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Google Ads Settings: <a href="https://adssettings.google.com" className="text-primary-800 underline hover:text-primary-600" target="_blank" rel="noopener noreferrer">adssettings.google.com</a></li>
              <li>Network Advertising Initiative: <a href="https://optout.networkadvertising.org" className="text-primary-800 underline hover:text-primary-600" target="_blank" rel="noopener noreferrer">optout.networkadvertising.org</a></li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Data Security
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We implement reasonable security measures to protect your information from unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is completely secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Your Privacy Rights
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Depending on your location, you may have certain rights regarding your personal information, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
              <li><strong>Correction:</strong> Request correction of inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your personal information</li>
              <li><strong>Opt-out:</strong> Opt out of marketing communications</li>
              <li><strong>Data portability:</strong> Request transfer of your data to another service</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              To exercise these rights, please contact us at {SITE_CONFIG.email}.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Children's Privacy
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Our website is not directed to children under 13 years of age. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              International Users
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Our website is operated in the United States. If you access our website from outside the US, your information may be transferred to, stored, and processed in the US, which may have different data protection laws than your country.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Changes to This Privacy Policy
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We may update this Privacy Policy periodically. The "Last updated" date at the top of this page indicates when the policy was last revised. Your continued use of our website after changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Contact Us
            </h2>
            <p className="text-gray-700 leading-relaxed">
              If you have questions about this Privacy Policy or our data practices, please contact us at:
            </p>
            <p className="text-gray-700 mt-2">
              Email: <a href={`mailto:${SITE_CONFIG.email}`} className="text-primary-800 underline hover:text-primary-600">{SITE_CONFIG.email}</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

