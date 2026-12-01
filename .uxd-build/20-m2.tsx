// ═══ Module 2 · Principes de base du design (10:45–12:30) ═══════════════════

const M2_Section: Page = () => (
  <Section n={2} title="Principes de base du design" sub="Pourquoi certaines interfaces se lisent sans effort : des règles de perception que l’on peut appliquer… et coder." dur="1 h 45">
    <SecItem n={1}>Les principes de la Gestalt</SecItem>
    <SecItem n={2}>La hiérarchie visuelle et l’espacement</SecItem>
    <SecItem n={3}>La typographie</SecItem>
    <SecItem n={4}>Les couleurs et le contraste</SecItem>
  </Section>
);

// ─── Gestalt: the same dots, grouped by spacing only ────────────────────────
const DotGrid = () => {
  const [mode, setMode] = useState<'flat' | 'cols' | 'rows'>('flat');
  const pos = (i: number) => {
    const c = i % 6;
    const r = Math.floor(i / 6);
    const off = (n: number) => n * 56 + Math.floor(n / 2) * 60;
    return {
      x: mode === 'cols' ? off(c) : c * 86,
      y: mode === 'rows' ? off(r) : r * 86,
    };
  };
  return (
    <div>
      <div style={{ display: 'flex', gap: 12 }}>
        {(
          [
            ['flat', 'Espacement égal'],
            ['cols', 'Colonnes rapprochées'],
            ['rows', 'Lignes rapprochées'],
          ] as const
        ).map(([m, l]) => (
          <Btn key={m} size={21} ghost={mode !== m} tone="violet" onClick={() => setMode(m)}>
            {l}
          </Btn>
        ))}
      </div>
      <div style={{ position: 'relative', marginTop: 40, width: 640, height: 520 }}>
        {Array.from({ length: 36 }, (_, i) => {
          const p = pos(i);
          return <span key={i} style={{ position: 'absolute', left: p.x, top: p.y, width: 44, height: 44, borderRadius: 99, background: C.violet, transition: `left 600ms ${EASE}, top 600ms ${EASE}` }} />;
        })}
      </div>
    </div>
  );
};

const M2_GestaltIntro: Page = () => (
  <Frame mod={2} kind="demo">
    <Title>Le cerveau groupe avant de lire</Title>
    <Lede w={900}>Mêmes 36 points. Seul l’espacement change… et vous voyez des colonnes, puis des lignes.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 300, ...dl(150) }}>
      <DotGrid />
    </div>
    <div style={{ position: 'absolute', left: 1100, top: 300, width: 700, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Card cls={A.right} tone="violet" icon="eye" title="La Gestalt, « psychologie de la forme »" style={dl(200)}>
        Berlin, années 1920 (Wertheimer, Koffka, Köhler) : nous percevons d’abord des <strong>ensembles</strong>, puis les détails.
      </Card>
      <Card cls={A.right} tone="rasp" icon="code" title="Pour un développeur" style={dl(350)}>
        Ce n’est pas une affaire de goût : un <code>margin</code> ou un <code>gap</code> décide de ce qui « va ensemble » pour l’utilisateur.
      </Card>
      <Hint cls={A.fade} style={dl(600)}>
        Cliquez les trois boutons, dans l’ordre
      </Hint>
    </div>
  </Frame>
);

// ─── Proximity ──────────────────────────────────────────────────────────────
// Live proximity lab: two spacings, the grouping follows.
const ProxLab = () => {
  const [gl, setGl] = useState(28);
  const [ga, setGa] = useState(28);
  const [groups, setGroups] = useState(true);
  const verdict: [Tone, string, string] =
    gl * 2 <= ga ? ['green', 'Groupes clairs', 'Chaque libellé colle à son champ : on lit trois paires sans effort.'] : gl < ga ? ['yellow', 'Ambigu', 'L’écart est trop faible : l’œil hésite, il faut lire pour comprendre.'] : ['coral', 'Piège', 'Le libellé est plus près du champ du dessus : on remplit le mauvais champ.'];
  // When the label is closer to the field above, the perceived group is « field above + label ».
  const wrong = gl > ga;
  const fields = ['Nom', 'Carte de lecteur', 'Courriel'];
  return (
    <>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 280, width: 560, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${STRONG[verdict[0]]}`, padding: '28px 34px 30px', transition: 'box-shadow 300ms ease', ...dl(100) }}>
        <Eyebrow c={T[verdict[0]].fg} size={19}>
          Réserver une salle de travail
        </Eyebrow>
        <div style={{ marginTop: 22, position: 'relative' }}>
          {fields.map((f, i) => (
            <div key={f} style={{ position: 'relative', marginBottom: i < 2 ? ga : 0, transition: `margin 250ms ${EASE}` }}>
              <div style={{ fontSize: 21, fontWeight: 600, color: C.soft, lineHeight: 1.4, marginBottom: gl, transition: `margin 250ms ${EASE}` }}>{f}</div>
              <div style={{ height: 50, borderRadius: 10, boxShadow: `inset 0 0 0 2px ${C.rule}`, background: '#fff' }} />
              {groups && !wrong ? <div style={{ position: 'absolute', left: -14, right: -14, top: -8, bottom: -8, borderRadius: 14, border: `2.5px dashed ${STRONG[verdict[0]]}`, pointerEvents: 'none', transition: 'all 250ms ease' }} /> : null}
            </div>
          ))}
          {groups && wrong
            ? // wrong grouping: field i + label i+1
              [0, 1].map((i) => <div key={i} style={{ position: 'absolute', left: -14, right: -14, top: i * (29.4 + gl + 50 + ga) + 29.4 + gl - 8, height: 50 + ga + 29.4 + 16, borderRadius: 14, border: `2.5px dashed ${C.coral}`, pointerEvents: 'none' }} />)
            : null}
        </div>
      </div>
      <div className={A.in} style={{ position: 'absolute', left: 730, top: 280, width: 520, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '26px 30px', ...dl(250) }}>
        <Eyebrow c={modFg(2)} size={19}>
          Réglez les deux espacements
        </Eyebrow>
        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', fontSize: 21, color: C.ink }}>
          <span>Libellé → son champ</span>
          <strong style={{ fontFamily: mono }}>{gl} px</strong>
        </div>
        <div style={{ marginTop: 10 }}>
          <Range value={gl} onChange={setGl} min={0} max={40} step={2} w={460} tone="violet" />
        </div>
        <div style={{ marginTop: 22, display: 'flex', justifyContent: 'space-between', fontSize: 21, color: C.ink }}>
          <span>Entre deux champs</span>
          <strong style={{ fontFamily: mono }}>{ga} px</strong>
        </div>
        <div style={{ marginTop: 10 }}>
          <Range value={ga} onChange={setGa} min={0} max={56} step={2} w={460} tone="violet" />
        </div>
        <div style={{ marginTop: 22, display: 'flex', gap: 10 }}>
          {(
            [
              ['Avant', 28, 28],
              ['Après', 8, 40],
              ['Piège', 36, 12],
            ] as [string, number, number][]
          ).map(([t, a, z]) => (
            <Btn
              key={t}
              ghost={!(gl === a && ga === z)}
              tone="violet"
              size={18}
              onClick={() => {
                setGl(a);
                setGa(z);
              }}
            >
              {t}
            </Btn>
          ))}
        </div>
        <div style={{ marginTop: 18 }}>
          <Toggle on={groups} onChange={setGroups} label="Montrer les groupes perçus" tone="violet" size={20} />
        </div>
        <div key={verdict[1]} className={A.pop} style={{ marginTop: 18, padding: '14px 18px', borderRadius: 14, background: T[verdict[0]].bg, boxShadow: `inset 0 0 0 2px ${T[verdict[0]].bd}` }}>
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 22, color: T[verdict[0]].fg }}>{verdict[1]}</div>
          <div style={{ marginTop: 4, fontSize: 19, lineHeight: 1.4, color: C.ink }}>{verdict[2]}</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1300, top: 280, width: 500, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <Code cls={A.right} title="La règle, en CSS" size={22} style={dl(400)}>
          <Jc>/* serré dans le groupe */</Jc>
          {'\n'}label {'{'} margin-bottom: <Jn>{gl}px</Jn>; {'}'}
          {'\n'}
          <Jc>/* large entre groupes */</Jc>
          {'\n'}.field {'{'} margin-bottom: <Jn>{ga}px</Jn>; {'}'}
        </Code>
        <Callout cls={A.right} title="Repère" tone="yellow" size={23} style={dl(550)}>
          Espace interne &lt; espace externe, idéalement deux fois moins. À égale distance, l’œil ne sait pas à qui rattacher quoi.
        </Callout>
      </div>
    </>
  );
};

const M2_Proximity: Page = () => (
  <Frame mod={2}>
    <Title>Proximité</Title>
    <Lede>Ce qui est proche est perçu comme lié. Un libellé doit être plus près de son champ que du champ voisin.</Lede>
    <ProxLab />
  </Frame>
);

// ─── Similarity ─────────────────────────────────────────────────────────────
const LinkLike = ({ children, style }: { children: ReactNode; style: CSSProperties }) => <span style={{ fontSize: 22, padding: '8px 14px', borderRadius: 8, ...style }}>{children}</span>;

const M2_Similarity: Page = () => (
  <Frame mod={2}>
    <Title>Similarité</Title>
    <Lede>Ce qui se ressemble est perçu comme ayant la même fonction. Et ce qui diffère attire l’œil.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 290, width: 820, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${C.coral}`, padding: '30px 34px', ...dl(100) }}>
      <Eyebrow c={T.coral.fg} size={19}>
        Avant · quatre actions, quatre styles
      </Eyebrow>
      <div style={{ marginTop: 26, display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: 18 }}>
        <LinkLike style={{ color: '#1A66D9', textDecoration: 'underline' }}>Réserver</LinkLike>
        <LinkLike style={{ background: '#E7E7E7', color: '#555' }}>Prolonger</LinkLike>
        <LinkLike style={{ color: C.ink, fontWeight: 800 }}>Partager</LinkLike>
        <LinkLike style={{ background: C.rasp, color: '#fff' }}>Annuler la réservation</LinkLike>
      </div>
      <div style={{ marginTop: 22, fontSize: 21, lineHeight: 1.45, color: C.soft }}>Qu’est-ce qui est cliquable ? Lequel est le plus important ? Ici, c’est l’action destructrice qui crie.</div>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 980, top: 290, width: 820, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${C.green}`, padding: '30px 34px', ...dl(250) }}>
      <Eyebrow c={T.green.fg} size={19}>
        Après · un style par rôle
      </Eyebrow>
      <div style={{ marginTop: 26, display: 'flex', gap: 14, alignItems: 'center' }}>
        <LinkLike style={{ background: TL.green, color: '#fff', fontWeight: 700 }}>Réserver</LinkLike>
        <LinkLike style={{ boxShadow: `inset 0 0 0 2px ${TL.green}`, color: TL.green, fontWeight: 600 }}>Prolonger</LinkLike>
        <LinkLike style={{ boxShadow: `inset 0 0 0 2px ${TL.green}`, color: TL.green, fontWeight: 600 }}>Partager</LinkLike>
      </div>
      <div style={{ marginTop: 14 }}>
        <LinkLike style={{ color: '#B3261E', fontWeight: 600, paddingLeft: 0 }}>Annuler la réservation</LinkLike>
      </div>
      <div style={{ marginTop: 22, fontSize: 21, lineHeight: 1.45, color: C.soft }}>Une action principale, unique. Les secondaires se ressemblent. L’action risquée est distincte, mais discrète.</div>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 720, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      <Card cls={A.in} tone="violet" icon="component" title="Même rôle, même style" style={dl(450)}>
        Tous les liens se ressemblent, tous les boutons secondaires aussi.
      </Card>
      <Card cls={A.in} tone="rasp" icon="target" title="Un seul élément différent" style={dl(550)}>
        L’effet d’isolement : l’œil va d’abord vers ce qui tranche.
      </Card>
      <Card cls={A.in} tone="blue" icon="code" title="Côté code" style={dl(650)}>
        Des variantes de composant (<code>primary</code>, <code>secondary</code>, <code>danger</code>), jamais du style à la main.
      </Card>
    </div>
  </Frame>
);

// ─── Four more principles ───────────────────────────────────────────────────
const GestaltCard = ({ title, ex, d, children }: { title: string; ex: ReactNode; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ boxSizing: 'border-box', height: 560, background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '26px 28px', ...dl(d) }}>
    <div style={{ height: 200, borderRadius: 14, background: mix(C.violet, 6), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{children}</div>
    <div style={{ marginTop: 20, fontFamily: display, fontWeight: 800, fontSize: 29, color: C.ink }}>{title}</div>
    <div style={{ marginTop: 10, fontSize: 22, lineHeight: 1.45, color: C.soft }}>{ex}</div>
  </div>
);

const M2_MoreGestalt: Page = () => (
  <Frame mod={2}>
    <Title>Quatre autres principes, partout dans vos écrans</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
      <GestaltCard title="Région commune" d={100} ex="Ce qui partage un fond ou une bordure forme un groupe : la carte, le panneau, la section.">
        <svg width={300} height={160} viewBox="0 0 300 160">
          <rect x={10} y={20} width={130} height={120} rx={16} fill="#fff" stroke={C.violet} strokeWidth={3} />
          <rect x={160} y={20} width={130} height={120} rx={16} fill="#fff" stroke={C.violet} strokeWidth={3} />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={45 + (i % 2) * 60 + (i > 1 ? 150 : 0)} cy={i % 2 ? 100 : 60} r={16} fill={C.violet} />
          ))}
        </svg>
      </GestaltCard>
      <GestaltCard title="Continuité" d={220} ex="L’œil suit les lignes et les alignements. Une carte coupée au bord invite à faire défiler.">
        <svg width={300} height={160} viewBox="0 0 300 160">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={10 + i * 92} y={30} width={80} height={100} rx={12} fill={i === 3 ? mix(C.violet, 40) : C.violet} />
          ))}
          <rect x={290} y={0} width={10} height={160} fill={mix(C.violet, 6)} />
        </svg>
      </GestaltCard>
      <GestaltCard title="Clôture" d={340} ex="Nous complétons les formes incomplètes : une icône simplifiée reste lisible.">
        <svg width={300} height={160} viewBox="0 0 300 160">
          <circle cx={150} cy={80} r={58} fill="none" stroke={C.violet} strokeWidth={12} strokeDasharray="60 24" />
        </svg>
      </GestaltCard>
      <GestaltCard title="Figure et fond" d={460} ex="Ce qui se détache passe au premier plan : la fenêtre modale sur un fond assombri.">
        <svg width={300} height={160} viewBox="0 0 300 160">
          <rect x={20} y={10} width={260} height={140} rx={10} fill={mix(C.ink, 55)} />
          <rect x={70} y={40} width={160} height={80} rx={12} fill="#fff" />
          <rect x={90} y={60} width={90} height={10} rx={5} fill={C.violet} />
          <rect x={90} y={84} width={120} height={8} rx={4} fill={C.faint} />
        </svg>
      </GestaltCard>
    </div>
    <Callout cls={A.in} title="Bonus" tone="violet" icon="sparkles" size={23} style={{ position: 'absolute', left: 120, top: 820, width: 1680, ...dl(700) }}>
      Ces principes ont des cousins documentés pour les interfaces : les « lois de l’UX » (Fitts, Hick, Jakob…). Lien dans les ressources de fin de formation.
    </Callout>
  </Frame>
);

// ─── Exercise: name the principle ───────────────────────────────────────────
const GxFront = ({ icon, children }: { icon: IconName; children: ReactNode }) => (
  <>
    <IconTile name={icon} tone="violet" size={64} />
    <div style={{ marginTop: 18, fontSize: 24, lineHeight: 1.42, color: C.ink }}>{children}</div>
    <div style={{ marginTop: 14, fontFamily: display, fontWeight: 800, fontSize: 21, color: C.violet }}>Quel principe ?</div>
  </>
);
const GxBack = ({ title, children }: { title: string; children: ReactNode }) => (
  <>
    <Eyebrow c={T.green.fg}>Réponse</Eyebrow>
    <div style={{ marginTop: 10, fontFamily: display, fontWeight: 800, fontSize: 32, color: C.ink }}>{title}</div>
    <div style={{ marginTop: 12, fontSize: 22, lineHeight: 1.45, color: C.soft }}>{children}</div>
  </>
);

const M2_GestaltEx: Page = () => (
  <Frame mod={2} kind="exercice">
    <Title>Exercice · Quel principe est à l’œuvre ?</Title>
    <Lede>Votez à voix haute pour chaque carte, puis je la retourne.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, display: 'grid', gridTemplateColumns: 'repeat(4, 396px)', gap: 32 }}>
      <FlipCard cls={A.in} w={396} h={520} tone="violet" front={<GxFront icon="layout">Dans Bouquin, la couverture, le titre et la disponibilité d’un livre sont posés sur une même carte blanche.</GxFront>} back={<GxBack title="Région commune">La carte délimite un groupe : tout ce qui est dessus concerne le même livre.</GxBack>} />
      <FlipCard cls={cx(A.in)} style={dl(120)} w={396} h={520} tone="violet" front={<GxFront icon="arrow">La quatrième couverture des « Nouveautés » est coupée par le bord de l’écran.</GxFront>} back={<GxBack title="Continuité">La rangée se prolonge hors champ : on comprend qu’on peut faire défiler.</GxBack>} />
      <FlipCard cls={A.in} style={dl(240)} w={396} h={520} tone="violet" front={<GxFront icon="star">Dans la barre d’onglets, quatre icônes grises identiques… et l’onglet actif en vert.</GxFront>} back={<GxBack title="Similarité">Même style, même rôle : ce sont des onglets. Le vert isole l’onglet actif.</GxBack>} />
      <FlipCard cls={A.in} style={dl(360)} w={396} h={520} tone="violet" front={<GxFront icon="layers">Le choix du point de retrait s’ouvre en panneau, sur la fiche assombrie.</GxFront>} back={<GxBack title="Figure et fond">Le panneau passe au premier plan ; la fiche recule mais reste visible : on sait où l’on est.</GxBack>} />
    </div>
  </Frame>
);

// ─── Visual hierarchy ───────────────────────────────────────────────────────
const HierCard = ({ on }: { on: boolean }) => (
  <div style={{ width: 640, boxSizing: 'border-box', background: '#fff', borderRadius: 20, boxShadow: SHADOW, padding: 30, display: 'flex', gap: 26, transition: 'all 400ms' }}>
    <Cover fid="ui" w={130} h={190} t="L’Étranger" c1="#E9A23B" c2="#B5551E" />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: on ? 6 : 10 }}>
      <div style={{ fontSize: on ? 36 : 21, fontWeight: on ? 800 : 400, color: on ? TL.ink : '#666', fontFamily: on ? '"Georgia", serif' : body, transition: 'all 400ms' }}>L’Étranger</div>
      <div style={{ fontSize: on ? 20 : 21, color: on ? TL.soft : '#666', transition: 'all 400ms' }}>Albert Camus · 1942</div>
      <div style={{ fontSize: on ? 17 : 21, fontWeight: on ? 700 : 400, color: on ? TL.green : '#666', marginTop: on ? 8 : 0, transition: 'all 400ms' }}>{on ? '● Disponible · 2 exemplaires' : 'Disponible : 2 exemplaires'}</div>
      <div style={{ marginTop: 'auto', alignSelf: 'flex-start', padding: on ? '12px 26px' : '6px 10px', borderRadius: 12, background: on ? TL.green : 'transparent', color: on ? '#fff' : '#666', fontSize: on ? 20 : 21, fontWeight: on ? 700 : 400, transition: 'all 400ms' }}>Réserver</div>
    </div>
  </div>
);

const M2_Hierarchy: Page = () => {
  const [on, setOn] = useState(false);
  return (
    <Frame mod={2} kind="demo">
      <Title>La hiérarchie visuelle</Title>
      <Lede w={900}>Guider l’œil dans l’ordre d’importance : d’abord quoi, ensuite quoi faire.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 300, width: 860, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 18 }}>
        {(
          [
            ['type', 'Taille', 'Le plus grand se lit en premier'],
            ['bolt', 'Graisse', 'Le gras ressort du régulier'],
            ['contrast', 'Couleur, contraste', 'Le saturé et le foncé attirent'],
            ['frame', 'Espace', 'L’isolement met en valeur'],
            ['layout', 'Position', 'En haut à gauche, lu d’abord'],
            ['grid', 'Regroupement', 'Ce qui va ensemble se rapproche'],
          ] as [IconName, string, string][]
        ).map(([ic, t, s], i) => (
          <div key={t} className={A.left} style={{ display: 'flex', gap: 16, alignItems: 'center', background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '16px 18px', ...dl(100 + i * 90) }}>
            <IconTile name={ic} tone="violet" size={52} />
            <div>
              <div style={{ fontFamily: display, fontWeight: 800, fontSize: 23, color: C.ink }}>{t}</div>
              <div style={{ fontSize: 19, color: C.soft }}>{s}</div>
            </div>
          </div>
        ))}
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1120, top: 300, width: 680, display: 'flex', flexDirection: 'column', gap: 26, ...dl(300) }}>
        <Toggle on={on} onChange={setOn} label={on ? 'Avec hiérarchie' : 'Sans hiérarchie : tout se vaut'} tone="violet" />
        <HierCard on={on} />
        <Callout title="Le test du plissement d’yeux" tone="yellow" icon="eye" size={22}>
          Plissez les yeux devant l’écran : ce qui reste visible, c’est ce que l’utilisateur verra en premier.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Reading patterns ───────────────────────────────────────────────────────
// Eye-path simulator: same page, with or without hierarchy; play the gaze.
type GazeScene = 'list' | 'home';
const GAZE: Record<GazeScene, { task: string; target: string; hier: [number, number][]; flat: [number, number][] }> = {
  list: {
    task: 'Trouver L’Étranger et voir s’il est disponible',
    target: 'la disponibilité de L’Étranger',
    hier: [
      [170, 38],
      [390, 38],
      [175, 142],
      [320, 142],
      [830, 146],
    ],
    flat: [
      [170, 38],
      [430, 42],
      [210, 70],
      [170, 142],
      [225, 172],
      [170, 246],
      [420, 272],
      [170, 350],
      [560, 150],
      [305, 180],
    ],
  },
  home: {
    task: 'Créer son compte lecteur',
    target: 'le bouton « Créer mon compte »',
    hier: [
      [80, 40],
      [780, 40],
      [240, 230],
      [660, 150],
      [810, 418],
    ],
    flat: [
      [80, 40],
      [520, 40],
      [780, 40],
      [240, 230],
      [640, 136],
      [640, 196],
      [240, 340],
      [780, 260],
      [560, 430],
      [800, 432],
    ],
  },
};

const GazeCanvas = ({ scene, hier }: { scene: GazeScene; hier: boolean }) => {
  if (scene === 'list') {
    const rows = [BOOKS[1], BOOKS[0], BOOKS[3], BOOKS[2]];
    return (
      <>
        {rows.map((r, i) => {
          const y = 18 + i * 104;
          return (
            <div key={r.t} style={{ position: 'absolute', left: 20, right: 20, top: y, height: 92, display: 'flex', alignItems: 'center', gap: 22, borderBottom: i < 3 ? `1.5px solid ${C.rule}` : 'none' }}>
              {hier ? <Cover fid="ui" w={58} h={84} t="" c1={r.c1} c2={r.c2} /> : <div style={{ width: 58, height: 84, borderRadius: 6, background: '#D9DDE3' }} />}
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: hier ? '"Georgia", serif' : body, fontSize: hier ? 27 : 18, fontWeight: hier ? 700 : 400, color: hier ? C.ink : C.muted }}>{r.t}</div>
                <div style={{ marginTop: 4, fontSize: hier ? 18 : 17, color: C.muted }}>
                  {r.a} · {r.y}
                  {hier ? '' : r.ok ? ' · disponible' : ' · indisponible'}
                </div>
              </div>
              {hier ? <span style={{ padding: '6px 16px', borderRadius: 99, fontWeight: 700, fontSize: 18, background: r.ok ? TL.greenSoft : '#F1E3E0', color: r.ok ? TL.green : '#9A3A22' }}>{r.ok ? '● Disponible' : 'Indisponible'}</span> : null}
            </div>
          );
        })}
      </>
    );
  }
  return (
    <>
      <div style={{ position: 'absolute', left: 30, top: 22, fontFamily: display, fontWeight: 800, fontSize: hier ? 32 : 20, color: hier ? TL.green : C.muted }}>Bouquin</div>
      <div style={{ position: 'absolute', right: 30, top: 30, display: 'flex', gap: 26, fontSize: 18, color: C.muted }}>
        <span>Catalogue</span>
        <span>Agenda</span>
        <span>Contact</span>
      </div>
      <div style={{ position: 'absolute', left: 30, top: 96, width: 420, height: 270, borderRadius: 14, background: hier ? 'linear-gradient(135deg, #E9A23B, #1F7A5A)' : '#D9DDE3' }} />
      <div style={{ position: 'absolute', left: 500, top: 100, width: 470 }}>
        <div style={{ fontFamily: display, fontWeight: hier ? 800 : 400, fontSize: hier ? 38 : 20, lineHeight: 1.15, color: hier ? C.ink : C.muted }}>Vos livres, réservés en deux gestes</div>
        <div style={{ marginTop: 14, fontSize: 18, lineHeight: 1.45, color: C.muted }}>Cherchez, réservez, récupérez à la médiathèque centrale ou à l’annexe Jaurès.</div>
      </div>
      {hier ? (
        <div style={{ position: 'absolute', left: 660, top: 386, width: 300, height: 64, borderRadius: 14, background: TL.green, color: '#fff', fontWeight: 700, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Créer mon compte</div>
      ) : (
        <div style={{ position: 'absolute', left: 700, top: 420, fontSize: 18, color: C.muted, textDecoration: 'underline' }}>Créer mon compte</div>
      )}
    </>
  );
};

const GazeSim = () => {
  const [scene, setScene] = useState<GazeScene>('list');
  const [hier, setHier] = useState(true);
  const [heat, setHeat] = useState(false);
  const [n, setN] = useState(0);
  const [playing, setPlaying] = useState(false);
  const pts = GAZE[scene][hier ? 'hier' : 'flat'];
  useEffect(() => {
    if (!playing) return;
    if (n >= pts.length) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setN((v) => v + 1), n === 0 ? 150 : 420);
    return () => clearTimeout(t);
  }, [playing, n, pts.length]);
  const restart = () => {
    setN(0);
    setPlaying(true);
  };
  const shown = pts.slice(0, n);
  const done = n >= pts.length;
  const secs = (pts.length * 0.3).toFixed(1).replace('.', ',');
  return (
    <>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 280, width: 1060, height: 640, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '22px 30px', ...dl(100) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 21, color: C.soft }}>
          <Icon name="target" size={26} color={modC(2)} />
          Tâche : <strong style={{ color: C.ink }}>{GAZE[scene].task}</strong>
        </div>
        <div style={{ position: 'relative', marginTop: 16, width: 1000, height: 540, borderRadius: 14, background: '#fff', boxShadow: `inset 0 0 0 2px ${C.rule}`, overflow: 'hidden' }}>
          <GazeCanvas scene={scene} hier={hier} />
          <svg width={1000} height={540} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <defs>
              <radialGradient id={`${P}-heat`}>
                <stop offset="0%" stopColor="#FF2A00" stopOpacity={0.55} />
                <stop offset="45%" stopColor="#FFC51C" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#FFC51C" stopOpacity={0} />
              </radialGradient>
            </defs>
            {heat ? shown.map(([x, y], i) => <circle key={`h${i}`} cx={x} cy={y} r={70} fill={`url(#${P}-heat)`} />) : null}
            {!heat && shown.length > 1 ? <polyline points={shown.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.rasp} strokeWidth={3} strokeDasharray="8 7" opacity={0.75} /> : null}
            {!heat
              ? shown.map(([x, y], i) => {
                  const last = done && i === pts.length - 1;
                  return (
                    <g key={i}>
                      <circle cx={x} cy={y} r={last ? 30 : 22} fill={last ? C.green : C.rasp} fillOpacity={0.88} stroke="#fff" strokeWidth={3} />
                      <text x={x} y={y + 7} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={20} fill="#fff">
                        {last ? '✓' : i + 1}
                      </text>
                    </g>
                  );
                })
              : null}
          </svg>
        </div>
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1230, top: 280, width: 570, display: 'flex', flexDirection: 'column', gap: 18, ...dl(250) }}>
        <Seg
          options={[
            ['list', 'Liste de résultats'],
            ['home', 'Page d’accueil'],
          ]}
          value={scene}
          onChange={(v) => {
            setScene(v);
            setN(0);
            setPlaying(false);
          }}
          tone="violet"
          size={20}
        />
        <Seg
          options={[
            ['h', 'Avec hiérarchie'],
            ['f', 'Sans hiérarchie'],
          ]}
          value={hier ? 'h' : 'f'}
          onChange={(v) => {
            setHier(v === 'h');
            setN(0);
            setPlaying(false);
          }}
          tone="violet"
          size={20}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <Btn icon="play" tone="rasp" size={22} onClick={restart}>
            Lancer le regard
          </Btn>
          <Toggle on={heat} onChange={setHeat} label="Carte de chaleur" tone="violet" size={20} />
        </div>
        <div style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '22px 26px' }}>
          <Eyebrow c={modFg(2)} size={18}>
            Résultat
          </Eyebrow>
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'baseline', gap: 14 }}>
            <span style={{ fontFamily: display, fontWeight: 800, fontSize: 64, color: done ? (hier ? C.green : C.coral) : C.faint, transition: 'color 300ms ease' }}>{done ? pts.length : n}</span>
            <span style={{ fontSize: 22, color: C.soft }}>fixations{done ? ` · ≈ ${secs} s` : ''}</span>
          </div>
          <div style={{ marginTop: 6, minHeight: 60, fontSize: 20, lineHeight: 1.45, color: C.ink }}>
            {done ? (hier ? `Le regard va droit à ${GAZE[scene].target} : la hiérarchie fait le travail.` : `Le regard erre avant de trouver ${GAZE[scene].target} : il faut tout lire.`) : 'Lancez le regard, puis changez de version.'}
          </div>
        </div>
        <div style={{ fontSize: 17, lineHeight: 1.4, color: C.muted }}>Simulation pédagogique : parcours et durées illustratifs (≈ 0,3 s par fixation), inspirés des études d’oculométrie.</div>
      </div>
    </>
  );
};

const M2_Reading: Page = () => (
  <Frame mod={2}>
    <Title>Comment l’œil parcourt un écran</Title>
    <Lede>Sans repère, le regard balaie en F (pages denses) ou en Z (pages peu denses) : la hiérarchie le guide.</Lede>
    <GazeSim />
  </Frame>
);

// ─── Spacing system & grid ──────────────────────────────────────────────────
// A book card laid out with random spacings, or with the 8-point scale; the
// measurements can be shown like Figma's red redlines.
type SpaceSet = { p: number; g1: number; g2: number; g3: number; g4: number };
const SPACE_RANDOM: SpaceSet = { p: 13, g1: 19, g2: 3, g3: 11, g4: 21 };
const SPACE_SCALE: SpaceSet = { p: 24, g1: 16, g2: 4, g3: 8, g4: 24 };

const SpaceTag = ({ x, y, v, vert }: { x: number; y: number; v: number; vert?: boolean }) => {
  const ok = v % 4 === 0;
  return (
    <span style={{ position: 'absolute', left: x, top: y, transform: vert ? 'translate(6px, -50%)' : 'translate(-50%, -110%)', padding: '1px 7px', borderRadius: 6, background: ok ? C.green : C.coral, color: '#fff', fontFamily: mono, fontWeight: 700, fontSize: 14, whiteSpace: 'nowrap', zIndex: 3 }}>{v}</span>
  );
};

const SpacingLab = () => {
  const [mode, setMode] = useState<'r' | 's'>('r');
  const [show, setShow] = useState(true);
  const s = mode === 'r' ? SPACE_RANDOM : SPACE_SCALE;
  const W = 390;
  const tx = s.p + 90 + s.g1;
  const ay = s.p + 30 + s.g2;
  const by = ay + 24 + s.g3;
  const btnY = s.p + 130 + s.g4;
  const H = btnY + 48 + s.p;
  const tr = `all 450ms ${EASE}`;
  const bar = (st: CSSProperties) => <div style={{ position: 'absolute', background: 'rgba(242,72,34,.28)', transition: tr, zIndex: 2, ...st }} />;
  const distinct = new Set(Object.values(s)).size;
  const allOk = Object.values(s).every((v) => v % 4 === 0);
  return (
    <div className={A.in} style={{ position: 'absolute', left: 740, top: 290, width: 480, height: 620, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 30px', ...dl(250) }}>
      <Eyebrow c={C.violet}>La même carte, deux méthodes</Eyebrow>
      <Seg
        options={[
          ['r', 'Au pixel près'],
          ['s', 'Échelle de 8'],
        ]}
        value={mode}
        onChange={setMode}
        tone="violet"
        size={19}
        style={{ marginTop: 14 }}
      />
      <div style={{ marginTop: 12 }}>
        <Toggle on={show} onChange={setShow} label="Afficher les mesures" tone="violet" size={19} />
      </div>
      <div style={{ position: 'relative', marginTop: 18, width: W, height: H, borderRadius: 14, background: '#fff', boxShadow: `0 0 0 2px ${C.rule}, 0 10px 24px -16px rgba(0,0,0,.4)`, transition: tr }}>
        <div style={{ position: 'absolute', left: s.p, top: s.p, transition: tr }}>
          <Cover fid="ui" w={90} h={130} t="L’Étranger" c1="#E9A23B" c2="#B5551E" />
        </div>
        <div style={{ position: 'absolute', left: tx, top: s.p, fontFamily: '"Georgia", serif', fontWeight: 700, fontSize: 24, lineHeight: '30px', color: C.ink, transition: tr }}>L’Étranger</div>
        <div style={{ position: 'absolute', left: tx + (mode === 'r' ? 3 : 0), top: ay, fontSize: 17, lineHeight: '24px', color: C.soft, transition: tr }}>Albert Camus · 1942</div>
        <div style={{ position: 'absolute', left: tx, top: by, height: 30, padding: '0 12px', borderRadius: 99, background: TL.greenSoft, color: TL.green, fontWeight: 700, fontSize: 15, display: 'flex', alignItems: 'center', transition: tr }}>● Disponible</div>
        <div style={{ position: 'absolute', left: s.p, top: btnY, width: W - 2 * s.p - (mode === 'r' ? 5 : 0), height: 48, borderRadius: 12, background: TL.green, color: '#fff', fontWeight: 700, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: tr }}>Réserver</div>
        {show ? (
          <>
            {bar({ left: 0, top: s.p + 50, width: s.p, height: 3 })}
            <SpaceTag x={s.p / 2} y={s.p + 48} v={s.p} />
            {bar({ left: W - 44, top: 0, width: 3, height: s.p })}
            <SpaceTag x={W - 43} y={s.p / 2} v={s.p} vert />
            {bar({ left: s.p + 90, top: s.p + 14, width: s.g1, height: 3 })}
            <SpaceTag x={s.p + 90 + s.g1 / 2} y={s.p + 12} v={s.g1} />
            {bar({ left: tx + 186, top: s.p + 30, width: 3, height: s.g2 })}
            <SpaceTag x={tx + 187} y={s.p + 30 + s.g2 / 2 - 6} v={s.g2} vert />
            {bar({ left: tx + 186, top: ay + 24, width: 3, height: s.g3 })}
            <SpaceTag x={tx + 187} y={ay + 24 + s.g3 / 2 + 8} v={s.g3} vert />
            {bar({ left: s.p + 40, top: s.p + 130, width: 3, height: s.g4 })}
            <SpaceTag x={s.p + 41} y={s.p + 130 + s.g4 / 2} v={s.g4} vert />
          </>
        ) : null}
      </div>
      <div key={mode} className={A.fade} style={{ position: 'absolute', left: 30, right: 30, bottom: 22, padding: '12px 16px', borderRadius: 12, background: allOk ? T.green.bg : T.coral.bg, fontSize: 19, lineHeight: 1.4, color: C.ink }}>
        <strong style={{ color: allOk ? T.green.fg : T.coral.fg }}>{allOk ? `${distinct} valeurs, toutes dans l’échelle.` : `${distinct} valeurs différentes, aucune règle.`}</strong> {allOk ? 'Les écarts se répètent : la carte paraît « nette ».' : 'Personne ne peut les deviner, ni les réutiliser.'}
      </div>
    </div>
  );
};

const M2_Spacing: Page = () => (
  <Frame mod={2}>
    <Title>Espacer avec un système : la grille de 8</Title>
    <Lede>Des espacements choisis dans une échelle, pas au pixel près : cohérence garantie et décisions plus rapides.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 300, width: 560, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '26px 30px', ...dl(100) }}>
      <Eyebrow c={C.violet}>L’échelle (multiples de 4 et 8)</Eyebrow>
      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {[4, 8, 12, 16, 24, 32, 48, 64].map((v, i) => (
          <div key={v} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ width: 70, fontFamily: mono, fontSize: 20, color: C.muted }}>{v} px</span>
            <span className={A.grow} style={{ height: 22, width: v * 5, borderRadius: 4, background: mix(C.violet, 30 + i * 9), ...dl(200 + i * 70) }} />
          </div>
        ))}
      </div>
    </div>
    <SpacingLab />
    <div style={{ position: 'absolute', left: 1270, top: 300, width: 530, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Code cls={A.right} title="Des tokens d’espacement" size={21} style={dl(400)}>
        :root {'{'}
        {'\n'}  --space-1: <Jn>4px</Jn>;
        {'\n'}  --space-2: <Jn>8px</Jn>;
        {'\n'}  --space-3: <Jn>16px</Jn>;
        {'\n'}  --space-4: <Jn>24px</Jn>;
        {'\n'}  --space-5: <Jn>32px</Jn>;
        {'\n'}
        {'}'}
        {'\n'}.card {'{'} padding: var(--space-4); {'}'}
      </Code>
      <Callout cls={A.right} title="Pourquoi 8 ?" tone="yellow" size={22} style={dl(550)}>
        Il se divise bien (4, 2) et tombe juste sur la plupart des écrans. Grilles : 4 colonnes sur mobile, 12 sur ordinateur, gouttières de 16 ou 24.
      </Callout>
    </div>
  </Frame>
);

// ─── Exercise: rank by importance ───────────────────────────────────────────
const M2_HierEx: Page = () => (
  <Frame mod={2} kind="exercice" beats={1}>
    <Title>Exercice · Par ordre d’importance</Title>
    <Lede w={1000}>Fiche d’un livre dans Bouquin : dites-moi dans quel ordre l’œil doit voir ces cinq éléments. Je les place.</Lede>
    {[1, 2, 3, 4, 5].map((n) => (
      <div key={n} className={A.in} style={{ position: 'absolute', left: 120, top: 300 + (n - 1) * 116, width: 560, height: 96, boxSizing: 'border-box', borderRadius: 16, boxShadow: `inset 0 0 0 2.5px ${C.rule}`, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 22px', ...dl(n * 80) }}>
        <Num n={n} tone="violet" size={48} />
      </div>
    ))}
    {['Résumé du livre', 'Bouton « Réserver »', 'Nom de l’auteur', 'Titre du livre', 'Disponibilité'].map((t, i) => (
      <Drag key={t} x={760} y={316 + i * 116} w={420} tone="violet" size={24}>
        {t}
      </Drag>
    ))}
    <div className={b.on(1)} style={{ position: 'absolute', left: 1260, top: 300, width: 540, boxSizing: 'border-box', background: T.green.bg, borderRadius: 'var(--osd-radius)', boxShadow: `inset 0 0 0 2.5px ${C.green}`, padding: '26px 30px' }}>
      <Eyebrow c={T.green.fg}>Une proposition</Eyebrow>
      <ol style={{ margin: '14px 0 0', paddingLeft: 28, fontSize: 23, lineHeight: 1.55, color: C.ink }}>
        <li>
          <strong>Titre</strong> (avec la couverture) : « suis-je au bon endroit ? »
        </li>
        <li>
          <strong>Disponibilité</strong> : la réponse à la vraie question
        </li>
        <li>
          <strong>Réserver</strong> : l’action principale, très visible
        </li>
        <li>
          <strong>Auteur</strong> : confirme le bon livre
        </li>
        <li>
          <strong>Résumé</strong> : pour qui veut en savoir plus
        </li>
      </ol>
      <div style={{ marginTop: 14, fontSize: 20, lineHeight: 1.45, color: C.soft }}>D’autres ordres se défendent : l’important est d’en avoir un, assumé.</div>
    </div>
  </Frame>
);

// ─── Typography basics ──────────────────────────────────────────────────────
const FontCard = ({ name, fam, sample, use, d }: { name: string; fam: string; sample: string; use: string; d: number }) => (
  <div className={A.in} style={{ background: C.card, borderRadius: 18, boxShadow: SHADOW_SM, padding: '20px 24px', ...dl(d) }}>
    <div style={{ fontFamily: fam, fontSize: 46, lineHeight: 1.1, color: C.ink }}>{sample}</div>
    <div style={{ marginTop: 8, fontFamily: display, fontWeight: 800, fontSize: 21, color: C.violet }}>{name}</div>
    <div style={{ fontSize: 19, color: C.soft }}>{use}</div>
  </div>
);

const M2_TypoBasics: Page = () => (
  <Frame mod={2}>
    <Title>La typographie : choisir et combiner</Title>
    <Lede>95 % du contenu d’une interface est du texte. La typographie, c’est l’essentiel de l’UI.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 290, width: 760, height: 330, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, ...dl(100) }}>
      <svg width={760} height={330} viewBox="0 0 760 330">
        {[
          [88, 'ascendante', C.faint],
          [148, 'hauteur d’x', C.rasp],
          [240, 'ligne de base', C.violet],
          [292, 'descendante', C.faint],
        ].map(([y, l, c]) => (
          <g key={l as string}>
            <line x1={30} x2={730} y1={y as number} y2={y as number} stroke={c as string} strokeWidth={2} strokeDasharray={l === 'ligne de base' ? '0' : '8 8'} />
            <text x={730} y={(y as number) - 8} textAnchor="end" style={{ fontFamily: 'var(--osd-font-body)', fontSize: 18, fill: c as string }}>
              {l as string}
            </text>
          </g>
        ))}
        <text x={40} y={240} style={{ fontFamily: 'var(--osd-font-body)', fontWeight: 600, fontSize: 210, fill: C.ink }}>
          Hxg
        </text>
      </svg>
    </div>
    <div style={{ position: 'absolute', left: 940, top: 290, width: 860, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
      <FontCard name="Sans empattement" fam={body} sample="Aa Open Sans" use="Interfaces, texte courant à l’écran" d={200} />
      <FontCard name="Avec empattement (serif)" fam='"Georgia", serif' sample="Aa Georgia" use="Titres éditoriaux, lecture longue" d={300} />
      <FontCard name="Chasse fixe (mono)" fam={mono} sample="Aa Mono" use="Code, chiffres alignés" d={400} />
      <FontCard name="Display" fam={display} sample="Aa Montserrat" use="Grands titres, marque" d={500} />
    </div>
    <div style={{ position: 'absolute', left: 120, top: 670, width: 760, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Bullet tone="violet" size={25} cls={A.in} style={dl(600)}>
        <strong>Deux familles au plus</strong> : une pour les titres, une pour le texte (ou une seule, en plusieurs graisses).
      </Bullet>
      <Bullet tone="violet" size={25} cls={A.in} style={dl(700)}>
        <strong>Une grande hauteur d’x</strong> se lit mieux en petit, à l’écran.
      </Bullet>
      <Bullet tone="violet" size={25} cls={A.in} style={dl(800)}>
        <strong>Police système</strong> = 0 ko à charger ; une police web : <code>font-display: swap</code>.
      </Bullet>
    </div>
  </Frame>
);

// ─── Type scale (interactive) ───────────────────────────────────────────────
const RATIOS: [number, string][] = [
  [1.125, 'Seconde majeure'],
  [1.2, 'Tierce mineure'],
  [1.25, 'Tierce majeure'],
  [1.333, 'Quarte juste'],
  [1.5, 'Quinte juste'],
  [1.618, 'Nombre d’or'],
];

const TypeScale = () => {
  const [ri, setRi] = useState(2);
  const [base, setBase] = useState(16);
  const [r, rn] = RATIOS[ri];
  const steps: [string, number][] = [
    ['h1', 4],
    ['h2', 3],
    ['h3', 2],
    ['h4', 1],
    ['corps', 0],
    ['petit', -1],
  ];
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 640, display: 'flex', flexDirection: 'column', gap: 26 }}>
        <div>
          <Eyebrow c={C.violet}>Rapport · {String(r).replace('.', ',')} · {rn}</Eyebrow>
          <div style={{ marginTop: 14 }}>
            <Range value={ri} onChange={setRi} min={0} max={5} w={600} tone="violet" />
          </div>
        </div>
        <div>
          <Eyebrow c={C.violet}>Taille de base · {base} px</Eyebrow>
          <div style={{ marginTop: 14 }}>
            <Range value={base} onChange={setBase} min={14} max={20} w={600} tone="violet" />
          </div>
        </div>
        <Code title="Généré pour votre CSS" size={20}>
          {steps.map(([n, e]) => (
            <Fragment key={n}>
              --fs-{n === 'corps' ? 'body' : n === 'petit' ? 'small' : n}: <Jn>{(r ** e).toFixed(3).replace(/\.?0+$/, '')}rem</Jn>;{'\n'}
            </Fragment>
          ))}
        </Code>
      </div>
      <div style={{ position: 'absolute', left: 840, top: 290, width: 960, height: 640, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '20px 34px', overflow: 'hidden' }}>
        {steps.map(([n, e]) => {
          const px = base * r ** e;
          return (
            <div key={n} style={{ display: 'flex', alignItems: 'baseline', gap: 20, borderBottom: `1.5px solid ${C.rule}`, padding: '8px 0' }}>
              <span style={{ width: 120, flex: 'none', fontFamily: mono, fontSize: 18, color: C.muted }}>
                {n} · {Math.round(px)}
              </span>
              <span style={{ fontFamily: display, fontWeight: e > 0 ? 800 : 400, fontSize: px * 1.5, lineHeight: 1.12, color: C.ink, whiteSpace: 'nowrap', transition: `font-size 300ms ${EASE}` }}>{e > 0 ? 'Le Petit Prince' : 'Disponible à l’annexe Jaurès'}</span>
            </div>
          );
        })}
      </div>
    </>
  );
};

const M2_TypoScale: Page = () => (
  <Frame mod={2} kind="demo">
    <Title>Une échelle typographique, pas des tailles au hasard</Title>
    <Lede>Chaque niveau = le précédent × un rapport. Faites glisser : 6 tailles cohérentes, prêtes pour le code.</Lede>
    <TypeScale />
  </Frame>
);

// ─── Readability (interactive line length) ─────────────────────────────────
const Readable = () => {
  const [w, setW] = useState(620);
  const [lh, setLh] = useState(15);
  const cpl = Math.round(w / (24 * 0.52));
  const ok = cpl >= 45 && cpl <= 75;
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 1080, height: 600, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '28px 34px', overflow: 'hidden' }}>
        <p style={{ margin: 0, width: w, fontSize: 24, lineHeight: lh / 10, color: C.ink, transition: `width 200ms ${EASE}` }}>
          Meursault apprend la mort de sa mère par un télégramme. Il se rend à l’asile, veille le corps sans pleurer, boit un café au lait et fume une cigarette. Le lendemain, il retrouve Marie à la plage. Ce roman bref, publié en 1942, est l’un des plus empruntés de la médiathèque de Val-d’Orme.
        </p>
      </div>
      <div style={{ position: 'absolute', left: 1260, top: 290, width: 540, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <Eyebrow c={C.violet}>Largeur de colonne</Eyebrow>
          <div style={{ marginTop: 12 }}>
            <Range value={w} onChange={setW} min={300} max={1010} w={520} tone="violet" />
          </div>
          <div style={{ marginTop: 10, fontFamily: display, fontWeight: 800, fontSize: 40, color: ok ? C.green : C.coral }}>≈ {cpl} caractères / ligne</div>
        </div>
        <div>
          <Eyebrow c={C.violet}>Interligne · {String(lh / 10).replace('.', ',')}</Eyebrow>
          <div style={{ marginTop: 12 }}>
            <Range value={lh} onChange={setLh} min={10} max={22} w={520} tone="violet" />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 22, lineHeight: 1.4, color: C.ink }}>
          <Bullet tone="green" size={22}>45 à 75 caractères par ligne</Bullet>
          <Bullet tone="green" size={22}>Interligne de 1,4 à 1,6 pour le texte courant</Bullet>
          <Bullet tone="green" size={22}>16 px minimum pour le corps sur mobile</Bullet>
          <Bullet tone="green" size={22}>Aligné à gauche, jamais justifié à l’écran</Bullet>
        </div>
      </div>
    </>
  );
};

const M2_Readability: Page = () => (
  <Frame mod={2} kind="demo">
    <Title>La lisibilité se règle en CSS</Title>
    <Lede>Trop long, l’œil se perd au retour à la ligne ; trop court, la lecture hache. Essayez.</Lede>
    <Readable />
    <Code cls={A.fade} size={20} style={{ position: 'absolute', left: 120, top: 912, padding: '10px 20px', ...dl(400) }}>
      p {'{'} max-width: <Jn>65ch</Jn>; line-height: <Jn>1.5</Jn>; {'}'}
    </Code>
  </Frame>
);

// ─── Colour: roles, harmonies, 60-30-10 ─────────────────────────────────────
const Wheel = ({ marks }: { marks: number[] }) => (
  <svg width={260} height={260} viewBox="-130 -130 260 260">
    {Array.from({ length: 12 }, (_, i) => {
      const a0 = ((i * 30 - 105) * Math.PI) / 180;
      const a1 = (((i + 1) * 30 - 105) * Math.PI) / 180;
      const p = (a: number, r: number) => `${Math.cos(a) * r} ${Math.sin(a) * r}`;
      return <path key={i} d={`M ${p(a0, 60)} L ${p(a0, 120)} A 120 120 0 0 1 ${p(a1, 120)} L ${p(a1, 60)} A 60 60 0 0 0 ${p(a0, 60)}`} fill={`hsl(${i * 30} 70% 55%)`} />;
    })}
    {marks.map((h) => {
      const a = ((h - 90) * Math.PI) / 180;
      return <circle key={h} cx={Math.cos(a) * 90} cy={Math.sin(a) * 90} r={17} fill="none" stroke="#fff" strokeWidth={6} style={{ filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.4))' }} />;
    })}
  </svg>
);

const Harmony = ({ hues, light, note }: { hues: number[]; light?: boolean; note: string }) => (
  <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
    <Wheel marks={hues} />
    <div style={{ flex: 1 }}>
      <div style={{ display: 'flex', gap: 10 }}>
        {(light ? [25, 35, 48, 62, 78] : hues).map((v, i) => (
          <span key={i} style={{ width: 70, height: 70, borderRadius: 14, background: light ? `hsl(150 45% ${v}%)` : `hsl(${v} 62% 42%)` }} />
        ))}
      </div>
      <div style={{ marginTop: 16, fontSize: 21, lineHeight: 1.45, color: C.soft }}>{note}</div>
    </div>
  </div>
);

const M2_Color: Page = () => (
  <Frame mod={2}>
    <Title>La couleur : des rôles avant des goûts</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 220, width: 760, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 30px', ...dl(100) }}>
      <Eyebrow c={C.violet}>La palette de Bouquin, par rôle</Eyebrow>
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
        {[
          [TL.green, 'Primaire', 'Actions, marque'],
          [TL.sun, 'Secondaire', 'Accents, nouveautés'],
          [TL.ink, 'Texte', 'Titres et corps'],
          [TL.bg, 'Fond', 'Surfaces'],
          ['#2E7D32', 'Succès', 'Disponible'],
          ['#B3261E', 'Erreur', 'Échec, alerte'],
        ].map(([c, n, u]) => (
          <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ width: 54, height: 54, borderRadius: 12, background: c, boxShadow: `inset 0 0 0 1.5px ${C.rule}`, flex: 'none' }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 21, color: C.ink }}>{n}</div>
              <div style={{ fontSize: 18, color: C.muted }}>
                {u} · <span style={{ fontFamily: mono }}>{c}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 640, width: 760, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '22px 30px', ...dl(250) }}>
      <Eyebrow c={C.violet}>La règle 60 · 30 · 10</Eyebrow>
      <div style={{ marginTop: 14, display: 'flex', height: 64, borderRadius: 12, overflow: 'hidden' }}>
        <div className={A.grow} style={{ flex: 60, background: TL.bg, boxShadow: `inset 0 0 0 1.5px ${C.rule}`, ...dl(400) }} />
        <div className={A.grow} style={{ flex: 30, background: TL.ink, ...dl(550) }} />
        <div className={A.grow} style={{ flex: 10, background: TL.green, ...dl(700) }} />
      </div>
      <div style={{ marginTop: 10, fontSize: 20, color: C.soft }}>60 % dominante neutre · 30 % secondaire · 10 % d’accent pour l’action</div>
    </div>
    <Tabs initial="Complémentaire" cls={A.right} style={{ position: 'absolute', left: 940, top: 220, width: 860, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 30px', ...dl(300) }}>
      <Eyebrow c={C.violet}>Les harmonies du cercle chromatique</Eyebrow>
      <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
        {['Complémentaire', 'Analogue', 'Triadique', 'Monochrome'].map((t) => (
          <TabBtn key={t} id={t} tone="violet" />
        ))}
      </div>
      <div style={{ marginTop: 24 }}>
        <TabPane id="Complémentaire">
          <Harmony hues={[150, 330]} note="Opposées sur le cercle : contraste maximal. Une couleur domine, l’autre souligne une action rare." />
        </TabPane>
        <TabPane id="Analogue">
          <Harmony hues={[120, 150, 180]} note="Voisines : harmonie calme et naturelle. Prévoir un accent distinct pour les actions." />
        </TabPane>
        <TabPane id="Triadique">
          <Harmony hues={[150, 270, 30]} note="Trois teintes équidistantes : vivant, à doser (règle 60-30-10)." />
        </TabPane>
        <TabPane id="Monochrome">
          <Harmony hues={[150]} light note="Une seule teinte, plusieurs clartés : sobre, idéal pour les états (survol, actif, désactivé)." />
        </TabPane>
      </div>
      <div style={{ marginTop: 22, fontSize: 20, color: C.muted }}>Outils : la palette générée par votre design system, ou un générateur de palettes en ligne.</div>
    </Tabs>
  </Frame>
);

// ─── Contrast (interactive WCAG checker) ────────────────────────────────────
const hslRgb = (h: number, s: number, l: number) => {
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const kk = (n + h / 30) % 12;
    return l - a * Math.max(-1, Math.min(kk - 3, 9 - kk, 1));
  };
  return [f(0), f(8), f(4)].map((x) => Math.round(x * 255));
};
const relLum = ([r, g, bb]: number[]) => {
  const f = (c: number) => {
    const x = c / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(bb);
};

const ContrastLab = () => {
  const [l, setL] = useState(62);
  const rgb = hslRgb(220, 0.1, l / 100);
  const ratio = (1 + 0.05) / (relLum(rgb) + 0.05);
  const col = `rgb(${rgb.join(',')})`;
  const Badge = ({ ok, children }: { ok: boolean; children: ReactNode }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderRadius: 14, background: ok ? T.green.bg : T.coral.bg, color: ok ? T.green.fg : T.coral.fg, fontSize: 22, fontWeight: 600 }}>
      <Icon name={ok ? 'check' : 'x'} size={26} sw={3} /> {children}
    </div>
  );
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 980, height: 620, boxSizing: 'border-box', background: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '34px 40px' }}>
        <div style={{ fontSize: 18, color: col }}>Texte normal · 16 px</div>
        <div style={{ marginTop: 6, fontSize: 16 * 1.5, color: col, lineHeight: 1.5 }}>Retour prévu le jeudi 12 décembre. Vous pouvez prolonger une fois votre prêt.</div>
        <div style={{ marginTop: 34, fontSize: 18, color: col }}>Grand texte · 24 px</div>
        <div style={{ marginTop: 6, fontFamily: display, fontWeight: 800, fontSize: 24 * 1.5, color: col }}>Mes prêts en cours</div>
        <div style={{ marginTop: 40 }}>
          <Eyebrow c={C.violet}>Clarté du gris</Eyebrow>
          <div style={{ marginTop: 12 }}>
            <Range value={l} onChange={setL} min={0} max={85} w={900} tone="violet" />
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1160, top: 290, width: 640, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 96, lineHeight: 1, color: C.ink }}>
          {ratio.toFixed(1).replace('.', ',')}
          <span style={{ fontSize: 48, color: C.muted }}> : 1</span>
        </div>
        <div style={{ fontFamily: mono, fontSize: 20, color: C.muted }}>
          {col} sur #FFFFFF
        </div>
        <Badge ok={ratio >= 4.5}>AA texte normal · 4,5 : 1</Badge>
        <Badge ok={ratio >= 3}>AA grand texte et composants · 3 : 1</Badge>
        <Badge ok={ratio >= 7}>AAA texte normal · 7 : 1</Badge>
        <div style={{ fontSize: 19, lineHeight: 1.4, color: C.muted }}>Grand texte : 24 px, ou 18,66 px en gras (WCAG 2.2).</div>
      </div>
    </>
  );
};

const M2_Contrast: Page = () => (
  <Frame mod={2} kind="demo">
    <Title>Le contraste : une règle mesurable (WCAG 2.2)</Title>
    <Lede>Le gris clair « élégant » est le défaut d’accessibilité le plus répandu. Le calcul est automatique : vérifiez-le.</Lede>
    <ContrastLab />
  </Frame>
);

// ─── Never colour alone ─────────────────────────────────────────────────────
const ErrField = ({ good }: { good: boolean }) => (
  <div>
    <div style={{ fontSize: 21, fontWeight: 600, color: C.soft, marginBottom: 8 }}>Numéro de carte de lecteur</div>
    <div style={{ height: 54, borderRadius: 10, boxShadow: `inset 0 0 0 2.5px #D32F2F`, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 16px', fontSize: 22, color: C.ink, gap: 10 }}>
      {good ? <Icon name="alert" size={24} color="#D32F2F" /> : null}
      12 34 5
    </div>
    {good ? <div style={{ marginTop: 8, fontSize: 20, color: '#B3261E', fontWeight: 600 }}>Il manque 3 chiffres : le numéro en compte 8.</div> : null}
  </div>
);

const M2_ColorOnly: Page = () => {
  const [gray, setGray] = useState(false);
  return (
    <Frame mod={2} kind="demo">
      <Title>Jamais la couleur seule</Title>
      <Lede>Environ 8 % des hommes et 0,5 % des femmes perçoivent mal certaines couleurs (WCAG 1.4.1).</Lede>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 1100, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 30, filter: gray ? 'grayscale(1)' : 'none', transition: 'filter 500ms' }}>
        {[false, true].map((g) => (
          <div key={String(g)} className={A.in} style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '26px 30px', height: 300, boxSizing: 'border-box', ...dl(g ? 250 : 100) }}>
            <Eyebrow c={g ? T.green.fg : T.coral.fg} size={19}>
              {g ? 'Après · couleur + icône + texte' : 'Avant · une bordure rouge'}
            </Eyebrow>
            <div style={{ marginTop: 20 }}>
              <ErrField good={g} />
            </div>
          </div>
        ))}
      </div>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 640, ...dl(400) }}>
        <Toggle on={gray} onChange={setGray} label="Voir en niveaux de gris" tone="violet" />
      </div>
      <div style={{ position: 'absolute', left: 1300, top: 290, width: 500, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Card cls={A.right} tone="violet" icon="eye" title="Doubler le signal" style={dl(300)}>
          Une couleur, plus une icône, un texte, un soulignement ou un motif.
        </Card>
        <Card cls={A.right} tone="rasp" icon="chat" title="Dire quoi faire" style={dl(450)}>
          Le message explique comment corriger, à côté du champ, pas en haut de page.
        </Card>
      </div>
      <Callout cls={A.in} title="Côté code" tone="blue" icon="code" size={23} style={{ position: 'absolute', left: 120, top: 760, width: 1100, ...dl(600) }}>
        <code>aria-invalid="true"</code> et <code>aria-describedby</code> relient le message au champ : un lecteur d’écran l’annonce aussi.
      </Callout>
    </Frame>
  );
};

// ─── Critique: spot the faults ──────────────────────────────────────────────
const M2_Critique: Page = () => (
  <Frame mod={2} kind="exercice">
    <Title>Exercice · Critiquez cette carte</Title>
    <Lede w={900}>Six principes du module sont malmenés ici. Lesquels ? Annoncez-les : je révèle.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 330, width: 900, height: 520, boxSizing: 'border-box', background: '#fff', borderRadius: 6, boxShadow: SHADOW, padding: 34, ...dl(150) }}>
      <div style={{ display: 'flex', gap: 30 }}>
        <div style={{ marginTop: 26 }}>
          <Cover fid="ui" w={170} h={250} t="La Peste" c1="#4D6B8A" c2="#22344A" />
        </div>
        <div>
          <div style={{ fontFamily: '"Comic Sans MS", cursive', fontSize: 30, color: '#222' }}>La Peste</div>
          <div style={{ fontFamily: '"Times New Roman", serif', fontSize: 30, color: '#222', marginTop: 4 }}>Albert Camus</div>
          <div style={{ fontFamily: '"Courier New", monospace', fontSize: 19, color: '#C8C8C8', marginTop: 18, width: 520, lineHeight: 1.5 }}>Oran, années 1940. Une épidémie de peste frappe la ville, qui est mise en quarantaine.</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 20 }}>
            <span style={{ width: 22, height: 22, borderRadius: 99, background: '#E53935' }} />
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', right: 34, bottom: 34, fontFamily: 'Impact, sans-serif', fontSize: 26, padding: '10px 22px', background: '#E0E0E0', color: '#9E9E9E' }}>RÉSERVER</div>
    </div>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 880, width: 900, ...dl(500) }}>
      Vous annoncez le principe, puis j’ouvre la pastille correspondante
    </Hint>
    <HotspotBoard x={1070} y={330} w={730} cols={2} gap={12} title="Les six défauts" intro={<Hint>Cliquez les pastilles 1 à 6 sur la carte : chaque défaut s’explique ici, avec le principe en jeu.</Hint>}>
      <Hotspot n={1} x={330} y={402} title="Trop de polices" tag="Typographie">
        Quatre familles sur une carte : aucune cohérence. Deux au plus.
      </Hotspot>
      <Hotspot n={2} x={600} y={424} title="Pas de hiérarchie" tag="Hiérarchie visuelle">
        Le titre et l’auteur ont la même taille et la même graisse.
      </Hotspot>
      <Hotspot n={3} x={960} y={540} title="Contraste insuffisant" tag="Contraste">
        Gris très clair sur blanc : environ 1,7 : 1, loin des 4,5 : 1 exigés.
      </Hotspot>
      <Hotspot n={4} x={440} y={626} title="La couleur seule" tag="Couleur seule">
        Un point rouge : « indisponible » ? « nouveau » ? Il faut un texte.
      </Hotspot>
      <Hotspot n={5} x={830} y={790} title="L’action se perd" tag="Action principale">
        Le bouton principal est gris (il a l’air désactivé), loin du contenu, dans une police criarde.
      </Hotspot>
      <Hotspot n={6} x={180} y={380} title="Alignements cassés" tag="Gestalt · alignement">
        La couverture et le texte ne partent pas de la même ligne : la grille n’est pas respectée.
      </Hotspot>
    </HotspotBoard>
  </Frame>
);

// ─── QCM ────────────────────────────────────────────────────────────────────
const M2_Qcm1: Page = () => (
  <QcmPage
    mod={2}
    n={2}
    title="Proximité"
    q="Dans un formulaire, chaque libellé est à égale distance du champ au-dessus et du champ en dessous. Quel principe est malmené ?"
    explain="La proximité crée les groupes : un libellé doit être nettement plus proche de son champ que du champ voisin (espace interne < espace externe)."
  >
    <Opt ok why="Oui : à distance égale, l’œil ne sait pas à quel champ rattacher le libellé. Réduire l’espace libellé–champ, augmenter l’espace entre groupes.">La proximité</Opt>
    <Opt why="Piège ! La similarité concerne l’apparence (même style, même rôle). Ici les libellés se ressemblent très bien : c’est leur position qui pose problème.">La similarité</Opt>
    <Opt why="Piège ! La clôture, c’est compléter une forme incomplète. Aucun rapport avec l’espacement.">La clôture</Opt>
    <Opt why="Piège ! Figure et fond : ce qui se détache au premier plan (une modale). Le formulaire n’a pas ce problème.">Figure et fond</Opt>
  </QcmPage>
);

const M2_Qcm2: Page = () => (
  <QcmPage
    mod={2}
    n={3}
    title="Contraste"
    q="Un texte gris de 16 px sur fond blanc a un contraste de 3,2 : 1. Que dit le WCAG 2.2, niveau AA ?"
    explain="Texte normal : 4,5 : 1 minimum. Le seuil de 3 : 1 ne vaut que pour le grand texte (24 px, ou 18,66 px gras) et les composants graphiques. Un outil le calcule pour vous."
  >
    <Opt why="Piège ! 3 : 1 suffit pour le grand texte et les composants graphiques, pas pour le texte courant de 16 px.">Conforme : 3 : 1 suffit pour tout texte</Opt>
    <Opt why="Piège ! Le gras n’abaisse le seuil qu’à partir de 18,66 px (14 pt). À 16 px gras, il faut toujours 4,5 : 1.">Conforme s’il est en gras</Opt>
    <Opt why="Piège ! Une icône aide à ne pas dépendre de la couleur (critère 1.4.1), mais ne corrige pas un texte peu lisible (1.4.3).">Non conforme, sauf si l’on ajoute une icône</Opt>
    <Opt ok why="Oui : 4,5 : 1 pour le texte normal. Foncez le gris (environ #767676 sur blanc est la limite).">Non conforme : il faut 4,5 : 1 pour ce texte</Opt>
  </QcmPage>
);

const M2_Synth: Page = () => (
  <SynthPage
    mod={2}
    title="Module 2 · Ce qu’il faut retenir"
    poste={
      <>
        Passez l’écran principal de votre appli au contrôleur de contraste de votre navigateur (outils de développement → Accessibilité) et notez trois corrections possibles.
      </>
    }
  >
    <SynthRow n={1} tone="violet" d={100}>
      <strong>Gestalt</strong> : l’espacement, la similarité et les régions créent les groupes avant toute lecture.
    </SynthRow>
    <SynthRow n={2} tone="violet" d={220}>
      <strong>Hiérarchie</strong> : taille, graisse, contraste, espace et position disent quoi voir en premier.
    </SynthRow>
    <SynthRow n={3} tone="violet" d={340}>
      <strong>Typographie</strong> : deux familles au plus, une échelle, 45 à 75 caractères par ligne.
    </SynthRow>
    <SynthRow n={4} tone="violet" d={460}>
      <strong>Couleur</strong> : des rôles, 4,5 : 1 pour le texte, jamais la couleur seule.
    </SynthRow>
    <SynthRow n={5} tone="violet" d={580}>
      Tout cela devient des <strong>tokens</strong> : espacements, tailles, couleurs.
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M2_Section, M2_GestaltIntro, M2_Proximity, M2_Similarity, M2_MoreGestalt, M2_GestaltEx, M2_Hierarchy, M2_Reading, M2_Spacing, M2_HierEx, M2_TypoBasics, M2_TypoScale, M2_Readability, M2_Color, M2_Contrast, M2_ColorOnly, M2_Critique, M2_Qcm1, M2_Qcm2, M2_Synth];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 2 (10:45 – 12:30)

OBJECTIF — Annoncer un module dense mais très concret : des principes de perception, et leur traduction en CSS.

DIRE — « Pourquoi certaines interfaces se lisent sans effort et d'autres fatiguent ? Ce n'est pas une question de goût. Ce sont des règles de perception connues depuis un siècle, et la plupart se règlent avec un margin, une font-size ou une couleur. »

TRANSITION — « On commence par une expérience. »`,
  `⏱ 4 min · DÉMO

OBJECTIF — Faire vivre le principe fondateur de la Gestalt.

ANIMATION — Cliquez « Espacement égal » : « Que voyez-vous ? » (une grille). « Colonnes rapprochées » : « Et maintenant ? » (trois colonnes doubles). « Lignes rapprochées » : (des lignes). Écoutez une ou deux réponses à chaque fois.

DIRE — « Les mêmes 36 points. Je n'ai changé ni la couleur, ni la forme : seulement l'espacement. Et votre cerveau a fabriqué des groupes. C'est la Gestalt, la psychologie de la forme, née à Berlin dans les années 1920. »

LIEN DEV — « En CSS, c'est un gap ou un margin. Vous prenez des décisions de Gestalt à chaque fois que vous en écrivez un. »

TRANSITION — « Le premier principe : la proximité. »`,
  `⏱ 5 min

OBJECTIF — Montrer la proximité sur un cas fréquent dans le code : les formulaires, et en tirer une règle chiffrée.

SIMULATION — Le formulaire démarre en « Avant » : 28 px partout, groupes ambigus.
1. Bouton « Après » (8 / 40) : chaque libellé colle à son champ, les cadres pointillés verts montrent les trois paires perçues.
2. Bouton « Piège » (36 / 12) : les cadres deviennent rouges et regroupent un champ avec le libellé suivant. « Voilà comment on remplit le mauvais champ. »
3. Faites glisser les deux curseurs à la demande : le verdict et le CSS à droite suivent en direct.

DIRE — « Personne ne lit les espacements : on les perçoit. Le cerveau groupe avant de lire. »

LA RÈGLE — Espace interne < espace externe, idéalement deux fois moins. En CSS : 8 px entre le libellé et le champ, 40 px entre deux champs (selon votre échelle).

QUESTION — « Dans votre code, qui décide de ces valeurs ? » (souvent : personne, un composant de formulaire par défaut).

TRANSITION — « Deuxième principe : la similarité. »`,
  `⏱ 4 min

OBJECTIF — Montrer que l'apparence code le rôle, et que l'exception attire l'œil.

DIRE — « À gauche, quatre actions, quatre styles. Qu'est-ce qui est cliquable ? Lequel est important ? Et l'action la plus visible… c'est l'annulation. »

« À droite : un bouton principal unique, des secondaires qui se ressemblent, une action risquée distincte mais discrète. »

LIEN DEV — « Vous ne stylez pas les boutons un par un : vous créez des variantes — primary, secondary, danger. C'est la similarité, codée. »

TRANSITION — « Quatre autres principes, plus rapidement. »`,
  `⏱ 4 min

OBJECTIF — Compléter la boîte à outils Gestalt.

DIRE — Pour chaque carte, un exemple dans une appli connue :
• Région commune : les cartes, les panneaux, les sections avec un fond.
• Continuité : le carrousel dont la dernière carte est coupée (une invitation à faire défiler) ; l'alignement que l'œil suit.
• Clôture : les icônes simplifiées, le logo fait de formes incomplètes.
• Figure et fond : la modale sur fond assombri.

BONUS — « Lois de l'UX » : Fitts (plus une cible est grande et proche, plus elle est rapide à atteindre), Hick (plus de choix = décision plus lente), Jakob (les gens préfèrent que votre site marche comme ceux qu'ils connaissent). Site lawsofux.com, lien en fin de formation.

TRANSITION — « À vous de les reconnaître dans Bouquin. »`,
  `⏱ 5 min · EXERCICE (cartes à retourner)

OBJECTIF — Reconnaître les principes dans une interface réelle.

ANIMATION — Lisez chaque carte. Demandez un vote à voix haute (« Quel principe ? Un mot. »), écoutez deux réponses, puis retournez la carte (clic).

RÉPONSES —
1. Région commune.
2. Continuité.
3. Similarité (et isolement de l'onglet actif).
4. Figure et fond.

À SOULIGNER — Plusieurs principes jouent souvent ensemble ; accueillez toute réponse argumentée.

TRANSITION — « Passons à la hiérarchie visuelle. »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Montrer les six leviers de la hiérarchie et leur effet immédiat.

ANIMATION — Laissez d'abord « Sans hiérarchie » : « Qu'est-ce que vous lisez en premier ? » (rien de particulier). Basculez : « Et maintenant ? » (le titre, puis la disponibilité, puis le bouton).

DIRE — Les six leviers : taille, graisse, couleur et contraste, espace, position, regroupement. « On en combine deux ou trois, pas les six à la fois : si tout est important, rien ne l'est. »

LE TEST DU PLISSEMENT D'YEUX — « Plissez les yeux devant votre écran : ce qui reste visible est ce qu'on verra en premier. » Faites-le faire maintenant sur la carte de droite.

TRANSITION — « Et dans quel ordre l'œil parcourt-il un écran ? »`,
  `⏱ 5 min

OBJECTIF — Présenter les schémas de balayage (F, Z) et montrer que la hiérarchie raccourcit le chemin du regard.

SIMULATION —
1. « Liste de résultats », « Avec hiérarchie », bouton « Lancer le regard » : 5 fixations, en F, jusqu'à la pastille « Disponible ».
2. « Sans hiérarchie », relancez : 10 fixations, le regard erre, il faut tout lire. « Même contenu, deux fois plus d'effort. »
3. « Page d'accueil » : le Z (logo, menu, diagonale, bouton). Comparez avec et sans hiérarchie : sans fond coloré, le bouton « Créer mon compte » se perd.
4. Option : « Carte de chaleur » pour l'image classique des études d'oculométrie.

DIRE — « Le F a été mis en évidence par les études d'oculométrie du Nielsen Norman Group sur les pages denses. Ce sont des comportements par défaut, quand rien ne guide. Une bonne hiérarchie (titres, gras, couleur, espace) donne un autre chemin au regard. »

À PRÉCISER — Les parcours et les durées de la simulation sont illustratifs (environ 0,3 s par fixation), pas des mesures.

TRANSITION — « L'espace, justement : comment le choisir ? »`,
  `⏱ 5 min

OBJECTIF — Donner un système d'espacement directement codable.

DIRE — « On ne choisit pas 13 px, puis 17, puis 22. On choisit dans une échelle : 4, 8, 16, 24, 32, 48, 64. La grille de 8 est la plus répandue : Material Design et beaucoup de design systems l'utilisent. »

SIMULATION — La carte du milieu démarre « Au pixel près », mesures affichées (comme les cotes rouges de Figma) : 13, 19, 3, 11, 21 en rouge, et un texte décalé de 3 px. Cliquez « Échelle de 8 » : la carte se réorganise, toutes les cotes passent au vert (24, 16, 4, 8, 24). « Laquelle paraît la plus nette ? Et laquelle un collègue peut-il reproduire sans vous demander ? » Masquez les mesures pour comparer à l'œil nu.

« Et une grille de colonnes : 4 colonnes sur mobile avec 16 px de marges et de gouttières, 12 sur ordinateur. »

LIEN DEV — Les tokens d'espacement à droite : « Dans Figma, ce seront des variables numériques ; dans votre code, des custom properties ou le thème de Tailwind. Même nom des deux côtés. »

TRANSITION — « Exercice : ordonner une fiche. »`,
  `⏱ 6 min · EXERCICE (classement)

OBJECTIF — Appliquer la hiérarchie à un écran du fil rouge (préparation de l'atelier 1).

ANIMATION — « Dites-moi dans quel ordre l'œil doit voir ces cinq éléments. » Faites placer par deux ou trois participants (par prénom), déplacez les étiquettes dans les cases 1 à 5. En cas de désaccord, laissez argumenter. Puis → beat 1 : une proposition.

DIRE — « Le titre et la couverture d'abord : "suis-je sur le bon livre ?". La disponibilité ensuite : c'est la vraie question du lecteur. Puis l'action. D'autres ordres se défendent — par exemple le bouton avant la disponibilité. L'important est d'en avoir un, assumé, et de le traduire en tailles, graisses et couleurs. »

TRANSITION — « Les tailles, justement : la typographie. »`,
  `⏱ 4 min

OBJECTIF — Donner le vocabulaire et les règles de choix typographiques.

DIRE — Anatomie : ligne de base, hauteur d'x, ascendantes, descendantes. « La hauteur d'x compte beaucoup à l'écran : plus elle est grande, plus le texte reste lisible en petit. »

Les quatre familles : sans empattement (interfaces), avec empattement (éditorial, d'où les titres de livres de Bouquin), mono (code, chiffres), display (titres).

RÈGLES — Deux familles au plus. Police système = aucun téléchargement. Police web : font-display: swap pour ne pas bloquer l'affichage.

À NUANCER — « 95 % du contenu est du texte » : formule d'Oliver Reichenstein (2006), à prendre comme un ordre de grandeur, pas une mesure.

TRANSITION — « Comment choisir les tailles ? »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Montrer qu'une échelle typographique se calcule et s'exporte.

ANIMATION — Faites glisser le rapport de 1,125 à 1,618 : « Avec 1,125, les niveaux se confondent ; avec 1,618, le h1 devient énorme. Pour une appli, 1,2 à 1,25 ; pour un site éditorial, 1,333 et plus. » Changez la taille de base (16 → 18).

LIEN DEV — Le bloc « Généré pour votre CSS » : des rem prêts à copier. « Dans Figma, ce seront des styles de texte ; dans le code, des tokens. »

TRANSITION — « Taille ne suffit pas : la lisibilité dépend aussi de la longueur des lignes. »`,
  `⏱ 4 min · DÉMO

OBJECTIF — Rendre tangibles les règles de lisibilité.

ANIMATION — Élargissez la colonne au maximum : « Lisez la première phrase… et retrouvez le début de la ligne suivante. » Puis réduisez à 300 : « Ça hache. » Revenez autour de 60 caractères. Jouez sur l'interligne (1,0 puis 1,5).

DIRE — Les quatre règles : 45 à 75 caractères, interligne 1,4 à 1,6, 16 px minimum sur mobile, aligné à gauche. « En CSS : max-width: 65ch. L'unité ch existe pour ça. »

TRANSITION — « Passons aux couleurs. »`,
  `⏱ 5 min

OBJECTIF — Aborder la couleur par les rôles, puis par les harmonies.

DIRE — « Une palette d'interface, ce n'est pas "les couleurs qu'on aime", ce sont des rôles : primaire pour l'action et la marque, secondaire pour les accents, texte, fond, et les couleurs sémantiques — succès, erreur, alerte, information. »

60-30-10 — « 60 % de dominante neutre, 30 % de secondaire, 10 % d'accent. Si tout est vert, le bouton vert ne se voit plus. »

HARMONIES — Cliquez les quatre onglets : complémentaire, analogue, triadique, monochrome. « Pour les états d'un bouton (survol, actif, désactivé), on travaille en monochrome : la même teinte, plusieurs clartés. »

TRANSITION — « Une palette doit aussi être lisible : le contraste. »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Montrer que le contraste se mesure et fixer les seuils WCAG.

ANIMATION — Partez de la valeur affichée (environ 3 : 1, le gris « élégant »). Faites glisser vers le foncé jusqu'à ce que « AA texte normal » passe au vert. Puis vers le clair : tout passe au rouge.

DIRE — « Les WCAG 2.2, la référence internationale, reprise par le RGAA en France et par la norme européenne EN 301 549 : 4,5 : 1 pour le texte normal, 3 : 1 pour le grand texte et les composants (bordure d'un champ, icône), 7 : 1 pour le niveau AAA. »

OUTILS — Les outils de développement du navigateur affichent le ratio au survol d'un texte ; dans Figma, des plugins de contraste. « Vous n'avez pas à deviner. »

TRANSITION — « Et même avec un bon contraste, la couleur ne doit jamais porter seule une information. »`,
  `⏱ 4 min · DÉMO

OBJECTIF — Faire comprendre le critère 1.4.1 par l'expérience.

ANIMATION — Montrez les deux champs, puis activez « Voir en niveaux de gris » : à gauche, plus rien n'indique l'erreur. À droite, l'icône et le texte restent.

DIRE — « Environ 8 % des hommes et 0,5 % des femmes ont une vision des couleurs atypique, le plus souvent rouge-vert. Plus les écrans au soleil, les impressions en noir et blanc… On double toujours le signal. »

LIEN DEV — aria-invalid et aria-describedby : le lecteur d'écran annonce l'erreur et son message.

TRANSITION — « À vous : critiquez une carte. »`,
  `⏱ 7 min · EXERCICE (repérage)

OBJECTIF — Mobiliser tous les principes du module sur un cas.

ANIMATION — « Six principes sont malmenés. Annoncez-les. » Pour chaque bonne réponse, ouvrez la pastille correspondante : la carte du défaut s'affiche à droite avec le principe en jeu (typographie, hiérarchie, contraste…). Les explications s'affichent dans le panneau à côté de l'interface, jamais dessus ; elles s'accumulent. Écoutez plusieurs participants (par prénom).

LES SIX —
1. Trop de polices (quatre familles).
2. Pas de hiérarchie titre / auteur.
3. Contraste du résumé (environ 1,7 : 1).
4. Couleur seule (le point rouge).
5. Action principale grise, éloignée, police criarde.
6. Alignements cassés (couverture décalée).

TRANSITION — « Deux questions pour vérifier. »`,
  `⏱ 2 min · QCM

ANIMATION — Vote à voix haute, cliquez la réponse majoritaire, puis les pièges. → beat 1, → beat 2.

RÉPONSE — A, la proximité.

TRANSITION — « Une question sur le contraste. »`,
  `⏱ 2 min · QCM

RÉPONSE — D. Texte normal : 4,5 : 1. Les pièges : 3 : 1 ne vaut que pour le grand texte (24 px ou 18,66 px gras) et les composants ; l'icône relève d'un autre critère (1.4.1).

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les cinq points. « Le cinquième est le pont avec le code : tout ce qu'on a vu devient des tokens, des noms partagés entre Figma et votre CSS. On le fera concrètement cet après-midi et au module 7. »

À VOTRE POSTE — Le contrôle de contraste dans les outils de développement.

TRANSITION — « Bon appétit. À 13 h 30 : les outils de design, et on ouvre Figma. »`,
];
// @@NOTES-END
