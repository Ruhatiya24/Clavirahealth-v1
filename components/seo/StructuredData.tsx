/**
 * StructuredData Component
 * Injects JSON-LD schema markup for enhanced SEO and E-E-A-T signals
 */

interface StructuredDataProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>
}

export default function StructuredData({ data }: StructuredDataProps) {
  const jsonLd = Array.isArray(data) ? data : [data]
  
  return (
    <>
      {jsonLd.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  )
}

