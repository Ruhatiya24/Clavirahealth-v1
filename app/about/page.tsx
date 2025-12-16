/**
 * About Us Page
 * Required for AdSense approval - establishes site legitimacy
 */

import type { Metadata } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${SITE_CONFIG.name}'s mission to provide trusted health information.`,
}

export default function AboutPage() {
  return (
    <div className="py-12">
      <div className="container-premium max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
          About CareNext
        </h1>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 leading-relaxed">
              CareNext is dedicated to providing evidence-based health information that empowers individuals to make informed decisions about their wellbeing. We believe that access to accurate, understandable health knowledge is a fundamental right.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Our Approach
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Every article published on CareNext undergoes rigorous review to ensure accuracy and clarity. Our content is:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Written by experienced health writers and journalists</li>
              <li>Reviewed by licensed medical professionals</li>
              <li>Based on current, peer-reviewed research</li>
              <li>Updated regularly to reflect the latest medical understanding</li>
              <li>Written in clear, accessible language for general audiences</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Editorial Standards
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We maintain strict editorial independence. Our content is created to educate and inform, not to promote specific products, treatments, or services. All potential conflicts of interest are clearly disclosed.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We do not provide medical advice, diagnoses, or treatment recommendations. Our articles are for informational purposes only and should never replace professional medical consultation.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Our Team
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              CareNext content is developed by a diverse team of healthcare professionals, researchers, and medical writers with expertise across various health disciplines. Our medical reviewers include board-certified physicians, registered nurses, licensed therapists, and other qualified healthcare providers.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Contact Us
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We welcome your feedback, questions, and suggestions. Please visit our{' '}
              <a href="/contact" className="text-primary-800 underline hover:text-primary-600">
                Contact page
              </a>{' '}
              to get in touch with our team.
            </p>
          </section>

          <section className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Important Notice
            </h3>
            <p className="text-gray-700 leading-relaxed">
              CareNext is an educational health information website. We are not a medical practice, healthcare provider, or telehealth service. We do not offer medical advice, diagnoses, treatment recommendations, or prescriptions. Always consult with a qualified healthcare provider for personalized medical guidance.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

