// ═══ Fil rouge « Bouquin » — shared mock-ups (used by every module) ═══════════
// Bouquin = the (fictional) app of the Val-d'Orme public library: search a book,
// reserve it, pick it up at the central library or the Jaurès branch.
// Each screen exists in two fidelities: `wf` (grey wireframe) and UI (hi-fi).
// `nav` makes elements clickable (prototype demo); `hot` shows Figma-like hotspots.
const TL = { green: '#1F7A5A', greenSoft: '#E4F2EA', sun: '#F2B53A', ink: '#1E2A26', soft: '#5B6B64', line: '#E3E8E5', bg: '#F7F6F1' };
type Fid = 'wf' | 'ui';
type NavFn = (to: string) => void;
const WF = { ink: '#9AA1AA', fill: '#E6E8EC', soft: '#C9CED6', bg: '#FFFFFF' };

// Device frame. The screen is designed at 360 × 760 and scaled by `s`.
const Phone = ({ s = 1, children, cls, style }: { s?: number; children: ReactNode; cls?: string; style?: CSSProperties }) => (
  <div className={cls} style={{ width: 384 * s, height: 784 * s, flex: 'none', ...style }}>
    <div
      style={{
        width: 384,
        height: 784,
        transform: `scale(${s})`,
        transformOrigin: 'top left',
        boxSizing: 'border-box',
        borderRadius: 52,
        background: '#1E2228',
        padding: 12,
        boxShadow: '0 40px 80px -40px rgba(30,20,40,.65), inset 0 0 0 2px #3A3F48',
      }}
    >
      <div style={{ position: 'relative', width: 360, height: 760, borderRadius: 42, overflow: 'hidden', background: '#fff' }}>
        {children}
        <div style={{ position: 'absolute', left: 130, top: 10, width: 100, height: 26, borderRadius: 20, background: '#1E2228', zIndex: 30 }} />
      </div>
    </div>
  </div>
);

// Grey placeholders.
const WfLine = ({ w, h = 12, c = WF.fill, style }: { w: number | string; h?: number; c?: string; style?: CSSProperties }) => (
  <div style={{ width: w, height: h, borderRadius: h / 2, background: c, flex: 'none', ...style }} />
);
const WfImg = ({ w, h, r = 10, style }: { w: number; h: number; r?: number; style?: CSSProperties }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ flex: 'none', display: 'block', ...style }}>
    <rect x={1} y={1} width={w - 2} height={h - 2} rx={r} fill={WF.bg} stroke={WF.soft} strokeWidth={2} />
    <path d={`M${r / 2 + 2} ${r / 2 + 2} L${w - r / 2 - 2} ${h - r / 2 - 2} M${w - r / 2 - 2} ${r / 2 + 2} L${r / 2 + 2} ${h - r / 2 - 2}`} stroke={WF.soft} strokeWidth={2} />
  </svg>
);

// Clickable wrapper for the prototype demo.
const Hot = ({ to, nav, hot, children, style }: { to?: string; nav?: NavFn; hot?: boolean; children: ReactNode; style?: CSSProperties }) =>
  nav && to ? (
    <div
      role="button"
      data-osd-interactive
      onClick={(e) => {
        e.stopPropagation();
        nav(to);
      }}
      style={{ cursor: 'pointer', borderRadius: 12, boxShadow: hot ? '0 0 0 3px rgba(24,160,251,.85), inset 0 0 0 999px rgba(24,160,251,.16)' : 'none', ...style }}
    >
      {children}
    </div>
  ) : (
    <div style={style}>{children}</div>
  );

const TlStatus = ({ fid }: { fid: Fid }) => (
  <div style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', fontSize: 14, fontWeight: 600, color: fid === 'wf' ? WF.ink : TL.ink }}>
    <span>9:41</span>
    <span style={{ letterSpacing: 2 }}>●●● ▮</span>
  </div>
);

const TlTabs = ({ fid, cur, nav, hot }: { fid: Fid; cur: string; nav?: NavFn; hot?: boolean }) => {
  const items: [string, IconName, string][] = [
    ['home', 'store', 'Accueil'],
    ['results', 'search', 'Rechercher'],
    ['loans', 'book', 'Mes prêts'],
    ['me', 'user', 'Profil'],
  ];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 78, borderTop: `1.5px solid ${fid === 'wf' ? WF.fill : TL.line}`, background: '#fff', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', paddingTop: 8 }}>
      {items.map(([id, ic, lb]) => {
        const on = id === cur;
        const col = fid === 'wf' ? (on ? WF.ink : WF.soft) : on ? TL.green : '#8C9993';
        return (
          <Hot key={id} to={id === 'home' || id === 'results' ? id : undefined} nav={nav} hot={hot && (id === 'home' || id === 'results')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            <Icon name={ic} size={24} color={col} />
            <span style={{ fontSize: 11.5, fontWeight: on ? 700 : 500, color: col }}>{lb}</span>
          </Hot>
        );
      })}
    </div>
  );
};

// Book cover (hi-fi) or crossed box (wireframe).
const Cover = ({ fid, w, h, t, c1, c2 }: { fid: Fid; w: number; h: number; t: string; c1: string; c2: string }) =>
  fid === 'wf' ? (
    <WfImg w={w} h={h} r={6} />
  ) : (
    <div style={{ width: w, height: h, flex: 'none', borderRadius: 6, background: `linear-gradient(160deg, ${c1}, ${c2})`, boxShadow: '0 8px 16px -10px rgba(0,0,0,.6)', display: 'flex', alignItems: 'flex-end', padding: 6, boxSizing: 'border-box' }}>
      <span style={{ fontFamily: '"Georgia", serif', fontSize: Math.max(8, Math.round(w / 7)), lineHeight: 1.05, color: '#fff', fontWeight: 700 }}>{t}</span>
    </div>
  );

const BOOKS = [
  { t: 'L’Étranger', a: 'Albert Camus', y: '1942', ok: true, c1: '#E9A23B', c2: '#B5551E' },
  { t: 'La Peste', a: 'Albert Camus', y: '1947', ok: false, c1: '#4D6B8A', c2: '#22344A' },
  { t: 'Le Premier Homme', a: 'Albert Camus', y: '1994', ok: true, c1: '#7C9A5E', c2: '#3E5A2C' },
  { t: 'Noces', a: 'Albert Camus', y: '1939', ok: true, c1: '#C76B8E', c2: '#7A2E4E' },
];

const Search = ({ fid, q, nav, hot }: { fid: Fid; q?: string; nav?: NavFn; hot?: boolean }) => (
  <Hot to="results" nav={nav} hot={hot} style={{ margin: '0 20px' }}>
    <div style={{ height: 48, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', background: fid === 'wf' ? '#fff' : '#fff', boxShadow: `inset 0 0 0 ${fid === 'wf' ? 2 : 1.5}px ${fid === 'wf' ? WF.soft : TL.line}` }}>
      <Icon name="search" size={20} color={fid === 'wf' ? WF.ink : TL.soft} />
      {q ? <span style={{ fontSize: 16, color: fid === 'wf' ? WF.ink : TL.ink }}>{q}</span> : fid === 'wf' ? <WfLine w={170} h={10} /> : <span style={{ fontSize: 15, color: '#8C9993' }}>Titre, auteur, sujet…</span>}
    </div>
  </Hot>
);

const ScreenHome = ({ fid, nav, hot }: { fid: Fid; nav?: NavFn; hot?: boolean }) => (
  <div style={{ position: 'absolute', inset: 0, background: fid === 'wf' ? WF.bg : TL.bg, fontFamily: body }}>
    <TlStatus fid={fid} />
    <div style={{ padding: '14px 20px 12px' }}>
      {fid === 'wf' ? (
        <>
          <WfLine w={120} h={10} />
          <WfLine w={210} h={20} style={{ marginTop: 10 }} c={WF.soft} />
        </>
      ) : (
        <>
          <div style={{ fontSize: 14, color: TL.soft }}>Médiathèque de Val-d’Orme</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: TL.ink, marginTop: 2 }}>Bonjour Claire</div>
        </>
      )}
    </div>
    <Search fid={fid} nav={nav} hot={hot} />
    <div style={{ margin: '18px 20px 0', borderRadius: 16, padding: 16, background: fid === 'wf' ? '#fff' : TL.green, boxShadow: fid === 'wf' ? `inset 0 0 0 2px ${WF.soft}` : 'none', color: '#fff' }}>
      {fid === 'wf' ? (
        <>
          <WfLine w={90} h={10} />
          <WfLine w={220} h={16} style={{ marginTop: 10 }} c={WF.soft} />
          <WfLine w={150} h={10} style={{ marginTop: 10 }} />
        </>
      ) : (
        <>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, opacity: 0.85 }}>MES PRÊTS</div>
          <div style={{ fontSize: 19, fontWeight: 700, marginTop: 4 }}>2 livres en cours</div>
          <div style={{ fontSize: 14, marginTop: 4, opacity: 0.9 }}>Prochain retour : jeudi 12 décembre</div>
        </>
      )}
    </div>
    <div style={{ margin: '22px 20px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      {fid === 'wf' ? <WfLine w={110} h={14} c={WF.soft} /> : <span style={{ fontSize: 18, fontWeight: 700, color: TL.ink }}>Nouveautés</span>}
      {fid === 'wf' ? <WfLine w={60} h={10} /> : <span style={{ fontSize: 14, fontWeight: 600, color: TL.green }}>Tout voir</span>}
    </div>
    <div style={{ display: 'flex', gap: 12, paddingLeft: 20 }}>
      {BOOKS.map((bk) => (
        <div key={bk.t} style={{ width: 96, flex: 'none' }}>
          <Cover fid={fid} w={96} h={140} t={bk.t} c1={bk.c1} c2={bk.c2} />
          {fid === 'wf' ? <WfLine w={80} h={9} style={{ marginTop: 8 }} /> : <div style={{ fontSize: 13, fontWeight: 600, color: TL.ink, marginTop: 6 }}>{bk.t}</div>}
        </div>
      ))}
    </div>
    <TlTabs fid={fid} cur="home" nav={nav} hot={hot} />
  </div>
);

const ResultRow = ({ fid, bk, nav, hot, to }: { fid: Fid; bk: (typeof BOOKS)[number]; nav?: NavFn; hot?: boolean; to?: string }) => (
  <Hot to={to} nav={nav} hot={hot && !!to} style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '10px 20px' }}>
    <Cover fid={fid} w={58} h={84} t={bk.t} c1={bk.c1} c2={bk.c2} />
    <div style={{ flex: 1 }}>
      {fid === 'wf' ? (
        <>
          <WfLine w={150} h={14} c={WF.soft} />
          <WfLine w={100} h={10} style={{ marginTop: 8 }} />
          <WfLine w={80} h={18} style={{ marginTop: 8 }} />
        </>
      ) : (
        <>
          <div style={{ fontSize: 17, fontWeight: 700, color: TL.ink }}>{bk.t}</div>
          <div style={{ fontSize: 14, color: TL.soft }}>
            {bk.a} · {bk.y}
          </div>
          <span style={{ display: 'inline-block', marginTop: 6, padding: '2px 10px', borderRadius: 99, fontSize: 12.5, fontWeight: 700, background: bk.ok ? TL.greenSoft : '#FBEFD9', color: bk.ok ? TL.green : '#9A5B00' }}>
            {bk.ok ? '● Disponible' : '◐ Liste d’attente'}
          </span>
        </>
      )}
    </div>
  </Hot>
);

const ScreenResults = ({ fid, nav, hot }: { fid: Fid; nav?: NavFn; hot?: boolean }) => (
  <div style={{ position: 'absolute', inset: 0, background: fid === 'wf' ? WF.bg : '#fff', fontFamily: body }}>
    <TlStatus fid={fid} />
    <div style={{ height: 8 }} />
    <Search fid={fid} q="camus" />
    <div style={{ display: 'flex', gap: 8, padding: '14px 20px 6px' }}>
      {['Disponible', 'Livre', 'Audio'].map((f, i) =>
        fid === 'wf' ? (
          <WfLine key={f} w={78} h={28} c={i === 0 ? WF.soft : WF.fill} />
        ) : (
          <span key={f} style={{ padding: '6px 14px', borderRadius: 99, fontSize: 13.5, fontWeight: 600, background: i === 0 ? TL.green : '#fff', color: i === 0 ? '#fff' : TL.soft, boxShadow: i === 0 ? 'none' : `inset 0 0 0 1.5px ${TL.line}` }}>
            {f}
          </span>
        ),
      )}
    </div>
    <div style={{ padding: '6px 20px 2px', fontSize: 13, color: fid === 'wf' ? WF.ink : TL.soft }}>{fid === 'wf' ? <WfLine w={90} h={9} /> : '4 résultats'}</div>
    {BOOKS.map((bk, i) => (
      <ResultRow key={bk.t} fid={fid} bk={bk} nav={nav} hot={hot} to={i === 0 ? 'book' : undefined} />
    ))}
    <TlTabs fid={fid} cur="results" nav={nav} hot={hot} />
  </div>
);

const ScreenBook = ({ fid, nav, hot, sheet = false }: { fid: Fid; nav?: NavFn; hot?: boolean; sheet?: boolean }) => {
  const bk = BOOKS[0];
  return (
    <div style={{ position: 'absolute', inset: 0, background: fid === 'wf' ? WF.bg : '#fff', fontFamily: body }}>
      <TlStatus fid={fid} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 14px' }}>
        <Hot to="results" nav={nav} hot={hot} style={{ padding: 6 }}>
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={fid === 'wf' ? WF.ink : TL.ink} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Hot>
        {fid === 'wf' ? <WfLine w={90} h={12} c={WF.soft} /> : <span style={{ fontSize: 16, fontWeight: 700, color: TL.ink }}>Fiche du livre</span>}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 14px', background: fid === 'wf' ? 'transparent' : TL.bg }}>
        <Cover fid={fid} w={130} h={190} t={bk.t} c1={bk.c1} c2={bk.c2} />
      </div>
      <div style={{ padding: '6px 22px 0' }}>
        {fid === 'wf' ? (
          <>
            <WfLine w={170} h={22} c={WF.soft} />
            <WfLine w={130} h={12} style={{ marginTop: 10 }} />
            <WfLine w={120} h={24} style={{ marginTop: 12 }} />
            <WfLine w={300} h={10} style={{ marginTop: 16 }} />
            <WfLine w={260} h={10} style={{ marginTop: 8 }} />
          </>
        ) : (
          <>
            <div style={{ fontSize: 26, fontWeight: 700, color: TL.ink, fontFamily: '"Georgia", serif' }}>{bk.t}</div>
            <div style={{ fontSize: 15, color: TL.soft, marginTop: 2 }}>Albert Camus · Roman · 1942</div>
            <span style={{ display: 'inline-block', marginTop: 10, padding: '4px 12px', borderRadius: 99, fontSize: 13.5, fontWeight: 700, background: TL.greenSoft, color: TL.green }}>● Disponible · 2 exemplaires</span>
            <div style={{ fontSize: 14, lineHeight: 1.5, color: TL.soft, marginTop: 12 }}>Meursault apprend la mort de sa mère. Un roman bref et brûlant sur l’absurde.</div>
          </>
        )}
      </div>
      <div style={{ position: 'absolute', left: 20, right: 20, bottom: 98, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Hot to="pickup" nav={nav} hot={hot}>
          <div style={{ height: 52, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', background: fid === 'wf' ? WF.soft : TL.green, color: '#fff', fontSize: 17, fontWeight: 700 }}>
            {fid === 'wf' ? 'Réserver' : 'Réserver ce livre'}
          </div>
        </Hot>
        <div style={{ height: 46, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `inset 0 0 0 2px ${fid === 'wf' ? WF.soft : TL.line}`, color: fid === 'wf' ? WF.ink : TL.green, fontSize: 15, fontWeight: 600 }}>
          {fid === 'wf' ? 'Ajouter à mes envies' : '♡ Ajouter à mes envies'}
        </div>
      </div>
      <TlTabs fid={fid} cur="results" nav={nav} hot={hot} />
      {sheet ? (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,30,25,.45)', zIndex: 20 }}>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, borderRadius: '24px 24px 0 0', background: '#fff', padding: '14px 20px 26px' }}>
            <div style={{ width: 44, height: 5, borderRadius: 3, background: '#D5DBD8', margin: '0 auto 14px' }} />
            <div style={{ fontSize: 19, fontWeight: 700, color: fid === 'wf' ? WF.ink : TL.ink }}>Où voulez-vous le récupérer ?</div>
            {[
              ['Médiathèque centrale', '12 place du Marché · ouverte jusqu’à 19 h'],
              ['Annexe Jaurès', '3 avenue Jaurès · la plus proche de chez vous'],
            ].map(([n, s], i) => (
              <Hot key={n} to={i === 1 ? 'done' : undefined} nav={nav} hot={hot && i === 1} style={{ marginTop: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 14, boxShadow: `inset 0 0 0 ${i === 1 ? 2.5 : 1.5}px ${i === 1 ? (fid === 'wf' ? WF.ink : TL.green) : TL.line}` }}>
                  <span style={{ width: 20, height: 20, borderRadius: 99, boxSizing: 'border-box', border: `${i === 1 ? 6 : 2}px solid ${i === 1 ? (fid === 'wf' ? WF.ink : TL.green) : '#B7C0BC'}` }} />
                  <div>
                    <div style={{ fontSize: 15.5, fontWeight: 700, color: TL.ink }}>{n}</div>
                    <div style={{ fontSize: 13, color: TL.soft }}>{s}</div>
                  </div>
                </div>
              </Hot>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
};

const ScreenDone = ({ fid, nav, hot }: { fid: Fid; nav?: NavFn; hot?: boolean }) => (
  <div style={{ position: 'absolute', inset: 0, background: fid === 'wf' ? WF.bg : TL.bg, fontFamily: body }}>
    <TlStatus fid={fid} />
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '50px 26px 0', textAlign: 'center' }}>
      <div style={{ width: 96, height: 96, borderRadius: 99, background: fid === 'wf' ? WF.fill : TL.green, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="check" size={52} color={fid === 'wf' ? WF.ink : '#fff'} sw={3} />
      </div>
      {fid === 'wf' ? (
        <>
          <WfLine w={220} h={22} c={WF.soft} style={{ marginTop: 26 }} />
          <WfLine w={260} h={10} style={{ marginTop: 14 }} />
          <WfLine w={200} h={10} style={{ marginTop: 8 }} />
        </>
      ) : (
        <>
          <div style={{ marginTop: 22, fontSize: 25, fontWeight: 700, color: TL.ink }}>Réservation confirmée</div>
          <div style={{ marginTop: 8, fontSize: 15, lineHeight: 1.5, color: TL.soft }}>Nous vous prévenons par SMS dès que le livre vous attend.</div>
        </>
      )}
    </div>
    <div style={{ margin: '26px 22px 0', borderRadius: 16, background: '#fff', boxShadow: `inset 0 0 0 ${fid === 'wf' ? 2 : 1.5}px ${fid === 'wf' ? WF.soft : TL.line}`, padding: 16, display: 'flex', gap: 14 }}>
      <Cover fid={fid} w={56} h={80} t="L’Étranger" c1="#E9A23B" c2="#B5551E" />
      <div style={{ fontSize: 14, lineHeight: 1.55, color: TL.soft }}>
        {fid === 'wf' ? (
          <>
            <WfLine w={140} h={12} c={WF.soft} />
            <WfLine w={170} h={9} style={{ marginTop: 10 }} />
            <WfLine w={120} h={9} style={{ marginTop: 8 }} />
          </>
        ) : (
          <>
            <div style={{ fontSize: 16, fontWeight: 700, color: TL.ink }}>L’Étranger</div>
            <div>Retrait : Annexe Jaurès</div>
            <div>À partir du mardi 10 décembre</div>
          </>
        )}
      </div>
    </div>
    <div style={{ position: 'absolute', left: 22, right: 22, bottom: 98 }}>
      <Hot to="home" nav={nav} hot={hot}>
        <div style={{ height: 52, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', background: fid === 'wf' ? WF.soft : TL.green, color: '#fff', fontSize: 17, fontWeight: 700 }}>Retour à l’accueil</div>
      </Hot>
    </div>
    <TlTabs fid={fid} cur="loans" nav={nav} hot={hot} />
  </div>
);

// ─── Cover ──────────────────────────────────────────────────────────────────
// A wireframe turns into the finished interface, again and again (scan line).
CSS.push(`
@keyframes ${P}-sweep{0%,8%{clip-path:inset(0 100% 0 0)}46%,58%{clip-path:inset(0 0 0 0)}96%,100%{clip-path:inset(0 100% 0 0)}}
@keyframes ${P}-scan{0%,8%{left:0}46%,58%{left:100%}96%,100%{left:0}}
.${P}-live .${P}-sweep{animation:${P}-sweep 7s ${EASE} 1.2s infinite both}
.${P}-live .${P}-scan{animation:${P}-scan 7s ${EASE} 1.2s infinite both}
.${P}-sweep{clip-path:inset(0 0 0 0)}
`);

const OP_Cover: Page = () => (
  <Frame mod={0} chrome={false}>
    <CoRing x={1500} y={560} r={330} sw={70} color={mix(C.rasp, 14)} delay={100} />
    <img src={logoComundi} alt="Comundi" className={A.fade} style={{ position: 'absolute', left: 104, top: 64, height: 150, width: 150, display: 'block' }} />
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1100 }}>
      <Eyebrow cls={A.in} size={22}>
        Formation · 2 jours · 14 heures · à distance
      </Eyebrow>
      <h1 className={A.in} style={{ margin: '20px 0 0', fontFamily: display, fontWeight: 800, fontSize: 84, lineHeight: 1.04, letterSpacing: '-0.03em', color: C.ink, ...dl(120) }}>
        UI et UX design
        <br />
        <span style={{ color: C.rasp }}>pour les développeurs</span>
      </h1>
      <p className={A.in} style={{ margin: '28px 0 0', fontSize: 31, lineHeight: 1.38, color: C.soft, maxWidth: 900, ...dl(240) }}>
        Des principes du design aux prototypes testés : concevoir des interfaces utiles, utilisables et agréables
      </p>
      {isLightExport() ? (
        <Tag cls={A.in} tone="yellow" size={22} style={{ marginTop: 26, ...dl(360) }}>
          <Icon name="book" size={22} /> Version light · à parcourir avant la formation
        </Tag>
      ) : null}
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 842, display: 'flex', alignItems: 'center', gap: 22, ...dl(520) }}>
      <img src={formateur} alt={AUTHOR} style={{ width: 96, height: 96, borderRadius: 999, objectFit: 'cover', objectPosition: '50% 20%', display: 'block', boxShadow: `0 0 0 4px #fff, 0 0 0 8px ${C.rasp}` }} />
      <div>
        <div style={{ fontSize: 29, fontWeight: 600, color: C.ink }}>{AUTHOR}</div>
        <div style={{ fontSize: 23, color: C.muted }}>Formateur · Comundi</div>
      </div>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 1308, top: 150, ...dl(300) }}>
      <Phone s={1}>
        <ScreenBook fid="wf" />
        <div className={k('sweep')} style={{ position: 'absolute', inset: 0 }}>
          <ScreenBook fid="ui" />
        </div>
        <div className={k('scan')} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 4, marginLeft: -2, background: C.rasp, boxShadow: `0 0 18px 4px ${mix(C.rasp, 50, 'transparent')}`, zIndex: 25 }} />
      </Phone>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 1308, top: 88, width: 384, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, ...dl(1100) }}>
      <Tag tone="grey" size={20}>
        <Icon name="layout" size={20} /> Wireframe
      </Tag>
      <Icon name="arrow" size={26} color={C.faint} />
      <Tag tone="rasp" size={20}>
        <Icon name="sparkles" size={20} /> Interface
      </Tag>
    </div>
  </Frame>
);

// ─── Trainer ────────────────────────────────────────────────────────────────
const TrainerStat = ({ to, prefix, suffix, label, tone, d }: { to: number; prefix?: string; suffix?: string; label: ReactNode; tone: Tone; d: number }) => (
  <div className={A.pop} style={{ boxSizing: 'border-box', height: 158, padding: '20px 20px', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 6px 0 ${STRONG[tone]}`, ...dl(d) }}>
    <div style={{ fontFamily: display, fontWeight: 800, fontSize: 46, lineHeight: 1.05, color: T[tone].fg, whiteSpace: 'nowrap' }}>
      <CountUp to={to} prefix={prefix} suffix={suffix} delay={d} />
    </div>
    <div style={{ marginTop: 8, fontSize: 20, lineHeight: 1.3, color: C.soft }}>{label}</div>
  </div>
);

const TrainerRole = ({ icon, tone, d, children }: { icon: IconName; tone: Tone; d: number; children: ReactNode }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 18, ...dl(d) }}>
    <IconTile name={icon} tone={tone} size={56} />
    <span style={{ fontSize: 24, lineHeight: 1.3, color: C.ink }}>{children}</span>
  </div>
);

const OP_Trainer: Page = () => (
  <Frame mod={0}>
    <Portrait x={200} y={290} w={300} />
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 690, width: 600, display: 'flex', flexDirection: 'column', gap: 14, ...dl(900) }}>
      {(
        [
          ['mail', 'houssemeddine.lassoued@gmail.com'],
          ['user', 'linkedin.com/in/houssemeddinelassoued'],
          ['code', 'github.com/houssemeddinelassoued'],
        ] as [IconName, string][]
      ).map(([ic, t]) => (
        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 14, fontFamily: mono, fontSize: 19, color: C.soft }}>
          <Icon name={ic} size={26} color={C.rasp} />
          <span>{t}</span>
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 720, top: 150, width: 1080 }}>
      <Eyebrow cls={A.in}>Votre formateur</Eyebrow>
      <div className={A.in} style={{ marginTop: 10, fontFamily: display, fontWeight: 800, fontSize: 68, lineHeight: 1.05, letterSpacing: '-0.02em', color: C.ink, ...dl(100) }}>
        {AUTHOR}
      </div>
      <div className={A.in} style={{ marginTop: 10, fontSize: 30, fontWeight: 600, color: C.rasp, ...dl(200) }}>
        Expert IA et ingénierie logicielle · formateur professionnel
      </div>
      <div className={A.grow} style={{ marginTop: 26, height: 3, width: 1080, background: C.rule, ...dl(300) }} />
      <div style={{ marginTop: 26, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
        <TrainerStat to={18} suffix=" ans" label="d’expérience en développement" tone="blue" d={400} />
        <TrainerStat to={8} suffix=" ans" label="de formation professionnelle" tone="teal" d={500} />
        <TrainerStat to={250} suffix="+" label="formations assurées" tone="violet" d={600} />
        <TrainerStat to={60} suffix="+" label="entreprises" tone="rasp" d={700} />
        <TrainerStat to={3000} prefix="≈ " label="participants" tone="yellow" d={800} />
      </div>
      <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '0.95fr 1.15fr', gap: '18px 20px' }}>
        <TrainerRole icon="org" tone="rasp" d={900}>
          CEO de National Quantum (IT et IA)
        </TrainerRole>
        <TrainerRole icon="brain" tone="violet" d={980}>
          Ingénieur IT et doctorant en IA
        </TrainerRole>
        <TrainerRole icon="book" tone="blue" d={1060}>
          Chercheur et enseignant universitaire
        </TrainerRole>
        <TrainerRole icon="route" tone="teal" d={1140}>
          Consultant en transformation numérique
        </TrainerRole>
      </div>
      <div className={A.in} style={{ marginTop: 28, boxSizing: 'border-box', width: 1080, padding: '14px 24px 16px', background: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, ...dl(1300) }}>
        <Eyebrow c={C.muted} size={16}>
          Quelques clients et partenaires
        </Eyebrow>
        <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '4px 18px' }}>
          {CLIENT_LOGOS.map(([n, src]) => (
            <div key={n} style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={src} alt={n} style={{ maxWidth: '100%', maxHeight: 30, objectFit: 'contain', display: 'block' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  </Frame>
);

// ─── Round table ────────────────────────────────────────────────────────────
const AskCard = ({ n, title, sub, d }: { n: number; title: ReactNode; sub: ReactNode; d: number }) => (
  <div className={A.left} style={{ boxSizing: 'border-box', height: 132, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, ...dl(d) }}>
    <Num n={n} size={60} />
    <div>
      <div style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.25, color: C.ink }}>{title}</div>
      <div style={{ marginTop: 4, fontSize: 23, lineHeight: 1.35, color: C.muted }}>{sub}</div>
    </div>
  </div>
);

const OP_Tour: Page = () => (
  <Frame mod={0} label="Ouverture · Faisons connaissance">
    <Title>Tour de table</Title>
    <Lede>Quarante secondes par personne, micro ouvert. Puis un sondage éclair.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 800, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <AskCard n={1} title="Qui êtes-vous ?" sub="Prénom, poste, technologies du quotidien" d={100} />
      <AskCard n={2} title="Une interface qui vous énerve" sub="Une appli ou un site : qu’est-ce qui coince ?" d={220} />
    </div>
    <Timer id="op-tour" minutes={8} label="Tour de table" compact cls={A.in} style={{ position: 'absolute', left: 120, top: 600, ...dl(460) }} />
    <div style={{ position: 'absolute', left: 990, top: 290, width: 810 }}>
      <Eyebrow cls={A.in} c={C.violet} style={dl(200)}>
        Sondage éclair · votre point de départ
      </Eyebrow>
      <Hint cls={A.in} style={{ marginTop: 8, ...dl(260) }}>
        Répondez par le numéro de la ligne
      </Hint>
      <Poll cls={A.in} style={{ marginTop: 22, ...dl(360) }}>
        <PollRow id="none" icon="eye" tone="grey" label="1 · Je n’ai jamais ouvert un outil de design" />
        <PollRow id="integ" icon="code" tone="blue" label="2 · J’intègre des maquettes qu’on me fournit" />
        <PollRow id="figma" icon="pen" tone="teal" label="3 · J’ai déjà fait quelques écrans dans Figma" />
        <PollRow id="self" icon="layout" tone="violet" label="4 · Je conçois mes interfaces moi-même" />
        <PollRow id="test" icon="users" tone="green" label="5 · J’ai déjà observé un test utilisateur" />
      </Poll>
    </div>
  </Frame>
);

// ─── Objectives: three steps ────────────────────────────────────────────────
const ObjStep = ({ i, h, tone, verb, when, children }: { i: number; h: number; tone: Tone; verb: string; when: string; children: ReactNode }) => (
  <div style={{ position: 'absolute', left: 120 + (i - 1) * 566, top: 960 - h, width: 536, height: h }}>
    <div className={A.growY} style={{ position: 'absolute', inset: 0, borderRadius: 20, background: C.card, boxShadow: `${SHADOW}, inset 0 8px 0 ${STRONG[tone]}`, ...dl(i * 120) }} />
    <div className={A.in} style={{ position: 'relative', padding: '36px 34px 0', ...dl(420 + i * 160) }}>
      <Num n={i} tone={tone} size={56} />
      <div style={{ marginTop: 20, fontFamily: display, fontWeight: 800, fontSize: 38, lineHeight: 1.05, letterSpacing: '-0.01em', color: C.ink }}>{verb}</div>
      <div style={{ marginTop: 12, fontSize: 25, lineHeight: 1.42, color: C.soft }}>{children}</div>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 34, bottom: 28, ...dl(600 + i * 160) }}>
      <Tag tone={tone} size={20}>
        {when}
      </Tag>
    </div>
  </div>
);

const OP_Objectives: Page = () => (
  <Frame mod={0}>
    <Title>Ce que vous saurez faire dans deux jours</Title>
    <Lede>Les trois objectifs de la formation, du principe à la pratique.</Lede>
    <ObjStep i={1} h={480} tone="blue" verb="COMPRENDRE" when="Jour 1 · modules 1 et 2">
      Les principes essentiels du design UI et UX pour concevoir des interfaces fonctionnelles et attractives
    </ObjStep>
    <ObjStep i={2} h={560} tone="teal" verb="CONCEVOIR" when="Jour 1 et 2 · modules 3, 4 et 5">
      Utiliser les outils de design, créer des wireframes et des prototypes adaptés aux besoins des utilisateurs
    </ObjStep>
    <ObjStep i={3} h={640} tone="rasp" verb="AMÉLIORER" when="Jour 2 · modules 6, 7 et 8">
      Intégrer les bonnes pratiques UX dans le développement : tester, analyser les retours, itérer
    </ObjStep>
  </Frame>
);

// ─── Programme (two days, eight modules) ────────────────────────────────────
const ProgRow = ({ t, n, icon, d, children }: { t: string; n?: number; icon?: IconName; d: number; children: ReactNode }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 20, height: 52, ...dl(d) }}>
    <span style={{ width: 80, fontFamily: mono, fontSize: 21, color: C.muted }}>{t}</span>
    {n ? (
      <span style={{ width: 42, height: 42, borderRadius: 999, flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: modC(n), color: '#fff', fontFamily: display, fontWeight: 800, fontSize: 21 }}>{n}</span>
    ) : (
      <span style={{ width: 42, display: 'flex', justifyContent: 'center' }}>
        <Icon name={icon ?? 'star'} size={30} color={C.muted} />
      </span>
    )}
    <span style={{ fontSize: 26, fontWeight: 500, color: C.ink }}>{children}</span>
  </div>
);

const ProgBreak = ({ t, d, children }: { t: string; d: number; children: ReactNode }) => (
  <div className={A.fade} style={{ display: 'flex', alignItems: 'center', gap: 20, height: 36, ...dl(d) }}>
    <span style={{ width: 80, fontFamily: mono, fontSize: 19, color: C.faint }}>{t}</span>
    <span style={{ width: 42, height: 2, background: C.rule }} />
    <span style={{ fontSize: 22, fontStyle: 'italic', color: C.muted }}>{children}</span>
  </div>
);

const HalfCol = ({ x, title, sub, d, children }: { x: number; title: string; sub: string; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ position: 'absolute', left: x, top: 200, width: 816, boxSizing: 'border-box', padding: '24px 36px 22px', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 12 }}>
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 40, color: C.ink }}>{title}</span>
      <span style={{ fontSize: 25, color: C.muted }}>{sub}</span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>{children}</div>
  </div>
);

const OP_Program: Page = () => (
  <Frame mod={0}>
    <Title>Programme des deux jours</Title>
    <HalfCol x={120} title="Jour 1" sub="Introduction et fondamentaux" d={0}>
      <ProgRow t="9:00" icon="users" d={150}>
        Accueil, objectifs, le fil rouge
      </ProgRow>
      <ProgRow t="9:30" n={1} d={210}>
        Introduction au design UI et UX
      </ProgRow>
      <ProgBreak t="10:30" d={270}>
        Pause
      </ProgBreak>
      <ProgRow t="10:45" n={2} d={330}>
        Principes de base du design
      </ProgRow>
      <ProgBreak t="12:30" d={390}>
        Déjeuner
      </ProgBreak>
      <ProgRow t="13:30" n={3} d={450}>
        Outils de design : Figma, Sketch, XD
      </ProgRow>
      <ProgBreak t="14:45" d={510}>
        Pause
      </ProgBreak>
      <ProgRow t="15:00" n={4} d={570}>
        Atelier 1 · Création de wireframes
      </ProgRow>
      <ProgRow t="16:45" icon="flag" d={630}>
        Bilan du jour 1
      </ProgRow>
    </HalfCol>
    <HalfCol x={984} title="Jour 2" sub="Prototypage et tests utilisateurs" d={150}>
      <ProgRow t="9:00" icon="loop" d={300}>
        Reprise et quiz flash
      </ProgRow>
      <ProgRow t="9:15" n={5} d={360}>
        Prototypage
      </ProgRow>
      <ProgBreak t="10:45" d={420}>
        Pause
      </ProgBreak>
      <ProgRow t="11:00" n={6} d={480}>
        Tests utilisateurs
      </ProgRow>
      <ProgBreak t="12:30" d={540}>
        Déjeuner
      </ProgBreak>
      <ProgRow t="13:30" n={7} d={600}>
        Intégrer le design dans le développement
      </ProgRow>
      <ProgBreak t="14:40" d={660}>
        Pause
      </ProgBreak>
      <ProgRow t="14:55" n={8} d={720}>
        Atelier 2 · Test utilisateur et itération
      </ProgRow>
      <ProgRow t="16:40" icon="flag" d={780}>
        Plan d’action et évaluation
      </ProgRow>
    </HalfCol>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 812, display: 'flex', alignItems: 'center', gap: 12, fontSize: 22, color: C.soft, ...dl(900) }}>
      <Icon name="pointer" size={24} color={C.rasp} /> Une couleur par module : les pastilles en haut à droite des pages ramènent au début de chaque module.
    </div>
  </Frame>
);

// ─── How we work ────────────────────────────────────────────────────────────
const ActCard = ({ kind, icon, title, d, children }: { kind: Kind; icon: IconName; title: string; d: number; children: ReactNode }) => {
  const tone = KINDS[kind].tone;
  return (
    <div className={A.in} style={{ boxSizing: 'border-box', height: 380, padding: '30px 30px', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 8px 0 ${STRONG[tone]}`, ...dl(d) }}>
      <KindBadge kind={kind} />
      <IconTile name={icon} tone={tone} size={80} style={{ marginTop: 26 }} />
      <div style={{ marginTop: 20, fontFamily: display, fontWeight: 800, fontSize: 31, lineHeight: 1.1, color: C.ink }}>{title}</div>
      <div style={{ marginTop: 8, fontSize: 24, lineHeight: 1.4, color: C.soft }}>{children}</div>
    </div>
  );
};

const RuleChip = ({ icon, d, children }: { icon: IconName; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '20px 24px', background: C.panel, borderRadius: 14, fontSize: 24, lineHeight: 1.3, color: C.ink, ...dl(d) }}>
    <Icon name={icon} size={32} color={C.rasp} />
    <span>{children}</span>
  </div>
);

const OP_HowWeWork: Page = () => (
  <Frame mod={0}>
    <Title>Comment nous allons travailler</Title>
    <Lede>Une formation pratique : on observe, on essaie, on conçoit… et on teste.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 36 }}>
      <ActCard kind="qcm" icon="check" title="Votez, vérifiez" d={100}>
        Vous répondez à voix haute, je clique. Les pièges sont voulus.
      </ActCard>
      <ActCard kind="demo" icon="play" title="Observez" d={220}>
        Des démonstrations en partage d’écran, dans Figma et dans le code.
      </ActCard>
      <ActCard kind="exercice" icon="pointer" title="Entraînez-vous" d={340}>
        De courts exercices guidés : trier, classer, critiquer une interface.
      </ActCard>
      <ActCard kind="atelier" icon="pen" title="Concevez" d={460}>
        Deux ateliers individuels, guidés pas à pas, avec minuteur et livrable.
      </ActCard>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 730, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      <RuleChip icon="chat" d={600}>
        Questions bienvenues, à tout moment, au micro
      </RuleChip>
      <RuleChip icon="lock" d={700}>
        Données fictives seulement dans les outils
      </RuleChip>
      <RuleChip icon="book" d={800}>
        Un fil rouge commun : l’appli Bouquin
      </RuleChip>
    </div>
    <Callout cls={A.in} title="Classe virtuelle" icon="video" tone="blue" size={25} style={{ position: 'absolute', left: 120, top: 856, width: 1680, padding: '14px 26px', ...dl(900) }}>
      Caméra si possible, micro coupé hors échanges. Idéal : deux écrans, la formation d’un côté, Figma de l’autre.
    </Callout>
  </Frame>
);

// ─── Fil rouge ──────────────────────────────────────────────────────────────
const FrStep = ({ n, mod, title, d, children }: { n: number; mod: number; title: string; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ display: 'flex', alignItems: 'flex-start', gap: 20, ...dl(d) }}>
    <span style={{ width: 50, height: 50, borderRadius: 999, flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: modC(mod), color: '#fff', fontFamily: display, fontWeight: 800, fontSize: 24 }}>{n}</span>
    <div style={{ flex: 1 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <span style={{ fontFamily: display, fontWeight: 800, fontSize: 27, color: C.ink }}>{title}</span>
        <Tag tone="grey" size={17}>
          Module {mod}
        </Tag>
      </div>
      <div style={{ fontSize: 23, lineHeight: 1.4, color: C.soft }}>{children}</div>
    </div>
  </div>
);

const OP_FilRouge: Page = () => (
  <Frame mod={0} kind="cas" label="Ouverture · Le fil rouge">
    <Title>Bouquin, l’appli de la médiathèque</Title>
    <Lede w={1080}>La médiathèque de Val-d’Orme (ville fictive) veut une appli simple : trouver un livre, le réserver, choisir où le récupérer.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 330, width: 1060, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <FrStep n={1} mod={4} title="Esquisser et wireframer" d={150}>
        Quatre écrans en basse fidélité : accueil, résultats, fiche du livre, confirmation.
      </FrStep>
      <FrStep n={2} mod={5} title="Prototyper" d={290}>
        Rendre le parcours cliquable dans Figma, testable sur téléphone.
      </FrStep>
      <FrStep n={3} mod={8} title="Tester et itérer" d={430}>
        Préparer un test, analyser cinq comptes rendus, corriger : votre version 2.
      </FrStep>
      <FrStep n={4} mod={7} title="Préparer l’intégration" d={570}>
        Tokens, états, accessibilité : ce que le développement doit recevoir.
      </FrStep>
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1330, top: 228, ...dl(400) }}>
      <Phone s={0.94}>
        <ScreenHome fid="ui" />
      </Phone>
    </div>
  </Frame>
);

// ─── Poste de travail ───────────────────────────────────────────────────────
const OP_Setup: Page = () => (
  <Frame mod={0} kind="exercice" label="Ouverture · Votre poste">
    <Title>Préparez votre poste (5 minutes)</Title>
    <Lede>Cochez au fur et à mesure : je fais le point avec vous juste après.</Lede>
    <Checklist style={{ position: 'absolute', left: 120, top: 290, width: 1040, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <CheckItem id="acc">
        Un compte Figma gratuit (offre Starter) : figma.com → « Commencer gratuitement »
      </CheckItem>
      <CheckItem id="nav">Chrome, Edge ou Firefox à jour, ou l’application Figma pour ordinateur</CheckItem>
      <CheckItem id="draft">Un nouveau brouillon : « Bouquin · Prénom » (Brouillons → + Nouveau fichier de design)</CheckItem>
      <CheckItem id="notes">Un document personnel pour vos notes (Word, Google Docs, OneNote…)</CheckItem>
      <CheckItem id="mobile">Optionnel : l’application Figma sur votre téléphone, pour tester le prototype demain</CheckItem>
    </Checklist>
    <div className={A.right} style={{ position: 'absolute', left: 1240, top: 290, width: 560, display: 'flex', flexDirection: 'column', gap: 20, ...dl(200) }}>
      <AppWin id="figma" title="Brouillons">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
          {['Bouquin · Prénom', 'Sans titre'].map((t, i) => (
            <div key={t}>
              <div style={{ height: 120, borderRadius: 10, background: i === 0 ? mix(C.rasp, 8) : C.panel, boxShadow: i === 0 ? `inset 0 0 0 2px ${C.rasp}` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="frame" size={40} color={i === 0 ? C.rasp : C.faint} />
              </div>
              <div style={{ marginTop: 6, fontSize: 18, fontWeight: 600, color: C.ink }}>{t}</div>
            </div>
          ))}
        </div>
      </AppWin>
      <Callout title="Sécurité" tone="coral" icon="lock" size={22}>
        Pas de captures ni de données réelles de vos projets dans un brouillon personnel : on travaille sur Bouquin.
      </Callout>
    </div>
  </Frame>
);

// ─── Warm-up quiz (multi-answer) ────────────────────────────────────────────
const OP_Quiz0: Page = () => (
  <Frame mod={0} kind="qcm" beats={2} label="Ouverture · Point de départ">
    <Title>
      <span style={{ color: C.violet }}>Quiz éclair</span> · Vos intuitions de départ
    </Title>
    <Qcm
      multi
      q="Parmi ces affirmations sur le design, lesquelles sont vraies ?"
      explain="L’UX ne se limite pas à l’esthétique : chaque développeur prend des décisions d’expérience. Et l’on teste tôt, avec peu de moyens : quelques utilisateurs et un prototype simple suffisent pour trouver l’essentiel."
    >
      <Opt why="Piège ! L’UX, c’est l’expérience complète : trouver, comprendre, réussir sa tâche, être rassuré. L’esthétique n’en est qu’une partie, qui relève surtout de l’UI.">
        Le design UX, c’est rendre l’interface jolie
      </Opt>
      <Opt ok why="Oui : un message d’erreur, un état de chargement, l’ordre des champs, la gestion du bouton Retour… sont codés par un développeur, souvent sans maquette.">
        Un développeur front-end prend des décisions UX tous les jours
      </Opt>
      <Opt why="Piège ! On teste dès le papier ou le wireframe cliquable. Plus le test est tôt, moins la correction coûte cher.">
        Il faut une maquette haute fidélité avant de tester quoi que ce soit
      </Opt>
      <Opt ok why="Oui : selon les travaux de Nielsen et Landauer, cinq personnes d’un même profil révèlent déjà la grande majorité des problèmes majeurs. On y revient au module 6.">
        Tester avec cinq utilisateurs révèle déjà la plupart des problèmes importants
      </Opt>
    </Qcm>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [OP_Cover, OP_Trainer, OP_Tour, OP_Objectives, OP_Program, OP_HowWeWork, OP_FilRouge, OP_Setup, OP_Quiz0];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · ACCUEIL (page affichée pendant l'arrivée des participants)

OBJECTIF — Installer un climat chaleureux et annoncer la promesse : en deux jours, des principes du design à un prototype testé.

DIRE — « Bonjour et bienvenue à la formation UI et UX design pour les développeurs. Regardez le téléphone : le même écran passe d'un wireframe gris à une interface finie. C'est exactement le chemin qu'on va parcourir ensemble, et vous le ferez vous-mêmes sur votre poste. »

LOGISTIQUE — Classe virtuelle, 9 h – 17 h les deux jours. Pauses vers 10 h 30 et 14 h 45 le jour 1, 10 h 45 et 14 h 40 le jour 2, déjeuner 12 h 30 – 13 h 30. Vérifiez le son, la caméra et l'accès au Chat. Prérequis techniques : un navigateur récent et un compte Figma gratuit (on le crée ensemble dans quelques minutes).

TRANSITION — « Quelques mots sur moi avant de commencer. »`,
  `⏱ 2 min

OBJECTIF — Établir votre crédibilité et un contrat pédagogique clair.

DIRE — Présentez-vous en 60 à 90 secondes, en reliant votre parcours au sujet : « Je suis développeur senior depuis 18 ans, en Java et en Python : j'ai donc écrit beaucoup d'interfaces… et souvent sans designer. Je suis aussi enseignant-chercheur, doctorant en IA, et CEO de National Quantum. Je forme depuis 8 ans : plus de 250 formations, pour plus de 60 entreprises, environ 3 000 participants. »

À PERSONNALISER : un projet où l'UX a tout changé, une interface que vous avez livrée et regrettée, une anecdote de test utilisateur.

LOGISTIQUE — Les logos en bas de page présentent quelques-uns des clients et partenaires. Inutile de les lire : montrez-les, puis passez. Ne citez un client que si vous avez son accord. Votre e-mail, LinkedIn et GitHub sont sous le portrait : mentionnez-les en fin de session pour les questions.

PROMESSE — Une seule phrase, sans liste : « Pendant ces deux jours, on parlera design avec votre vocabulaire : flexbox, props, tokens. On pratiquera dans Figma, chacun sur son poste. Et vous repartirez avec vos wireframes, un prototype testé et une méthode. » Les objectifs détaillés arrivent deux pages plus loin.

TRANSITION — « À votre tour maintenant. »`,
  `⏱ 8 min (40 secondes par personne, ajuster selon la taille du groupe)

OBJECTIF — Connaître le groupe et récolter des exemples d'interfaces ratées pour le module 1.

ANIMATION — Lancez le minuteur. Appelez chaque personne par son prénom (ordre de la liste des participants) ; micro ouvert, deux réponses. Notez dans un document à vous les interfaces citées : vous y reviendrez par prénom au module 1 (« Comme le disait Sarah tout à l'heure… »).

SONDAGE — Chacun annonce le numéro de la ligne qui le décrit le mieux (1 à 5). Cliquez une fois la ligne par réponse (« − » corrige une erreur).

LECTURE —
• Majorité 1-2 : prenez votre temps au module 3, montrez chaque clic dans Figma.
• Majorité 3-4 : accélérez la prise en main, approfondissez auto layout, composants et variables.
• Des 5 : proposez-leur les bonus des ateliers et demandez s'ils acceptent de partager une anecdote de test au module 6.

TRANSITION — « Voici ce qu'on vise ensemble. »`,
  `⏱ 1 min

OBJECTIF — Présenter les trois objectifs officiels comme une progression.

DIRE — « Trois marches, qui reprennent les objectifs de la formation. »
1. COMPRENDRE — « Les principes essentiels de l'UI et de l'UX : ce qui rend une interface fonctionnelle et attractive. »
2. CONCEVOIR — « Utiliser les outils de design : wireframes, puis prototypes adaptés aux besoins des utilisateurs. »
3. AMÉLIORER — « Intégrer les bonnes pratiques UX dans le développement : tester, analyser les retours, itérer. »

TRANSITION — « Voici comment les deux jours s'organisent. »`,
  `⏱ 1 min

OBJECTIF — Donner de la visibilité sur le déroulement des deux jours.

DIRE — « Le jour 1, on pose les fondamentaux : ce que sont l'UI et l'UX, les principes visuels qui marchent, les outils, et on termine par un premier atelier : vos wireframes. »

« Le jour 2, on prototype, on apprend à tester avec de vrais utilisateurs, on voit comment le design passe dans le code, et on termine par un atelier de test et d'itération sur votre prototype. »

À SOULIGNER — Chaque module a sa couleur. Les pastilles en haut à droite des pages sont cliquables : elles ramènent au début d'un module.

TRANSITION — « Comment on va travailler. »`,
  `⏱ 1 min

OBJECTIF — Expliquer les codes visuels et le contrat de participation.

DIRE — « Les étiquettes en haut des pages : QCM en violet, vous votez à voix haute et je clique ; DÉMO en bleu, je montre en partage d'écran ; EXERCICE en vert, de courts entraînements ; ATELIER en jaune, vous concevez sur votre poste. »

LES TROIS RÈGLES —
1. Questions bienvenues à tout moment, au micro.
2. « Dans Figma et dans les outils en ligne, uniquement des données fictives : pas de captures de vos projets clients. »
3. Un fil rouge commun, l'appli Bouquin : tout le monde travaille sur le même sujet, ce qui rend les comparaisons et les restitutions faciles.

CLASSE VIRTUELLE — Caméra si possible, micro coupé hors échanges. Idéal : deux écrans, la formation d'un côté, Figma de l'autre.

TRANSITION — « Je vous présente justement Bouquin. »`,
  `⏱ 3 min · FIL ROUGE

OBJECTIF — Lancer le fil rouge des deux jours.

DIRE — « Val-d'Orme est une ville imaginaire. Sa médiathèque veut une appli simple, Bouquin : trouver un livre, le réserver, choisir où le récupérer — la médiathèque centrale ou l'annexe Jaurès. Une application simple, comme le demande le programme, mais avec de vrais pièges d'UX : un livre indisponible, des lecteurs de 20 à 80 ans, un choix de lieu. »

« Le parcours des deux jours : au module 4, vous esquissez puis wireframez quatre écrans. Au module 5, vous les rendez cliquables. Au module 8, vous préparez un test, vous analysez des retours d'utilisateurs, vous corrigez. Et au module 7, on voit ce qu'il faut transmettre au développement. »

À MONTRER — L'écran d'accueil à droite : c'est une version possible, pas un modèle à copier. Vos écrans seront différents, et c'est très bien.

LOGISTIQUE — Collez dans le Chat le brief Bouquin (contexte, deux personas, parcours, quatre écrans attendus) ; il est aussi dans le guide du participant.

TRANSITION — « Préparons vos postes. »`,
  `⏱ 5 min · EXERCICE

OBJECTIF — Que chacun ait un compte Figma et un brouillon ouvert avant le module 3.

ANIMATION — Laissez 4 minutes. Cochez les lignes à l'écran pour illustrer, au fil des réponses (les participants cochent pour eux, dans leur tête ou leur document). Faites un point d'étape : « Qui n'a pas encore son brouillon ? » — une personne bloquée partage son écran 2 minutes.

PIÈGES FRÉQUENTS —
• L'inscription demande de choisir une offre : prendre « Starter » (gratuit).
• Le compte professionnel de l'entreprise peut être sur une offre payante : sans souci, on travaille dans un brouillon personnel.
• Le navigateur d'entreprise bloque figma.com : l'application pour ordinateur ou un autre navigateur.

À DIRE — « Pas de captures ni de données réelles de vos projets dans un brouillon personnel : on travaille sur Bouquin. »

TRANSITION — « Avant de commencer, testons vos intuitions. »`,
  `⏱ 3 min · QCM À RÉPONSES MULTIPLES

OBJECTIF — Faire émerger les représentations initiales sans juger.

ANIMATION — Lisez la question. Les participants annoncent les lettres qu'ils retiennent (ex. « B et D »). Cochez les options choisies par la majorité, puis « Valider ma sélection ». Cliquez ensuite chaque option pour lire l'explication. Avec →, vous révélez les bonnes réponses (→ beat 1), puis l'essentiel (→ beat 2).

RÉPONSES — B et D.
• A ✗ PIÈGE — L'UX ne se limite pas à l'esthétique (module 1).
• B ✓ — États, erreurs, ordre des champs : des décisions UX prises dans le code (module 7).
• C ✗ PIÈGE — On teste dès le papier ou le wireframe (modules 5 et 6).
• D ✓ — Cinq utilisateurs d'un même profil révèlent l'essentiel (module 6).

TRANSITION — « Commençons par définir les mots : UI, UX. »`,
];
// @@NOTES-END
