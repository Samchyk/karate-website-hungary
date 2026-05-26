import { Section } from '@/components/sections'

export const metadata = {
  title: 'Történelem | Hungarykarate',
  description: 'Az karate történetéről és fejlődéséről Magyarországon.',
}

export default function HistoryPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent/10 to-accent/5 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-4">
            Történelem
          </h1>
          <p className="text-xl text-muted-foreground">
            Az karate fejlődésétől az Okinawában az világ szerte elismert művészattá.
          </p>
        </div>
      </section>

      {/* Content */}
      <Section centered>
        <div className="max-w-3xl mx-auto space-y-12">
          <div>
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">
              Az Okinawai Gyökerek
            </h2>
            <p className="text-lg text-foreground leading-relaxed">
              A karate az Okinawa szigetén fejlődött ki, amely az Ryukyu-szigetcsoport központi szigete. Az Okinawa gazdag kulturális örökségével és a kínai harcművészetek hatásával a karate egyedi formáját alakította ki. Az Okinawai harcművészetek tradicionálisan az "Tode" vagy "Toudi" voltak ismert, amely szó szerint "kínai kéz" jelentése.
            </p>
          </div>

          <div className="border-t border-border pt-8">
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">
              A Modernizáció
            </h2>
            <p className="text-lg text-foreground leading-relaxed">
              Az 1900-as évek elején az Gichin Funakoshi és más mestereik elkezdtek a karate formalizálni és modernizálni. Az Funakoshi 1922-ben bemutatta az karatét az japán közönségnek, ami nagy hatással volt az gyakorlat terjedésére. Az karate beépítésre került az japán iskolák oktatási rendszerébe.
            </p>
          </div>

          <div className="border-t border-border pt-8">
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">
              A Világszerte Terjedése
            </h2>
            <p className="text-lg text-foreground leading-relaxed">
              Az második világháború után az Amerikai katonák hazatértek Japánból a karate ismeretével, ami az Egyesült Államokba terjedt. Az 1960-as és 1970-es évek alatt az karate világszerte szét terjedt, és számos iskola és szervezet alakult meg. Az karate ma az olimpiai sport is.
            </p>
          </div>

          <div className="border-t border-border pt-8">
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">
              A Karate Magyarországon
            </h2>
            <p className="text-lg text-foreground leading-relaxed">
              Az karate Magyarországra az 1970-es évek alatt érkezett meg, amikor az első karate iskolák alapítódtak Budapestben. Az idők során a karate gyakorlata szét terjedt az egész ország területére, és ma számos karate iskola és klub működik Magyarországon. Az Hungarykarate elkötelezett az tradícióval és a minőségi oktatással.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
