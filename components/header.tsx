'use client'

import Link from 'next/link'
import { useState } from 'react'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="border-b border-border/50 bg-gradient-to-r from-background via-background to-accent/5 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo with Modern Styling */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="absolute inset-0 bg-accent rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            <div className="text-accent font-serif font-bold text-2xl relative px-2 py-1">
              ⛩
            </div>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-serif font-bold text-primary group-hover:text-accent transition-colors duration-300">
              Hungarykarate
            </span>
            <span className="text-xs text-muted-foreground font-medium tracking-wider">
              KARATE
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          <Link href="/" className="relative px-4 py-2 text-foreground hover:text-accent transition-colors after:absolute after:bottom-0 after:left-4 after:w-0 after:h-0.5 after:bg-accent after:transition-all after:duration-300 hover:after:w-6">
            Főoldal
          </Link>
          <div className="group relative">
            <button className="relative px-4 py-2 text-foreground hover:text-accent transition-colors after:absolute after:bottom-0 after:left-4 after:w-0 after:h-0.5 after:bg-accent after:transition-all after:duration-300 group-hover:after:w-12 after:group-hover:w-12">
              Technikák
            </button>
            <div className="hidden group-hover:block absolute left-0 mt-1 w-56 bg-card/95 backdrop-blur border border-border rounded-xl shadow-xl py-2 z-10 animate-in fade-in slide-in-from-top-2 duration-200">
              <Link href="/techniques/basics" className="block px-4 py-3 hover:bg-accent hover:text-accent-foreground transition-colors rounded-lg mx-2 hover:translate-x-1 duration-200">
                <span className="font-medium">Alapok</span>
                <span className="text-xs block text-muted-foreground mt-0.5">Az első lépések</span>
              </Link>
              <Link href="/techniques/stances" className="block px-4 py-3 hover:bg-accent hover:text-accent-foreground transition-colors rounded-lg mx-2 hover:translate-x-1 duration-200">
                <span className="font-medium">Állások</span>
                <span className="text-xs block text-muted-foreground mt-0.5">Stabil alapozás</span>
              </Link>
              <Link href="/techniques/punches" className="block px-4 py-3 hover:bg-accent hover:text-accent-foreground transition-colors rounded-lg mx-2 hover:translate-x-1 duration-200">
                <span className="font-medium">Ütések</span>
                <span className="text-xs block text-muted-foreground mt-0.5">Erő és kontroll</span>
              </Link>
              <Link href="/techniques/kicks" className="block px-4 py-3 hover:bg-accent hover:text-accent-foreground transition-colors rounded-lg mx-2 hover:translate-x-1 duration-200">
                <span className="font-medium">Rúgások</span>
                <span className="text-xs block text-muted-foreground mt-0.5">Dinamika és pontosság</span>
              </Link>
            </div>
          </div>
          <Link href="/blog" className="relative px-4 py-2 text-foreground hover:text-accent transition-colors after:absolute after:bottom-0 after:left-4 after:w-0 after:h-0.5 after:bg-accent after:transition-all after:duration-300 hover:after:w-6">
            Blog
          </Link>
          <Link href="/philosophy" className="relative px-4 py-2 text-foreground hover:text-accent transition-colors after:absolute after:bottom-0 after:left-4 after:w-0 after:h-0.5 after:bg-accent after:transition-all after:duration-300 hover:after:w-6">
            Filozófia
          </Link>
          <Link href="/contact" className="ml-4 bg-accent text-accent-foreground px-6 py-2 rounded-lg hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-0.5 transition-all duration-300 font-medium">
            Kapcsolat
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 w-7 h-7 justify-center items-center relative group"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-full h-0.5 bg-foreground transition-all duration-300 origin-center ${isOpen ? 'rotate-45 translate-y-2.5' : ''}`}></span>
          <span className={`w-full h-0.5 bg-foreground transition-all duration-300 ${isOpen ? 'opacity-0 scale-0' : ''}`}></span>
          <span className={`w-full h-0.5 bg-foreground transition-all duration-300 origin-center ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-card/95 backdrop-blur animate-in fade-in slide-in-from-top duration-200">
          <div className="px-4 py-6 space-y-4">
            <Link href="/" className="block text-foreground hover:text-accent transition-colors py-2 font-medium">
              Főoldal
            </Link>
            <div className="space-y-3">
              <div className="text-sm text-muted-foreground font-bold tracking-wider">TECHNIKÁK</div>
              <Link href="/techniques/basics" className="block text-sm text-foreground hover:text-accent transition-colors pl-4 py-2 rounded hover:bg-accent/5">
                Alapok
              </Link>
              <Link href="/techniques/stances" className="block text-sm text-foreground hover:text-accent transition-colors pl-4 py-2 rounded hover:bg-accent/5">
                Állások
              </Link>
              <Link href="/techniques/punches" className="block text-sm text-foreground hover:text-accent transition-colors pl-4 py-2 rounded hover:bg-accent/5">
                Ütések
              </Link>
              <Link href="/techniques/kicks" className="block text-sm text-foreground hover:text-accent transition-colors pl-4 py-2 rounded hover:bg-accent/5">
                Rúgások
              </Link>
            </div>
            <Link href="/blog" className="block text-foreground hover:text-accent transition-colors py-2 font-medium">
              Blog
            </Link>
            <Link href="/philosophy" className="block text-foreground hover:text-accent transition-colors py-2 font-medium">
              Filozófia
            </Link>
            <Link href="/contact" className="block w-full bg-accent text-accent-foreground px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-accent/20 transition-all font-medium text-center mt-4">
              Kapcsolat
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
