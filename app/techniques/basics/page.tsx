import { TechniquePageLayout } from '@/components/technique-page-layout'

export const metadata = {
  title: 'Karate Alapok | Hungarykarate',
  description: 'Tanuljon meg a karate alapvető elveiről és alapfogalmairól.',
}

export default function BasicsPage() {
  return (
    <TechniquePageLayout
      title="Karate Alapok"
      subtitle="Az első lépések a karate világában"
      content="A karate alapjai a fegyelem, a tisztelet és az önfejlesztés megértésén alapulnak. Mielőtt megkezdené a fizikai edzést, fontos megérteni a karate filozófiáját és az alapvető elveket, amelyek ezt a művészatformát vezérlik.

A karate történetében az Okinawában fejlődött ki, ahol a helyi harcművészetek és a kínai boksz hatásai találkoztak. Ez az egyedülálló keverék egy olyan rendszert hozott létre, amely nemcsak fizikai képességeket fejleszt, hanem a karakter és az elme fejlesztésére is összpontosít.

Az alapok megértése elengedhetetlen az előrehaladáshoz. Az egyszerű mozgások, az alapvető ütések és rúgások megtanulása előtt szükséges az alapos alapozás. Ez az alapozás nem csak a mozgásokra vonatkozik, hanem a mentális hozzáállásra és a test tudatosságára is."
      points={[
        {
          title: 'Tisztelet és Fegyelem',
          description: 'A karate tanítás középpontjában a tisztelet áll - tisztelet a tanárhoz, a tárgyhoz, a társainkhoz és önmagunkhoz. A fegyelem azt jelenti, hogy rendszeres és kitartó edzéssel fejlesztjük magunkat.',
        },
        {
          title: 'Szbreath Control (Légzéstechnika)',
          description: 'A megfelelő légzéstechnika elengedhetetlen a karatéban. A légzés segít az erő generálásában és az elme nyugalmának megtartásában. A helyes légzésmintázat megtanulása az alapok között az egyik legfontosabb.',
        },
        {
          title: 'Testtudatosság',
          description: 'A karate gyakorlása során megtanulja az Ön teste járásának irányítását. Ez az alapvető testtudatosság szükséges az összetettebb technikák ovládásához és az elegáns mozgások végrehajtásához.',
        },
        {
          title: 'Mentális Erő',
          description: 'A karate nem csupán fizikai sport. Az elme és a test harmóniája kulcsfontosságú. Az önbizalom, a kitartás és a döntésképesség fejlesztése ugyanolyan fontos, mint a fizikai erő.',
        },
      ]}
    />
  )
}
