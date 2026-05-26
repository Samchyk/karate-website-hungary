import { Section } from '@/components/sections'
import Link from 'next/link'

interface TechniquePageProps {
  title: string
  subtitle: string
  content: string
  points: Array<{
    title: string
    description: string
  }>
}

export function TechniquePageLayout({ title, subtitle, content, points }: TechniquePageProps) {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent/10 to-accent/5 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-4">
            {title}
          </h1>
          <p className="text-xl text-muted-foreground">
            {subtitle}
          </p>
        </div>
      </section>

      {/* Content */}
      <Section>
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-foreground leading-relaxed mb-8 whitespace-pre-wrap">
              {content}
            </p>
          </div>

          {/* Key Points */}
          <div className="mt-12">
            <h2 className="text-3xl font-serif font-bold text-primary mb-8">
              Fő pontok
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {points.map((point, idx) => (
                <div key={idx} className="p-6 bg-secondary/30 border border-border rounded-lg">
                  <h3 className="text-xl font-serif font-bold text-primary mb-3">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-12 flex gap-4">
            <Link
              href="/techniques/basics"
              className="px-6 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
            >
              Alapok
            </Link>
            <Link
              href="/techniques/stances"
              className="px-6 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
            >
              Állások
            </Link>
            <Link
              href="/techniques/punches"
              className="px-6 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
            >
              Ütések
            </Link>
            <Link
              href="/techniques/kicks"
              className="px-6 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
            >
              Rúgások
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}
