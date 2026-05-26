'use client'

import Link from 'next/link'

interface HeroProps {
  title: string
  subtitle: string
  cta?: {
    text: string
    href: string
  }
}

export function Hero({ title, subtitle, cta }: HeroProps) {
  return (
    <section className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 min-h-[600px] flex items-center">
      <div className="max-w-4xl mx-auto w-full text-center">
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary mb-6 text-balance">
          {title}
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance leading-relaxed">
          {subtitle}
        </p>
        {cta && (
          <Link
            href={cta.href}
            className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg hover:opacity-90 transition-opacity font-medium text-lg"
          >
            {cta.text}
          </Link>
        )}
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 left-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl -z-10"></div>
    </section>
  )
}

interface SectionProps {
  title?: string
  subtitle?: string
  children: React.ReactNode
  className?: string
  centered?: boolean
}

export function Section({ title, subtitle, children, className = '', centered = false }: SectionProps) {
  return (
    <section className={`py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-muted-foreground text-balance">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  )
}

interface CardProps {
  title: string
  description: string
  icon?: string
  href?: string
}

export function Card({ title, description, icon, href }: CardProps) {
  const content = (
    <div className="p-8 bg-card border border-border rounded-lg hover:border-accent transition-colors h-full">
      {icon && (
        <div className="text-4xl mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-2xl font-serif font-bold text-primary mb-3">
        {title}
      </h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="group cursor-pointer">
        {content}
      </Link>
    )
  }

  return content
}
