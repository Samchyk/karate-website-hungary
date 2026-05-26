import { Hero, Section, Card } from '@/components/sections'
import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <>
      {/* Hero Section with Image */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-accent/10">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/hero-karate.jpg"
            alt="Dynamic karate practitioner"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-6xl md:text-7xl font-serif font-bold text-primary mb-6 text-balance leading-tight">
            A karate útja
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance leading-relaxed">
            Fedezze fel a tradíciót, erőt és fegyelmet. Tanuljon egy olyan művészetform, amely teste, elméje és lelke fejlesztésére irányul.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/techniques/basics"
              className="px-8 py-4 bg-accent text-accent-foreground rounded-lg hover:shadow-lg hover:shadow-accent/30 hover:-translate-y-1 transition-all duration-300 font-medium text-lg"
            >
              Kezdjen el
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-accent text-accent rounded-lg hover:bg-accent/5 transition-colors duration-300 font-medium text-lg"
            >
              Kapcsolat
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <Section
        title="Ki vagyunk mi?"
        subtitle="Hungarykarate az oktatás és a tradíció ötvözetét biztosítja"
        centered
        className="bg-secondary/30"
      >
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-foreground leading-relaxed mb-8">
            Az iskola dedikált arra, hogy a karate gyakorlóit a legmagasabb szintű oktatás és értékek mellett segítse. A karate nem csupán egy sport, hanem egy életmód, amely megtanít fegyelemre, kitartásra és összhangra.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card
              title="Tradíció"
              description="Az Okinawa karate szellemét követve tanítunk minden generációnak."
            />
            <Card
              title="Fegyelem"
              description="A karate megtanít szépet és jót követni, tisztelni és kitartani."
            />
            <Card
              title="Fejlődés"
              description="Mindegyik gyakorló egyéni útján jár, személyes céljaik felé."
            />
          </div>
        </div>
      </Section>

      {/* Techniques Overview */}
      <Section
        title="Technikák"
        subtitle="Fedezze fel a karate alapvető technikáit"
        centered
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            title="Alapok"
            description="Az első lépések a karate világában. Tanuljon meg helyesen álló, kezdő mozgásokat és alapvető elveket."
            href="/techniques/basics"
          />
          <Card
            title="Állások"
            description="A karate ereje az alapok erőségén múlik. Ismerje meg az alapvető állásokat és ezek szerepét."
            href="/techniques/stances"
          />
          <Card
            title="Ütések"
            description="Az ütések a karate lényege. Tanulja meg az ütéstechnikákat és gyakorolja folyamatosan."
            href="/techniques/punches"
          />
          <Card
            title="Rúgások"
            description="A rúgások dinamikus és erőteljes technikák. Ismerje meg a különböző rúgási stílusokat."
            href="/techniques/kicks"
          />
        </div>
      </Section>

      {/* Philosophy Section with Image */}
      <Section
        title="Filozófia"
        subtitle="A karate alapján álló meggyőződések"
        className="bg-accent/5"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-serif font-bold text-primary mb-6">
              Harmonikus fejlődés
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              A karate tanítása és gyakorlása azt jelenti, hogy harmonikusan fejlődik testben, elmében és lélekben. Nem elegendő csak fizikailag erőssé válni, szükséges a mentális fegyelem és a lelki növekedés is.
            </p>
            <Link
              href="/philosophy"
              className="inline-block text-accent font-semibold hover:opacity-80 transition-opacity"
            >
              Olvass többet →
            </Link>
          </div>
          <div className="relative h-96 rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/philosophy-karate.jpg"
              alt="Karate master in meditation"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Blog Preview with Images */}
      <Section
        title="Legutóbbi posták"
        subtitle="Fedezze fel az érdekes történeteket és tudást"
        centered
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/blog/karate-history" className="group">
            <div className="bg-card border border-border rounded-xl overflow-hidden hover:border-accent transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="relative h-48 bg-gradient-to-br from-accent/30 to-accent/10 overflow-hidden">
                <Image
                  src="/techniques-collection.jpg"
                  alt="A karate története"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                  A karate története
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  Fedezze fel, hogyan fejlődött a karate az Okinawában egy világszerte elismert művészattá.
                </p>
                <span className="text-accent font-semibold text-sm group-hover:translate-x-1 inline-block transition-transform">Olvass tovább →</span>
              </div>
            </div>
          </Link>

          <Link href="/blog/karate-benefits" className="group">
            <div className="bg-card border border-border rounded-xl overflow-hidden hover:border-accent transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="relative h-48 bg-gradient-to-br from-accent/30 to-accent/10 overflow-hidden">
                <Image
                  src="/training-group.jpg"
                  alt="A karate előnyei"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                  A karate előnyei
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  Megtudhatja, hogyan javítja a karate az egészséget, az önbizalmat és a mentális szilárdságot.
                </p>
                <span className="text-accent font-semibold text-sm group-hover:translate-x-1 inline-block transition-transform">Olvass tovább →</span>
              </div>
            </div>
          </Link>

          <Link href="/blog/training-tips" className="group">
            <div className="bg-card border border-border rounded-xl overflow-hidden hover:border-accent transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="relative h-48 bg-gradient-to-br from-accent/30 to-accent/10 overflow-hidden">
                <Image
                  src="/hero-karate.jpg"
                  alt="Edzési tippek"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                  Edzési tippek
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  Tanuljon hasznos tippeket, amelyekkel fejlesztheti ügyességét és kitartását.
                </p>
                <span className="text-accent font-semibold text-sm group-hover:translate-x-1 inline-block transition-transform">Olvass tovább →</span>
              </div>
            </div>
          </Link>
        </div>

        <div className="text-center mt-8">
          <Link
            href="/blog"
            className="inline-block bg-accent text-accent-foreground px-8 py-3 rounded-lg hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-0.5 transition-all duration-300 font-medium"
          >
            Összes poszt megtekintése
          </Link>
        </div>
      </Section>

      {/* CTA Section */}
      <Section
        title="Kezdj el a karate utadon"
        subtitle="Csatlakozz hozzánk és kezdd el a fegyelmet és erőt megtanulni"
        centered
        className="bg-gradient-to-br from-accent/10 to-accent/5"
      >
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity font-medium text-center"
          >
            Kapcsolat felvétele
          </Link>
          <Link
            href="/techniques/basics"
            className="px-8 py-3 border border-accent text-accent rounded-lg hover:bg-accent/5 transition-colors font-medium text-center"
          >
            Kezdj el tanulni
          </Link>
        </div>
      </Section>
    </>
  )
}
