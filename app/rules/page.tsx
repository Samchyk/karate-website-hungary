import { Section } from '@/components/sections'

export const metadata = {
  title: 'Szabályok | Hungarykarate',
  description: 'Az karate mérkőzésekre vonatkozó szabályok és az fair play szellemében.',
}

export default function RulesPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent/10 to-accent/5 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-4">
            Szabályok
          </h1>
          <p className="text-xl text-muted-foreground">
            Az karate mérkőzéseket szabályok szerint vezetik, amelyek a fair play és az biztonság biztosítására irányulnak.
          </p>
        </div>
      </section>

      {/* Content */}
      <Section centered>
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="p-8 bg-card border border-border rounded-lg">
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              Az Mérkőzés Célja
            </h2>
            <p className="text-foreground leading-relaxed">
              Az karate mérkőzésben az cél az pontok szerzése az ellenfél szervezetének megfelelő helyeire bejelölt ütéseken és rúgásokon keresztül. Az jó kontroll, a helyes technika és az tiszteletteljes viselkedés szükséges az összes mérkőzésben.
            </p>
          </div>

          <div className="p-8 bg-card border border-border rounded-lg">
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              Az Terület és Felszerelés
            </h2>
            <p className="text-foreground leading-relaxed">
              Az mérkőzést az "tatami" (matt) végzik, amely egy nyolcszög alakú vagy négyzet alakú terület. Az felszerelés tartalmazza az karate ruha (gi), a szélvédelem (szellőztetett) és a fejvédelem az biztonság érdekében.
            </p>
          </div>

          <div className="p-8 bg-card border border-border rounded-lg">
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              Az Ütés és Rúgás Célpontjai
            </h2>
            <p className="text-foreground leading-relaxed">
              Az érvényes ütések és rúgások az köv helyekre irányíthatók: az fej, az arc, az mellkas és az hát. Az ütéseknek kontrollozottnak és pontosnak kell lenniük. Az túl erőteljes ütésekért büntetés adható.
            </p>
          </div>

          <div className="p-8 bg-card border border-border rounded-lg">
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              A Pontok
            </h2>
            <p className="text-foreground leading-relaxed">
              Az pontok az ütés vagy rúgás erőssége, pontossága és kontrollja alapján adottak. Az szokásos pontozás: 1 pont az fej ütésért, 2 pont az szervezet ütésért, 3 pont az speciális technikákért. Az mérkőzés a pontok alapján nyerésre kerül.
            </p>
          </div>

          <div className="p-8 bg-card border border-border rounded-lg">
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              Az Tilalmazott Technikák
            </h2>
            <p className="text-foreground leading-relaxed">
              Az biztonság érdekében bizonyos technikák tiltottak az karate mérkőzésben. Ezek közé tartoznak az erőteljes ütések az fejre, az utánaütések az legyőzött ellenfélhez, és az veszélyes technikák.
            </p>
          </div>

          <div className="p-8 bg-card border border-border rounded-lg">
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              Az Diszkvalifikáció
            </h2>
            <p className="text-foreground leading-relaxed">
              Az diszkvalifikációt az súlyos szabálysértések, az agresszív viselkedés vagy az sportszerűtlen magatartás miatt adhatnak. Az diszkvalifikáció az utolsó lépés az fair play biztosítása érdekében.
            </p>
          </div>

          <div className="border-t border-border pt-8 mt-8">
            <h3 className="text-xl font-serif font-bold text-primary mb-4">
              Az Fair Play Szelleme
            </h3>
            <p className="text-foreground leading-relaxed">
              Az összes karate mérkőzésben a fair play szellemében szükséges viselkedni. Az tisztelet, az tisztelettudó viselkedés és az szolidaritás az ellenfélhez alapvetően fontosak. Az karate nem csupán az győzelmekről szól, hanem az jellemfejlődésről és az személyes erőről.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
