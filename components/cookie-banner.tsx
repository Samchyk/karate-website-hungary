'use client'

import { useState, useEffect } from 'react'

export function CookieBanner() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const cookieConsent = localStorage.getItem('cookie-consent')
    if (!cookieConsent) {
      setIsOpen(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setIsOpen(false)
  }

  if (!isMounted || !isOpen) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg z-40 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-serif font-semibold text-primary mb-2">Cookie-kat használunk</h3>
            <p className="text-sm text-foreground mb-2">
              A webhelyünk működésének javítása és az Ön élményének optimalizálása érdekében cookie-kat használunk. A cookie-k elfogadásával Ön beleegyezik a cookie-k használatába.
            </p>
            <p className="text-xs text-muted-foreground">
              Az aktuális szabályzat legutóbbi frissítése: {new Date().getFullYear()}. január 1.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 border border-border rounded-lg hover:bg-secondary transition-colors text-sm font-medium"
            >
              Elutasítás
            </button>
            <button
              onClick={handleAccept}
              className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity text-sm font-medium"
            >
              Elfogadás
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
