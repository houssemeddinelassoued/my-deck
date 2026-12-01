// ═══ Module 4 · Atelier 1 · Création de wireframes (15:00–16:45) ════════════

const M4_Section: Page = () => (
  <Section n={4} kind="atelier" title="Atelier 1 · Création de wireframes" sub="Du parcours aux écrans : les quatre écrans de Bouquin, en basse fidélité, chacun sur son poste." dur="1 h 45">
    <SecItem n={1}>Fidélité et conventions du wireframe</SecItem>
    <SecItem n={2}>Personas et parcours de Bouquin</SecItem>
    <SecItem n={3}>Esquisses rapides : le Crazy 8s</SecItem>
    <SecItem n={4}>Vos wireframes dans Figma, puis restitution</SecItem>
  </Section>
);

// ─── Fidelity levels ────────────────────────────────────────────────────────
const SketchScreen = () => (
  <div style={{ position: 'absolute', inset: 0, background: '#FFFDF7' }}>
    <svg width={360} height={760} viewBox="0 0 360 760" style={{ position: 'absolute', inset: 0 }}>
      <g fill="none" stroke="#333" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 70 l10 -10 M30 70 l10 10" />
        <path d="M118 104 L242 102 L244 296 L116 298 Z" />
        <path d="M118 104 L244 296 M242 102 L116 298" strokeWidth={1.6} />
        <path d="M40 338 Q 120 334 210 338" strokeWidth={5} />
        <path d="M40 372 Q 100 370 150 373" />
        <path d="M40 404 Q 80 402 170 405 L 172 430 Q 100 432 40 428 Z" />
        <path d="M40 470 Q 180 466 320 470 M40 494 Q 160 492 290 495" strokeWidth={1.8} />
        <path d="M34 586 Q 180 580 326 586 L 328 636 Q 180 640 32 634 Z" />
        <path d="M34 652 Q 180 648 326 652 L 327 690 Q 180 694 33 690 Z" />
      </g>
      <text x={130} y={619} style={{ fontFamily: '"Comic Sans MS", "Segoe Print", cursive', fontSize: 22, fill: '#333' }}>
        Réserver !
      </text>
      <text x={60} y={427} style={{ fontFamily: '"Comic Sans MS", "Segoe Print", cursive', fontSize: 16, fill: '#333' }}>
        dispo ✓
      </text>
    </svg>
  </div>
);

const FidPane = ({ what, effort, tools, children }: { what: ReactNode; effort: string; tools: string; children: ReactNode }) => (
  <div style={{ display: 'flex', gap: 46, alignItems: 'flex-start' }}>
    <Phone s={0.78}>{children}</Phone>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 10 }}>
      <div>
        <Eyebrow c={modFg(4)}>On valide</Eyebrow>
        <div style={{ marginTop: 6, fontSize: 25, lineHeight: 1.42, color: C.ink }}>{what}</div>
      </div>
      <div>
        <Eyebrow c={modFg(4)}>Effort</Eyebrow>
        <div style={{ marginTop: 6, fontSize: 23, color: C.soft }}>{effort}</div>
      </div>
      <div>
        <Eyebrow c={modFg(4)}>Avec</Eyebrow>
        <div style={{ marginTop: 6, fontSize: 23, color: C.soft }}>{tools}</div>
      </div>
    </div>
  </div>
);

const M4_Fidelity: Page = () => (
  <Frame mod={4}>
    <Title>Basse, moyenne, haute fidélité</Title>
    <Tabs initial="Esquisse" cls={A.in} style={{ position: 'absolute', left: 120, top: 210, width: 1060, ...dl(100) }}>
      <div style={{ display: 'flex', gap: 10, marginBottom: 22 }}>
        <TabBtn id="Esquisse" tone="yellow" icon="pen" />
        <TabBtn id="Wireframe" tone="yellow" icon="layout" />
        <TabBtn id="Maquette" tone="yellow" icon="palette" />
      </div>
      <TabPane id="Esquisse">
        <FidPane what="Des idées, très vite : plusieurs dispositions possibles, sans s’y attacher." effort="Quelques minutes par écran" tools="Papier et crayon, ou une tablette">
          <SketchScreen />
        </FidPane>
      </TabPane>
      <TabPane id="Wireframe">
        <FidPane what="La structure : quels éléments, dans quel ordre, quelle hiérarchie, quel parcours." effort="Une demi-heure par écran" tools="Figma, en gris, avec de vrais libellés">
          <ScreenBook fid="wf" />
        </FidPane>
      </TabPane>
      <TabPane id="Maquette">
        <FidPane what="L’apparence finale : couleurs, typographie, images, états. Prête à tester en détail et à coder." effort="Plusieurs heures par écran" tools="Figma, avec le design system et les variables">
          <ScreenBook fid="ui" />
        </FidPane>
      </TabPane>
    </Tabs>
    <div className={A.right} style={{ position: 'absolute', left: 1240, top: 210, width: 560, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '26px 30px', ...dl(300) }}>
      <Eyebrow c={modFg(4)}>Les conventions du wireframe</Eyebrow>
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Bullet size={22} tone="yellow">
          <strong>Des gris</strong> seulement : on discute structure, pas couleur
        </Bullet>
        <Bullet size={22} tone="yellow">
          Une <strong>boîte barrée</strong> = une image
        </Bullet>
        <Bullet size={22} tone="yellow">
          Des <strong>barres</strong> pour le texte courant…
        </Bullet>
        <Bullet size={22} tone="yellow">
          … mais de <strong>vrais libellés</strong> pour les boutons, les champs, les titres
        </Bullet>
        <Bullet size={22} tone="yellow">
          Des <strong>annotations</strong> à côté : ce qui est cliquable, d’où vient la donnée
        </Bullet>
      </div>
    </div>
  </Frame>
);

// ─── Personas ───────────────────────────────────────────────────────────────
const Persona = ({ x, ini, name, line, tone, goals, pains, quote, d }: { x: number; ini: string; name: string; line: string; tone: Tone; goals: string[]; pains: string[]; quote: string; d: number }) => (
  <div className={A.in} style={{ position: 'absolute', left: x, top: 220, width: 820, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${STRONG[tone]}`, padding: '28px 32px', ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <span style={{ width: 86, height: 86, borderRadius: 99, background: STRONG[tone], color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: display, fontWeight: 800, fontSize: 34 }}>{ini}</span>
      <div>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 36, color: C.ink }}>{name}</div>
        <div style={{ fontSize: 21, color: C.soft }}>{line}</div>
      </div>
    </div>
    <div style={{ marginTop: 22, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      <div>
        <Eyebrow c={T.green.fg} size={18}>
          Ce qu’elle / il veut
        </Eyebrow>
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {goals.map((g) => (
            <Bullet key={g} size={20} tone="green">
              {g}
            </Bullet>
          ))}
        </div>
      </div>
      <div>
        <Eyebrow c={T.coral.fg} size={18}>
          Ce qui l’agace
        </Eyebrow>
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {pains.map((g) => (
            <Bullet key={g} size={20} tone="coral">
              {g}
            </Bullet>
          ))}
        </div>
      </div>
    </div>
    <div style={{ marginTop: 22, padding: '14px 20px', borderRadius: 14, background: T[tone].bg, fontFamily: display, fontWeight: 600, fontSize: 23, color: T[tone].fg }}>« {quote} »</div>
  </div>
);

const M4_Personas: Page = () => (
  <Frame mod={4} kind="cas">
    <Title>Pour qui dessine-t-on ? Claire et Yanis</Title>
    <Persona
      x={120}
      ini="CM"
      name="Claire, 67 ans"
      line="Retraitée, ancienne institutrice · Android, police agrandie"
      tone="teal"
      goals={['Réserver les nouveautés avant qu’elles partent', 'Retirer à l’annexe Jaurès, près de chez elle']}
      pains={['Les petits caractères', 'Les menus cachés', 'La peur de « faire une bêtise »']}
      quote="Je veux être sûre que c’est bien réservé."
      d={100}
    />
    <Persona
      x={980}
      ini="YB"
      name="Yanis, 24 ans"
      line="Alternant en informatique · iPhone, dans le tram"
      tone="blue"
      goals={['Trouver vite une BD ou un manuel', 'Savoir tout de suite si c’est disponible']}
      pains={['Les étapes en trop', 'Créer encore un compte', 'Attendre un chargement']}
      quote="Si ce n’est pas en deux gestes, je laisse tomber."
      d={250}
    />
    <Callout cls={A.in} title="Un persona n’est pas une invention" tone="yellow" size={23} style={{ position: 'absolute', left: 120, top: 830, width: 1680, ...dl(500) }}>
      Il résume des entretiens et des observations réels (ici fictifs). Il sert à trancher : « Est-ce que Claire comprendrait ce bouton ? »
    </Callout>
  </Frame>
);

// ─── User flow ──────────────────────────────────────────────────────────────
const M4_Flow: Page = () => (
  <Frame mod={4} beats={6}>
    <Title>Le parcours principal, avant les écrans</Title>
    <Lede>Une tâche : « Réserver L’Étranger et le récupérer à l’annexe Jaurès ». Chaque étape deviendra un écran, ou un état.</Lede>
    <Chain
      x={150}
      y={330}
      size={110}
      gap={150}
      steps
      items={[
        { icon: 'store', tone: 'teal', label: 'Accueil', sub: 'je cherche' },
        { icon: 'search', tone: 'teal', label: 'Recherche', sub: '« camus »' },
        { icon: 'list', tone: 'teal', label: 'Résultats', sub: 'je choisis' },
        { icon: 'book', tone: 'yellow', label: 'Fiche du livre', sub: 'disponible ?' },
        { icon: 'map', tone: 'yellow', label: 'Lieu de retrait', sub: 'Jaurès' },
        { icon: 'check', tone: 'green', label: 'Confirmation', sub: 'c’est réservé' },
      ]}
    />
    <div className={b.on(6)} style={{ position: 'absolute', left: 120, top: 640, width: 1680, boxSizing: 'border-box', background: T.coral.bg, borderRadius: 'var(--osd-radius)', boxShadow: `inset 0 0 0 2px ${mix(C.coral, 45)}`, padding: '22px 30px', display: 'flex', alignItems: 'center', gap: 24 }}>
      <IconTile name="alert" tone="coral" size={60} />
      <div>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 27, color: T.coral.fg }}>Et si le livre est indisponible ?</div>
        <div style={{ marginTop: 4, fontSize: 23, color: C.ink }}>Fiche du livre → « Rejoindre la liste d’attente » → notification quand il revient. Un chemin alternatif à dessiner aussi.</div>
      </div>
    </div>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 830, ...dl(500) }}>
      Les cas d’erreur et les chemins alternatifs font partie du parcours : c’est là que les utilisateurs se perdent.
    </Hint>
  </Frame>
);

// ─── Crazy 8s ───────────────────────────────────────────────────────────────
const M4_Crazy8: Page = () => (
  <Frame mod={4} kind="exercice">
    <Title>Crazy 8s : huit idées en huit minutes</Title>
    <Lede w={1000}>Chacun sur une feuille personnelle, pliée en huit. Un écran : la fiche du livre. Une minute par case, sans gomme.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 320, width: 960, height: 560, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: 'repeat(2, 1fr)', background: '#FFFDF7', boxShadow: SHADOW, borderRadius: 8, ...dl(150) }}>
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} style={{ position: 'relative', borderRight: i % 4 < 3 ? '2px dashed #D9D2C3' : 'none', borderBottom: i < 4 ? '2px dashed #D9D2C3' : 'none', padding: 20 }}>
          <span style={{ position: 'absolute', left: 12, top: 8, fontFamily: '"Comic Sans MS", cursive', fontSize: 20, color: '#B9AE97' }}>{i + 1}</span>
          <svg width={180} height={220} viewBox="0 0 180 220" style={{ marginTop: 18 }} className={A.fade}>
            <g fill="none" stroke="#555" strokeWidth={2.2} strokeLinecap="round">
              {i % 2 ? <rect x={20} y={10} width={60} height={86} /> : <rect x={60} y={10} width={60} height={86} />}
              <path d={i % 3 ? 'M20 118 H150 M20 138 H110' : 'M20 118 H120 M20 138 H150'} />
              <rect x={20} y={i % 4 === 3 ? 160 : 176} width={140} height={28} rx={6} />
            </g>
          </svg>
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 1160, top: 320, width: 640, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Timer id="m4-crazy8" minutes={8} label="Crazy 8s" compact cls={A.right} style={dl(300)} />
      <Card cls={A.right} tone="yellow" icon="bulb" title="Les règles" style={dl(400)}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Bullet size={21} tone="yellow">La quantité avant la qualité</Bullet>
          <Bullet size={21} tone="yellow">Variez : bouton en haut, en bas, liste, carte…</Bullet>
          <Bullet size={21} tone="yellow">Pas de beau dessin, des rectangles suffisent</Bullet>
          <Bullet size={21} tone="yellow">Puis entourez vos deux meilleures idées</Bullet>
        </div>
      </Card>
      <Hint cls={A.fade} style={dl(600)}>
        Pas de papier ? Une frame Figma découpée en 8, outil Plume uniquement.
      </Hint>
    </div>
  </Frame>
);

// ─── Annotated example ──────────────────────────────────────────────────────
const Note = ({ x, y, n, title, children }: { x: number; y: number; n: number; title: string; children: ReactNode }) => (
  <div className={b.on(n)} style={{ position: 'absolute', left: x, top: y, width: 520, boxSizing: 'border-box', background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '14px 20px', borderLeft: `6px solid ${modC(4)}` }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Num n={n} tone="yellow" size={32} />
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 22, color: C.ink }}>{title}</span>
    </div>
    <div style={{ marginTop: 6, fontSize: 20, lineHeight: 1.4, color: C.soft }}>{children}</div>
  </div>
);

const M4_Example: Page = () => (
  <Frame mod={4} beats={4}>
    <Title>Un wireframe annoté : l’écran des résultats</Title>
    <div className={A.in} style={{ position: 'absolute', left: 780, top: 200, ...dl(100) }}>
      <Phone s={0.95}>
        <ScreenResults fid="wf" />
      </Phone>
    </div>
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <Arrow x1={640} y1={330} x2={830} y2={300} n={1} color={modC(4)} w={3} head={14} />
      <Arrow x1={640} y1={560} x2={850} y2={350} n={2} color={modC(4)} w={3} head={14} />
      <Arrow x1={1280} y1={420} x2={1080} y2={470} n={3} color={modC(4)} w={3} head={14} />
      <Arrow x1={1280} y1={830} x2={1050} y2={920} n={4} color={modC(4)} w={3} head={14} />
    </svg>
    <Note x={120} y={280} n={1} title="Recherche pré-remplie">
      Elle rappelle la requête : on peut la corriger sans revenir en arrière.
    </Note>
    <Note x={120} y={510} n={2} title="Filtres en puces">
      « Disponible » d’abord : c’est la question de Yanis.
    </Note>
    <Note x={1280} y={360} n={3} title="Une ligne = un livre">
      Couverture, titre, auteur, disponibilité. Toute la ligne est cliquable → fiche.
    </Note>
    <Note x={1280} y={760} n={4} title="Navigation stable">
      Barre d’onglets fixe, onglet actif marqué : on sait où l’on est.
    </Note>
  </Frame>
);

// ─── Atelier 1, step A ──────────────────────────────────────────────────────
const M4_A1a: Page = () => (
  <AtelierPage
    mod={4}
    n="Atelier 1 · Étape A"
    title="Le parcours, l’accueil, les résultats"
    objective="Poser le parcours et les deux premiers écrans de Bouquin en basse fidélité, en gris."
    deliver="Une page « Atelier 1 · Wireframes » : le parcours en six étapes, et deux frames téléphone : Accueil et Résultats."
    minutes={30}
    timerId="a1-etape-a"
    tools="Figma (votre brouillon) · vos esquisses · le brief Bouquin collé dans le Chat"
    crit={
      <>
        <CheckItem id="gr" size={21}>Uniquement des gris</CheckItem>
        <CheckItem id="lb" size={21}>De vrais libellés pour boutons et champs</CheckItem>
        <CheckItem id="al" size={21}>Les listes en auto layout</CheckItem>
      </>
    }
  >
    <Do n={1}>Créez la page « Atelier 1 · Wireframes ».</Do>
    <Do n={2}>En haut de la page, écrivez le parcours : six étiquettes reliées par des flèches (Accueil → … → Confirmation).</Do>
    <Do n={3}>Frame « Accueil » : salutation, recherche, carte « Mes prêts », nouveautés, barre d’onglets.</Do>
    <Do n={4}>Frame « Résultats » : la recherche avec la requête, les filtres, quatre résultats (couverture, titre, auteur, disponibilité).</Do>
    <Do n={5}>Annotez à côté, en petit : ce qui est cliquable, où cela mène.</Do>
    <Bonus>Faites de la ligne de résultat un composant, et utilisez quatre instances.</Bonus>
  </AtelierPage>
);

// ─── Check-in ───────────────────────────────────────────────────────────────
const M4_Point: Page = () => (
  <Frame mod={4} kind="atelier" label="Atelier 1 · Point d’étape">
    <Title>Point d’étape : où en êtes-vous ?</Title>
    <Lede>Annoncez le numéro de votre étape. Quelqu’un est bloqué ? On partage son écran deux minutes.</Lede>
    <Poll cls={A.in} style={{ position: 'absolute', left: 120, top: 300, width: 900, ...dl(150) }}>
      <PollRow id="s1" tone="grey" label="1 · Le parcours" />
      <PollRow id="s2" tone="yellow" label="2 · L’accueil est en cours" />
      <PollRow id="s3" tone="yellow" label="3 · L’accueil est fait, les résultats en cours" />
      <PollRow id="s4" tone="green" label="4 · Les deux écrans sont faits" />
      <PollRow id="s5" tone="violet" label="5 · J’attaque le bonus" />
    </Poll>
    <div style={{ position: 'absolute', left: 1100, top: 300, width: 700, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card cls={A.right} tone="yellow" icon="layout" title="La liste ne s’aligne pas ?" style={dl(250)}>
        Sélectionnez les lignes, <Kbd>Maj + A</Kbd> : auto layout vertical, espacement 16.
      </Card>
      <Card cls={A.right} tone="yellow" icon="eye" title="Vous fignolez ?" style={dl(350)}>
        Pas d’icônes détaillées ni d’ombres : un wireframe doit rester rapide à changer.
      </Card>
      <Card cls={A.right} tone="yellow" icon="hourglass" title="En retard ?" style={dl(450)}>
        Faites d’abord les quatre écrans grossièrement, puis détaillez.
      </Card>
    </div>
  </Frame>
);

// ─── Atelier 1, step B ──────────────────────────────────────────────────────
const M4_A1b: Page = () => (
  <AtelierPage
    mod={4}
    n="Atelier 1 · Étape B"
    title="La fiche, le retrait, la confirmation"
    objective="Compléter le parcours, y compris le cas où le livre est indisponible."
    deliver="Trois frames de plus (Fiche du livre, Choix du retrait, Confirmation) et la variante « Fiche · indisponible », annotées."
    minutes={25}
    timerId="a1-etape-b"
    tools="Figma (votre brouillon) · les personas Claire et Yanis"
    crit={
      <>
        <CheckItem id="ac" size={21}>Une action principale par écran</CheckItem>
        <CheckItem id="in" size={21}>Le cas « indisponible » est prévu</CheckItem>
        <CheckItem id="cf" size={21}>La confirmation dit quoi, où, quand</CheckItem>
      </>
    }
  >
    <Do n={1}>Frame « Fiche du livre » : couverture, titre, auteur, disponibilité, et le bouton principal en bas, à portée de pouce.</Do>
    <Do n={2}>Frame « Choix du retrait » : un panneau qui monte sur la fiche, avec les deux lieux et leurs horaires.</Do>
    <Do n={3}>Frame « Confirmation » : ce qui est réservé, où, à partir de quand, et la suite.</Do>
    <Do n={4}>Dupliquez la fiche → « Fiche · indisponible » : quel message, quel bouton ?</Do>
    <Do n={5}>Relisez avec les yeux de Claire, puis avec ceux de Yanis : notez une amélioration pour chacun.</Do>
    <Bonus>Dessinez l’état « Aucun résultat » de la recherche : que propose-t-on ?</Bonus>
  </AtelierPage>
);

// ─── Self-check ─────────────────────────────────────────────────────────────
const M4_Check: Page = () => (
  <Frame mod={4} kind="exercice">
    <Title>Auto-vérification de vos wireframes</Title>
    <Lede>Chacun compte pour soi ; je coche à l’écran pour illustrer.</Lede>
    <Checklist style={{ position: 'absolute', left: 120, top: 290, width: 1680 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 560px', gap: 14, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <CheckItem id="c1" size={22} tone="yellow">Le parcours complet, en six étapes</CheckItem>
          <CheckItem id="c2" size={22} tone="yellow">Quatre écrans et la variante « indisponible »</CheckItem>
          <CheckItem id="c3" size={22} tone="yellow">Uniquement des gris</CheckItem>
          <CheckItem id="c4" size={22} tone="yellow">De vrais libellés, pas de « Lorem »</CheckItem>
          <CheckItem id="c5" size={22} tone="yellow">Une seule action principale par écran</CheckItem>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <CheckItem id="c6" size={22} tone="yellow">Titre, disponibilité, action : hiérarchie claire</CheckItem>
          <CheckItem id="c7" size={22} tone="yellow">Les éléments liés sont groupés</CheckItem>
          <CheckItem id="c8" size={22} tone="yellow">Cibles tactiles d’au moins 44 px</CheckItem>
          <CheckItem id="c9" size={22} tone="yellow">Frames et calques nommés</CheckItem>
          <CheckItem id="c10" size={22} tone="yellow">Annotations : ce qui est cliquable</CheckItem>
        </div>
        <CheckScore
          max={10}
          label="Vos wireframes"
          levels={[
            { min: 0, text: 'On commence : reprenez les critères un par un.', tone: 'coral' },
            { min: 5, text: 'Bonne base : complétez les points manquants ce soir ou demain matin.', tone: 'yellow' },
            { min: 8, text: 'Prêts pour le prototype de demain !', tone: 'green' },
          ]}
        />
      </div>
    </Checklist>
    <Callout cls={A.in} title="Pourquoi 44 px ?" tone="blue" icon="pointer" size={22} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(400) }}>
      Les recommandations d’Apple : 44 × 44 points ; celles de Material : 48 × 48 dp. Le WCAG 2.2 fixe un minimum de 24 × 24 px (niveau AA).
    </Callout>
  </Frame>
);

// ─── Restitution ────────────────────────────────────────────────────────────
const M4_Restit: Page = () => (
  <Frame mod={4} kind="atelier" label="Atelier 1 · Restitution">
    <Title>Restitution : deux ou trois volontaires</Title>
    <Lede>Partage d’écran, deux minutes chacun : votre parcours, un choix dont vous êtes fier, un doute.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1060, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      {(
        [
          ['thumbUp', 'green', 'Un point fort', 'Ce qui aide vraiment Claire ou Yanis'],
          ['bulb', 'yellow', 'Une piste', 'Une amélioration concrète, réalisable'],
          ['chat', 'blue', 'Une question', 'Ce qu’un utilisateur se demanderait'],
        ] as [IconName, Tone, string, string][]
      ).map(([ic, tone, t, s], i) => (
        <div key={t} className={A.in} style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${STRONG[tone]}`, padding: '28px 26px', height: 330, boxSizing: 'border-box', ...dl(100 + i * 120) }}>
          <IconTile name={ic} tone={tone} size={70} />
          <div style={{ marginTop: 18, fontFamily: display, fontWeight: 800, fontSize: 29, color: C.ink }}>{t}</div>
          <div style={{ marginTop: 8, fontSize: 22, lineHeight: 1.4, color: C.soft }}>{s}</div>
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 1260, top: 300, width: 540, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Timer id="m4-restitution" minutes={10} label="Restitution" cls={A.right} style={dl(300)} />
      <Hint cls={A.fade} style={dl(500)}>
        Les autres : une capture de vos écrans dans le Chat, si vous le souhaitez.
      </Hint>
    </div>
    <Callout cls={A.in} title="Bienveillance" tone="rasp" icon="heart" size={23} style={{ position: 'absolute', left: 120, top: 700, width: 1060, ...dl(600) }}>
      On critique l’écran, pas la personne. Et on parle toujours au nom de l’utilisateur.
    </Callout>
  </Frame>
);

const M4_Synth: Page = () => (
  <SynthPage mod={4} title="Atelier 1 · Ce qu’il faut retenir" poste={<>Avant de coder votre prochain écran, faites-en un wireframe de dix minutes, et montrez-le à quelqu’un. Les questions arrivent plus tôt, et coûtent moins cher.</>}>
    <SynthRow n={1} tone="yellow" d={100}>
      <strong>Parcours d’abord</strong>, écrans ensuite : chaque étape devient un écran ou un état.
    </SynthRow>
    <SynthRow n={2} tone="yellow" d={220}>
      <strong>Esquisser large</strong> (Crazy 8s), puis choisir.
    </SynthRow>
    <SynthRow n={3} tone="yellow" d={340}>
      Un wireframe : <strong>gris, vrais libellés, annotations</strong>.
    </SynthRow>
    <SynthRow n={4} tone="yellow" d={460}>
      Penser aux <strong>chemins alternatifs</strong> : indisponible, aucun résultat, erreur.
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M4_Section, M4_Fidelity, M4_Personas, M4_Flow, M4_Crazy8, M4_Example, M4_A1a, M4_Point, M4_A1b, M4_Check, M4_Restit, M4_Synth];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 4 · ATELIER 1 (15:00 – 16:45)

OBJECTIF — Lancer l'atelier : chacun produit les wireframes de Bouquin.

DIRE — « On passe à la pratique. En une heure quarante-cinq : comprendre ce qu'est un wireframe, se mettre dans la peau des utilisateurs, esquisser, puis dessiner les écrans dans Figma. Chacun sur son poste ; je suis là pour débloquer. »

TRANSITION — « D'abord, de quel niveau de détail parle-t-on ? »`,
  `⏱ 4 min

OBJECTIF — Distinguer les niveaux de fidélité et poser les conventions du wireframe.

ANIMATION — Cliquez les trois onglets : Esquisse, Wireframe, Maquette.

DIRE — « Trois niveaux, trois questions. L'esquisse : des idées, vite. Le wireframe : la structure, la hiérarchie, le parcours. La maquette : l'apparence finale. Aujourd'hui, on fait les deux premiers. »

LES CONVENTIONS — « Des gris seulement, sinon on discute de la couleur au lieu de la structure. Une boîte barrée pour une image. Des barres pour le texte courant, mais de vrais libellés pour les boutons et les champs : "Réserver ce livre", pas "Bouton". Et des annotations. »

TRANSITION — « Pour qui dessine-t-on ? »`,
  `⏱ 4 min · FIL ROUGE

OBJECTIF — Rendre les utilisateurs concrets avant de dessiner.

DIRE — Présentez Claire, puis Yanis, en lisant leur citation. « Deux personnes très différentes, une même appli. Chaque fois que vous hésitez, posez-vous la question : "Claire comprendrait-elle ? Yanis le ferait-il en deux gestes ?" »

À SOULIGNER — « Un vrai persona vient d'entretiens et d'observations. Ici, ils sont fictifs, construits pour l'exercice. Dans vos projets, méfiez-vous des personas inventés en réunion. »

LOGISTIQUE — Les personas sont dans le brief collé dans le Chat et dans le guide.

TRANSITION — « Le parcours qu'ils vont suivre. »`,
  `⏱ 4 min

OBJECTIF — Poser le parcours avant les écrans, y compris le chemin alternatif.

ANIMATION — Les étapes apparaissent une à une (→ beat 1 à → beat 5), puis le cas « indisponible » (→ beat 6).

DIRE — « Une tâche précise : réserver L'Étranger et le récupérer à l'annexe Jaurès. Six étapes. Chacune deviendra un écran, ou un état d'écran : la recherche n'est peut-être qu'un champ sur l'accueil. »

« Et si le livre n'est pas disponible ? C'est souvent là que les applis abandonnent l'utilisateur. Dessinez ce chemin aussi. »

TRANSITION — « Avant Figma : huit idées en huit minutes. »`,
  `⏱ 10 min · EXERCICE (Crazy 8s, individuel)

OBJECTIF — Explorer plusieurs dispositions avant de s'attacher à une seule.

LOGISTIQUE — Chacun prend une feuille personnelle, la plie en deux trois fois (huit cases). Pas de papier : une frame Figma découpée en huit, outil Plume.

ANIMATION — Expliquez 1 minute, lancez le minuteur de 8 minutes. Annoncez chaque minute : « Case suivante ! » À la fin : « Entourez vos deux meilleures idées. » Demandez à un ou deux volontaires de montrer leur feuille à la caméra et de dire laquelle ils retiennent, et pourquoi.

À DIRE — « Pas de beau dessin. Des rectangles. On cherche des idées : le bouton en haut ou en bas ? La disponibilité en grand ? Une liste ou une carte ? »

TRANSITION — « Un exemple de wireframe annoté, avant de vous lancer. »`,
  `⏱ 3 min

OBJECTIF — Montrer le niveau attendu : un wireframe gris, annoté.

ANIMATION — Une annotation par clic (→ beat 1 à → beat 4).

DIRE — « Voici l'écran des résultats. Remarquez : du gris, de vrais libellés pour les filtres, et des annotations qui expliquent les choix. C'est ce qui permet de discuter avec un designer, un product owner… ou avec vous-même demain. »

À DIRE — « C'est un exemple, pas un modèle : vos écrans peuvent être différents. »

TRANSITION — « À vous : étape A. »`,
  `⏱ 30 min · ATELIER (individuel)

OBJECTIF — Produire le parcours et les deux premiers écrans.

ANIMATION — Lancez le minuteur. Faites l'étape 1 en partage d'écran avec eux (1 minute), puis coupez le partage. Point d'étape à mi-parcours (page suivante). Quelqu'un est bloqué → il partage son écran 2 minutes.

PIÈGES FRÉQUENTS —
• Commencer par les couleurs : rappelez « gris uniquement ».
• Dessiner chaque ligne de résultat à la main : proposez l'auto layout et le bonus composant.
• Passer 20 minutes sur l'accueil : « Grossièrement d'abord, les quatre écrans, puis on détaille. »

TRANSITION — « Point d'étape. »`,
  `⏱ 3 min · POINT D'ÉTAPE

ANIMATION — Chacun annonce son numéro ; cliquez une fois par réponse. Lisez les trois cartes de dépannage selon la répartition. S'il y a plusieurs 1-2, accordez 5 minutes de plus sur l'étape A (bouton +1 min du minuteur de l'étape B ensuite, ou recalage depuis la vue présentateur).

TRANSITION — « On enchaîne avec l'étape B. »`,
  `⏱ 25 min · ATELIER (individuel)

OBJECTIF — Compléter le parcours, y compris le cas indisponible.

ANIMATION — Lancez le minuteur. Point d'étape rapide à 12 minutes (« Où en êtes-vous : étape 2, 3, 4 ? »).

À SURVEILLER —
• Le bouton principal « Réserver » : en bas, large, unique.
• Le choix du retrait : panneau ou écran ? Les deux se défendent ; un panneau garde le contexte (figure et fond).
• La confirmation : beaucoup oublient le « où » et le « quand ».
• La variante indisponible : « Rejoindre la liste d'attente » remplace « Réserver ».

TRANSITION — « Vérifiez vous-mêmes avant de montrer. »`,
  `⏱ 4 min · EXERCICE (auto-vérification)

ANIMATION — Lisez chaque critère ; chacun compte pour soi. Cochez à l'écran pour illustrer, au rythme de la lecture. Commentez le score.

À DIRE — « Ce qui manque, vous pouvez le compléter ce soir ou demain matin avant 9 h : on part de ces wireframes pour le prototype. »

44 PX — Apple : 44 × 44 points ; Material : 48 × 48 dp ; WCAG 2.2, critère 2.5.8 : 24 × 24 px minimum (AA).

TRANSITION — « Deux ou trois volontaires pour montrer leur travail ? »`,
  `⏱ 10 min · RESTITUTION (2 ou 3 volontaires)

ANIMATION — Demandez deux ou trois volontaires (jamais tout le groupe). Chacun partage son écran 2 minutes : parcours, un choix dont il est fier, un doute. Lancez le minuteur.

RÉTROACTION — Après chaque présentation, demandez à un ou deux participants (par prénom) un point fort, une piste ou une question « au nom de Claire ou de Yanis ». Synthétisez en une phrase.

LES AUTRES — Une capture dans le Chat s'ils le souhaitent.

TRANSITION — « Ce qu'il faut retenir de cet atelier. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points. « Et pour lundi : avant de coder votre prochain écran, un wireframe de dix minutes, montré à quelqu'un. »

TRANSITION — « On termine la journée par un bilan. »`,
];
// @@NOTES-END
