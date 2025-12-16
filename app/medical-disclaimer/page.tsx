/**
 * Medical Disclaimer Page
 * REQUIRED for health content AdSense approval
 */

import type { Metadata } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Medical Disclaimer',
  description: `Medical disclaimer for ${SITE_CONFIG.name} - Important information about our health content.`,
}

export default function MedicalDisclaimerPage() {
  return (
    <div className="py-12">
      <div className="container-premium max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
          Medical Disclaimer
        </h1>

        <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg mb-8">
          <p className="text-lg font-semibold text-gray-900 mb-2">
            Important Notice
          </p>
          <p className="text-gray-800 leading-relaxed">
            The content provided on {SITE_CONFIG.name} is for informational and educational purposes only. It is not intended to be a substitute for professional medical advice, diagnosis, or treatment.
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Not Medical Advice
            </h2>
            <p className="text-gray-700 leading-relaxed">
              The health information, articles, and resources available on {SITE_CONFIG.name} are provided for general informational purposes only. This content is not intended to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 my-4">
              <li>Provide medical advice, diagnosis, or treatment</li>
              <li>Replace consultation with qualified healthcare professionals</li>
              <li>Create a doctor-patient relationship</li>
              <li>Recommend specific medical treatments or products</li>
              <li>Guarantee any particular health outcome</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Always Seek Professional Medical Advice
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Always seek the advice of your physician or other qualified healthcare provider with any questions you may have regarding a medical condition or treatment. Never disregard professional medical advice or delay in seeking it because of something you have read on {SITE_CONFIG.name}.
            </p>
            <p className="text-gray-700 leading-relaxed">
              If you think you may have a medical emergency, call your doctor, go to the emergency department, or call emergency services immediately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              No Warranties
            </h2>
            <p className="text-gray-700 leading-relaxed">
              While we strive to provide accurate and up-to-date information, {SITE_CONFIG.name} makes no representations or warranties about the accuracy, reliability, completeness, or timeliness of the content. Medical knowledge constantly evolves, and information may become outdated.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Individual Results May Vary
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Health outcomes and responses to treatments vary significantly from person to person. Information on this website should not be interpreted as a promise or guarantee of any particular result. Your personal health circumstances are unique and require individualized medical evaluation.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Third-Party Content and Links
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {SITE_CONFIG.name} may reference or link to third-party websites, studies, or resources. We are not responsible for the accuracy or reliability of third-party content. The inclusion of links does not imply endorsement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              User Responsibility
            </h2>
            <p className="text-gray-700 leading-relaxed">
              You are solely responsible for how you use the information provided on {SITE_CONFIG.name}. Any reliance you place on our content is strictly at your own risk. We recommend verifying all information with your healthcare provider.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Limitation of Liability
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {SITE_CONFIG.name} and its contributors shall not be held liable for any damages, direct or indirect, arising from the use of information on this website. This includes, but is not limited to, loss of health, injury, or any adverse health outcome.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
              Contact Information
            </h2>
            <p className="text-gray-700 leading-relaxed">
              If you have questions about this Medical Disclaimer, please contact us at:
            </p>
            <p className="text-gray-700 mt-2">
              Email: <a href={`mailto:${SITE_CONFIG.email}`} className="text-primary-800 underline hover:text-primary-600">{SITE_CONFIG.email}</a>
            </p>
          </section>

          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg mt-8">
            <p className="text-lg font-semibold text-red-900 mb-2">
              Emergency Situations
            </p>
            <p className="text-red-800 leading-relaxed">
              If you are experiencing a medical emergency, do not use this website. Call 911 (US), 999 (UK), or your local emergency number immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

