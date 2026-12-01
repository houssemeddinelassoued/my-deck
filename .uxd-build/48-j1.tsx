// ═══ Bilan du jour 1 (16:45–17:00) ══════════════════════════════════════════
const DayMod = ({ n, d, children }: { n: number; d: number; children: ReactNode }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 22, background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '18px 24px', ...dl(d) }}>
    <span style={{ width: 54, height: 54, borderRadius: 99, flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: modC(n), color: '#fff', fontFamily: display, fontWeight: 800, fontSize: 26 }}>{n}</span>
    <div style={{ fontSize: 25, lineHeight: 1.35, color: C.ink }}>{children}</div>
  </div>
);

const J1_Bilan: Page = () => (
  <Frame mod={9} label="Bilan du jour 1">
    <Title>Ce que nous avons fait aujourd’hui</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1000, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <DayMod n={1} d={100}>
        <strong>UI et UX</strong> : l’expérience entière, et sa partie visible
      </DayMod>
      <DayMod n={2} d={200}>
        <strong>Principes</strong> : Gestalt, hiérarchie, typographie, couleur, contraste
      </DayMod>
      <DayMod n={3} d={300}>
        <strong>Outils</strong> : Figma, l’auto layout, les composants, les variables
      </DayMod>
      <DayMod n={4} d={400}>
        <strong>Atelier 1</strong> : le parcours et les wireframes de Bouquin
      </DayMod>
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1200, top: 230, width: 600, boxSizing: 'border-box', background: G.rasp, color: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '32px 36px', ...dl(500) }}>
      <Icon name="mic" size={52} color="#fff" />
      <div style={{ marginTop: 16, fontFamily: display, fontWeight: 800, fontSize: 36, lineHeight: 1.15 }}>Un mot pour la journée</div>
      <div style={{ marginTop: 14, fontSize: 24, lineHeight: 1.5 }}>Au micro, quelques secondes chacun : ce que vous retenez, ou ce qui reste flou.</div>
    </div>
  </Frame>
);

const J1_Demain: Page = () => (
  <Frame mod={9} label="Bilan du jour 1">
    <Title>Pour demain</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="yellow" icon="layout" title="Gardez vos wireframes" style={{ height: 360, ...dl(100) }}>
        Ils sont la base du prototype de demain matin. Complétez-les si besoin : quatre écrans et la variante « indisponible ».
      </Card>
      <Card cls={A.in} tone="rasp" icon="phone" title="Option : l’appli Figma" style={{ height: 360, ...dl(220) }}>
        Installez l’application Figma sur votre téléphone : vous y testerez votre prototype comme une vraie appli.
      </Card>
      <Card cls={A.in} tone="blue" icon="calendar" title="Demain, 9 h" style={{ height: 360, ...dl(340) }}>
        Prototyper, tester avec des utilisateurs, passer au code, puis l’atelier 2 : tester et améliorer votre prototype.
      </Card>
    </div>
    <Quote cls={A.in} style={{ position: 'absolute', left: 120, top: 700, width: 1600, ...dl(500) }} by="À méditer ce soir">
      Si vous ne savez pas ce que l’utilisateur veut faire, aucun pixel ne vous sauvera.
    </Quote>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [J1_Bilan, J1_Demain];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 8 min · BILAN DU JOUR 1 (16:45 – 17:00)

OBJECTIF — Consolider la journée et recueillir le ressenti.

DIRE — Relisez les quatre modules en une phrase chacun.

TOUR AU MICRO — Appelez chaque participant par son prénom (ordre de la liste), quelques secondes : un mot, ce qu'il retient ou ce qui reste flou. Notez les points flous : vous les reprendrez demain à 9 h, pendant la reprise.

TRANSITION — « Et pour demain. »`,
  `⏱ 2 min

OBJECTIF — Préparer le jour 2.

DIRE — « Gardez vos wireframes : on part de là demain matin. Si vous n'avez pas fini, complétez-les, mais pas plus de vingt minutes. Si vous le pouvez, installez l'appli Figma sur votre téléphone. »

LOGISTIQUE — Rappelez l'horaire (9 h) et le lien de la classe virtuelle.

CONCLURE — « Merci pour cette première journée. Bonne soirée ! »`,
];
// @@NOTES-END
