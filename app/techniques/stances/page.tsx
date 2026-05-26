import { TechniquePageLayout } from '@/components/technique-page-layout'

export const metadata = {
  title: 'Karate Állások | Hungarykarate',
  description: 'Fedezze fel a karate alapvető állásait és ezek fontosságát a harcművészetben.',
}

export default function StancesPage() {
  return (
    <TechniquePageLayout
      title="Karate Állások"
      subtitle="Az alapok erősségén múlik a karate ereje"
      content="Az állások a karate alapfundamentuma. Az erős és stabil állások nélkül lehetetlen hatékonyan mozogni, ütni vagy védekeezni. A karate számos különféle állást használ, mindegyik különféle célokra és helyzetekre optimalizálva.

A helyes állás biztosítja az egyensúlyt, az erőt és a mozgékonyságot. Az alapos állások gyakorlása segít az erő megfelelő átadásában az egész testből az ütésbe vagy rúgásba. Az állások tanulmányozása nem csak a fizikai technikáról szól, hanem a stabilitás és a mentális szilárdság fejlesztéséről is.

Az állások gyakorlása monoton és fárasztó lehet, de nélkülözhetetlen. Az kitartó és szisztematikus gyakorlás durante hosszú időn keresztül vezet az állások automatikus alkalmazásához, ami lehetővé teszi a karatékának, hogy a harcban az offenzív és defenzív technikákra koncentrálhasson."
      points={[
        {
          title: 'Zenkutsu Dachi (Elöl Állás)',
          description: 'Az egyik legfontosabb állás a karatéban. Ez egy hosszú, előrelépő állás, amely nagy stabilitást és előrejuttatott pozíciót biztosít az ütésekhez. Az elöl lábnak körülbelül 60%, a hátsó lábnak körülbelül 40% a testsúlyát hordozza.',
        },
        {
          title: 'Kokutsu Dachi (Hátsó Állás)',
          description: 'Ez az állás az elöl álláshoz fordított megoszlást jelent. A hátsó lábnak körülbelül 70%, az elöl lábnak körülbelül 30% a testsúlyát hordozza. Ez egy jó védőállás, amely lehetővé teszi a gyors hátramozgást és az oldalmozgást.',
        },
        {
          title: 'Kiba Dachi (Lovas Állás)',
          description: 'A lovas állás egy széles, stabil pozíció, amely az oldalmozgást és a közelharci technikákat támogatja. A lábak szélesen szétásnak, és a testsúly egyenlően oszlik meg. Ez az állás nagy erőt és stabilitást biztosít.',
        },
        {
          title: 'Musubi Dachi (Zárt Állás)',
          description: 'Ez az alapvető állás, ahol a lábak szorosan összeérnek, és a talp körülbelül V alakban fordul. Ez az állás gyakran az edzés kezdetekor és végén használatos, az alázatot és a tiszteletet szimbolizálva.',
        },
      ]}
    />
  )
}
