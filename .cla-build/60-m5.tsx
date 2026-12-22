// ─── Module 5 · Agents et Claude Code ───────────────────────────────────────

const M5_Section: Page = () => (
  <Section n={5} title="Agents et Claude Code" sub="La boucle agentique, puis une équipe d’agents sur le dépôt : sous-agents, orchestration, commandes et plugins." dur="30 min + atelier 1 h 45" labs={<Tag tone="green" size={20}>Atelier 4 · Agents et sous-agents</Tag>}>
    <SecItem n={1}>La boucle d’un agent : contexte, action, vérification</SecItem>
    <SecItem n={2}>Claude Code dans l’IDE, le terminal ou le Web</SecItem>
    <SecItem n={3}>Sous-agents, orchestration et plugins</SecItem>
    <SecItem n={4}>Bonnes pratiques d’optimisation</SecItem>
  </Section>
);
M5_Section.transition = BLOOM;

// ─── La boucle agentique ────────────────────────────────────────────────────
const M5Step = ({ n, icon, tone, title, ex, x, y }: { n: number; icon: IconName; tone: Tone; title: string; ex: string; x: number; y: number }) => (
  <div className={b.pop(n)} style={{ position: 'absolute', left: x, top: y, width: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 10 }}>
    <IconTile name={icon} tone={tone} size={80} solid />
    <div style={{ fontSize: 25, fontWeight: 700, color: C.ink }}>{title}</div>
    <div style={{ fontSize: 19, color: C.muted, lineHeight: 1.35 }}>{ex}</div>
  </div>
);

const M5_Boucle: Page = () => (
  <Frame mod={5} beats={4}>
    <Title>Un agent, c’est une boucle qui s’arrête toute seule</Title>
    <Lede>Le modèle choisit l’action suivante, la lance par un outil, lit le résultat, et recommence jusqu’à juger la tâche terminée.</Lede>
    <svg width={1000} height={620} style={{ position: 'absolute', left: 120, top: 250 }} aria-hidden>
      <circle cx={500} cy={320} r={240} fill="none" stroke={C.rule} strokeWidth={4} strokeDasharray="4 12" className={A.spin} />
    </svg>
    <div className={A.pop} style={{ position: 'absolute', left: 500, top: 490, width: 240, height: 160, borderRadius: 24, background: G.navy, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW }}>
      <Icon name="target" size={40} color="#fff" />
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 26, marginTop: 6 }}>La tâche</div>
    </div>
    <M5Step n={1} icon="search" tone="blue" title="Rassembler le contexte" ex="lire, chercher, explorer le dépôt" x={455} y={250} />
    <M5Step n={2} icon="wand" tone="violet" title="Agir" ex="modifier, lancer une commande" x={790} y={500} />
    <M5Step n={3} icon="shieldCheck" tone="green" title="Vérifier" ex="tests, garde, relecture" x={455} y={700} />
    <M5Step n={4} icon="loop" tone="navy" title="Recommencer ou finir" ex="selon le résultat" x={120} y={500} />
    <div style={{ position: 'absolute', left: 1240, top: 262, width: 560, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="terminal" tone="navy" title="Claude Code = cette boucle" size={22} pad={22} cls={A.right} style={dl(300)}>
        Outils intégrés : lire, chercher, éditer, lancer des commandes, aller sur le Web, déléguer à un sous-agent.
      </Card>
      <Card icon="shield" tone="green" title="Votre rôle" size={22} pad={22} cls={A.right} style={dl(450)}>
        Lui donner le contexte, régler ses droits, et brancher la vérification <strong>dans</strong> la boucle : c’est le harnais d’hier.
      </Card>
    </div>
  </Frame>
);

// ─── CLI natif, scripts ou MCP ──────────────────────────────────────────────
const M5Way = ({ n, icon, tone, title, ex, when, cost }: { n: number; icon: IconName; tone: Tone; title: string; ex: ReactNode; when: ReactNode; cost: string }) => (
  <div className={b.on(n)} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '22px 24px', borderTop: `8px solid ${STRONG[tone]}`, display: 'flex', flexDirection: 'column', gap: 12 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <IconTile name={icon} tone={tone} size={54} solid />
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 27, color: C.navy }}>{title}</div>
    </div>
    <div style={{ fontSize: 20, color: C.soft, lineHeight: 1.4 }}>{ex}</div>
    <div style={{ fontSize: 20, color: C.ink, lineHeight: 1.4 }}>
      <strong>Quand : </strong>
      {when}
    </div>
    <div style={{ marginTop: 'auto' }}>
      <Tag tone={tone} size={18}>
        {cost}
      </Tag>
    </div>
  </div>
);

const M4_Comm: Page = () => (
  <Frame mod={4} beats={3}>
    <Title>Trois façons pour un agent d’atteindre un outil</Title>
    <Lede>Un agent qui sait lancer un terminal dispose déjà de milliers d’outils. MCP n’est pas toujours la réponse : c’est un choix.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, height: 470, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24 }}>
      <M5Way n={1} icon="terminal" tone="navy" title="CLI natif" ex={<><Ic>git</Ic>, <Ic>gh</Ic>, <Ic>npm</Ic>, <Ic>mvn</Ic>, <Ic>tsc</Ic>, <Ic>docker</Ic>, <Ic>sqlite3</Ic>…</>} when="l’outil a une ligne de commande que le modèle connaît déjà" cost="Rien à installer · zéro contexte en plus" />
      <M5Way n={2} icon="code" tone="blue" title="Scripts du projet" ex={<><Ic>node guichet.mjs garde</Ic>, un Makefile, un script de migration</>} when="la procédure est propre au projet et doit être exacte à chaque fois" cost="Déterministe · versionné avec le code" />
      <M5Way n={3} icon="plug" tone="violet" title="Serveur MCP" ex="Notion, Jira, une base interne, un outil sans CLI" when="pas de CLI, authentification OAuth, données structurées, partage entre plusieurs clients" cost="Définitions chargées dans le contexte" />
    </div>
    <div style={{ position: 'absolute', left: 120, top: 760, width: 1680 }}>
      <Callout tone="yellow" icon="alert" title="Chaque serveur MCP a un coût" size={23} cls={b.on(3)} style={dl(150)}>
        Ses définitions d’outils occupent du contexte, ses réponses entrent dans la conversation (risque d’injection), et c’est du code tiers : provenance et droits à vérifier comme une dépendance.
      </Callout>
    </div>
  </Frame>
);

// ─── MCP en une page ────────────────────────────────────────────────────────
const M5Box = ({ x, y, w, h, tone, title, children, cls }: { x: number; y: number; w: number; h: number; tone: Tone; title: string; children: ReactNode; cls?: string }) => (
  <div className={cls ?? A.pop} style={{ position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: T[tone].bg, borderRadius: 18, boxShadow: `inset 0 0 0 2px ${T[tone].bd}`, padding: '16px 20px' }}>
    <div style={{ fontFamily: display, fontWeight: 800, fontSize: 24, color: T[tone].fg }}>{title}</div>
    <div style={{ marginTop: 8, fontSize: 19, color: C.ink, lineHeight: 1.4 }}>{children}</div>
  </div>
);

const M4_MCP: Page = () => (
  <Frame mod={4}>
    <Title>MCP : un protocole ouvert pour brancher outils et données</Title>
    <Lede>Un hôte (Claude Code, l’app Claude…) parle à des serveurs MCP. Chaque serveur expose des outils, des ressources et des prompts.</Lede>
    <M5Box x={120} y={290} w={420} h={300} tone="navy" title="Hôte">
      Claude Code, l’application Claude, un IDE…
      <br />
      Il contient un client MCP par serveur et décide d’appeler ou non.
    </M5Box>
    <svg width={260} height={300} style={{ position: 'absolute', left: 540, top: 290 }} aria-hidden>
      <path d="M 10 80 H 250" stroke={C.faint} strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" className={A.march} />
      <path d="M 10 220 H 250" stroke={C.faint} strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" className={A.march} />
      <text x={130} y={66} textAnchor="middle" fontSize={18} fill={C.muted} fontFamily="JetBrains Mono, monospace">
        stdio (local)
      </text>
      <text x={130} y={206} textAnchor="middle" fontSize={18} fill={C.muted} fontFamily="JetBrains Mono, monospace">
        HTTP (distant)
      </text>
    </svg>
    <M5Box x={800} y={290} w={420} h={130} tone="teal" title="mcp-demandes (local)" cls={A.right}>
      un script du dépôt, lit la base SQLite
    </M5Box>
    <M5Box x={800} y={460} w={420} h={130} tone="violet" title="Notion (distant)" cls={A.right}>
      serveur hébergé, connexion OAuth
    </M5Box>
    <div style={{ position: 'absolute', left: 1280, top: 290, width: 520, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Row2 icon="tool" tone="blue" title="Outils" d={300}>
        actions : chercher, créer, mettre à jour
      </Row2>
      <Row2 icon="doc" tone="teal" title="Ressources" d={400}>
        données à lire : fichiers, enregistrements
      </Row2>
      <Row2 icon="note" tone="violet" title="Prompts" d={500}>
        modèles de demandes prêts à l’emploi
      </Row2>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 660, width: 1680 }}>
      <CodeDark file="Terminal" size={20} cls={A.in} style={dl(600)}>
        <Sh c="# serveur local, partagé via .mcp.json">claude mcp add --scope project demandes -- node outils/mcp-demandes/serveur.mjs</Sh>
        <Sh c="# serveur distant (option Notion)">claude mcp add --transport http notion https://mcp.notion.com/mcp</Sh>
      </CodeDark>
    </div>
  </Frame>
);

// ─── Les surfaces de Claude Code ────────────────────────────────────────────
const M5_Surfaces: Page = () => (
  <Frame mod={5}>
    <Title>Un même Claude Code, dans votre IDE ou ailleurs</Title>
    <Lede>Même moteur, mêmes fichiers de configuration dans le dépôt. Ce qui change : où tourne le code et comment vous suivez le travail.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 22 }}>
      <Card icon="code" tone="navy" title="VS Code" size={22} pad={24} cls={A.in} style={dl(100)}>
        L’extension Claude Code : un panneau dédié, les modifications en diff dans l’éditeur, la sélection et les fichiers mentionnés avec @.
        <div style={{ marginTop: 14 }}>
          <Tag tone="green" size={18}>
            Ateliers
          </Tag>
        </div>
      </Card>
      <Card icon="layers" tone="coral" title="IntelliJ" size={22} pad={24} cls={A.in} style={dl(180)}>
        Le plugin JetBrains : <Ic>claude</Ic> dans le terminal intégré, les diffs dans le visualiseur de l’IDE, la sélection et les erreurs partagées.
        <div style={{ marginTop: 14 }}>
          <Tag tone="green" size={18}>
            Ateliers
          </Tag>
        </div>
      </Card>
      <Card icon="terminal" tone="violet" title="Terminal" size={22} pad={24} cls={A.in} style={dl(260)}>
        <Ic>claude</Ic> en interactif, <Ic>claude -p</Ic> pour les scripts et la CI, comme <Ic>guichet.mjs</Ic> le fait pour vous.
      </Card>
      <Card icon="globe" tone="blue" title="Sur le Web" size={22} pad={24} cls={A.in} style={dl(340)}>
        claude.ai/code : une session dans le cloud sur votre dépôt GitHub, qui produit une branche ou une PR. Le bonus du défi final.
      </Card>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 660, width: 1680 }}>
      <Callout tone="teal" icon="git" title="Ce qui est commun" size={24} cls={A.in} style={dl(500)}>
        <Ic>CLAUDE.md</Ic>, <Ic>.claude/</Ic> et <Ic>.mcp.json</Ic> sont versionnés dans le dépôt : toute l’équipe, et toutes les surfaces, travaillent avec la même configuration.
      </Callout>
    </div>
  </Frame>
);

// ─── Anatomie du dossier .claude ────────────────────────────────────────────
const M5Tree = ({ path, tone, children, d, shared = true }: { path: string; tone: Tone; children: ReactNode; d: number; shared?: boolean }) => (
  <div className={A.left} style={{ display: 'grid', gridTemplateColumns: '440px minmax(0, 1fr) 150px', gap: 18, alignItems: 'center', ...dl(d) }}>
    <span style={{ fontFamily: mono, fontSize: 21, color: T[tone].fg, background: T[tone].bg, borderRadius: 8, padding: '5px 12px', boxShadow: `inset 0 0 0 1.5px ${T[tone].bd}` }}>{path}</span>
    <span style={{ fontSize: 21, color: C.soft, lineHeight: 1.35 }}>{children}</span>
    <Tag tone={shared ? 'green' : 'grey'} size={17}>
      {shared ? 'versionné' : 'personnel'}
    </Tag>
  </div>
);

const M2_ClaudeCode: Page = () => (
  <Frame mod={2}>
    <Title>Tout ce qui configure Claude Code tient dans le dépôt</Title>
    <Lede>Atelier après atelier, votre dépôt Guichet va s’équiper de chacun de ces fichiers. On commence dès l’Atelier 1.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 250, width: 1680, display: 'flex', flexDirection: 'column', gap: 13 }}>
      <M5Tree path="CLAUDE.md" tone="blue" d={100}>
        mémoire du projet, lue à chaque session : commandes, conventions, interdits · <strong>Atelier 1</strong>
      </M5Tree>
      <M5Tree path=".claude/settings.json" tone="navy" d={180}>
        permissions (autoriser, demander, refuser) et hooks · <strong>Atelier 2</strong>
      </M5Tree>
      <M5Tree path=".claude/skills/<nom>/SKILL.md" tone="teal" d={260}>
        procédures chargées à la demande, ou lancées par <Ic>/nom</Ic> · <strong>Ateliers 3 et 4</strong>
      </M5Tree>
      <M5Tree path=".claude/agents/<nom>.md" tone="violet" d={340}>
        sous-agents spécialisés : rôle, outils, modèle · <strong>Atelier 4</strong>
      </M5Tree>
      <M5Tree path=".mcp.json" tone="pink" d={420}>
        serveurs MCP du projet · <strong>Atelier 3</strong>
      </M5Tree>
      <M5Tree path="CLAUDE.local.md · settings.local.json" tone="grey" d={500} shared={false}>
        vos préférences, jamais commitées
      </M5Tree>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 790, width: 1680 }}>
      <Callout tone="violet" icon="archive" title="Et pour partager entre dépôts : les plugins" size={23} cls={A.in} style={dl(650)}>
        Un plugin regroupe Skills, sous-agents, hooks et serveurs MCP dans un paquet installable depuis une place de marché (<Ic>/plugin</Ic>) : la façon de standardiser une équipe. Atelier 4.
      </Callout>
    </div>
  </Frame>
);

// ─── CLAUDE.md ──────────────────────────────────────────────────────────────
const M2_ClaudeMd: Page = () => (
  <Frame mod={2} beats={2}>
    <Title>Un bon CLAUDE.md est court et vérifiable</Title>
    <Lede w={1680}>Relu à chaque session : chaque ligne coûte du contexte et doit changer un comportement. <Ic>/init</Ic> en produit un premier jet.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 960 }}>
      <CodeDark file="CLAUDE.md (extrait)" size={18} wrap cls={A.left}>
        <Ck># Guichet · portail de support client d’Oasis Digital</Ck>
        {'\n\n'}<Ck>## Architecture</Ck>
        {'\n'}- backend/ : Java 21 (Maven). serveur → pipeline → domaine ; depot (SQLite).
        {'\n'}- frontend/ : TypeScript compilé par tsc (règles : frontend/CLAUDE.md).
        {'\n\n'}<Ck>## Commandes</Ck>
        {'\n'}- Tests : `node guichet.mjs tests` · garde : `node guichet.mjs garde`
        {'\n'}- Frontend : `node guichet.mjs front` · lancer : `node guichet.mjs lancer`
        {'\n\n'}<Ck>## Règles</Ck>
        {'\n'}- contrats/demande.schema.json est la source de vérité des champs.
        {'\n'}- La priorité est calculée par le domaine, jamais par le modèle.
        {'\n'}- Ne modifie ni donnees/ ni les tests existants : corrige le code.
        {'\n\n'}<Ck>## Définition de « fini »</Ck>
        {'\n'}garde et tests au vert, frontend compilé sans erreur.
      </CodeDark>
    </div>
    <div style={{ position: 'absolute', left: 1140, top: 262, width: 660, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="checkCircle" tone="green" title="Ce qui y gagne sa place" size={22} pad={22} cls={b.on(1)}>
        Les commandes exactes, l’architecture en une ligne, les règles que Claude ne peut pas deviner, et la définition de « fini ».
      </Card>
      <Card icon="x" tone="coral" title="Ce qui n’y a pas sa place" size={22} pad={22} cls={b.on(2)}>
        L’historique du projet, des règles de style qu’un linter vérifie déjà, des consignes vagues (« écris du bon code »), des secrets.
      </Card>
      <Callout tone="navy" icon="shield" title="Une règle qui doit tenir à 100 %" size={22} cls={b.on(2)} style={dl(150)}>
        n’est pas une ligne de CLAUDE.md : c’est un hook ou une permission.
      </Callout>
    </div>
  </Frame>
);

// ─── Permissions ────────────────────────────────────────────────────────────
const M3_Permissions: Page = () => (
  <Frame mod={3}>
    <Title>Permissions : décider avant de déléguer</Title>
    <Lede>Ce que l’agent fait seul, ce qu’il doit demander, ce qui lui est interdit. Les refus l’emportent toujours.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 860 }}>
      <CodeDark file=".claude/settings.json" size={19} cls={A.left}>
        {'{'}
        {'\n'}  <Cs>"permissions"</Cs>: {'{'}
        {'\n'}    <Cs>"allow"</Cs>: [
        {'\n'}      <Cs>"Bash(node guichet.mjs *)"</Cs>,
        {'\n'}      <Cs>"Bash(git diff *)"</Cs>, <Cs>"Bash(git status)"</Cs>
        {'\n'}    ],
        {'\n'}    <Cs>"ask"</Cs>: [<Cs>"Bash(git commit *)"</Cs>],
        {'\n'}    <Cs>"deny"</Cs>: [
        {'\n'}      <Cs>"Read(./.env)"</Cs>, <Cs>"Read(./**/secrets/**)"</Cs>,
        {'\n'}      <Cs>"Bash(git push *)"</Cs>, <Cs>"Bash(curl *)"</Cs>
        {'\n'}    ]
        {'\n'}  {'}'}
        {'\n'}{'}'}
      </CodeDark>
    </div>
    <div style={{ position: 'absolute', left: 1040, top: 262, width: 760, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Eyebrow c={C.navy} size={19}>
        Les modes de permission
      </Eyebrow>
      <Row2 icon="hand" tone="grey" title="Par défaut" d={200}>
        demande avant chaque modification et chaque commande non autorisée
      </Row2>
      <Row2 icon="map" tone="blue" title="Plan" d={300}>
        lit et propose un plan, sans rien modifier : idéal pour démarrer
      </Row2>
      <Row2 icon="check" tone="green" title="Accepter les modifications" d={400}>
        modifie les fichiers sans demander ; les commandes restent soumises aux règles
      </Row2>
      <Row2 icon="alert" tone="coral" title="Sans permissions" d={500}>
        à réserver à un bac à sable isolé, sans secrets ni réseau (bonus Docker)
      </Row2>
    </div>
  </Frame>
);

// ─── Skills ─────────────────────────────────────────────────────────────────
const M4_Skills: Page = () => (
  <Frame mod={4} beats={2}>
    <Title>Skills : des procédures chargées seulement quand il le faut</Title>
    <Lede w={1680}>Au démarrage, Claude ne lit que le nom et la description de chaque Skill ; le reste n’entre dans le contexte que si la tâche correspond.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 980 }}>
      <CodeDark file=".claude/skills/ajouter-champ/SKILL.md" size={18} wrap cls={A.left}>
        <span style={{ color: '#8A8A98' }}>---</span>
        {'\n'}<Ck>name</Ck>: ajouter-champ
        {'\n'}<Ck>description</Ck>: Ajoute un champ à la demande de bout en bout (contrat, formulaire TypeScript, tableau de bord, base, tests). À utiliser dès qu’on demande d’ajouter, renommer ou rendre obligatoire un champ de demande.
        {'\n'}<span style={{ color: '#8A8A98' }}>---</span>
        {'\n\n'}<Ck># Ajouter un champ</Ck>
        {'\n'}1. Choisir la source : modèle, formulaire ou code.
        {'\n'}2. L’ajouter dans contrats/demande.schema.json.
        {'\n'}3. Base : rien à coder, les colonnes suivent le contrat.
        {'\n'}4. Formulaire : frontend/index.html ; tableau : frontend/src/colonnes.ts.
        {'\n'}5. Champ « code » : le domaine Java, avec un test.
        {'\n'}6. front, garde et tests au vert.
      </CodeDark>
    </div>
    <div style={{ position: 'absolute', left: 1160, top: 262, width: 640, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="target" tone="teal" title="La description déclenche" size={22} pad={22} cls={b.on(1)}>
        Ce qu’elle fait et <strong>quand</strong> l’utiliser, avec les mots que vous emploierez en la demandant. Une description vague, et la Skill ne se déclenche jamais.
      </Card>
      <Card icon="layers" tone="navy" title="Une Skill peut contenir des scripts" size={22} pad={22} cls={b.on(2)}>
        Les étapes exactes sont dans un script versionné ; la Skill dit quand et comment le lancer. Vous l’appelez aussi à la main : <Ic>/ajouter-champ</Ic>.
      </Card>
    </div>
  </Frame>
);

// ─── Sous-agents ────────────────────────────────────────────────────────────
const M5_SousAgents: Page = () => (
  <Frame mod={5} beats={3}>
    <Title>Sous-agents : un contexte propre, des droits restreints</Title>
    <Lede>Un sous-agent travaille dans sa propre fenêtre de contexte et ne renvoie qu’un résultat. Il a son rôle, ses outils et son modèle.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 860 }}>
      <CodeDark file=".claude/agents/relecteur-securite.md" size={19} wrap cls={A.left}>
        <span style={{ color: '#8A8A98' }}>---</span>
        {'\n'}<Ck>name</Ck>: relecteur-securite
        {'\n'}<Ck>description</Ck>: Relit les modifications de src/ sous l’angle sécurité (injection, secrets, validation). À utiliser après chaque implémentation, avant de conclure.
        {'\n'}<Ck>tools</Ck>: Read, Grep, Glob, Bash
        {'\n'}<Ck>model</Ck>: sonnet
        {'\n'}<span style={{ color: '#8A8A98' }}>---</span>
        {'\n\n'}Tu ne modifies aucun fichier. Lis `git diff`, puis rends une liste de constats : fichier, ligne, risque, correction proposée. Aucun constat sans preuve dans le code.
      </CodeDark>
    </div>
    <div style={{ position: 'absolute', left: 1040, top: 262, width: 760, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Eyebrow c={C.navy} size={19}>
        Orchestration de l’Atelier 4
      </Eyebrow>
      <div className={b.on(1)} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <Num n={1} tone="blue" size={42} />
        <span style={{ fontSize: 23, color: C.ink }}>
          <strong>Session principale</strong> : implémente avec la Skill
        </span>
      </div>
      <div className={b.on(2)} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <Num n={2} tone="violet" size={42} />
        <span style={{ fontSize: 23, color: C.ink }}>
          <strong>relecteur-securite</strong> : lit le diff, rend ses constats
        </span>
      </div>
      <div className={b.on(3)} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <Num n={3} tone="green" size={42} />
        <span style={{ fontSize: 23, color: C.ink }}>
          <strong>Session principale</strong> : corrige, relance garde et tests
        </span>
      </div>
      <Callout tone="teal" icon="bulb" title="Pourquoi pas tout dans la session ?" size={22} cls={b.on(3)} style={dl(150)}>
        Le relecteur ne voit pas les justifications de l’implémenteur : il lit le code comme un collègue. Et il n’a pas le droit d’écrire.
      </Callout>
    </div>
  </Frame>
);

// ─── Hooks ──────────────────────────────────────────────────────────────────
const M3_Hooks: Page = () => (
  <Frame mod={3} beats={2}>
    <Title>Hooks : ce qui doit arriver à chaque fois</Title>
    <Lede>Une commande lancée par Claude Code à un moment précis de la boucle. Elle ne dépend pas de la bonne volonté du modèle.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 960 }}>
      <CodeDark file=".claude/settings.json (suite)" size={19} cls={A.left}>
        <Cs>"hooks"</Cs>: {'{'}
        {'\n'}  <Cs>"PreToolUse"</Cs>: [{'{'}
        {'\n'}    <Cs>"matcher"</Cs>: <Cs>"Write|Edit"</Cs>,
        {'\n'}    <Cs>"hooks"</Cs>: [{'{'} <Cs>"type"</Cs>: <Cs>"command"</Cs>,
        {'\n'}                <Cs>"command"</Cs>: <Cs>"node .claude/hooks/bloquer-secrets.mjs"</Cs> {'}'}]
        {'\n'}  {'}'}],
        {'\n'}  <Cs>"PostToolUse"</Cs>: [{'{'}
        {'\n'}    <Cs>"matcher"</Cs>: <Cs>"Write|Edit"</Cs>,
        {'\n'}    <Cs>"hooks"</Cs>: [{'{'} <Cs>"type"</Cs>: <Cs>"command"</Cs>,
        {'\n'}                <Cs>"command"</Cs>: <Cs>"node guichet.mjs garde --rapide"</Cs> {'}'}]
        {'\n'}  {'}'}]
        {'\n'}{'}'}
      </CodeDark>
    </div>
    <div style={{ position: 'absolute', left: 1140, top: 262, width: 660, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="lock" tone="navy" title="Avant l’outil : bloquer" size={22} pad={22} cls={b.on(1)}>
        Le script lit l’appel prévu (JSON sur l’entrée standard). Code de sortie <Ic>2</Ic> : l’action est bloquée et le message d’erreur est renvoyé à Claude.
      </Card>
      <Card icon="loop" tone="green" title="Après l’outil : vérifier" size={22} pad={22} cls={b.on(2)}>
        La garde tourne après chaque modification ; si elle échoue, Claude reçoit la sortie et corrige. C’est la boucle de tout à l’heure, sans l’écrire.
      </Card>
      <div className={b.on(2)} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <Tag tone="grey" size={18}>
          SessionStart
        </Tag>
        <Tag tone="grey" size={18}>
          UserPromptSubmit
        </Tag>
        <Tag tone="grey" size={18}>
          Stop
        </Tag>
        <Tag tone="grey" size={18}>
          SubagentStop
        </Tag>
        <Tag tone="grey" size={18}>
          … <Ic>/hooks</Ic>
        </Tag>
      </div>
    </div>
  </Frame>
);

// ─── Quel mécanisme ? (cartes) ──────────────────────────────────────────────
const M5Pick = ({ need, answer, why, tone }: { need: string; answer: string; why: string; tone: Tone }) => (
  <FlipCard
    w={530}
    h={230}
    tone="grey"
    backTone={tone}
    front={
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Icon name="target" size={28} color={C.muted} />
        <div style={{ fontSize: 24, lineHeight: 1.35, color: C.ink, fontWeight: 600 }}>{need}</div>
      </div>
    }
    back={
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 32, color: T[tone].fg }}>{answer}</div>
        <div style={{ fontSize: 20, lineHeight: 1.4, color: C.ink }}>{why}</div>
      </div>
    }
  />
);

const M5_Choisir: Page = () => (
  <Frame mod={5} kind="exercice">
    <Title>À vous : quel mécanisme pour quel besoin ?</Title>
    <Lede>Votez à voix haute : CLAUDE.md, permission, Skill, sous-agent, hook ou MCP ?</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 530px)', justifyContent: 'space-between', rowGap: 28 }}>
      <M5Pick need="« Les tests se lancent avec node guichet.mjs tests »" answer="CLAUDE.md" why="Un fait sur le projet, utile à chaque session, que Claude ne peut pas deviner." tone="blue" />
      <M5Pick need="Ne jamais lire le fichier .env" answer="Permission (deny)" why="Une interdiction absolue : une règle de refus, pas une consigne." tone="navy" />
      <M5Pick need="La procédure en 6 étapes pour ajouter un champ" answer="Skill" why="Utile parfois, longue : chargée seulement quand on ajoute un champ." tone="teal" />
      <M5Pick need="Lancer la garde après chaque modification" answer="Hook (PostToolUse)" why="Doit arriver à chaque fois, sans dépendre du modèle." tone="green" />
      <M5Pick need="Une relecture sécurité sans les biais de l’auteur" answer="Sous-agent" why="Contexte séparé, droits en lecture seule, rapport synthétique." tone="violet" />
      <M5Pick need="Lire les tickets d’un outil sans ligne de commande" answer="Serveur MCP" why="Pas de CLI, authentification, données structurées : le cas d’usage de MCP." tone="pink" />
    </div>
  </Frame>
);

// ─── Optimiser ──────────────────────────────────────────────────────────────
const M5_Optim: Page = () => (
  <Frame mod={5}>
    <Title>Bonnes pratiques pour des agents efficaces</Title>
    <Lede>Ce qui fait la différence au quotidien, par ordre d’impact.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 250, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 22 }}>
      <Card icon="map" tone="blue" title="Plan d’abord" size={22} pad={22} cls={A.in} style={dl(100)}>
        Mode Plan pour toute tâche de plus de quelques fichiers : on corrige le plan, pas 300 lignes de code.
      </Card>
      <Card icon="shieldCheck" tone="green" title="Vérification dans la boucle" size={22} pad={22} cls={A.in} style={dl(180)}>
        Tests et garde lancés par un hook : l’agent voit ses erreurs tout seul et s’arrête vert.
      </Card>
      <Card icon="filter" tone="navy" title="Contexte propre" size={22} pad={22} cls={A.in} style={dl(260)}>
        <Ic>/clear</Ic> entre deux tâches, <Ic>/compact</Ic> sur une longue session, <Ic>/context</Ic> pour voir ce qui pèse.
      </Card>
      <Card icon="users" tone="violet" title="Sous-agents pour lire" size={22} pad={22} cls={A.in} style={dl(340)}>
        L’exploration d’un gros dépôt dans un sous-agent : la session principale ne reçoit que le résumé.
      </Card>
      <Card icon="layers" tone="teal" title="Parallèle, mais isolé" size={22} pad={22} cls={A.in} style={dl(420)}>
        Plusieurs sessions sur des copies de travail Git séparées, ou sur le Web : jamais deux agents sur les mêmes fichiers.
      </Card>
      <Card icon="gauge" tone="yellow" title="Le bon modèle, le bon effort" size={22} pad={22} cls={A.in} style={dl(500)}>
        <Ic>/model</Ic> et l’effort selon la tâche ; un modèle léger pour les sous-agents de lecture.
      </Card>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 760, width: 1680 }}>
      <Callout tone="pink" icon="sparkles" title="Bonus en annexe : Docker et bac à sable" size={23} cls={A.in} style={dl(650)}>
        Faire tourner des agents dans des conteneurs isolés pour les laisser travailler sans demander, et en orchestrer plusieurs en parallèle.
      </Callout>
    </div>
  </Frame>
);

// ─── Démo : une session commentée ───────────────────────────────────────────
const M5DemoStep = ({ n, icon, tone, title, children }: { n: number; icon: IconName; tone: Tone; title: string; children: ReactNode }) => (
  <div className={b.on(n)} style={{ display: 'grid', gridTemplateColumns: '64px minmax(0, 1fr)', gap: 18, alignItems: 'center', background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '14px 20px' }}>
    <IconTile name={icon} tone={tone} size={56} solid />
    <div>
      <div style={{ fontSize: 23, fontWeight: 700, color: C.ink }}>{title}</div>
      <div style={{ fontSize: 20, color: C.soft, lineHeight: 1.4 }}>{children}</div>
    </div>
  </div>
);

const M5_Demo: Page = () => (
  <Frame mod={5} kind="demo" beats={5}>
    <Title>Démo : une session Claude Code, commentée</Title>
    <Lede>Sur le dépôt corrigé de l’Atelier 4, je demande : « ajoute un champ site_web facultatif ». Observez ce qui se déclenche, et quand.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <M5DemoStep n={1} icon="map" tone="blue" title="Mode Plan">
        Claude lit CLAUDE.md, le schéma et la Skill ; il propose un plan en 5 étapes que je corrige (pas de migration destructive).
      </M5DemoStep>
      <M5DemoStep n={2} icon="sparkles" tone="teal" title="La Skill ajouter-champ se déclenche">
        Sa description correspond à la demande : la procédure entre dans le contexte à ce moment-là seulement.
      </M5DemoStep>
      <M5DemoStep n={3} icon="lock" tone="navy" title="Un hook bloque">
        Claude tente d’écrire un jeton d’exemple dans un test : PreToolUse sort en code 2, Claude reformule.
      </M5DemoStep>
      <M5DemoStep n={4} icon="loop" tone="green" title="La garde tourne après chaque modification">
        Une requête construite par concaténation est signalée ; Claude la corrige sans que je le demande.
      </M5DemoStep>
      <M5DemoStep n={5} icon="humanCheck" tone="violet" title="Le relecteur passe">
        Deux constats : une validation d’URL trop permissive, un test manquant. Correction, tests verts, commit.
      </M5DemoStep>
    </div>
  </Frame>
);

const M5_Dejeuner: Page = () => <BreakPage mod={5} title="Déjeuner" back="Reprise à 12 h 30 : l’Atelier 4, une équipe d’agents sur votre dépôt." minutes={30} icon="smile" />;

// ─── Atelier 4 ──────────────────────────────────────────────────────────────
const M5_A4: Page = () => (
  <LabPage
    mod={5}
    n="4"
    title="Agents et sous-agents"
    defi="agent"
    who="Individuel"
    minutes={105}
    objective={
      <>
        Faire travailler Claude Code <strong>en équipe d’agents</strong> : un relecteur au regard séparé, une évolution Java + TypeScript orchestrée, une commande <Ic>/livrer</Ic>, et un <strong>plugin</strong> pour partager le tout.
      </>
    }
    where={
      <>
        <Ic>.claude/agents/relecteur-securite.md</Ic>
        <br />
        le filtre par client (Java + TypeScript)
        <br />
        <Ic>.claude/skills/livrer/SKILL.md</Ic>
        <br />
        <Ic>plugins/guichet-outils/</Ic> + place de marché
      </>
    }
    crit={
      <>
        <CheckItem id="a4c1" size={21}>
          Le relecteur n’a ni Write ni Edit
        </CheckItem>
        <CheckItem id="a4c2" size={21}>
          /livrer ne part que si vous la tapez
        </CheckItem>
        <CheckItem id="a4c3" size={21}>
          Le plugin s’installe dans un autre dépôt
        </CheckItem>
      </>
    }
    suivi="Points d’étape à 12 h 55, 13 h 25 et 13 h 50 : « A4.1, A4.2, A4.3 ou A4.4 ? »"
  >
    <WStep n="4.1">Le sous-agent relecteur-securite : description, outils en lecture seule, consigne.</WStep>
    <WStep n="4.2">Mode Plan, puis le filtre par client, des deux côtés ; relecture ; commit.</WStep>
    <WStep n="4.3">
      La Skill <Ic>/livrer</Ic> : plan → code → tests → relecture → bilan.
    </WStep>
    <WStep n="4.4">Le plugin guichet-outils et sa place de marché locale.</WStep>
  </LabPage>
);

const M5_A4Etapes: Page = () => (
  <Frame mod={5} kind="lab">
    <Title>Atelier 4 · les étapes et leurs points de reprise</Title>
    <Lede>Énoncé complet dans <Ic>ateliers/A4.md</Ic>. Les hooks de l’Atelier 2 tournent pendant tout l’atelier.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 250, width: 1680, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <LabStep id="A4.1" title="Le sous-agent relecteur" min={20} d={100}>
        <Ic>name</Ic>, une <Ic>description</Ic> qui dit quand l’appeler, <Ic>tools: Read, Grep, Glob, Bash</Ic>, « aucun constat sans preuve ». Essayez-le sur l’Atelier 3.
      </LabStep>
      <LabStep id="A4.2" title="Une évolution Java + TypeScript, orchestrée" min={35} d={200}>
        Filtrer par client : <Ic>Filtre.parClient</Ic> côté Java, <Ic>urlDemandes</Ic> et un champ de filtre côté TypeScript. Plan, implémentation, relecteur, commit.
      </LabStep>
      <LabStep id="A4.3" title="La commande /livrer" min={25} d={300}>
        Une Skill avec <Ic>disable-model-invocation: true</Ic> et <Ic>$ARGUMENTS</Ic> : plan validé, garde et tests, relecture, bilan. Essayez-la sur une petite évolution.
      </LabStep>
      <LabStep id="A4.4" title="Le plugin de l’équipe" min={25} d={400}>
        <Ic>plugins/guichet-outils/</Ic> (skills, agent, hook en <Ic>{'${CLAUDE_PLUGIN_ROOT}'}</Ic>) et <Ic>.claude-plugin/marketplace.json</Ic> ; <Ic>/plugin install</Ic> ailleurs.
      </LabStep>
    </div>
  </Frame>
);

// ═══ Orchestration d’agents : simulation + potentiel (dupliqués de copilot-avance p. 67–68) ═══
CSS.push(`
@keyframes ${P}-swap{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.${P}-swap{animation:${P}-swap 480ms ${EASE} var(--d,0ms) both}
@keyframes ${P}-pkt{from{transform:translate(var(--x0),var(--y0)) translate(-50%,-50%) scale(.6);opacity:0}12%{opacity:1}to{transform:translate(var(--x1),var(--y1)) translate(-50%,-50%) scale(1);opacity:1}}
.${P}-pkt{position:absolute;left:0;top:0;animation:${P}-pkt 1050ms ${EASE} var(--d,0ms) both;pointer-events:none}
@keyframes ${P}-edge{to{stroke-dashoffset:-28}}
.${P}-edge{stroke-dasharray:10 8;animation:${P}-edge 700ms linear infinite}
.${P}-agn{transition:transform 360ms ${EASE_BACK},box-shadow 300ms ${EASE},opacity 300ms ${EASE},background 300ms ${EASE}}
`);

const MTabs = ({ items, cur, set, size = 21 }: { items: string[]; cur: number; set: (i: number) => void; size?: number }) => (
  <div style={{ display: 'flex', gap: 12 }}>
    {items.map((t, i) => (
      <Btn key={t} size={size} tone="blue" ghost={i !== cur} onClick={() => set(i)}>
        {t}
      </Btn>
    ))}
  </div>
);

type NodeId = 'H' | 'HUB' | 'ARC' | 'TST' | 'REF' | 'AUD' | 'DOC';
const NODES6: Record<NodeId, { x: number; y: number; label: string; icon: IconName; tone: Tone }> = {
  H: { x: 215, y: 655, label: 'Vous', icon: 'humanCheck', tone: 'green' },
  HUB: { x: 700, y: 655, label: 'Chef d’orchestre', icon: 'route', tone: 'navy' },
  ARC: { x: 450, y: 420, label: 'Architecte', icon: 'layers', tone: 'teal' },
  TST: { x: 780, y: 390, label: 'Testeur', icon: 'flask', tone: 'pink' },
  REF: { x: 1090, y: 450, label: 'Refactoreur', icon: 'wand', tone: 'violet' },
  AUD: { x: 1090, y: 800, label: 'Auditeur', icon: 'shield', tone: 'coral' },
  DOC: { x: 700, y: 900, label: 'Documentaliste', icon: 'doc', tone: 'green' },
};
type Move = [NodeId, NodeId, string];
type SStep = { m: Move[]; log: string; bad?: boolean; gate?: boolean; cost: number };
const SCEN6: { label: string; kind: string; steps: SStep[] }[] = [
  {
    label: 'Nouvelle fonctionnalité',
    kind: 'Relais par lots',
    steps: [
      { m: [['H', 'HUB', 'brief']], log: 'Vous : « réservations récurrentes, chaque mardi, avec exceptions »', cost: 1 },
      { m: [['HUB', 'ARC', 'demande']], log: 'Architecte : 3 lots, un test par lot', cost: 2 },
      { m: [['ARC', 'HUB', 'plan']], log: 'Architecte → plan rendu au chef d’orchestre', cost: 1 },
      { m: [['HUB', 'H', 'plan']], log: 'Chef d’orchestre s’arrête : vous relisez et validez le plan', gate: true, cost: 0 },
      { m: [['HUB', 'TST', 'lot 1']], log: 'Testeur : 6 tests du lot 1, tous rouges', cost: 3 },
      { m: [['TST', 'HUB', 'tests ✗']], log: 'Chef d’orchestre : code minimal, les 6 tests passent', cost: 4 },
      { m: [['HUB', 'REF', 'lot 1 ✓']], log: 'Refactoreur : extrait RecurrenceRule, tests intouchés, verts', cost: 2 },
      { m: [['HUB', 'AUD', 'diff']], log: 'Auditeur : récurrence sans limite → 10 000 réservations possibles', cost: 2 },
      { m: [['AUD', 'HUB', '✗ faille']], log: 'Faille bloquante : retour au Testeur, test d’exploitation rouge', bad: true, cost: 1 },
      { m: [['HUB', 'TST', 'faille']], log: 'Testeur + chef : limite à 52 occurrences, test vert', cost: 3 },
      { m: [['HUB', 'DOC', 'diff']], log: 'Documentaliste : OpenAPI et README à jour', cost: 1 },
      { m: [['HUB', 'H', 'synthèse']], log: 'Vous : relecture du diff (tests d’abord), puis la PR', gate: true, cost: 0 },
    ],
  },
  {
    label: 'Revue en parallèle',
    kind: 'Éventail puis synthèse',
    steps: [
      { m: [['H', 'HUB', 'PR #42']], log: 'Vous : « fais relire la PR #42 »', cost: 1 },
      { m: [['HUB', 'ARC', 'diff'], ['HUB', 'TST', 'diff'], ['HUB', 'AUD', 'diff']], log: 'Chef d’orchestre : 3 sous-agents lancés en même temps', cost: 2 },
      { m: [['ARC', 'HUB', '1 écart au plan'], ['TST', 'HUB', '2 tests manquants'], ['AUD', 'HUB', '1 faille']], log: 'Chacun rend son rapport, depuis un contexte séparé', cost: 6 },
      { m: [['HUB', 'H', 'synthèse']], log: 'Synthèse : 1 bloquant (faille), 2 tests à ajouter → vous décidez', gate: true, cost: 1 },
    ],
  },
  {
    label: 'Bug en production',
    kind: 'Boucle courte',
    steps: [
      { m: [['H', 'HUB', 'ticket #87']], log: 'Vous : « 409 à tort : 10h–11h puis 11h–12h »', cost: 1 },
      { m: [['HUB', 'TST', 'ticket']], log: 'Testeur : un test qui reproduit le bug, rouge', cost: 2 },
      { m: [['TST', 'HUB', 'test ✗']], log: 'Chef d’orchestre : correctif minimal sur la borne, vert', cost: 2 },
      { m: [['HUB', 'AUD', 'diff']], log: 'Auditeur : rien à signaler sur 6 lignes', cost: 1 },
      { m: [['HUB', 'H', 'PR 6 lignes']], log: 'Vous : relecture rapide et fusion', gate: true, cost: 0 },
    ],
  },
  {
    label: 'Garde-fou sécurité',
    kind: 'Blocage et arbitrage',
    steps: [
      { m: [['H', 'HUB', 'brief']], log: 'Vous : « branche le Guichet sur l’annuaire de l’entreprise »', cost: 1 },
      { m: [['HUB', 'AUD', 'diff']], log: 'Chef d’orchestre : client d’annuaire écrit, envoyé à l’audit', cost: 3 },
      { m: [['AUD', 'HUB', '✗ secret en clair']], log: 'Auditeur : BLOQUÉ, mot de passe de service dans le code', bad: true, cost: 1 },
      { m: [['HUB', 'AUD', 'variable d’env.']], log: 'Chef d’orchestre : secret lu depuis l’environnement, nouvel audit', cost: 2 },
      { m: [['HUB', 'H', 'question']], log: 'Auditeur via le chef : « quel coffre-fort en production ? » → décision humaine', gate: true, cost: 1 },
    ],
  },
];

const AgNode = ({ id, state }: { id: NodeId; state: 'idle' | 'on' | 'done' | 'bad' }) => {
  const n = NODES6[id];
  const on = state === 'on' || state === 'bad';
  const ring = state === 'bad' ? C.coral : STRONG[n.tone];
  const hub = id === 'HUB';
  return (
    <div
      className={k('agn')}
      style={{
        position: 'absolute',
        left: n.x - 115,
        top: n.y - 42,
        width: 230,
        height: 84,
        boxSizing: 'border-box',
        borderRadius: 18,
        background: hub ? G.navy : on ? T[n.tone].bg : C.card,
        color: hub ? '#fff' : C.ink,
        boxShadow: on ? `0 0 0 4px ${ring}, 0 0 0 14px ${T[n.tone].bg}` : SHADOW,
        transform: on ? 'scale(1.07)' : 'none',
        opacity: state === 'idle' ? 0.72 : 1,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '0 14px',
        zIndex: 2,
      }}
    >
      <IconTile name={n.icon} tone={n.tone} size={50} solid={on || hub} />
      <span style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.15 }}>{n.label}</span>
      {state === 'done' ? (
        <span style={{ position: 'absolute', right: -8, top: -8, width: 28, height: 28, borderRadius: 99, background: C.green, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="check" size={18} sw={3} />
        </span>
      ) : null}
    </div>
  );
};

const M5_Orchestration: Page = () => {
  const [ref, beats] = useBeats();
  const [sc, setSc] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const scen = SCEN6[sc];
  const N = scen.steps.length;
  useEffect(() => {
    if (beats > 3) return;
    setSc(Math.max(0, Math.min(beats, 3)));
    setStep(0);
    setPlaying(true);
  }, [beats]);
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setStep((s) => Math.min(N, s + 1)), 1700);
    return () => window.clearInterval(id);
  }, [playing, N, sc]);
  useEffect(() => {
    if (step >= N) setPlaying(false);
  }, [step, N]);
  const cur = step > 0 ? scen.steps[step - 1] : null;
  const done = new Set<NodeId>();
  scen.steps.slice(0, Math.max(0, step - 1)).forEach((s) => s.m.forEach(([, to]) => done.add(to)));
  const active = new Set<NodeId>();
  cur?.m.forEach(([, to]) => active.add(to));
  const used = new Set<NodeId>();
  scen.steps.slice(0, step).forEach((s) => s.m.forEach(([a, z]) => [a, z].forEach((x) => x !== 'H' && x !== 'HUB' && used.add(x))));
  const gates = scen.steps.slice(0, step).filter((s) => s.gate).length;
  const cost = scen.steps.slice(0, step).reduce((a, s) => a + s.cost, 0);
  const choose = (i: number) => {
    setSc(i);
    setStep(0);
    setPlaying(true);
  };
  return (
    <Frame mod={5} kind="demo" beats={3}>
      <Title>Simulation : une équipe d’agents orchestrée</Title>
      <Lede>Le chef d’orchestre sollicite chaque agent comme sous-agent, dans son propre contexte. Choisissez un scénario et regardez circuler le travail.</Lede>
      <div ref={ref} className={A.in} style={{ position: 'absolute', left: 120, top: 262 }}>
        <MTabs items={SCEN6.map((s) => s.label)} cur={sc} set={choose} size={19} />
      </div>
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
        {(Object.keys(NODES6) as NodeId[])
          .filter((id) => id !== 'HUB')
          .map((id) => (
            <line key={id} x1={NODES6.HUB.x} y1={NODES6.HUB.y} x2={NODES6[id].x} y2={NODES6[id].y} stroke={C.rule} strokeWidth={3} strokeDasharray="4 10" />
          ))}
        {cur?.m.map(([a, z], i) => (
          <line key={`${sc}-${step}-${i}`} className={k('edge')} x1={NODES6[a].x} y1={NODES6[a].y} x2={NODES6[z].x} y2={NODES6[z].y} stroke={cur.bad ? C.coral : C.electric} strokeWidth={5} strokeLinecap="round" />
        ))}
      </svg>
      {(Object.keys(NODES6) as NodeId[]).map((id) => (
        <AgNode key={id} id={id} state={active.has(id) ? (cur?.bad ? 'bad' : 'on') : done.has(id) ? 'done' : 'idle'} />
      ))}
      {cur?.m.map(([a, z, art], i) => (
        <div
          key={`p-${sc}-${step}-${i}`}
          className={k('pkt')}
          style={{ ['--x0' as string]: `${NODES6[a].x}px`, ['--y0' as string]: `${NODES6[a].y}px`, ['--x1' as string]: `${NODES6[z].x}px`, ['--y1' as string]: `${NODES6[z].y - 62}px`, ...dl(i * 120), zIndex: 3, padding: '6px 14px', borderRadius: 99, background: cur.bad ? C.coral : C.electric, color: '#fff', fontSize: 18, fontWeight: 700, whiteSpace: 'nowrap', boxShadow: '0 10px 24px -10px rgba(11,31,92,.8)' } as CSSProperties}
        >
          {art}
        </div>
      ))}
      <div className={A.right} style={{ position: 'absolute', left: 1320, top: 262, width: 480, height: 700, boxSizing: 'border-box', background: '#0F1730', borderRadius: 20, boxShadow: SHADOW, padding: '18px 20px', display: 'flex', flexDirection: 'column', ...dl(200) }}>
        <div style={{ fontSize: 17, letterSpacing: '.1em', textTransform: 'uppercase', color: '#9AA6C8' }}>{scen.kind}</div>
        <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
          {(
            [
              ['étapes', `${step} / ${N}`],
              ['sous-agents mobilisés', `${used.size}`],
              ['validations humaines', `${gates}`],
              ['tokens (illustratif)', `≈ ${cost * 6}k`],
            ] as [string, string][]
          ).map(([l, v]) => (
            <div key={l} style={{ background: 'rgba(255,255,255,.06)', borderRadius: 10, padding: '8px 12px' }}>
              <div style={{ fontFamily: display, fontWeight: 800, fontSize: 26, color: '#fff' }}>{v}</div>
              <div style={{ fontSize: 15, color: '#9AA6C8' }}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, flex: 1, display: 'flex', flexDirection: 'column', gap: 6, overflow: 'hidden' }}>
          {scen.steps.slice(Math.max(0, step - 6), step).map((s, i, arr) => {
            const last = i === arr.length - 1;
            return (
              <div key={`${sc}-${step - arr.length + i}`} className={k('swap')} style={{ display: 'grid', gridTemplateColumns: '26px minmax(0, 1fr)', gap: 8, padding: '6px 8px', borderRadius: 8, background: last ? 'rgba(255,255,255,.08)' : 'transparent' }}>
                <Icon name={s.bad ? 'alert' : s.gate ? 'humanCheck' : 'send'} size={20} color={s.bad ? C.coral : s.gate ? '#3DDC97' : '#82AAFF'} sw={2.2} />
                <span style={{ fontSize: 17, lineHeight: 1.3, color: last ? '#fff' : '#C9D2EA' }}>{s.log}</span>
              </div>
            );
          })}
          {step === 0 ? <div style={{ fontSize: 18, color: '#7C86A8' }}>Appuyez sur Lecture…</div> : null}
        </div>
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1320, top: 980, display: 'flex', gap: 10, ...dl(300) }}>
        <Btn icon={playing ? 'pause' : 'play'} size={19} onClick={() => (step >= N ? choose(sc) : setPlaying((p) => !p))}>
          {playing ? 'Pause' : 'Lecture'}
        </Btn>
        <Btn
          icon="arrow"
          size={19}
          ghost
          onClick={() => {
            setPlaying(false);
            setStep((s) => Math.min(N, s + 1));
          }}
        >
          Pas
        </Btn>
        <Btn
          icon="reset"
          size={19}
          ghost
          tone="grey"
          onClick={() => {
            setPlaying(false);
            setStep(0);
          }}
        />
      </div>
    </Frame>
  );
};

const GANTT_SOLO: [string, number, number, Tone][] = [
  ['Planifier', 0, 2, 'teal'],
  ['Tester', 2, 5, 'pink'],
  ['Coder', 5, 9, 'navy'],
  ['Refactorer', 9, 11, 'violet'],
  ['Sécurité', 11, 13, 'coral'],
  ['Documenter', 13, 15, 'green'],
];
const GANTT_TEAM: [string, number, number, Tone][] = [
  ['Planifier', 0, 1, 'teal'],
  ['Tester', 1, 3, 'pink'],
  ['Coder', 2, 5, 'navy'],
  ['Refactorer', 4, 5.5, 'violet'],
  ['Sécurité', 4, 6, 'coral'],
  ['Documenter', 5, 6.5, 'green'],
];
const GX6 = (u: number) => (u / 15) * 1180;

const M6Gantt = ({ rows, beat, top, gates }: { rows: [string, number, number, Tone][]; beat: number; top: number; gates: number[] }) => (
  <div style={{ position: 'absolute', left: 300, top, width: 1180, height: rows.length * 34 }}>
    {rows.map(([t, a, z, tone], i) => (
      <div key={t} className={beat ? b.grow(beat) : A.grow} style={{ position: 'absolute', left: GX6(a), top: i * 34, width: GX6(z - a), height: 26, borderRadius: 8, background: STRONG[tone], transformOrigin: 'left center', display: 'flex', alignItems: 'center', paddingLeft: 10, boxSizing: 'border-box', color: '#fff', fontSize: 16, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', ...dl(i * 140) }}>
        {t}
      </div>
    ))}
    {gates.map((g) => (
      <div key={g} className={beat ? b.pop(beat) : A.pop} style={{ position: 'absolute', left: GX6(g) - 13, top: -34, width: 26, height: 26, transform: 'rotate(45deg)', background: C.green, borderRadius: 5, ...dl(900) }} />
    ))}
  </div>
);

const M5_Potentiel: Page = () => (
  <Frame mod={5} beats={2}>
    <Title>Le potentiel : spécialiser, paralléliser, se vérifier</Title>
    <Lede>Une équipe d’agents ne pense pas mieux qu’un seul modèle : elle découpe, parallélise et se contrôle. Durées illustratives.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 320, width: 170, fontSize: 21, fontWeight: 700, color: C.ink }}>
      Un agent seul
      <div style={{ fontSize: 17, fontWeight: 400, color: C.muted }}>tout dans un contexte</div>
    </div>
    <M6Gantt rows={GANTT_SOLO} beat={0} top={320} gates={[15]} />
    <div className={b.on(1)} style={{ position: 'absolute', left: 120, top: 560, width: 170, fontSize: 21, fontWeight: 700, color: C.ink }}>
      Une équipe orchestrée
      <div style={{ fontSize: 17, fontWeight: 400, color: C.muted }}>un contexte par rôle</div>
    </div>
    <M6Gantt rows={GANTT_TEAM} beat={1} top={560} gates={[1, 6.5]} />
    <div className={b.fade(1)} style={{ position: 'absolute', left: 1500, top: 560, width: 300, fontSize: 19, color: C.soft, lineHeight: 1.4 }}>
      <span style={{ display: 'inline-block', width: 16, height: 16, background: C.green, transform: 'rotate(45deg)', borderRadius: 3, marginRight: 10 }} />
      vos validations : le plan, puis le diff
    </div>
    <div className={b.on(2)} style={{ position: 'absolute', left: 120, top: 800, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 22 }}>
      <Card tone="blue" icon="target" title="Spécialisation" size={19} pad={18}>
        Un contexte court et propre par rôle : moins de bruit, de meilleures réponses.
      </Card>
      <Card tone="violet" icon="layers" title="Parallélisme" size={19} pad={18}>
        Tests, sécurité et relecture en même temps, sur le même diff.
      </Card>
      <Card tone="teal" icon="shieldCheck" title="Contrôle croisé" size={19} pad={18}>
        L’Auditeur n’a pas écrit le code qu’il relit : il le prouve.
      </Card>
      <Card tone="green" icon="note" title="Traçabilité" size={19} pad={18}>
        Chaque relais laisse un artefact relisible : plan, tests, rapport.
      </Card>
    </div>
  </Frame>
);

const M5_Pause: Page = () => <BreakPage mod={5} title="Pause" back="Dix minutes. Ensuite : le défi final, en autonomie." minutes={10} />;

// @@PAGES-BEGIN
export const __pages = [M5_Section, M5_Boucle, M5_Surfaces, M5_SousAgents, M5_Orchestration, M5_Potentiel, M5_Choisir, M5_Optim, M5_Demo, M5_Dejeuner, M5_A4, M5_A4Etapes, M5_Pause];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · SECTION MODULE 5 · J2 11:30

OBJECTIF — Annoncer le passage du workflow à l’agent, et à l’équipe d’agents.

DIRE — « Ce matin, votre code orchestrait. Maintenant, c’est le modèle qui choisit ses étapes : un agent. On voit comment il fonctionne, où il tourne, et comment le faire travailler en équipe : sous-agents, orchestration, plugins. Puis, après le déjeuner, l’Atelier 4. »

TRANSITION — « D’abord, la boucle. »`,
  `⏱ 3 min · LA BOUCLE AGENTIQUE (4 beats)

OBJECTIF — Donner le modèle mental de la boucle d’agent et du rôle du développeur.

DIRE — « Un agent est une boucle qui s’arrête toute seule. »
→ beat 1 « Il rassemble le contexte : il lit, cherche, explore. »
→ beat 2 « Il agit : il modifie, il lance une commande. »
→ beat 3 « Il vérifie. »
→ beat 4 « Et il recommence, ou il décide que c’est fini. Votre rôle : le contexte, les droits, et brancher la vérification dans la boucle, c’est-à-dire le harnais d’hier. »

TRANSITION — « Et où tourne Claude Code ? »`,
  `⏱ 2 min · TROIS SURFACES

OBJECTIF — Situer VS Code, IntelliJ, le terminal et le Web.

DIRE — « Même moteur, plusieurs façons de l’ouvrir. Dans VS Code, l’extension donne un panneau dédié et les modifications en diff dans l’éditeur. Dans IntelliJ, le plugin JetBrains : on lance claude dans le terminal intégré, et les diffs s’ouvrent dans le visualiseur de l’IDE, avec votre sélection et les erreurs partagées. Le terminal seul, pour les scripts : c’est ce que guichet.mjs fait avec claude -p. Et le Web, claude.ai/code : une session dans le cloud sur votre dépôt GitHub, qui produit une PR ; ce sera le bonus du défi final. »

ANIMATION — Faire la démo dans l’IDE majoritaire de la salle. Si claude est lancé depuis un terminal externe, la commande /ide relie la session à l’IDE.

DIRE — « Ce qui est commun : la configuration est dans le dépôt. »

TRANSITION — « Quand une seule session ne suffit plus : les sous-agents. »`,
  `⏱ 3 min · SOUS-AGENTS (3 beats)

OBJECTIF — Expliquer contexte isolé, droits restreints et orchestration implémenteur → relecteur.

DIRE — « Un sous-agent a sa propre fenêtre de contexte, ses outils et son modèle, et ne renvoie qu’un résultat. Voici le relecteur sécurité : lecture seule, Sonnet, et une consigne : aucun constat sans preuve. »
→ beat 1 « La session principale implémente avec la Skill. »
→ beat 2 « Le relecteur lit le diff et rend ses constats. »
→ beat 3 « La session principale corrige et relance garde et tests. Le relecteur ne voit pas les justifications de l’auteur : il lit le code comme un collègue. »

TRANSITION — « Et avec une équipe complète de sous-agents ? Voyons-la tourner, sur quatre scénarios. »`,
  `⏱ 5 min · SIMULATION D’ORCHESTRATION (3 beats, animation)

OBJECTIF — Visualiser quatre schémas d’orchestration : relais par lots, éventail parallèle, boucle courte, blocage par un garde-fou.

DIRE — « Premier scénario, une nouvelle fonctionnalité : les réservations récurrentes. Regardez : l’Architecte rend un plan, et le chef d’orchestre s’arrête pour vous. Puis le Testeur, le code, le Refactoreur… et l’Auditeur trouve une faille : une récurrence sans limite crée dix mille réservations. Retour en arrière, test d’exploitation, correctif. Le Documentaliste, et vous relisez le diff. »
→ beat 1 « Deuxième schéma : la revue en parallèle. Trois sous-agents relisent la même PR en même temps, chacun dans son contexte. Le chef d’orchestre fait la synthèse, vous décidez. »
→ beat 2 « Troisième : la boucle courte, un bug en production. Un test qui reproduit, un correctif minimal, un audit rapide. »
→ beat 3 « Quatrième : le garde-fou. L’Auditeur bloque un secret en clair. Et la dernière question — quel coffre-fort en production ? — n’est pas une question pour un agent : c’est une décision humaine. Regardez le compteur de tokens : chaque sous-agent consomme. On n’orchestre pas une correction de faute de frappe. »

ANIMATION — Chaque clic change de scénario et lance la lecture. Boutons Pause, Pas et Réinitialiser à droite ; les onglets sont cliquables.

TRANSITION — « Qu’est-ce qu’on y gagne vraiment ? »`,
  `⏱ 3 min · LE POTENTIEL (2 beats)

OBJECTIF — Expliquer ce que l’orchestration apporte réellement, sans survendre.

DIRE — « En haut, un agent seul : tout dans un seul contexte, une étape après l’autre, une seule validation à la fin. »
→ beat 1 « En bas, une équipe orchestrée : les étapes se chevauchent, lot par lot, et vous validez deux fois, au plan et au diff. Durées illustratives. »
→ beat 2 « Quatre gains, et aucun ne vient d’une intelligence supérieure. La spécialisation : un contexte court et propre par rôle. Le parallélisme. Le contrôle croisé : l’Auditeur n’a pas écrit le code qu’il relit. La traçabilité : chaque relais laisse un artefact relisible. »

TRANSITION — « Récapitulons tous les mécanismes vus en deux jours. »`,
  `⏱ 3 min · QUEL MÉCANISME ? (cartes, vote oral)

OBJECTIF — Récapituler les mécanismes vus depuis hier en associant chaque besoin au bon mécanisme.

DIRE — « Six besoins. Pour chacun, votez : CLAUDE.md, permission, Skill, sous-agent, hook ou MCP. »

ANIMATION — Retourner chaque carte après deux ou trois avis. La règle à retenir : un fait → CLAUDE.md ; une interdiction → permission ; une procédure → Skill ; un « à chaque fois » → hook ; un regard séparé → sous-agent ; un outil sans CLI → MCP.

TRANSITION — « Et pour finir, les bonnes pratiques. »`,
  `⏱ 2 min · BONNES PRATIQUES

OBJECTIF — Donner six pratiques d’optimisation et renvoyer Docker en bonus.

DIRE — « Par ordre d’impact : le plan d’abord ; la vérification dans la boucle ; un contexte propre, avec clear, compact et context ; des sous-agents pour lire ; du parallèle, mais isolé ; et le bon modèle avec le bon effort. »

DIRE — « L’orchestration d’agents dans des conteneurs Docker est en annexe, en bonus : on peut y revenir à la fin si le temps le permet. »

TRANSITION — « Je vous montre tout ça en action. »`,
  `⏱ 4 min · DÉMO SESSION COMMENTÉE (5 beats)

OBJECTIF — Montrer toute la configuration en action avant que les participants l’écrivent.

DIRE — « Je demande d’ajouter un champ site_web. »
→ beat 1 « Mode Plan : il lit CLAUDE.md, le schéma et la Skill, et propose un plan ; je le corrige. »
→ beat 2 « La Skill se déclenche parce que sa description correspond. »
→ beat 3 « Un hook bloque l’écriture d’un jeton : code de sortie 2, Claude reformule. »
→ beat 4 « La garde tourne après chaque modification et Claude corrige seul. »
→ beat 5 « Le relecteur trouve deux points ; correction, tests verts, commit. C’est exactement ce que vous allez construire. »

ANIMATION — Faire la démo en vrai si possible (dépôt à l’état A4.2, Claude Code dans VS Code ou IntelliJ), sinon dérouler la page. Prévoir 4 minutes : une démo en direct déborde vite.

TRANSITION — « Bon appétit, reprise à 12 h 30. »`,
  `⏱ 30 min · DÉJEUNER · J2 12:00

OBJECTIF — Pause déjeuner.

ANIMATION — Lancer le minuteur.

TRANSITION — « Atelier 4. »`,
  `⏱ 3 min · BRIEF ATELIER 4 (minuteur 105 min)

OBJECTIF — Lancer l’atelier : faire travailler Claude Code en équipe d’agents.

DIRE — « Quatre étapes. Un sous-agent relecteur, en lecture seule. Une évolution des deux côtés, Java et TypeScript, orchestrée : plan, implémentation, relecture, commit. Une commande /livrer qui enchaîne tout ça, et que vous lancez vous-même. Et un plugin, pour que toute l’équipe ait les mêmes outils. Points d’étape à 12 h 55, 13 h 25 et 13 h 50. »

ANIMATION — Lancer le minuteur. Blocages fréquents : sous-agent qui modifie des fichiers (outils non restreints : retirer Write et Edit) ; /livrer invisible (nouvelle session après la création) ; plugin refusé à l’installation (plugin.json invalide, ou source du marketplace.json qui ne commence pas par ./).

TRANSITION — « Le détail des étapes. »`,
  `⏱ 2 min · ÉTAPES DE L’ATELIER 4

OBJECTIF — Montrer les étapes et les reprises.

DIRE — « Quatre étapes. Les hooks d’hier tournent toujours : ils protègent aussi le travail des sous-agents. »

TRANSITION — « Pause à 14 h 15. »`,
  `⏱ 10 min · PAUSE · J2 14:15

OBJECTIF — Vraie pause.

ANIMATION — Lancer le minuteur.

TRANSITION — « Le défi final. »`,
];
// @@NOTES-END
