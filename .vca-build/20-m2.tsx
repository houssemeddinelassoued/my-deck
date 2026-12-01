// ─── Module 2 · Vibe coding, version pro ────────────────────────────────────
const M2_Divider: Page = () => (
  <Section
    n={2}
    title={
      <>
        Vibe coding,
        <br />
        version pro
      </>
    }
    sub="Du « j’oublie que le code existe » à l’ingénierie agentique : savoir quand lâcher prise, et quand reprendre le volant."
    dur="J1 · 11:00 – 12:30"
    labs={<Tag tone="green" size={19}>Atelier 1 · prototype jetable</Tag>}
  >
    <SecItem n={1}>D’où vient le mot, et ce qu’il est devenu</SecItem>
    <SecItem n={2}>Le spectre d’autonomie : cinq façons de coder avec un agent</SecItem>
    <SecItem n={3}>Quand vibe-coder, quand ne surtout pas</SecItem>
    <SecItem n={4}>Les outils, et la couche commune qui passe de l’un à l’autre</SecItem>
    <SecItem n={5}>Atelier 1 : vibe-coder un prototype, puis le critiquer</SecItem>
  </Section>
);
M2_Divider.transition = BLOOM;

// ─── Origine ────────────────────────────────────────────────────────────────
const M2_Origine: Page = () => (
  <Frame mod={2} beats={2}>
    <Title>Février 2025 : un mot lancé en passant</Title>
    <Lede>Andrej Karpathy (cofondateur d’OpenAI, ex-directeur de l’IA chez Tesla) décrit sa façon de coder un week-end de projet perso.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 270, width: 1040, background: T.violet.bg, borderRadius: 24, padding: '34px 40px', boxShadow: `inset 0 0 0 2px ${T.violet.bd}`, ...dl(100) }}>
      <div style={{ fontFamily: display, fontSize: 120, lineHeight: 0.6, color: T.violet.bd }}>“</div>
      <div style={{ fontSize: 34, lineHeight: 1.45, color: C.navy, fontWeight: 600 }}>
        Un nouveau genre de code, que j’appelle <strong style={{ color: C.violet }}>vibe coding</strong> : on se laisse porter par les vibes, on accepte tout, on ne lit plus les diffs… et on oublie que le code existe.
      </div>
      <div style={{ marginTop: 22, fontSize: 21, color: C.muted }}>Andrej Karpathy, 2 février 2025 (traduit et condensé)</div>
    </div>
    <div style={{ position: 'absolute', left: 1220, top: 270, width: 580, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="rocket" tone="pink" title="Ce qu’il visait" size={22} pad={22} cls={A.right} style={dl(250)}>
        Des projets jetables de week-end. Il le disait lui-même : « pas trop grave pour des projets du dimanche ».
      </Card>
      <Card icon="trend" tone="blue" title="Ce que le mot est devenu" size={22} pad={22} cls={b.on(1)}>
        Mot de l’année 2025 du Collins. Toute programmation avec une IA… ce qui brouille tout.
      </Card>
      <Card icon="shieldCheck" tone="green" title="Ce que nous faisons ici" size={22} pad={22} cls={b.on(2)}>
        La vitesse du vibe coding, avec la méthode de l’ingénieur : <strong>ingénierie agentique</strong>.
      </Card>
    </div>
    <div className={b.on(2)} style={{ position: 'absolute', left: 120, top: 760, width: 1040 }}>
      <Callout tone="yellow" icon="bulb" title="La distinction qui compte" size={23}>
        Si vous relisez, testez et pouvez expliquer le code, ce n’est plus du vibe coding au sens strict : c’est du développement assisté par un agent.
      </Callout>
    </div>
  </Frame>
);

// ─── Spectre d'autonomie (interactif) ───────────────────────────────────────
const M2_LEVELS: { name: string; icon: IconName; tone: Tone; who: string; check: string; risk: string; when: string }[] = [
  { name: 'Autocomplétion', icon: 'pointer', tone: 'grey', who: 'Vous, ligne à ligne ; l’IA propose la suite', check: 'Votre œil, à chaque Tab', risk: 'Faible : vous voyez tout passer', when: 'Code que vous savez écrire, plus vite' },
  { name: 'Chat', icon: 'chat', tone: 'blue', who: 'L’IA écrit un bloc, vous le collez', check: 'Relecture du bloc, puis vos tests', risk: 'Copier-coller sans comprendre', when: 'Explorer une API, un algorithme, une erreur' },
  { name: 'Agent supervisé', icon: 'humanCheck', tone: 'teal', who: 'L’agent édite plusieurs fichiers et lance des commandes', check: 'Vous approuvez chaque action, puis le diff', risk: 'Fatigue d’approbation : on dit oui par réflexe', when: 'Une fonctionnalité dans un projet connu' },
  { name: 'Agent autonome', icon: 'bot', tone: 'violet', who: 'L’agent boucle seul jusqu’à l’objectif', check: 'Les tests, les hooks, puis le diff final', risk: 'Il « réussit » en contournant (tests modifiés)', when: 'Tâche bornée, juge automatique fiable, bac à sable' },
  { name: 'Agents en parallèle', icon: 'org', tone: 'pink', who: 'Plusieurs agents, worktrees ou cloud, chacun sa PR', check: 'CI, revue de PR, agent relecteur', risk: 'Conflits, revue qui devient le goulot', when: 'Tâches indépendantes, harnais solide' },
];

const M2LevelRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '210px minmax(0, 1fr)', gap: 14, alignItems: 'baseline' }}>
    <span style={{ fontSize: 19, fontWeight: 700, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
    <span style={{ fontSize: 24, lineHeight: 1.4, color: C.ink }}>{children}</span>
  </div>
);

const M2_Spectre: Page = () => {
  const [sel, setSel] = useState(2);
  const lv = M2_LEVELS[sel];
  return (
    <Frame mod={2}>
      <Title>Le spectre d’autonomie : cinq façons de coder avec une IA</Title>
      <Lede>Plus l’agent est autonome, plus le juge automatique doit être solide. Cliquez un niveau.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1680 }}>
        <div style={{ position: 'relative', height: 10, margin: '58px 90px 0', borderRadius: 5, background: `linear-gradient(90deg, ${C.faint}, ${C.blue}, ${C.teal}, ${C.violet}, ${C.pink})` }} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}>
          {M2_LEVELS.map((l, i) => {
            const on = i === sel;
            return (
              <div key={l.name} role="button" data-osd-interactive onClick={() => setSel(i)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                <div style={{ transform: on ? 'scale(1.12)' : 'none', transition: 'transform 250ms ease' }}>
                  <IconTile name={l.icon} tone={l.tone} size={64} solid={on} />
                </div>
                <span style={{ fontSize: 23, fontWeight: on ? 800 : 600, color: on ? T[l.tone].fg : C.soft, textAlign: 'center' }}>
                  {i + 1} · {l.name}
                </span>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 92, display: 'flex', justifyContent: 'space-between', fontSize: 19, color: C.muted, padding: '0 40px' }}>
          <span>← vous écrivez, l’IA aide</span>
          <span>l’IA écrit, vous jugez →</span>
        </div>
      </div>
      <div key={sel} className={k('swap')} style={{ position: 'absolute', left: 120, top: 520, width: 1680, background: C.card, borderRadius: 22, boxShadow: SHADOW, padding: '28px 36px', borderLeft: `8px solid ${STRONG[lv.tone]}`, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 32, color: C.navy }}>
          Niveau {sel + 1} · {lv.name}
        </div>
        <M2LevelRow label="Qui écrit">{lv.who}</M2LevelRow>
        <M2LevelRow label="Qui vérifie">{lv.check}</M2LevelRow>
        <M2LevelRow label="Le risque">{lv.risk}</M2LevelRow>
        <M2LevelRow label="Pour quoi">{lv.when}</M2LevelRow>
      </div>
      <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 960, ...dl(600) }}>
        Vous changez de niveau plusieurs fois par jour, selon la tâche : c’est un réglage, pas une identité.
      </Hint>
    </Frame>
  );
};

// ─── Quand vibe-coder (classement oral) ─────────────────────────────────────
const M2_CASES: { t: string; ans: 0 | 1; why: string }[] = [
  { t: 'Un script de migration à lancer une seule fois', ans: 0, why: 'jetable, vérifiable sur une copie' },
  { t: 'Le calcul du prix d’une réservation', ans: 1, why: 'règle métier, argent : tests d’abord' },
  { t: 'Une maquette cliquable pour un client', ans: 0, why: 'on jette le code, on garde l’idée' },
  { t: 'L’authentification de l’API', ans: 1, why: 'sécurité : chaque ligne se relit' },
  { t: 'Un outil interne pour trier des logs', ans: 0, why: 'usage perso, peu de risque' },
  { t: 'Le refactoring d’un module legacy', ans: 1, why: 'sans filet de tests, il casse tout' },
];

const M2_QuandVibe: Page = () => {
  const [place, setPlace] = useState<(0 | 1 | null)[]>(M2_CASES.map(() => null));
  const set = (i: number, v: 0 | 1) => setPlace(place.map((p, j) => (j === i ? (p === v ? null : v) : p)));
  return (
    <Frame mod={2} kind="exercice">
      <Title>Vibe pur ou ingénierie agentique ?</Title>
      <Lede>Dites-moi au micro où va chaque situation : je la range, puis on regarde le pourquoi.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 16 }}>
        {M2_CASES.map((c, i) => {
          const p = place[i];
          const good = p !== null && p === c.ans;
          return (
            <div key={c.t} className={A.in} style={{ ...dl(80 * i), background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10, borderLeft: `6px solid ${p === null ? C.rule : good ? C.green : C.coral}` }}>
              <div style={{ fontSize: 23, fontWeight: 600, color: C.ink, lineHeight: 1.3 }}>{c.t}</div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Btn size={18} tone="pink" ghost={p !== 0} onClick={() => set(i, 0)}>
                  Vibe pur
                </Btn>
                <Btn size={18} tone="navy" ghost={p !== 1} onClick={() => set(i, 1)}>
                  Ingénierie
                </Btn>
                {p !== null ? (
                  <span style={{ fontSize: 19, color: good ? T.green.fg : T.coral.fg }}>
                    {good ? '✓' : '✗'} {c.why}
                  </span>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
      <div className={A.fade} style={{ position: 'absolute', left: 120, top: 880, width: 1680, ...dl(700) }}>
        <Callout tone="blue" icon="scale" title="Deux questions suffisent" size={23}>
          Si ce code est faux, <strong>qui s’en rend compte, et quand</strong> ? Et <strong>combien ça coûte</strong> ? Faible et tout de suite : vibe. Sinon : méthode.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── La boucle pro ──────────────────────────────────────────────────────────
const M2Step = ({ n, icon, tone, title, children, beat }: { n: number; icon: IconName; tone: Tone; title: string; children: ReactNode; beat: number }) => (
  <div className={beat ? b.on(beat) : A.in} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '20px 22px', borderTop: `7px solid ${STRONG[tone]}`, display: 'flex', flexDirection: 'column', gap: 10 }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <IconTile name={icon} tone={tone} size={52} />
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 36, color: T[tone].bd }}>{n}</span>
    </div>
    <div style={{ fontSize: 25, fontWeight: 700, color: C.ink }}>{title}</div>
    <div style={{ fontSize: 20, lineHeight: 1.4, color: C.soft }}>{children}</div>
  </div>
);

const M2_Boucle: Page = () => (
  <Frame mod={2} beats={4}>
    <Title>La boucle de l’ingénierie agentique</Title>
    <Lede>La même boucle que l’agent, un cran au-dessus : c’est vous qui la tenez.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 18 }}>
      <M2Step n={1} icon="target" tone="blue" title="Intention" beat={0}>
        Le résultat attendu et comment on saura que c’est fini : un test, un critère.
      </M2Step>
      <M2Step n={2} icon="layers" tone="teal" title="Contexte" beat={1}>
        Les fichiers utiles, les règles du projet, une session propre.
      </M2Step>
      <M2Step n={3} icon="sparkles" tone="violet" title="Génération" beat={2}>
        L’agent planifie, écrit, lance les tests. Petites étapes.
      </M2Step>
      <M2Step n={4} icon="shieldCheck" tone="green" title="Vérification" beat={3}>
        Tests verts, diff relu, comportement essayé. Pas de « ça a l’air bon ».
      </M2Step>
      <M2Step n={5} icon="git" tone="navy" title="Commit ou rollback" beat={4}>
        Ça marche : on commite. Ça dérive : on revient au dernier commit, sans regret.
      </M2Step>
    </div>
    <div className={b.on(4)} style={{ position: 'absolute', left: 120, top: 640, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 24 }}>
      <Callout tone="coral" icon="alert" title="Le piège du vibe coding" size={22}>
        Sauter l’étape 4 et enchaîner « corrige ça » : chaque correction ajoute du code que personne n’a lu.
      </Callout>
      <Callout tone="green" icon="reset" title="La règle des trois essais" size={22}>
        Trois allers-retours sans progrès : on arrête, on revient au commit, on reformule l’intention.
      </Callout>
    </div>
  </Frame>
);

// ─── Panorama des outils ────────────────────────────────────────────────────
const M2Tool = ({ name, by, tone, icon, children, d }: { name: string; by: string; tone: Tone; icon: IconName; children: ReactNode; d: number }) => (
  <div className={A.in} style={{ background: C.card, borderRadius: 18, boxShadow: SHADOW, padding: '18px 22px', borderTop: `6px solid ${STRONG[tone]}`, ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <IconTile name={icon} tone={tone} size={46} />
      <div>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 25, color: C.navy }}>{name}</div>
        <div style={{ fontSize: 17, color: C.muted }}>{by}</div>
      </div>
    </div>
    <div style={{ marginTop: 12, fontSize: 19, lineHeight: 1.45, color: C.soft }}>{children}</div>
  </div>
);

const M2_Outils: Page = () => (
  <Frame mod={2} kind="actu">
    <Title>Les agents de code, en novembre 2026</Title>
    <Lede>Ils convergent : mode agent, instructions de projet, skills, MCP, agents cloud. Les différences sont ailleurs.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 20 }}>
      <M2Tool name="GitHub Copilot" by="GitHub · Microsoft" tone="blue" icon="code" d={100}>
        Agent dans VS Code, Copilot CLI, agent cloud qui part d’une issue et ouvre une PR. Plusieurs fournisseurs de modèles.
      </M2Tool>
      <M2Tool name="Claude Code" by="Anthropic" tone="coral" icon="terminal" d={180}>
        Né dans le terminal ; extension VS Code, web et bureau. Sous-agents, hooks, skills et plugins très aboutis.
      </M2Tool>
      <M2Tool name="Codex" by="OpenAI" tone="green" icon="bot" d={260}>
        CLI open source, extension VS Code, tâches cloud en parallèle. Bac à sable par défaut, AGENTS.md natif.
      </M2Tool>
      <M2Tool name="Cursor" by="Anysphere" tone="violet" icon="pointer" d={340}>
        Éditeur dérivé de VS Code, conçu autour de l’agent ; agents en arrière-plan, plusieurs modèles.
      </M2Tool>
      <M2Tool name="Antigravity" by="Google" tone="yellow" icon="sparkles" d={420}>
        Éditeur « agent d’abord » : une vue gestionnaire pour piloter plusieurs agents Gemini.
      </M2Tool>
      <M2Tool name="Et aussi" by="open source ou spécialisés" tone="grey" icon="puzzle" d={500}>
        Gemini CLI, OpenCode, Cline, Roo Code, Kiro (spécifications d’abord), Windsurf…
      </M2Tool>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 860, width: 1680, ...dl(700) }}>
      <Callout tone="blue" icon="bulb" title="Recommandé pour la formation : VS Code" size={22}>
        Copilot, Claude Code et Codex s’y installent côte à côte. Vous gardez votre outil ; je montre les trois.
      </Callout>
    </div>
  </Frame>
);

// ─── La couche commune ──────────────────────────────────────────────────────
const M2_COMMON: { what: string; icon: IconName; copilot: string; claude: string; codex: string }[] = [
  { what: 'Instructions du projet', icon: 'note', copilot: 'AGENTS.md · .github/copilot-instructions.md', claude: 'CLAUDE.md (importe @AGENTS.md)', codex: 'AGENTS.md' },
  { what: 'Skills (SKILL.md)', icon: 'puzzle', copilot: '.agents/skills/ · .github/skills/', claude: '.claude/skills/', codex: '.agents/skills/' },
  { what: 'Sous-agents', icon: 'users', copilot: '.github/agents/*.agent.md', claude: '.claude/agents/*.md', codex: '.codex/agents/*.toml' },
  { what: 'Hooks', icon: 'bolt', copilot: '.github/hooks/*.json', claude: '.claude/settings.json', codex: '.codex/hooks.json (bêta)' },
  { what: 'Serveurs MCP', icon: 'plug', copilot: '.vscode/mcp.json', claude: '.mcp.json', codex: '.codex/config.toml' },
];

const M2Cell = ({ children, tone }: { children: ReactNode; tone: Tone }) => (
  <div style={{ fontFamily: mono, fontSize: 17, lineHeight: 1.35, color: T[tone].fg, background: T[tone].bg, borderRadius: 10, padding: '10px 12px' }}>{children}</div>
);

const M2_Commun: Page = () => (
  <Frame mod={2} beats={1}>
    <Title>La couche commune : même idée, trois chemins</Title>
    <Lede>Ce que vous apprenez ici passe d’un outil à l’autre. Seuls les noms de dossiers changent.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 250, width: 1680, display: 'grid', gridTemplateColumns: '330px repeat(3, minmax(0, 1fr))', gap: '10px 14px', alignItems: 'center' }}>
      <span />
      <span style={{ fontSize: 22, fontWeight: 800, color: T.blue.fg }}>Copilot</span>
      <span style={{ fontSize: 22, fontWeight: 800, color: T.coral.fg }}>Claude Code</span>
      <span style={{ fontSize: 22, fontWeight: 800, color: T.green.fg }}>Codex</span>
      {M2_COMMON.map((r) => (
        <Fragment key={r.what}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <IconTile name={r.icon} tone="navy" size={42} />
            <span style={{ fontSize: 22, fontWeight: 700, color: C.ink }}>{r.what}</span>
          </div>
          <M2Cell tone="blue">{r.copilot}</M2Cell>
          <M2Cell tone="coral">{r.claude}</M2Cell>
          <M2Cell tone="green">{r.codex}</M2Cell>
        </Fragment>
      ))}
    </div>
    <div className={b.on(1)} style={{ position: 'absolute', left: 120, top: 810, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 24 }}>
      <Callout tone="green" icon="check" title="Standards ouverts" size={22}>
        AGENTS.md, le format SKILL.md, MCP et Agent Plugins 1.0 (août 2026) sont partagés par la plupart des outils.
      </Callout>
      <Callout tone="yellow" icon="alert" title="Chemins relevés le 28 nov. 2026" size={22}>
        Ils bougent vite : vérifiez la doc de votre outil. L’idée, elle, reste.
      </Callout>
    </div>
  </Frame>
);

// ─── Démo ───────────────────────────────────────────────────────────────────
const M2_Demo: Page = () => (
  <Frame mod={2} kind="demo" beats={3}>
    <Title>Démo : la même demande, deux agents, deux résultats</Title>
    <Lede>Je partage mon écran. Une demande volontairement vague, dans Escale : regardez ce que chacun suppose.</Lede>
    <CodeDark file="La demande" size={22} cls={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1000 }}>
      <Cs>{'« Ajoute une page qui liste les espaces\n  disponibles demain matin. »'}</Cs>
    </CodeDark>
    <div style={{ position: 'absolute', left: 120, top: 420, width: 1000, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Row2 icon="eye" tone="blue" title="Ce qu’il a lu avant d’écrire" cls={b.on(1)}>
        Le domaine ? Les tests ? Ou rien du tout ?
      </Row2>
      <Row2 icon="alert" tone="coral" title="Ce qu’il a supposé" cls={b.on(2)}>
        « demain matin » : quel fuseau ? quelles heures ? une dépendance de dates ajoutée ?
      </Row2>
      <Row2 icon="flask" tone="green" title="Comment il a prouvé que ça marche" cls={b.on(3)}>
        Tests lancés ? Page ouverte ? Ou « c’est fait ! » ?
      </Row2>
    </div>
    <div style={{ position: 'absolute', left: 1180, top: 262, width: 620, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="code" tone="blue" title="Agent A" size={22} pad={22} cls={A.right} style={dl(200)}>
        Copilot (mode agent), modèle par défaut.
      </Card>
      <Card icon="terminal" tone="coral" title="Agent B" size={22} pad={22} cls={A.right} style={dl(300)}>
        Claude Code ou Codex, dans le même dépôt, sur une autre branche.
      </Card>
      <Callout tone="violet" icon="eye" title="Votre rôle" size={22} cls={A.right} style={dl(450)}>
        Notez les trois réponses pour chaque agent. On compare à la fin.
      </Callout>
    </div>
  </Frame>
);

// ─── Atelier 1 ──────────────────────────────────────────────────────────────
const M2_Lab: Page = () => (
  <LabPage
    mod={2}
    n="1"
    title="Vibe-coder un prototype, puis le critiquer"
    defi="prototype"
    who="Individuel · 50 min"
    objective={
      <>
        Ressentir la vitesse <strong>et</strong> le coût du vibe coding pur : 20 minutes sans lire le code, puis 20 minutes à mesurer ce qu’on a vraiment obtenu.
      </>
    }
    where={
      <>
        Branche <PathChip size={19}>proto/carte</PathChip>, jetée à la fin
        <br />
        <PathChip size={19}>JOURNAL.md</PathChip> · 3 leçons, temps, tokens
      </>
    }
    minutes={50}
    crit={
      <>
        <CheckItem id="l1a" size={21}>Une page qui s’affiche, quelle qu’elle soit</CheckItem>
        <CheckItem id="l1b" size={21}>test:atelier1 lancé : score noté</CheckItem>
        <CheckItem id="l1c" size={21}>Grille de critique remplie, 3 leçons au journal</CheckItem>
      </>
    }
    suivi="Points d’étape à 10 min (une page ?), 20 min (fin du vibe), 40 min (grille remplie ?)."
  >
    <WStep n={1}>
      <Ic>git switch -c proto/carte</Ic>. Minuteur 20 min : faites construire <Pr>une carte des espaces disponibles, avec filtres par type et par créneau</Pr>. Acceptez tout, ne lisez pas le code.
    </WStep>
    <WStep n={2}>
      Arrêt. <Ic>npm run test:atelier1</Ic> : il vérifie des règles que vous n’avez pas données (créneaux, fuseau, capacité). Notez le score.
    </WStep>
    <WStep n={3}>
      Grille (ateliers/atelier-01) : dépendances ajoutées ? code dupliqué ? tests écrits ? secret en dur ? Puis <Ic>git diff --stat main</Ic>.
    </WStep>
    <WStep n={4}>
      Trois leçons dans JOURNAL.md, puis <Ic>git switch main</Ic>. On jette la branche ; on garde les leçons.
    </WStep>
  </LabPage>
);

// ─── Ce que le prototype nous apprend ───────────────────────────────────────
const M2_Lecons: Page = () => (
  <Frame mod={2} kind="synthese" beats={1}>
    <Title>Ce que vos prototypes nous apprennent</Title>
    <Lede>Deux ou trois volontaires partagent leur écran deux minutes : score, diff, une leçon. Puis on retourne les cartes.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 22 }}>
      <FlipCard w={400} h={300} tone="navy" backTone="green" flipAt={1} cls={A.in} front={<M2Front n={1} t="Il a ajouté des dépendances" />} back="Une lib de dates et une de cartes, pour 30 lignes de code. Règle : « pas de nouvelle dépendance sans me demander »." />
      <FlipCard w={400} h={300} tone="navy" backTone="green" flipAt={1} cls={A.in} front={<M2Front n={2} t="Il a inventé les règles" />} back="Fuseau, horaires, capacité : il a choisi pour vous, sans le dire. La spec manquait, pas le talent." />
      <FlipCard w={400} h={300} tone="navy" backTone="green" flipAt={1} cls={A.in} front={<M2Front n={3} t="Zéro test, ou des tests creux" />} back="Des tests qui vérifient que la page s’affiche, pas qu’elle a raison. Le juge doit venir de vous." />
      <FlipCard w={400} h={300} tone="navy" backTone="green" flipAt={1} cls={A.in} front={<M2Front n={4} t="Ça marche… sur son exemple" />} back="Le cas de démo passe, les cas limites cassent. Plausible n’est pas correct (Module 1)." />
    </div>
    <div className={b.on(1)} style={{ position: 'absolute', left: 120, top: 640, width: 1680 }}>
      <Callout tone="yellow" icon="bulb" title="La suite des trois jours répond à ces quatre cartes" size={24}>
        Règles du projet (M3), spec et tests d’abord (M4), garde-fous automatiques (M5), un agent relecteur (M7).
      </Callout>
    </div>
  </Frame>
);

const M2Front = ({ n, t }: { n: number; t: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
    <Num n={n} tone="coral" size={46} />
    <div style={{ fontSize: 27, fontWeight: 700, lineHeight: 1.3 }}>{t}</div>
  </div>
);

// ─── QCM ────────────────────────────────────────────────────────────────────
const M2_Qcm: Page = () => (
  <Frame mod={2} kind="qcm">
    <Title>QCM · Module 2 en quatre questions</Title>
    <QuizSeries y={200}>
      <QuizQ q="Au sens strict de Karpathy, le vibe coding, c’est…" explain="Accepter le code sans le lire, en se fiant au résultat visible. Dès qu’on relit, teste et peut expliquer le code, on fait du développement assisté par un agent.">
        <QOpt>Coder avec n’importe quel outil d’IA</QOpt>
        <QOpt ok>Accepter le code généré sans le lire</QOpt>
        <QOpt>Coder en écoutant de la musique</QOpt>
      </QuizQ>
      <QuizQ q="Plus l’agent est autonome, plus il faut…" explain="Un agent autonome boucle jusqu’à ce qu’un critère soit atteint : si ce critère (tests, hooks, CI) est faible, il « réussit » à côté de la cible.">
        <QOpt>Un modèle plus gros</QOpt>
        <QOpt>Des prompts plus longs</QOpt>
        <QOpt ok>Un juge automatique solide : tests, hooks, CI</QOpt>
      </QuizQ>
      <QuizQ q="Quel fichier est lu nativement par Copilot et par Codex ?" explain="AGENTS.md est le standard partagé ; Claude Code lit CLAUDE.md, qui peut importer AGENTS.md avec @AGENTS.md.">
        <QOpt ok>AGENTS.md</QOpt>
        <QOpt>CLAUDE.md</QOpt>
        <QOpt>.cursorrules</QOpt>
      </QuizQ>
      <QuizQ q="Trois « corrige ça » de suite sans progrès. Que faire ?" explain="Chaque correction empile du code non relu. Revenir au dernier commit et reformuler l’intention (avec un test) coûte moins cher que de creuser.">
        <QOpt>Insister avec un quatrième essai</QOpt>
        <QOpt ok>Revenir au dernier commit, reformuler l’intention</QOpt>
        <QOpt>Changer d’outil</QOpt>
      </QuizQ>
    </QuizSeries>
  </Frame>
);

const M2_Dejeuner: Page = () => <BreakPage mod={2} title="Déjeuner" back="Reprise à 13 h 30 : le harnais, et le contexte comme budget." minutes={60} icon="leaf" />;

// @@PAGES-BEGIN
export const __pages = [M2_Divider, M2_Origine, M2_Spectre, M2_QuandVibe, M2_Boucle, M2_Outils, M2_Commun, M2_Demo, M2_Lab, M2_Lecons, M2_Qcm, M2_Dejeuner];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 2 · 11:00

OBJECTIF — Annoncer le module : ce qu’est vraiment le vibe coding, quand l’utiliser, et avec quels outils.

DIRE — « Module 2 : le vibe coding, version pro. On part du mot, on le remet à sa place, et vous allez le pratiquer tout de suite, en vrai, pendant vingt minutes. Puis on regardera ce que ça a donné. »

TRANSITION — « D’où vient ce mot ? »`,
  `⏱ 4 min · ORIGINE DU MOT (2 temps)

OBJECTIF — Rendre au mot son sens d’origine et poser la distinction vibe coding / développement assisté.

DIRE — « Février 2025, Andrej Karpathy, cofondateur d’OpenAI, ex-patron de l’IA chez Tesla, écrit qu’il pratique un nouveau genre de code : il accepte tout, il ne lit plus les diffs, il colle les erreurs telles quelles, et il oublie que le code existe. Il précise : pour des projets jetables du week-end. »

→ beat 1 « Le mot a explosé : mot de l’année du dictionnaire Collins en 2025. Et il a fini par désigner toute programmation avec une IA, ce qui brouille tout. »

→ beat 2 « Ici, on garde la vitesse du vibe coding, mais avec la méthode de l’ingénieur. On parle d’ingénierie agentique. La distinction est simple, elle vient de Simon Willison : si vous relisez, testez et pouvez expliquer le code, ce n’est plus du vibe coding au sens strict. »

TRANSITION — « Entre les deux, il y a tout un spectre. »`,
  `⏱ 5 min · SPECTRE D’AUTONOMIE (interactif)

OBJECTIF — Situer les cinq niveaux d’usage et le lien autonomie ↔ juge automatique.

DIRE — « Cinq niveaux, de gauche à droite : vous écrivez et l’IA aide, puis l’IA écrit et vous jugez. »

ANIMATION — Cliquer chaque niveau et lire les quatre lignes. Insister sur le niveau 3 (fatigue d’approbation : on dit oui par réflexe au bout de vingt demandes) et le niveau 4 (l’agent « réussit » en modifiant le test : c’est pour ça que le dépôt a npm run garde).

DIRE — « Vous changez de niveau plusieurs fois par jour. Ce n’est pas une identité, c’est un réglage selon la tâche. Question au micro : à quel niveau êtes-vous le plus souvent ? » Écouter deux réponses.

TRANSITION — « Comment choisir le bon niveau ? Exercice. »`,
  `⏱ 6 min · VIBE PUR OU INGÉNIERIE (classement oral)

OBJECTIF — Donner un critère de décision : qui voit l’erreur, quand, et combien elle coûte.

DIRE — « Six situations. Pour chacune, dites-moi au micro : vibe pur, ou ingénierie agentique ? Je range, et la justification s’affiche. »

ANIMATION — Cliquer selon la majorité des voix. Désaccord intéressant : le script de migration. « Jetable, oui, mais il touche à la base : vibe pour l’écrire, méthode pour le lancer, sur une copie. »

DIRE (fin) — « Deux questions suffisent : si ce code est faux, qui s’en rend compte, et quand ? Et combien ça coûte ? »

TRANSITION — « Quand on choisit la méthode, à quoi ressemble la boucle ? »`,
  `⏱ 4 min · LA BOUCLE PRO (4 temps)

OBJECTIF — Poser la boucle intention → contexte → génération → vérification → commit, et la règle des trois essais.

DIRE — « Un : l’intention, avec le critère de fin. Si vous ne savez pas dire comment on saura que c’est fini, l’agent ne le saura pas non plus. »

→ beat 1 « Deux : le contexte. »

→ beat 2 « Trois : la génération, en petites étapes. »

→ beat 3 « Quatre : la vérification. Tests verts, diff relu, comportement essayé. »

→ beat 4 « Cinq : commit, ou rollback sans regret. Avec un agent, le code est bon marché : revenir en arrière ne coûte rien. Le piège du vibe coding, c’est d’enchaîner les “corrige ça” sans jamais revenir à l’étape 4. D’où la règle : trois essais sans progrès, on revient au commit et on reformule. »

TRANSITION — « Avec quels outils ? »`,
  `⏱ 4 min · PANORAMA DES OUTILS (actualité, périssable)

OBJECTIF — Situer les principaux agents sans prendre parti ; recommander VS Code comme terrain commun.

DIRE — « Novembre 2026 : ils convergent. Copilot, dans VS Code, en CLI et dans le cloud, avec plusieurs fournisseurs de modèles. Claude Code, né dans le terminal, très abouti sur les sous-agents, les hooks et les plugins. Codex d’OpenAI : une CLI open source, une extension, des tâches cloud, un bac à sable par défaut. Cursor, un éditeur pensé autour de l’agent. Antigravity, chez Google, avec une vue pour piloter plusieurs agents. Et d’autres, souvent open source. »

DIRE — « Pour la formation, je recommande VS Code : les trois principaux s’y installent côte à côte. Gardez votre outil. »

ANIMATION — Revérifier les mentions avant chaque session (page datée). Ne pas entrer dans les prix : renvoyer à la doc de chaque outil.

TRANSITION — « Et ce qui passe d’un outil à l’autre ? »`,
  `⏱ 4 min · LA COUCHE COMMUNE (1 temps)

OBJECTIF — Montrer que les concepts sont partagés et que seuls les chemins changent.

DIRE — « Cinq concepts, trois outils. Les instructions du projet : AGENTS.md pour Copilot et Codex ; Claude Code lit CLAUDE.md, qui peut importer AGENTS.md. Les skills, au format SKILL.md : le dossier .agents/skills est lu par Copilot et Codex, Claude Code lit .claude/skills. Les sous-agents, les hooks, les serveurs MCP : même idée, un fichier différent. »

→ beat 1 « Ces formats sont des standards ouverts, partagés par la plupart des outils, et depuis août 2026, il y a même un format commun de plugins. Attention : les chemins bougent vite, ils sont datés. L’idée reste. »

ANIMATION — Astuce pour un dépôt multi-outils : AGENTS.md comme source unique, et un CLAUDE.md d’une ligne qui contient @AGENTS.md.

TRANSITION — « Assez de théorie : démo. »`,
  `⏱ 6 min · DÉMO : DEUX AGENTS, UNE DEMANDE VAGUE (3 temps)

OBJECTIF — Montrer en direct que l’agent comble les trous de la demande, et qu’il ne prouve pas toujours son travail.

DIRE — « Une demande volontairement vague, dans Escale, donnée à deux agents sur deux branches. Notez trois choses pour chacun. »

→ beat 1 « Qu’a-t-il lu avant d’écrire ? »

→ beat 2 « Qu’a-t-il supposé ? “Demain matin”, quel fuseau, quelles heures ? A-t-il ajouté une bibliothèque de dates ? »

→ beat 3 « Comment a-t-il prouvé que ça marche ? »

ANIMATION — Faire la démo pour de vrai (pas de capture), deux branches demo/a et demo/b. Comparer avec git diff --stat. Prendre une ou deux remarques au micro.

TRANSITION — « À vous, et pour une fois, sans méthode. »`,
  `⏱ 50 min · ATELIER 1 (individuel) · 11:35

OBJECTIF — Ressentir la vitesse et le coût du vibe coding pur, puis mesurer.

DIRE — « Cinquante minutes. Vingt minutes de vibe coding pur : une branche, une demande, vous acceptez tout, vous ne lisez pas le code. Puis on arrête et on mesure : un test caché qui vérifie des règles que vous n’avez pas données, une grille de critique, le diff. Enfin trois leçons dans votre journal, et vous jetez la branche. »

ACTION — Coller dans le Chat la demande de l’étape 1 et le chemin de la grille : ateliers/atelier-01/grille.md.

ANIMATION — Points d’étape à 10, 20 et 40 minutes. Au bout de 20 minutes, dire clairement « on arrête le vibe ». Pièges fréquents : l’agent installe une bibliothèque de cartes ou de dates ; il écrit ses propres données en dur au lieu d’appeler l’API ; il « corrige » le test de l’atelier quand on lui colle l’erreur. Ceux qui finissent tôt : refaire l’étape 1 avec l’autre agent et comparer.

TRANSITION — « Qui veut nous montrer son résultat ? »`,
  `⏱ 8 min · RESTITUTION (2–3 volontaires) + CARTES

OBJECTIF — Tirer les leçons des prototypes, et relier chacune à un module à venir.

DIRE — « Deux ou trois volontaires, deux minutes chacun en partage d’écran : votre score, votre git diff --stat, une leçon. Les autres peuvent déposer une capture dans le Chat. »

ANIMATION — Minuteur de 2 minutes par volontaire. Puis :

→ beat 1 Retourner les quatre cartes en reliant ce que les volontaires ont montré : dépendances, règles inventées, tests creux, cas limites. « Chacune de ces cartes a sa réponse dans la suite : règles du projet, spec et tests d’abord, garde-fous automatiques, agent relecteur. »

TRANSITION — « QCM, puis déjeuner. »`,
  `⏱ 4 min · QCM MODULE 2 (vote oral)

OBJECTIF — Vérifier : sens du mot, autonomie ↔ juge, AGENTS.md, règle des trois essais.

DIRE — « Quatre questions. Répondez dans le Chat. »

TRANSITION — « Bon appétit. »`,
  `⏱ 60 min · DÉJEUNER · 12:30

DIRE — « Une heure de pause. On reprend à 13 h 30 avec le harnais : ce qui entoure le modèle, et ce que vous pouvez y régler. »`,
];
// @@NOTES-END
