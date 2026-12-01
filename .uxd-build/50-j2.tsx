// ═══ Jour 2 · Reprise (9:00–9:15) ═══════════════════════════════════════════
const J2_Cover: Page = () => (
  <Frame mod={0} chrome={false}>
    <CoRing x={1480} y={540} r={300} sw={64} color={mix(C.rasp, 14)} delay={100} />
    <img src={logoComundi} alt="Comundi" className={A.fade} style={{ position: 'absolute', left: 104, top: 64, height: 150, width: 150, display: 'block' }} />
    <div style={{ position: 'absolute', left: 120, top: 340, width: 1100 }}>
      <Eyebrow cls={A.in} size={22}>
        UI et UX design pour les développeurs
      </Eyebrow>
      <h1 className={A.in} style={{ margin: '20px 0 0', fontFamily: display, fontWeight: 800, fontSize: 110, lineHeight: 1, letterSpacing: '-0.03em', color: C.ink, ...dl(120) }}>
        Jour 2
      </h1>
      <p className={A.in} style={{ margin: '26px 0 0', fontSize: 36, lineHeight: 1.35, color: C.soft, ...dl(240) }}>
        Prototypage et tests utilisateurs
      </p>
      <div className={A.in} style={{ marginTop: 40, display: 'flex', gap: 12, ...dl(360) }}>
        {(
          [
            [5, 'Prototypage'],
            [6, 'Tests utilisateurs'],
            [7, 'Intégration'],
            [8, 'Atelier 2'],
          ] as [number, string][]
        ).map(([n, t]) => (
          <span key={n} style={{ padding: '8px 18px', borderRadius: 99, background: modC(n), color: '#fff', fontFamily: display, fontWeight: 700, fontSize: 20, whiteSpace: 'nowrap' }}>
            {n} · {t}
          </span>
        ))}
      </div>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 1330, top: 160, ...dl(300) }}>
      <Phone s={0.95}>
        <ScreenDone fid="ui" />
      </Phone>
    </div>
  </Frame>
);

const J2_Rappel: Page = () => (
  <Frame mod={0} kind="qcm" beats={2} label="Reprise · Quiz flash">
    <Title>
      <span style={{ color: C.violet }}>Quiz flash</span> · Que reste-t-il d’hier ?
    </Title>
    <Qcm multi q="Parmi ces affirmations, lesquelles sont vraies ?" explain="Proximité, auto layout = flexbox : deux réflexes d’hier. Le seuil de 3 : 1 vaut pour le grand texte, pas pour les titres en général… et un wireframe reste en gris.">
      <Opt ok why="Oui : c’est la proximité. Un libellé doit être plus près de son champ que du champ voisin.">Des éléments proches sont perçus comme liés</Opt>
      <Opt why="Piège ! 3 : 1 suffit pour le grand texte (24 px ou 18,66 px gras) ; le texte normal exige 4,5 : 1. Un « titre » de 16 px n’est pas du grand texte.">Un contraste de 3 : 1 suffit pour tous les titres</Opt>
      <Opt ok why="Oui : direction, espacement, marges, Hug / Fill / Fixed se traduisent en flex-direction, gap, padding, fit-content / flex: 1 / width.">L’auto layout de Figma se traduit naturellement en flexbox</Opt>
      <Opt why="Piège ! Le wireframe reste en gris : on y discute la structure. Les couleurs viennent avec la maquette… ce matin.">Un wireframe doit déjà avoir les couleurs de la marque</Opt>
    </Qcm>
  </Frame>
);

const J2_Programme: Page = () => (
  <Frame mod={0} label="Reprise · Programme du jour">
    <Title>Programme du jour 2</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1100, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <ProgRow t="9:15" n={5} d={100}>
        Prototypage : de vos wireframes à un prototype cliquable
      </ProgRow>
      <ProgBreak t="10:45" d={160}>
        Pause
      </ProgBreak>
      <ProgRow t="11:00" n={6} d={220}>
        Tests utilisateurs : méthodes, animation, analyse
      </ProgRow>
      <ProgBreak t="12:30" d={280}>
        Déjeuner
      </ProgBreak>
      <ProgRow t="13:30" n={7} d={340}>
        Intégrer le design dans le développement
      </ProgRow>
      <ProgBreak t="14:40" d={400}>
        Pause
      </ProgBreak>
      <ProgRow t="14:55" n={8} d={460}>
        Atelier 2 · Test utilisateur et itération
      </ProgRow>
      <ProgRow t="16:40" icon="flag" d={520}>
        Plan d’action, évaluation, clôture
      </ProgRow>
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1300, top: 230, width: 500, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '28px 30px', ...dl(400) }}>
      <Eyebrow>Le fil rouge du jour</Eyebrow>
      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 16, fontSize: 23, lineHeight: 1.4, color: C.ink }}>
        <div style={{ display: 'flex', gap: 14 }}>
          <Icon name="layout" size={28} color={modC(4)} /> Vos wireframes d’hier…
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          <Icon name="pointer" size={28} color={modC(5)} /> … deviennent un prototype…
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          <Icon name="users" size={28} color={modC(6)} /> … qu’on teste…
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          <Icon name="loop" size={28} color={modC(8)} /> … et qu’on améliore : la v2.
        </div>
      </div>
    </div>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [J2_Cover, J2_Rappel, J2_Programme];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 3 min · ACCUEIL DU JOUR 2 (page affichée pendant l'arrivée)

OBJECTIF — Relancer la dynamique.

DIRE — « Bonjour à tous. Hier, on a posé les bases et dessiné les wireframes de Bouquin. Aujourd'hui, on les rend cliquables, on apprend à les tester, on voit comment tout ça passe dans le code, et on termine par un test et une amélioration de votre prototype. »

LOGISTIQUE — Vérifiez son, caméra, et que chacun a rouvert son brouillon Figma. Reprenez en une minute les points flous notés hier soir.

TRANSITION — « Petit quiz pour se réveiller. »`,
  `⏱ 4 min · QCM À RÉPONSES MULTIPLES

ANIMATION — Les participants annoncent les lettres qu'ils retiennent. Cochez les options majoritaires, « Valider ma sélection », puis cliquez chaque option. → beat 1 et → beat 2.

RÉPONSES — A et C.
• A ✓ — Proximité.
• B ✗ PIÈGE — 4,5 : 1 pour le texte normal ; 3 : 1 seulement pour le grand texte.
• C ✓ — Auto layout = flexbox.
• D ✗ PIÈGE — Le wireframe reste en gris.

TRANSITION — « Le programme de la journée. »`,
  `⏱ 1 min

DIRE — Parcourez la journée. « Le fil rouge du jour : vos wireframes deviennent un prototype, qu'on teste et qu'on améliore. »

TRANSITION — « Module 5 : le prototypage. »`,
];
// @@NOTES-END
