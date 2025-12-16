/**
 * AdSlot Component
 * Semantic placeholder for display ads (Google AdSense, Ezoic, Mediavine)
 * 
 * AdSense Compliance Notes:
 * - Uses semantic <aside> element to indicate advertising content
 * - Includes aria-label for accessibility
 * - Placeholder design is minimal and non-intrusive
 * - Position tracking for ad placement optimization
 * 
 * To integrate real ads:
 * 1. Replace .ad-placeholder div with actual ad code
 * 2. Ensure minimum 300 words of content between ads
 * 3. Follow platform-specific guidelines (AdSense, Ezoic, etc.)
 */

interface AdSlotProps {
  position: 'after-intro' | 'mid-article' | 'near-end' | 'sidebar'
  size?: 'banner' | 'rectangle' | 'leaderboard' | 'responsive'
  className?: string
}

const sizeClasses = {
  banner: 'min-h-[250px] max-w-[300px]',
  rectangle: 'min-h-[250px] max-w-[300px]',
  leaderboard: 'min-h-[90px] max-w-[728px]',
  responsive: 'min-h-[250px]',
}

export default function AdSlot({ position, size = 'responsive', className = '' }: AdSlotProps) {
  return (
    <aside
      className={`ad-slot ${sizeClasses[size]} ${className}`}
      data-ad-position={position}
      aria-label="Advertisement"
    >
      <div className="ad-placeholder">
        Advertisement
      </div>
    </aside>
  )
}

