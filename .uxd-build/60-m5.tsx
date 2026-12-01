// ═══ Module 5 · Prototypage (9:15–10:45) ═══════════════════════════════════

const M5_Section: Page = () => (
  <Section n={5} title="Prototypage" sub="Rendre vos wireframes cliquables : tester un parcours avant d’écrire une ligne de code." dur="1 h 30">
    <SecItem n={1}>Pourquoi et quoi prototyper</SecItem>
    <SecItem n={2}>Du wireframe à la maquette</SecItem>
    <SecItem n={3}>Interactions, transitions, superpositions</SecItem>
    <SecItem n={4}>Votre prototype cliquable de Bouquin</SecItem>
  </Section>
);

// ─── Why prototype ──────────────────────────────────────────────────────────
const M5_Why: Page = () => (
  <Frame mod={5} beats={1}>
    <Title>Pourquoi prototyper ?</Title>
    <Lede>Plus on avance, plus un changement coûte cher. Le prototype permet de se tromper là où c’est encore bon marché.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 290, width: 1040, height: 560, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, ...dl(100) }}>
      <svg width={1040} height={560} viewBox="0 0 1040 560">
        <line x1={90} y1={470} x2={990} y2={470} stroke={C.faint} strokeWidth={3} />
        <line x1={90} y1={470} x2={90} y2={50} stroke={C.faint} strokeWidth={3} />
        <text x={540} y={520} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-body)', fontSize: 20, fill: C.muted }}>
          avancement du projet →
        </text>
        <text x={56} y={260} textAnchor="middle" transform="rotate(-90 56 260)" style={{ fontFamily: 'var(--osd-font-body)', fontSize: 20, fill: C.muted }}>
          coût d’un changement →
        </text>
        <path d="M100 450 C 420 440, 640 400, 760 300 S 920 90, 970 70" fill="none" stroke={C.rasp} strokeWidth={6} pathLength={1} className={A.draw} style={dl(300)} />
        {[
          [160, 448, 'Esquisse'],
          [330, 440, 'Wireframe'],
          [520, 420, 'Prototype'],
          [760, 300, 'Code'],
          [950, 80, 'Production'],
        ].map(([x, y, t], i) => (
          <g key={t as string}>
            <circle cx={x as number} cy={y as number} r={11} fill={i < 3 ? C.green : C.coral} className={A.dot} style={{ transformBox: 'fill-box', transformOrigin: 'center', ...dl(900 + i * 150) }} />
            <text x={x as number} y={(y as number) - 22} textAnchor={i === 4 ? 'end' : 'middle'} style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 21, fill: C.ink }}>
              {t as string}
            </text>
          </g>
        ))}
      </svg>
    </div>
    <div className={b.on(1)} style={{ position: 'absolute', left: 1220, top: 290, width: 580, boxSizing: 'border-box', background: G.rasp, color: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '32px 36px' }}>
      <Icon name="target" size={52} color="#fff" />
      <div style={{ marginTop: 16, fontFamily: display, fontWeight: 800, fontSize: 34, lineHeight: 1.15 }}>Un prototype répond à une question</div>
      <div style={{ marginTop: 14, fontSize: 23, lineHeight: 1.5 }}>« Claire comprend-elle où récupérer son livre ? » « Yanis réserve-t-il en moins de 30 secondes ? » Sans question, on fabrique une démo, pas un prototype.</div>
    </div>
  </Frame>
);

// ─── Types of prototypes ────────────────────────────────────────────────────
const M5_Types: Page = () => (
  <Frame mod={5} beats={4}>
    <Title>Quel prototype, pour quelle question ?</Title>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 220, width: 1680, ...dl(100) }}
      cols="300px 1fr 1fr 240px"
      size={22}
      hi={1}
      head={['Prototype', 'Ce qu’il permet de tester', 'Limites', 'Effort']}
      rows={[
        ['Papier', 'Le parcours, le vocabulaire, l’ordre des étapes', 'Il faut un « humain-ordinateur » qui change les feuilles', '★☆☆☆'],
        ['Wireframes cliquables', 'La navigation, la compréhension des écrans', 'Pas l’esthétique ni la confiance', '★★☆☆'],
        ['Haute fidélité', 'Le détail : libellés, états, micro-interactions, désirabilité', 'On s’y attache ; les testeurs commentent la couleur', '★★★☆'],
        ['Codé (HTML, React)', 'Les vraies données, la performance, l’accessibilité', 'Plus long ; tentation de le livrer tel quel', '★★★★'],
      ]}
    />
    <Callout cls={A.fade} title="Aujourd’hui" tone="rasp" icon="pointer" size={24} style={{ position: 'absolute', left: 120, top: 780, width: 1680, ...dl(400) }}>
      Des wireframes cliquables, avec une touche de style : assez pour tester le parcours de Bouquin cet après-midi.
    </Callout>
  </Frame>
);

// ─── From wireframe to UI ───────────────────────────────────────────────────
const M5_WfToUi: Page = () => {
  const [ui, setUi] = useState(false);
  return (
    <Frame mod={5} kind="demo">
      <Title>Du wireframe à la maquette</Title>
      <Lede w={980}>Même structure ; on ajoute les tokens : couleurs, typographie, rayons, images, états.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 1250, top: 150, ...dl(150) }}>
        <Phone s={1}>
          <div style={{ position: 'absolute', inset: 0, opacity: ui ? 0 : 1, transition: 'opacity 500ms' }}>
            <ScreenBook fid="wf" />
          </div>
          <div style={{ position: 'absolute', inset: 0, opacity: ui ? 1 : 0, transition: 'opacity 500ms' }}>
            <ScreenBook fid="ui" />
          </div>
        </Phone>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 300, width: 1020, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className={A.in} style={dl(200)}>
          <Toggle on={ui} onChange={setUi} label={ui ? 'Maquette (tokens appliqués)' : 'Wireframe'} tone="rasp" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 18, marginTop: 10 }}>
          {(
            [
              ['palette', 'Couleurs', 'primaire vert bouquin, statut « disponible »'],
              ['type', 'Typographie', 'serif pour les titres de livres, sans pour l’interface'],
              ['frame', 'Rayons et ombres', '12 px partout, une seule ombre douce'],
              ['image', 'Images', 'les vraies couvertures, même en prototype'],
              ['component', 'Composants', 'bouton, puce de statut, barre d’onglets'],
              ['check', 'États', 'désactivé, sélectionné, chargement'],
            ] as [IconName, string, string][]
          ).map(([ic, t, s], i) => (
            <div key={t} className={A.left} style={{ display: 'flex', gap: 16, alignItems: 'center', background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '16px 18px', ...dl(300 + i * 90) }}>
              <IconTile name={ic} tone="rasp" size={52} />
              <div>
                <div style={{ fontFamily: display, fontWeight: 800, fontSize: 22, color: C.ink }}>{t}</div>
                <div style={{ fontSize: 19, color: C.soft }}>{s}</div>
              </div>
            </div>
          ))}
        </div>
        <Callout cls={A.in} title="Astuce" tone="yellow" size={22} style={dl(900)}>
          Dupliquez la page des wireframes avant d’habiller : vous gardez la version grise pour discuter de la structure.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Design systems & UI kits ───────────────────────────────────────────────
const M5_DesignSystem: Page = () => (
  <Frame mod={5}>
    <Title>Ne réinventez pas le bouton</Title>
    <Lede>Un design system : des composants, des tokens et des règles d’usage, partagés entre design et code.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="blue" icon="grid" title="Des systèmes publics" style={{ height: 330, ...dl(100) }}>
        Material Design 3 (Google), Human Interface Guidelines (Apple), Système de design de l’État (DSFR)… Avec leurs kits Figma et leurs bibliothèques de code.
      </Card>
      <Card cls={A.in} tone="violet" icon="component" title="Les composants de base" style={{ height: 330, ...dl(220) }}>
        Bouton, champ, case, liste, carte, barre de navigation, panneau, message. Chacun avec tous ses états.
      </Card>
      <Card cls={A.in} tone="rasp" icon="book" title="La documentation" style={{ height: 330, ...dl(340) }}>
        Quand utiliser quoi : « un seul bouton principal par écran », « un message d’erreur sous le champ ». C’est elle qui fait la cohérence.
      </Card>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 680, width: 1680, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 22, ...dl(500) }}>
      <Eyebrow c={C.muted} size={18}>
        États d’un champ
      </Eyebrow>
      {[
        ['Défaut', C.rule, C.ink, ''],
        ['Focus', TL.green, C.ink, '0 0 0 4px rgba(31,122,90,.2)'],
        ['Erreur', '#D32F2F', C.ink, ''],
        ['Désactivé', C.rule, C.faint, ''],
      ].map(([t, bd, fg, sh]) => (
        <div key={t} style={{ flex: 1 }}>
          <div style={{ fontSize: 17, color: C.muted, marginBottom: 6 }}>{t}</div>
          <div style={{ height: 50, borderRadius: 10, boxShadow: `inset 0 0 0 2px ${bd}${sh ? `, ${sh}` : ''}`, background: t === 'Désactivé' ? C.panel : '#fff', display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 20, color: fg }}>
            camus
          </div>
        </div>
      ))}
    </div>
  </Frame>
);

// ─── Anatomy of an interaction ──────────────────────────────────────────────
// Interaction builder: the four settings of a Figma interaction, played live
// on the phone, with the equivalent code.
type ITrig = 'click' | 'hover' | 'delay';
type IAct = 'overlay' | 'nav' | 'back';
type IAnim = 'instant' | 'dissolve' | 'slide' | 'smart';
type ICurve = 'linear' | 'out' | 'spring';
const I_CURVE: Record<ICurve, string> = { linear: 'linear', out: 'cubic-bezier(0, 0, 0.2, 1)', spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)' };
const I_DEST: Record<IAct, string> = { overlay: 'Choix du retrait (panneau)', nav: 'Confirmation', back: 'Écran précédent : Résultats' };

const IxRow = ({ n, label, tone, children }: { n: number; label: string; tone: Tone; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '48px 150px 1fr', alignItems: 'center', gap: 12 }}>
    <Num n={n} tone={tone} size={36} />
    <span style={{ fontFamily: display, fontWeight: 800, fontSize: 21, color: C.ink }}>{label}</span>
    <div>{children}</div>
  </div>
);

const IxSheet = () => (
  <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, borderRadius: '24px 24px 0 0', background: '#fff', padding: '14px 20px 26px' }}>
    <div style={{ width: 44, height: 5, borderRadius: 3, background: '#D5DBD8', margin: '0 auto 14px' }} />
    <div style={{ fontSize: 19, fontWeight: 700, color: TL.ink }}>Où voulez-vous le récupérer ?</div>
    {[
      ['Médiathèque centrale', '12 place du Marché · ouverte jusqu’à 19 h'],
      ['Annexe Jaurès', '3 avenue Jaurès · la plus proche de chez vous'],
    ].map(([n, s], i) => (
      <div key={n} style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 14, boxShadow: `inset 0 0 0 ${i ? 2.5 : 1.5}px ${i ? TL.green : TL.line}` }}>
        <span style={{ width: 20, height: 20, borderRadius: 99, boxSizing: 'border-box', border: `${i ? 6 : 2}px solid ${i ? TL.green : '#B7C0BC'}` }} />
        <div>
          <div style={{ fontSize: 15.5, fontWeight: 700, color: TL.ink }}>{n}</div>
          <div style={{ fontSize: 13, color: TL.soft }}>{s}</div>
        </div>
      </div>
    ))}
  </div>
);

const IxLab = () => {
  const [trig, setTrig] = useState<ITrig>('click');
  const [act, setAct] = useState<IAct>('overlay');
  const [anim, setAnim] = useState<IAnim>('slide');
  const [dur, setDur] = useState(300);
  const [curve, setCurve] = useState<ICurve>('out');
  const [phase, setPhase] = useState<'idle' | 'trigger' | 'pre' | 'run'>('idle');
  const timers = useRef<number[]>([]);
  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);
  const later = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, ms));
  const reset = () => {
    clear();
    setPhase('idle');
  };
  const play = () => {
    clear();
    setPhase('idle');
    later(60, () => setPhase('trigger'));
    const wait = trig === 'delay' ? 900 : trig === 'hover' ? 700 : 420;
    later(60 + wait, () => setPhase('pre'));
    later(60 + wait + 40, () => setPhase('run'));
  };
  const change = <V,>(f: (v: V) => void) => (v: V) => {
    f(v);
    reset();
  };
  const d = anim === 'instant' ? 0 : dur;
  const trans = `${d}ms ${I_CURVE[curve]}`;
  const shown = phase === 'pre' || phase === 'run';
  const end = phase === 'run';
  // destination layer transform
  const from = anim === 'slide' ? (act === 'overlay' ? 'translateY(100%)' : act === 'nav' ? 'translateX(100%)' : 'translateX(-100%)') : anim === 'smart' ? 'scale(0.92)' : 'none';
  const op0 = anim === 'dissolve' || anim === 'smart' ? 0 : 1;
  const layer: CSSProperties = { position: 'absolute', inset: 0, transform: end ? 'none' : from, opacity: end ? 1 : op0, transition: end ? `transform ${trans}, opacity ${trans}` : 'none' };
  const verdict: [Tone, string] =
    trig === 'hover'
      ? ['coral', 'Au survol, sur un téléphone ? Le survol n’existe pas sur écran tactile.']
      : trig === 'delay'
        ? ['yellow', 'Après un délai : pour un écran de chargement, jamais pour une action de l’utilisateur.']
        : anim === 'instant'
          ? ['yellow', 'Instantané : efficace, mais aucune continuité : d’où vient ce qui apparaît ?']
          : dur < 150
            ? ['yellow', `${dur} ms : trop brusque, l’œil ne suit pas le mouvement.`]
            : dur <= 500
              ? curve === 'linear'
                ? ['yellow', `${dur} ms, mais linéaire : mécanique. Préférez une sortie douce.`]
                : ['green', `${dur} ms : ${dur <= 300 ? 'idéal pour un retour d’action' : 'idéal pour un changement d’écran'}${curve === 'spring' ? ' (ressort : ludique, à doser)' : ''}.`]
              : ['coral', `${dur} ms : trop lent, l’utilisateur attend l’interface.`];
  const evt = trig === 'click' ? 'click' : 'pointerenter';
  const call = act === 'overlay' ? 'sheet.showModal();' : act === 'nav' ? "router.navigate('/confirmation');" : 'history.back();';
  const prop = anim === 'dissolve' ? 'opacity' : anim === 'instant' ? 'none' : anim === 'smart' ? 'transform, opacity' : 'transform';
  return (
    <>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 270, width: 960, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: 14, ...dl(100) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 19, fontWeight: 700, color: '#333' }}>
          <AppTile id="figma" size={26} /> Prototype · bouton « Réserver ce livre » → interaction
        </div>
        <IxRow n={1} label="Déclencheur" tone="blue">
          <Seg options={[['click', 'Au clic'], ['hover', 'Au survol'], ['delay', 'Après délai']] as const} value={trig} onChange={change(setTrig)} tone="blue" size={17} />
        </IxRow>
        <IxRow n={2} label="Action" tone="violet">
          <Seg options={[['overlay', 'Superposition'], ['nav', 'Naviguer vers'], ['back', 'Retour']] as const} value={act} onChange={change(setAct)} tone="violet" size={17} />
        </IxRow>
        <IxRow n={3} label="Destination" tone="teal">
          <span style={{ fontSize: 20, fontWeight: 600, color: T.teal.fg }}>{I_DEST[act]}</span>
        </IxRow>
        <IxRow n={4} label="Animation" tone="rasp">
          <Seg options={[['instant', 'Instantané'], ['dissolve', 'Fondu'], ['slide', 'Glisser'], ['smart', 'Smart animate']] as const} value={anim} onChange={change(setAnim)} tone="rasp" size={17} />
        </IxRow>
        <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr', alignItems: 'center', gap: 12, opacity: anim === 'instant' ? 0.4 : 1, transition: 'opacity 250ms' }}>
          <span style={{ fontSize: 19, color: C.soft, textAlign: 'right' }}>
            Durée <strong style={{ fontFamily: mono, color: C.ink }}>{dur} ms</strong>
          </span>
          <Range value={dur} onChange={change(setDur)} min={50} max={1500} step={50} w={680} tone="rasp" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr', alignItems: 'center', gap: 12, opacity: anim === 'instant' ? 0.4 : 1 }}>
          <span style={{ fontSize: 19, color: C.soft, textAlign: 'right' }}>Courbe</span>
          <Seg options={[['linear', 'Linéaire'], ['out', 'Sortie douce'], ['spring', 'Ressort']] as const} value={curve} onChange={change(setCurve)} tone="rasp" size={17} />
        </div>
        <div key={verdict[1]} className={A.fade} style={{ padding: '10px 16px', borderRadius: 12, background: T[verdict[0]].bg, fontSize: 19, lineHeight: 1.4, color: T[verdict[0]].fg, fontWeight: 600 }}>
          {verdict[1]}
        </div>
      </div>
      <Code cls={A.in} title="Côté code" size={18} style={{ position: 'absolute', left: 120, top: 776, width: 960, boxSizing: 'border-box', ...dl(300) }}>
        {trig === 'delay' ? (
          <>
            <Jk>setTimeout</Jk>(() =&gt; {'{'}
          </>
        ) : (
          <>
            button.<Jk>addEventListener</Jk>(<Js>'{evt}'</Js>, () =&gt; {'{'}
          </>
        )}
        {'  '}
        {call}
        {trig === 'delay' ? ' }, 800);' : ' });'}
        {'\n'}
        <Jc>{anim === 'instant' ? '/* pas de transition */' : `/* transition: ${prop} ${dur}ms ${I_CURVE[curve]}; */`}</Jc>
      </Code>
      <div className={A.right} style={{ position: 'absolute', left: 1150, top: 240, ...dl(200) }}>
        <Phone s={0.92}>
          <ScreenBook fid="ui" />
          {/* trigger visuals */}
          {phase === 'trigger' && trig === 'click' ? <div className={k('ix-tap')} style={{ position: 'absolute', left: 180, top: 586, width: 40, height: 40, marginLeft: -20, marginTop: -20, borderRadius: 99, background: 'rgba(255,255,255,.7)', zIndex: 25 }} /> : null}
          {phase === 'trigger' && trig === 'hover' ? (
            <div className={k('ix-hover')} style={{ position: 'absolute', left: 200, top: 590, zIndex: 25 }}>
              <Icon name="cursor" size={34} color={TL.ink} />
            </div>
          ) : null}
          {phase === 'trigger' && trig === 'delay' ? (
            <div style={{ position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', zIndex: 25 }}>
              <span style={{ padding: '6px 14px', borderRadius: 99, background: TL.ink, color: '#fff', fontWeight: 700, fontSize: 15 }}>⏱ après 800 ms…</span>
            </div>
          ) : null}
          {/* destination */}
          {shown && act === 'overlay' ? (
            <>
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,30,25,.45)', zIndex: 20, opacity: end ? 1 : 0, transition: end ? `opacity ${anim === 'instant' ? 0 : dur}ms ease` : 'none' }} />
              <div style={{ ...layer, zIndex: 21 }}>
                <IxSheet />
              </div>
            </>
          ) : null}
          {shown && act === 'nav' ? (
            <div style={{ ...layer, zIndex: 21, background: TL.bg }}>
              <ScreenDone fid="ui" />
            </div>
          ) : null}
          {shown && act === 'back' ? (
            <div style={{ ...layer, zIndex: 21, background: '#fff' }}>
              <ScreenResults fid="ui" />
            </div>
          ) : null}
        </Phone>
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1530, top: 300, width: 270, display: 'flex', flexDirection: 'column', gap: 14, ...dl(300) }}>
        <Btn icon="play" size={22} onClick={play}>
          Jouer
        </Btn>
        <Btn icon="reset" ghost size={20} onClick={reset}>
          Revenir
        </Btn>
        <div style={{ marginTop: 6, fontSize: 18, lineHeight: 1.45, color: C.muted }}>Changez un réglage, puis rejouez : comparez 100, 300 et 1 500 ms.</div>
      </div>
    </>
  );
};

CSS.push(`
@keyframes ${P}-ix-tap{0%{transform:scale(.3);opacity:.9}100%{transform:scale(3.2);opacity:0}}
.${P}-ix-tap{animation:${P}-ix-tap 420ms ease-out forwards}
@keyframes ${P}-ix-hover{0%{transform:translate(120px,160px)}100%{transform:translate(0,0)}}
.${P}-ix-hover{animation:${P}-ix-hover 600ms ${EASE} forwards}
`);

const M5_Anatomy: Page = () => (
  <Frame mod={5}>
    <Title>Anatomie d’une interaction dans Figma</Title>
    <Lede>Onglet « Prototype » : une flèche d’un élément vers une destination, puis quatre réglages. Essayez-les.</Lede>
    <IxLab />
  </Frame>
);

// ─── Live prototype demo ────────────────────────────────────────────────────
const ProtoDemo = () => {
  const [scr, setScr] = useState('home');
  const [hot, setHot] = useState(false);
  const steps: [string, string][] = [
    ['home', 'Accueil'],
    ['results', 'Résultats'],
    ['book', 'Fiche du livre'],
    ['pickup', 'Choix du retrait'],
    ['done', 'Confirmation'],
  ];
  const nav = (to: string) => setScr(to);
  return (
    <>
      <div style={{ position: 'absolute', left: 1240, top: 150 }}>
        <Phone s={1}>
          <div key={scr} className={A.fade} style={{ position: 'absolute', inset: 0, animationDuration: '300ms' } as CSSProperties}>
            {scr === 'home' ? <ScreenHome fid="ui" nav={nav} hot={hot} /> : null}
            {scr === 'results' ? <ScreenResults fid="ui" nav={nav} hot={hot} /> : null}
            {scr === 'book' ? <ScreenBook fid="ui" nav={nav} hot={hot} /> : null}
            {scr === 'pickup' ? <ScreenBook fid="ui" nav={nav} hot={hot} sheet /> : null}
            {scr === 'done' ? <ScreenDone fid="ui" nav={nav} hot={hot} /> : null}
          </div>
        </Phone>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 300, width: 1000, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {steps.map(([id, t], i) => {
          const on = id === scr;
          return (
            <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '14px 20px', borderRadius: 16, background: on ? T.rasp.bg : C.card, boxShadow: on ? `inset 0 0 0 2.5px ${C.rasp}` : SHADOW_SM, transition: 'all 300ms' }}>
              <Num n={i + 1} tone={on ? 'rasp' : 'grey'} size={40} />
              <span style={{ fontSize: 25, fontWeight: on ? 700 : 500, color: C.ink }}>{t}</span>
              {on ? (
                <span style={{ marginLeft: 'auto' }}>
                  <Tag tone="rasp" size={18}>
                    vous êtes ici
                  </Tag>
                </span>
              ) : null}
            </div>
          );
        })}
        <div style={{ display: 'flex', alignItems: 'center', gap: 26, marginTop: 14 }}>
          <Toggle on={hot} onChange={setHot} label="Montrer les zones cliquables" tone="blue" size={23} />
          <Btn icon="reset" ghost tone="grey" size={20} onClick={() => setScr('home')}>
            Recommencer
          </Btn>
        </div>
      </div>
    </>
  );
};

const M5_Demo: Page = () => (
  <Frame mod={5} kind="demo">
    <Title>Démo · Le prototype de Bouquin</Title>
    <Lede w={1040}>Cliquez dans le téléphone : recherche, résultat, Réserver, Annexe Jaurès… comme un vrai lecteur.</Lede>
    <ProtoDemo />
  </Frame>
);

// ─── Transitions & smart animate ────────────────────────────────────────────
const EASINGS: [string, string][] = [
  ['Linéaire', 'linear'],
  ['Sortie douce', 'cubic-bezier(0, 0, 0.2, 1)'],
  ['Entrée-sortie', 'cubic-bezier(0.4, 0, 0.2, 1)'],
  ['Ressort', EASE_BACK],
];

const AnimLab = () => {
  const [ms, setMs] = useState(300);
  const [ei, setEi] = useState(1);
  const [side, setSide] = useState(false);
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, height: 260, borderRadius: 'var(--osd-radius)', background: C.panel, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 50, left: side ? 1280 : 60, width: 330, height: 160, boxSizing: 'border-box', borderRadius: 18, background: '#fff', boxShadow: SHADOW, display: 'flex', gap: 16, padding: 18, transition: `left ${ms}ms ${EASINGS[ei][1]}` }}>
          <Cover fid="ui" w={84} h={124} t="Noces" c1="#C76B8E" c2="#7A2E4E" />
          <div>
            <div style={{ fontFamily: '"Georgia", serif', fontWeight: 700, fontSize: 24, color: TL.ink }}>Noces</div>
            <div style={{ fontSize: 17, color: TL.soft }}>Albert Camus</div>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 600, width: 1000, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <Btn icon="play" tone="rasp" size={22} onClick={() => setSide((v) => !v)}>
            Rejouer
          </Btn>
          <div style={{ display: 'flex', gap: 8 }}>
            {EASINGS.map(([t], i) => (
              <Btn key={t} size={19} ghost={ei !== i} tone="blue" onClick={() => setEi(i)}>
                {t}
              </Btn>
            ))}
          </div>
        </div>
        <div>
          <Eyebrow c={C.rasp}>Durée · {ms} ms</Eyebrow>
          <div style={{ marginTop: 10 }}>
            <Range value={ms} onChange={setMs} min={100} max={1500} step={50} w={940} tone="rasp" />
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1180, top: 600, width: 620, display: 'flex', flexDirection: 'column', gap: 12, fontSize: 22, lineHeight: 1.4, color: C.ink }}>
        <Bullet size={22} tone="rasp">150 à 300 ms pour un retour d’action</Bullet>
        <Bullet size={22} tone="rasp">300 à 500 ms pour un changement d’écran</Bullet>
        <Bullet size={22} tone="rasp">Sortie douce pour ce qui arrive</Bullet>
        <Bullet size={22} tone="rasp">
          Respecter <code>prefers-reduced-motion</code>
        </Bullet>
      </div>
    </>
  );
};

const M5_Animate: Page = () => (
  <Frame mod={5} kind="demo">
    <Title>Transitions et « smart animate »</Title>
    <Lede>Une animation explique un changement : d’où vient l’élément, où il va. Trop lente, elle agace ; trop rapide, on ne la voit pas.</Lede>
    <AnimLab />
    <Callout cls={A.fade} title="Smart animate" tone="blue" icon="sparkles" size={22} style={{ position: 'absolute', left: 120, top: 830, width: 1680, ...dl(400) }}>
      Figma anime les calques qui portent <strong>le même nom</strong> dans les deux frames : position, taille, couleur, opacité.
    </Callout>
  </Frame>
);

// ─── Overlays, scroll, interactive components, variables ────────────────────
const M5_Overlays: Page = () => (
  <Frame mod={5}>
    <Title>Au-delà des liens : quatre techniques utiles</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 26 }}>
      <Card cls={A.in} tone="rasp" icon="layers" title="Superpositions" style={{ height: 290, ...dl(100) }}>
        Ouvrir une frame par-dessus l’écran : panneau du bas (le choix du retrait), menu, fenêtre modale. Position, fond assombri, fermeture au clic extérieur.
      </Card>
      <Card cls={A.in} tone="blue" icon="arrow" title="Défilement et éléments fixes" style={{ height: 290, ...dl(220) }}>
        Défilement vertical ou horizontal (le carrousel des nouveautés) ; la barre d’onglets reste fixe (« position : fixe » à l’écran).
      </Card>
      <Card cls={A.in} tone="violet" icon="component" title="Composants interactifs" style={{ height: 290, ...dl(340) }}>
        Les interactions entre variantes d’un composant (case cochée ↔ non cochée, cœur vide ↔ plein) : définies une fois, actives sur toutes les instances.
      </Card>
      <Card cls={A.in} tone="teal" icon="gear" title="Variables et conditions" style={{ height: 290, ...dl(460) }}>
        Un compteur de réservations, une option mémorisée : « Définir la variable », « Si… sinon ». C’est un useState, dans le prototype.
      </Card>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 880, ...dl(700) }}>
      Certaines fonctions avancées dépendent de l’offre : vérifié en novembre 2026.
    </Verified>
  </Frame>
);

// ─── Share & test on mobile ─────────────────────────────────────────────────
const M5_Share: Page = () => (
  <Frame mod={5}>
    <Title>Présenter, partager, tester sur téléphone</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1000, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <SynthRow n={1} tone="rasp" d={100}>
        <strong>▶ Présenter</strong> : le prototype s’ouvre dans un onglet, depuis le point de départ.
      </SynthRow>
      <SynthRow n={2} tone="rasp" d={220}>
        <strong>Partager</strong> → lien du prototype, en lecture seule : c’est lui qu’on envoie à un testeur.
      </SynthRow>
      <SynthRow n={3} tone="rasp" d={340}>
        <strong>Appli Figma mobile</strong> : le prototype en plein écran, au pouce, comme une vraie appli.
      </SynthRow>
      <SynthRow n={4} tone="rasp" d={460}>
        <strong>Commentaires</strong> épinglés sur l’écran : les retours restent au bon endroit.
      </SynthRow>
      <SynthRow n={5} tone="rasp" d={580}>
        Un clic hors zone fait <strong>clignoter les zones cliquables</strong> : pratique pour vous, à désactiver pour un test.
      </SynthRow>
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1240, top: 170, ...dl(300) }}>
      <Phone s={0.98}>
        <ScreenHome fid="ui" hot nav={() => undefined} />
      </Phone>
    </div>
  </Frame>
);

// ─── Guided exercise: make your wireframes clickable ────────────────────────
const M5_Ex: Page = () => (
  <AtelierPage
    mod={5}
    n="Exercice guidé"
    kind="exercice"
    title="Rendre vos wireframes cliquables"
    objective="Transformer vos écrans d’hier en un prototype qui déroule le parcours principal, testable sur téléphone."
    deliver="Une page « Prototype v1 » : vos écrans légèrement habillés, reliés de l’accueil à la confirmation, avec retour et panneau de retrait."
    minutes={35}
    timerId="m5-prototype"
    tools="Figma (votre brouillon) · l’appli Figma sur téléphone (optionnel)"
    crit={
      <>
        <CheckItem id="pv" size={21}>Le parcours complet se joue en ▶</CheckItem>
        <CheckItem id="rt" size={21}>Le retour fonctionne partout</CheckItem>
        <CheckItem id="ov" size={21}>Le retrait s’ouvre en superposition</CheckItem>
      </>
    }
  >
    <Do n={1}>Dupliquez la page de l’atelier 1 → « Prototype v1 ». Ajoutez 2 ou 3 variables : couleur primaire, texte, rayon.</Do>
    <Do n={2}>Onglet Prototype : point de départ sur « Accueil ».</Do>
    <Do n={3}>Reliez Accueil → Résultats → Fiche (au clic, glisser vers la gauche).</Do>
    <Do n={4}>Flèche de retour : action « Retour ». Bouton « Réserver » : ouvrir « Choix du retrait » en superposition, en bas.</Do>
    <Do n={5}>Choix d’un lieu → Confirmation ; « Retour à l’accueil » → Accueil. Testez en ▶, puis sur téléphone.</Do>
    <Bonus>Reliez aussi la variante « Fiche · indisponible » : « Rejoindre la liste d’attente » → une confirmation adaptée.</Bonus>
  </AtelierPage>
);

// ─── Pitfalls ───────────────────────────────────────────────────────────────
const M5_Pitfalls: Page = () => (
  <Frame mod={5} beats={5}>
    <Title>Cinq pièges du prototype</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 22 }}>
      {(
        [
          ['route', 'Le chemin heureux seul', 'Pas d’erreur, pas d’indisponible : le test ne trouvera rien.'],
          ['palette', 'Trop beau, trop tôt', 'Les testeurs commentent les couleurs au lieu du parcours.'],
          ['link', 'Des liens morts', 'Un clic sans effet : le testeur pense avoir échoué.'],
          ['doc', 'Du faux texte', '« Lorem ipsum » ne se comprend pas ; les vrais contenus, si.'],
          ['heart', 'S’attacher', 'Un prototype est jetable : on le jette quand il a répondu.'],
        ] as [IconName, string, string][]
      ).map(([ic, t, s], i) => (
        <div key={t} className={b.on(i + 1)} style={{ height: 470, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${C.coral}`, padding: '28px 24px' }}>
          <IconTile name={ic} tone="coral" size={68} />
          <div style={{ marginTop: 20, fontFamily: display, fontWeight: 800, fontSize: 26, lineHeight: 1.15, color: C.ink }}>{t}</div>
          <div style={{ marginTop: 12, fontSize: 21, lineHeight: 1.45, color: C.soft }}>{s}</div>
        </div>
      ))}
    </div>
    <Callout cls={A.fade} title="Pour les développeurs" tone="blue" icon="code" size={23} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(300) }}>
      Un prototype n’est pas une spécification complète : il manque toujours des états. Posez la question avant de coder.
    </Callout>
  </Frame>
);

const M5_Qcm: Page = () => (
  <QcmPage
    mod={5}
    n={5}
    title="Smart animate"
    q="Vous voulez que la couverture du livre grandisse de façon fluide entre l’écran des résultats et la fiche. Que faut-il pour que « smart animate » fonctionne ?"
    explain="Smart animate rapproche les calques de même nom (et de même hiérarchie) entre deux frames, puis anime leurs différences : position, taille, opacité, couleur."
  >
    <Opt why="Piège ! Les frames peuvent avoir la même taille ou non : ce n’est pas ce que regarde smart animate.">Que les deux frames aient exactement la même taille</Opt>
    <Opt why="Piège ! La superposition est une autre action ; smart animate s’applique aussi à une navigation classique.">Ouvrir la fiche en superposition</Opt>
    <Opt ok why="Oui : le calque « Couverture » doit porter le même nom dans les deux frames. Figma anime alors ses changements de taille et de position.">Que le calque de la couverture porte le même nom dans les deux frames</Opt>
    <Opt why="Piège ! Les variables servent à mémoriser un état ; smart animate n’en a pas besoin.">Créer une variable pour la taille de la couverture</Opt>
  </QcmPage>
);

const M5_Synth: Page = () => (
  <SynthPage mod={5} title="Module 5 · Ce qu’il faut retenir" poste={<>Avant votre prochaine fonctionnalité, prototypez le parcours en 30 minutes et faites-le essayer à un collègue. Notez où il hésite.</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Un prototype <strong>répond à une question</strong> ; on choisit sa fidélité en conséquence.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={220}>
      Une interaction : <strong>déclencheur, action, destination, animation</strong>.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={340}>
      Animations <strong>courtes et utiles</strong>, et le mouvement réduit respecté.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={460}>
      Prévoir les <strong>chemins alternatifs</strong> et éviter les liens morts.
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M5_Section, M5_Why, M5_Types, M5_WfToUi, M5_DesignSystem, M5_Anatomy, M5_Demo, M5_Animate, M5_Overlays, M5_Share, M5_Ex, M5_Pitfalls, M5_Qcm, M5_Synth];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 5 (9:15 – 10:45)

OBJECTIF — Annoncer le module : passer des wireframes à un prototype testable.

DIRE — « Vos wireframes d'hier sont des images. Dans une heure et demie, ce sera une appli qu'on peut cliquer, sur ordinateur et sur téléphone — sans une ligne de code. »

TRANSITION — « D'abord : pourquoi prototyper ? »`,
  `⏱ 3 min

OBJECTIF — Justifier le prototypage par le coût du changement.

ANIMATION — La courbe se dessine ; → beat 1 : la carte « Un prototype répond à une question ».

DIRE — « Plus on avance, plus changer coûte cher : sur un wireframe, on déplace un rectangle ; en production, c'est un ticket, une revue, un déploiement. Le prototype, c'est l'endroit où se tromper coûte encore peu. »

« Mais un prototype n'est pas une démo : il répond à une question. "Claire comprend-elle où récupérer son livre ?" Sans question, vous ne saurez pas quoi observer. »

TRANSITION — « Selon la question, quel prototype ? »`,
  `⏱ 4 min

OBJECTIF — Choisir la fidélité selon la question.

ANIMATION — Une ligne par clic (→ beat 1 à → beat 4).

DIRE — Commentez chaque ligne avec un exemple : papier (un parcours d'inscription testé en 10 minutes), wireframes cliquables (notre cas), haute fidélité (tester la confiance avant un paiement), codé (tester avec les vraies données ou la performance).

À SOULIGNER — « Le prototype codé est tentant pour un développeur. Attention : on a ensuite envie de le livrer tel quel, sans les tests, l'accessibilité, la sécurité. »

TRANSITION — « Concrètement, comment passe-t-on du gris à la couleur ? »`,
  `⏱ 4 min · DÉMO

OBJECTIF — Montrer que la maquette = wireframe + tokens.

ANIMATION — Basculez Wireframe ↔ Maquette plusieurs fois. Commentez les six tuiles.

DIRE — « La structure ne bouge pas : c'est le même écran. On ajoute les couleurs, la typographie, les rayons, les images, les composants et leurs états. Et tout ça, ce sont des variables et des composants dans Figma — des tokens et des composants dans votre code. »

ASTUCE — Dupliquer la page avant d'habiller.

TRANSITION — « Et on n'invente pas tout : on s'appuie sur un design system. »`,
  `⏱ 4 min

OBJECTIF — Présenter la notion de design system et l'importance des états.

DIRE — « Material 3, les Human Interface Guidelines d'Apple, le Système de design de l'État en France : des systèmes publics, avec kits Figma et bibliothèques de code. En entreprise, souvent un design system maison. »

LES ÉTATS — Montrez la rangée du bas : défaut, focus, erreur, désactivé. « Le focus est le plus souvent oublié, et c'est celui dont dépendent les utilisateurs du clavier. »

TRANSITION — « Comment rend-on tout ça cliquable ? »`,
  `⏱ 6 min

OBJECTIF — Donner la grammaire d'une interaction et faire sentir l'effet de chaque réglage.

DIRE — « Dans l'onglet Prototype, on tire une flèche d'un élément vers une frame. Puis quatre réglages : le déclencheur, l'action, la destination, l'animation. »

SIMULATION — Le bouton « Réserver ce livre » est la source ; « Jouer » rejoue l'interaction sur le téléphone, « Revenir » remet la fiche.
1. Réglage par défaut (au clic, superposition, glisser, 300 ms, sortie douce) : Jouer. Le panneau de retrait monte du bas.
2. Durée à 1 500 ms, Jouer : « interminable ». Puis 100 ms : « brutal ». Revenez à 300.
3. Courbe « Linéaire » puis « Ressort » : comparez la sensation.
4. Action « Naviguer vers » (glisse depuis la droite), puis « Retour » (depuis la gauche).
5. Déclencheur « Au survol » : le verdict rappelle que le survol n'existe pas sur écran tactile. « Après délai » : réservé aux écrans de chargement.
Le bandeau « Côté code » suit chaque réglage.

LIEN DEV — « C'est un addEventListener et un router.navigate, avec une transition CSS. »

TRANSITION — « Voyons un prototype complet. »`,
  `⏱ 6 min · DÉMO

OBJECTIF — Faire vivre un prototype complet du fil rouge.

ANIMATION — Jouez le parcours : touchez la recherche → résultats → L'Étranger → Réserver → Annexe Jaurès → confirmation → retour à l'accueil. Puis activez « Montrer les zones cliquables » : « Voilà ce que vous allez relier tout à l'heure. Remarquez : seuls certains éléments sont cliquables. Un testeur qui touche ailleurs ne se passe rien : c'est un lien mort, il faut le savoir. »

QUESTION — « Qu'est-ce qui manque à ce prototype pour un vrai test ? » (le cas indisponible, la liste d'attente, l'erreur, le profil).

À DIRE — C'est un prototype, pas l'appli : la démo est codée pour la formation, le vôtre sera dans Figma.

TRANSITION — « Les animations entre les écrans. »`,
  `⏱ 4 min · DÉMO

OBJECTIF — Donner des repères de durée et de courbe.

ANIMATION — « Rejouer » plusieurs fois : à 300 ms en sortie douce (agréable), à 1 500 ms (interminable), à 100 ms en linéaire (brutal), en ressort (ludique, à doser).

DIRE — « 150 à 300 ms pour un retour d'action, 300 à 500 pour un changement d'écran. Une sortie douce pour ce qui arrive. Et respectez prefers-reduced-motion : certaines personnes ont des nausées avec les animations. »

SMART ANIMATE — Calques de même nom dans les deux frames.

TRANSITION — « Quatre techniques de plus. »`,
  `⏱ 4 min

OBJECTIF — Présenter superpositions, défilement, composants interactifs, variables.

DIRE — Une phrase par carte, en reliant à Bouquin : le panneau de retrait (superposition), le carrousel et la barre d'onglets fixe (défilement), le cœur « Ajouter à mes envies » (composant interactif), un compteur de réservations (variables).

LIEN DEV — « Les variables et conditions, c'est un useState dans le prototype. Pratique, mais ne cherchez pas à coder toute l'appli dans Figma. »

À VÉRIFIER — Les fonctions avancées selon l'offre.

TRANSITION — « Comment montrer votre prototype ? »`,
  `⏱ 3 min

OBJECTIF — Savoir présenter et partager un prototype pour un test.

DIRE — Les cinq points. Insistez sur le lien de prototype en lecture seule (« c'est lui qu'on envoie au testeur ») et sur l'appli mobile (« un test sur téléphone est beaucoup plus réaliste »).

À DÉSACTIVER POUR UN TEST — Le clignotement des zones cliquables (option du mode présentation) : il donne la réponse au testeur.

TRANSITION — « À vous : 35 minutes. »`,
  `⏱ 35 min · EXERCICE GUIDÉ (individuel)

OBJECTIF — Chacun a un prototype jouable avant le module 6 et l'atelier 2.

ANIMATION — Lancez le minuteur. Montrez l'étape 2 et une première liaison en partage d'écran (3 minutes), puis coupez. Points d'étape à 12 et 25 minutes : « Où en êtes-vous : étape 3, 4, 5 ? » Quelqu'un est bloqué → partage d'écran 2 minutes.

PIÈGES FRÉQUENTS —
• Lier le texte du bouton au lieu du bouton entier : la zone cliquable devient minuscule.
• Superposition : régler la position « En bas » et cocher « Fermer au clic extérieur ».
• Le retour : action « Retour » plutôt qu'un lien vers l'écran précédent (sinon l'historique s'emmêle).
• Les wireframes d'hier incomplets : reliez ce qui existe, l'important est le parcours.

BONUS — La variante indisponible.

TRANSITION — « Avant les tests : cinq pièges. »`,
  `⏱ 3 min

OBJECTIF — Prévenir les erreurs classiques avant les tests.

ANIMATION — Un piège par clic (→ beat 1 à → beat 5).

DIRE — Commentez chaque carte. Insistez sur « S'attacher » : « Un prototype est jetable. Il a servi quand il a répondu à sa question. »

TRANSITION — « Une question. »`,
  `⏱ 2 min · QCM

RÉPONSE — C : même nom de calque dans les deux frames.

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points. « Gardez votre prototype ouvert : cet après-midi, on le teste et on l'améliore. »

TRANSITION — « Pause de 15 minutes. Ensuite : comment tester avec de vrais utilisateurs. »`,
];
// @@NOTES-END
