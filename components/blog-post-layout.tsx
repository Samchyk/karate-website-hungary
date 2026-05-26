import Link from 'next/link'

interface BlogPostLayoutProps {
  title: string
  readTime: string
  content: string
}

export function BlogPostLayout({ title, readTime, content }: BlogPostLayoutProps) {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent/10 to-accent/5 border-b border-border">
        <div className="max-w-3xl mx-auto">
          <Link href="/blog" className="text-accent hover:opacity-80 transition-opacity mb-4 inline-block">
            ← Vissza a bloghoz
          </Link>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            {title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto prose prose-lg max-w-none">
          <div className="text-foreground leading-relaxed whitespace-pre-wrap">
            {content}
          </div>
        </div>

        {/* Back Link */}
        <div className="max-w-3xl mx-auto mt-12 pt-8 border-t border-border">
          <Link
            href="/blog"
            className="inline-block text-accent font-semibold hover:opacity-80 transition-opacity"
          >
            ← Vissza a bloghoz
          </Link>
        </div>
      </section>
    </>
  )
}
