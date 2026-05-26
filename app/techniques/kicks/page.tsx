import { TechniquePageLayout } from '@/components/technique-page-layout'

export const metadata = {
  title: 'Karate Rúgások | Hungarykarate',
  description: 'Fedezze fel a karate dinamikus rúgástechnikáit és ezek alkalmazását a harcban.',
}

export default function KicksPage() {
  return (
    <TechniquePageLayout
      title="Karate Rúgások"
      subtitle="A rúgások dinamikus és erőteljes technikák"
      content="A rúgások az egyik leghatékonyabb fegyvere a karatékának. Nagyobb erőt és hatóságot képesek generálni, mint az ütések, mivel az egész test és az izmok nagyobb csoportjait bevonják. A rúgások tanulása nagyobb rugalmasságot, erőt és egyensúlyt igényel, mint az ütések.

A rúgások gyakorlása fejleszti a lábizmokat, a rugalmasságot és az egyensúlyt. Az alapvető rúgások megtanulása után a karatéka progresszíven tanulhat meg magasabb és összetettebb rúgásokat. A rúgások szabadon kombinálhatók az ütésekkel, és az ellenfél elsöprő támadását képesek megölni.

A rúgások tanítása során a fegyelem és a kontroll kritikus. A megfelelő technika biztosítja, hogy az ütés hatékony és biztonságos. Az alapos edzés alatt megtanított szabályok és alapelvek megelőzik a sérüléseket és biztosítják a karate valódi értékét."
      points={[
        {
          title: 'Mae Geri (Elöl Rúgás)',
          description: 'Az elöl rúgás az egyik legalattomosabb és legalkalmazottabb rúgás. Az elöl lábból vagy a hátsó lábból elvégezhető. Az ütés az ellenfél harapófogóját vagy fejét irányozza, és gyorsan követhető további ütésekkel.',
        },
        {
          title: 'Mawashi Geri (Forgó Rúgás)',
          description: 'Ez az egyik leghatékonyabb rúgás a karatéban. Az ütés a teljes test forgatásával generál erőt, és az ellenfél oldalsó részét vagy fejét irányozza. A forgó rúgás nagy rugalmasságot és egyensúlyt igényel.',
        },
        {
          title: 'Yoko Geri (Oldal Rúgás)',
          description: 'Az oldal rúgás az ellenfél oldalsó részét vagy fejét irányozza. Az ütés az oldalsó testcsatornán keresztül generál erőt. Ez az ütés hatékony, de összetettebb, és nagyobb rugalmasságot igényel.',
        },
        {
          title: 'Ushiro Geri (Hátsó Rúgás)',
          description: 'A hátsó rúgás az ellenfél mögött előrehaladva rúgás. Ez az ütés szögletes támadásoknál nagyon hatékony. Az ütéshez nagy körültekintésre van szükség, hogy az egyensúlyt megtartsuk.',
        },
      ]}
    />
  )
}
