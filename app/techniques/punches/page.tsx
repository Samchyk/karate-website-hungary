import { TechniquePageLayout } from '@/components/technique-page-layout'

export const metadata = {
  title: 'Karate Ütések | Hungarykarate',
  description: 'Tanuljon meg a karate különféle ütéstechnikáiról és ezek megfelelő alkalmazásáról.',
}

export default function PunchesPage() {
  return (
    <TechniquePageLayout
      title="Karate Ütések"
      subtitle="Az ütések a karate lényege"
      content="Az ütések a karate egyik leghatékonyabb fegyvere. A megfelelő ütés nemcsak az erőről szól, hanem a technikáról, az időzítésről és a testteszsúly-átadásról is. A karate tanítása során megtanulja, hogyan generálhat maximális erőt hatékony és kontrollált módon.

Az ütések gyakorlása fejleszti az erőt, az átmérőséget és az önbizalmat. Az ütések nem csak az ellenfél legyőzésére vannak, hanem az önvédelem, a fizikai állóképesség és az elmeharcos fejlesztésére is. Az alapvető ütések megtanulása után a karatéka progresszív módon tanulhat meg összetettebb ütéseket és kombinációkat.

Az ütések tanítása során a biztonság a legfontosabb. Az alapos technika, az ellenőrzés és a fegyelmet alapos edzés során tanítják, amely megakadályozza a sérüléseket és biztosítja a karate valódi értékének megvalósítását."
      points={[
        {
          title: 'Gyaku Zuki (Hátsó Ütés)',
          description: 'Ez az egyik leghatékonyabb és leggyakoribb ütés. Az ütés a hátsó lábból indul, és az egész test forgatásával generál erőt. A hátsó váll, csípő és láb kombinációja erősen közreműködik az ütés erőfejlesztésében.',
        },
        {
          title: 'Oi Zuki (Előre Ütés)',
          description: 'Az előre ütés az elöl lábból indul, és az elöl váll nyomásával generál erőt. Ez az ütés gyakran támadásba történő előrelépéskor használatos, és gyorsan követhető további ütésekkel.',
        },
        {
          title: 'Uchi (Belsőütés)',
          description: 'A belső ütés az ellenség középvonalán keresztül irányzott ütés. Ez az ütés rövid és erőteljes, gyakran használatos közelharci helyzetekben. Az ütés a belső kazt használja, és az ellenség bordáira vagy medencéjére irányítható.',
        },
        {
          title: 'Mae Geri (Elöl Rúgás)',
          description: 'Az elöl rúgás az egyik alapvető rúgás. Az elöl lábból indul, és az ellenfél harapófogó vagy fejét irányozza. Ez az ütés gyorsan követhető, és könnyen kombinálható más ütésekkel.',
        },
      ]}
    />
  )
}
