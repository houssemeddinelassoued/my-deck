// ─── Module 7 · Agents et orchestration ─────────────────────────────────────
const M7_Divider: Page = () => (
  <Section
    n={7}
    title={
      <>
        Agents
        <br />
        et orchestration
      </>
    }
    sub="Un agent par rôle, un contexte par agent. Quand plusieurs agents valent mieux qu’un, et quand ils coûtent trop cher."
    dur="J3 · 9:15 – 11:30"
    labs={<Tag tone="green" size={19}>Atelier 6 · 3 sous-agents, 1 PR</Tag>}
  >
    <SecItem n={1}>Le sous-agent : un contexte isolé (simulation)</SecItem>
    <SecItem n={2}>Définir un sous-agent dans les trois outils</SecItem>
    <SecItem n={3}>Cinq patterns d’orchestration (simulations)</SecItem>
    <SecItem n={4}>En parallèle avec les worktrees, et dans le cloud</SecItem>
    <SecItem n={5}>Atelier 6 : explorateur, implémenteur, relecteur</SecItem>
  </Section>
);
M7_Divider.transition = BLOOM;

// ─── Contexte isolé (simulation) ────────────────────────────────────────────
const M7Bar = ({ label, used, max = 200, tone, note }: { label: string; used: number; max?: number; tone: Tone; note: string }) => (
  <div style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '20px 26px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 26, color: C.navy }}>{label}</span>
      <span style={{ fontFamily: mono, fontSize: 24, fontWeight: 700, color: used / max > 0.5 ? C.coral : T[tone].fg }}>
        {used} k / {max} k
      </span>
    </div>
    <div style={{ marginTop: 12, height: 26, borderRadius: 13, background: C.panel, overflow: 'hidden' }}>
      <div style={{ width: `${(used / max) * 100}%`, height: '100%', background: used / max > 0.5 ? STRONG.coral : STRONG[tone], transition: `width 900ms ${EASE}` }} />
    </div>
    <div style={{ marginTop: 10, fontSize: 19, color: C.muted, minHeight: 26 }}>{note}</div>
  </div>
);

const M7_Isole: Page = () => {
  const [del, setDel] = useState(true);
  const [run, setRun] = useState(false);
  const main = run ? (del ? 32 : 115) : 30;
  const sub = run && del ? 85 : 0;
  return (
    <Frame mod={7}>
      <Title>Le sous-agent : il lit beaucoup, il rend peu</Title>
      <Lede>« Comment marche la tarification ? » : 34 fichiers à lire. Où ces 85 k tokens atterrissent-ils ?</Lede>
      <div style={{ position: 'absolute', left: 120, top: 262, width: 1080, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <M7Bar label="Contexte principal" used={main} tone="navy" note={!run ? 'Votre session : AGENTS.md, plan, échanges.' : del ? '+ 2 k : le résumé d’une page renvoyé par le sous-agent.' : '+ 85 k de fichiers lus : la place manque pour coder.'} />
        <M7Bar label="Contexte du sous-agent" used={sub} tone="teal" note={!del ? 'Pas de sous-agent.' : run ? 'Il a tout lu, il a résumé, son contexte est jeté.' : 'Démarre vide, avec sa propre consigne.'} />
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1260, top: 262, width: 540, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Toggle
            on={del}
            onChange={(v) => {
              setDel(v);
              setRun(false);
            }}
            label="Déléguer à un sous-agent"
            tone="teal"
            size={22}
          />
          <div style={{ display: 'flex', gap: 10 }}>
            <Btn size={20} icon="play" disabled={run} onClick={() => setRun(true)}>
              Explorer
            </Btn>
            <Btn size={20} icon="reset" ghost onClick={() => setRun(false)}>
              Rejouer
            </Btn>
          </div>
        </div>
        <Card icon="bulb" tone="yellow" title="Ce qui se transmet" size={21} pad={22}>
          Une consigne à l’aller, une conclusion au retour. Rien d’autre : le sous-agent ne voit pas votre conversation.
        </Card>
      </div>
      <div className={A.fade} style={{ position: 'absolute', left: 120, top: 700, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 22, ...dl(400) }}>
        <Card icon="search" tone="teal" title="Explorer" size={21} pad={22}>
          Lire beaucoup pour répondre peu : le cas idéal.
        </Card>
        <Card icon="shield" tone="navy" title="Restreindre" size={21} pad={22}>
          Un relecteur sans droit d’écriture ne peut rien casser.
        </Card>
        <Card icon="alert" tone="coral" title="Le piège" size={21} pad={22}>
          Une consigne floue à l’aller : il ne peut pas vous demander de précision.
        </Card>
      </div>
    </Frame>
  );
};

// ─── Définir un sous-agent ──────────────────────────────────────────────────
const M7_Definir: Page = () => (
  <Frame mod={7}>
    <Title>Définir un sous-agent : un rôle, des outils, une consigne</Title>
    <Lede>Même idée dans les trois outils : un fichier par rôle, versionné dans le dépôt. Ici, un relecteur qui ne modifie rien.</Lede>
    <LangTabs initial="Claude Code" cls={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1100 }}>
      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        <LangBtn lang="Copilot" tone="blue" />
        <LangBtn lang="Claude Code" tone="coral" />
        <LangBtn lang="Codex" tone="green" />
      </div>
      <LangPane lang="Copilot">
        <CodeDark file=".github/agents/relecteur.agent.md" size={20}>
          <span style={{ color: '#7C86A8' }}>---</span>
          {'\n'}
          <Ck>description</Ck>: Relit un diff avant PR, sans rien modifier.
          {'\n'}
          <Ck>tools</Ck>: [<Cs>'read'</Cs>, <Cs>'search'</Cs>]{'\n'}
          <span style={{ color: '#7C86A8' }}>---</span>
          {'\n'}Tu relis, tu ne modifies jamais.{'\n'}Checklist : périmètre, tests, dépendances,{'\n'}erreurs avalées, fuseaux horaires.
        </CodeDark>
      </LangPane>
      <LangPane lang="Claude Code">
        <CodeDark file=".claude/agents/relecteur.md" size={20}>
          <span style={{ color: '#7C86A8' }}>---</span>
          {'\n'}
          <Ck>name</Ck>: relecteur
          {'\n'}
          <Ck>description</Ck>: Relit un diff avant PR. À utiliser
          {'\n'}
          {'  '}après chaque implémentation.
          {'\n'}
          <Ck>tools</Ck>: Read, Grep, Glob
          {'\n'}
          <span style={{ color: '#7C86A8' }}>---</span>
          {'\n'}Tu relis, tu ne modifies jamais. Checklist : …
        </CodeDark>
      </LangPane>
      <LangPane lang="Codex">
        <CodeDark file=".codex/agents/relecteur.toml" size={20}>
          name = <Cs>"relecteur"</Cs>
          {'\n'}description = <Cs>"Relit un diff avant PR, sans rien modifier."</Cs>
          {'\n'}developer_instructions = <Cs>"""</Cs>
          {'\n'}
          <Cs>Tu relis, tu ne modifies jamais. Checklist : …</Cs>
          {'\n'}
          <Cs>"""</Cs>
        </CodeDark>
        <div style={{ marginTop: 12, fontSize: 19, color: C.soft }}>Format récent : vérifiez les champs reconnus par votre version.</div>
      </LangPane>
    </LangTabs>
    <div style={{ position: 'absolute', left: 1280, top: 262, width: 520, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="target" tone="violet" title="La description déclenche" size={21} pad={22} cls={A.right} style={dl(200)}>
        Comme une skill : l’agent principal délègue quand la description correspond. « À utiliser après chaque implémentation. »
      </Card>
      <Card icon="lock" tone="navy" title="Les outils limitent" size={21} pad={22} cls={A.right} style={dl(350)}>
        Lecture seule pour l’explorateur et le relecteur : la garantie vient de la liste d’outils, pas de la consigne.
      </Card>
    </div>
  </Frame>
);

// ─── Cinq patterns (simulation) ─────────────────────────────────────────────
type M7Node = { id: string; label: string; x: number; y: number; tone: Tone };
const M7_PATTERNS: { name: string; icon: IconName; nodes: M7Node[]; edges: [string, string][]; loop?: boolean; when: string; ex: string; risk: string }[] = [
  {
    name: 'Chaîne',
    icon: 'arrow',
    nodes: [
      { id: 'a', label: 'Spec', x: 20, y: 180, tone: 'blue' },
      { id: 'b', label: 'Tests', x: 270, y: 180, tone: 'coral' },
      { id: 'c', label: 'Code', x: 520, y: 180, tone: 'violet' },
      { id: 'd', label: 'Revue', x: 770, y: 180, tone: 'green' },
    ],
    edges: [['a', 'b'], ['b', 'c'], ['c', 'd']],
    when: 'Des étapes fixes, chacune vérifiable avant la suivante.',
    ex: 'Le workflow d’hier : spec, tests rouges, code, revue.',
    risk: 'Une erreur en amont se propage : un contrôle entre chaque étape.',
  },
  {
    name: 'Routage',
    icon: 'route',
    nodes: [
      { id: 'a', label: 'Issue', x: 20, y: 180, tone: 'grey' },
      { id: 'r', label: 'Routeur', x: 300, y: 180, tone: 'navy' },
      { id: 'f', label: 'Front', x: 650, y: 40, tone: 'blue' },
      { id: 'p', label: 'API', x: 650, y: 180, tone: 'teal' },
      { id: 'd', label: 'Docs', x: 650, y: 320, tone: 'violet' },
    ],
    edges: [['a', 'r'], ['r', 'f'], ['r', 'p'], ['r', 'd']],
    when: 'Des demandes de natures différentes, chacune avec son spécialiste.',
    ex: 'Trier les issues d’Escale vers l’agent front, API ou documentation.',
    risk: 'Un mauvais aiguillage : prévoir la sortie « je ne sais pas » vers un humain.',
  },
  {
    name: 'Parallèle',
    icon: 'layers',
    nodes: [
      { id: 'o', label: 'Diff', x: 20, y: 180, tone: 'grey' },
      { id: 's', label: 'Sécurité', x: 340, y: 40, tone: 'coral' },
      { id: 'p', label: 'Perf', x: 340, y: 180, tone: 'yellow' },
      { id: 't', label: 'Tests', x: 340, y: 320, tone: 'green' },
      { id: 'f', label: 'Synthèse', x: 700, y: 180, tone: 'navy' },
    ],
    edges: [['o', 's'], ['o', 'p'], ['o', 't'], ['s', 'f'], ['p', 'f'], ['t', 'f']],
    when: 'Des sous-tâches indépendantes, ou plusieurs regards sur la même chose.',
    ex: 'Trois relecteurs spécialisés sur la même PR, puis une synthèse.',
    risk: 'Tokens multipliés par le nombre d’agents ; synthèse à vérifier.',
  },
  {
    name: 'Orchestrateur',
    icon: 'org',
    nodes: [
      { id: 'o', label: 'Orchestrateur', x: 20, y: 180, tone: 'navy' },
      { id: 'a', label: 'Travailleur 1', x: 450, y: 30, tone: 'teal' },
      { id: 'b', label: 'Travailleur 2', x: 450, y: 180, tone: 'teal' },
      { id: 'c', label: 'Travailleur …', x: 450, y: 330, tone: 'teal' },
    ],
    edges: [['o', 'a'], ['o', 'b'], ['o', 'c']],
    when: 'On ne sait pas à l’avance combien de sous-tâches il y aura.',
    ex: 'Migrer 40 fichiers : l’orchestrateur découpe à la volée et vérifie.',
    risk: 'Le plus coûteux et le plus dur à déboguer : à réserver aux grosses tâches.',
  },
  {
    name: 'Évaluateur',
    icon: 'loop',
    nodes: [
      { id: 'g', label: 'Générateur', x: 100, y: 180, tone: 'violet' },
      { id: 'e', label: 'Évaluateur', x: 600, y: 180, tone: 'green' },
    ],
    edges: [['g', 'e']],
    loop: true,
    when: 'Un critère d’évaluation clair, et des progrès par itérations.',
    ex: 'Les messages d’erreur de l’interface, relus jusqu’à passer la checklist d’accessibilité.',
    risk: 'Boucle sans fin : un nombre maximum de tours.',
  },
];
const M7_NW = 200;
const M7_NH = 70;

const M7_Patterns: Page = () => {
  const [pi, setPi] = useState(0);
  const p = M7_PATTERNS[pi];
  const at = (id: string) => p.nodes.find((n) => n.id === id) as M7Node;
  return (
    <Frame mod={7}>
      <Title>Cinq patterns d’orchestration</Title>
      <Lede>Du plus simple au plus coûteux. Commencez toujours par le plus simple qui suffit. Cliquez un pattern.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 14 }}>
        {M7_PATTERNS.map((q, i) => (
          <Btn key={q.name} icon={q.icon} ghost={i !== pi} size={21} onClick={() => setPi(i)} style={{ justifyContent: 'center' }}>
            {i + 1} · {q.name}
          </Btn>
        ))}
      </div>
      <div key={pi} className={k('swap')} style={{ position: 'absolute', left: 120, top: 360, width: 1000, height: 440, background: C.card, borderRadius: 22, boxShadow: SHADOW }}>
        <svg width={1000} height={440} style={{ position: 'absolute', left: 0, top: 0 }}>
          <defs>
            <marker id="m7arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill={C.faint} />
            </marker>
          </defs>
          {p.edges.map(([f, t]) => {
            const a = at(f);
            const b2 = at(t);
            return <line key={f + t} x1={a.x + M7_NW + 40} y1={a.y + M7_NH / 2 + 20} x2={b2.x + 34} y2={b2.y + M7_NH / 2 + 20} stroke={C.faint} strokeWidth={3} strokeDasharray="8 8" className={A.march} markerEnd="url(#m7arr)" />;
          })}
          {p.loop ? <path d={`M ${at('e').x + 40 + M7_NW / 2} ${at('e').y + M7_NH + 24} C ${at('e').x + 100} 400, ${at('g').x + 200} 400, ${at('g').x + 40 + M7_NW / 2} ${at('g').y + M7_NH + 24}`} fill="none" stroke={C.green} strokeWidth={3} strokeDasharray="8 8" className={A.march} markerEnd="url(#m7arr)" /> : null}
        </svg>
        {p.nodes.map((n, i) => (
          <div key={n.id} className={A.pop} style={{ ...dl(i * 90), position: 'absolute', left: n.x + 40, top: n.y + 20, width: M7_NW, height: M7_NH, boxSizing: 'border-box', borderRadius: 16, background: T[n.tone].bg, boxShadow: `inset 0 0 0 2px ${STRONG[n.tone]}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: display, fontWeight: 800, fontSize: 22, color: T[n.tone].fg }}>
            {n.label}
          </div>
        ))}
        {p.loop ? <div style={{ position: 'absolute', left: 390, top: 380, fontSize: 19, color: T.green.fg, fontWeight: 700 }}>retours → nouvelle version</div> : null}
      </div>
      <div key={`t${pi}`} className={k('swap')} style={{ position: 'absolute', left: 1180, top: 360, width: 620, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card icon="target" tone="blue" title="Quand" size={21} pad={20}>
          {p.when}
        </Card>
        <Card icon="map" tone="teal" title="Dans Escale" size={21} pad={20}>
          {p.ex}
        </Card>
        <Card icon="alert" tone="coral" title="Le risque" size={21} pad={20}>
          {p.risk}
        </Card>
      </div>
    </Frame>
  );
};

// ─── Un orchestrateur en action (simulation) ────────────────────────────────
const M7_AGENTS: { name: string; icon: IconName; tone: Tone; tools: string }[] = [
  { name: 'Orchestrateur', icon: 'org', tone: 'navy', tools: 'délègue, ouvre la PR' },
  { name: 'Explorateur', icon: 'search', tone: 'teal', tools: 'lecture seule' },
  { name: 'Implémenteur', icon: 'code', tone: 'violet', tools: 'édite, lance les tests' },
  { name: 'Relecteur', icon: 'eye', tone: 'green', tools: 'lecture seule' },
];
const M7_RUN: { a: number; msg: string; ctx: [number, number, number, number] }[] = [
  { a: 0, msg: 'Issue #57 « Exporter mes réservations en iCal ». Je délègue l’exploration.', ctx: [6, 0, 0, 0] },
  { a: 1, msg: 'Lu 34 fichiers. Réservations dans packages/domain ; dates via time.ts ; aucune lib iCal. Résumé : 1 page.', ctx: [8, 62, 0, 0] },
  { a: 0, msg: 'Plan en 4 étapes, tests d’abord. Je le transmets à l’implémenteur.', ctx: [10, 62, 0, 0] },
  { a: 2, msg: '6 tests rouges commités, puis l’export : vert. Diff de 180 lignes.', ctx: [11, 62, 48, 0] },
  { a: 3, msg: '2 remarques : fuseau horaire absent (TZID) ; virgules non échappées (RFC 5545).', ctx: [12, 62, 48, 31] },
  { a: 2, msg: 'Corrigé, 2 tests ajoutés, tout est vert.', ctx: [13, 62, 55, 31] },
  { a: 0, msg: 'PR ouverte avec le résumé, les tests et les remarques du relecteur.', ctx: [15, 62, 55, 31] },
];

const M7_Orchestre: Page = () => {
  const [st, setSt] = useState(0);
  const cur = st > 0 ? M7_RUN[st - 1] : null;
  const ctx = cur ? cur.ctx : [0, 0, 0, 0];
  return (
    <Frame mod={7}>
      <Title>Un orchestrateur et trois sous-agents, sur une issue</Title>
      <Lede>Chacun son contexte, chacun ses outils. Avancez pas à pas et regardez qui consomme quoi.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 20 }}>
        {M7_AGENTS.map((g, i) => {
          const act = cur?.a === i;
          return (
            <div key={g.name} style={{ background: act ? T[g.tone].bg : C.card, borderRadius: 20, boxShadow: act ? `inset 0 0 0 3px ${STRONG[g.tone]}, ${SHADOW}` : SHADOW, padding: '18px 20px', transition: `all 300ms ${EASE}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <IconTile name={g.icon} tone={g.tone} size={50} solid={act} />
                <div>
                  <div style={{ fontFamily: display, fontWeight: 800, fontSize: 24, color: C.navy }}>{g.name}</div>
                  <div style={{ fontSize: 17, color: C.muted }}>{g.tools}</div>
                </div>
              </div>
              <div style={{ marginTop: 14, height: 14, borderRadius: 7, background: C.panel, overflow: 'hidden' }}>
                <div style={{ width: `${(ctx[i] / 200) * 100}%`, height: '100%', background: STRONG[g.tone], transition: `width 700ms ${EASE}` }} />
              </div>
              <div style={{ marginTop: 6, fontFamily: mono, fontSize: 17, color: C.muted }}>{ctx[i]} k tokens</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 120, top: 480, width: 1180, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {M7_RUN.slice(0, st).map((r, i) => {
          const g = M7_AGENTS[r.a];
          return (
            <div key={i} className={k('swap')} style={{ display: 'grid', gridTemplateColumns: '190px minmax(0, 1fr)', gap: 14, alignItems: 'center', padding: '9px 16px', borderRadius: 14, background: C.card, boxShadow: SHADOW_SM, borderLeft: `6px solid ${STRONG[g.tone]}` }}>
              <span style={{ fontWeight: 700, fontSize: 19, color: T[g.tone].fg }}>{g.name}</span>
              <span style={{ fontSize: 19, color: C.ink, lineHeight: 1.35 }}>{r.msg}</span>
            </div>
          );
        })}
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1360, top: 480, width: 440, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <Btn size={20} icon="play" disabled={st >= M7_RUN.length} onClick={() => setSt(st + 1)}>
            Suivant
          </Btn>
          <Btn size={20} icon="reset" ghost onClick={() => setSt(0)}>
            Rejouer
          </Btn>
        </div>
        {st >= M7_RUN.length ? (
          <Callout tone="green" icon="checkCircle" title="Le contexte principal" size={21} cls={k('swap')}>
            15 k tokens au lieu de plus de 150 k : il a coordonné, sans tout lire.
          </Callout>
        ) : (
          <Hint>Le relecteur n’a pas écrit le code : il le lit avec un regard neuf.</Hint>
        )}
      </div>
    </Frame>
  );
};

const M7_Pause: Page = () => <BreakPage mod={7} title="Pause" back="Reprise dans 15 minutes : en parallèle, dans le cloud, puis votre Atelier 6." minutes={15} />;

// ─── En parallèle avec les worktrees (simulation) ───────────────────────────
const M7_LANES: { br: string; task: string; tone: Tone; conflict?: boolean }[] = [
  { br: 'tarif-weekend', task: 'Tarif du week-end', tone: 'coral', conflict: true },
  { br: 'export-csv', task: 'Export CSV admin', tone: 'teal' },
  { br: 'a11y-formulaire', task: 'Accessibilité du formulaire', tone: 'violet' },
];
const M7_WT_STEPS = [
  { t: 'Une tâche par dossier', cmd: 'git worktree add ../escale-tarif -b tarif-weekend' },
  { t: 'Une session d’agent par dossier', cmd: 'cd ../escale-tarif && claude   # ou code . / codex' },
  { t: 'Chacun teste dans son dossier', cmd: 'npm test   # trois fois, en parallèle' },
  { t: 'Fusion, une branche à la fois', cmd: 'git merge export-csv && git merge a11y-formulaire' },
  { t: 'Un conflit : on le règle à la main', cmd: 'git merge tarif-weekend   # CONFLICT tarifs.ts' },
];

const M7_Worktrees: Page = () => {
  const [st, setSt] = useState(0);
  return (
    <Frame mod={7}>
      <Title>En parallèle : un worktree par agent</Title>
      <Lede>Trois tâches indépendantes, trois dossiers, trois sessions. Vous passez de l’une à l’autre pendant qu’elles travaillent.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 262, width: 1100, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {M7_LANES.map((l, i) => {
          const pct = st === 0 ? 0 : st === 1 ? 8 : st === 2 ? 70 : 100;
          const merged = st >= 4 && !l.conflict;
          const conflict = st >= 5 && l.conflict;
          return (
            <div key={l.br} className={A.in} style={{ ...dl(i * 100), background: conflict ? T.coral.bg : merged ? T.green.bg : C.card, borderRadius: 18, boxShadow: SHADOW_SM, padding: '16px 22px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: 23, fontWeight: 700, color: C.ink }}>{l.task}</span>
                <span style={{ fontFamily: mono, fontSize: 18, color: T[l.tone].fg }}>{l.br}</span>
              </div>
              <div style={{ marginTop: 10, height: 14, borderRadius: 7, background: C.panel, overflow: 'hidden' }}>
                <div style={{ width: `${pct}%`, height: '100%', background: STRONG[l.tone], transition: `width 1200ms ${EASE}` }} />
              </div>
              <div style={{ marginTop: 6, fontSize: 18, color: conflict ? T.coral.fg : merged ? T.green.fg : C.muted, fontWeight: conflict || merged ? 700 : 400 }}>
                {conflict ? 'conflit dans packages/domain/tarifs.ts' : merged ? 'fusionnée' : st >= 3 ? 'tests verts, prête' : st >= 1 ? 'en cours' : 'à lancer'}
              </div>
            </div>
          );
        })}
        {st > 0 ? (
          <CodeDark key={st} file="Terminal" size={19} cls={k('swap')}>
            <Cc>{`# ${M7_WT_STEPS[st - 1].t}`}</Cc>
            {'\n'}
            {M7_WT_STEPS[st - 1].cmd}
          </CodeDark>
        ) : null}
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1280, top: 262, width: 520, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <Btn size={20} icon="play" disabled={st >= M7_WT_STEPS.length} onClick={() => setSt(st + 1)}>
            Étape suivante
          </Btn>
          <Btn size={20} icon="reset" ghost onClick={() => setSt(0)}>
            Rejouer
          </Btn>
        </div>
        <Card icon="bulb" tone="yellow" title="Indépendantes, vraiment ?" size={21} pad={22}>
          Deux agents qui touchent le même fichier : un conflit garanti. Découpez par zone du code.
        </Card>
        <Card icon="user" tone="navy" title="Le goulot, c’est vous" size={21} pad={22}>
          Trois agents produisent trois diffs à relire. Au-delà, la revue ne suit plus.
        </Card>
      </div>
    </Frame>
  );
};

// ─── Agents cloud ───────────────────────────────────────────────────────────
const M7_FLOW: { t: string; s: string; icon: IconName; tone: Tone }[] = [
  { t: 'Issue', s: 'claire, avec critères', icon: 'note', tone: 'grey' },
  { t: 'Agent cloud', s: 'machine isolée, votre dépôt', icon: 'cloud', tone: 'blue' },
  { t: 'Pull request', s: 'branche, commits, résumé', icon: 'git', tone: 'violet' },
  { t: 'CI', s: 'tests, lint, garde', icon: 'checkCircle', tone: 'green' },
  { t: 'Vous', s: 'revue, puis fusion', icon: 'user', tone: 'navy' },
];

const M7_Cloud: Page = () => (
  <Frame mod={7} kind="actu">
    <Title>Agents cloud : de l’issue à la pull request, sans votre poste</Title>
    <Lede>Vous confiez une issue ; un agent travaille sur une machine isolée et revient avec une pull request.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 26 }}>
      {M7_FLOW.map((f, i) => (
        <div key={f.t} className={A.in} style={{ ...dl(i * 120), position: 'relative', background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '20px 22px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textAlign: 'center' }}>
          <IconTile name={f.icon} tone={f.tone} size={56} solid />
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 25, color: C.navy }}>{f.t}</div>
          <div style={{ fontSize: 19, color: C.muted }}>{f.s}</div>
          {i < 4 ? (
            <span style={{ position: 'absolute', right: -24, top: 60, zIndex: 2 }}>
              <Icon name="arrow" size={26} color={C.faint} />
            </span>
          ) : null}
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 120, top: 520, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 22 }}>
      <Card icon="code" tone="blue" title="Copilot" size={21} pad={22} cls={A.in} style={dl(600)}>
        Assigner une issue à Copilot sur GitHub, ou lancer une tâche depuis VS Code : l’agent ouvre une PR.
      </Card>
      <Card icon="terminal" tone="coral" title="Claude Code" size={21} pad={22} cls={A.in} style={dl(700)}>
        Sessions sur le web, ou l’action GitHub déclenchée par une mention dans une issue ou une PR.
      </Card>
      <Card icon="bot" tone="green" title="Codex" size={21} pad={22} cls={A.in} style={dl(800)}>
        Tâches dans le cloud lancées depuis l’extension, le terminal ou le web, livrées en PR.
      </Card>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 800, width: 1680, ...dl(900) }}>
      <Callout tone="violet" icon="layers" title="Votre harnais voyage avec le dépôt" size={22}>
        AGENTS.md, skills, hooks, tests, CI : l’agent cloud les utilise comme vous. Un dépôt bien harnaché donne de bonnes PR ; un dépôt nu, des PR à refaire.
      </Callout>
    </div>
  </Frame>
);

// ─── Quand orchestrer ───────────────────────────────────────────────────────
const M7_Quand: Page = () => (
  <Frame mod={7}>
    <Title>Plusieurs agents : quand ça paie, quand ça coûte</Title>
    <Lede>Plus d’agents, c’est plus de tokens et plus de coordination. Le bon réflexe : un seul agent, jusqu’à preuve du contraire.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 26 }}>
      <div className={A.in} style={{ background: C.card, borderRadius: 22, boxShadow: SHADOW, padding: '24px 28px', borderTop: `7px solid ${C.green}`, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <PanelTitle icon="checkCircle" c={C.green}>
          Ça paie
        </PanelTitle>
        <Bullet tone="green" size={22}>Lire beaucoup pour conclure peu : un explorateur.</Bullet>
        <Bullet tone="green" size={22}>Un regard neuf sur un diff : un relecteur qui n’a pas codé.</Bullet>
        <Bullet tone="green" size={22}>Des tâches vraiment indépendantes : en parallèle.</Bullet>
        <Bullet tone="green" size={22}>Des petites tâches bien décrites : un agent cloud.</Bullet>
      </div>
      <div className={A.in} style={{ background: C.card, borderRadius: 22, boxShadow: SHADOW, padding: '24px 28px', borderTop: `7px solid ${C.coral}`, display: 'flex', flexDirection: 'column', gap: 14, ...dl(150) }}>
        <PanelTitle icon="alert" c={C.coral}>
          Ça coûte
        </PanelTitle>
        <Bullet tone="coral" size={22}>Chaque agent relit son contexte : tokens multipliés.</Bullet>
        <Bullet tone="coral" size={22}>Une tâche couplée découpée en morceaux : des conflits.</Bullet>
        <Bullet tone="coral" size={22}>Des agents qui se répondent en boucle sans critère de fin.</Bullet>
        <Bullet tone="coral" size={22}>Plus de diffs que vous ne pouvez en relire.</Bullet>
      </div>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(400) }}>
      <Callout tone="yellow" icon="bulb" title="Les cadres d’orchestration open source" size={22}>
        Ruflo, vibe-kanban, claude-squad… automatisent ces patterns. Comprenez-les à la main d’abord : c’est l’Atelier 6, puis le M8.
      </Callout>
    </div>
  </Frame>
);

// ─── Atelier 6 ──────────────────────────────────────────────────────────────
const M7_Lab: Page = () => (
  <LabPage
    mod={7}
    n="6"
    title="Explorateur, implémenteur, relecteur : l’export iCal"
    defi="orchestre"
    who="Individuel · 45 min"
    objective={
      <>
        Livrer l’export iCal des réservations avec <strong>deux sous-agents en lecture seule</strong> (explorateur, relecteur), et ouvrir une <strong>pull request</strong> qui en garde la trace.
      </>
    }
    where={
      <>
        Deux fichiers d’agents dans votre outil
        <br />
        Branche <Ic>atelier6</Ic>, PR sur votre dépôt
        <br />
        JOURNAL.md : tokens du contexte principal
      </>
    }
    minutes={45}
    crit={
      <>
        <CheckItem id="l6a" size={21}>npm run test:atelier6 vert</CheckItem>
        <CheckItem id="l6b" size={21}>Les deux agents sans droit d’écriture</CheckItem>
        <CheckItem id="l6c" size={21}>PR avec les remarques du relecteur</CheckItem>
      </>
    }
    suivi="Points d’étape à 10 min (agents définis ?), 25 min (résumé de l’explorateur ?), 40 min (relecture faite ?)."
  >
    <WStep n={1}>
      <strong>Définir</strong> · explorateur et relecteur, outils en lecture seule (page « Définir »).
    </WStep>
    <WStep n={2}>
      <strong>Explorer</strong> · <Pr>délègue à l’explorateur : où et comment exporter les réservations ?</Pr>
    </WStep>
    <WStep n={3}>
      <strong>Implémenter</strong> · plan, tests rouges, code : skill regle-metier et hook de garde actifs.
    </WStep>
    <WStep n={4}>
      <strong>Relire et livrer</strong> · relecteur, corrections, PR avec son résumé.
    </WStep>
  </LabPage>
);

// ─── Restitution ────────────────────────────────────────────────────────────
const M7_Restit: Page = () => (
  <Frame mod={7} kind="synthese">
    <Title>Restitution : ce que le relecteur a vu, et pas vous</Title>
    <Lede>Deux ou trois volontaires, deux minutes chacun : votre PR à l’écran, une remarque du relecteur, et vos tokens.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1040, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Row2 icon="eye" tone="green" title="La remarque du relecteur la plus utile" d={100}>
        Fuseau horaire ? Échappement ? Un test manquant ?
      </Row2>
      <Row2 icon="search" tone="teal" title="Le résumé de l’explorateur" d={200}>
        Assez précis pour planifier sans relire les fichiers ?
      </Row2>
      <Row2 icon="gauge" tone="navy" title="Le contexte principal à la fin" d={300}>
        Combien de tokens, comparé à la session de l’Atelier 3 ?
      </Row2>
    </div>
    <div style={{ position: 'absolute', left: 1220, top: 262, width: 580 }}>
      <Timer id="restit-6" minutes={2} label="Volontaire" compact cls={A.right} style={dl(200)} />
    </div>
  </Frame>
);

// ─── QCM ────────────────────────────────────────────────────────────────────
const M7_Qcm: Page = () => (
  <Frame mod={7} kind="qcm">
    <Title>QCM · Module 7 en quatre questions</Title>
    <QuizSeries y={200}>
      <QuizQ q="Qu’est-ce que l’agent principal reçoit d’un sous-agent explorateur ?" explain="Le sous-agent lit dans son propre contexte et ne renvoie que sa conclusion. Le contexte principal reste net.">
        <QOpt>Tous les fichiers qu’il a lus</QOpt>
        <QOpt ok>Sa conclusion, en quelques lignes</QOpt>
        <QOpt>Rien, ils partagent le même contexte</QOpt>
      </QuizQ>
      <QuizQ q="Comment garantir qu’un relecteur ne modifie aucun fichier ?" explain="La liste d’outils du sous-agent : sans outil d’écriture, il ne peut pas écrire, quelle que soit sa consigne.">
        <QOpt>L’écrire en majuscules dans sa consigne</QOpt>
        <QOpt>Choisir un modèle plus prudent</QOpt>
        <QOpt ok>Ne lui donner que des outils de lecture</QOpt>
      </QuizQ>
      <QuizQ q="Trois agents en parallèle modifient tarifs.ts. Que va-t-il se passer ?" explain="Des tâches qui touchent le même fichier ne sont pas indépendantes : conflit de fusion garanti. On découpe par zone du code.">
        <QOpt ok>Des conflits à la fusion</QOpt>
        <QOpt>Un code trois fois meilleur</QOpt>
        <QOpt>Git fusionne tout seul sans risque</QOpt>
      </QuizQ>
      <QuizQ q="Une nouvelle tâche, simple et bien décrite. Le premier choix ?" explain="Un seul agent, jusqu’à preuve du contraire : plus d’agents, c’est plus de tokens et plus de coordination.">
        <QOpt>Un orchestrateur et cinq travailleurs</QOpt>
        <QOpt ok>Un seul agent</QOpt>
        <QOpt>Trois agents en parallèle pour comparer</QOpt>
      </QuizQ>
    </QuizSeries>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [M7_Divider, M7_Isole, M7_Definir, M7_Patterns, M7_Orchestre, M7_Pause, M7_Worktrees, M7_Cloud, M7_Quand, M7_Lab, M7_Restit, M7_Qcm];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 7 · 9:15

OBJECTIF — Annoncer le module : plusieurs agents, et quand ça vaut le coup.

DIRE — « Module 7 : les agents et l’orchestration. Jusqu’ici, un agent, une session. On va lui donner des collègues : un explorateur qui lit pour lui, un relecteur qui n’a pas écrit le code. On verra cinq façons de les organiser, le travail en parallèle, les agents dans le cloud. Et surtout : quand ça ne vaut pas le coup. »

TRANSITION — « D’abord, ce qu’est vraiment un sous-agent. »`,
  `⏱ 8 min · CONTEXTE ISOLÉ (simulation)

OBJECTIF — Comprendre que le sous-agent sert d’abord à protéger le contexte principal.

ANIMATION — Désactiver « Déléguer », cliquer Explorer : le contexte principal passe à 115 k, en rouge. Réactiver « Déléguer », Explorer : le sous-agent prend les 85 k, le principal ne prend que 2 k.

DIRE — « Le sous-agent démarre vide, avec sa consigne. Il lit tout, il résume, et son contexte est jeté. Ce qui revient : une page. »

DIRE (cartes) — « Trois usages : explorer, restreindre, et un piège : il ne voit pas votre conversation, la consigne à l’aller doit être complète. »

TRANSITION — « Comment on en définit un. »`,
  `⏱ 6 min · DÉFINIR UN SOUS-AGENT

OBJECTIF — Montrer la définition d’un sous-agent dans les trois outils.

ANIMATION — Cliquer les trois onglets. Insister sur la ligne tools.

DIRE — « Un fichier par rôle, dans le dépôt. Deux champs comptent : la description, qui fait déléguer l’agent principal, comme pour une skill ; et les outils, qui garantissent ce que la consigne ne fait que demander. »

ATTENTION — Les sous-agents de Codex sont récents : vérifier les champs reconnus la veille de la session.

TRANSITION — « Comment organiser plusieurs agents. »`,
  `⏱ 10 min · CINQ PATTERNS (simulation)

OBJECTIF — Connaître cinq patterns d’orchestration, leur usage et leur risque.

DIRE — « Cinq patterns, du plus simple au plus coûteux. »

ANIMATION — Cliquer les cinq boutons dans l’ordre, en lisant « Quand » et « Dans Escale ». Chaîne : « c’est ce que vous avez fait hier ». Routage : « prévoir la sortie vers un humain ». Parallèle : « trois relecteurs spécialisés ». Orchestrateur : « le plus puissant, le plus cher ». Évaluateur : « toujours un nombre maximum de tours ».

DIRE (fin) — « Commencez par le plus simple qui suffit. La plupart des besoins s’arrêtent à la chaîne et au parallèle. »

TRANSITION — « Voyons un orchestrateur au travail. »`,
  `⏱ 8 min · ORCHESTRATEUR EN ACTION (simulation)

OBJECTIF — Voir le partage du travail et des contextes sur une vraie issue.

ANIMATION — Cliquer « Suivant » sept fois, en lisant chaque ligne. À l’étape du relecteur : « deux vrais bogues, que l’implémenteur n’avait pas vus ». À la fin : comparer les barres.

DIRE (fin) — « L’orchestrateur n’a jamais lu les 34 fichiers. Il a coordonné. C’est exactement ce que vous ferez à l’Atelier 6 : vous jouerez l’orchestrateur. »

TRANSITION — « Pause. »`,
  `⏱ 15 min · PAUSE

DIRE — « Quinze minutes de pause. Au retour : le parallèle, le cloud, puis votre Atelier 6. »`,
  `⏱ 8 min · WORKTREES EN PARALLÈLE (simulation)

OBJECTIF — Montrer le travail en parallèle avec git worktree, et sa limite.

ANIMATION — Cliquer « Étape suivante » cinq fois, en lisant la commande affichée. À la dernière : le conflit sur tarifs.ts.

DIRE — « Un worktree, c’est un deuxième dossier de travail sur le même dépôt, sur une autre branche. Une session d’agent par dossier, et vous passez de l’une à l’autre. Deux limites : les tâches doivent être vraiment indépendantes, et le goulot, c’est votre revue. »

ATTENTION — Certains outils créent les worktrees eux-mêmes (sessions parallèles) : le montrer si l’outil du jour le permet.

TRANSITION — « Et sans votre poste du tout : les agents cloud. »`,
  `⏱ 6 min · AGENTS CLOUD

OBJECTIF — Situer les agents cloud et rappeler que le harnais voyage avec le dépôt.

DIRE — « Une issue, un agent sur une machine isolée, une PR, la CI, et vous. Les trois éditeurs le proposent. »

DIRE (encadré) — « Ce qui fait la qualité de la PR, c’est votre dépôt : AGENTS.md, skills, hooks, tests, CI. Tout ce que vous avez construit depuis lundi sert aussi à l’agent cloud. »

ATTENTION — Vérifier l’offre de chaque outil la veille : disponibilité selon les abonnements, noms des fonctions.

TRANSITION — « Alors, quand faut-il plusieurs agents ? »`,
  `⏱ 5 min · QUAND ORCHESTRER

OBJECTIF — Donner le critère de décision : un seul agent jusqu’à preuve du contraire.

DIRE — « À gauche, quand ça paie. À droite, quand ça coûte. Le réflexe : un seul agent, et on ajoute un sous-agent quand on a une raison : lire beaucoup, relire avec un regard neuf, paralléliser du vraiment indépendant. »

DIRE (encadré) — « Il existe des cadres open source qui automatisent tout ça. On en parle au M8. Mais d’abord, à la main. »

TRANSITION — « Votre Atelier 6. »`,
  `⏱ 45 min · ATELIER 6 (individuel)

OBJECTIF — Orchestrer deux sous-agents en lecture seule pour livrer une fonctionnalité en PR.

DIRE — « Atelier 6, 45 minutes. L’export iCal des réservations. Vous êtes l’orchestrateur : vous définissez un explorateur et un relecteur, en lecture seule, vous déléguez, vous implémentez avec votre skill et votre hook, et vous ouvrez une PR sur votre dépôt. »

ANIMATION — Lancer le minuteur. Points d’étape à 10, 25 et 40 minutes.

ATTENTION — Si l’outil n’a pas de sous-agents utilisables chez un participant : lancer l’explorateur et le relecteur dans deux sessions neuves avec la même consigne, et noter la différence.

TRANSITION — « Restitution. »`,
  `⏱ 8 min · RESTITUTION (2–3 volontaires)

DIRE — « Deux ou trois volontaires, deux minutes chacun : votre PR, la remarque du relecteur, et vos tokens. »

ANIMATION — Minuteur de 2 min par volontaire. Comparer les tokens du contexte principal avec l’Atelier 3.

TRANSITION — « QCM. »`,
  `⏱ 5 min · QCM MODULE 7 (réponses dans le Chat)

DIRE — « Quatre questions. Répondez dans le Chat. »

ANIMATION — 20 secondes par question, révéler, faire expliquer par un volontaire.`,
];
// @@NOTES-END
