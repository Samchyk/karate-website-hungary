import { Section, Card } from '@/components/sections'

export const metadata = {
  title: 'Filozófia | Hungarykarate',
  description: 'A karate filozófiája: a harmonikus fejlődés, fegyelem és belső béke útja.',
}

export default function PhilosophyPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent/10 to-accent/5 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-4">
            Filozófia
          </h1>
          <p className="text-xl text-muted-foreground">
            A karate nem csupán a harcművészetről szól, hanem az személyes fejlődésről és belső békéről.
          </p>
        </div>
      </section>

      {/* Main Philosophy */}
      <Section>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-primary mb-8 text-center">
            Az Üres Kéz Útja
          </h2>
          <p className="text-lg text-foreground leading-relaxed mb-8 text-center">
            A 'karate' szó szó szerint 'üres kéz' vagy 'kéz nélkül' jelentése. Ez nem csupán azt jelenti, hogy fegyverzet nélkül harcolunk, hanem azt is, hogy az egyén szabad a külső korlátoktól és az önérdekességtől. Az üres kézzel való harc az önvédelem szimbóluma, de главnébb célja az belső harmonizálás és a karakter fejlesztése.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card
              title="Fegyelem"
              description="A karate tanítása fegyelmet tanít. Az egyén megtanulja az önkontrollt, a türelmet és a döntésképességet."
            />
            <Card
              title="Tisztelet"
              description="A tisztelet a karate szelleme. Tisztelet a tanárhoz, a társakhoz, a tanítást, és önmagához."
            />
            <Card
              title="Fejlődés"
              description="Az karate egy út, nem egy cél. Az fejlődés soha nem érkezik meg az végére; ez egy egész élettartamú tanulási folyamat."
            />
          </div>
        </div>
      </Section>

      {/* Core Principles */}
      <Section
        title="Az Alapelvek"
        centered
        className="bg-secondary/30"
      >
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="p-8 bg-card border border-border rounded-lg">
            <h3 className="text-2xl font-serif font-bold text-primary mb-4">
              Karate-Do
            </h3>
            <p className="text-foreground leading-relaxed">
              A 'Do' szó a 'út' vagy 'ösvény' jelentése. Az 'Karate-Do' az karate útja, amely az személyes fejlődés és a belső béke felé vezet. Ez azt jelenti, hogy a karate nem csupán a verseny vagy az ellenfél legyőzéséről szól, hanem az önfejlesztésről és a karakterfejlődésről.
            </p>
          </div>

          <div className="p-8 bg-card border border-border rounded-lg">
            <h3 className="text-2xl font-serif font-bold text-primary mb-4">
              Miyamoto Musashi Tanítása
            </h3>
            <p className="text-foreground leading-relaxed">
              Az híres japán kardművész, az Miyamoto Musashi egyszer azt mondta: 'Az igazi harci művészet nem az ellenfél legyőzéséről szól, hanem az önmagad legyőzéséről. Az egyetlen igazi ellenfél az vagy te.' Ez a filozófia a karate szelleme is.
            </p>
          </div>

          <div className="p-8 bg-card border border-border rounded-lg">
            <h3 className="text-2xl font-serif font-bold text-primary mb-4">
              Harmónia Testés Elmével
            </h3>
            <p className="text-foreground leading-relaxed">
              A karate célja a test és elme harmóniájának elérése. A fizikai edzés nem elegendő; az elmét is edzeni kell. Az meditáció, a légzéstechnika és az mentális gyakorlat ugyanolyan fontos, mint a fizikai technikák.
            </p>
          </div>

          <div className="p-8 bg-card border border-border rounded-lg">
            <h3 className="text-2xl font-serif font-bold text-primary mb-4">
              Az Karatéka Etikája
            </h3>
            <p className="text-foreground leading-relaxed">
              Az karatéka szépe, hogy soha nem használja az képességeit bántalmára vagy aggresszióra. Az önvédelem az utolsó lehetőség, nem az elsőt. Az igazi karatéka békét törekszik, és csak azokra ő felél, akik az aggódnak másoknak.
            </p>
          </div>
        </div>
      </Section>

      {/* Life Lessons */}
      <Section
        title="Az Karate által Tanított Élet Leckék"
        centered
      >
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-secondary/30 border border-border rounded-lg">
            <h3 className="text-xl font-serif font-bold text-primary mb-3">Kitartás</h3>
            <p className="text-muted-foreground">Az karate tanítja, hogy az igazi haladás kitartáson alapul. Az siker nem pillanatban érkezik, hanem hosszú idő után.</p>
          </div>
          <div className="p-6 bg-secondary/30 border border-border rounded-lg">
            <h3 className="text-xl font-serif font-bold text-primary mb-3">Alázat</h3>
            <p className="text-muted-foreground">Az igazi mester soha nem kiváló. Az alázat az tanulásnak és az fejlődésnek az alapja.</p>
          </div>
          <div className="p-6 bg-secondary/30 border border-border rounded-lg">
            <h3 className="text-xl font-serif font-bold text-primary mb-3">Önbizalom</h3>
            <p className="text-muted-foreground">Az karate fejleszti az önbizalmat. Az tudás, hogy az képességeid vannak, segít az élet kihívásaival szembenézni.</p>
          </div>
          <div className="p-6 bg-secondary/30 border border-border rounded-lg">
            <h3 className="text-xl font-serif font-bold text-primary mb-3">Belső Béke</h3>
            <p className="text-muted-foreground">Az végcél az belső béke. Az szürkeség, az összhang és az elme tisztasága az igazi karate célja.</p>
          </div>
        </div>
      </Section>
    </>
  )
}
