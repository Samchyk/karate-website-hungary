import { Section } from '@/components/sections'

export const metadata = {
  title: 'Cookie irányelvek | Hungarykarate',
  description: 'Az cookie irányelvek a Hungarykarate webhelyéhez.',
}

export default function CookiesPage() {
  const currentYear = new Date().getFullYear()

  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent/10 to-accent/5 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-4">
            Cookie Irányelvek
          </h1>
        </div>
      </section>

      {/* Content */}
      <Section centered>
        <div className="max-w-3xl mx-auto prose prose-lg max-w-none space-y-8">
          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              1. Mi az Cookie?
            </h2>
            <p className="text-foreground leading-relaxed">
              Az cookie egy kis szövegfájl, amely az Ön böngészőjében kerül tárolásra. Az cookies segítik az weboldal működését és a felhasználó élményt javítják. Az cookies az információkat tárolnak az Ön preferenciáiról és az előzetes látogatásairól.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              2. Milyen Cookieskat Használunk?
            </h2>
            <p className="text-foreground leading-relaxed mb-4">
              Az webhelyünk az következő típusú cookieskat használ:
            </p>
            <div className="space-y-4">
              <div className="p-4 bg-secondary/30 border border-border rounded-lg">
                <h3 className="font-semibold text-primary mb-2">Szükséges Cookies</h3>
                <p className="text-sm text-foreground">Az cookies, amelyek szükségesek az weboldal megfelelő működéséhez. Ezek az cookies mindig engedélyezve vannak.</p>
              </div>
              <div className="p-4 bg-secondary/30 border border-border rounded-lg">
                <h3 className="font-semibold text-primary mb-2">Teljesítmény Cookies</h3>
                <p className="text-sm text-foreground">Az cookies, amelyek az weboldal teljesítményét követik és az fejlesztésben segítik. Ezek az adatok az aggregált formában tárolódnak.</p>
              </div>
              <div className="p-4 bg-secondary/30 border border-border rounded-lg">
                <h3 className="font-semibold text-primary mb-2">Preferencia Cookies</h3>
                <p className="text-sm text-foreground">Az cookies, amelyek az Ön preferenciáit tárolják az weboldal testreszabásához.</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              3. Hogyan Lehet Szabályozni az Cookieskat?
            </h2>
            <p className="text-foreground leading-relaxed">
              Az webhelyünk cookie bannerrel értesíti az Önt az cookie-k használatáról. Az elfogadhatja vagy elutasíthatja az cookie-kat az bannerben található gombokkal. Az böngésző beállításain keresztül is lehet kontrollálni az cookie-kat.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              4. Harmadik Féltől Származó Cookies
            </h2>
            <p className="text-foreground leading-relaxed">
              Az webhelyünk nem használ harmadik féltől származó cookies-kat az reklám vagy elemzés céljára. Az összes cookie-adatok az saját szerverünkön kerül tárolásra.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              5. Adatvédelem
            </h2>
            <p className="text-foreground leading-relaxed">
              Az cookies az Ön személyes adatait nem tartalmazzák. Az cookies-ot az biztonságos módszerrel tárolják és az titkosítva kerülnek továbbításra.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              6. Cookie Fájlok Törlése
            </h2>
            <p className="text-foreground leading-relaxed">
              Az böngészőjében az történeti adatok és az cookies-kat az beállítások menün keresztül lehet törölni. Az cookie-k törlése után az bizonyos weboldal funkciók nem működhetnek helyesen.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              7. Kapcsolat
            </h2>
            <p className="text-foreground leading-relaxed">
              Az cookie irányelvekkel kapcsolatos kérdéseihez az emailen <a href="mailto:info@hungarykarate.com" className="text-accent hover:opacity-80 transition-opacity">info@hungarykarate.com</a> címen forduljunk.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
