import { Section } from '@/components/sections'
import { ContactForm } from '@/components/contact-form'

export const metadata = {
  title: 'Kapcsolat | Hungarykarate',
  description: 'Vegyük fel a kapcsolatot. Az Ön kérdéseire és megjegyzéseire szívesen válaszolunk.',
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent/10 to-accent/5 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-4">
            Kapcsolat
          </h1>
          <p className="text-xl text-muted-foreground">
            Szívesen beszélgetünk Önnel a karate világáról és lehetőségeinek megtapasztalásáról.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <Section centered>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-3xl font-serif font-bold text-primary mb-8">
              Keresse meg
            </h2>
            <ContactForm />
          </div>

          {/* Info */}
          <div>
            <h2 className="text-3xl font-serif font-bold text-primary mb-8">
              Információ
            </h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-serif font-bold text-primary mb-2">
                  Email
                </h3>
                <a
                  href="mailto:info@hungarykarate.com"
                  className="text-accent hover:opacity-80 transition-opacity"
                >
                  info@hungarykarate.com
                </a>
              </div>

              <div>
                <h3 className="text-lg font-serif font-bold text-primary mb-2">
                  Miért válassza minket?
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>✓ Tapasztalt tanárok</li>
                  <li>✓ Személyre szabott edzés</li>
                  <li>✓ Korszerű lehetőségek</li>
                  <li>✓ Barátságos közösség</li>
                  <li>✓ Komplex fejlődés</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-serif font-bold text-primary mb-2">
                  Nyitvatartás
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Az edzéseket hétfőtől péntekig 17:00 és 20:00 között tartjuk. Szombaton 10:00 és 12:00 között lehet részt venni.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
