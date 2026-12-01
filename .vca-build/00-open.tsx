// ─── Ouverture ──────────────────────────────────────────────────────────────

// Shared page helpers (used across parts) ─────────────────────────────────────
const BreakPage = ({ mod, title, back, minutes, icon = 'clock' }: { mod: number; title: string; back: string; minutes: number; icon?: IconName }) => (
  <Frame mod={mod}>
    <div style={{ position: 'absolute', left: 120, top: 250, width: 1000 }}>
      <div className={A.in}>
        <IconTile name={icon} tone="yellow" size={96} solid />
      </div>
      <h2 className={A.in} style={{ margin: '40px 0 0', fontFamily: display, fontWeight: 800, fontSize: 96, lineHeight: 1.05, color: C.navy, ...dl(120) }}>
        {title}
      </h2>
      <p className={A.in} style={{ margin: '26px 0 0', fontSize: 34, lineHeight: 1.4, color: C.soft, ...dl(240) }}>
        {back}
      </p>
      <div className={A.fade} style={{ marginTop: 40, display: 'flex', gap: 14, ...dl(500) }}>
        <Tag tone="teal" size={22}>
          <Icon name="eyeOff" size={22} /> Loin de l’écran
        </Tag>
        <Tag tone="grey" size={22}>
          <Icon name="user" size={22} /> Caméra coupée si vous voulez
        </Tag>
      </div>
    </div>
    <Timer id={`pause-${mod}-${minutes}-${title}`} minutes={minutes} label={title} cls={A.right} style={{ position: 'absolute', left: 1240, top: 300, width: 560, ...dl(300) }} />
  </Frame>
);

// Two-line "what you see / what it means" row used by several modules.
const Row2 = ({ icon, tone, title, children, d = 0, cls }: { icon: IconName; tone: Tone; title: ReactNode; children: ReactNode; d?: number; cls?: string }) => (
  <div className={cls ?? A.left} style={{ display: 'flex', alignItems: 'flex-start', gap: 18, ...dl(d) }}>
    <IconTile name={icon} tone={tone} size={54} />
    <div>
      <div style={{ fontSize: 26, fontWeight: 700, color: C.ink, lineHeight: 1.25 }}>{title}</div>
      <div style={{ fontSize: 22, color: C.soft, lineHeight: 1.4, marginTop: 2 }}>{children}</div>
    </div>
  </div>
);

// Inline code chip (light).
const Ic = ({ children }: { children: ReactNode }) => (
  <code style={{ fontFamily: mono, fontSize: '0.86em', color: C.electric, background: T.blue.bg, borderRadius: 6, padding: '1px 7px' }}>{children}</code>
);

// Quoted prompt.
const Pr = ({ children }: { children: ReactNode }) => (
  <span style={{ fontStyle: 'italic', color: C.navy, background: T.violet.bg, borderRadius: 6, padding: '1px 8px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{children}</span>
);

// Numbered step line used in lab "Le défi" panels.
const WStep = ({ n, children }: { n: number; children: ReactNode }) => (
  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 12 }}>
    <Num n={n} tone="green" size={34} style={{ marginTop: 2 }} />
    <div style={{ fontSize: 22, lineHeight: 1.42, color: C.soft }}>{children}</div>
  </div>
);

// Per-tool line in a lab: the same step, said for Copilot / Claude Code / Codex.
const ToolLane = ({ copilot, claude, codex }: { copilot: ReactNode; claude: ReactNode; codex: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '150px minmax(0, 1fr)', gap: '6px 12px', fontSize: 19, lineHeight: 1.35, margin: '2px 0 12px 48px' }}>
    <span style={{ fontWeight: 700, color: T.blue.fg }}>Copilot</span>
    <span style={{ color: C.soft }}>{copilot}</span>
    <span style={{ fontWeight: 700, color: T.coral.fg }}>Claude Code</span>
    <span style={{ color: C.soft }}>{claude}</span>
    <span style={{ fontWeight: 700, color: T.green.fg }}>Codex</span>
    <span style={{ color: C.soft }}>{codex}</span>
  </div>
);

// ─── Couverture ─────────────────────────────────────────────────────────────
const O_Cover: Page = () => (
  <Frame mod={0} chrome={false}>
    <Slab x={-70} y={-60} w={370} h={1200} r={64} cls={A.left} />
    <Outline x={1450} y={-50} w={560} h={170} r={46} cls={A.fade} />
    <Outline x={-40} y={760} w={120} h={360} r={40} color="#AEB9E6" />
    <div style={{ position: 'absolute', left: 390, top: 140, width: 1420 }}>
      <div className={A.in} style={{ display: 'flex', gap: 12 }}>
        <Tag tone="violet" size={22}>
          <Icon name="calendar" size={22} /> Formation · 3 jours · 21 h
        </Tag>
        <Tag tone="blue" size={22}>
          <Icon name="sparkles" size={22} /> Développeurs · avancé
        </Tag>
        <Tag tone="teal" size={22}>
          <Icon name="globe" size={22} /> Classe virtuelle
        </Tag>
      </div>
      <h1 className={A.in} style={{ margin: '34px 0 0', fontFamily: display, fontWeight: 800, fontSize: 104, lineHeight: 1.04, letterSpacing: '-0.02em', color: C.navy, ...dl(120) }}>
        Vibe Coding avancé
        <br />
        <span style={{ color: C.electric }}>du prompt au harnais</span>
      </h1>
      <p className={A.in} style={{ margin: '30px 0 0', fontSize: 30, lineHeight: 1.45, color: C.soft, maxWidth: 1080, ...dl(240) }}>
        Spec, plan, TDD, skills, hooks, MCP, sous-agents et orchestration : coder vite avec un agent, <strong style={{ color: C.navy }}>sans perdre la main</strong>.
        Avec Copilot, Claude Code, Codex… ou l’outil que vous avez déjà.
      </p>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 1360, top: 600, ...dl(900) }}>
      <div style={{ transform: 'rotate(-7deg)', fontFamily: '"Mr Dafoe", "Segoe Script", cursive', fontSize: 78, color: C.electric, lineHeight: 1 }}>Together we grow</div>
    </div>
    <Portrait w={170} x={390} y={660} cls={A.in} />
    <div className={A.in} style={{ position: 'absolute', left: 620, top: 684, ...dl(300) }}>
      <Eyebrow c={C.muted} size={20}>
        Formateur
      </Eyebrow>
      <div style={{ marginTop: 6, fontFamily: display, fontWeight: 800, fontSize: 40, color: C.navy }}>{AUTHOR}</div>
      <div style={{ marginTop: 8, fontSize: 24, color: C.soft }}>Docaposte Institute · IA appliquée au développement</div>
    </div>
    <div className={A.pop} style={{ position: 'absolute', left: 1500, top: 790, ...dl(600) }}>
      <DapLogo size={40} />
    </div>
    <Footer left={390} />
  </Frame>
);
O_Cover.transition = BLOOM;

// ─── Formateur ──────────────────────────────────────────────────────────────
const OStatCard = ({ icon, tone, title, children, d }: { icon: IconName; tone: Tone; title: string; children: ReactNode; d: number }) => (
  <Card icon={icon} tone={tone} title={title} size={22} pad={24} cls={A.in} style={dl(d)}>
    {children}
  </Card>
);

const O_Formateur: Page = () => (
  <Frame mod={0}>
    <Title>Votre formateur</Title>
    <Portrait w={250} x={130} y={250} cls={A.in} />
    <div style={{ position: 'absolute', left: 490, top: 240, width: 1310, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className={A.in} style={{ fontFamily: display, fontWeight: 800, fontSize: 42, color: C.navy }}>
        {AUTHOR}
      </div>
      <Bullet size={27} cls={A.left} style={dl(120)}>
        Expert IA &amp; ingénierie logicielle · Ingénieur IT et doctorant en intelligence artificielle
      </Bullet>
      <Bullet size={27} cls={A.left} style={dl(200)}>
        Développeur senior depuis 18 ans (Java, Python, Web) &amp; CEO de National Quantum
      </Bullet>
      <Bullet size={27} cls={A.left} style={dl(280)}>
        Chercheur, enseignant universitaire et consultant en transformation numérique
      </Bullet>
      <Bullet size={27} cls={A.left} style={dl(360)}>
        Formateur professionnel depuis 8 ans auprès de grandes entreprises et d’équipes métiers
      </Bullet>
    </div>
    <div style={{ position: 'absolute', left: 490, top: 660, width: 1310, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 26 }}>
      <OStatCard icon="star" tone="blue" title="250+ sessions" d={500}>
        Formations animées en ingénierie logicielle et IA générative
      </OStatCard>
      <OStatCard icon="globe" tone="violet" title="60+ entreprises" d={600}>
        Accompagnées dans l’adoption concrète des outils IA
      </OStatCard>
      <OStatCard icon="users" tone="green" title="3 000+ apprenants" d={700}>
        Développeurs, profils techniques et débutants complets
      </OStatCard>
    </div>
  </Frame>
);

// ─── Classe virtuelle ───────────────────────────────────────────────────────
const O_Virtuel: Page = () => (
  <Frame mod={0}>
    <Title>Classe virtuelle : nos règles de confort</Title>
    <Lede>Je partage mon écran pour les démos ; vous travaillez sur le vôtre, avec votre propre agent.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 270, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 24 }}>
      <Card title="Caméra & micro" icon="user" tone="blue" size={23} pad={24} cls={A.in} style={dl(100)}>
        Caméra allumée si possible ; micro coupé hors prise de parole, ouvert dès que vous votez, répondez ou posez une question.
      </Card>
      <Card title="Deux écrans, idéalement" icon="code" tone="violet" size={23} pad={24} cls={A.in} style={dl(200)}>
        La classe virtuelle d’un côté, VS Code (ou votre éditeur) et un terminal de l’autre.
      </Card>
      <Card title="Ateliers 100 % individuels" icon="target" tone="green" size={23} pad={24} cls={A.in} style={dl(300)}>
        Minuteur affiché, point d’étape oral toutes les 15 à 20 minutes. Bloqué ? Partage d’écran de 2 minutes.
      </Card>
      <Card title="Zéro donnée réelle" icon="shield" tone="coral" size={23} pad={24} cls={A.in} style={dl(400)}>
        Ni code client, ni secret, ni donnée personnelle dans un prompt : le projet Escale est fictif, exprès.
      </Card>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 790, width: 1680 }}>
      <Callout tone="teal" icon="clock" title="Rythme & vraies pauses" size={25} cls={A.in} style={dl(550)}>
        9 h 00 – 12 h 30 et 13 h 30 – 17 h 30 environ, deux pauses de 15 minutes par jour, loin de l’écran. Le texte à copier arrive dans le Chat.
      </Callout>
    </div>
  </Frame>
);

// ─── Tour de table ──────────────────────────────────────────────────────────
const O_Poll: Page = () => (
  <Frame mod={0} kind="exercice">
    <Title>Tour de table &amp; point de départ</Title>
    <Lede>Écrivez dans le Chat les numéros qui vous correspondent : je compte les voix à l’écran.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 260, width: 1040 }}>
      <Eyebrow c={C.navy} style={{ marginBottom: 14 }}>
        L’agent que j’ai sur mon poste (plusieurs réponses possibles)
      </Eyebrow>
      <Poll>
        <PollRow id="o-p1" tone="blue" icon="code" label="1 · GitHub Copilot dans VS Code" />
        <PollRow id="o-p2" tone="coral" icon="terminal" label="2 · Claude Code (terminal ou extension)" />
        <PollRow id="o-p3" tone="green" icon="bot" label="3 · Codex (extension ou CLI)" />
        <PollRow id="o-p4" tone="violet" icon="sparkles" label="4 · Cursor, Antigravity ou un autre" />
      </Poll>
      <Eyebrow c={C.navy} style={{ margin: '26px 0 14px' }}>
        Mon usage aujourd’hui
      </Eyebrow>
      <Poll>
        <PollRow id="o-l1" tone="grey" icon="pointer" label="5 · Surtout l’autocomplétion et le chat" />
        <PollRow id="o-l2" tone="teal" icon="loop" label="6 · Le mode agent, presque tous les jours" />
        <PollRow id="o-l3" tone="pink" icon="org" label="7 · Déjà des skills, du MCP ou plusieurs agents" />
      </Poll>
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1230, top: 260, width: 570, ...dl(250) }}>
      <Card title="Tour de table express (30 s)" icon="chat" tone="navy" size={23} pad={26}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <Strong>1.</Strong> Votre prénom et votre stack
          </div>
          <div>
            <Strong>2.</Strong> La dernière chose que vous avez fait coder à une IA
          </div>
          <div>
            <Strong>3.</Strong> Ce qui vous a déçu ou fait peur
          </div>
        </div>
      </Card>
      <Hint style={{ marginTop: 22 }}>Ordre de la liste des participants, micro ouvert.</Hint>
    </div>
  </Frame>
);

// ─── Objectifs ──────────────────────────────────────────────────────────────
const OObj = ({ n, tone, children, d }: { n: number; tone: Tone; children: ReactNode; d: number }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 22, background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '14px 26px', ...dl(d) }}>
    <Num n={n} tone={tone} size={46} />
    <div style={{ fontSize: 26, lineHeight: 1.3, color: C.ink }}>{children}</div>
  </div>
);

const OBar = ({ label, value, pct, bg, c, d }: { label: string; value: string; pct: number; bg: string; c: string; d: number }) => (
  <div>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 21, color: C.ink }}>
      <span>{label}</span>
      <strong style={{ color: c }}>{value}</strong>
    </div>
    <div style={{ marginTop: 6, height: 16, borderRadius: 8, background: C.panel, overflow: 'hidden' }}>
      <div className={A.grow} style={{ width: `${pct}%`, height: '100%', background: bg, ...dl(d) }} />
    </div>
  </div>
);

const O_Objectifs: Page = () => (
  <Frame mod={0}>
    <Title>Les 6 objectifs de vos trois jours</Title>
    <Lede>Pas de bases de programmation : vous êtes développeurs. À la fin, vous saurez :</Lede>
    <div style={{ position: 'absolute', left: 120, top: 250, width: 1040, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <OObj n={1} tone="blue" d={100}>
        <strong>Expliquer le moteur</strong> : génération probabiliste, attention, fenêtre de contexte
      </OObj>
      <OObj n={2} tone="navy" d={180}>
        <strong>Vibe-coder avec méthode</strong> : spec, plan, TDD, git comme filet
      </OObj>
      <OObj n={3} tone="teal" d={260}>
        <strong>Construire le harnais</strong> de votre projet : instructions, contexte, permissions
      </OObj>
      <OObj n={4} tone="violet" d={340}>
        <strong>Étendre l’agent</strong> : skills, commandes, hooks, MCP, plugins
      </OObj>
      <OObj n={5} tone="pink" d={420}>
        <strong>Orchestrer plusieurs agents</strong> : sous-agents, parallèle, agents cloud
      </OObj>
      <OObj n={6} tone="coral" d={500}>
        <strong>Garder la main</strong> : qualité, sécurité, coûts
      </OObj>
    </div>
    <div style={{ position: 'absolute', left: 1220, top: 250, width: 580, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className={A.right} style={{ background: T.violet.bg, borderRadius: 20, padding: '20px 26px', boxShadow: `inset 0 0 0 2px ${T.violet.bd}`, display: 'flex', flexDirection: 'column', gap: 12, ...dl(300) }}>
        <Eyebrow c={T.violet.fg} size={19}>
          Un principe : la méthode avant l’outil
        </Eyebrow>
        <div style={{ fontSize: 22, lineHeight: 1.45, color: C.ink }}>
          Chaque atelier se fait avec <strong>Copilot</strong>, <strong>Claude Code</strong> ou <strong>Codex</strong>. Ce qui compte, c’est ce qui passe d’un outil à l’autre : AGENTS.md, SKILL.md, MCP.
        </div>
      </div>
      <div className={A.right} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '20px 26px', display: 'flex', flexDirection: 'column', gap: 14, ...dl(450) }}>
        <Eyebrow c={C.navy} size={19}>
          Le temps des trois jours
        </Eyebrow>
        <OBar label="Ateliers individuels" value="≈ 9 h 15" pct={47} bg={G.green} c={C.green} d={600} />
        <OBar label="QCM, votes, restitutions" value="≈ 1 h 30" pct={8} bg={G.violet} c={C.violet} d={700} />
        <OBar label="Apports et démonstrations" value="≈ 8 h 45" pct={45} bg={G.blue} c={C.blue} d={800} />
      </div>
    </div>
  </Frame>
);

// ─── Programme ──────────────────────────────────────────────────────────────
const OSlot = ({ t, mod, title, sub, tone, d }: { t: string; mod?: string; title: ReactNode; sub?: ReactNode; tone: Tone; d: number }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, ...dl(d) }}>
    <span style={{ flex: 'none', width: 66, fontFamily: mono, fontSize: 19, color: C.muted, paddingTop: 3 }}>{t}</span>
    <span style={{ flex: 'none', width: 11, height: 11, marginTop: 9, borderRadius: 99, background: STRONG[tone] }} />
    <div>
      <div style={{ fontSize: 21, fontWeight: 600, color: C.ink, lineHeight: 1.3 }}>
        {mod ? <span style={{ fontFamily: display, fontWeight: 800, color: STRONG[tone], marginRight: 8 }}>{mod}</span> : null}
        {title}
      </div>
      {sub ? <div style={{ fontSize: 17, color: C.muted, lineHeight: 1.35, marginTop: 2 }}>{sub}</div> : null}
    </div>
  </div>
);

const ODay = ({ icon, tone, title, sub, d, children }: { icon: IconName; tone: Tone; title: string; sub: string; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '20px 22px', ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
      <IconTile name={icon} tone={tone} size={46} solid />
      <div>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 26, color: C.navy }}>{title}</div>
        <div style={{ fontSize: 18, color: C.muted }}>{sub}</div>
      </div>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>{children}</div>
  </div>
);

const O_Programme: Page = () => (
  <Frame mod={0}>
    <Title>Le programme des trois jours</Title>
    <div style={{ position: 'absolute', left: 120, top: 190, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 28 }}>
      <ODay icon="brain" tone="blue" title="Jour 1" sub="Comprendre, poser le harnais" d={0}>
        <OSlot t="9:00" title={`Ouverture · fil rouge ${PROJECT}`} tone="grey" d={150} />
        <OSlot t="9:30" mod="M1" title="L’IA sous le capot" sub="Histoire, Transformer, génération, contexte" tone="blue" d={230} />
        <OSlot t="11:00" mod="M2" title="Vibe coding, version pro" sub="Spectre d’autonomie, outils · Atelier 1" tone="pink" d={310} />
        <OSlot t="13:30" mod="M3" title="Le harnais et le contexte" sub="AGENTS.md, budget, permissions · Atelier 2" tone="navy" d={390} />
        <OSlot t="17:00" title="Bilan du jour" tone="grey" d={470} />
      </ODay>
      <ODay icon="map" tone="teal" title="Jour 2" sub="Méthode et outillage" d={150}>
        <OSlot t="9:00" title="Reprise · quiz du Jour 1" tone="grey" d={400} />
        <OSlot t="9:15" mod="M4" title="Workflow agentique avancé" sub="Spec, plan, TDD, git filet · Atelier 3" tone="teal" d={480} />
        <OSlot t="13:30" mod="M5" title="Skills, commandes, hooks" sub="Écrire et partager · Atelier 4" tone="violet" d={560} />
        <OSlot t="15:30" mod="M6" title="MCP : brancher des outils" sub="Playwright, Context7, injection · Atelier 5" tone="green" d={640} />
        <OSlot t="17:15" title="Bilan du jour" tone="grey" d={720} />
      </ODay>
      <ODay icon="org" tone="violet" title="Jour 3" sub="Orchestrer, livrer" d={300}>
        <OSlot t="9:00" title="Reprise · quiz du Jour 2" tone="grey" d={650} />
        <OSlot t="9:15" mod="M7" title="Agents et orchestration" sub="Sous-agents, parallèle, cloud · Atelier 6" tone="violet" d={730} />
        <OSlot t="11:30" mod="M8" title="L’écosystème open source" sub="Plugins les plus étoilés · Atelier 7" tone="yellow" d={810} />
        <OSlot t="13:30" mod="M9" title="Qualité, sécurité, coûts" tone="coral" d={890} />
        <OSlot t="14:15" mod="M10" title="Projet final" sub="De l’issue à la PR, restitution" tone="navy" d={970} />
        <OSlot t="16:45" title="Évaluation · clôture" tone="grey" d={1050} />
      </ODay>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 985, display: 'flex', alignItems: 'center', gap: 12, fontSize: 21, color: C.muted, ...dl(1100) }}>
      <Icon name="map" size={24} color={C.electric} />
      Le bandeau en haut à droite indique où nous en sommes ; un clic sur un module y mène.
    </div>
  </Frame>
);

// ─── Fil rouge ──────────────────────────────────────────────────────────────
const OStep = ({ n, tone, title, out, d }: { n: number | string; tone: Tone; title: string; out: string; d: number }) => (
  <div className={A.right} style={{ display: 'flex', alignItems: 'center', gap: 14, ...dl(d) }}>
    <Num n={n} tone={tone} size={40} />
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 22, fontWeight: 700, color: C.ink, lineHeight: 1.25 }}>{title}</div>
      <div style={{ fontSize: 19, color: C.muted, lineHeight: 1.3 }}>{out}</div>
    </div>
  </div>
);

const O_FilRouge: Page = () => (
  <Frame mod={0}>
    <Title>
      Le fil rouge : <span style={{ color: C.green }}>{PROJECT}</span>, des espaces de coworking à réserver
    </Title>
    <Lede>Un réseau fictif d’espaces de travail partagés. Un seul dépôt pour les trois jours : chaque atelier ajoute une brique.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 280, width: 820, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Row2 icon="map" tone="blue" title="Des espaces et des créneaux" d={100}>
        postes, bureaux, salles ; horaires d’ouverture, fuseau horaire
      </Row2>
      <Row2 icon="calendar" tone="teal" title="Des réservations sans conflit" d={200}>
        chevauchements, capacité, annulation tardive : des règles testables
      </Row2>
      <Row2 icon="euro" tone="coral" title="Une tarification à règles" d={300}>
        heures creuses, abonnements, crédits : de quoi piéger un agent pressé
      </Row2>
      <Row2 icon="pointer" tone="violet" title="Une interface à tester de bout en bout" d={400}>
        un parcours de réservation que l’agent pilote lui-même via MCP
      </Row2>
      <div className={A.fade} style={{ display: 'flex', gap: 10, marginTop: 4, ...dl(600) }}>
        <Tag tone="navy" size={19}>TypeScript</Tag>
        <Tag tone="navy" size={19}>React + Vite</Tag>
        <Tag tone="navy" size={19}>API Node 22</Tag>
        <Tag tone="grey" size={19}>Vitest · Playwright</Tag>
      </div>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 1010, top: 268, width: 790, background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '22px 28px', ...dl(200) }}>
      <Eyebrow c={C.navy} size={20}>
        Vos 7 ateliers et le projet final
      </Eyebrow>
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '14px 24px' }}>
        <OStep n={1} tone="pink" title="Prototype jetable" out="vibe-coder, puis critiquer" d={300} />
        <OStep n={5} tone="green" title="MCP" out="l’agent teste l’interface" d={700} />
        <OStep n={2} tone="navy" title="Harnais" out="AGENTS.md mesuré" d={400} />
        <OStep n={6} tone="violet" title="Orchestration" out="3 sous-agents, 1 PR" d={800} />
        <OStep n={3} tone="teal" title="Spec, plan, TDD" out="la règle des conflits" d={500} />
        <OStep n={7} tone="yellow" title="Plugin mesuré" out="tokens avant / après" d={900} />
        <OStep n={4} tone="violet" title="Skill et hook" out="portables, partagés" d={600} />
        <OStep n="P" tone="coral" title="Projet final" out="de l’issue à la PR" d={1000} />
      </div>
    </div>
  </Frame>
);

// ─── Le kit d'ateliers ──────────────────────────────────────────────────────
const OKitRow = ({ path, children }: { path: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '270px minmax(0, 1fr)', gap: 16, alignItems: 'baseline' }}>
    <PathChip size={20}>{path}</PathChip>
    <span style={{ fontSize: 21, color: C.soft, lineHeight: 1.35 }}>{children}</span>
  </div>
);

const O_Kit: Page = () => (
  <Frame mod={0}>
    <Title>Votre kit d’ateliers : le dépôt escale-vibe</Title>
    <Lede>Un modèle de dépôt GitHub (lien à la page suivante), prévu pour trois outils. Vous l’avez reçu avec la fiche d’accueil.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 960, background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <PanelTitle icon="archive">Ce qu’il contient</PanelTitle>
      <OKitRow path="packages/domain/">les règles métier pures : réservations, tarifs</OKitRow>
      <OKitRow path="apps/">l’API Node (api/) et l’interface React (web/)</OKitRow>
      <OKitRow path="tests/acceptance/">le contrat : on ne les modifie pas</OKitRow>
      <OKitRow path="ateliers/">un énoncé par atelier, étapes minutées</OKitRow>
      <OKitRow path="reprises/">des points de reprise, si vous êtes bloqué</OKitRow>
      <OKitRow path="AGENTS.md">vide au départ : vous l’écrivez (Atelier 2)</OKitRow>
      <OKitRow path="JOURNAL.md">votre journal : temps, tokens, ce qui a marché</OKitRow>
    </div>
    <div style={{ position: 'absolute', left: 1140, top: 262, width: 660, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <CodeDark file="Terminal · escale-vibe" size={20} cls={A.right} style={dl(200)}>
        <Cf>npm</Cf> run verifier-poste <Cc>{'# avant tout'}</Cc>
        {'\n'}
        <Cf>npm</Cf> run test:atelier3 <Cc>{'  # 1 à 7'}</Cc>
        {'\n'}
        <Cf>npm</Cf> run reprise -- 4 <Cc>{'   # rattraper'}</Cc>
        {'\n'}
        <Cf>npm</Cf> run garde <Cc>{'         # contrat intact ?'}</Cc>
      </CodeDark>
      <Callout tone="green" icon="flask" title="Des tests rouges au départ" size={23} cls={A.right} style={dl(400)}>
        Chaque atelier les fait passer au vert. Un agent qui « répare » un test au lieu du code est pris par <Ic>npm run garde</Ic>.
      </Callout>
    </div>
  </Frame>
);

// ─── Dépôt modèle des ateliers (lien cliquable + copier) ──────────────────────
const REPO_URL = 'https://github.com/houssemeddinelassoued/escale-vibe';
const REPO_CLONE = `git clone ${REPO_URL}.git`;

const copierTexte = async (txt: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(txt);
    return true;
  } catch {
    const t = document.createElement('textarea');
    t.value = txt;
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  }
};

const OUse = ({ n, children }: { n: number; children: ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
    <Num n={n} tone="blue" size={36} style={{ marginTop: 2 }} />
    <div style={{ fontSize: 23, lineHeight: 1.4, color: C.ink }}>{children}</div>
  </div>
);

const O_Depot: Page = () => {
  const [copie, setCopie] = useState<'lien' | 'clone' | null>(null);
  const copier = (quoi: 'lien' | 'clone') => {
    void copierTexte(quoi === 'lien' ? REPO_URL : REPO_CLONE).then((ok) => {
      if (!ok) return;
      setCopie(quoi);
      window.setTimeout(() => setCopie((c) => (c === quoi ? null : c)), 2200);
    });
  };
  return (
    <Frame mod={0}>
      <Title>Le dépôt modèle des ateliers, sur GitHub</Title>
      <Lede>Un clic pour l’ouvrir, un clic pour copier le lien et le coller dans le Chat.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 262, width: 1020, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div className={A.in} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '26px 32px', display: 'flex', flexDirection: 'column', gap: 22 }}>
          <PanelTitle icon="git">Le lien du dépôt modèle</PanelTitle>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-osd-interactive
            style={{ fontFamily: mono, fontSize: 30, fontWeight: 600, color: T.blue.fg, textDecoration: 'underline', textUnderlineOffset: 6, textDecorationThickness: 2, whiteSpace: 'nowrap', userSelect: 'all' }}
          >
            github.com/houssemeddinelassoued/escale-vibe
          </a>
          <div style={{ display: 'flex', gap: 18 }}>
            <Btn icon="globe" size={24} onClick={() => window.open(REPO_URL, '_blank', 'noopener')}>
              Ouvrir le dépôt
            </Btn>
            <Btn icon={copie === 'lien' ? 'check' : 'link'} tone={copie === 'lien' ? 'green' : 'blue'} ghost={copie !== 'lien'} size={24} onClick={() => copier('lien')}>
              {copie === 'lien' ? 'Lien copié !' : 'Copier le lien'}
            </Btn>
            <Btn icon={copie === 'clone' ? 'check' : 'code'} tone={copie === 'clone' ? 'green' : 'navy'} ghost={copie !== 'clone'} size={24} onClick={() => copier('clone')}>
              {copie === 'clone' ? 'Copié !' : 'Copier git clone'}
            </Btn>
          </div>
        </div>
        <div className={A.in} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 16, ...dl(200) }}>
          <PanelTitle icon="plus">Votre copie, en trois gestes</PanelTitle>
          <OUse n={1}>
            Bouton vert <strong>Use this template › Create a new repository</strong>, dans votre compte GitHub
          </OUse>
          <OUse n={2}>
            <Ic>git clone</Ic> de <strong>votre</strong> dépôt, puis <Ic>npm install</Ic>
          </OUse>
          <OUse n={3}>
            Ouvrir le dossier dans VS Code, puis <Ic>npm run verifier-poste</Ic>
          </OUse>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1200, top: 262, width: 600, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Card tone="teal" icon="archive" title="Pas de compte ou pas de Git ?" size={23} cls={A.right} style={dl(300)}>
          <b>Code › Download ZIP</b>, décompressez, puis <Ic>git init</Ic> et un premier commit.
        </Card>
        <Card tone="violet" icon="git" title="Pourquoi un vrai dépôt Git ?" size={23} cls={A.right} style={dl(450)}>
          Git est le filet de l’agent : un commit par étape, des worktrees pour les agents en parallèle, une PR au projet final.
        </Card>
        <Callout tone="green" icon="lock" title="Votre copie, votre code" size={23} cls={A.right} style={dl(600)}>
          Vous poussez sur votre dépôt, jamais sur le modèle.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Vérification du poste ──────────────────────────────────────────────────
const O_Setup: Page = () => (
  <Frame mod={0} kind="exercice">
    <Title>Vérification du poste : cinq minutes avant de coder</Title>
    <Lede>La fiche d’accueil l’a préparée il y a une semaine. Chacun vérifie à nouveau sur son poste, maintenant.</Lede>
    <Checklist>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1060, display: 'flex', flexDirection: 'column', gap: 13 }}>
        <CheckItem id="su1" size={25}>Votre copie d’escale-vibe ouverte dans VS Code</CheckItem>
        <CheckItem id="su2" size={25}>Node 22 : npm run verifier-poste affiche « poste prêt »</CheckItem>
        <CheckItem id="su3" size={25}>Votre agent connecté : Copilot, Claude Code ou Codex</CheckItem>
        <CheckItem id="su4" size={25}>« Explique ce dépôt en 3 phrases » : une réponse arrive</CheckItem>
        <CheckItem id="su5" size={25}>npx playwright install chromium : fait (Jour 2)</CheckItem>
        <CheckItem id="su6" size={25}>Deux fenêtres côte à côte : classe virtuelle et éditeur</CheckItem>
      </div>
      <div style={{ position: 'absolute', left: 1240, top: 262, width: 560, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <Timer id="setup" minutes={5} label="Vérification" cls={A.right} style={{ width: 560, ...dl(200) }} />
        <Callout title="Une ligne qui coince ?" tone="blue" icon="plug" cls={A.right} style={dl(400)} size={23}>
          Dites-le au micro. Pas d’agent du tout ? Copilot Free ou Codex avec un compte ChatGPT suffisent pour les ateliers.
        </Callout>
      </div>
    </Checklist>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [O_Cover, O_Formateur, O_Virtuel, O_Poll, O_Objectifs, O_Programme, O_FilRouge, O_Kit, O_Depot, O_Setup];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 2 min · COUVERTURE · J1 9:00

OBJECTIF — Accueillir chaque participant, vérifier le son et poser la promesse : aller vite avec un agent, sans perdre la main.

DIRE — « Bonjour à toutes et à tous, bienvenue dans cette formation Vibe Coding avancé. Vous êtes développeurs : on ne refera pas les bases. Trois jours pour passer de “je demande du code à une IA” à “je pilote un agent, je lui construis un harnais, j’orchestre plusieurs agents, et je vérifie ce qu’ils livrent”. Avant tout : est-ce que tout le monde m’entend bien ? Dites-moi “oui” au micro. »

ANIMATION — Laisser la page affichée pendant les connexions. Saluer chaque arrivant par son prénom.

TRANSITION — « Quelques mots sur moi. »`,
  `⏱ 2 min · FORMATEUR

OBJECTIF — Asseoir la légitimité en une minute, sans s’étendre.

DIRE — « Je suis développeur depuis dix-huit ans, chercheur en intelligence artificielle, et je forme des équipes à ces outils depuis huit ans. J’utilise des agents de code tous les jours, Copilot, Claude Code et Codex : ce que je vais vous montrer, ce sont des usages réels, avec leurs limites. »

TRANSITION — « Comme nous sommes en classe virtuelle, fixons quelques règles de confort. »`,
  `⏱ 2 min · CLASSE VIRTUELLE

OBJECTIF — Fixer les règles de la classe virtuelle : caméra, micro, écrans, ateliers individuels, données.

DIRE — « Caméra allumée si vous le pouvez ; micro coupé quand vous ne parlez pas. L’idéal, deux écrans : la classe d’un côté, l’éditeur et un terminal de l’autre. Tous les ateliers sont individuels, sur votre poste : je ne vois pas vos écrans, donc je ferai des points d’étape au micro toutes les quinze à vingt minutes. Bloqué : vous le dites, et vous partagez votre écran deux minutes. Et la règle d’or : aucune donnée réelle, aucun code client dans un agent pendant la formation. »

ANIMATION — Coller dans le Chat le lien du dépôt modèle (page Dépôt).

TRANSITION — « Faisons connaissance, et voyons quels outils vous avez. »`,
  `⏱ 7 min · TOUR DE TABLE (vote oral)

OBJECTIF — Savoir quels agents sont installés et le niveau d’usage, pour choisir l’outil des démos et doser M5 à M7.

DIRE — « Premier vote, dans le Chat, plusieurs réponses possibles : quel agent avez-vous sur votre poste ? 1 Copilot, 2 Claude Code, 3 Codex, 4 un autre. » Cliquer une ligne par voix. « Deuxième vote : votre usage aujourd’hui, 5, 6 ou 7. » Puis : « Tour de table express, trente secondes chacun, dans l’ordre de la liste : prénom et stack, la dernière chose que vous avez fait coder à une IA, et ce qui vous a déçu ou fait peur. »

ANIMATION — Noter les déceptions citées (code faux, tests modifiés, contexte perdu, coût…) : chacune a sa réponse dans un module, y revenir explicitement. Majorité sans agent du tout : faire installer Copilot Free ou Codex pendant la pause.

TRANSITION — « Voici ce que vous saurez faire dans trois jours. »`,
  `⏱ 2 min · OBJECTIFS

OBJECTIF — Présenter les six objectifs, le principe multi-outils et la part de pratique.

DIRE — « Six objectifs. Comprendre le moteur : pas pour faire de la théorie, mais parce que chaque bonne pratique du vibe coding s’explique par la façon dont le modèle génère et par la taille de sa fenêtre de contexte. Puis la méthode, le harnais, les extensions, l’orchestration, et garder la main. »

DIRE — « À droite, le principe : la méthode avant l’outil. Chaque atelier marche avec Copilot, Claude Code ou Codex. Ce que vous emportez, c’est ce qui passe d’un outil à l’autre : AGENTS.md, les skills, MCP. Près de la moitié du temps, vous êtes sur votre poste. »

TRANSITION — « Le déroulé. »`,
  `⏱ 2 min · PROGRAMME

OBJECTIF — Donner le déroulé des trois jours et le repère du bandeau.

DIRE — « Jour 1 : comprendre et poser le harnais. Le moteur, ce qu’est vraiment le vibe coding, et ce qui entoure le modèle. Jour 2 : la méthode et l’outillage. Spec, plan, tests d’abord ; skills, commandes et hooks ; MCP pour brancher des outils. Jour 3 : orchestrer et livrer. Sous-agents, agents en parallèle et agents cloud ; l’écosystème open source, avec les plugins les plus étoilés ; qualité et coûts ; et un projet final, de l’issue à la pull request. »

ANIMATION — Les horaires sont indicatifs : ajuster au rythme du groupe. Montrer qu’un clic sur une puce M1…M10 du bandeau mène au module.

TRANSITION — « Parlons du projet sur lequel vous allez travailler. »`,
  `⏱ 3 min · FIL ROUGE ESCALE

OBJECTIF — Présenter Escale et la chaîne des ateliers.

DIRE — « Escale est un réseau fictif d’espaces de coworking : des postes, des bureaux, des salles, qu’on réserve par créneau. Le métier est riche en règles testables, et c’est exprès : chevauchements de réservations, capacité, annulation tardive, tarifs en heures creuses ou par abonnement. Chaque règle devient un test qui juge ce que l’agent écrit. Et il y a une interface React, qu’un agent va tester lui-même au Jour 2. »

DIRE — « À droite, vos sept ateliers et le projet final : chacun ajoute une brique au même dépôt. »

TRANSITION — « Ouvrons ce dépôt. »`,
  `⏱ 3 min · KIT D’ATELIERS

OBJECTIF — Montrer ce que contient le dépôt ; expliquer les tests rouges, les reprises et la garde.

DIRE — « Le dépôt est un monorepo TypeScript : les règles métier pures dans packages/domain, l’API et l’interface dans apps. Les tests d’acceptation sont le contrat : on ne les touche pas. AGENTS.md est vide : vous l’écrirez au deuxième atelier, et il servira à Copilot, Claude Code et Codex à la fois. »

DIRE — « Quatre commandes : verifier-poste avant tout ; test:atelier suivi du numéro ; reprise, si vous êtes bloqué et que l’atelier suivant commence ; et garde, qui vérifie qu’aucun test fourni n’a été modifié. Ça arrive souvent : un agent pressé préfère corriger le test que le code. »

TRANSITION — « Voici le lien du dépôt. »`,
  `⏱ 3 min · DÉPÔT MODÈLE

OBJECTIF — Que chaque participant ait SA copie Git du dépôt modèle, installée et ouverte dans VS Code.

DIRE — « Le dépôt est un modèle GitHub. Use this template, vous créez votre propre dépôt, vous le clonez, npm install. Pourquoi un vrai dépôt ? Parce que Git est le filet de l’agent : un commit par étape, des worktrees pour faire travailler deux agents en parallèle, et une pull request au projet final. »

ACTION — Cliquer « Copier le lien », le coller dans le Chat : https://github.com/houssemeddinelassoued/escale-vibe. Cliquer « Ouvrir le dépôt » pour montrer le bouton Use this template en partage d’écran.

ANIMATION — Point d’étape au micro : « Votre copie est ouverte chez tout le monde ? »

TRANSITION — « Cinq minutes pour vérifier vos postes. »`,
  `⏱ 5 min · VÉRIFICATION DU POSTE (minuteur 5 min)

OBJECTIF — Vérifier que chacun peut travailler : dépôt, Node 22, un agent connecté qui répond.

DIRE — « Cinq minutes, ligne par ligne. La troisième est la plus importante : un agent connecté, peu importe lequel. Copilot dans VS Code, Claude Code dans le terminal ou en extension, Codex en extension ou en CLI. La cinquième ligne servira demain, au module MCP. »

ANIMATION — Lancer le minuteur. Point d’étape à la fin : « Qui a encore une ligne qui coince ? » Appeler par leur prénom ceux qui n’ont pas répondu à la fiche d’accueil. Pas d’agent : Copilot Free (compte GitHub) ou Codex avec un compte ChatGPT ; à défaut, suivre en démo partagée.

TRANSITION — « Tout le monde est prêt ? Module 1 : ouvrons le capot. »`,
];
// @@NOTES-END
