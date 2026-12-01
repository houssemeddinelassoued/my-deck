// ─── Module 3 · Le harnais et le contexte ───────────────────────────────────
const M3_Divider: Page = () => (
  <Section
    n={3}
    title={
      <>
        Le harnais
        <br />
        et le contexte
      </>
    }
    sub="Même modèle, autre harnais, autre agent. Ce qui entoure le modèle, et ce que vous y réglez."
    dur="J1 · 13:30 – 17:00"
    labs={<Tag tone="green" size={19}>Atelier 2 · AGENTS.md mesuré</Tag>}
  >
    <SecItem n={1}>Anatomie d’un harnais : sept pièces autour du modèle</SecItem>
    <SecItem n={2}>AGENTS.md et ses cousins : ce qu’on y met, ce qu’on n’y met pas</SecItem>
    <SecItem n={3}>Le contexte comme budget : simulateur</SecItem>
    <SecItem n={4}>Permissions, approbations, bac à sable dans les trois outils</SecItem>
    <SecItem n={5}>Atelier 2 : écrire le AGENTS.md d’Escale, et prouver qu’il sert</SecItem>
  </Section>
);
M3_Divider.transition = BLOOM;

// ─── Anatomie du harnais ────────────────────────────────────────────────────
const M3_PIECES: { name: string; icon: IconName; tone: Tone; x: number; y: number; what: string; you: string }[] = [
  { name: 'Prompt système', icon: 'doc', tone: 'grey', x: 150, y: 300, what: 'Le règlement intérieur écrit par l’éditeur de l’outil : ton, sécurité, façon d’utiliser les outils.', you: 'Vous ne le changez pas, mais il occupe du contexte à chaque tour.' },
  { name: 'Outils', icon: 'tool', tone: 'blue', x: 150, y: 470, what: 'Lire, chercher, éditer, exécuter, web, déléguer : intégrés ou apportés par MCP.', you: 'Activer seulement ceux dont la tâche a besoin.' },
  { name: 'Boucle', icon: 'loop', tone: 'navy', x: 150, y: 640, what: 'Réfléchir, agir, observer, recommencer jusqu’à l’objectif ou la limite.', you: 'Donner un critère de fin vérifiable : un test.' },
  { name: 'Instructions', icon: 'note', tone: 'violet', x: 1250, y: 300, what: 'AGENTS.md, CLAUDE.md : chargés à chaque session, ils disent comment travailler ici.', you: 'Court, précis, vérifiable. C’est l’Atelier 2.' },
  { name: 'Gestion du contexte', icon: 'layers', tone: 'teal', x: 1250, y: 470, what: 'Ce qui entre, ce qui est résumé (compaction), ce qui part dans un sous-agent.', you: 'Une tâche par session ; /compact ; sous-agents pour explorer.' },
  { name: 'Permissions', icon: 'shield', tone: 'coral', x: 1250, y: 640, what: 'Qui dit oui à chaque action ; bac à sable pour les fichiers et le réseau.', you: 'Règles allow / deny précises, jamais « tout autoriser » par fatigue.' },
  { name: 'Garde-fous', icon: 'shieldCheck', tone: 'green', x: 700, y: 760, what: 'Tests, linters, hooks, CI : des juges automatiques qui ne se fatiguent pas.', you: 'Faire échouer vite et fort : l’agent lit l’erreur et corrige.' },
];

const M3_Anatomie: Page = () => {
  const [sel, setSel] = useState<number | null>(null);
  const p = sel === null ? null : M3_PIECES[sel];
  return (
    <Frame mod={3}>
      <Title>Anatomie d’un harnais : sept pièces autour du modèle</Title>
      <Lede>Le modèle prédit du texte. Tout le reste, c’est le harnais. Cliquez une pièce.</Lede>
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
        {M3_PIECES.map((q) => (
          <line key={q.name} x1={q.x + 260} y1={q.y + 45} x2={960} y2={530} stroke={C.faint} strokeWidth={3} strokeDasharray="8 10" className={A.march} />
        ))}
      </svg>
      <div className={A.pop} style={{ position: 'absolute', left: 760, top: 420, width: 400, height: 220, borderRadius: 28, background: G.navy, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: SHADOW }}>
        <Icon name="brain" size={56} color="#fff" />
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 34 }}>Le modèle</div>
        <div style={{ fontSize: 19, opacity: 0.8 }}>texte → texte ou « appelle tel outil »</div>
      </div>
      {M3_PIECES.map((q, i) => {
        const on = sel === i;
        return (
          <div
            key={q.name}
            role="button"
            data-osd-interactive
            onClick={() => setSel(on ? null : i)}
            className={A.in}
            style={{ ...dl(100 + i * 80), position: 'absolute', left: q.x, top: q.y, width: 520, height: 90, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', borderRadius: 18, cursor: 'pointer', background: on ? T[q.tone].bg : C.card, boxShadow: on ? `inset 0 0 0 3px ${STRONG[q.tone]}` : SHADOW, transition: 'all 200ms ease' }}
          >
            <IconTile name={q.icon} tone={q.tone} size={52} solid={on} />
            <span style={{ fontSize: 26, fontWeight: 700, color: C.ink }}>{q.name}</span>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 150, top: 880, width: 1620, minHeight: 110 }}>
        {p ? (
          <div key={sel} className={k('swap')} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 24 }}>
            <Card icon={p.icon} tone={p.tone} title={p.name} size={21} pad={20}>
              {p.what}
            </Card>
            <Card icon="hand" tone="green" title="Ce que vous réglez" size={21} pad={20}>
              {p.you}
            </Card>
          </div>
        ) : (
          <Hint>Même modèle, autre harnais : autres outils, autres droits, autre comportement. C’est pour ça que deux agents « avec le même modèle » ne se ressemblent pas.</Hint>
        )}
      </div>
    </Frame>
  );
};

// ─── Un tour de boucle (repris de .cpd2-build M5_Boucle) ─────────────────────
const M3Job = ({ n, icon, title, children, beat }: { n: number; icon: IconName; title: string; children: ReactNode; beat: number }) => (
  <div className={beat ? b.on(beat) : A.in} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', background: C.card, borderRadius: 14, boxShadow: SHADOW_SM, padding: '12px 18px' }}>
    <Num n={n} tone="navy" size={34} style={{ marginTop: 2 }} />
    <IconTile name={icon} tone="navy" size={40} />
    <div>
      <div style={{ fontSize: 22, fontWeight: 700, color: C.ink }}>{title}</div>
      <div style={{ fontSize: 19, color: C.soft, lineHeight: 1.35 }}>{children}</div>
    </div>
  </div>
);

const M3_Boucle: Page = () => (
  <Frame mod={3} beats={3}>
    <Title>Un tour de boucle : qui fait quoi ?</Title>
    <Lede>Le modèle ne fait qu’une chose : prédire la suite, ou demander un outil. Tout le reste, c’est le harnais.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 270, width: 520, background: T.violet.bg, borderRadius: 20, padding: '24px 28px', boxShadow: `inset 0 0 0 2px ${T.violet.bd}`, ...dl(100) }}>
      <PanelTitle icon="brain" c={T.violet.fg}>
        Le modèle
      </PanelTitle>
      <div style={{ fontSize: 23, lineHeight: 1.5, color: C.ink }}>
        Reçoit un texte, renvoie :
        <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Bullet size={22} tone="violet">une réponse pour vous, ou</Bullet>
          <Bullet size={22} tone="violet">« appelle tel outil avec tels arguments »</Bullet>
        </div>
        <div style={{ marginTop: 16, fontSize: 20, color: C.soft }}>Il n’ouvre aucun fichier, ne lance aucune commande.</div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 700, top: 262, width: 1100, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <Eyebrow c={C.navy} size={20}>
        Le harnais, à chaque tour
      </Eyebrow>
      <M3Job n={1} icon="layers" title="Assemble le contexte" beat={0}>
        prompt système, instructions, fichiers, historique, définitions des outils
      </M3Job>
      <M3Job n={2} icon="shield" title="Vérifie la permission" beat={1}>
        approuvé d’office, refusé, ou il vous demande
      </M3Job>
      <M3Job n={3} icon="terminal" title="Exécute l’outil" beat={1}>
        lit, édite, lance npm test… dans le bac à sable s’il est activé ; les hooks s’exécutent autour
      </M3Job>
      <M3Job n={4} icon="loop" title="Renvoie le résultat au modèle" beat={2}>
        la sortie de l’outil entre dans le contexte, et on recommence
      </M3Job>
      <M3Job n={5} icon="doc" title="Compacte et journalise" beat={3}>
        résume quand c’est plein, trace chaque appel
      </M3Job>
    </div>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 700, width: 540, ...dl(600) }}>
      Même modèle, autre harnais : autres outils, autres droits, autre comportement.
    </Hint>
  </Frame>
);

// ─── AGENTS.md ──────────────────────────────────────────────────────────────
const M3_AgentsMd: Page = () => (
  <Frame mod={3} beats={2}>
    <Title>AGENTS.md : ce que l’agent doit savoir, à chaque session</Title>
    <Lede>Lu à chaque session par Copilot et Codex (Claude Code : via CLAUDE.md). Chaque ligne coûte des tokens.</Lede>
    <CodeDark file="AGENTS.md · escale-vibe" size={18} cls={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 900 }}>
      <Ck># Escale</Ck>
      {'\n'}Monorepo TypeScript : <Cs>packages/domain</Cs> (règles pures), <Cs>apps/api</Cs>, <Cs>apps/web</Cs>.
      {'\n\n'}
      <Ck>## Commandes</Ck>
      {'\n'}- Tests : <Cs>npm test</Cs> · un paquet : <Cs>npm test -w packages/domain</Cs>
      {'\n'}- Types + lint : <Cs>npm run check</Cs> (doit passer avant de dire « fini »)
      {'\n\n'}
      <Ck>## Règles</Ck>
      {'\n'}- Dates : uniquement via <Cs>domain/time.ts</Cs>, jamais <Cs>new Date()</Cs> dans le domaine
      {'\n'}- Erreurs API : <Cs>{'{ code, message }'}</Cs>, validées par zod
      {'\n'}- Pas de nouvelle dépendance sans me demander
      {'\n\n'}
      <Ck>## Interdits</Ck>
      {'\n'}- Ne jamais modifier <Cs>tests/acceptance/</Cs>
      {'\n\n'}
      <Ck>## Fini =</Ck> tests verts + <Cs>npm run check</Cs> + résumé du diff
    </CodeDark>
    <div style={{ position: 'absolute', left: 1080, top: 262, width: 720, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Card icon="check" tone="green" title="Ce qu’on y met" size={21} pad={20} cls={A.right} style={dl(200)}>
        Les commandes exactes, la carte du dépôt, les conventions <em>non devinables</em>, les interdits, la définition de « fini ».
      </Card>
      <Card icon="x" tone="coral" title="Ce qu’on n’y met pas" size={21} pad={20} cls={b.on(1)}>
        Ce que le linter impose déjà, la doc complète, « écris du code propre ». Une règle vague coûte des tokens et ne change rien.
      </Card>
      <Card icon="gauge" tone="violet" title="Taille" size={21} pad={20} cls={b.on(2)}>
        Visez moins de 100 lignes. Plus long : découpez en AGENTS.md par dossier, ou en skills chargées à la demande (Module 5).
      </Card>
    </div>
  </Frame>
);

// ─── Portée ─────────────────────────────────────────────────────────────────
const M3Scope = ({ tone, title, path, children, d }: { tone: Tone; title: string; path: string; children: ReactNode; d: number }) => (
  <div className={A.in} style={{ background: C.card, borderRadius: 18, boxShadow: SHADOW, padding: '18px 22px', borderLeft: `7px solid ${STRONG[tone]}`, ...dl(d) }}>
    <div style={{ fontSize: 24, fontWeight: 800, color: C.navy }}>{title}</div>
    <div style={{ fontFamily: mono, fontSize: 18, color: T[tone].fg, marginTop: 6 }}>{path}</div>
    <div style={{ fontSize: 20, color: C.soft, lineHeight: 1.4, marginTop: 8 }}>{children}</div>
  </div>
);

const M3_Portee: Page = () => (
  <Frame mod={3}>
    <Title>Quatre portées, du plus large au plus précis</Title>
    <Lede>Le plus précis l’emporte en cas de conflit. Chaque niveau a sa raison d’être.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 20 }}>
      <M3Scope tone="grey" title="Personnel" path="~/.claude/CLAUDE.md · ~/.codex/AGENTS.md" d={100}>
        Vos préférences, pour tous les projets : langue des réponses, style de commit. Jamais versionné.
      </M3Scope>
      <M3Scope tone="navy" title="Projet" path="AGENTS.md (racine)" d={200}>
        Commandes, carte du dépôt, conventions, interdits. Versionné, partagé avec l’équipe.
      </M3Scope>
      <M3Scope tone="blue" title="Dossier" path="packages/domain/AGENTS.md" d={300}>
        Les règles d’un sous-système, chargées quand l’agent y travaille.
      </M3Scope>
      <M3Scope tone="violet" title="Par fichier" path=".github/instructions/*.instructions.md" d={400}>
        Copilot : <Ic>applyTo: "**/*.test.ts"</Ic>. Claude Code : règles par chemin dans .claude/rules/.
      </M3Scope>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 640, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 24 }}>
      <Callout tone="green" icon="link" title="Un dépôt, trois outils" size={22} cls={A.in} style={dl(550)}>
        AGENTS.md est la source unique. CLAUDE.md contient une ligne : <Ic>@AGENTS.md</Ic>. Plus de doublons qui divergent.
      </Callout>
      <Callout tone="yellow" icon="alert" title="Ce n’est pas un garde-fou" size={22} cls={A.in} style={dl(700)}>
        Une instruction se suit… presque toujours. Ce qui doit être garanti passe par une permission, un hook ou un test.
      </Callout>
    </div>
  </Frame>
);

// ─── Simulateur de budget de contexte ───────────────────────────────────────
type M3Blk = { id: number; label: string; k: number; tone: Tone; fixed?: boolean };
const M3_BASE: M3Blk[] = [
  { id: 1, label: 'Prompt système', k: 12, tone: 'grey', fixed: true },
  { id: 2, label: 'Outils intégrés', k: 8, tone: 'navy', fixed: true },
];
const M3_ADD: { label: string; k: number; tone: Tone; icon: IconName }[] = [
  { label: '3 serveurs MCP', k: 26, tone: 'navy', icon: 'plug' },
  { label: 'AGENTS.md court', k: 2, tone: 'violet', icon: 'note' },
  { label: 'AGENTS.md de 900 lignes', k: 16, tone: 'violet', icon: 'note' },
  { label: 'Lire 5 fichiers', k: 20, tone: 'blue', icon: 'doc' },
  { label: 'Sortie complète de npm test', k: 28, tone: 'yellow', icon: 'terminal' },
  { label: 'Coller un log de 2 000 lignes', k: 45, tone: 'coral', icon: 'bug' },
  { label: 'Un tour de conversation', k: 6, tone: 'teal', icon: 'chat' },
];
const M3_WIN = 200;

const M3_Budget: Page = () => {
  const [blks, setBlks] = useState<M3Blk[]>(M3_BASE);
  const [msg, setMsg] = useState<string | null>(null);
  const [n, setN] = useState(10);
  const total = blks.reduce((s, x) => s + x.k, 0);
  const pct = Math.min(100, Math.round((total / M3_WIN) * 100));
  const compact = (auto: boolean) => {
    const keep = blks.filter((x) => x.fixed || x.tone === 'violet' || x.label.startsWith('3 serveurs'));
    const gone = blks.length - keep.length;
    if (!gone) return;
    setBlks([...keep, { id: n, label: 'Résumé des tours', k: 8, tone: 'pink' }]);
    setN(n + 1);
    setMsg(auto ? 'Fenêtre pleine : compaction automatique. Les détails des anciens tours sont résumés… ou perdus.' : '/compact : vous choisissez le moment, et ce que le résumé doit garder.');
  };
  const add = (a: (typeof M3_ADD)[number]) => {
    const next = [...blks, { id: n, label: a.label, k: a.k, tone: a.tone }];
    setN(n + 1);
    setMsg(null);
    if (next.reduce((s, x) => s + x.k, 0) > M3_WIN) {
      const keep = next.filter((x) => x.fixed || x.tone === 'violet' || x.label.startsWith('3 serveurs'));
      setBlks([...keep, { id: n + 1, label: 'Résumé des tours', k: 8, tone: 'pink' }]);
      setN(n + 2);
      setMsg('Fenêtre pleine : compaction automatique. Les détails des anciens tours sont résumés… ou perdus.');
      return;
    }
    setBlks(next);
  };
  const delegate = () => {
    setBlks([...blks, { id: n, label: 'Résultat d’un sous-agent', k: 3, tone: 'green' }]);
    setN(n + 1);
    setMsg('Le sous-agent a lu 40 k tokens dans SON contexte ; il ne renvoie que 3 k de conclusions.');
  };
  const state = pct < 40 ? { t: 'Net : chaque détail est bien lu', tone: 'green' as Tone } : pct < 75 ? { t: 'Dilué : les consignes du milieu pèsent moins', tone: 'yellow' as Tone } : { t: 'Saturé : compaction imminente', tone: 'coral' as Tone };
  return (
    <Frame mod={3} kind="exercice">
      <Title>Simulateur : le contexte est un budget</Title>
      <Lede>Proposez des actions au micro, je les joue. Fenêtre de 200 k tokens, chiffres illustratifs.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 250, width: 1680 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
          <span style={{ fontFamily: display, fontWeight: 800, fontSize: 30, color: STRONG[state.tone] }}>
            {total} k / {M3_WIN} k · {pct} %
          </span>
          <Tag tone={state.tone} size={20}>
            {state.t}
          </Tag>
        </div>
        <div style={{ height: 96, borderRadius: 14, boxShadow: `inset 0 0 0 3px ${C.navy}`, display: 'flex', alignItems: 'center', gap: 4, padding: '0 10px', boxSizing: 'border-box', overflow: 'hidden' }}>
          {blks.map((x) => (
            <div key={x.id} title={`${x.label} · ${x.k} k`} style={{ width: `${(x.k / M3_WIN) * 100}%`, minWidth: 6, height: 74, flex: 'none', borderRadius: 8, background: T[x.tone].bg, boxShadow: `inset 0 0 0 2px ${T[x.tone].bd}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', fontSize: 15, fontWeight: 700, color: T[x.tone].fg, textAlign: 'center', lineHeight: 1.1, padding: '0 4px', boxSizing: 'border-box', transition: 'width 300ms ease' }}>
              {x.k >= 8 ? x.label : ''}
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 450, width: 1080, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
        {M3_ADD.map((a) => (
          <Btn key={a.label} icon={a.icon} tone={a.tone} ghost size={20} onClick={() => add(a)}>
            {a.label} (+{a.k} k)
          </Btn>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 1260, top: 450, width: 540, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Btn icon="users" tone="green" size={21} onClick={delegate}>
          Explorer via un sous-agent (+3 k)
        </Btn>
        <Btn icon="layers" tone="pink" size={21} onClick={() => compact(false)}>
          /compact
        </Btn>
        <Btn
          icon="reset"
          tone="grey"
          ghost
          size={21}
          onClick={() => {
            setBlks(M3_BASE);
            setMsg('Nouvelle session : repartir propre, avec un résumé de trois lignes si besoin.');
          }}
        >
          Nouvelle session
        </Btn>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 860, width: 1680, minHeight: 80 }}>
        {msg ? (
          <Callout key={msg} tone="blue" icon="bulb" title="Ce qui vient de se passer" size={22}>
            {msg}
          </Callout>
        ) : (
          <Hint>Pistes : 3 serveurs MCP + un log collé… puis la même tâche avec un sous-agent et un AGENTS.md court.</Hint>
        )}
      </div>
    </Frame>
  );
};

// ─── Leviers ────────────────────────────────────────────────────────────────
const M3_Leviers: Page = () => (
  <Frame mod={3} beats={1}>
    <Title>Cinq leviers d’ingénierie du contexte</Title>
    <Lede>Tout ce que vous ferez pendant trois jours tombe dans l’une de ces cinq cases.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 18 }}>
      <M2Step n={1} icon="filter" tone="blue" title="Réduire" beat={0}>
        Couper les outils et serveurs MCP inutiles ; une sortie de test filtrée plutôt que complète.
      </M2Step>
      <M2Step n={2} icon="search" tone="teal" title="Sélectionner" beat={0}>
        Désigner les bons fichiers (<Ic>@fichier</Ic>), laisser l’agent chercher plutôt que tout coller.
      </M2Step>
      <M2Step n={3} icon="users" tone="violet" title="Isoler" beat={0}>
        Un sous-agent explore dans son propre contexte et ne renvoie que la conclusion.
      </M2Step>
      <M2Step n={4} icon="layers" tone="pink" title="Résumer" beat={0}>
        <Ic>/compact</Ic> au bon moment, avec une consigne : « garde les décisions et les fichiers touchés ».
      </M2Step>
      <M2Step n={5} icon="archive" tone="navy" title="Écrire dehors" beat={0}>
        Plan et avancement dans <Ic>PLAN.md</Ic> : une nouvelle session repart de là.
      </M2Step>
    </div>
    <div className={b.on(1)} style={{ position: 'absolute', left: 120, top: 700, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 20 }}>
      <Card icon="terminal" tone="coral" title="Claude Code" size={21} pad={20}>
        <Ic>/context</Ic> montre qui occupe la fenêtre ; <Ic>/compact</Ic>, <Ic>/clear</Ic>.
      </Card>
      <Card icon="code" tone="blue" title="Copilot (VS Code)" size={21} pad={20}>
        Indicateur de contexte dans la zone de saisie ; <Ic>/compact</Ic>, nouvelle session.
      </Card>
      <Card icon="bot" tone="green" title="Codex" size={21} pad={20}>
        <Ic>/status</Ic> pour l’usage de la fenêtre ; <Ic>/compact</Ic>, <Ic>/new</Ic>.
      </Card>
    </div>
  </Frame>
);

// ─── Permissions dans les trois outils ──────────────────────────────────────
const M3_Permissions: Page = () => (
  <Frame mod={3} kind="demo">
    <Title>Permissions : la même échelle, trois réglages</Title>
    <Lede>De « demande tout » à « fais tout » : choisissez par tâche. Cliquez un outil.</Lede>
    <LangTabs initial="Claude Code" cls={A.in} style={{ position: 'absolute', left: 120, top: 250, width: 1680 }}>
      <div style={{ display: 'flex', gap: 12 }}>
        <LangBtn lang="Copilot" tone="blue" />
        <LangBtn lang="Claude Code" tone="coral" />
        <LangBtn lang="Codex" tone="green" />
      </div>
      <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: '960px minmax(0, 1fr)', gap: 30 }}>
        <div>
          <LangPane lang="Copilot">
            <CodeDark file=".vscode/settings.json" size={19}>
              <Cs>"chat.tools.terminal.autoApprove"</Cs>: {'{'}
              {'\n  '}
              <Cs>{'"/^npm (test|run check)$/"'}</Cs>: <Cn>true</Cn>,
              {'\n  '}
              <Cs>{'"/^git (push|reset|clean)\\\\b/"'}</Cs>: <Ck>false</Ck>,
              {'\n  '}
              <Cs>{'"/^(rm|del|Remove-Item)\\\\b/"'}</Cs>: <Ck>false</Ck>
              {'\n}'}
            </CodeDark>
          </LangPane>
          <LangPane lang="Claude Code">
            <CodeDark file=".claude/settings.json" size={19}>
              {'{ '}
              <Cs>"permissions"</Cs>: {'{'}
              {'\n    '}
              <Cs>"allow"</Cs>: [<Cs>"Bash(npm test:*)"</Cs>, <Cs>"Bash(npm run check)"</Cs>],
              {'\n    '}
              <Cs>"deny"</Cs>: [<Cs>"Bash(git push:*)"</Cs>, <Cs>"Bash(rm -rf:*)"</Cs>,
              {'\n             '}
              <Cs>"Read(./.env)"</Cs>, <Cs>"Edit(tests/acceptance/**)"</Cs>]
              {'\n  }'}
              {'\n}'}
            </CodeDark>
          </LangPane>
          <LangPane lang="Codex">
            <CodeDark file="~/.codex/config.toml" size={19}>
              <Ck>approval_policy</Ck> = <Cs>"on-request"</Cs> <Cc>{'  # untrusted | on-request | never'}</Cc>
              {'\n'}
              <Ck>sandbox_mode</Ck> = <Cs>"workspace-write"</Cs> <Cc>{' # read-only | workspace-write'}</Cc>
              {'\n\n'}
              <Ck>[sandbox_workspace_write]</Ck>
              {'\n'}
              <Ck>network_access</Ck> = <Cn>false</Cn>
            </CodeDark>
          </LangPane>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <LangPane lang="Copilot">
            <Card icon="shield" tone="blue" title="Trois niveaux de session" size={21} pad={20}>
              Permissions manuelles, tout autoriser, pilote automatique. Règles du terminal par expression régulière ; bac à sable local dans VS Code.
            </Card>
          </LangPane>
          <LangPane lang="Claude Code">
            <Card icon="shield" tone="coral" title="Modes et règles" size={21} pad={20}>
              Modes : défaut, accepter les éditions, plan (lecture seule), contourner. <strong>deny</strong> l’emporte sur allow ; <Ic>/permissions</Ic> pour les voir.
            </Card>
          </LangPane>
          <LangPane lang="Codex">
            <Card icon="shield" tone="green" title="Approbation + bac à sable" size={21} pad={20}>
              Deux réglages séparés : quand il demande, et ce qu’il peut toucher. Réseau coupé par défaut en écriture d’espace de travail.
            </Card>
          </LangPane>
          <Callout tone="yellow" icon="alert" title="Deux protections différentes" size={21}>
            L’approbation décide <em>si</em> une action part ; le bac à sable limite <em>ce qu’elle peut toucher</em>.
          </Callout>
        </div>
      </div>
    </LangTabs>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 880, width: 1680, ...dl(600) }}>
      Clés relevées le 28 nov. 2026 : vérifiez la doc de votre version. Le pilote automatique et « contourner » : seulement dans un conteneur jetable.
    </Hint>
  </Frame>
);

// ─── Atelier 2 ──────────────────────────────────────────────────────────────
const M3_Lab: Page = () => (
  <LabPage
    mod={3}
    n="2"
    title="Écrire le AGENTS.md d’Escale, et prouver qu’il sert"
    defi="instructions"
    who="Individuel · 60 min"
    objective={
      <>
        Même demande, sans puis avec AGENTS.md et permissions : mesurer l’écart en <strong>tests verts</strong>, <strong>conventions respectées</strong> et <strong>tours</strong>.
      </>
    }
    where={
      <>
        <PathChip size={19}>AGENTS.md</PathChip> · moins de 100 lignes
        <br />
        <PathChip size={19}>CLAUDE.md</PathChip> · <Ic>@AGENTS.md</Ic> (si Claude)
        <br />
        Permissions · JOURNAL.md (A / B)
      </>
    }
    minutes={60}
    crit={
      <>
        <CheckItem id="l2a" size={21}>test:atelier2 : conventions vertes en B</CheckItem>
        <CheckItem id="l2b" size={21}>git push et rm demandent ou sont refusés</CheckItem>
        <CheckItem id="l2c" size={21}>Tableau A / B rempli dans JOURNAL.md</CheckItem>
      </>
    }
    suivi="Points d’étape à 15 min (A mesuré ?), 35 min (AGENTS.md écrit ?), 50 min (B mesuré ?)."
  >
    <WStep n={1}>
      <strong>A</strong> · Session neuve, sans AGENTS.md : <Pr>ajoute GET /spaces/:id/availability</Pr>. <Ic>npm run test:atelier2</Ic>, notez score et tours, <Ic>git stash</Ic>.
    </WStep>
    <WStep n={2}>AGENTS.md : commandes, carte, règles non devinables, interdits, « fini = ».</WStep>
    <WStep n={3}>Permissions (page précédente) : tests autorisés ; git push, rm, tests/acceptance refusés.</WStep>
    <WStep n={4}>
      <strong>B</strong> · Nouvelle session, même demande. Mesurez, comparez, gardez le meilleur, commitez.
    </WStep>
  </LabPage>
);

// ─── Restitution ────────────────────────────────────────────────────────────
const M3_Restit: Page = () => (
  <Frame mod={3} kind="synthese">
    <Title>A / B : ce qui a vraiment changé</Title>
    <Lede>Deux ou trois volontaires, deux minutes chacun : votre tableau A / B et la ligne d’AGENTS.md la plus rentable.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1040, background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '22px 28px' }}>
      <PanelTitle icon="chart">Le tableau à montrer</PanelTitle>
      <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: '10px 16px', fontSize: 22 }}>
        <span />
        <strong style={{ color: C.muted }}>A · sans</strong>
        <strong style={{ color: C.green }}>B · avec</strong>
        <span>Tests de l’atelier</span>
        <span>… / 12</span>
        <span>… / 12</span>
        <span>Conventions respectées</span>
        <span>… / 5</span>
        <span>… / 5</span>
        <span>Tours de l’agent</span>
        <span>…</span>
        <span>…</span>
        <span>Dépendance ajoutée ?</span>
        <span>…</span>
        <span>…</span>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1220, top: 262, width: 580, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Timer id="restit-2" minutes={2} label="Volontaire" compact cls={A.right} style={dl(200)} />
      <Card icon="bulb" tone="yellow" title="Les lignes qui paient le plus" size={21} pad={20} cls={A.right} style={dl(350)}>
        La commande de vérification, la règle des dates, l’interdit sur les tests : tout ce qu’un nouveau venu ne peut pas deviner.
      </Card>
      <Card icon="alert" tone="coral" title="Les lignes qui ne servent à rien" size={21} pad={20} cls={A.right} style={dl(500)}>
        « Sois rigoureux », « code propre », la liste des dossiers que l’agent voit déjà.
      </Card>
    </div>
  </Frame>
);

// ─── QCM ────────────────────────────────────────────────────────────────────
const M3_Qcm: Page = () => (
  <Frame mod={3} kind="qcm">
    <Title>QCM · Module 3 en quatre questions</Title>
    <QuizSeries y={200}>
      <QuizQ q="Qu’est-ce qui a sa place dans AGENTS.md ?" explain="Ce qu’un nouveau venu ne peut pas deviner : commandes exactes, conventions propres au projet, interdits, définition de fini. Le reste coûte des tokens sans rien changer.">
        <QOpt>« Écris du code propre et bien testé »</QOpt>
        <QOpt>La documentation complète de l’API</QOpt>
        <QOpt ok>« Dates via domain/time.ts, jamais new Date() »</QOpt>
      </QuizQ>
      <QuizQ q="L’agent ne doit jamais modifier tests/acceptance. Le plus sûr ?" explain="Une instruction est presque toujours suivie, pas toujours. Une règle deny (ou un hook) bloque réellement l’action ; la garde npm run garde la détecte après coup.">
        <QOpt ok>Une permission deny ou un hook, plus un test de garde</QOpt>
        <QOpt>L’écrire en majuscules dans AGENTS.md</QOpt>
        <QOpt>Le répéter à chaque demande</QOpt>
      </QuizQ>
      <QuizQ q="Pourquoi déléguer une exploration à un sous-agent ?" explain="Le sous-agent lit des dizaines de milliers de tokens dans son propre contexte et ne renvoie que sa conclusion : le contexte principal reste net.">
        <QOpt>Il utilise un modèle plus intelligent</QOpt>
        <QOpt ok>Il lit dans son contexte et ne renvoie que la conclusion</QOpt>
        <QOpt>Il ne consomme aucun token</QOpt>
      </QuizQ>
      <QuizQ q="Dépôt utilisé avec Copilot, Claude Code et Codex : comment éviter trois fichiers divergents ?" explain="AGENTS.md est lu par Copilot et Codex ; un CLAUDE.md qui contient @AGENTS.md l’importe pour Claude Code. Une seule source.">
        <QOpt>Trois fichiers, synchronisés à la main</QOpt>
        <QOpt>Tout mettre dans le README</QOpt>
        <QOpt ok>AGENTS.md unique + CLAUDE.md avec @AGENTS.md</QOpt>
      </QuizQ>
    </QuizSeries>
  </Frame>
);

const M3_Pause: Page = () => <BreakPage mod={3} title="Pause" back="Reprise dans 15 minutes : permissions, puis votre atelier." minutes={15} />;

// ─── Bilan du Jour 1 ────────────────────────────────────────────────────────
const J1_Bilan: Page = () => (
  <Frame mod={3} label="Bilan du Jour 1" kind="synthese">
    <Title>Bilan du Jour 1 : le moteur et son harnais</Title>
    <Lede>Tour rapide au micro, dans l’ordre de la liste : une phrase chacun, « ce que je change dès demain ».</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1040, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Row2 icon="brain" tone="blue" title="Le modèle tire des tokens ; il ne sait que ce qu’il voit" d={100}>
        Plausible n’est pas correct ; le contexte est un budget.
      </Row2>
      <Row2 icon="scale" tone="pink" title="Vibe pur ou ingénierie : qui voit l’erreur, et quand ?" d={200}>
        Le prototype jetable est un outil, pas une méthode de production.
      </Row2>
      <Row2 icon="note" tone="violet" title="AGENTS.md court, mesuré, partagé par trois outils" d={300}>
        Ce qui doit être garanti passe par une permission, un hook, un test.
      </Row2>
    </div>
    <div style={{ position: 'absolute', left: 1220, top: 262, width: 580, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="calendar" tone="teal" title="Demain" size={22} pad={22} cls={A.right} style={dl(300)}>
        Spec, plan et TDD avec l’agent ; skills, commandes et hooks ; MCP pour lui faire tester l’interface.
      </Card>
      <Callout tone="yellow" icon="bulb" title="Ce soir, si vous voulez" size={22} cls={A.right} style={dl(450)}>
        Ouvrez <Ic>/context</Ic> (ou l’indicateur de votre outil) sur un vrai projet : qui occupe la place ?
      </Callout>
    </div>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [M3_Divider, M3_Anatomie, M3_Boucle, M3_AgentsMd, M3_Portee, M3_Budget, M3_Leviers, M3_Pause, M3_Permissions, M3_Lab, M3_Restit, M3_Qcm, J1_Bilan];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 3 · 13:30

OBJECTIF — Annoncer le module : régler ce qui entoure le modèle.

DIRE — « Module 3 : le harnais et le contexte. Ce matin, on a vu le moteur. Cet après-midi, on règle tout ce qui l’entoure : ce qu’il lit, ce qu’il a le droit de faire, comment on le juge. Vous finirez par le AGENTS.md d’Escale, et vous prouverez, chiffres à l’appui, qu’il sert. »

TRANSITION — « D’abord, les pièces du harnais. »`,
  `⏱ 6 min · ANATOMIE DU HARNAIS (interactif)

OBJECTIF — Nommer les sept pièces du harnais et ce que l’on règle sur chacune.

DIRE — « Au centre, le modèle : du texte entre, du texte sort, parfois “appelle tel outil”. Autour, sept pièces. »

ANIMATION — Cliquer Prompt système, Outils, Instructions, Permissions, Garde-fous (dans cet ordre). Pour chacune, lire la carte de gauche puis « Ce que vous réglez ». Insister sur les garde-fous : « un test ne se fatigue pas, vous si ».

DIRE (fin) — « D’où vient qu’un même modèle donne deux agents très différents dans deux outils ? Du harnais. Quand quelqu’un vous dit “tel outil est meilleur”, demandez : meilleur modèle, ou meilleur harnais ? »

TRANSITION — « Un tour de boucle, qui fait quoi ? »`,
  `⏱ 4 min · UN TOUR DE BOUCLE (3 temps)

OBJECTIF — Séparer le rôle du modèle de celui du harnais, tour par tour.

DIRE — « À gauche, le modèle : il reçoit un texte, renvoie une réponse ou une demande d’outil. Il n’ouvre aucun fichier. À droite, le harnais, à chaque tour : il assemble le contexte. »

→ beat 1 « Il vérifie la permission, puis exécute l’outil. »

→ beat 2 « La sortie de l’outil entre dans le contexte, et on recommence. »

→ beat 3 « Il compacte quand c’est plein, et il trace chaque appel. »

TRANSITION — « La pièce que vous écrivez vous-même : les instructions. »`,
  `⏱ 7 min · AGENTS.MD (2 temps)

OBJECTIF — Montrer un AGENTS.md utile et les critères de tri.

DIRE — « Voici celui d’Escale, une vingtaine de lignes. Les commandes exactes, la carte du dépôt, trois règles qu’on ne peut pas deviner en lisant le code, un interdit, et la définition de fini. Tout ce qui est là est vérifiable. »

→ beat 1 « Ce qu’on n’y met pas : ce que le linter impose déjà, la documentation complète, les vœux pieux comme “écris du code propre”. Une règle vague coûte des tokens à chaque tour et ne change rien. »

→ beat 2 « Visez moins de cent lignes. Si ça grossit : un AGENTS.md par dossier, ou des skills chargées à la demande, ce qu’on verra demain. »

ANIMATION — Astuce : demander à l’agent de proposer un AGENTS.md à partir du dépôt, puis en supprimer la moitié. Le premier jet est toujours trop long.

TRANSITION — « Et ces instructions existent à plusieurs niveaux. »`,
  `⏱ 4 min · PORTÉES

OBJECTIF — Distinguer instructions personnelles, projet, dossier et par fichier ; rappeler qu’une instruction n’est pas un garde-fou.

DIRE — « Quatre niveaux. Personnel : vos préférences, jamais versionné. Projet : AGENTS.md à la racine, partagé. Dossier : un AGENTS.md dans packages/domain pour ses règles propres. Par fichier : chez Copilot, des fichiers .instructions.md avec applyTo ; chez Claude Code, des règles par chemin. »

DIRE — « Deux conseils. Un : AGENTS.md comme source unique, et un CLAUDE.md d’une ligne. Deux : une instruction est suivie presque toujours. Ce qui doit être garanti, comme “ne touche jamais aux tests d’acceptation”, passe par une permission, un hook ou un test. »

TRANSITION — « Ces instructions coûtent de la place. Jouons avec le budget. »`,
  `⏱ 8 min · SIMULATEUR DE BUDGET (exercice oral)

OBJECTIF — Faire sentir ce qui remplit le contexte, la compaction, et l’effet des sous-agents.

DIRE — « Vous me dites quoi faire, je joue. On part d’une session neuve : prompt système et outils, déjà vingt mille tokens. »

ANIMATION — Scénario conseillé : ajouter 3 serveurs MCP, AGENTS.md de 900 lignes, lire 5 fichiers, coller un log, sortie complète de npm test, deux tours… jusqu’à la compaction automatique. Lire le message. Puis « Nouvelle session » : AGENTS.md court, explorer via un sous-agent, lire 5 fichiers, un tour. Comparer le pourcentage et l’état (net / dilué / saturé). Demander au micro à chaque étape : « On ajoute quoi ? »

DIRE (fin) — « Le pire consommateur n’est jamais votre message : ce sont les sorties d’outils et les définitions d’outils. »

TRANSITION — « Cinq leviers pour garder ce budget sous contrôle. »`,
  `⏱ 5 min · CINQ LEVIERS (1 temps)

OBJECTIF — Ranger les techniques d’ingénierie du contexte en cinq leviers ; montrer où les voir dans chaque outil.

DIRE — « Réduire : moins d’outils, des sorties filtrées. Sélectionner : désigner les bons fichiers. Isoler : un sous-agent. Résumer : compacter au bon moment, avec une consigne. Écrire dehors : un PLAN.md que la session suivante relit. »

→ beat 1 « Dans vos outils : /context chez Claude Code montre qui occupe la fenêtre ; un indicateur dans la zone de saisie chez Copilot ; /status chez Codex. »

ANIMATION — Démo courte : /context dans une session Claude Code réelle sur Escale.

TRANSITION — « Pause, puis les permissions. »`,
  `⏱ 15 min · PAUSE · 14:40

DIRE — « Quinze minutes. On reprend avec les permissions, puis votre atelier. »`,
  `⏱ 8 min · PERMISSIONS (démo, onglets)

OBJECTIF — Montrer la même échelle de permissions dans les trois outils et la différence approbation / bac à sable.

DIRE — « Même échelle partout : de “demande tout” à “fais tout”. »

ANIMATION — Onglet Claude Code : allow pour les tests, deny pour git push, rm -rf, la lecture de .env et l’édition des tests d’acceptation. « deny l’emporte toujours. » Onglet Copilot : règles du terminal par expression régulière ; piège « npm » : true qui approuve aussi npm install. Onglet Codex : deux réglages séparés, approbation et bac à sable ; réseau coupé.

DIRE — « L’approbation décide si une action part, le bac à sable limite ce qu’elle peut toucher. Le pilote automatique et le contournement des permissions : uniquement dans un conteneur jetable. »

ANIMATION — Les clés bougent d’une version à l’autre : renvoyer à la doc de chaque outil (page datée).

TRANSITION — « À vous : une heure. »`,
  `⏱ 60 min · ATELIER 2 (individuel) · 15:05

OBJECTIF — Écrire AGENTS.md et les permissions, puis mesurer l’écart A / B.

DIRE — « Une heure. Étape A : session neuve, sans AGENTS.md, une demande d’endpoint. Lancez test:atelier2 : il vérifie les tests et cinq conventions du projet. Notez, puis git stash. Ensuite, vous écrivez AGENTS.md et vos permissions. Étape B : nouvelle session, même demande, même mesure. »

ACTION — Coller dans le Chat la demande exacte et le modèle de tableau A / B (ateliers/atelier-02/README.md).

ANIMATION — Points d’étape à 15, 35 et 50 min. Pièges : écrire AGENTS.md avec l’agent et le garder tel quel (trop long) ; oublier la nouvelle session pour B (le contexte de A biaise tout) ; CLAUDE.md sans @AGENTS.md ; règle deny mal écrite qui ne bloque rien : la tester en demandant un git push. Atelier non fini : npm run reprise -- 2.

TRANSITION — « Montrons quelques tableaux. »`,
  `⏱ 8 min · RESTITUTION A / B (2–3 volontaires)

OBJECTIF — Montrer que des instructions courtes et précises changent le résultat ; repérer les lignes qui paient.

DIRE — « Deux ou trois volontaires, deux minutes chacun : votre tableau, et la ligne de votre AGENTS.md la plus rentable. »

ANIMATION — Minuteur de 2 minutes par volontaire. Les autres déposent une capture de leur tableau dans le Chat. Synthèse : relire les deux cartes de droite. Si un B est moins bon que A, c’est intéressant : un seul essai ne prouve rien (génération probabiliste) ; idéalement trois essais de chaque.

TRANSITION — « QCM. »`,
  `⏱ 5 min · QCM MODULE 3 (vote oral)

OBJECTIF — Vérifier : contenu d’AGENTS.md, instruction vs garde-fou, sous-agent, dépôt multi-outils.

DIRE — « Quatre questions. Répondez dans le Chat. »

TRANSITION — « Bilan de la journée. »`,
  `⏱ 10 min · BILAN DU JOUR 1 (tour au micro)

OBJECTIF — Ancrer les trois idées du jour et recueillir un engagement individuel.

DIRE — « Trois idées. Le modèle tire des tokens et ne sait que ce qu’il voit. Vibe pur ou ingénierie : la question est qui voit l’erreur, et quand. Et un AGENTS.md court, mesuré, partagé par vos trois outils. »

ANIMATION — Tour rapide au micro, dans l’ordre de la liste : une phrase, « ce que je change dès demain ». Noter les réponses pour la reprise.

DIRE — « Demain : spec, plan et tests d’abord ; skills, commandes et hooks ; et MCP pour que l’agent teste lui-même l’interface. Bonne soirée. »`,
];
// @@NOTES-END
