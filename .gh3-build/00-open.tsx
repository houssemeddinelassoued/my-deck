// ─── Ouverture : les 6 clés d'un démarrage réussi (ib Cegos) ─────────────────
// 1 Accueillir · 2 Règles du jeu · 3 Qui est en salle · 4 Objectifs · 5 Première activité · 6 Parcours

// Cover: the template's cover layout (teal block, loop ribbon, photo, dark logo).
const OP_Cover: Page = () => {
  const light = isLightExport();
  return (
    <Frame mod={0} chrome={false}>
      <div className={A.fade} style={{ position: 'absolute', left: 46, top: 26, width: 1423, height: 1030, background: C.rasp, overflow: 'hidden' }}>
        <Ribbon kind="loop" left={86} top={0} width={377} height={409} stroke={26} d={300} />
      </div>
      <Photo id="reunion" x={976} y={397} w={899} h={597} cls={A.right} style={dl(350)} />
      <div style={{ position: 'absolute', right: 58, top: 83 }}>
        <Logo width={233} />
      </div>
      <div style={{ position: 'absolute', left: 128, top: 470, width: 820, color: '#fff' }}>
        <div className={A.in} style={{ display: 'flex', alignItems: 'center', gap: 16, ...dl(200) }}>
          <span style={{ fontFamily: body, fontWeight: 700, fontSize: 26, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.aqua }}>
            Certification Microsoft · GH-300
          </span>
        </div>
        <h1 className={A.in} style={{ margin: '18px 0 0', fontFamily: display, fontWeight: 400, fontSize: 104, lineHeight: 1, letterSpacing: 0, ...dl(320) }}>
          GitHub Copilot
        </h1>
        <div className={A.in} style={{ marginTop: 18, fontFamily: display, fontSize: 46, lineHeight: 1.15, ...dl(440) }}>
          Utiliser l’IA pour le codage
          <br />
          et la programmation
        </div>
      </div>
      <div className={A.fade} style={{ position: 'absolute', left: 82, bottom: 70, display: 'flex', gap: 40, fontFamily: body, fontWeight: 700, fontSize: 24, color: '#fff', ...dl(700) }}>
        <span>Durée : 1 jour (7 h)</span>
        <span>Classe virtuelle</span>
        <span style={{ color: C.aqua }}>{light ? 'Version light · sans exercices ni examen blanc' : 'MSGH300'}</span>
      </div>
    </Frame>
  );
};

// ─── Clé 1 · Avant de démarrer (règles de la classe virtuelle) ──────────────
const AvRow = ({ icon, why, what, i }: { icon: IbIcon; why: string; what: string; i: number }) => (
  <div className={A.left} style={{ position: 'absolute', left: 171, top: 190 + i * 142, display: 'flex', alignItems: 'center', gap: 28, ...dl(300 + i * 120) }}>
    <LineIcon name={icon} size={92} />
    <div style={{ fontSize: 32, lineHeight: 1.3 }}>
      <div style={{ color: '#fff' }}>{why}</div>
      <div style={{ color: C.aqua, fontWeight: 700 }}>{what}</div>
    </div>
  </div>
);

const OP_Avant: Page = () => (
  <Frame mod={0} chrome={false}>
    <div className={A.fade} style={{ position: 'absolute', left: 84, top: 79, width: 1037, height: 972, background: C.rasp }} />
    <AvRow i={0} icon="webcam" why="Caméra allumée si possible" what="on garde le lien, même à distance" />
    <AvRow i={1} icon="micro" why="Micro coupé hors des échanges" what="ouvrez-le pour parler, à tout moment" />
    <AvRow i={2} icon="bulles" why="Les questions se posent au micro" what="le Chat sert aux liens et aux fichiers" />
    <AvRow i={3} icon="tableau" why="Deux écrans, c’est l’idéal" what="la formation d’un côté, VS Code de l’autre" />
    <AvRow i={4} icon="chrono" why="Des pauses réelles, à heure fixe" what="loin de l’écran : on en a besoin" />
    <div className={A.in} style={{ position: 'absolute', left: 1185, top: 178, ...dl(150) }}>
      <h1 style={{ margin: 0, fontFamily: body, fontWeight: 700, fontSize: 58, lineHeight: 1.1, color: C.ink }}>Avant de démarrer</h1>
      <div style={{ marginTop: 10, fontSize: 28, color: C.soft }}>Une classe virtuelle qui fonctionne</div>
    </div>
    <Photo id="poste" x={1030} y={382} w={806} h={538} shadow cls={A.right} style={dl(400)} />
  </Frame>
);

// ─── Clé 1 · Informations pratiques ─────────────────────────────────────────
const InfoCol = ({ icon, title, d, children }: { icon: IbIcon; title: string; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ boxSizing: 'border-box', height: 560, padding: '34px 34px 30px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${C.rasp}`, ...dl(d) }}>
    <LineIcon name={icon} size={72} color={C.rasp} />
    <div style={{ marginTop: 18, fontFamily: body, fontWeight: 700, fontSize: 34, color: C.ink }}>{title}</div>
    <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14, fontSize: 26, lineHeight: 1.4, color: C.soft }}>{children}</div>
  </div>
);

const OP_Infos: Page = () => (
  <Frame mod={0} label="Ouverture · Informations pratiques">
    <Title>Votre journée, côté pratique</Title>
    <div style={{ position: 'absolute', left: 120, top: 250, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28 }}>
      <InfoCol icon="sablier" title="Horaires" d={100}>
        <div>
          <strong style={{ color: C.ink }}>9 h – 13 h</strong> puis <strong style={{ color: C.ink }}>14 h – 17 h</strong>
        </div>
        <div>Pauses vers 10 h 40 et 15 h 30</div>
        <div>Déjeuner de 13 h à 14 h</div>
      </InfoCol>
      <InfoCol icon="document" title="Émargement" d={200}>
        <div>Une signature électronique par demi-journée.</div>
        <div>Le lien arrive dans quelques instants : signez dès réception.</div>
      </InfoCol>
      <InfoCol icon="puzzle" title="Vos ressources" d={300}>
        <div>
          <SelonT
            own={<>Bouton <strong style={{ color: C.ink }}>Labs</strong> : guide des labs (PDF) et dépôt Covoit.</>}
            go={<>Vos <strong style={{ color: C.ink }}>labs officiels GoDeploy</strong> : le code d’accès arrive dans le Chat.</>}
          />
        </div>
        <div>
          Après la journée, bouton <strong style={{ color: C.ink }}>Bonus</strong> : la fiche de révision GH-300.
        </div>
      </InfoCol>
      <InfoCol icon="micro" title="Vos données" d={400}>
        <div>Une question sur vos données personnelles ?</div>
        <div style={{ fontFamily: mono, fontSize: 23, color: C.ink, wordBreak: 'break-all' }}>ib.dpo@ib.cegos.fr</div>
        <div>Le délégué à la protection des données d’ib Cegos vous répond.</div>
      </InfoCol>
    </div>
    <Callout tone="teal" icon="alert" title="Ce qu’il vous faut aujourd’hui" size={25} cls={A.in} style={{ position: 'absolute', left: 120, top: 850, width: 1680, ...dl(600) }}>
      <SelonT
        own="VS Code, l’extension GitHub Copilot, un compte GitHub (l’offre Copilot Free suffit) et Node.js 22 ou plus. On vérifie tout ensemble dans quelques minutes."
        go="Un navigateur récent, votre compte GitHub personnel avec Copilot activé, et votre code d’accès GoDeploy. Les labs tournent dans GitHub Codespaces : rien à installer."
      />
    </Callout>
  </Frame>
);

// ─── Clé 1 · Le formateur ───────────────────────────────────────────────────
const TrainerStat = ({ to, prefix, suffix, label, d }: { to: number; prefix?: string; suffix?: string; label: ReactNode; d: number }) => (
  <div className={A.pop} style={{ boxSizing: 'border-box', height: 150, padding: '20px 20px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${C.rasp}`, ...dl(d) }}>
    <div style={{ fontFamily: body, fontWeight: 700, fontSize: 46, lineHeight: 1.05, color: C.rasp, whiteSpace: 'nowrap' }}>
      <CountUp to={to} prefix={prefix} suffix={suffix} delay={d} />
    </div>
    <div style={{ marginTop: 8, fontSize: 20, lineHeight: 1.3, color: C.soft }}>{label}</div>
  </div>
);

const TrainerRole = ({ icon, d, children }: { icon: IconName; d: number; children: ReactNode }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 18, ...dl(d) }}>
    <IconTile name={icon} tone="rasp" size={56} />
    <span style={{ fontSize: 25, lineHeight: 1.3, color: C.ink }}>{children}</span>
  </div>
);

const OP_Formateur: Page = () => (
  <Frame mod={0} label="Ouverture · Votre formateur">
    <Portrait x={160} y={260} w={320} />
    <div className={A.fade} style={{ position: 'absolute', left: 140, top: 690, width: 560, display: 'flex', flexDirection: 'column', gap: 14, ...dl(900) }}>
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
    <div style={{ position: 'absolute', left: 720, top: 170, width: 1080 }}>
      <Eyebrow cls={A.in}>Votre formateur</Eyebrow>
      <div className={A.in} style={{ marginTop: 10, fontFamily: display, fontWeight: 400, fontSize: 68, lineHeight: 1.05, color: C.ink, ...dl(100) }}>
        {AUTHOR}
      </div>
      <div className={A.in} style={{ marginTop: 10, fontSize: 30, fontWeight: 700, color: C.rasp, ...dl(200) }}>
        Expert IA et ingénierie logicielle · formateur professionnel
      </div>
      <div className={A.grow} style={{ marginTop: 26, height: 3, width: 1080, background: C.rule, ...dl(300) }} />
      <div style={{ marginTop: 26, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
        <TrainerStat to={18} suffix=" ans" label="d’expérience en développement" d={400} />
        <TrainerStat to={8} suffix=" ans" label="de formation professionnelle" d={500} />
        <TrainerStat to={250} suffix="+" label="formations assurées" d={600} />
        <TrainerStat to={60} suffix="+" label="entreprises" d={700} />
        <TrainerStat to={3000} prefix="≈ " label="participants" d={800} />
      </div>
      <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px 24px' }}>
        <TrainerRole icon="code" d={900}>
          Développeur senior, utilisateur quotidien de Copilot
        </TrainerRole>
        <TrainerRole icon="brain" d={980}>
          Ingénieur IT et doctorant en IA
        </TrainerRole>
        <TrainerRole icon="book" d={1060}>
          Chercheur et enseignant universitaire
        </TrainerRole>
        <TrainerRole icon="org" d={1140}>
          CEO de National Quantum (IT et IA)
        </TrainerRole>
      </div>
    </div>
  </Frame>
);

// ─── Clé 2 · Règles du jeu ──────────────────────────────────────────────────
const RuleCard = ({ icon, title, d, children }: { icon: IconName; title: string; d: number; children: ReactNode }) => (
  <Card icon={icon} title={title} size={24} pad={28} cls={A.in} style={{ height: '100%', ...dl(d) }}>
    {children}
  </Card>
);

const OP_Regles: Page = () => (
  <Frame mod={0} label="Ouverture · Les règles du jeu">
    <Title>Comment on travaille aujourd’hui</Title>
    <Lede>Ce qu’on attend de vous, et ce que vous pouvez attendre de la journée.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, height: 360 }}>
      <RuleCard icon="mic" title="Participer" d={100}>
        Interrompez-moi : une question au micro aide tout le monde. Votez à voix haute aux questions. Pas de question bête : à l’examen, elle vaut un point.
      </RuleCard>
      <RuleCard icon="code" title="Pratiquer" d={220}>
        Des démos, puis <strong>4 labs individuels</strong>
        <SelonT own=" sur votre poste" go=" officiels GoDeploy" />, guidés pas à pas, avec un minuteur. Point d’étape régulier : « Où en êtes-vous ? »
      </RuleCard>
      <RuleCard icon="target" title="S’évaluer" d={340}>
        En fin de journée, un <strong>examen blanc de 50 questions</strong>. Votre score reste pour vous : il vous dit quoi réviser.
      </RuleCard>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 700, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, ...dl(500) }}>
      <Callout tone="teal" icon="users" title="Restitutions" size={24}>
        Deux ou trois volontaires partagent leur écran après chaque lab. Jamais tout le groupe.
      </Callout>
      <Callout tone="yellow" icon="flag" title="Évaluation de la formation" size={24}>
        Une évaluation à chaud ib Cegos en fin de journée : votre avis améliore la session suivante.
      </Callout>
    </div>
  </Frame>
);

// ─── Clé 3 · Tour de table (layout « Avant de commencer ») ──────────────────
const TourRow = ({ icon, text, sub, i }: { icon: IbIcon; text: string; sub: string; i: number }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 26, ...dl(300 + i * 110) }}>
    <LineIcon name={icon} size={70} />
    <div>
      <div style={{ fontSize: 32, color: '#fff', lineHeight: 1.2 }}>{text}</div>
      <div style={{ fontSize: 24, color: C.aqua, fontWeight: 700, lineHeight: 1.3 }}>{sub}</div>
    </div>
  </div>
);

const OP_Tour: Page = () => (
  <Frame mod={0} chrome={false}>
    <Photo id="groupe" x={174} y={0} w={512} h={765} dark={0.25} cls={A.fade} />
    <div className={A.fade} style={{ position: 'absolute', left: 626, top: 82, width: 836, height: 998, background: C.rasp, ...dl(150) }} />
    <div style={{ position: 'absolute', left: 700, top: 150, width: 720, display: 'flex', flexDirection: 'column', gap: 40 }}>
      <TourRow i={0} icon="cavalier" text="Votre prénom et votre rôle" sub="développeur, lead, admin, autre…" />
      <TourRow i={1} icon="carnet" text="Copilot et vous, aujourd’hui" sub="jamais, de temps en temps, tous les jours" />
      <TourRow i={2} icon="puzzle" text="Votre langage principal" sub="on adaptera les exemples" />
      <TourRow i={3} icon="cible" text="Votre attente pour la journée" sub="une seule, la plus importante" />
      <TourRow i={4} icon="sablier" text="Votre date d’examen" sub="déjà fixée, ou pas encore" />
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 86, top: 830, display: 'flex', alignItems: 'flex-end', gap: 22, ...dl(250) }}>
      <LineIcon name="cible" size={64} color={C.rasp} />
      <h1 style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 58, lineHeight: 1.1, color: C.ink }}>
        Faisons
        <br />
        connaissance
      </h1>
    </div>
    <div style={{ position: 'absolute', right: 58, top: 60 }}>
      <Logo width={170} />
    </div>
    <div style={{ position: 'absolute', left: 1500, top: 300, width: 380 }}>
      <Eyebrow cls={A.in} size={18} style={dl(500)}>
        Copilot au quotidien
      </Eyebrow>
      <Poll cls={A.in} style={{ marginTop: 14, ...dl(600) }}>
        <PollRow id="jamais" label="1 · Jamais" tone="grey" />
        <PollRow id="parfois" label="2 · Parfois" tone="teal" />
        <PollRow id="souvent" label="3 · Tous les jours" tone="rasp" />
        <PollRow id="admin" label="4 · Je l’administre" tone="violet" />
      </Poll>
      <Timer id="op-tour" minutes={10} label="Tour de table" compact cls={A.in} style={{ marginTop: 22, ...dl(700) }} />
    </div>
  </Frame>
);

// ─── Clé 4 · Objectifs pédagogiques ─────────────────────────────────────────
const ObjCard = ({ n, verb, situation, d }: { n: number; verb: ReactNode; situation: ReactNode; d: number }) => (
  <div className={A.in} style={{ boxSizing: 'border-box', height: 268, padding: '26px 28px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${modC(n)}`, display: 'flex', flexDirection: 'column', ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <Num n={n} size={44} />
      <Tag tone="grey" size={18}>
        Module {n} · {MOD_WEIGHT[n]}
      </Tag>
    </div>
    <div style={{ marginTop: 16, fontSize: 28, fontWeight: 700, lineHeight: 1.25, color: C.ink }}>{verb}</div>
    <div style={{ marginTop: 'auto', fontSize: 22, lineHeight: 1.4, color: C.muted }}>{situation}</div>
  </div>
);

const OP_Objectifs: Page = () => (
  <Frame mod={0} label="Ouverture · Objectifs pédagogiques">
    <Title>À la fin de la journée, vous saurez…</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <ObjCard n={1} d={100} verb="Utiliser Copilot de façon responsable" situation="Repérer une suggestion risquée avant de l’accepter." />
      <ObjCard n={2} d={180} verb="Expliquer comment Copilot traite vos données" situation="Répondre à votre RSSI : où part le code, qui le garde ?" />
      <ObjCard n={3} d={260} verb="Utiliser toutes ses fonctionnalités, de l’IDE au CLI" situation="Choisir entre inline, Ask, Plan, Agent ou CLI selon la tâche." />
      <ObjCard n={4} d={340} verb="Écrire des prompts et fournir le bon contexte" situation="Obtenir le bon format du premier coup, avec un exemple." />
      <ObjCard n={5} d={420} verb="Générer du code, des tests et des correctifs de sécurité" situation="Couvrir les cas limites d’une fonction en 5 minutes." />
      <ObjCard n={6} d={500} verb="Configurer exclusions, filtres et garde-fous" situation="Exclure les fichiers sensibles, filtrer le code public." />
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 830, width: 1680, display: 'flex', alignItems: 'center', gap: 20, fontSize: 26, color: C.soft, ...dl(700) }}>
      <Icon name="target" size={34} color={C.rasp} />
      <span>
        Chaque objectif correspond à un domaine officiel de l’examen. Vos attentes du tour de table s’y rattachent : on les reprend au fil des modules.
      </span>
    </div>
  </Frame>
);

// ─── Clé 4 · L'examen GH-300 ────────────────────────────────────────────────
const ExamFact = ({ value, label, sub, d }: { value: ReactNode; label: string; sub: string; d: number }) => (
  <div className={A.pop} style={{ boxSizing: 'border-box', height: 250, padding: '26px 28px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${C.rasp}`, ...dl(d) }}>
    <div style={{ fontFamily: display, fontSize: 84, lineHeight: 1, color: C.rasp, whiteSpace: 'nowrap' }}>{value}</div>
    <div style={{ marginTop: 14, fontSize: 27, fontWeight: 700, color: C.ink }}>{label}</div>
    <div style={{ marginTop: 6, fontSize: 21, lineHeight: 1.35, color: C.muted }}>{sub}</div>
  </div>
);

const OP_Examen: Page = () => (
  <Frame mod={0} label="Ouverture · L’examen">
    <Title>L’examen GH-300 en un coup d’œil</Title>
    <Lede>Certification Microsoft « GitHub Copilot », niveau intermédiaire, pour développeurs, DevOps et managers techniques.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
      <ExamFact d={100} value={<CountUp to={100} suffix=" min" />} label="Pour tout l’examen" sub="QCM et éléments interactifs possibles" />
      <ExamFact d={220} value={<CountUp to={700} />} label="Score pour réussir" sub="sur une échelle de 1 000" />
      <ExamFact d={340} value="+30 min" label="Si vous n’êtes pas à l’aise en anglais" sub="Pas de version française : demandez ce temps à l’inscription" />
      <ExamFact d={460} value="1 an" label="Validité" sub="Renouvellement gratuit en ligne sur Microsoft Learn" />
    </div>
    <div style={{ position: 'absolute', left: 120, top: 610, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
      <Card icon="monitor" title="Surveillé, en ligne ou en centre" size={24} pad={26} cls={A.in} style={dl(600)}>
        Inscription par Pearson VUE depuis votre profil Microsoft Learn. Langues : anglais, espagnol, portugais (Brésil), coréen, japonais.
      </Card>
      <Card icon="book" title="Questions surtout sur les fonctions disponibles" size={24} pad={26} cls={A.in} style={dl(700)}>
        Les fonctions en préversion n’apparaissent que si elles sont très utilisées. Nouvelle tentative possible 24 h après un échec.
      </Card>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 920, ...dl(900) }}>
      Sources : page de la certification et guide d’étude Microsoft Learn (compétences au 7 août 2026). Revérifiez avant chaque session.
    </Verified>
  </Frame>
);

// ─── Clé 4/6 · Les 6 domaines (barres animées, cliquables) ──────────────────
const DOMAINS: { n: number; lo: number; hi: number; name: string; obj: string[] }[] = [
  { n: 3, lo: 25, hi: 30, name: 'Utiliser les fonctionnalités de Copilot', obj: ['IDE : inline, chat, CLI, mode Agent', 'Copilot CLI : installation, sessions, scripts', 'Agent, Edits, MCP, sessions, sous-agents', 'Revue de code, Spaces, Spark, résumés de PR', 'Politiques d’organisation, journal d’audit, API REST'] },
  { n: 1, lo: 15, hi: 20, name: 'Utiliser Copilot de façon responsable', obj: ['Risques et limites de l’IA générative', 'Usage éthique, dommages et parades', 'Valider la sortie, opérer Copilot avec soin'] },
  { n: 2, lo: 10, hi: 15, name: 'Données et architecture', obj: ['Flux, usage et partage des données', 'Construction du prompt, filtres du proxy', 'Cycle de vie d’une suggestion, limites des LLM'] },
  { n: 4, lo: 10, hi: 15, name: 'Prompt engineering et contexte', obj: ['Structure du prompt, détermination du contexte', 'Zero-shot et few-shot', 'Flux du prompt, historique du chat'] },
  { n: 5, lo: 10, hi: 15, name: 'Productivité, tests et sécurité', obj: ['Génération, refactoring, documentation', 'Données d’exemple, modernisation de code legacy', 'Tests, cas limites, sécurité et performance'] },
  { n: 6, lo: 10, hi: 15, name: 'Confidentialité, exclusions, garde-fous', obj: ['Exclusions de contenu, réglages de l’éditeur', 'Propriété et limites des sorties', 'Filtre du code public, dépannage'] },
];

const OP_Domaines: Page = () => {
  const [sel, setSel] = useState(3);
  const cur = DOMAINS.find((x) => x.n === sel) ?? DOMAINS[0];
  const SCALE = 26; // px per %
  return (
    <Frame mod={0} label="Ouverture · Les domaines de l’examen">
      <Title>Six domaines, pondérés</Title>
      <Lede>Cliquez un domaine pour voir ce que l’examen évalue.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 1100, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {DOMAINS.map((x, i) => {
          const on = x.n === sel;
          return (
            <button
              key={x.n}
              type="button"
              data-osd-interactive
              onClick={(e) => {
                e.currentTarget.blur();
                setSel(x.n);
              }}
              style={{ all: 'unset', cursor: 'pointer', display: 'block' }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', fontSize: 25, color: on ? C.ink : C.soft, fontWeight: on ? 700 : 400 }}>
                <span>
                  M{x.n} · {x.name}
                </span>
                <span style={{ fontFamily: mono, fontSize: 21, color: on ? C.rasp : C.muted }}>
                  {x.lo}–{x.hi} %
                </span>
              </div>
              <div style={{ marginTop: 8, position: 'relative', height: 30, background: C.panel }}>
                <div className={A.grow} style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: x.lo * SCALE, background: on ? C.rasp : mix(C.rasp, 45), ...dl(200 + i * 110) }} />
                <div className={A.grow} style={{ position: 'absolute', left: x.lo * SCALE, top: 0, bottom: 0, width: (x.hi - x.lo) * SCALE, background: on ? C.aqua : mix(C.aqua, 55), ...dl(500 + i * 110) }} />
              </div>
            </button>
          );
        })}
      </div>
      <div key={sel} className={A.right} style={{ position: 'absolute', left: 1290, top: 290, width: 510, boxSizing: 'border-box', minHeight: 560, padding: '30px 32px', background: C.rasp, color: '#fff', animationDuration: '450ms' } as CSSProperties}>
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 22, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.aqua }}>
          Module {cur.n} · {cur.lo}–{cur.hi} %
        </div>
        <div style={{ marginTop: 10, fontFamily: display, fontSize: 38, lineHeight: 1.15 }}>{cur.name}</div>
        <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {cur.obj.map((o) => (
            <div key={o} style={{ display: 'flex', gap: 14, fontSize: 24, lineHeight: 1.35 }}>
              <Mark size={12} color={C.aqua} />
              <span style={{ marginTop: -6 }}>{o}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={A.fade} style={{ position: 'absolute', left: 120, top: 900, display: 'flex', alignItems: 'center', gap: 26, fontSize: 21, color: C.muted, ...dl(900) }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <Mark size={16} color={C.rasp} /> poids minimal
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <Mark size={16} color={C.aqua} /> fourchette haute
        </span>
        <span>Le domaine « fonctionnalités » pèse à lui seul plus d’un quart de l’examen.</span>
      </div>
    </Frame>
  );
};

// ─── Clé 5 · Première activité : vrai ou faux ? ─────────────────────────────
const VfFront = ({ n, children }: { n: number; children: ReactNode }) => (
  <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <Num n={n} size={46} />
    <div style={{ marginTop: 18, fontSize: 28, lineHeight: 1.35, color: C.ink }}>{children}</div>
    <div style={{ marginTop: 'auto', fontSize: 20, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.rasp }}>Vrai ou faux ?</div>
  </div>
);
const VfBack = ({ ok, children }: { ok: boolean; children: ReactNode }) => (
  <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div style={{ fontFamily: display, fontSize: 52, color: ok ? C.green : C.coral }}>{ok ? 'Vrai' : 'Faux'}</div>
    <div style={{ marginTop: 14, fontSize: 24, lineHeight: 1.4, color: C.ink }}>{children}</div>
  </div>
);

const OP_Question: Page = () => (
  <Frame mod={0} label="Ouverture · Pour se lancer" kind="exercice" beats={4}>
    <Title>Vrai ou faux ? Votez à voix haute</Title>
    <Lede>Annoncez « vrai » ou « faux » pour chaque carte, puis je la retourne.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
      <FlipCard w={400} h={520} flipAt={1} backTone="coral" cls={A.in} style={dl(100)}
        front={<VfFront n={1}>Les suggestions inline consomment des crédits IA.</VfFront>}
        back={<VfBack ok={false}>Complétions et suggestions de modification (NES) ne consomment pas de crédits. Le chat et les agents, si.</VfBack>}
      />
      <FlipCard w={400} h={520} flipAt={2} backTone="green" cls={A.in} style={dl(200)}
        front={<VfFront n={2}>Le développeur reste responsable du code qu’il accepte.</VfFront>}
        back={<VfBack ok>Copilot propose, vous décidez. Relire, tester et assumer le code fait partie du métier.</VfBack>}
      />
      <FlipCard w={400} h={520} flipAt={3} backTone="coral" cls={A.in} style={dl(300)}
        front={<VfFront n={3}>Copilot connaît la dernière version de toutes vos bibliothèques.</VfFront>}
        back={<VfBack ok={false}>Un modèle a une date de coupure : il peut proposer une API obsolète, voire inventée.</VfBack>}
      />
      <FlipCard w={400} h={520} flipAt={4} backTone="green" cls={A.in} style={dl(400)}
        front={<VfFront n={4}>On peut lancer Copilot depuis un terminal, sans IDE.</VfFront>}
        back={<VfBack ok>Copilot CLI est un agent dans le terminal : il lit, modifie et exécute, avec votre accord.</VfBack>}
      />
    </div>
  </Frame>
);

// ─── Clé 6 · Le parcours de la journée ──────────────────────────────────────
type Slot = { from: string; to: string; mod: number | null; label: string; lab?: string; pause?: boolean };
const SLOTS: Slot[] = [
  { from: '9:00', to: '9:35', mod: 0, label: 'Ouverture' },
  { from: '9:35', to: '10:05', mod: 1, label: 'IA responsable' },
  { from: '10:05', to: '10:40', mod: 2, label: 'Données' },
  { from: '10:40', to: '10:55', mod: null, label: 'Pause', pause: true },
  { from: '10:55', to: '13:00', mod: 3, label: 'Fonctionnalités', lab: 'Labs 1 et 2' },
  { from: '13:00', to: '14:00', mod: null, label: 'Déjeuner', pause: true },
  { from: '14:00', to: '14:40', mod: 4, label: 'Prompts', lab: 'Lab 3' },
  { from: '14:40', to: '15:30', mod: 5, label: 'Tests, sécurité', lab: 'Lab 4' },
  { from: '15:30', to: '15:40', mod: null, label: 'Pause', pause: true },
  { from: '15:40', to: '16:05', mod: 6, label: 'Garde-fous' },
  { from: '16:05', to: '16:50', mod: 7, label: 'Examen blanc' },
  { from: '16:50', to: '17:00', mod: 9, label: 'Clôture' },
];
const mins = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

const OP_Parcours: Page = () => {
  const X0 = 120;
  const W = 1680;
  const t0 = mins('9:00');
  const span = mins('17:00') - t0;
  const px = (t: string) => X0 + ((mins(t) - t0) / span) * W;
  return (
    <Frame mod={0} label="Ouverture · Le parcours">
      <Title>Votre parcours de la journée</Title>
      <Lede>Six modules, un par domaine de l’examen, quatre labs et un examen blanc pour finir.</Lede>
      <div style={{ position: 'absolute', left: 0, top: 330, width: 1920, height: 400 }}>
        {SLOTS.map((s, i) => {
          const x = px(s.from);
          const w = px(s.to) - x;
          const tall = !s.pause;
          return (
            <div key={s.from} className={A.growY} style={{ position: 'absolute', left: x + 2, top: tall ? 60 : 130, width: w - 4, height: tall ? 200 : 60, background: s.pause ? C.panel : s.mod === 7 ? C.deep : s.mod === 0 || s.mod === 9 ? C.soft : modC(s.mod ?? 0), ...dl(150 + i * 80) }}>
              {w > 70 ? (
                <div className={A.fade} style={{ position: 'absolute', left: 12, right: 8, top: tall ? 14 : 14, color: s.pause ? C.muted : '#fff', fontSize: w > 150 ? 23 : 18, lineHeight: 1.2, fontWeight: 700, ...dl(600 + i * 80) }}>
                  {s.mod && s.mod >= 1 && s.mod <= 7 ? <div style={{ fontFamily: mono, fontSize: 17, opacity: 0.85 }}>M{s.mod}</div> : null}
                  {s.label}
                </div>
              ) : null}
              {s.lab ? (
                <div className={A.pop} style={{ position: 'absolute', left: 10, bottom: 12, padding: '3px 10px', background: C.yellow, color: C.ink, fontSize: 17, fontWeight: 700, whiteSpace: 'nowrap', ...dl(1100 + i * 60) }}>
                  {s.lab}
                </div>
              ) : null}
            </div>
          );
        })}
        {['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map((t, i) => (
          <div key={t} className={A.fade} style={{ position: 'absolute', left: px(t) - 40, width: 80, top: 290, textAlign: 'center', fontFamily: mono, fontSize: 20, color: C.muted, ...dl(300 + i * 40) }}>
            {t.replace(':', ' h ').replace(' h 00', ' h')}
          </div>
        ))}
        <div className={A.grow} style={{ position: 'absolute', left: X0, top: 275, width: W, height: 2, background: C.rule, ...dl(200) }} />
      </div>
      <div style={{ position: 'absolute', left: 120, top: 760, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
        <Callout tone="teal" icon="star" title="Temps fort du matin" size={23} cls={A.in} style={dl(1300)}>
          Le module 3 : un quart de l’examen, deux labs.
        </Callout>
        <Callout tone="yellow" icon="code" title="L’après-midi" size={23} cls={A.in} style={dl(1400)}>
          Prompts, tests et sécurité sur votre poste.
        </Callout>
        <Callout tone="violet" icon="target" title="Pour finir" size={23} cls={A.in} style={dl(1500)}>
          50 questions chronométrées, puis le corrigé commenté.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Les labs de la journée : Covoit (4 labs) ou carte des 11 labs GoDeploy ──
type LabRow = { n: string; title: string; where: string };
const LabCol = ({ head, tone, icon, rows, delay }: { head: string; tone: Tone; icon: IconName; rows: LabRow[]; delay: number }) => (
  <Card tone={tone} icon={icon} title={head} size={23} pad={26} cls={A.in} style={{ height: '100%', ...dl(delay) }}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginTop: 10 }}>
      {rows.map((r, i) => (
        <div key={r.n} className={A.in} style={{ display: 'grid', gridTemplateColumns: '70px 1fr', columnGap: 18, alignItems: 'start', ...dl(delay + 150 + i * 90) }}>
          <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 28, color: T[tone].fg, background: T[tone].bg, textAlign: 'center', padding: '6px 0' }}>{r.n}</div>
          <div>
            <div style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.22, color: C.ink }}>{r.title}</div>
            <div style={{ fontSize: 22, lineHeight: 1.3, color: C.muted, marginTop: 4 }}>{r.where}</div>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

const OwnLabs = () => (
  <Frame mod={0} label="Ouverture · Les labs">
    <Title>Vos labs de la journée</Title>
    <Lede>Quatre labs individuels sur Covoit, chacun sur son poste, chacun à la suite du module qui le prépare.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 30 }}>
      <LabCol
        head="Pendant la journée · dépôt Covoit"
        tone="teal"
        icon="code"
        delay={200}
        rows={[
          { n: 'L1', title: 'Copilot dans l’IDE', where: 'Module 3 · 25 min · suggestions, Chat, /fix, #codebase' },
          { n: 'L2', title: 'Personnaliser, déléguer à l’agent, passer au terminal', where: 'Module 3 · 25 min · instructions, mode Agent, Copilot CLI' },
          { n: 'L3', title: 'Prompts : du vague au précis', where: 'Module 4 · 20 min · contexte, exemples, contraintes' },
          { n: 'L4', title: 'Tests, failles et code legacy', where: 'Module 5 · 30 min · tests, sécurité, modernisation' },
        ]}
      />
      <LabCol
        head="Après la journée"
        tone="violet"
        icon="book"
        delay={400}
        rows={[
          { n: '+', title: 'Les bonus de chaque lab', where: 'Dans le guide des labs (bouton Labs)' },
          { n: 'Q', title: 'La fiche de révision GH-300', where: 'Bouton Bonus · les 6 domaines de l’examen' },
        ]}
      />
    </div>
    <Callout tone="yellow" icon="star" title="Le guide des labs" size={22} cls={A.in} style={{ position: 'absolute', left: 120, top: 790, width: 1680, ...dl(700) }}>
      Une page par lab : objectif, étapes, indices, critères de réussite. Le lien est dans le Chat.
    </Callout>
  </Frame>
);

const GoLabs = () => (
  <Frame mod={0} label="Ouverture · Les 11 labs GoDeploy">
    <Title>Les 11 labs officiels GoDeploy</Title>
    <Lede>Cinq pendant les labs de la journée, trois en bonus si vous avancez vite, trois après la formation.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', gap: 28 }}>
      <LabCol
        head="Pendant la journée"
        tone="teal"
        icon="code"
        delay={200}
        rows={[
          { n: '01', title: 'Introduction to GitHub Copilot', where: 'Lab 1 · module 3' },
          { n: '06', title: 'Building applications with agent mode', where: 'Lab 2 · module 3' },
          { n: '03', title: 'Using advanced features, part 1', where: 'Lab 3 · module 4' },
          { n: '04', title: 'Using advanced features, part 2', where: 'Lab 3 · module 4, à la suite' },
          { n: '05', title: 'Develop unit tests using GitHub Copilot', where: 'Lab 4 · module 5 · C# et .NET 9' },
        ]}
      />
      <LabCol
        head="Bonus si vous avancez"
        tone="yellow"
        icon="star"
        delay={450}
        rows={[
          { n: '02', title: 'Introduction to Copilot Spaces', where: 'Après le lab 2 · contexte partagé' },
          { n: '08', title: 'Introduction to MCP Server', where: 'Après le lab 2 · outils de l’agent' },
          { n: '09', title: 'Code reviews and pull requests', where: 'Lab 4 si .NET manque · revue de code' },
        ]}
      />
      <LabCol
        head="Après la journée"
        tone="violet"
        icon="book"
        delay={700}
        rows={[
          { n: '07', title: 'Copilot cloud agent', where: 'Demande Copilot Pro ou plus' },
          { n: '10', title: 'Copilot with JavaScript', where: 'Portfolio JavaScript' },
          { n: '11', title: 'Copilot with Python', where: 'API Python' },
        ]}
      />
    </div>
  </Frame>
);
const OP_Labs: Page = () => <Selon fill own={<OwnLabs />} go={<GoLabs />} />;

// ─── Mise en route : vérifier l'environnement ───────────────────────────────
const OwnSetup = () => (
  <Frame mod={0} label="Ouverture · Mise en route" kind="exercice">
    <Title>Votre poste est-il prêt ?</Title>
    <Lede>Cinq minutes, chacun sur son poste. Le lien du dépôt est dans le Chat (bouton Labs).</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1000, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Do n={1}>
        <strong>VS Code à jour</strong>, puis l’icône Copilot en bas à droite : connectez-vous avec votre compte GitHub.
      </Do>
      <Do n={2}>
        Pas de licence ? Activez <strong>Copilot Free</strong> sur <Ic>github.com/settings/copilot</Ic> : c’est gratuit et suffit pour les labs.
      </Do>
      <Do n={3}>
        <strong>Node.js 22 ou plus</strong> : <Ic>node --version</Ic> dans un terminal.
      </Do>
      <Do n={4}>
        Récupérez Covoit : <strong>Use this template</strong> sur <Ic>github.com/houssemeddinelassoued/covoit-copilot</Ic>, ou le zip du bouton Labs. Puis <Ic>npm test</Ic>.
      </Do>
      <Do n={5}>
        Résultat attendu : <strong>tous les tests passent sauf un</strong>. Ce test rouge est voulu : on le corrige au lab 1.
      </Do>
    </div>
    <div style={{ position: 'absolute', left: 1200, top: 290, width: 600 }}>
      <Eyebrow cls={A.in} c={C.violet} style={dl(200)}>
        Où en êtes-vous ?
      </Eyebrow>
      <Hint cls={A.in} style={{ marginTop: 8, ...dl(260) }}>
        Répondez par le numéro de l’étape atteinte
      </Hint>
      <Poll cls={A.in} style={{ marginTop: 18, ...dl(360) }}>
        <PollRow id="s1" label="1 · Copilot connecté" tone="grey" />
        <PollRow id="s3" label="3 · Node.js vérifié" tone="teal" />
        <PollRow id="s5" label="5 · npm test lancé" tone="rasp" />
        <PollRow id="ko" label="Bloqué : je partage mon écran" tone="coral" />
      </Poll>
      <Timer id="op-setup" minutes={5} label="Mise en route" compact cls={A.in} style={{ marginTop: 22, ...dl(500) }} />
    </div>
  </Frame>
);

const GoSetup = () => (
  <Frame mod={0} label="Ouverture · Mise en route · labs GoDeploy" kind="exercice">
    <Title>Votre accès aux labs officiels est-il prêt ?</Title>
    <Lede>Cinq minutes, chacun sur son poste. Le lien du portail et votre code d’accès sont dans le Chat.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1000, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Do n={1}>
        Ouvrez le <strong>portail GoDeploy</strong> et saisissez votre <strong>code d’accès participant</strong>.
      </Do>
      <Do n={2}>
        Connectez-vous à <strong>votre compte GitHub personnel</strong> dans le même navigateur.
      </Do>
      <Do n={3}>
        Pas de licence ? Activez <strong>Copilot Free</strong> sur <Ic>github.com/settings/copilot</Ic>. Certains labs bonus demandent Pro.
      </Do>
      <Do n={4}>
        Dans GoDeploy, ouvrez le lab <strong>Introduction to GitHub Copilot</strong> : il part du dépôt <Ic>skills/getting-started-with-github-copilot</Ic>.
      </Do>
      <Do n={5}>
        <strong>Use this template</strong>, dépôt <strong>public</strong>, puis lancez le <strong>Codespace</strong>. Ne touchez pas aux workflows : ils valident vos étapes.
      </Do>
    </div>
    <div style={{ position: 'absolute', left: 1200, top: 290, width: 600 }}>
      <Eyebrow cls={A.in} c={C.violet} style={dl(200)}>
        Où en êtes-vous ?
      </Eyebrow>
      <Hint cls={A.in} style={{ marginTop: 8, ...dl(260) }}>
        Répondez par le numéro de l’étape atteinte
      </Hint>
      <Poll cls={A.in} style={{ marginTop: 18, ...dl(360) }}>
        <PollRow id="g1" label="1 · Portail GoDeploy ouvert" tone="grey" />
        <PollRow id="g3" label="3 · Copilot activé" tone="teal" />
        <PollRow id="g5" label="5 · Codespace lancé" tone="rasp" />
        <PollRow id="gko" label="Bloqué : je partage mon écran" tone="coral" />
      </Poll>
      <Timer id="op-setup" minutes={5} label="Mise en route" compact cls={A.in} style={{ marginTop: 22, ...dl(500) }} />
    </div>
  </Frame>
);
const OP_Setup: Page = () => <Selon fill own={<OwnSetup />} go={<GoSetup />} />;

// ─── Pauses (template « Pause » : full teal, stopwatch, return time) ────────
const PausePage = ({ back, label = 'Pause', minutes, id }: { back: string; label?: string; minutes: number; id: string }) => (
  <Frame mod={0} chrome={false} bg={C.rasp}>
    <Ribbon kind="wave" left={0} top={0} width={767} height={690} stroke={48} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#fff' }}>
      <div className={A.pop}>
        <LineIcon name="chrono" size={160} color="#fff" />
      </div>
      <div className={A.in} style={{ marginTop: 30, fontFamily: body, fontWeight: 700, fontSize: 96, lineHeight: 1, ...dl(200) }}>
        {label}
      </div>
      <div className={A.in} style={{ marginTop: 26, fontFamily: body, fontWeight: 700, fontSize: 34, ...dl(320) }}>
        On se retrouve à : {back}
      </div>
      <div className={A.in} style={{ marginTop: 40, ...dl(450) }}>
        <Timer id={id} minutes={minutes} label={label} compact />
      </div>
    </div>
    <div style={{ position: 'absolute', right: 100, bottom: 45 }}>
      <Logo white width={253} />
    </div>
  </Frame>
);
const P_Pause1: Page = () => <PausePage back="10 h 55" minutes={15} id="pause-1" />;
const P_Dejeuner: Page = () => <PausePage back="14 h 00" label="Déjeuner" minutes={60} id="dejeuner" />;
const P_Pause2: Page = () => <PausePage back="15 h 40" minutes={10} id="pause-2" />;

// Inline code.
const Ic = ({ children }: { children: ReactNode }) => (
  <code style={{ fontFamily: mono, fontSize: '0.86em', padding: '1px 8px', background: C.panel, color: C.deep, whiteSpace: 'nowrap' }}>{children}</code>
);

// @@PAGES-BEGIN
export const __pages = [OP_Cover, OP_Avant, OP_Infos, OP_Formateur, OP_Regles, OP_Tour, OP_Objectifs, OP_Examen, OP_Domaines, OP_Question, OP_Parcours, OP_Labs, OP_Setup];
// @@PAGES-END
// @@NOTES-BEGIN
export const __notes = [
  `⏱ 2 min · ACCUEIL (page affichée pendant l’arrivée des participants) · CLÉ 1 : ACCUEILLIR

AVANT LA SESSION — Ouvrez Bienvenue Formateur (https://formateur.bienvenue.pro/v2) : planning et émargement. Code partie 26202178 · code session 26202178 · code formation MSGH300_2026. Le Portail formateurs ib Cegos (Fil Rouge, https://ibgroupecegos.sharepoint.com/sites/Portailformateurs) contient les documents de session. Collez le lien du bouton Labs dans le Chat dès l’ouverture.

MODE DES LABS — Vue Présentateur, barre du haut › « Labs : Covoit | GoDeploy officiels ». Choisissez GoDeploy si la session a des codes GoDeploy : les labs deviennent les labs officiels GoDeploy, et la mise en route, les infos pratiques, les règles, la carte des 11 labs et les ressources s’adaptent, aussi sur la projection. Choisissez Covoit pour une session sans GoDeploy. Le choix est gardé dans ce navigateur : vérifiez-le avant chaque session.

OBJECTIF — Accueillir chaque personne par son prénom, à mesure qu’elle arrive, et poser la promesse de la journée.

DIRE — « Bonjour et bienvenue ! Aujourd’hui : GitHub Copilot, et la préparation à la certification Microsoft GH-300. Une journée, deux promesses : mieux utiliser Copilot dès demain, et savoir exactement quoi réviser pour l’examen. »

LOGISTIQUE — Saluez chaque arrivant par son prénom (« Bonjour Karim, vous m’entendez bien ? »). Vérifiez son, caméra et accès au Chat. Démarrez à l’heure avec les présents.

TRANSITION — « Avant de démarrer, cinq règles pour que la classe virtuelle fonctionne. »`,
  `⏱ 2 min · CLÉ 1 : METTRE EN CONFIANCE

OBJECTIF — Installer le cadre de la classe virtuelle.

DIRE — « Caméra allumée si vous pouvez : c’est plus agréable pour tout le monde. Micro coupé quand vous ne parlez pas, mais ouvrez-le sans hésiter pour une question. » → « Les questions se posent au micro ; le Chat, je m’en sers pour vous envoyer des liens et des fichiers. » → « Si vous avez deux écrans, mettez la formation sur l’un et VS Code sur l’autre. Et les pauses sont de vraies pauses : levez-vous ! »

TRANSITION — « Côté pratique maintenant. »`,
  `⏱ 3 min · CLÉ 1 : INFORMATIONS PRATIQUES

OBJECTIF — Que chacun sache comment va se passer la journée : « Je suis au bon endroit. »

DIRE — « 9 h – 13 h, puis 14 h – 17 h. Deux pauses, vers 10 h 40 et 15 h 30. » → « Émargement : une signature par demi-journée. Je lance le lien maintenant. » → « Le bouton Labs, en haut de la présentation : le guide des labs et le dépôt de code. Le bouton Bonus : la fiche de révision, pour après. » → « Une question sur vos données personnelles ? Le DPO d’ib Cegos répond à cette adresse. »

LOGISTIQUE — Lancez l’émargement du matin depuis Bienvenue Formateur (code session 26202178) pendant que vous parlez. Collez dans le Chat le lien du bouton Labs (menu « Copier le lien pour le Chat »).

TRANSITION — « Quelques mots sur moi. »`,
  `⏱ 2 min · CLÉ 1 : DIRE QUELQUES MOTS SUR SOI

OBJECTIF — Répondre à la question silencieuse « Qui est le formateur et quelle est son expérience ? »

DIRE — Présentez-vous en 60 à 90 secondes, en reliant votre parcours au sujet : « Je développe depuis 18 ans, et j’utilise Copilot tous les jours depuis ses débuts. Je suis aussi enseignant-chercheur et doctorant en IA, et je forme depuis 8 ans : plus de 250 formations. Aujourd’hui, je vous montre ce que j’utilise vraiment, et ce que l’examen vous demandera. »

À PERSONNALISER — Une anecdote : une suggestion Copilot qui vous a fait gagner une heure… et une autre qui vous en a fait perdre deux.

TRANSITION — « Maintenant, les règles du jeu. »`,
  `⏱ 2 min · CLÉ 2 : INSTALLER LES RÈGLES DU JEU

OBJECTIF — « Je sais ce qu’on attend de moi. » Participation, activités, évaluation.

DIRE — « Participer : interrompez-moi. Aux questions, vous votez à voix haute : A, B, C ou D. » → « Pratiquer : des démos, puis quatre labs, chacun sur son poste, avec un minuteur. Je ne vois pas vos écrans : je vous demanderai régulièrement où vous en êtes. » → « S’évaluer : en fin de journée, un examen blanc de 50 questions. Votre score reste pour vous. » → « Après chaque lab, deux ou trois volontaires partagent leur écran. Pas tout le monde. » → « Et en fin de journée, l’évaluation ib Cegos. »

TRANSITION — « À vous maintenant : je veux savoir qui est en salle. »`,
  `⏱ 10 min (1 min par personne, ajuster selon la taille du groupe) · CLÉ 3 : DÉCOUVRIR QUI EST EN SALLE

OBJECTIF — Connaître les rôles, le niveau Copilot, les attentes et les dates d’examen. « Mes besoins vont être pris en compte. »

ANIMATION — Lancez le minuteur. Appelez chaque personne par son prénom (ordre de la liste des participants) ; micro ouvert, cinq réponses courtes. Pendant ce temps, cliquez la ligne du sondage qui correspond à son usage (1 à 4). Notez dans un document à vous les attentes et les dates d’examen.

LECTURE —
• Majorité 1-2 : prenez votre temps au module 3, montrez chaque raccourci.
• Majorité 3 : accélérez l’inline, approfondissez mode Agent, CLI et personnalisation.
• Des 4 (admins, leads) : appuyez-vous sur eux aux pages politiques, journal d’audit et exclusions (modules 3 et 6).
• Dates d’examen proches : rappelez la fiche de révision (Bonus) et le plan de révision de la clôture.

TRANSITION — « Merci. Voici ce qu’on vise ensemble. »`,
  `⏱ 2 min · CLÉ 4 : DONNER DU SENS AVEC LES OBJECTIFS

OBJECTIF — « Je vois ce que cette formation va m’apporter. » Relier chaque objectif à une situation concrète et aux attentes exprimées.

DIRE — « Six objectifs, un par domaine officiel de l’examen. » Lisez-les en citant une situation, puis reliez aux attentes : « Sarah, vous parliez des tests : c’est le module 5. Marc, la question de votre RSSI sur les données : c’est le module 2. »

TRANSITION — « Et l’examen lui-même, comment se passe-t-il ? »`,
  `⏱ 3 min · CLÉ 4 : LE SENS, CÔTÉ CERTIFICATION

OBJECTIF — Lever les inquiétudes sur l’examen : format, score, langue, validité.

DIRE — « 100 minutes, un score de 700 sur 1 000 pour réussir. » → « Point important : l’examen n’existe pas en français. Si l’anglais vous ralentit, demandez 30 minutes de plus au moment de l’inscription. » → « Il est valable un an, et le renouvellement est gratuit, en ligne. » → « Il porte surtout sur les fonctions disponibles, pas sur les préversions. »

À VÉRIFIER AVANT CHAQUE SESSION — Page de la certification GitHub Copilot sur Microsoft Learn (durée, langues, politique de renouvellement) et guide d’étude (aka.ms/GH300-StudyGuide).

TRANSITION — « Le contenu de l’examen tient en six domaines. »`,
  `⏱ 3 min · CLÉS 4 ET 6

OBJECTIF — Montrer le poids de chaque domaine pour prioriser les révisions.

ANIMATION — Les barres poussent à l’affichage. Cliquez chaque domaine (dans l’ordre du programme : M1 à M6) et lisez une ligne de son panneau.

DIRE — « Le domaine des fonctionnalités pèse 25 à 30 % : c’est le plus gros, on y passe toute la fin de matinée. Les cinq autres pèsent entre 10 et 20 %. Aucun n’est négligeable : à 700 points, on ne peut pas faire l’impasse sur un domaine entier. »

À L’EXAMEN — Le guide d’étude Microsoft liste aussi « GitHub Copilot features » en doublon : ce sont bien six domaines.

TRANSITION — « Avant d’entrer dans le module 1, une petite mise en jambes. »`,
  `⏱ 4 min · CLÉ 5 : LANCER UNE PREMIÈRE ACTIVITÉ

OBJECTIF — Faire parler tout le monde dans les 30 premières minutes. « J’ai déjà quelque chose à apporter au groupe. »

ANIMATION — Pour chaque carte : lisez l’affirmation, faites voter à voix haute (« vrai » ou « faux »), écoutez deux justifications, puis → (beat 1 à 4) retourne la carte. On peut aussi cliquer une carte pour la retourner.

DIRE — → beat 1 « Faux : l’inline et les suggestions de modification sont incluses. Le chat et les agents consomment des crédits. » → beat 2 « Vrai, et c’est un pilier de l’IA responsable : module 1. » → beat 3 « Faux : date de coupure, et parfois des API inventées. On appelle ça une hallucination. » → beat 4 « Vrai : Copilot CLI, on l’installe au lab 2. »

TRANSITION — « Voici le chemin qu’on va parcourir. »`,
  `⏱ 2 min · CLÉ 6 : PRÉSENTER LE PARCOURS

OBJECTIF — « Je vois où nous allons et comment nous allons y arriver. »

DIRE — « Le matin : IA responsable, données, puis le gros module des fonctionnalités avec deux labs. » → « L’après-midi : prompts, puis tests et sécurité, avec deux labs. » → « Les garde-fous, et pour finir l’examen blanc de 50 questions, avec le corrigé commenté. »

TRANSITION — « Dernière étape avant de commencer : vos postes. »`,
  `⏱ 2 min · LES LABS DE LA JOURNÉE

OBJECTIF — Montrer où se placent les labs, avant la mise en route.

DIRE — « Quatre labs aujourd’hui, tous individuels, chacun sur votre poste. Chaque lab suit le module qui le prépare. » → « Le guide des labs vous donne, pour chacun, l’objectif, les étapes et des indices. Je mets le lien dans le Chat. »

MODE GODEPLOY — La page devient la carte des 11 labs GoDeploy. DIRE — « GoDeploy propose 11 labs officiels. On en fait cinq pendant la journée : le lab 3 regroupe les deux parties des fonctions avancées. Trois sont en bonus si vous avancez vite : Spaces et MCP après le lab 2, la revue de code au lab 4. Les trois derniers sont pour après la journée : l’agent cloud demande Copilot Pro, et les labs JavaScript et Python reprennent les bases sur d’autres langages. » Précisez la durée de validité des codes GoDeploy.

TRANSITION — « Vérifions maintenant que votre poste est prêt. »`,
  `⏱ 5 min · MISE EN ROUTE

MODE GODEPLOY — Connectez-vous avec votre code formateur (instructor) pour suivre la progression. Envoyez à chaque participant SON code (students) en message privé, jamais dans le Chat général. Chacun a besoin d’un compte GitHub personnel : les labs GitHub Skills créent un dépôt public depuis un modèle et valident chaque étape par un workflow. Compte d’entreprise dont l’administrateur bloque Spaces, MCP ou l’agent cloud : passer sur un compte personnel avec Copilot Free.

OBJECTIF — Que chaque poste soit prêt pour le lab 1. Les blocages se règlent maintenant, pas à 11 h.

ANIMATION — Lancez le minuteur. Collez dans le Chat : le lien du bouton Labs (dépôt zip + guide) et l’URL github.com/settings/copilot. Pendant le minuteur, demandez l’étape atteinte (« Répondez par le numéro ») et cliquez une ligne du sondage par réponse. Un participant bloqué → partage d’écran 2 minutes, pendant que les autres lisent la page 1 du guide des labs.

PIÈGES FRÉQUENTS — Compte GitHub d’entreprise sans siège Copilot (passer sur un compte personnel avec Copilot Free) ; proxy d’entreprise (réglage http.proxy de VS Code) ; Node.js trop ancien (télécharger la version LTS).

TRANSITION — « Tout le monde est prêt ? Alors, module 1 : utiliser Copilot de façon responsable. »`,
];
// @@NOTES-END
