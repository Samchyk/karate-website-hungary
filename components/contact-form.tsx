'use client'

import { useState } from 'react'

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsLoading(false)
      setIsSubmitted(true)
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false)
        // Reset form
        e.currentTarget.reset()
      }, 3000)
    }, 1000)
  }

  return (
    <div className="max-w-2xl mx-auto">
      {isSubmitted ? (
        <div className="p-8 bg-accent/10 border border-accent rounded-lg text-center">
          <h3 className="text-2xl font-serif font-bold text-primary mb-2">Köszönjük!</h3>
          <p className="text-foreground">
            Az Ön üzenete sikeresen elküldve. Hamarosan felvesszük Önnel a kapcsolatot.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
              Név
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              placeholder="Az Ön neve"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              placeholder="az.email@pelda.hu"
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
              Tárgy
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              required
              className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              placeholder="Az üzenet tárgya"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
              Üzenet
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
              placeholder="Az Ön üzenete..."
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-accent text-accent-foreground px-6 py-3 rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity font-medium"
          >
            {isLoading ? 'Küldés...' : 'Üzenet küldése'}
          </button>
        </form>
      )}
    </div>
  )
}
