import { Section } from '@/components/sections'

export const metadata = {
  title: 'Felhasználási feltételek | Hungarykarate',
  description: 'A Hungarykarate webhelyének felhasználási feltételei.',
}

export default function TermsPage() {
  const currentYear = new Date().getFullYear()

  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent/10 to-accent/5 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-4">
            Felhasználási feltételek
          </h1>
        </div>
      </section>

      {/* Content */}
      <Section centered>
        <div className="max-w-3xl mx-auto prose prose-lg max-w-none space-y-8">
          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              1. Feltételek Elfogadása
            </h2>
            <p className="text-foreground leading-relaxed">
              Az webhelyet látogatásával Ön elfogadja az felhasználási feltételeket. Ha nem ért egyet az feltételekkel, kérjük, hogy ne használja az webhelyet.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              2. A Weboldal Használata
            </h2>
            <p className="text-foreground leading-relaxed">
              Az webhelyet az jogos célokra lehet használni. Az tilos az: illegális tevékenységek, az szerzői jogok megsértése, az személyes adatok nem engedélyzett gyűjtése és az számítógépes támadások.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              3. Szellemi Tulajdon
            </h2>
            <p className="text-foreground leading-relaxed">
              Az weboldal összes tartalma, beleértve az szövegeket, képeket, videoket és az grafikákat, az Hungarykarate szellemi tulajdona. Az tartalom reprodukálása, módosítása vagy terjesztése az engedély nélkül tilos.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              4. Az Felelősség Korlátozása
            </h2>
            <p className="text-foreground leading-relaxed">
              Az Hungarykarate nem felelős az: a weboldal akadozásáért, az adatvesztésért vagy az harmadik felektől származó megsértésekért. Az weboldal az 'jelenlegi formában' kerül biztosításra, az garanciák nélkül.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              5. Linkek az Harmadik Felé
            </h2>
            <p className="text-foreground leading-relaxed">
              Az webhelyünk tartalmazhat linkeket az harmadik felek webhelyeihez. Az Hungarykarate nem felelős az harmadik felén webhelyek tartalmáért vagy az azok adatvédelmi gyakorlataiért.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              6. Módosítások az Feltételekben
            </h2>
            <p className="text-foreground leading-relaxed">
              Az Hungarykarate az jogában áll az felhasználási feltételeket az bármikor módosítani. Az módosítások az webhelyünkön azonnal érvényre lépnek. Az folyamatos weboldal használat az módosított feltételek elfogadásait jelenti.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              7. Joghatóság
            </h2>
            <p className="text-foreground leading-relaxed">
              Az felhasználási feltételeket az Magyarország törvényei alapján értelmeztik. Az összes vitákat az magyar bíróságok rendezik.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              8. Kapcsolat
            </h2>
            <p className="text-foreground leading-relaxed">
              Az felhasználási feltételekkel kapcsolatos kérdéseihez az emailen <a href="mailto:info@hungarykarate.com" className="text-accent hover:opacity-80 transition-opacity">info@hungarykarate.com</a> címen tudjuk válaszolni.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
