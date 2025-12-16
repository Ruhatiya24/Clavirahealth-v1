/**
 * ArticleDisclaimer Component
 * Medical disclaimer required for health content AdSense approval
 * 
 * Compliance Notes:
 * - Clearly states content is not medical advice
 * - Encourages consulting healthcare professionals
 * - Visually prominent but not intrusive
 * - Required for all health-related content
 */

export default function ArticleDisclaimer() {
  return (
    <div className="disclaimer-box" role="note" aria-label="Medical disclaimer">
      <div className="flex items-start space-x-3">
        {/* Warning Icon */}
        <svg
          className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>

        {/* Disclaimer Text */}
        <div className="text-sm text-gray-800 leading-relaxed">
          <p className="font-semibold text-amber-900 mb-1">Medical Disclaimer</p>
          <p>
            The information provided in this article is for educational and informational purposes only and should not be considered medical advice. Always consult with a qualified healthcare provider before making any health decisions or changes to your treatment plan. Do not disregard professional medical advice or delay seeking it because of information you have read on this website.
          </p>
        </div>
      </div>
    </div>
  )
}

