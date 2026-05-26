'use client'

import Link from 'next/link'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Hungarykarate</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A karate oktatás tradícióját és modernitását ötvöző iskola Magyarországon.
            </p>
          </div>

          {/* Techniques */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4">Technikák</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/techniques/basics" className="text-muted-foreground hover:text-accent transition-colors">Alapok</Link></li>
              <li><Link href="/techniques/stances" className="text-muted-foreground hover:text-accent transition-colors">Állások</Link></li>
              <li><Link href="/techniques/punches" className="text-muted-foreground hover:text-accent transition-colors">Ütések</Link></li>
              <li><Link href="/techniques/kicks" className="text-muted-foreground hover:text-accent transition-colors">Rúgások</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4">Erőforrások</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/blog" className="text-muted-foreground hover:text-accent transition-colors">Blog</Link></li>
              <li><Link href="/philosophy" className="text-muted-foreground hover:text-accent transition-colors">Filozófia</Link></li>
              <li><Link href="/history" className="text-muted-foreground hover:text-accent transition-colors">Történelem</Link></li>
              <li><Link href="/rules" className="text-muted-foreground hover:text-accent transition-colors">Szabályok</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4">Kapcsolat</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:info@hungarykarate.com" className="text-muted-foreground hover:text-accent transition-colors">info@hungarykarate.com</a></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-accent transition-colors">Kapcsolatfelvétel</Link></li>
              <li><Link href="/privacy" className="text-muted-foreground hover:text-accent transition-colors">Adatvédelmi irányelvek</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Hungarykarate. info@hungarykarate.com</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-accent transition-colors">Adatvédelem</Link>
            <Link href="/cookies" className="hover:text-accent transition-colors">Cookie-k</Link>
            <Link href="/terms" className="hover:text-accent transition-colors">Felhasználási feltételek</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
