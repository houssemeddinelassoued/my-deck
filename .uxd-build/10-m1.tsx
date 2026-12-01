// ═══ Module 1 · Introduction au design UI et UX (9:30–10:30) ═════════════════

const M1_Section: Page = () => (
  <Section n={1} title="Introduction au design UI et UX" sub="Deux mots qu’on confond souvent, et pourquoi ils concernent directement le code que vous écrivez." dur="1 h">
    <SecItem n={1}>Définitions : l’UX, l’UI</SecItem>
    <SecItem n={2}>Les différences, les cinq plans de Garrett</SecItem>
    <SecItem n={3}>Pourquoi c’est important, même pour un développeur</SecItem>
    <SecItem n={4}>Le processus de conception : le double diamant</SecItem>
  </Section>
);

// ─── Hook: a sign-up form full of traps ─────────────────────────────────────
const BadField = ({ ph, val, w = 560 }: { ph: string; val?: string; w?: number }) => (
  <div style={{ width: w, height: 54, borderRadius: 4, boxShadow: 'inset 0 0 0 1.5px #C9CED6', display: 'flex', alignItems: 'center', padding: '0 16px', fontSize: 21, color: val ? C.ink : '#B4BBC6' }}>{val ?? ph}</div>
);

const M1_Hook: Page = () => (
  <Frame mod={1} kind="exercice">
    <Title>Qu’est-ce qui coince dans ce formulaire ?</Title>
    <Lede w={800}>Cinq problèmes se cachent ici : dites-les à voix haute.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 980, top: 200, width: 640, height: 760, boxSizing: 'border-box', background: '#fff', borderRadius: 8, boxShadow: SHADOW, padding: '30px 40px', ...dl(150) }}>
      <div style={{ fontFamily: '"Times New Roman", serif', fontSize: 34, fontWeight: 700, color: '#333' }}>CRÉER VOTRE COMPTE</div>
      <div style={{ marginTop: 14, padding: '10px 14px', background: '#FDE2E2', color: '#C62828', fontSize: 19, fontFamily: mono }}>Erreur 422 : requête invalide</div>
      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <BadField ph="Nom" val="Claire Martin" />
        <BadField ph="Adresse électronique" val="claire.martin@exemple.fr" />
        <BadField ph="Mot de passe" val="••••••••" />
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ fontSize: 19, color: '#555', width: 150 }}>Né(e) le *</span>
          {['JJ ▾', 'MM ▾', 'AAAA ▾'].map((t) => (
            <div key={t} style={{ height: 46, padding: '0 14px', borderRadius: 4, boxShadow: 'inset 0 0 0 1.5px #C9CED6', display: 'flex', alignItems: 'center', fontSize: 19, color: '#888' }}>{t}</div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 16, color: '#999' }}>
          <span style={{ width: 18, height: 18, boxShadow: 'inset 0 0 0 1.5px #999' }} /> J’accepte les CGU et de recevoir des offres de nos partenaires
        </div>
      </div>
      <div style={{ position: 'absolute', left: 40, right: 40, bottom: 34, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ padding: '16px 46px', background: C.rasp, color: '#fff', fontWeight: 700, fontSize: 24, borderRadius: 6 }}>ANNULER</div>
        <div style={{ padding: '10px 18px', background: '#E5E5E5', color: '#9A9A9A', fontSize: 18, borderRadius: 4 }}>valider</div>
      </div>
    </div>
    <HotspotBoard
      x={120}
      y={252}
      w={780}
      title="Problèmes repérés"
      intro={
        <>
          <Card tone="blue" icon="search" title="Votre regard de développeur" style={{ marginBottom: 14 }}>
            Tout fonctionne : le formulaire envoie bien les données. Et pourtant, beaucoup abandonneront avant la fin.
          </Card>
          <Hint>Cliquez les pastilles 1 à 5 : chaque explication s’affiche ici, à côté du formulaire.</Hint>
        </>
      }
      done={
        <Callout title="Retenez" tone="yellow" size={21} style={{ padding: '10px 22px' }}>
          Un logiciel peut être <strong>correct</strong> et pourtant <strong>difficile à utiliser</strong>. C’est tout le sujet de ces deux jours.
        </Callout>
      }
    >
      <Hotspot n={1} x={1580} y={364} title="Le libellé disparaît">
      Le nom du champ n’est qu’un texte d’exemple : une fois rempli, on ne sait plus ce qu’on a saisi où.
      </Hotspot>
      <Hotspot n={2} x={1580} y={500} title="Règles du mot de passe cachées">
      Les contraintes (longueur, caractères) n’apparaissent qu’après l’échec, sous forme d’« erreur 422 ».
      </Hotspot>
      <Hotspot n={3} x={1012} y={312} title="Erreur incompréhensible">
      Un code technique, en rouge seulement, loin du champ concerné : l’utilisateur ne sait ni quoi corriger, ni où.
      </Hotspot>
      <Hotspot n={4} x={1580} y={566} title="Une donnée inutile, obligatoire">
      Pourquoi une date de naissance pour emprunter un livre ? Chaque champ en trop fait abandonner.
      </Hotspot>
      <Hotspot n={5} x={1040} y={888} title="L’action principale est la plus discrète">
      « Annuler » crie en couleur, « valider » est gris et minuscule : on clique au mauvais endroit.
      </Hotspot>
    </HotspotBoard>
  </Frame>
);

// ─── UX: definition + honeycomb ─────────────────────────────────────────────
const Hex = ({ cx, cy, r, tone, label, sub, d }: { cx: number; cy: number; r: number; tone: Tone; label: string; sub: string; d: number }) => {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
  }).join(' ');
  return (
    <g className={A.pop} style={{ transformBox: 'fill-box', transformOrigin: 'center', ...dl(d) }}>
      <polygon points={pts} fill={T[tone].bg} stroke={STRONG[tone]} strokeWidth={4} />
      <text x={cx} y={cy - 4} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 25, fill: T[tone].fg }}>
        {label}
      </text>
      <text x={cx} y={cy + 26} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-body)', fontSize: 17, fill: C.soft }}>
        {sub}
      </text>
    </g>
  );
};

const M1_UX: Page = () => {
  const r = 112;
  const dx = r * Math.sqrt(3);
  const cx = 470;
  const cy = 380;
  const cells: [number, number, Tone, string, string][] = [
    [cx, cy, 'rasp', 'Précieux', 'crée de la valeur'],
    [cx - dx / 2, cy - r * 1.5, 'blue', 'Utile', 'répond à un besoin'],
    [cx + dx / 2, cy - r * 1.5, 'teal', 'Utilisable', 'facile à utiliser'],
    [cx + dx, cy, 'violet', 'Désirable', 'donne envie'],
    [cx + dx / 2, cy + r * 1.5, 'green', 'Trouvable', 'on s’y repère'],
    [cx - dx / 2, cy + r * 1.5, 'yellow', 'Accessible', 'pour tous'],
    [cx - dx, cy, 'grey', 'Crédible', 'inspire confiance'],
  ];
  return (
    <Frame mod={1}>
      <Title>L’UX, l’expérience utilisateur</Title>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 220, width: 780, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '34px 38px', ...dl(100) }}>
        <Eyebrow c={C.blue}>Définition · norme ISO 9241-210</Eyebrow>
        <div style={{ marginTop: 16, fontFamily: display, fontWeight: 600, fontSize: 31, lineHeight: 1.35, color: C.ink }}>
          « Les perceptions et réactions d’une personne qui résultent de l’utilisation, ou de l’anticipation de l’utilisation, d’un produit, d’un système ou d’un service. »
        </div>
        <div style={{ marginTop: 22, fontSize: 24, lineHeight: 1.45, color: C.soft }}>
          Avant, pendant et <strong>après</strong> l’usage : trouver l’appli, la comprendre, réussir sa tâche, recevoir la confirmation, revenir.
        </div>
      </div>
      <Callout cls={A.in} title="Origine" tone="blue" icon="bulb" size={24} style={{ position: 'absolute', left: 120, top: 740, width: 780, ...dl(300) }}>
        Le terme est popularisé par Don Norman chez Apple dans les années 1990 pour couvrir <strong>toute</strong> l’expérience, pas seulement l’écran.
      </Callout>
      <svg width={940} height={760} viewBox="0 0 940 760" style={{ position: 'absolute', left: 940, top: 200, overflow: 'visible' }}>
        {cells.map(([x, y, tone, l, s], i) => (
          <Hex key={l} cx={x} cy={y} r={r - 4} tone={tone} label={l} sub={s} d={350 + i * 140} />
        ))}
      </svg>
      <div className={A.fade} style={{ position: 'absolute', left: 1010, top: 925, fontSize: 21, color: C.muted, ...dl(1400) }}>
        Le nid d’abeille de l’UX · Peter Morville (2004)
      </div>
    </Frame>
  );
};

// ─── UI: anatomy of a screen (interactive) ──────────────────────────────────
// Phone at (760, 250), scale 0.9 → screen origin (770.8, 260.8). The screen is
// laid out absolutely so every zone (and arrow end) is exact.
type UiSt = { cov: 'ok' | 'none' | 'broken'; typo: 'hier' | 'flat'; avail: 'ok' | 'out' | 'dot'; grid: 'off' | 'on' | 'tight'; btn: 'normal' | 'hover' | 'press' | 'disabled' | 'loading'; nav: 'tabs' | 'burger' };
const UI_ST0: UiSt = { cov: 'ok', typo: 'hier', avail: 'ok', grid: 'off', btn: 'normal', nav: 'tabs' };

const UiScreen = ({ st, sel }: { st: UiSt; sel: number }) => {
  const pad = st.grid === 'tight' ? 4 : 22;
  const flat = st.typo === 'flat';
  const out = st.avail === 'out';
  const bk = BOOKS[0];
  const btnBg = st.btn === 'disabled' ? '#C9D1CD' : st.btn === 'hover' ? '#17634A' : st.btn === 'press' ? '#0F4E3A' : TL.green;
  const zones: Record<number, [number, number, number, number]> = {
    1: [109, 96, 142, 202],
    2: [pad - 6, 302, 268, 74],
    3: [pad - 6, 374, 300, 40],
    4: [3, 92, 354, 384],
    5: [14, 550, 332, 64],
    6: st.nav === 'tabs' ? [2, 682, 356, 76] : [292, 48, 60, 46],
  };
  const z = zones[sel];
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff', fontFamily: body }}>
      <TlStatus fid="ui" />
      {/* header */}
      <div style={{ position: 'absolute', left: Math.max(6, pad - 10), right: Math.max(6, pad - 10), top: 50, height: 40, display: 'flex', alignItems: 'center', gap: 10 }}>
        <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={TL.ink} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 5l-7 7 7 7" />
        </svg>
        <span style={{ fontSize: 16, fontWeight: 700, color: TL.ink, flex: 1 }}>Fiche du livre</span>
        {st.nav === 'burger' ? (
          <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke={TL.ink} strokeWidth={2.4} strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        ) : null}
      </div>
      {/* cover band */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 92, height: 208, background: TL.bg }} />
      <div style={{ position: 'absolute', left: 115, top: 102, width: 130, height: 190 }}>
        {st.cov === 'ok' ? (
          <Cover fid="ui" w={130} h={190} t={bk.t} c1={bk.c1} c2={bk.c2} />
        ) : st.cov === 'broken' ? (
          <div style={{ width: 130, height: 190, boxSizing: 'border-box', borderRadius: 6, border: '2px dashed #C3CAC6', background: '#EEF1EF', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 10, textAlign: 'center' }}>
            <Icon name="image" size={34} color="#9AA6A0" />
            <span style={{ fontSize: 11.5, lineHeight: 1.3, color: TL.soft }}>alt : « Couverture de L’Étranger, d’Albert Camus »</span>
          </div>
        ) : null}
      </div>
      {/* title + meta */}
      <div style={{ position: 'absolute', left: pad, right: pad, top: flat ? 316 : 308 }}>
        <div style={{ fontSize: flat ? 15 : 26, fontWeight: flat ? 400 : 700, color: flat ? TL.soft : TL.ink, fontFamily: flat ? body : '"Georgia", serif', lineHeight: 1.2, transition: 'font-size 300ms ease' }}>{bk.t}</div>
        <div style={{ fontSize: 15, color: TL.soft, marginTop: 4 }}>Albert Camus · Roman · 1942</div>
      </div>
      {/* availability */}
      <div style={{ position: 'absolute', left: pad, top: 382 }}>
        {st.avail === 'dot' ? (
          <span style={{ display: 'inline-block', width: 14, height: 14, borderRadius: 99, background: TL.green, marginTop: 6 }} />
        ) : (
          <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: 99, fontSize: flat ? 14 : 13.5, fontWeight: flat ? 400 : 700, background: out ? '#FBE6E0' : TL.greenSoft, color: out ? '#B23A17' : TL.green }}>
            {out ? '● Indisponible · retour prévu le 12 déc.' : '● Disponible · 2 exemplaires'}
          </span>
        )}
      </div>
      <div style={{ position: 'absolute', left: pad, right: pad, top: 424, fontSize: 14, lineHeight: 1.5, color: TL.soft }}>Meursault apprend la mort de sa mère. Un roman bref et brûlant sur l’absurde.</div>
      {/* buttons */}
      <div style={{ position: 'absolute', left: pad === 4 ? 4 : 20, right: pad === 4 ? 4 : 20, top: 556 }}>
        <div style={{ height: 52, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, background: out && st.btn === 'normal' ? TL.ink : btnBg, color: st.btn === 'disabled' ? '#F4F6F5' : '#fff', fontSize: 17, fontWeight: 700, transform: st.btn === 'press' ? 'scale(0.96) translateY(2px)' : 'none', boxShadow: st.btn === 'press' ? 'inset 0 3px 6px rgba(0,0,0,.35)' : st.btn === 'hover' ? '0 8px 16px -8px rgba(15,78,58,.8)' : 'none', transition: 'all 200ms ease' }}>
          {st.btn === 'loading' ? (
            <>
              <svg className={A.spin} width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round">
                <path d="M12 3a9 9 0 1 1-9 9" />
              </svg>
              Réservation…
            </>
          ) : out ? (
            'Rejoindre la liste d’attente'
          ) : (
            'Réserver ce livre'
          )}
        </div>
        {st.btn === 'disabled' ? (
          <div style={{ marginTop: 14, textAlign: 'center', fontSize: 13.5, color: TL.soft }}>Connectez-vous pour réserver ce livre.</div>
        ) : (
          <div style={{ marginTop: 10, height: 46, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `inset 0 0 0 2px ${TL.line}`, color: TL.green, fontSize: 15, fontWeight: 600 }}>♡ Ajouter à mes envies</div>
        )}
        {st.btn === 'hover' ? (
          <div style={{ position: 'absolute', left: 230, top: 30 }}>
            <Icon name="cursor" size={30} color={TL.ink} />
          </div>
        ) : null}
      </div>
      {st.nav === 'tabs' ? <TlTabs fid="ui" cur="results" /> : null}
      {/* grid overlay */}
      {st.grid === 'on' ? (
        <>
          {[0, 338].map((x) => (
            <div key={x} style={{ position: 'absolute', left: x, top: 44, width: 22, bottom: 0, background: 'rgba(229,0,69,.16)', zIndex: 5 }} />
          ))}
          {[22, 338].map((x) => (
            <div key={x} style={{ position: 'absolute', left: x, top: 44, bottom: 0, borderLeft: '2px dashed rgba(229,0,69,.7)', zIndex: 5 }} />
          ))}
          {[300, 374, 414, 476].map((y) => (
            <div key={y} style={{ position: 'absolute', left: 22, right: 22, top: y, borderTop: '1.5px dotted rgba(229,0,69,.55)', zIndex: 5 }} />
          ))}
          <span style={{ position: 'absolute', left: 3, top: 480, fontSize: 11, fontWeight: 700, color: '#B0003A', zIndex: 6 }}>22</span>
          <span style={{ position: 'absolute', right: 3, top: 480, fontSize: 11, fontWeight: 700, color: '#B0003A', zIndex: 6 }}>22</span>
        </>
      ) : null}
      {/* focus ring on the selected zone */}
      {z ? <div style={{ position: 'absolute', left: z[0], top: z[1], width: z[2], height: z[3], borderRadius: 12, boxShadow: `0 0 0 3px ${C.rasp}, 0 0 0 9px rgba(229,0,69,.18)`, zIndex: 8, pointerEvents: 'none', transition: 'all 300ms ease' }} /> : null}
    </div>
  );
};

type UiKey = keyof UiSt;
type UiPartDef = { n: number; key: UiKey; title: string; x: number; y: number; opts: readonly (readonly [string, string])[]; why: Record<string, string> };
const UI_PARTS: UiPartDef[] = [
  { n: 1, key: 'cov', title: 'Images et médias', x: 120, y: 290, opts: [['ok', 'Couverture'], ['none', 'Sans image'], ['broken', 'Image cassée']], why: { ok: 'Couverture, illustrations, photos : informent et donnent le ton.', none: 'Sans image, la page perd son repère : le titre doit tout porter.', broken: 'Image indisponible : prévoir un repli (fond neutre) et un texte alternatif.' } },
  { n: 2, key: 'typo', title: 'Typographie', x: 120, y: 500, opts: [['hier', 'Hiérarchie'], ['flat', 'Tout pareil']], why: { hier: 'Familles, tailles, graisses : créent la hiérarchie.', flat: 'Tout à la même taille : plus rien ne dit par où commencer.' } },
  { n: 3, key: 'avail', title: 'Couleur et états', x: 120, y: 710, opts: [['ok', 'Disponible'], ['out', 'Indisponible'], ['dot', 'Couleur seule']], why: { ok: '« Disponible » en vert : un sens, pas une décoration.', out: 'Autre état, autre couleur… et une autre action : la liste d’attente.', dot: 'Un point vert sans texte : illisible pour 8 % des hommes (daltonisme).' } },
  { n: 4, key: 'grid', title: 'Mise en page et espacement', x: 1280, y: 290, opts: [['off', 'Normal'], ['on', 'Grille et marges'], ['tight', 'Sans marges']], why: { off: 'Grille, marges, alignements : ce qui respire et ce qui se groupe.', on: 'Marges de 22 px, tout aligné sur une même colonne de gauche.', tight: 'Sans marges, le texte colle aux bords : pénible à lire, aspect bâclé.' } },
  { n: 5, key: 'btn', title: 'Composants', x: 1280, y: 520, opts: [['normal', 'Normal'], ['hover', 'Survol'], ['press', 'Pressé'], ['disabled', 'Désactivé'], ['loading', 'Chargement']], why: { normal: 'Boutons, champs, cartes : chaque état se conçoit, puis se code.', hover: 'Survol : la couleur fonce, le pointeur confirme que c’est cliquable.', press: 'Pressé : le bouton s’enfonce, l’action est prise en compte.', disabled: 'Désactivé : grisé, et l’on explique pourquoi juste à côté.', loading: 'Chargement : un indicateur, et pas de double réservation.' } },
  { n: 6, key: 'nav', title: 'Icônes et navigation', x: 1280, y: 750, opts: [['tabs', 'Onglets'], ['burger', 'Menu caché']], why: { tabs: 'Une barre d’onglets que l’on reconnaît sans réfléchir.', burger: 'Menu caché : de la place gagnée, mais « Mes prêts » devient introuvable.' } },
];

const UiPart = ({ p, st, set, sel, onSel }: { p: UiPartDef; st: UiSt; set: (k: UiKey, v: string) => void; sel: boolean; onSel: () => void }) => (
  <div
    className={b.on(p.n)}
    data-osd-interactive
    onClick={(e) => {
      e.stopPropagation();
      onSel();
    }}
    style={{ position: 'absolute', left: p.x, top: p.y, width: p.x > 1000 ? 520 : 500, boxSizing: 'border-box', background: C.card, borderRadius: 16, boxShadow: sel ? `0 0 0 3px ${C.rasp}, ${SHADOW_SM}` : SHADOW_SM, padding: '14px 20px', cursor: 'pointer', transition: 'box-shadow 250ms ease' }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Num n={p.n} size={32} />
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 23, color: C.ink }}>{p.title}</span>
    </div>
    <Seg
      options={p.opts}
      value={st[p.key] as string}
      onChange={(v) => {
        set(p.key, v);
        onSel();
      }}
      size={p.n === 5 ? 15 : 17}
      style={{ marginTop: 10 }}
    />
    <div style={{ marginTop: 8, minHeight: 54, fontSize: 19, lineHeight: 1.4, color: st[p.key] === p.opts[0][0] ? C.soft : T.rasp.fg }}>{p.why[st[p.key] as string]}</div>
  </div>
);

const M1_UI: Page = () => {
  const [st, setSt] = useState<UiSt>(UI_ST0);
  const [sel, setSel] = useState(0);
  const set = (k: UiKey, v: string) => setSt((s) => ({ ...s, [k]: v }));
  return (
    <Frame mod={1} beats={6}>
      <Title>L’UI, l’interface utilisateur</Title>
      <Lede w={1500}>Tout ce que l’on voit et manipule : la partie visible et interactive de l’expérience.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 760, top: 250, ...dl(150) }}>
        <Phone s={0.9}>
          <UiScreen st={st} sel={sel} />
        </Phone>
      </div>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <Arrow x1={620} y1={380} x2={866} y2={438} n={1} color={C.rasp} w={3} head={14} />
        <Arrow x1={620} y1={590} x2={782} y2={558} n={2} color={C.rasp} w={3} head={14} />
        <Arrow x1={620} y1={800} x2={784} y2={628} n={3} color={C.rasp} w={3} head={14} />
        <Arrow x1={1280} y1={380} x2={1092} y2={440} n={4} color={C.rasp} w={3} head={14} />
        <Arrow x1={1280} y1={610} x2={1082} y2={784} n={5} color={C.rasp} w={3} head={14} />
        <Arrow x1={1280} y1={840} x2={1092} y2={908} n={6} color={C.rasp} w={3} head={14} />
      </svg>
      {UI_PARTS.map((p) => (
        <UiPart key={p.n} p={p} st={st} set={set} sel={sel === p.n} onSel={() => setSel(p.n)} />
      ))}
      <div className={A.fade} style={{ position: 'absolute', left: 120, top: 912, ...dl(600) }}>
        <Btn
          ghost
          icon="reset"
          size={17}
          onClick={() => {
            setSt(UI_ST0);
            setSel(0);
          }}
        >
          Réinitialiser
        </Btn>
      </div>
    </Frame>
  );
};

// ─── UI vs UX ───────────────────────────────────────────────────────────────
const M1_Diff: Page = () => (
  <Frame mod={1} beats={5}>
    <Title>UI ou UX : quelle différence ?</Title>
    <Lede>Deux disciplines complémentaires : l’une se demande « est-ce que ça marche pour la personne ? », l’autre « comment ça se présente ? ».</Lede>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 300, width: 1680, ...dl(100) }}
      cols="300px 1fr 1fr"
      size={24}
      hi={1}
      head={['', <span key="x" style={{ color: C.blue }}>UX · expérience</span>, <span key="i" style={{ color: C.rasp }}>UI · interface</span>]}
      rows={[
        ['La question', 'Cette personne atteint-elle son but, facilement ?', 'Comment l’écran guide-t-il le regard et la main ?'],
        ['Le matériau', 'Besoins, parcours, contenus, contexte d’usage', 'Couleurs, typographie, composants, icônes'],
        ['Les livrables', 'Personas, parcours, wireframes, tests', 'Maquettes, design system, prototypes haute fidélité'],
        ['Le succès se mesure', 'Taux de réussite, temps, abandons, satisfaction', 'Cohérence, lisibilité, contraste, attrait'],
        ['L’analogie', 'Le trajet : on arrive à destination sans se perdre', 'Le tableau de bord : on lit et on agit sans hésiter'],
      ]}
    />
    <Callout cls={b.on(5)} title="L’un sans l’autre" tone="yellow" size={25} style={{ position: 'absolute', left: 120, top: 856, width: 1680, ...dl(300) }}>
      Une belle UI ne sauve pas un parcours confus ; une bonne UX mal présentée perd la confiance. On travaille les deux, dans cet ordre.
    </Callout>
  </Frame>
);

// ─── Garrett's five planes ──────────────────────────────────────────────────
const Plane = ({ i, name, what, tl, code }: { i: number; name: string; what: string; tl: string; code: string }) => {
  const y = 860 - i * 128;
  const c = [C.blue, C.teal, C.violet, C.amber, C.rasp][i];
  return (
    <>
      <div className={A.left} style={{ position: 'absolute', left: 120 + i * 34, top: y, width: 620 - i * 68, height: 108, boxSizing: 'border-box', borderRadius: 16, background: c, color: '#fff', padding: '16px 24px', ...dl(150 + i * 120) }}>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 28 }}>{name}</div>
        <div style={{ fontSize: 19, opacity: 0.92, marginTop: 4 }}>{what}</div>
      </div>
      <div className={b.on(i + 1)} style={{ position: 'absolute', left: 800, top: y, width: 1000, height: 108, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20, alignItems: 'center', background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '0 24px', borderLeft: `6px solid ${c}` }}>
        <div style={{ fontSize: 22, lineHeight: 1.35, color: C.ink }}>{tl}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 19, color: C.soft }}>
          <Icon name="code" size={22} color={C.muted} /> {code}
        </div>
      </div>
    </>
  );
};

const M1_Garrett: Page = () => (
  <Frame mod={1} beats={5}>
    <Title>Les cinq plans de l’expérience</Title>
    <Lede>Jesse James Garrett (2000) : on construit de l’abstrait vers le concret. Chaque plan dépend de celui du dessous.</Lede>
    <Eyebrow cls={A.fade} c={C.muted} style={{ position: 'absolute', left: 800, top: 290, ...dl(400) }}>
      Pour Bouquin · et côté code
    </Eyebrow>
    <Plane i={0} name="Stratégie" what="Objectifs et besoins" tl="Moins d’appels au guichet ; des lecteurs autonomes, de 20 à 80 ans." code="Indicateurs, priorités" />
    <Plane i={1} name="Périmètre" what="Fonctions et contenus" tl="Rechercher, réserver, choisir le retrait. Pas de paiement, pas de messagerie." code="User stories, API" />
    <Plane i={2} name="Structure" what="Parcours, architecture" tl="Accueil → Recherche → Fiche → Retrait → Confirmation." code="Routes, états, modèles" />
    <Plane i={3} name="Squelette" what="Disposition, navigation" tl="Barre d’onglets en bas ; bouton « Réserver » toujours visible." code="Layout, composants" />
    <Plane i={4} name="Surface" what="Le visuel" tl="Vert Bouquin, titres de livres en serif, couvertures en vedette." code="CSS, thème, tokens" />
  </Frame>
);

// ─── Sorting game: UI or UX? ────────────────────────────────────────────────
const SORT_ITEMS: [string, 'ui' | 'ux'][] = [
  ['Choisir la police des titres', 'ui'],
  ['Réduire l’inscription de 9 à 4 champs', 'ux'],
  ['Définir le rayon des boutons', 'ui'],
  ['Interroger 5 lecteurs de la médiathèque', 'ux'],
  ['Dessiner les icônes des onglets', 'ui'],
  ['Ordonner les étapes de réservation', 'ux'],
  ['Animer le bouton au survol', 'ui'],
  ['Rédiger un message d’erreur utile', 'ux'],
  ['Fixer la palette de couleurs', 'ui'],
  ['Mesurer le taux d’abandon', 'ux'],
];

const M1_Sort: Page = () => (
  <Frame mod={1} kind="exercice" beats={1}>
    <Title>Exercice · UI ou UX ?</Title>
    <Lede>Dites-moi où va chaque étiquette : je la déplace. Puis → pour la correction.</Lede>
    {[
      { x: 120, label: 'UI · interface', c: C.rasp, tone: 'rasp' as Tone, kind: 'ui' },
      { x: 980, label: 'UX · expérience', c: C.blue, tone: 'blue' as Tone, kind: 'ux' },
    ].map((z) => (
      <div key={z.label} className={A.in} style={{ position: 'absolute', left: z.x, top: 470, width: 820, height: 470, boxSizing: 'border-box', borderRadius: 22, background: T[z.tone].bg, boxShadow: `inset 0 0 0 3px ${mix(z.c, 40)}`, padding: '20px 28px', ...dl(200) }}>
        <Eyebrow c={T[z.tone].fg} size={24}>
          {z.label}
        </Eyebrow>
        <div className={b.fade(1)} style={{ position: 'absolute', left: 28, right: 28, bottom: 24, display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}>
          {SORT_ITEMS.filter(([, k2]) => k2 === z.kind).map(([t]) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 21, color: T[z.tone].fg }}>
              <Icon name="check" size={22} sw={3} /> {t}
            </div>
          ))}
        </div>
      </div>
    ))}
    {SORT_ITEMS.map(([t], i) => (
      <Drag key={t} x={120 + (i % 5) * 340} y={280 + Math.floor(i / 5) * 84} w={320} tone="grey" size={20}>
        {t}
      </Drag>
    ))}
  </Frame>
);

// ─── Why it matters ─────────────────────────────────────────────────────────
// ─── Cost of change simulator ───────────────────────────────────────────────
type CostStage = 'wf' | 'mq' | 'pr' | 'code' | 'rec' | 'prod';
const COST: Record<CostStage, { label: string; time: string; mins: number; who: string[]; steps: string }> = {
  wf: { label: 'Wireframe', time: '10 secondes', mins: 0.17, who: ['Vous'], steps: 'Glisser le rectangle. C’est tout.' },
  mq: { label: 'Maquette', time: '5 minutes', mins: 5, who: ['Designer'], steps: 'Déplacer, réaligner, vérifier les autres écrans.' },
  pr: { label: 'Prototype', time: '30 minutes', mins: 30, who: ['Designer', 'Relecteur'], steps: 'Refaire les liens, rejouer le parcours.' },
  code: { label: 'Code', time: '2 heures', mins: 120, who: ['Développeur', 'Revue de code'], steps: 'Composant, styles, tests, revue.' },
  rec: { label: 'Recette', time: '1 jour', mins: 480, who: ['Développeur', 'Testeur', 'Product owner'], steps: 'Ticket, correction, nouvelle recette.' },
  prod: { label: 'Production', time: '1 semaine', mins: 2400, who: ['Support', 'Product owner', 'Développeur', 'Testeur', 'Ops'], steps: 'Tickets clients, priorisation, correctif, déploiement, communication.' },
};

const CostSim = () => {
  const [st, setSt] = useState<CostStage>('wf');
  const c = COST[st];
  // log scale: 10 s → 6 %, 1 week → 100 %
  const pct = 6 + (94 * Math.log10(c.mins / 0.17)) / Math.log10(2400 / 0.17);
  const hot = c.mins >= 120;
  return (
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 752, width: 1680, height: 210, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 6px 0 0 ${C.yellow}`, padding: '20px 30px', ...dl(600) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
        <span style={{ fontFamily: display, fontWeight: 800, fontSize: 25, color: C.ink, whiteSpace: 'nowrap' }}>Simuler : déplacer un bouton, découvert…</span>
        <Seg options={(Object.keys(COST) as CostStage[]).map((k) => [k, COST[k].label] as const)} value={st} onChange={setSt} tone="yellow" size={19} />
      </div>
      <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: '1fr 520px', gap: 34, alignItems: 'center' }}>
        <div>
          <div style={{ position: 'relative', height: 40, borderRadius: 12, background: C.panel, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pct}%`, borderRadius: 12, background: hot ? `linear-gradient(90deg, ${C.amber}, ${C.coral})` : `linear-gradient(90deg, ${C.green}, ${C.yellow})`, transition: `width 700ms ${EASE}, background 400ms ease` }} />
            <span style={{ position: 'absolute', left: 16, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontFamily: display, fontWeight: 800, fontSize: 21, color: '#fff', textShadow: '0 1px 3px rgba(0,0,0,.35)' }}>{c.time}</span>
          </div>
          <div style={{ marginTop: 10, fontSize: 20, color: C.soft }}>{c.steps}</div>
        </div>
        <div>
          <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: C.muted }}>Qui est mobilisé</div>
          <div style={{ marginTop: 8, display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: 8 }}>
            {c.who.map((w, i) => (
              <span key={st + w} className={A.pop} style={{ padding: '5px 14px', borderRadius: 99, background: hot ? T.coral.bg : T.green.bg, color: hot ? T.coral.fg : T.green.fg, fontWeight: 600, fontSize: 18, ...dl(i * 90) }}>
                {w}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', right: 30, top: 24, fontSize: 16, color: C.muted }}>Ordres de grandeur, échelle logarithmique</div>
    </div>
  );
};

const M1_Why: Page = () => (
  <Frame mod={1}>
    <Title>Pourquoi c’est important pour un développeur</Title>
    <Lede>L’expérience se joue dans le code : c’est lui qui la livre, ou qui la casse.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
      <div className={A.in} style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '30px 34px', height: 420, boxSizing: 'border-box', ...dl(100) }}>
        <Stat value={<CountUp to={70} prefix="≈ " suffix=" %" />} label="des paniers d’achat en ligne sont abandonnés avant le paiement : une large part pour des raisons d’ergonomie." tone="rasp" size={96} />
        <div style={{ marginTop: 18, fontSize: 19, color: C.muted }}>Baymard Institute · moyenne de 50 études</div>
      </div>
      <div className={A.in} style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '30px 34px', height: 420, boxSizing: 'border-box', ...dl(250) }}>
        <Stat value="28 juin 2025" label="L’Acte européen sur l’accessibilité (EAA) s’applique aux nouveaux produits et services numériques : commerce en ligne, banque, transport, livres numériques…" tone="blue" size={64} />
      </div>
      <div className={A.in} style={{ background: G.rasp, color: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '30px 34px', height: 420, boxSizing: 'border-box', ...dl(400) }}>
        <Icon name="code" size={64} color="#fff" />
        <div style={{ marginTop: 20, fontFamily: display, fontWeight: 800, fontSize: 36, lineHeight: 1.15 }}>Chaque état codé est une décision UX</div>
        <div style={{ marginTop: 14, fontSize: 23, lineHeight: 1.45, opacity: 0.95 }}>Chargement, liste vide, erreur réseau, texte trop long, double clic… La maquette ne les montre pas toujours : le code, si.</div>
      </div>
    </div>
    <CostSim />
  </Frame>
);

// ─── The design process: double diamond ─────────────────────────────────────
const Quarter = ({ x, n, title, mods, children }: { x: number; n: number; title: string; mods: number[]; children: ReactNode }) => (
  <div className={b.on(n)} style={{ position: 'absolute', left: x, top: 700, width: 400 }}>
    <div style={{ fontFamily: display, fontWeight: 800, fontSize: 28, color: C.ink }}>{title}</div>
    <div style={{ marginTop: 6, fontSize: 21, lineHeight: 1.4, color: C.soft }}>{children}</div>
    <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
      {mods.map((m) => (
        <span key={m} style={{ padding: '3px 12px', borderRadius: 99, background: modC(m), color: '#fff', fontFamily: display, fontWeight: 700, fontSize: 17 }}>
          Module {m}
        </span>
      ))}
    </div>
  </div>
);

const M1_Process: Page = () => (
  <Frame mod={1} beats={5}>
    <Title>Le processus : le double diamant</Title>
    <Lede>On ouvre pour explorer, on resserre pour décider : le problème, puis la solution.</Lede>
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <path d="M140 480 L540 320 L940 480 L540 640 Z" fill={mix(C.blue, 10)} stroke={C.blue} strokeWidth={4} pathLength={1} className={A.draw} />
      <path d="M980 480 L1380 320 L1780 480 L1380 640 Z" fill={mix(C.rasp, 10)} stroke={C.rasp} strokeWidth={4} pathLength={1} className={A.draw} style={dl(300)} />
      <line x1={540} y1={320} x2={540} y2={640} stroke={C.faint} strokeWidth={2} strokeDasharray="6 8" />
      <line x1={1380} y1={320} x2={1380} y2={640} stroke={C.faint} strokeWidth={2} strokeDasharray="6 8" />
      <text x={540} y={300} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 22, fill: C.blue, letterSpacing: '0.1em' }}>
        LE BON PROBLÈME
      </text>
      <text x={1380} y={300} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 22, fill: C.rasp, letterSpacing: '0.1em' }}>
        LA BONNE SOLUTION
      </text>
      <path d="M1760 300 C 1700 246, 260 246, 180 300" fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="12 12" className={cx(A.march, b.fade(5))} />
      <polygon points="180,300 196,276 204,300" fill={C.amber} className={b.fade(5)} />
    </svg>
    <div className={b.fade(5)} style={{ position: 'absolute', left: 860, top: 238, padding: '4px 16px', borderRadius: 99, background: T.yellow.bg, color: T.yellow.fg, fontFamily: display, fontWeight: 800, fontSize: 19 }}>
      ON ITÈRE
    </div>
    <Quarter x={140} n={1} title="Découvrir" mods={[6]}>
      Observer, interroger, analyser l’existant.
    </Quarter>
    <Quarter x={560} n={2} title="Définir" mods={[4]}>
      Personas, parcours, le problème à résoudre.
    </Quarter>
    <Quarter x={980} n={3} title="Développer" mods={[4, 5]}>
      Esquisses, wireframes, prototypes.
    </Quarter>
    <Quarter x={1400} n={4} title="Livrer" mods={[6, 7, 8]}>
      Tester, itérer, intégrer dans le code.
    </Quarter>
  </Frame>
);

// ─── The developer's role ───────────────────────────────────────────────────
const M1_DevRole: Page = () => (
  <Frame mod={1}>
    <Title>Le développeur, acteur de l’UX</Title>
    <Lede>Vous n’êtes pas « en aval » du design : vous êtes dans la boucle, du premier croquis à la mise en production.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="blue" icon="alert" title="Signaler les cas limites" style={{ height: 380, ...dl(100) }}>
        Liste vide, erreur réseau, nom de 80 caractères, utilisateur sans droits : posez la question tôt.
      </Card>
      <Card cls={A.in} tone="teal" icon="gauge" title="Estimer la faisabilité" style={{ height: 380, ...dl(220) }}>
        Une animation coûteuse ? Une donnée que l’API ne fournit pas ? Dites-le dès le wireframe.
      </Card>
      <Card cls={A.in} tone="violet" icon="component" title="Faire vivre le design system" style={{ height: 380, ...dl(340) }}>
        Réutiliser les composants et les tokens, plutôt que réinventer un bouton à chaque écran.
      </Card>
      <Card cls={A.in} tone="rasp" icon="chart" title="Mesurer et remonter" style={{ height: 380, ...dl(460) }}>
        Suivre abandons, erreurs et temps de chargement ; partager ces données avec le design.
      </Card>
    </div>
    <Quote cls={A.in} style={{ position: 'absolute', left: 120, top: 760, width: 1600, ...dl(650) }} by="Le fil de ces deux jours">
      Le design n’est pas fini quand la maquette l’est : c’est le code qui livre l’expérience.
    </Quote>
  </Frame>
);

// ─── QCM ────────────────────────────────────────────────────────────────────
const M1_Qcm: Page = () => (
  <QcmPage
    mod={1}
    n={1}
    title="Diagnostiquer"
    q="L’appli de réservation est superbe, mais 40 % des utilisateurs abandonnent à l’étape du choix du lieu de retrait. Quel est le problème principal ?"
    explain="Un abandon massif à une étape précise signale un problème d’expérience : on l’observe (test utilisateur) avant de changer quoi que ce soit. Les couleurs ou le serveur ne sont que des hypothèses."
  >
    <Opt why="Piège ! Peut-être un peu… mais rien ne l’indique. Changer les couleurs sans observer, c’est parier.">Un problème d’UI : les couleurs ne donnent pas confiance</Opt>
    <Opt why="Piège ! La lenteur peut faire abandonner, mais ce serait visible partout, pas à une étape précise. À vérifier dans les mesures, pas à supposer.">Un problème de performance du serveur</Opt>
    <Opt ok why="Oui : l’étape gêne la tâche (choix incompris ? lieu non mémorisé ? information manquante ?). On observe des utilisateurs pour savoir pourquoi.">Un problème d’UX : l’étape gêne la tâche, il faut observer pourquoi</Opt>
    <Opt why="Piège ! 40 % d’abandon sur une seule étape, c’est énorme : chaque abandon est un lecteur qui rappelle le guichet.">Aucun problème : 60 % de réussite, c’est très correct</Opt>
  </QcmPage>
);

const M1_Synth: Page = () => (
  <SynthPage
    mod={1}
    title="Module 1 · Ce qu’il faut retenir"
    poste={
      <>
        Prenez un écran que vous avez codé récemment. Listez ses états : chargement, vide, erreur, succès. Lesquels ont été conçus… et lesquels improvisés ?
      </>
    }
  >
    <SynthRow n={1} tone="blue" d={100}>
      L’<strong>UX</strong>, c’est toute l’expérience ; l’<strong>UI</strong>, sa partie visible et interactive.
    </SynthRow>
    <SynthRow n={2} tone="teal" d={220}>
      On construit de l’<strong>abstrait au concret</strong> : stratégie, périmètre, structure, squelette, surface.
    </SynthRow>
    <SynthRow n={3} tone="violet" d={340}>
      Le <strong>double diamant</strong> : bien poser le problème, puis explorer et livrer la solution, en itérant.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={460}>
      Le développeur est <strong>acteur de l’UX</strong> : cas limites, faisabilité, composants, mesures.
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M1_Section, M1_Hook, M1_UX, M1_UI, M1_Diff, M1_Garrett, M1_Sort, M1_Why, M1_Process, M1_DevRole, M1_Qcm, M1_Synth];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 1 (9:30 – 10:30)

OBJECTIF — Annoncer le module : définir l'UI et l'UX, montrer pourquoi elles concernent le développeur.

DIRE — « Deux mots qu'on utilise partout, souvent l'un pour l'autre. On va les distinguer, voir comment ils s'articulent, et surtout pourquoi ils vous concernent directement, vous qui écrivez le code. »

TRANSITION — « On commence par un formulaire. »`,
  `⏱ 5 min · EXERCICE (repérage)

OBJECTIF — Faire sentir la différence entre « ça marche » et « c'est utilisable », avant toute définition.

ANIMATION — « Ce formulaire fonctionne : il envoie les données. Pourtant cinq problèmes s'y cachent. Dites-les à voix haute. » Écoutez deux ou trois réponses, cliquez la pastille correspondante à chaque problème trouvé. S'il en manque, donnez un indice (« regardez les boutons en bas »). Les explications s'affichent dans le panneau à côté de l'interface, jamais dessus ; elles s'accumulent. À 5 / 5, tout est visible et l'encadré « Retenez » apparaît ; « Tout afficher » révèle tout d'un clic, « Tout masquer » permet de rejouer l'exercice.

LES CINQ —
1. Libellé dans le champ (placeholder) : il disparaît, on ne sait plus quoi est quoi.
2. Règles du mot de passe cachées jusqu'à l'échec.
3. « Erreur 422 » : code technique, rouge seul, loin du champ.
4. Date de naissance obligatoire et inutile pour emprunter un livre.
5. « Annuler » en couleur primaire, « valider » gris et minuscule.

À SOULIGNER — « Notez que trois de ces problèmes sont des décisions de développeur : le message d'erreur, la validation, les champs obligatoires. »

TRANSITION — « Mettons des mots sur ce qu'on vient de ressentir. »`,
  `⏱ 4 min

OBJECTIF — Définir l'UX avec une référence solide et ses facettes.

DIRE — Lisez la définition ISO 9241-210. « Notez "l'anticipation" : l'expérience commence avant d'ouvrir l'appli, et continue après — la confirmation, le rappel, le retour. »

LE NID D'ABEILLE — Peter Morville, 2004. Sept qualités : utile (répond à un vrai besoin), utilisable (facile), désirable (donne envie), trouvable (on trouve l'appli et l'info dedans), accessible (pour tous, y compris en situation de handicap), crédible (on lui fait confiance) et, au centre, précieux : elle crée de la valeur, pour l'utilisateur comme pour l'organisation.

QUESTION AU GROUPE — « Pour Bouquin, laquelle de ces qualités vous paraît la plus critique ? » Écoutez deux réponses (souvent « accessible » pour Claire, 67 ans).

TRANSITION — « Et l'UI, alors ? »`,
  `⏱ 5 min

OBJECTIF — Définir l'UI par ses ingrédients, sur un écran concret, et montrer que chacun a des états.

ANIMATION — Un clic par élément (→ beat 1 à → beat 6) : images, typographie, couleur et états, mise en page, composants, navigation. Puis SIMULATION : cliquez une étiquette, sa zone s'entoure sur le téléphone ; les boutons changent l'écran en direct.

DIRE — « L'UI, c'est la partie visible et manipulable. Remarquez : chaque ingrédient a une fonction. Le vert de "Disponible" n'est pas décoratif, il signifie quelque chose. La serif des titres de livres évoque l'édition. Le bouton est en bas, à portée du pouce. »

SIMULATION — Enchaînez 4 cas, en demandant à chaque fois « qu'est-ce qui change pour Claire ? » :
1. « Image cassée » : le repli et le texte alternatif, que personne ne dessine… et que le code doit prévoir.
2. « Tout pareil » (typographie) : plus de point d'entrée pour l'œil.
3. « Indisponible », puis « Couleur seule » : l'état change l'action ; un point vert sans mot ne dit rien à un daltonien.
4. Composants : « Survol », « Pressé », « Désactivé », « Chargement » : quatre états, quatre décisions de code. « Menu caché » : la place gagnée se paie en découvrabilité.
Terminez par « Réinitialiser ».

LIEN DEV — « Chacun de ces ingrédients deviendra du code : des tokens de couleur, une échelle typographique, des composants. On y revient au module 7. »

TRANSITION — « Mettons-les côte à côte. »`,
  `⏱ 4 min

OBJECTIF — Distinguer clairement les deux disciplines sans les opposer.

ANIMATION — Une ligne par clic (→ beat 1 à → beat 4), puis l'encadré (→ beat 5).

DIRE — Commentez chaque ligne. Sur l'analogie : « L'UX, c'est le trajet : arriver à destination sans se perdre. L'UI, c'est le tableau de bord : lire et agir sans hésiter. Une belle voiture sur une route sans panneaux… »

À SOULIGNER — « Dans cet ordre » : d'abord le parcours (UX), ensuite l'habillage (UI). C'est exactement l'ordre de nos ateliers : wireframes gris d'abord, couleurs ensuite.

TRANSITION — « Un modèle classique résume tout ça : les cinq plans. »`,
  `⏱ 4 min

OBJECTIF — Donner une grille de lecture : de l'abstrait au concret, chaque plan contraint le suivant.

ANIMATION — Les cinq plans sont affichés. Un clic par plan (→ beat 1 à → beat 5), de bas en haut, révèle l'exemple Bouquin et l'équivalent côté code.

DIRE — « Jesse James Garrett, 2000, "The Elements of User Experience". En bas, la stratégie : pourquoi on fait cette appli. Puis le périmètre : ce qu'elle fait — et ce qu'elle ne fait pas. La structure : les parcours. Le squelette : la disposition. La surface : le visuel. »

LIEN DEV — « Vous reconnaissez votre propre pile : objectifs, user stories, routes, composants, CSS. Changer un plan du bas oblige à revoir tous ceux du dessus. »

TRANSITION — « À vous de jouer : UI ou UX ? »`,
  `⏱ 7 min · EXERCICE (tri)

OBJECTIF — Vérifier que la distinction est acquise, et faire émerger les zones grises.

ANIMATION — « Dites-moi où va chaque étiquette. » Lisez-les une à une, demandez à un participant par son prénom, déplacez l'étiquette selon sa réponse. Si quelqu'un n'est pas d'accord, laissez-le argumenter 20 secondes. Double-clic sur une étiquette = retour à sa place. Puis → beat 1 : la correction apparaît dans chaque zone.

CORRECTION — UI : police, rayon des boutons, icônes, animation au survol, palette. UX : réduire l'inscription, interroger des lecteurs, ordonner la réservation, message d'erreur utile, mesurer l'abandon.

DÉBAT ATTENDU — « Le message d'erreur » : c'est de l'UX writing — le contenu aide à réussir la tâche ; sa mise en forme (couleur, icône) relève de l'UI. « L'animation » : UI, mais elle sert l'UX si elle confirme une action. Concluez : « La frontière est floue, et c'est normal : ce qui compte, c'est de se poser les deux questions. »

TRANSITION — « Pourquoi tout ça compte, chiffres à l'appui. »`,
  `⏱ 5 min

OBJECTIF — Donner des raisons concrètes, métier et réglementaires, de s'en soucier ; faire sentir le coût d'une correction tardive.

DIRE —
• « Environ 70 % des paniers en ligne sont abandonnés, selon la moyenne de 50 études compilées par le Baymard Institute. Une partie est inévitable (on compare les prix), mais une large part vient de l'ergonomie : compte obligatoire, frais découverts tard, formulaire trop long. »
• « Depuis le 28 juin 2025, l'Acte européen sur l'accessibilité s'applique aux nouveaux produits et services numériques : commerce en ligne, banque, transport, livres numériques… En France, il s'ajoute au RGAA pour le secteur public. L'accessibilité devient une exigence légale, et elle se code. »
• « Chaque état codé est une décision UX. »

SIMULATION — Le bandeau du bas. Cliquez les étapes une à une, de « Wireframe » à « Production » : la barre s'allonge (échelle logarithmique) et les personnes mobilisées s'ajoutent. « Le même déplacement de bouton : dix secondes sur un wireframe, une semaine et cinq personnes en production. » Demandez : « Votre dernier correctif d'ergonomie en production, il a coûté combien ? » (réponses au micro ou dans le Chat). Précisez que ce sont des ordres de grandeur, pas une mesure.

À VÉRIFIER AVANT CHAQUE SESSION — le chiffre Baymard (baymard.com/lists/cart-abandonment-rate) est mis à jour régulièrement.

TRANSITION — « Comment s'organise un projet de conception ? »`,
  `⏱ 4 min

OBJECTIF — Situer le processus de conception et le plan de la formation.

ANIMATION — Les diamants se dessinent. Un clic par phase (→ beat 1 à → beat 4), puis → beat 5 : la flèche « On itère ».

DIRE — « Le Design Council britannique a formalisé ce modèle en 2005. Premier diamant : trouver le bon problème. On ouvre (découvrir : observer, interroger), on resserre (définir : personas, problème). Deuxième diamant : la bonne solution. On ouvre (développer : esquisses, wireframes, prototypes), on resserre (livrer : tester, intégrer). »

« Et ce n'est pas linéaire : un test peut renvoyer au tout début. »

À SOULIGNER — Les pastilles de couleur : chaque phase correspond à nos modules. « Le brief Bouquin vous donne déjà la découverte ; vous ferez surtout le deuxième diamant. »

TRANSITION — « Et vous, développeurs, où êtes-vous dans ce schéma ? Partout. »`,
  `⏱ 3 min

OBJECTIF — Positionner le développeur comme acteur de l'UX.

DIRE — Commentez les quatre cartes avec un exemple vécu (À PERSONNALISER).
• Cas limites : « La maquette montre trois résultats bien alignés. Et s'il y en a zéro ? Et 2 000 ? »
• Faisabilité : « Le designer imagine un filtre instantané ; l'API met 3 secondes. Mieux vaut le dire au wireframe qu'à la recette. »
• Design system : « Un bouton recodé à chaque écran, c'est 12 boutons légèrement différents. »
• Mesures : « Vous avez les logs et les analytics : vous voyez où les gens abandonnent. »

TRANSITION — « Vérifions avec un cas. »`,
  `⏱ 3 min · QCM

ANIMATION — Lisez la question. Les participants annoncent une lettre à voix haute ; cliquez la réponse majoritaire, puis les autres pour les pièges. → beat 1 : bonne réponse ; → beat 2 : l'essentiel.

RÉPONSE — C.
• A ✗ — Hypothèse sans preuve.
• B ✗ — La lenteur serait visible partout ; à vérifier dans les mesures.
• C ✓ — Abandon à une étape précise = problème d'expérience : on observe pourquoi.
• D ✗ — 40 % d'abandon sur une étape, c'est énorme.

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points. Puis la carte « Dès lundi » : « Prenez un écran que vous avez codé récemment, listez ses états. Lesquels ont été conçus, lesquels improvisés ? C'est souvent là que l'UX se perd. »

TRANSITION — « Pause de 15 minutes. Ensuite : les principes visuels qui font qu'une interface se lit sans effort. »`,
];
// @@NOTES-END
