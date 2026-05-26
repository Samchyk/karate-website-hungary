import { Section } from '@/components/sections'

export const metadata = {
  title: 'Adatvédelmi irányelvek | Hungarykarate',
  description: 'Az adatvédelmi irányelvek a Hungarykarate webhelyéhez.',
}

export default function PrivacyPage() {
  const currentYear = new Date().getFullYear()

  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent/10 to-accent/5 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-4">
            Adatvédelmi irányelvek
          </h1>
        </div>
      </section>

      {/* Content */}
      <Section centered>
        <div className="max-w-3xl mx-auto prose prose-lg max-w-none space-y-8">
          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              1. Bevezetés
            </h2>
            <p className="text-foreground leading-relaxed">
              A Hungarykarate elkötelezett az Ön személyes adatainak védelme iránt. Az adatvédelmi irányelvek leírják, hogyan gyűjtjük, használjuk és védjük az Ön adatait a webhelyünkön való látogatásakor.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              2. Gyűjtött Adatok
            </h2>
            <p className="text-foreground leading-relaxed">
              Az weboldalunk a következő adatokat gyűjtheti: név, email cím, üzenetek és a webhelyről való navigációs információk. Az adatok gyűjtése csak akkor történik, amikor az szabályozottan önként nyújtja meg ezeket az adatokat vagy azok automatikus módon gyűjtődnek a cookies segítségével.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              3. Adatfelhasználás
            </h2>
            <p className="text-foreground leading-relaxed">
              Az gyűjtött adatokat az következő célokra használjuk:
            </p>
            <ul className="list-disc list-inside text-foreground leading-relaxed space-y-2">
              <li>A weboldal javítása és testreszabása</li>
              <li>Az Ön üzeneteire válaszolás</li>
              <li>Az weboldal használatáról szóló információk gyűjtése</li>
              <li>Az marketing és hirdetési célok (csak az Ön hozzájárulásával)</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              4. Adatvédelem
            </h2>
            <p className="text-foreground leading-relaxed">
              Az Ön adatainak védelme a legfontosabb számára. Az weboldalunk SSL titkosítást használ az adatok biztonságos továbbításához. Az Ön adatait harmadik felek nem hozzáférhetik az Ön hozzájárulása nélkül.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              5. Cookies
            </h2>
            <p className="text-foreground leading-relaxed">
              Az weboldalunk cookies-kat használ a felhasználó élményének javítása érdekében. Az cookies az adatokat tárolnak az Ön böngészőjében. Az Ön ugyanakkor elutasíthatja az cookies használatát az böngésző beállításain keresztül.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              6. Jog az Adatokhoz
            </h2>
            <p className="text-foreground leading-relaxed">
              Az Önnek joga van az Ön személyes adataihoz hozzáférni, azokat javítani vagy törölni. Az adatokat az hozzáféréshez szívesen nyújtjuk az emailes megkeresésre.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              7. Kapcsolat
            </h2>
            <p className="text-foreground leading-relaxed">
              Az az adatvédelmi irányelvekkel kapcsolatos kérdéseire az emailen <a href="mailto:info@hungarykarate.com" className="text-accent hover:opacity-80 transition-opacity">info@hungarykarate.com</a> címen tudjuk válaszolni.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
