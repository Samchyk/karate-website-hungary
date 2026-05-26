import { Section } from '@/components/sections'
import Link from 'next/link'

const blogPosts = [
  {
    slug: 'karate-history',
    title: 'A karate története',
    excerpt: 'Fedezze fel, hogyan fejlődött a karate az Okinawában egy világszerte elismert művészattá.',
    readTime: '5 perc olvasás',
  },
  {
    slug: 'karate-benefits',
    title: 'A karate előnyei',
    excerpt: 'Megtudhatja, hogyan javítja a karate az egészséget, az önbizalmat és a mentális szilárdságot.',
    readTime: '6 perc olvasás',
  },
  {
    slug: 'training-tips',
    title: 'Edzési tippek',
    excerpt: 'Tanuljon hasznos tippeket, amelyekkel fejlesztheti ügyességét és kitartását.',
    readTime: '4 perc olvasás',
  },
  {
    slug: 'meditation-focus',
    title: 'Meditáció és koncentráció',
    excerpt: 'Hogyan segít a meditáció a karate gyakorlat során jobban összpontosítani és elérni a flow állapotot.',
    readTime: '5 perc olvasás',
  },
  {
    slug: 'belt-system',
    title: 'A karate övrendszere',
    excerpt: 'Ismerje meg a karate övrendszerét és az egyes szintek közötti különbségeket.',
    readTime: '7 perc olvasás',
  },
  {
    slug: 'kata-understanding',
    title: 'A Kata megértése',
    excerpt: 'A kata nem csupán mozgások sora, hanem egy mélyebb filozófia az összhangról és az önfejlesztésről.',
    readTime: '6 perc olvasás',
  },
]

export const metadata = {
  title: 'Blog | Hungarykarate',
  description: 'Olvassa el cikkeinket a karate történetéről, technikáiról és filozófiájáról.',
}

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent/10 to-accent/5 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-4">
            Blog
          </h1>
          <p className="text-xl text-muted-foreground">
            Tanuljon és fedezze fel a karate világát az érdekes cikkeken keresztül.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <Section centered>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 gap-8">
            {blogPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <article className="group p-8 bg-card border border-border rounded-lg hover:border-accent transition-all hover:shadow-lg">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                        {post.title}
                      </h2>
                    </div>
                  </div>
                  <p className="text-foreground leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <span className="inline-block text-accent font-semibold hover:opacity-80 transition-opacity">
                    Olvass tovább →
                  </span>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
