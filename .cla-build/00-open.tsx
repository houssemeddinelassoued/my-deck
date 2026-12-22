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
          <Icon name="clock" size={22} /> On reprend à l’heure
        </Tag>
      </div>
    </div>
    <Timer id={`pause-${mod}-${minutes}-${title}`} minutes={minutes} label={title} cls={A.right} style={{ position: 'absolute', left: 1240, top: 300, width: 560, ...dl(300) }} />
  </Frame>
);

// Two-line "icon + title + explanation" row used by several modules.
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
  <code style={{ fontFamily: mono, fontSize: '0.86em', color: T.blue.fg, background: T.blue.bg, borderRadius: 6, padding: '1px 7px' }}>{children}</code>
);

// Quoted prompt.
const Pr = ({ children }: { children: ReactNode }) => (
  <span style={{ fontStyle: 'italic', color: C.navy, background: T.violet.bg, borderRadius: 6, padding: '1px 8px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{children}</span>
);

// Numbered step line used in lab panels.
const WStep = ({ n, children }: { n: number | string; children: ReactNode }) => (
  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 12 }}>
    <Num n={n} tone="green" size={34} style={{ marginTop: 2 }} />
    <div style={{ fontSize: 22, lineHeight: 1.42, color: C.soft }}>{children}</div>
  </div>
);

// Lab step row: id, title, minutes, what to do, reprise command.
const LabStep = ({ id, title, min, children, d = 0 }: { id: string; title: ReactNode; min: number; children: ReactNode; d?: number }) => (
  <div className={A.in} style={{ display: 'grid', gridTemplateColumns: '108px minmax(0, 1fr) 230px', gap: 20, alignItems: 'start', background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '14px 20px', ...dl(d) }}>
    <div>
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 28, color: C.green }}>{id}</div>
      <div style={{ fontSize: 18, color: C.muted, marginTop: 2 }}>{min} min</div>
    </div>
    <div>
      <div style={{ fontSize: 24, fontWeight: 700, color: C.ink, lineHeight: 1.25 }}>{title}</div>
      <div style={{ fontSize: 20, color: C.soft, lineHeight: 1.42, marginTop: 4 }}>{children}</div>
    </div>
    <div style={{ alignSelf: 'center' }}>
      <div style={{ fontSize: 15, fontFamily: display, fontWeight: 700, letterSpacing: '0.1em', color: C.muted, textTransform: 'uppercase' }}>Bloqué ?</div>
      <div style={{ marginTop: 4, fontFamily: mono, fontSize: 17, color: T.navy.fg, background: T.navy.bg, borderRadius: 8, padding: '4px 10px', whiteSpace: 'nowrap' }}>reprise {id}</div>
    </div>
  </div>
);

// Dark terminal line helpers.
const Sh = ({ children, c }: { children: ReactNode; c?: ReactNode }) => (
  <>
    <span style={{ color: '#8A8A98' }}>$ </span>
    {children}
    {c ? (
      <>
        {'  '}
        <Cc>{c}</Cc>
      </>
    ) : null}
    {'\n'}
  </>
);

// ─── Couverture ─────────────────────────────────────────────────────────────
const O_Cover: Page = () => (
  <Frame mod={0} chrome={false}>
    <Squares s={250} x={1532} y={62} delay={200} />
    <div style={{ position: 'absolute', left: 120, top: 96, width: 1360 }}>
      <div className={A.in} style={{ display: 'flex', gap: 12 }}>
        <Tag tone="blue" size={22}>
          <Icon name="calendar" size={22} /> 21 et 22 décembre 2026 · 2 jours · 12 h
        </Tag>
        <Tag tone="navy" size={22}>
          <Icon name="code" size={22} /> Développeurs
        </Tag>
        <Tag tone="green" size={22}>
          <Icon name="flask" size={22} /> 80 % pratique
        </Tag>
      </div>
      <h1 className={A.in} style={{ margin: '34px 0 0', fontFamily: display, fontWeight: 700, fontSize: 104, lineHeight: 1.0, letterSpacing: '-0.01em', color: C.ink, ...dl(120) }}>
        Claude
        <br />
        <span style={{ color: C.blue }}>l’IA avancée pour les développeurs</span>
      </h1>
      <p className={A.in} style={{ margin: '30px 0 0', fontSize: 30, lineHeight: 1.45, color: C.soft, maxWidth: 1180, ...dl(240) }}>
        Prompt engineering avancé, harness engineering, API et tool use, agents et Claude Code : faire entrer Claude <strong style={{ color: C.navy }}>au cœur</strong> du cycle de
        développement, avec des garde-fous.
      </p>
    </div>
    <Portrait w={170} x={140} y={712} cls={A.in} />
    <div className={A.in} style={{ position: 'absolute', left: 370, top: 736, ...dl(300) }}>
      <Eyebrow c={C.muted} size={20}>
        Formateur
      </Eyebrow>
      <div style={{ marginTop: 6, fontFamily: display, fontWeight: 800, fontSize: 40, color: C.navy }}>{AUTHOR}</div>
      <div style={{ marginTop: 8, fontSize: 24, color: C.soft }}>IA appliquée au développement logiciel</div>
    </div>
    <div className={A.pop} style={{ position: 'absolute', right: 120, top: 676, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12, ...dl(600) }}>
      <Eyebrow c={C.muted} size={18}>
        Une formation {PROVIDER} pour {CLIENT}
      </Eyebrow>
      <LogoPlate which="both" h={84} pad={22} />
    </div>
    <Footer />
  </Frame>
);
O_Cover.transition = BLOOM;

// ─── Formateur (avec les clients et partenaires) ───────────────────────────
const TrainerStat = ({ to, prefix, suffix, label, tone, d }: { to: number; prefix?: string; suffix?: string; label: ReactNode; tone: Tone; d: number }) => (
  <div className={A.pop} style={{ boxSizing: 'border-box', height: 158, padding: '20px 20px', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 6px 0 ${STRONG[tone]}`, ...dl(d) }}>
    <div style={{ fontFamily: display, fontWeight: 700, fontSize: 52, lineHeight: 1.05, color: T[tone].fg, whiteSpace: 'nowrap' }}>
      <CountUp to={to} prefix={prefix} suffix={suffix} delay={d} />
    </div>
    <div style={{ marginTop: 8, fontSize: 21, lineHeight: 1.3, color: C.soft }}>{label}</div>
  </div>
);

const TrainerRole = ({ icon, tone, d, children }: { icon: IconName; tone: Tone; d: number; children: ReactNode }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 18, ...dl(d) }}>
    <IconTile name={icon} tone={tone} size={56} />
    <span style={{ fontSize: 25, lineHeight: 1.3, color: C.ink }}>{children}</span>
  </div>
);

const O_Formateur: Page = () => (
  <Frame mod={0}>
    <Portrait x={200} y={290} w={300} />
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 770, width: 560, display: 'flex', flexDirection: 'column', gap: 14, ...dl(900) }}>
      {(
        [
          ['mail', 'houssemeddine.lassoued@gmail.com'],
          ['user', 'linkedin.com/in/houssemeddinelassoued'],
          ['code', 'github.com/houssemeddinelassoued'],
        ] as [IconName, string][]
      ).map(([ic, t]) => (
        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 14, fontFamily: mono, fontSize: 19, color: C.soft }}>
          <Icon name={ic} size={26} color={C.blue} />
          <span>{t}</span>
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 720, top: 140, width: 1080 }}>
      <Eyebrow cls={A.in}>Votre formateur</Eyebrow>
      <div className={A.in} style={{ marginTop: 10, fontFamily: display, fontWeight: 700, fontSize: 76, lineHeight: 1.0, letterSpacing: '-0.01em', color: C.ink, ...dl(100) }}>
        {AUTHOR}
      </div>
      <div className={A.in} style={{ marginTop: 10, fontSize: 30, fontWeight: 600, color: C.blue, ...dl(200) }}>
        Expert IA et ingénierie logicielle · formateur professionnel
      </div>
      <div className={A.grow} style={{ marginTop: 26, height: 3, width: 1080, background: C.rule, ...dl(300) }} />
      <div style={{ marginTop: 26, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
        <TrainerStat to={18} suffix=" ans" label="d’expérience en développement" tone="blue" d={400} />
        <TrainerStat to={8} suffix=" ans" label="de formation professionnelle" tone="teal" d={500} />
        <TrainerStat to={250} suffix="+" label="formations assurées" tone="violet" d={600} />
        <TrainerStat to={60} suffix="+" label="entreprises" tone="green" d={700} />
        <TrainerStat to={3000} prefix="≈ " label="participants" tone="yellow" d={800} />
      </div>
      <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '0.95fr 1.15fr', gap: '18px 20px' }}>
        <TrainerRole icon="org" tone="blue" d={900}>
          CEO de National Quantum (IT et IA)
        </TrainerRole>
        <TrainerRole icon="brain" tone="violet" d={980}>
          Ingénieur IT et doctorant en IA
        </TrainerRole>
        <TrainerRole icon="book" tone="teal" d={1060}>
          Chercheur et enseignant universitaire
        </TrainerRole>
        <TrainerRole icon="code" tone="green" d={1140}>
          Utilisateur quotidien de Claude Code et de l’API
        </TrainerRole>
      </div>
      <div className={A.in} style={{ marginTop: 28, boxSizing: 'border-box', width: 1080, padding: '14px 24px 16px', background: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, ...dl(1300) }}>
        <Eyebrow c={C.muted} size={18}>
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

// ─── Cadre de travail (présentiel) ──────────────────────────────────────────
const O_Cadre: Page = () => (
  <Frame mod={0}>
    <Title>Notre cadre de travail pour ces deux jours</Title>
    <Lede>En présentiel chez {CLIENT}, chacun sur son poste : je projette les démos, vous codez avec votre propre Claude.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 270, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 24 }}>
      <Card title="Ateliers 100 % individuels" icon="target" tone="green" size={23} pad={24} cls={A.in} style={dl(100)}>
        Minuteur affiché, point d’étape oral toutes les 20 minutes. Bloqué ? Une commande de reprise vous remet au bon endroit.
      </Card>
      <Card title="Claude Code dans votre IDE" icon="terminal" tone="navy" size={23} pad={24} cls={A.in} style={dl(200)}>
        VS Code (extension Claude Code) ou IntelliJ (plugin JetBrains), avec le terminal intégré pour les tests et la commande <Ic>claude</Ic>.
      </Card>
      <Card title="Votre stack : Java et TypeScript" icon="layers" tone="blue" size={23} pad={24} cls={A.in} style={dl(300)}>
        Backend Java 21 (Maven), frontend TypeScript avec HTML et CSS : la stack de vos projets. Un seul dépôt, des tests JUnit et des tests JavaScript.
      </Card>
      <Card title="Zéro donnée réelle" icon="shield" tone="coral" size={23} pad={24} cls={A.in} style={dl(400)}>
        Ni code client, ni secret, ni donnée personnelle réelle : l’entreprise du fil rouge est fictive, exprès.
      </Card>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 790, width: 1680 }}>
      <Callout tone="teal" icon="clock" title="Rythme" size={25} cls={A.in} style={dl(550)}>
        9 h 00 – 15 h 30, déjeuner de 12 h 00 à 12 h 30, une pause de 10 minutes le matin et une l’après-midi, loin de l’écran.
      </Callout>
    </div>
  </Frame>
);

// ─── Tour de table ──────────────────────────────────────────────────────────
const O_Poll: Page = () => (
  <Frame mod={0} kind="exercice">
    <Title>Tour de table &amp; point de départ</Title>
    <Lede>Dites-moi à voix haute le numéro qui vous correspond : je compte les voix à l’écran.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 270, width: 1000 }}>
      <Eyebrow c={C.ink} style={{ marginBottom: 14 }}>
        Mon usage de Claude aujourd’hui
      </Eyebrow>
      <Poll>
        <PollRow id="o-p1" tone="grey" icon="chat" label="1 · Conversation sur claude.ai, de temps en temps" />
        <PollRow id="o-p2" tone="blue" icon="code" label="2 · Tous les jours pour écrire ou expliquer du code" />
        <PollRow id="o-p3" tone="teal" icon="terminal" label="3 · J’ai déjà essayé Claude Code" />
        <PollRow id="o-p4" tone="violet" icon="plug" label="4 · J’ai déjà écrit un CLAUDE.md, une skill ou un hook" />
      </Poll>
      <Eyebrow c={C.ink} style={{ margin: '30px 0 14px' }}>
        Mon côté du code au quotidien
      </Eyebrow>
      <Poll>
        <PollRow id="o-l1" tone="coral" icon="server" label="5 · Backend Java" />
        <PollRow id="o-l2" tone="yellow" icon="globe" label="6 · Frontend TypeScript / JavaScript" />
        <PollRow id="o-l3" tone="green" icon="layers" label="7 · Les deux" />
      </Poll>
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1200, top: 270, width: 600, ...dl(250) }}>
      <Card title="Tour de table express (30 s)" icon="chat" tone="navy" size={23} pad={26}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <Strong>1.</Strong> Votre prénom
          </div>
          <div>
            <Strong>2.</Strong> Votre projet ou votre rôle chez {CLIENT}
          </div>
          <div>
            <Strong>3.</Strong> La tâche que vous aimeriez confier à Claude dès votre retour
          </div>
        </div>
      </Card>
      <Hint style={{ marginTop: 22 }}>Dans l’ordre des places, 30 secondes chacun.</Hint>
      <Callout tone="blue" icon="code" title="Le dépôt des ateliers" size={23} style={{ marginTop: 28 }}>
        Backend <Strong>Java</Strong>, frontend <Strong>TypeScript</Strong>, HTML et CSS : la stack de vos projets.
      </Callout>
    </div>
  </Frame>
);

// ─── Objectifs ──────────────────────────────────────────────────────────────
const OObj = ({ n, tone, children, d }: { n: number; tone: Tone; children: ReactNode; d: number }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 22, background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '16px 26px', ...dl(d) }}>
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
    <Title>Les 5 objectifs de vos deux jours</Title>
    <Lede>À la fin de la formation, vous serez capables de :</Lede>
    <div style={{ position: 'absolute', left: 120, top: 250, width: 1060, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <OObj n={1} tone="blue" d={100}>
        Maîtriser le <strong>prompt engineering avancé</strong> : XML, Markdown ou JSON, exemples dynamiques, raisonnement, caching
      </OObj>
      <OObj n={2} tone="navy" d={180}>
        Pratiquer le <strong>harness engineering</strong> : contrats, permissions, hooks, juge et évaluation
      </OObj>
      <OObj n={3} tone="teal" d={260}>
        <strong>Automatiser</strong> un pipeline avec l’API Claude (SDK Java), les sorties structurées et le tool use
      </OObj>
      <OObj n={4} tone="violet" d={340}>
        Outiller <strong>Claude Code</strong> sur un vrai dépôt : CLAUDE.md, Skills, sous-agents, plugins
      </OObj>
      <OObj n={5} tone="pink" d={420}>
        Explorer le <strong>Model Context Protocol</strong> (MCP) et savoir quand le préférer à un script
      </OObj>
    </div>
    <div style={{ position: 'absolute', left: 1240, top: 250, width: 560, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className={A.right} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '22px 26px', display: 'flex', flexDirection: 'column', gap: 16, ...dl(450) }}>
        <Eyebrow c={C.navy} size={19}>
          Le temps des deux jours (12 h)
        </Eyebrow>
        <OBar label="Ateliers individuels" value="≈ 8 h 15" pct={69} bg={G.green} c={C.green} d={600} />
        <OBar label="Apports et démonstrations" value="≈ 2 h 15" pct={19} bg={G.blue} c={C.blue} d={700} />
        <OBar label="QCM, restitutions, bilans" value="≈ 1 h 30" pct={12} bg={G.violet} c={C.violet} d={800} />
      </div>
      <Callout tone="green" icon="flask" title="80 % de pratique" size={23} cls={A.right} style={dl(900)}>
        Chaque notion est suivie d’un atelier sur le même dépôt.
      </Callout>
    </div>
  </Frame>
);

// ─── Programme ──────────────────────────────────────────────────────────────
const OSlot = ({ t, mod, title, sub, tone, d }: { t: string; mod?: string; title: ReactNode; sub?: ReactNode; tone: Tone; d: number }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, ...dl(d) }}>
    <span style={{ flex: 'none', width: 82, fontFamily: mono, fontSize: 22, color: C.muted, paddingTop: 3 }}>{t}</span>
    <span style={{ flex: 'none', width: 12, height: 12, marginTop: 10, borderRadius: 99, background: STRONG[tone] }} />
    <div>
      <div style={{ fontSize: 25, fontWeight: 600, color: C.ink, lineHeight: 1.3 }}>
        {mod ? <span style={{ fontFamily: display, fontWeight: 800, color: STRONG[tone], marginRight: 10 }}>{mod}</span> : null}
        {title}
      </div>
      {sub ? <div style={{ fontSize: 20, color: C.muted, lineHeight: 1.35, marginTop: 2 }}>{sub}</div> : null}
    </div>
  </div>
);

const OHalf = ({ icon, tone, title, sub, d, children }: { icon: IconName; tone: Tone; title: string; sub: string; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '22px 28px', ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
      <IconTile name={icon} tone={tone} size={50} solid />
      <div>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 28, color: C.navy }}>{title}</div>
        <div style={{ fontSize: 21, color: C.muted }}>{sub}</div>
      </div>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>{children}</div>
  </div>
);

const O_Programme: Page = () => (
  <Frame mod={0}>
    <Title>Le programme des deux jours</Title>
    <div style={{ position: 'absolute', left: 120, top: 190, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 48 }}>
      <OHalf icon="note" tone="blue" title="Jour 1" sub="Prompt engineering et harness engineering" d={0}>
        <OSlot t="9:00" title={`Ouverture · fil rouge ${PROJECT} · QCM d’entrée`} tone="grey" d={150} />
        <OSlot t="9:30" mod="M1" title="Au-delà des bases" sub="Gamme 2026, réflexion, effort, caching, sorties structurées" tone="blue" d={230} />
        <OSlot t="9:55" mod="M2" title="Prompt engineering avancé" sub="XML / Markdown / JSON, exemples, raisonnement, CLAUDE.md · Atelier 1" tone="navy" d={310} />
        <OSlot t="12:30" mod="M3" title="Harness engineering" sub="Contrat, permissions, garde, hooks, juge · Atelier 2" tone="violet" d={390} />
        <OSlot t="14:30" mod="M3" title="Évaluer avant d’affirmer" sub="Mini-évaluation sur 12 cas de référence" tone="violet" d={470} />
        <OSlot t="15:10" title="Restitution · QCM du jour · bilan" tone="grey" d={550} />
      </OHalf>
      <OHalf icon="bot" tone="violet" title="Jour 2" sub="API, Skills, MCP, agents et sous-agents" d={200}>
        <OSlot t="9:00" title="Reprise · quiz du Jour 1" tone="grey" d={450} />
        <OSlot t="9:15" mod="M4" title="API, tool use, Skills et MCP" sub="Boucle d’outils Java, Skill ajouter-champ, serveur MCP · Atelier 3" tone="teal" d={530} />
        <OSlot t="11:30" mod="M5" title="Agents et sous-agents" sub="Relecteur, orchestration, /livrer, plugin · Atelier 4" tone="violet" d={610} />
        <OSlot t="14:25" mod="M6" title="Défi final" sub="Une demande métier livrée en autonomie · Atelier 5" tone="pink" d={690} />
        <OSlot t="15:00" title="Restitution · QCM final · clôture" tone="grey" d={770} />
      </OHalf>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 975, display: 'flex', alignItems: 'center', gap: 12, fontSize: 21, color: C.muted, ...dl(1000) }}>
      <Icon name="map" size={24} color={C.electric} />
      Le bandeau en haut à droite indique toujours où nous en sommes : M1 → M3 le Jour 1, M4 → M6 le Jour 2.
    </div>
  </Frame>
);

// ─── Fil rouge : aujourd'hui / à la fin de la formation ────────────────────
const FStep = ({ icon, tone, title, sub, solid = false }: { icon: IconName; tone: Tone; title: ReactNode; sub: ReactNode; solid?: boolean }) => (
  <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', background: C.card, borderRadius: 12, boxShadow: `inset 0 0 0 1.5px ${T[tone].bd}` }}>
    <IconTile name={icon} tone={tone} size={48} solid={solid} />
    <div style={{ minWidth: 0 }}>
      <div style={{ fontSize: 21, fontWeight: 700, color: C.ink, lineHeight: 1.2 }}>{title}</div>
      <div style={{ marginTop: 2, fontSize: 17, color: C.muted, lineHeight: 1.3 }}>{sub}</div>
    </div>
  </div>
);
const FArrow = ({ c }: { c: string }) => (
  <span style={{ flex: 'none', display: 'flex', alignItems: 'center' }}>
    <Icon name="arrow" size={28} color={c} sw={2.6} />
  </span>
);
const FPanel = ({ tone, kicker, title, n, children }: { tone: Tone; kicker: string; title: ReactNode; n: number; children: ReactNode }) => (
  <div className={b.on(n)} style={{ display: 'grid', gridTemplateColumns: '250px minmax(0, 1fr)', background: T[tone].bg, borderRadius: 'var(--osd-radius)', boxShadow: `inset 0 0 0 2px ${T[tone].bd}`, overflow: 'hidden' }}>
    <div style={{ padding: '20px 22px', background: STRONG[tone], color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6 }}>
      <div style={{ fontFamily: display, fontWeight: 600, fontSize: 19, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.9 }}>{kicker}</div>
      <div style={{ fontFamily: display, fontWeight: 700, fontSize: 34, lineHeight: 1.02 }}>{title}</div>
    </div>
    <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>{children}</div>
  </div>
);
const FTags = ({ tone, icon, items }: { tone: Tone; icon: IconName; items: string[] }) => (
  <div style={{ display: 'flex', gap: 10, flexWrap: 'nowrap' }}>
    {items.map((t) => (
      <Tag key={t} tone={tone} size={17}>
        <Icon name={icon} size={17} /> {t}
      </Tag>
    ))}
  </div>
);

const O_FilRouge: Page = () => (
  <Frame mod={0} beats={3}>
    <Title>
      Fil rouge : <span style={{ color: C.blue }}>{PROJECT}</span>, le portail de support client d’Oasis Digital
    </Title>
    <Lede w={1680}>
      Oasis Digital, une ESN fictive, maintient les applications de vingt entreprises clientes (contrats bronze, argent ou or). Leurs demandes arrivent par un formulaire libre : incidents, évolutions, devis, questions.
    </Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 286, width: 1680, display: 'flex', alignItems: 'center', gap: 14, padding: '10px 18px', background: C.card, borderRadius: 12, boxShadow: SHADOW_SM, ...dl(100) }}>
      <Icon name="chat" size={26} color={C.muted} />
      <span style={{ fontSize: 21, color: C.soft, fontStyle: 'italic' }}>
        « Bonjour, notre portail RH ne charge plus depuis ce matin, 40 personnes bloquées, c’est URGENT, rappelez Karim au 22 333 444. Atlas Industrie »
      </span>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 362, width: 1680, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <FPanel tone="coral" kicker="Aujourd’hui" title="Tout à la main" n={1}>
        <div style={{ display: 'flex', alignItems: 'stretch', gap: 10 }}>
          <FStep icon="inbox" tone="grey" title="La demande arrive" sub="texte libre, fautes, urgences criées" />
          <FArrow c={T.coral.fg} />
          <FStep icon="user" tone="coral" title="Un chargé de compte relit" sub="devine le type, cherche le client et son contrat" />
          <FArrow c={T.coral.fg} />
          <FStep icon="hand" tone="coral" title="Il décide de l’urgence" sub="au ressenti : « URGENT » passe souvent devant" />
          <FArrow c={T.coral.fg} />
          <FStep icon="note" tone="coral" title="Il recopie dans l’outil" sub="saisie double, erreurs de copie" />
        </div>
        <FTags tone="coral" icon="alert" items={['plusieurs minutes par demande', 'priorité au feeling', 'doublons non vus', 'rien de traçable']} />
      </FPanel>
      <FPanel tone="green" kicker="À la fin de la formation" title="Guichet automatise" n={2}>
        <div style={{ display: 'flex', alignItems: 'stretch', gap: 10 }}>
          <FStep icon="send" tone="blue" title="Formulaire web" sub="frontend TypeScript" />
          <FArrow c={T.green.fg} />
          <FStep icon="sparkles" tone="blue" title="Claude extrait les faits" sub="type, client, contact, utilisateurs, résumé" solid />
          <FArrow c={T.green.fg} />
          <FStep icon="scale" tone="navy" title="Le code Java décide" sub="client, contrat, priorité par règle métier" />
          <FArrow c={T.green.fg} />
          <FStep icon="shieldCheck" tone="teal" title="Garde-fous" sub="contrat, injection, doublons" />
          <FArrow c={T.green.fg} />
          <FStep icon="chart" tone="green" title="Tableau de bord" sub="demandes qualifiées, triées" solid />
        </div>
        <div className={b.on(3)} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 19, color: C.ink }}>
          <Icon name="checkCircle" size={22} color={T.green.fg} />
          <span>
            Sur la demande ci-dessus : <strong>incident</strong> · client <strong>Atlas Industrie</strong> (contrat or) · 40 utilisateurs touchés → <strong>P1</strong>, calculée par le code. Un « URGENT » sur une question de facture reste en P3.
          </span>
        </div>
      </FPanel>
    </div>
    <div className={b.on(3)} style={{ position: 'absolute', left: 120, top: 902, width: 1680, display: 'flex', alignItems: 'center', gap: 12, fontSize: 21, color: C.muted }}>
      <MiniSquares size={24} />
      <span>
        Et pour construire Guichet, vous outillez <strong style={{ color: C.ink }}>Claude Code</strong> sur le dépôt : CLAUDE.md et harnais le Jour 1, Skills et MCP le Jour 2 au matin, une équipe d’agents l’après-midi.
      </span>
    </div>
  </Frame>
);

// ─── Trois moteurs ──────────────────────────────────────────────────────────
const OMoteur = ({ name, cls, tone, icon, title, cost, children, d }: { name: string; cls: string; tone: Tone; icon: IconName; title: string; cost: string; children: ReactNode; d: number }) => (
  <div className={A.in} style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '20px 26px 22px', borderTop: `8px solid ${STRONG[tone]}`, ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontFamily: mono, fontWeight: 700, fontSize: 25, color: T[tone].fg, background: T[tone].bg, borderRadius: 6, padding: '4px 12px' }}>MOTEUR={name}</span>
      <IconTile name={icon} tone={tone} size={48} />
    </div>
    <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 10, fontSize: 26, fontWeight: 700, color: C.ink }}>
      {title}
    </div>
    <div style={{ marginTop: 4, fontFamily: mono, fontSize: 19, color: C.muted }}>classe {cls}</div>
    <div style={{ marginTop: 10, fontSize: 22, lineHeight: 1.45, color: C.soft }}>{children}</div>
    <div style={{ marginTop: 14 }}>
      <Tag tone={tone} size={19}>
        <Icon name="euro" size={19} /> {cost}
      </Tag>
    </div>
  </div>
);

const OChain = ({ top, label, children, tone, d }: { top: string; label: ReactNode; children: ReactNode; tone: Tone; d: number }) => (
  <div className={A.in} style={{ display: 'flex', flexDirection: 'column', gap: 6, ...dl(d) }}>
    <span style={{ fontFamily: display, fontWeight: 600, fontSize: 19, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.muted }}>{top}</span>
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '10px 18px', background: T[tone].bg, boxShadow: `inset 0 0 0 1.5px ${T[tone].bd}`, borderRadius: 6, fontFamily: mono, fontWeight: 700, fontSize: 24, color: T[tone].fg, whiteSpace: 'nowrap' }}>
      {children}
    </span>
    <span style={{ fontSize: 19, color: C.soft }}>{label}</span>
  </div>
);

const O_Moteurs: Page = () => (
  <Frame mod={0}>
    <Title>Comment Guichet appelle Claude : une interface, trois moteurs</Title>
    <Lede w={1680}>
      <Ic>MoteurClaude</Ic> est l’<strong>interface Java</strong> par laquelle passe tout appel au modèle. <Ic>MOTEUR</Ic> est la <strong>variable du fichier .env</strong> qui choisit son implémentation. On change une ligne de configuration, jamais le code.
    </Lede>
    <div style={{ position: 'absolute', left: 120, top: 292, width: 1680, height: 120, display: 'flex', alignItems: 'center', gap: 34, padding: '0 34px', boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW_SM }}>
      <OChain top="1 · le réglage" label="une ligne du fichier .env" tone="grey" d={100}>
        MOTEUR=api
      </OChain>
      <Icon name="arrow" size={34} color={C.faint} />
      <OChain top="2 · le contrat" label="ce que le code métier connaît" tone="blue" d={200}>
        interface MoteurClaude
      </OChain>
      <Icon name="arrow" size={34} color={C.faint} />
      <OChain top="3 · l’implémentation" label="choisie au démarrage par MoteurClaude.choisir()" tone="teal" d={300}>
        MoteurApi · MoteurCli
      </OChain>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 446, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 26 }}>
      <OMoteur name="api" cls="MoteurApi" tone="violet" icon="key" title="L’API réelle, avec votre clé" cost="≈ 1 à 3 $ sur deux jours" d={400}>
        Chacun utilise une clé API personnelle et plafonnée. Le vrai modèle par le SDK Java officiel : pour voir le vrai comportement du pipeline.
      </OMoteur>
      <OMoteur name="simu" cls="MoteurApi" tone="teal" icon="server" title="Le simulateur local" cost="Gratuit, hors ligne" d={550}>
        La même classe, pointée sur un faux serveur de l’API Messages : réponses fixes et journal des requêtes. Tests et reprises tournent dessus.
      </OMoteur>
      <OMoteur name="claude-cli" cls="MoteurCli" tone="blue" icon="terminal" title="Claude Code, sans clé" cost="Inclus dans l’abonnement" d={700}>
        Le code lance <Ic>claude -p --json-schema …</Ic> : le vrai modèle par votre abonnement. Utile si la clé est refusée ou le plafond atteint.
      </OMoteur>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 822, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 26 }}>
      <Callout tone="coral" icon="key" title="La clé va dans .env, nulle part ailleurs" size={21} cls={A.in} style={dl(850)}>
        Exportée dans le terminal, Claude Code la facturerait à la place de votre abonnement. <Ic>poste</Ic> le vérifie, <Ic>budget</Ic> suit la dépense.
      </Callout>
      <Callout tone="navy" icon="shield" title="Première leçon de harness engineering" size={21} cls={A.in} style={dl(950)}>
        Le code métier ne dépend que de l’interface : testable sans réseau, rejouable, indépendant du fournisseur.
      </Callout>
    </div>
  </Frame>
);

// ─── Le kit d'ateliers ──────────────────────────────────────────────────────
const OKitRow = ({ path, children }: { path: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '230px minmax(0, 1fr)', gap: 16, alignItems: 'baseline' }}>
    <PathChip size={20}>{path}</PathChip>
    <span style={{ fontSize: 21, color: C.soft, lineHeight: 1.35 }}>{children}</span>
  </div>
);

const O_Kit: Page = () => (
  <Frame mod={0}>
    <Title>Votre kit : le dépôt {REPO}</Title>
    <Lede>Le modèle github.com/houssemeddinelassoued/guichet-claude, ou le zip du bouton « Labs ».</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 900, background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <PanelTitle icon="archive">Ce qu’il contient</PanelTitle>
      <OKitRow path="backend/">l’application en Java 21 (Maven) et ses tests JUnit</OKitRow>
      <OKitRow path="frontend/">formulaire et tableau de bord : TypeScript (tsc), HTML, CSS</OKitRow>
      <OKitRow path="simulateur/">le faux serveur API et ses scénarios enregistrés</OKitRow>
      <OKitRow path="donnees/">12 demandes de référence, dont 2 pièges</OKitRow>
      <OKitRow path="ateliers/">un énoncé par atelier, étape par étape</OKitRow>
      <OKitRow path="guichet.mjs">l’outil commun : poste, tests, garde, reprise…</OKitRow>
    </div>
    <div style={{ position: 'absolute', left: 1080, top: 262, width: 720, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <CodeDark file={`Terminal · ${REPO}`} size={20} cls={A.right} style={dl(200)}>
        <Sh c="# une fois">node guichet.mjs init</Sh>
        <Sh c="# prérequis">node guichet.mjs poste</Sh>
        <Sh c="# simulateur :8787">node guichet.mjs simu</Sh>
        <Sh c="# appli web :3000">node guichet.mjs lancer</Sh>
        <Sh c="# étape réussie ?">node guichet.mjs verifier A3.2</Sh>
        <Sh c="# rattraper">node guichet.mjs reprise A3.2</Sh>
      </CodeDark>
      <Callout tone="green" icon="flask" title="Des tests rouges au départ" size={23} cls={A.right} style={dl(400)}>
        Chaque étape les fait passer au vert. <Ic>verifier</Ic> dit si l’étape est réussie ; <Ic>reprise</Ic> vous amène au début de l’étape suivante.
      </Callout>
    </div>
  </Frame>
);

// ─── Vérification du poste ──────────────────────────────────────────────────
const O_Setup: Page = () => (
  <Frame mod={0} kind="exercice">
    <Title>Atelier 0 · vérification du poste</Title>
    <Lede>La fiche d’accueil l’a préparée il y a une semaine. Chacun vérifie à nouveau sur son poste, maintenant.</Lede>
    <Checklist>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1060, display: 'flex', flexDirection: 'column', gap: 13 }}>
        <CheckItem id="su1" size={25}>Dépôt cloné, dépendances installées : node guichet.mjs init</CheckItem>
        <CheckItem id="su2" size={25}>Clé API collée dans .env (copie de .env.exemple), MOTEUR=simu</CheckItem>
        <CheckItem id="su3" size={25}>node guichet.mjs poste : tout est vert, « Clé API acceptée » compris</CheckItem>
        <CheckItem id="su4" size={25}>Claude Code ouvert dans VS Code ou IntelliJ, connecté à votre compte</CheckItem>
        <CheckItem id="su5" size={25}>Simulateur et appli lancés : http://localhost:3000 s’affiche</CheckItem>
        <CheckItem id="su6" size={25}>node guichet.mjs verifier A0 : tout est vert</CheckItem>
      </div>
      <div style={{ position: 'absolute', left: 1240, top: 262, width: 560, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <Timer id="setup" minutes={5} label="Vérification" cls={A.right} style={{ width: 560, ...dl(200) }} />
        <Callout title="Une ligne qui coince ?" tone="blue" icon="plug" cls={A.right} style={dl(400)} size={23}>
          Dites-le tout de suite : je passe vous voir. En attendant, suivez sur l’écran projeté.
        </Callout>
      </div>
    </Checklist>
  </Frame>
);

// ─── QCM d'entrée ───────────────────────────────────────────────────────────
const O_Qcm: Page = () => (
  <Frame mod={0} kind="qcm">
    <Title>QCM d’entrée : six idées reçues à tester</Title>
    <QuizSeries y={210}>
      <QuizQ
        q="Pour obtenir du JSON fiable de Claude en 2026, le plus sûr est…"
        explain="Les sorties structurées contraignent la génération au schéma fourni. Un schéma décrit dans le prompt reste une consigne ; response_format est le paramètre d’un autre fournisseur ; l’outil factice forcé est l’ancienne astuce, incompatible avec la réflexion."
      >
        <QOpt>un prompt système qui décrit le schéma attendu, avec un exemple complet</QOpt>
        <QOpt>le mode JSON de l’API (response_format: json_object)</QOpt>
        <QOpt ok>les sorties structurées : un schéma JSON passé dans output_config.format</QOpt>
        <QOpt>un outil factice dont le schéma est la sortie voulue, avec tool_choice forcé</QOpt>
      </QuizQ>
      <QuizQ q="Votre licence Claude Team ou Enterprise vous permet d’appeler l’API depuis votre code…" explain="L’abonnement donne claude.ai et Claude Code. L’API se paie à l’usage, avec une clé de la Console. claude -p appelle Claude Code depuis un script, mais ce n’est pas l’API Messages (pas de boucle d’outils à vous).">
        <QOpt ok>non : l’API demande une clé créée dans la Console, facturée à l’usage</QOpt>
        <QOpt>oui, via claude -p, qui expose l’API Messages complète à votre code</QOpt>
        <QOpt>oui, dans la limite du quota de messages de l’abonnement</QOpt>
        <QOpt>oui : la licence inclut un crédit API mensuel par utilisateur</QOpt>
      </QuizQ>
      <QuizQ q="Avec le prompt caching, qu’est-ce qui est mis en cache ?" explain="Le préfixe identique de la requête : outils, puis instructions système, puis le début des messages. Un seul octet qui change dans ce préfixe invalide tout ce qui suit.">
        <QOpt>la réponse complète, resservie si la même question revient</QOpt>
        <QOpt>le préfixe de la requête, mais seulement le prompt système, pas les outils</QOpt>
        <QOpt>tout préfixe proche, même si un mot a changé</QOpt>
        <QOpt ok>le début identique de la requête : outils, système, puis premiers messages</QOpt>
      </QuizQ>
      <QuizQ q="Quel garde-fou garantit qu’aucun secret n’est écrit dans le code généré ?" explain="Consigne, relecteur et juge réduisent le risque : ils sont probabilistes. Seul un contrôle déterministe (script, hook PreToolUse) bloque à chaque fois.">
        <QOpt>une consigne détaillée dans CLAUDE.md, avec la liste des secrets interdits</QOpt>
        <QOpt ok>un hook ou un script qui analyse le contenu et bloque l’écriture</QOpt>
        <QOpt>un sous-agent relecteur qui relit chaque modification avant le commit</QOpt>
        <QOpt>un juge LLM avec une grille qui pénalise les secrets</QOpt>
      </QuizQ>
      <QuizQ q="Une Skill de Claude Code, c’est…" explain="Le fichier lu à chaque session, c’est CLAUDE.md ; le contexte séparé, c’est le sous-agent. Une Skill ne coûte que sa description tant que la tâche ne lui correspond pas.">
        <QOpt>un fichier d’instructions que Claude Code lit en entier à chaque session</QOpt>
        <QOpt ok>un dossier avec SKILL.md : la description est lue au départ, le reste à la demande</QOpt>
        <QOpt>un sous-agent spécialisé, avec son propre contexte et ses propres outils</QOpt>
        <QOpt>un serveur MCP local qui expose une procédure comme un outil</QOpt>
      </QuizQ>
      <QuizQ q="Le Model Context Protocol (MCP) sert à…" explain="MCP est un protocole ouvert : un serveur expose des outils, des ressources et des prompts ; n’importe quel client compatible (Claude Code, l’app Claude…) peut s’y brancher.">
        <QOpt ok>brancher des outils et des données à un agent, par un protocole client-serveur standard</QOpt>
        <QOpt>partager le contexte d’une session Claude Code entre plusieurs développeurs</QOpt>
        <QOpt>déclarer les outils d’une requête à l’API Messages, à la place du paramètre tools</QOpt>
        <QOpt>faire tourner un modèle local à côté de Claude</QOpt>
      </QuizQ>
    </QuizSeries>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [O_Cover, O_Formateur, O_Cadre, O_Poll, O_Objectifs, O_Programme, O_FilRouge, O_Moteurs, O_Kit, O_Setup, O_Qcm];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · COUVERTURE · J1 9:00

OBJECTIF — Accueillir le groupe et poser la promesse : sortir de l’usage conversationnel pour mettre Claude au cœur du cycle de développement, avec des garde-fous.

DIRE — « Bonjour à toutes et à tous, bienvenue dans cette formation Claude pour les développeurs, que GoMyCode organise pour Wevioo. Deux jours, quatre-vingts pour cent de pratique : vous allez écrire des prompts mesurés, un harnais qui vérifie ce que Claude produit, un pipeline qui appelle l’API, et un environnement Claude Code complet sur un vrai dépôt. »

ANIMATION — Laisser la page affichée pendant l’installation. Saluer chaque arrivant par son prénom.

TRANSITION — « Quelques mots sur moi. »`,
  `⏱ 2 min · FORMATEUR

OBJECTIF — Asseoir la légitimité en une minute, sans s’étendre.

DIRE — « Je suis développeur depuis dix-huit ans, en Java et sur le Web, chercheur en intelligence artificielle, et je forme des équipes à ces outils depuis huit ans : plus de deux cent cinquante formations, une soixantaine d’entreprises, dont quelques-unes en bas de la page. J’utilise Claude Code et l’API tous les jours : ce que je vais vous montrer, ce sont des usages réels, avec leurs limites. »

ANIMATION — Ne pas commenter les logos un par un : ils parlent d’eux-mêmes.

TRANSITION — « Voici notre cadre de travail. »`,
  `⏱ 2 min · CADRE DE TRAVAIL

OBJECTIF — Fixer les règles : ateliers individuels, Claude Code dans l’IDE, backend Java et frontend TypeScript, aucune donnée réelle, horaires.

DIRE — « Tous les ateliers sont individuels, chacun sur son poste. Je ferai un point d’étape à voix haute toutes les vingt minutes ; si vous êtes bloqué, appelez-moi, je passe. Et si vous prenez du retard, une commande de reprise vous remet au début de l’étape suivante : personne ne reste sur le carreau. »

DIRE — « On travaille avec Claude Code dans votre IDE : l’extension pour VS Code, ou le plugin JetBrains pour IntelliJ, plus le terminal intégré. Le dépôt a votre stack : un backend Java 21, un frontend en TypeScript avec HTML et CSS. Et la règle d’or : aucune donnée réelle de Wevioo ou d’un client dans les prompts pendant la formation. »

TRANSITION — « Faisons connaissance. »`,
  `⏱ 3 min · TOUR DE TABLE (vote oral)

OBJECTIF — Connaître le niveau réel avec Claude Code et le côté du code de chacun, pour doser les démos.

DIRE — « Premier vote, à voix haute : votre usage de Claude aujourd’hui, de 1 à 4. » Cliquer une ligne par voix. « Deuxième vote : votre côté du code au quotidien, de 5 à 7 : backend Java, frontend TypeScript, ou les deux. » Puis : « Tour de table express, trente secondes chacun, dans l’ordre des places : prénom, projet ou rôle, et la tâche que vous aimeriez confier à Claude dès votre retour. »

ANIMATION — Noter les tâches citées : y revenir à l’Atelier 3 (Skills) et pendant le défi final. Beaucoup de « 4 » au premier vote : accélérer sur CLAUDE.md et les permissions, insister sur les sous-agents et les plugins.

TRANSITION — « Voici ce que vous saurez faire à la fin. »`,
  `⏱ 2 min · OBJECTIFS

OBJECTIF — Présenter les cinq objectifs du programme et la part de pratique.

DIRE — « Cinq objectifs, ceux du programme : le prompt engineering avancé, le harness engineering, l’automatisation par l’API, Claude Code avec ses agents et ses Skills, et MCP. Le deuxième est le fil conducteur des deux jours : un modèle seul ne suffit pas, c’est le harnais autour qui rend le résultat fiable. »

ANIMATION — À droite : environ huit heures d’ateliers sur douze.

TRANSITION — « Le déroulé des deux jours. »`,
  `⏱ 2 min · PROGRAMME

OBJECTIF — Donner le déroulé horaire et le repère du bandeau.

DIRE — « Jour 1 : le cœur. On voit ce qui a changé chez Claude en 2026, on écrit des prompts de code qu’on mesure, puis on construit le harnais : contrat, garde-fous, boucle de correction, évaluation. Jour 2 : on passe à l’API, avec un vrai pipeline d’automatisation, puis à Claude Code, où vous construirez tout l’environnement agentique du dépôt, avant un défi final en autonomie. »

ANIMATION — Les horaires sont indicatifs : ajuster au rythme du groupe. Pauses : 10 h 15 et 14 h 20 le Jour 1, 11 h 15 et 14 h 15 le Jour 2.

TRANSITION — « Parlons du projet sur lequel vous allez travailler. »`,
  `⏱ 3 min · FIL ROUGE GUICHET (portail de support client, 3 clics)

OBJECTIF — Faire comprendre le métier en une minute, puis opposer nettement le circuit d’aujourd’hui et celui qu’on aura construit à la fin des deux jours.

DIRE — « Oasis Digital est une ESN fictive : elle maintient les applications d’une vingtaine d’entreprises, avec des contrats de support bronze, argent ou or. Guichet, c’est son portail de support client : l’endroit unique où les clients déposent leurs demandes. Et elles arrivent comme ça, en texte libre. » (Lire la demande.)

→ beat 1 — « Aujourd’hui, tout est à la main. Un chargé de compte relit, devine le type, cherche le client et son contrat, décide de l’urgence au ressenti, et recopie tout dans l’outil de suivi. Plusieurs minutes par demande, et la priorité dépend de qui crie le plus fort. »

→ beat 2 — « À la fin de la formation, Guichet fait ce travail. Claude extrait les faits du message ; le code Java retrouve le client et calcule la priorité avec une règle métier, pas au ressenti ; des garde-fous bloquent les sorties mal formées, les injections et les doublons ; et la demande arrive triée dans le tableau de bord. »

→ beat 3 — « Sur notre exemple : un incident, Atlas Industrie, contrat or, quarante personnes touchées : P1, calculée par le code. Un client qui écrit URGENT sur une question de facture reste en P3. Et pour le construire, vous outillez Claude Code sur ce dépôt, atelier après atelier. »

TRANSITION — « Une question pratique d’abord : comment l’application appelle-t-elle Claude ? »`,
  `⏱ 2 min · UNE INTERFACE, TROIS MOTEURS

OBJECTIF — Lever l’ambiguïté : MoteurClaude est l’interface Java, MOTEUR la variable du .env qui choisit son implémentation. Présenter la clé API et la règle du fichier .env.

DIRE — « Deux mots qui se ressemblent, deux choses différentes. MoteurClaude, c’est l’interface Java : tout le code qui appelle Claude passe par elle. MOTEUR, c’est une ligne du fichier .env : elle choisit quelle implémentation de l’interface on utilise. On change une ligne de configuration, jamais le code. »

DIRE — « Trois valeurs. api : la vraie API, avec votre clé personnelle et plafonnée, par le SDK Java officiel ; comptez un à trois dollars sur deux jours. simu : la même classe, pointée sur un faux serveur local, sans réseau ni coût ; les tests et les reprises tournent dessus. claude-cli : une autre classe, qui lance claude -p, donc le vrai modèle par votre abonnement, si la clé est refusée. »

DIRE — « Une règle : la clé va dans le fichier .env, jamais exportée dans le terminal. Sinon, Claude Code la voit et la facture à la place de votre abonnement. Et retenez la leçon : le code métier ne dépend que de l’interface. C’est déjà du harness engineering. »

ANIMATION — Distribuer les clés à ce moment (une par participant, par le canal prévu avec Wevioo, jamais projetée à l’écran). Opus et Fable sont à éviter avec un plafond de 10 à 20 $.

TRANSITION — « Voici le dépôt. »`,
  `⏱ 2 min · KIT D’ATELIERS

OBJECTIF — Montrer ce que contient le dépôt et l’outil commun guichet.mjs.

DIRE — « Le dépôt contient le backend Java avec ses tests JUnit, le frontend TypeScript avec le formulaire et le tableau de bord, le simulateur, douze demandes de référence dont deux pièges, et les énoncés. Un seul outil pour tout : node guichet.mjs. Init installe Maven et TypeScript, poste vérifie les prérequis, simu et lancer démarrent le simulateur et l’appli, verifier dit si une étape est réussie, et reprise vous remet au début de l’étape suivante si vous êtes bloqué. »

DIRE — « Les corrigés des reprises sont stockés compressés : Claude Code ne peut pas aller les copier en douce. »

TRANSITION — « Cinq minutes pour vérifier vos postes. »`,
  `⏱ 5 min · ATELIER 0 · VÉRIFICATION DU POSTE (minuteur 5 min)

OBJECTIF — Vérifier que chacun peut travailler : dépendances installées, Claude Code connecté, clé acceptée, appli lancée.

DIRE — « Cinq minutes. Normalement, tout est prêt grâce à la fiche d’accueil ; on vérifie quand même, ligne par ligne. Collez votre clé dans le fichier .env, laissez MOTEUR=simu pour l’instant, et poste doit afficher « Clé API acceptée ». »

ANIMATION — Lancer le minuteur, passer dans les rangs. Un échec vient presque toujours de la clé (mal collée, espace en trop), d’une clé exportée dans le terminal, ou de Maven sans accès au dépôt central (miroir d’entreprise : annexe A du guide). Clé refusée : les ateliers passent par Claude Code et claude -p, on avance quand même ; signaler le poste au référent Wevioo.

TRANSITION — « Tout le monde est prêt ? Testons six idées reçues. »`,
  `⏱ 7 min · QCM D’ENTRÉE (vote oral)

OBJECTIF — Faire émerger les idées reçues que la formation va corriger, sans noter personne.

DIRE — « Six questions, vous votez à voix haute avec la lettre, je clique la réponse majoritaire. Ce n’est pas noté : c’est pour savoir où on part. »

ANIMATION — Une minute par question. Ne pas développer les explications : chaque question renvoie à un module. Q1 et Q3 → Module 1, Q2 → la clé API qu’on vient de brancher, Q4 → Module 3 (hooks), Q5 et Q6 → Module 4 (Skills, MCP). Noter les questions ratées par la majorité pour insister plus tard.

TRANSITION — « Allons au-delà des bases. Module 1. »`,
];
// @@NOTES-END
