// ═══ Module 6 · Tests utilisateurs (11:00–12:30) ════════════════════════════

const M6_Section: Page = () => (
  <Section n={6} title="Tests utilisateurs" sub="Observer de vraies personnes utiliser votre interface : la méthode la plus rentable pour trouver ce qui ne va pas." dur="1 h 30">
    <SecItem n={1}>Pourquoi tester, et avec combien de personnes</SecItem>
    <SecItem n={2}>Les méthodes, et quand les utiliser</SecItem>
    <SecItem n={3}>Préparer et animer un test, même à distance</SecItem>
    <SecItem n={4}>Analyser les retours et itérer</SecItem>
  </Section>
);

const M6_NotYou: Page = () => (
  <Frame mod={6}>
    <Title>Vous n’êtes pas votre utilisateur</Title>
    <Lede>Vous connaissez le code, les règles métier, le vocabulaire interne. Impossible de « désapprendre » pour voir l’écran avec des yeux neufs.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="blue" icon="brain" title="La malédiction du savoir" style={{ height: 330, ...dl(100) }}>
        Ce qui est évident pour vous (« Annexe Jaurès », « prolonger ») ne l’est pas pour quelqu’un qui découvre l’appli.
      </Card>
      <Card cls={A.in} tone="violet" icon="users" title="Le faux consensus" style={{ height: 330, ...dl(220) }}>
        On croit que les autres pensent et agissent comme nous. Claire, 67 ans, n’utilise pas son téléphone comme vous.
      </Card>
      <Card cls={A.in} tone="rasp" icon="eye" title="Ce qu’on dit ≠ ce qu’on fait" style={{ height: 330, ...dl(340) }}>
        Demandez « Est-ce clair ? » : on vous dira oui. Observez : la personne hésite dix secondes. On observe.
      </Card>
    </div>
    <Quote cls={A.in} style={{ position: 'absolute', left: 120, top: 720, width: 1600, ...dl(550) }} by="Le principe de tout le module">
      Pour savoir si une interface marche, on ne demande pas : on regarde.
    </Quote>
  </Frame>
);

// ─── Methods matrix ─────────────────────────────────────────────────────────
const Meth = ({ x, y, t, focus = false, d }: { x: number; y: number; t: string; focus?: boolean; d: number }) => (
  <div className={cx(A.pop, focus ? b.hi(1) : undefined)} style={{ position: 'absolute', left: x, top: y, padding: '10px 18px', borderRadius: 99, background: focus ? C.rasp : '#fff', color: focus ? '#fff' : C.ink, boxShadow: SHADOW_SM, fontSize: 21, fontWeight: 600, whiteSpace: 'nowrap', ...dl(d) }}>
    {t}
  </div>
);

const M6_Methods: Page = () => (
  <Frame mod={6} beats={1}>
    <Title>Panorama des méthodes</Title>
    <div className={A.in} style={{ position: 'absolute', left: 260, top: 220, width: 1100, height: 680, borderRadius: 'var(--osd-radius)', background: C.card, boxShadow: SHADOW, ...dl(100) }}>
      <div style={{ position: 'absolute', left: 550, top: 20, bottom: 20, width: 2, background: C.rule }} />
      <div style={{ position: 'absolute', top: 340, left: 20, right: 20, height: 2, background: C.rule }} />
    </div>
    <div style={{ position: 'absolute', left: 120, top: 250, width: 120, fontFamily: display, fontWeight: 800, fontSize: 20, color: modFg(6), textAlign: 'right' }}>CE QU’ILS DISENT</div>
    <div style={{ position: 'absolute', left: 120, top: 800, width: 120, fontFamily: display, fontWeight: 800, fontSize: 20, color: modFg(6), textAlign: 'right' }}>CE QU’ILS FONT</div>
    <div style={{ position: 'absolute', left: 280, top: 912, fontFamily: display, fontWeight: 800, fontSize: 20, color: modFg(6) }}>QUALITATIF · pourquoi ?</div>
    <div style={{ position: 'absolute', left: 1080, top: 912, fontFamily: display, fontWeight: 800, fontSize: 20, color: modFg(6) }}>QUANTITATIF · combien ?</div>
    <Meth x={320} y={270} t="Entretiens" d={300} />
    <Meth x={460} y={400} t="Tri de cartes" d={400} />
    <Meth x={950} y={270} t="Questionnaires, SUS" d={500} />
    <Meth x={340} y={640} t="Test modéré à voix haute" focus d={600} />
    <Meth x={620} y={760} t="Test non modéré" d={700} />
    <Meth x={880} y={600} t="Premier clic · 5 secondes" d={800} />
    <Meth x={1050} y={720} t="Test A/B" d={900} />
    <Meth x={980} y={820} t="Statistiques d’usage" d={1000} />
    <div className={b.on(1)} style={{ position: 'absolute', left: 1420, top: 220, width: 380, boxSizing: 'border-box', background: T.rasp.bg, borderRadius: 'var(--osd-radius)', boxShadow: `inset 0 0 0 2.5px ${C.rasp}`, padding: '26px 28px' }}>
      <Eyebrow>Notre méthode</Eyebrow>
      <div style={{ marginTop: 12, fontFamily: display, fontWeight: 800, fontSize: 30, lineHeight: 1.15, color: C.ink }}>Le test modéré à voix haute</div>
      <div style={{ marginTop: 12, fontSize: 22, lineHeight: 1.45, color: C.soft }}>Une personne réalise des tâches et pense tout haut ; vous observez. Peu coûteux, très riche, faisable à distance.</div>
    </div>
  </Frame>
);

const M6_WhenWhat: Page = () => (
  <Frame mod={6} beats={5}>
    <Title>Quelle méthode pour quelle question ?</Title>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 220, width: 1680, ...dl(100) }}
      cols="1.2fr 1fr 0.9fr"
      size={23}
      hi={1}
      head={['Votre question', 'La méthode', 'Combien de personnes']}
      rows={[
        ['Le parcours de réservation est-il compréhensible ?', 'Test modéré à voix haute', '5 par profil'],
        ['Où clique-t-on d’abord pour prolonger un prêt ?', 'Test du premier clic', '20 à 50'],
        ['Les rubriques du menu sont-elles bien nommées ?', 'Tri de cartes, test d’arborescence', '15 à 30'],
        ['Quelle version du bouton fait réserver le plus ?', 'Test A/B en production', 'Des centaines, voire plus'],
        ['Les lecteurs sont-ils satisfaits de l’appli ?', 'Questionnaire SUS', '20 et plus'],
      ]}
    />
    <Callout cls={A.fade} title="Règle simple" tone="yellow" size={23} style={{ position: 'absolute', left: 120, top: 800, width: 1680, ...dl(400) }}>
      Le qualitatif dit <strong>pourquoi</strong> ça coince ; le quantitatif dit <strong>combien</strong>. On commence presque toujours par le pourquoi.
    </Callout>
  </Frame>
);

// ─── Five users (interactive curve) ─────────────────────────────────────────
const FiveUsers = () => {
  const [lp, setLp] = useState(31);
  const [n, setN] = useState(5);
  const L = lp / 100;
  const f = (k: number) => 1 - (1 - L) ** k;
  const X = (k: number) => 80 + (k / 15) * 860;
  const Y = (v: number) => 460 - v * 400;
  const pts = Array.from({ length: 16 }, (_, k) => `${X(k)},${Y(f(k))}`).join(' ');
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 1000, height: 540, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW }}>
        <svg width={1000} height={540} viewBox="0 0 1000 540">
          {[0, 0.25, 0.5, 0.75, 1].map((v) => (
            <g key={v}>
              <line x1={80} x2={940} y1={Y(v)} y2={Y(v)} stroke={C.rule} strokeWidth={1.5} />
              <text x={66} y={Y(v) + 6} textAnchor="end" style={{ fontFamily: mono, fontSize: 16, fill: C.muted }}>
                {v * 100} %
              </text>
            </g>
          ))}
          {[0, 5, 10, 15].map((k) => (
            <text key={k} x={X(k)} y={500} textAnchor="middle" style={{ fontFamily: mono, fontSize: 16, fill: C.muted }}>
              {k}
            </text>
          ))}
          <text x={510} y={530} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-body)', fontSize: 18, fill: C.muted }}>
            nombre de testeurs
          </text>
          <polyline points={pts} fill="none" stroke={modC(6)} strokeWidth={6} strokeLinejoin="round" />
          <line x1={X(n)} x2={X(n)} y1={Y(0)} y2={Y(f(n))} stroke={C.rasp} strokeWidth={3} strokeDasharray="6 6" />
          <circle cx={X(n)} cy={Y(f(n))} r={12} fill={C.rasp} />
        </svg>
      </div>
      <div style={{ position: 'absolute', left: 1180, top: 290, width: 620, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 92, lineHeight: 1, color: C.rasp }}>{Math.round(f(n) * 100)} %</div>
        <div style={{ fontSize: 24, color: C.soft }}>
          des problèmes trouvés avec <strong>{n}</strong> testeur{n > 1 ? 's' : ''}
        </div>
        <div>
          <Eyebrow c={modFg(6)}>Testeurs · {n}</Eyebrow>
          <div style={{ marginTop: 10 }}>
            <Range value={n} onChange={setN} min={1} max={15} w={600} tone="teal" />
          </div>
        </div>
        <div>
          <Eyebrow c={modFg(6)}>Chaque testeur voit {lp} % des problèmes</Eyebrow>
          <div style={{ marginTop: 10 }}>
            <Range value={lp} onChange={setLp} min={10} max={50} w={600} tone="teal" />
          </div>
        </div>
      </div>
    </>
  );
};

const M6_Five: Page = () => (
  <Frame mod={6} kind="demo">
    <Title>Combien de testeurs ? Cinq, puis on recommence</Title>
    <Lede>Nielsen et Landauer (1993) : chaque nouveau testeur révèle surtout des problèmes déjà vus. La courbe s’aplatit vite.</Lede>
    <FiveUsers />
    <Callout cls={A.fade} title="Mieux vaut 3 × 5 que 1 × 15" tone="yellow" size={22} style={{ position: 'absolute', left: 120, top: 860, width: 1680, padding: '12px 24px', ...dl(400) }}>
      Cinq personnes <strong>par profil</strong> ; on corrige, puis on reteste. Le chiffre vaut pour le test qualitatif, pas pour les statistiques.
    </Callout>
  </Frame>
);

// ─── Test plan ──────────────────────────────────────────────────────────────
const M6_Plan: Page = () => (
  <Frame mod={6}>
    <Title>Préparer : le plan de test sur une page</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      {(
        [
          ['target', 'Objectifs', 'Les 2 ou 3 questions auxquelles le test doit répondre.'],
          ['users', 'Participants', 'Qui ? Combien ? Comment les recruter ? (pas vos collègues de l’équipe)'],
          ['list', 'Scénarios', '3 à 5 tâches réalistes, formulées sans donner la solution.'],
          ['gauge', 'Mesures', 'Réussite, temps, erreurs, citations, une note de facilité.'],
          ['monitor', 'Matériel', 'Lien du prototype, outil de visio, grille d’observation, enregistrement.'],
          ['shield', 'Consentement', 'Accord écrit pour l’enregistrement ; données personnelles minimales (RGPD).'],
        ] as [IconName, string, string][]
      ).map(([ic, t, s], i) => (
        <Card key={t} cls={A.in} tone={i % 2 ? 'teal' : 'blue'} icon={ic} title={t} style={{ height: 250, ...dl(100 + i * 100) }}>
          {s}
        </Card>
      ))}
    </div>
    <Callout cls={A.fade} title="Durée d’une séance" tone="yellow" icon="clock" size={23} style={{ position: 'absolute', left: 120, top: 830, width: 1680, ...dl(800) }}>
      30 à 45 minutes : accueil, questions de contexte, 3 à 5 tâches, questions finales, remerciements.
    </Callout>
  </Frame>
);

// ─── Writing tasks ──────────────────────────────────────────────────────────
const TaskFront = ({ children }: { children: ReactNode }) => (
  <>
    <Eyebrow c={T.coral.fg}>Consigne à éviter</Eyebrow>
    <div style={{ marginTop: 14, fontFamily: display, fontWeight: 700, fontSize: 29, lineHeight: 1.25, color: C.ink }}>« {children} »</div>
    <div style={{ marginTop: 16, fontSize: 21, color: C.muted }}>Qu’est-ce qui ne va pas ?</div>
  </>
);
const TaskBack = ({ why, children }: { why: string; children: ReactNode }) => (
  <>
    <Eyebrow c={T.green.fg}>{why}</Eyebrow>
    <div style={{ marginTop: 12, fontSize: 23, lineHeight: 1.45, color: C.ink }}>« {children} »</div>
  </>
);

const M6_Tasks: Page = () => (
  <Frame mod={6} kind="exercice">
    <Title>Exercice · Réécrire une consigne de test</Title>
    <Lede>Trois consignes maladroites. Dites ce qui cloche, proposez mieux, puis je retourne.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, display: 'grid', gridTemplateColumns: 'repeat(3, 536px)', gap: 36 }}>
      <FlipCard cls={A.in} w={536} h={500} tone="coral" front={<TaskFront>Cliquez sur “Réserver ce livre”.</TaskFront>} back={<TaskBack why="Elle donne la solution">Vous voulez lire L’Étranger ce week-end. Faites en sorte de pouvoir le récupérer près de chez vous.</TaskBack>} />
      <FlipCard cls={A.in} style={dl(120)} w={536} h={500} tone="coral" front={<TaskFront>Trouvez la rubrique “Mes prêts” et utilisez la fonction de prolongation.</TaskFront>} back={<TaskBack why="Elle emploie le vocabulaire de l’appli">Votre livre est à rendre jeudi, mais vous ne l’avez pas fini. Voyez ce que vous pouvez faire.</TaskBack>} />
      <FlipCard cls={A.in} style={dl(240)} w={536} h={500} tone="coral" front={<TaskFront>Est-ce que vous aimez cette page d’accueil ?</TaskFront>} back={<TaskBack why="C’est une opinion, pas une tâche">Vous ouvrez l’appli pour la première fois. Que pouvez-vous y faire ? (puis on observe)</TaskBack>} />
    </div>
  </Frame>
);

// ─── Think-aloud & moderator posture ────────────────────────────────────────
const M6_ThinkAloud: Page = () => (
  <Frame mod={6} beats={2}>
    <Title>Animer : la voix haute et la posture du modérateur</Title>
    <Lede>« Dites tout ce qui vous passe par la tête : ce que vous cherchez, ce qui vous étonne. C’est l’appli qu’on teste, pas vous. »</Lede>
    <div className={b.on(1)} style={{ position: 'absolute', left: 120, top: 310, width: 820, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${C.green}`, padding: '28px 32px' }}>
      <Eyebrow c={T.green.fg}>À faire</Eyebrow>
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Bullet size={23} tone="green">Rassurer : on teste l’interface, pas la personne</Bullet>
        <Bullet size={23} tone="green">Se taire, et supporter les silences</Bullet>
        <Bullet size={23} tone="green">Relancer neutre : « Qu’attendez-vous ici ? »</Bullet>
        <Bullet size={23} tone="green">Renvoyer les questions : « À votre avis ? »</Bullet>
        <Bullet size={23} tone="green">Noter les faits et les citations exactes</Bullet>
      </div>
    </div>
    <div className={b.on(2)} style={{ position: 'absolute', left: 980, top: 310, width: 820, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${C.coral}`, padding: '28px 32px' }}>
      <Eyebrow c={T.coral.fg}>À éviter</Eyebrow>
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Bullet size={23} tone="coral">Aider, montrer, expliquer l’écran</Bullet>
        <Bullet size={23} tone="coral">Défendre votre design (« en fait, il suffit de… »)</Bullet>
        <Bullet size={23} tone="coral">Les questions orientées : « C’est clair, non ? »</Bullet>
        <Bullet size={23} tone="coral">Demander ce qu’il faudrait faire à la place</Bullet>
        <Bullet size={23} tone="coral">Être plusieurs observateurs visibles</Bullet>
      </div>
    </div>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 820, ...dl(400) }}>
      Si la personne est bloquée plus de 2 minutes : notez l’échec, puis aidez-la à passer à la tâche suivante.
    </Hint>
  </Frame>
);

// ─── Remote testing ─────────────────────────────────────────────────────────
const M6_Remote: Page = () => (
  <Frame mod={6}>
    <Title>Tester à distance</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 32 }}>
      <div className={A.in} style={{ height: 520, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${modC(6)}`, padding: '28px 32px', ...dl(100) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <AppTile id="teams" size={50} />
          <AppTile id="zoom" size={50} />
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 30, color: C.ink }}>Modéré, en visio</div>
        </div>
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Bullet size={22} tone="teal">Le participant ouvre le lien du prototype et partage son écran</Bullet>
          <Bullet size={22} tone="teal">Vous animez, un collègue prend des notes, caméra coupée</Bullet>
          <Bullet size={22} tone="teal">Enregistrement avec l’accord écrit du participant</Bullet>
          <Bullet size={22} tone="teal">Sur téléphone : appli Figma, ou partage d’écran mobile</Bullet>
        </div>
        <Tag tone="teal" size={20} style={{ marginTop: 22 }}>
          Riche · on peut relancer · 30 à 45 min
        </Tag>
      </div>
      <div className={A.in} style={{ height: 520, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${C.violet}`, padding: '28px 32px', ...dl(250) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <AppTile id="maze" size={50} />
          <AppTile id="lyssna" size={50} />
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 30, color: C.ink }}>Non modéré, en ligne</div>
        </div>
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Bullet size={22} tone="violet">Une plateforme envoie les tâches et enregistre les parcours</Bullet>
          <Bullet size={22} tone="violet">Taux de réussite, chemins, clics : calculés automatiquement</Bullet>
          <Bullet size={22} tone="violet">Importe directement un prototype Figma</Bullet>
          <Bullet size={22} tone="violet">Panels de testeurs payants, offres gratuites limitées</Bullet>
        </div>
        <Tag tone="violet" size={20} style={{ marginTop: 22 }}>
          Rapide · plus de monde · pas de relance
        </Tag>
      </div>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 790, ...dl(500) }}>
      Outils cités à titre d’exemple, offres vérifiées en novembre 2026 : revérifiez avant chaque session.
    </Verified>
  </Frame>
);

// ─── Live demo with a volunteer ─────────────────────────────────────────────
const M6_DemoLive: Page = () => (
  <Frame mod={6} kind="demo">
    <Title>Démo en direct : un test modéré, avec un volontaire</Title>
    <Lede>Le volontaire découvre le prototype et pense à voix haute. Les autres observent et notent pour eux.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 300, width: 760, boxSizing: 'border-box', background: G.rasp, color: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '28px 32px', ...dl(100) }}>
      <Eyebrow c="#fff">La tâche</Eyebrow>
      <div style={{ marginTop: 12, fontFamily: display, fontWeight: 700, fontSize: 30, lineHeight: 1.3 }}>
        « Vous voulez lire L’Étranger d’Albert Camus ce week-end. Faites en sorte de pouvoir le récupérer à l’annexe la plus proche de chez vous. »
      </div>
    </div>
    <Timer id="m6-demo-test" minutes={6} label="Test en direct" compact cls={A.in} style={{ position: 'absolute', left: 120, top: 620, width: 760, ...dl(250) }} />
    <div className={A.right} style={{ position: 'absolute', left: 960, top: 300, width: 840, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 28px', ...dl(300) }}>
      <Eyebrow c={modFg(6)}>Votre grille d’observation (document personnel)</Eyebrow>
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', border: `1.5px solid ${C.rule}`, borderRadius: 12, overflow: 'hidden' }}>
        {['Ce que je vois', 'Ce qu’il dit', 'Ce que j’en pense'].map((h) => (
          <div key={h} style={{ padding: '12px 14px', background: C.panel, fontWeight: 700, fontSize: 20, color: C.ink }}>
            {h}
          </div>
        ))}
        {[
          ['Hésite 8 s sur l’accueil', '« Je cherche où taper… »', 'Champ de recherche peu visible ?'],
          ['Touche « Annexe Jaurès »', '« C’est où, ça ? »', 'Il manque l’adresse ou la distance'],
          ['', '', ''],
        ].map((r, i) => (
          <Fragment key={i}>
            {r.map((c, j) => (
              <div key={j} style={{ padding: '12px 14px', minHeight: 58, borderTop: `1.5px solid ${C.rule}`, fontSize: 19, lineHeight: 1.35, color: i < 2 ? C.soft : C.faint, fontStyle: i < 2 ? 'italic' : 'normal' }}>
                {c}
              </div>
            ))}
          </Fragment>
        ))}
      </div>
      <div style={{ marginTop: 12, fontSize: 19, color: C.muted }}>Exemples en italique ; séparez toujours le fait de l’interprétation.</div>
    </div>
  </Frame>
);

// ─── Metrics ────────────────────────────────────────────────────────────────
// Test results simulator: click an outcome to change it, switch v1 / v2;
// the metrics, with their confidence interval, are recomputed live.
type Outcome = 'ok' | 'help' | 'fail';
type MRow = { who: string; o: Outcome; t: number; e: number; seq: number };
type MVer = 'v1' | 'v2';
const M_DATA: Record<MVer, MRow[]> = {
  v1: [
    { who: 'Claire, 67 ans', o: 'help', t: 160, e: 3, seq: 3 },
    { who: 'Yanis, 24 ans', o: 'ok', t: 38, e: 0, seq: 6 },
    { who: 'Mounir, 41 ans', o: 'ok', t: 90, e: 1, seq: 5 },
    { who: 'Sophie, 35 ans', o: 'ok', t: 120, e: 2, seq: 3 },
    { who: 'Lucien, 72 ans', o: 'fail', t: 180, e: 4, seq: 2 },
  ],
  v2: [
    { who: 'Claire, 67 ans', o: 'ok', t: 70, e: 1, seq: 5 },
    { who: 'Yanis, 24 ans', o: 'ok', t: 30, e: 0, seq: 7 },
    { who: 'Mounir, 41 ans', o: 'ok', t: 50, e: 0, seq: 6 },
    { who: 'Sophie, 35 ans', o: 'ok', t: 65, e: 1, seq: 6 },
    { who: 'Lucien, 72 ans', o: 'help', t: 110, e: 2, seq: 4 },
  ],
};
const O_NEXT: Record<Outcome, Outcome> = { ok: 'help', help: 'fail', fail: 'ok' };
const O_LOOK: Record<Outcome, [Tone, string]> = { ok: ['green', '✓ Réussie'], help: ['yellow', '◐ Avec aide'], fail: ['coral', '✗ Échec'] };
const fmt1 = (x: number) => x.toFixed(1).replace('.', ',');
const mmss = (s: number) => (s >= 60 ? `${Math.floor(s / 60)} min ${String(Math.round(s % 60)).padStart(2, '0')}` : `${Math.round(s)} s`);
// Adjusted Wald 95 % interval (Sauro & Lewis), suited to small samples.
const waldCI = (x: number, n: number) => {
  const z = 1.96;
  const p = (x + (z * z) / 2) / (n + z * z);
  const m = z * Math.sqrt((p * (1 - p)) / (n + z * z));
  return [Math.max(0, p - m), Math.min(1, p + m)];
};
const metricsOf = (rows: MRow[]) => {
  const ok = rows.filter((r) => r.o === 'ok');
  return {
    x: ok.length,
    ci: waldCI(ok.length, rows.length),
    time: ok.length ? ok.reduce((a, r) => a + r.t, 0) / ok.length : 0,
    err: rows.reduce((a, r) => a + r.e, 0),
    seq: rows.reduce((a, r) => a + r.seq, 0) / rows.length,
  };
};

const MetricTile = ({ icon, title, value, sub, tone, children }: { icon: IconName; title: string; value: ReactNode; sub: ReactNode; tone: Tone; children?: ReactNode }) => (
  <div style={{ height: 196, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 6px 0 ${STRONG[tone]}`, padding: '18px 22px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <Icon name={icon} size={24} color={T[tone].fg} />
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 19, color: C.ink }}>{title}</span>
    </div>
    <div style={{ marginTop: 6, fontFamily: display, fontWeight: 800, fontSize: 44, color: T[tone].fg, transition: 'color 300ms' }}>{value}</div>
    <div style={{ fontSize: 16, lineHeight: 1.35, color: C.soft }}>{sub}</div>
    {children}
  </div>
);

const MetricsLab = () => {
  const [ver, setVer] = useState<MVer>('v1');
  const [rows, setRows] = useState<Record<MVer, MRow[]>>(M_DATA);
  const cur = rows[ver];
  const m = metricsOf(cur);
  const base = metricsOf(rows.v1);
  const flip = (i: number) => setRows((r) => ({ ...r, [ver]: r[ver].map((row, j) => (j === i ? { ...row, o: O_NEXT[row.o] } : row)) }));
  const pct = (v: number) => `${Math.round(v * 100)} %`;
  const delta = (a: number, b: number, better: 'up' | 'down', f: (n: number) => string) => {
    if (ver === 'v1' || Math.abs(a - b) < 0.01) return null;
    const good = better === 'up' ? a > b : a < b;
    return <span style={{ marginLeft: 10, fontSize: 18, fontWeight: 700, color: good ? T.green.fg : T.coral.fg }}>{`${a > b ? '▲' : '▼'} ${f(Math.abs(a - b))}`}</span>;
  };
  const verdict: [Tone, string] =
    m.x <= 2 ? ['coral', 'Moins de la moitié réussit seule : un problème bloquant. Les observations diront lequel.'] : m.x <= 3 ? ['yellow', `${m.x} sur 5 : un problème majeur à corriger avant de livrer.`] : ['green', `${m.x} sur 5 sans aide : bon signe… mais l’intervalle reste large avec 5 personnes.`];
  return (
    <>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, display: 'flex', alignItems: 'center', gap: 22, ...dl(50) }}>
        <Seg
          options={[
            ['v1', 'Prototype v1'],
            ['v2', 'Prototype v2 (après corrections)'],
          ]}
          value={ver}
          onChange={setVer}
          tone="teal"
          size={19}
        />
        <Btn ghost icon="reset" tone="teal" size={16} onClick={() => setRows(M_DATA)}>
          Données d’origine
        </Btn>
      </div>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 336, width: 960, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, overflow: 'hidden', ...dl(100) }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1.2fr 0.8fr 0.7fr 0.8fr', background: modC(6), color: '#fff', fontWeight: 700, fontSize: 18 }}>
          {['Testeur', 'Tâche 1 · réserver', 'Temps', 'Erreurs', 'Facilité /7'].map((h) => (
            <div key={h} style={{ padding: '11px 18px' }}>
              {h}
            </div>
          ))}
        </div>
        {cur.map((r, i) => {
          const [tone, lab] = O_LOOK[r.o];
          return (
            <div key={r.who} style={{ display: 'grid', gridTemplateColumns: '1.3fr 1.2fr 0.8fr 0.7fr 0.8fr', alignItems: 'center', fontSize: 19, borderTop: i ? `1px solid ${C.rule}` : 'none', background: i % 2 ? '#FAFBFC' : '#fff' }}>
              <div style={{ padding: '12px 18px', fontWeight: 600, color: C.ink }}>{r.who}</div>
              <div style={{ padding: '8px 14px' }}>
                <button
                  type="button"
                  data-osd-interactive
                  onClick={(e) => {
                    e.stopPropagation();
                    e.currentTarget.blur();
                    flip(i);
                  }}
                  style={{ cursor: 'pointer', border: 'none', borderRadius: 10, padding: '7px 14px', fontFamily: body, fontWeight: 700, fontSize: 17, background: T[tone].bg, color: T[tone].fg, boxShadow: `inset 0 0 0 1.5px ${T[tone].bd}` }}
                >
                  {lab}
                </button>
              </div>
              <div style={{ padding: '12px 18px', fontFamily: mono, fontSize: 17, color: r.o === 'ok' ? C.ink : C.faint }}>{mmss(r.t)}</div>
              <div style={{ padding: '12px 18px', fontFamily: mono, fontSize: 17, color: C.ink }}>{r.e}</div>
              <div style={{ padding: '12px 18px' }}>
                <span style={{ display: 'inline-block', width: r.seq * 14, height: 12, borderRadius: 6, background: r.seq >= 5 ? C.green : r.seq >= 4 ? C.yellow : C.coral, marginRight: 8, verticalAlign: 'middle', transition: `width 400ms ${EASE}` }} />
                <span style={{ fontFamily: mono, fontSize: 17 }}>{r.seq}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div key={verdict[1]} className={A.fade} style={{ position: 'absolute', left: 120, top: 690, width: 960, boxSizing: 'border-box', padding: '16px 22px', borderRadius: 16, background: T[verdict[0]].bg, boxShadow: `inset 0 0 0 2px ${T[verdict[0]].bd}`, fontSize: 21, lineHeight: 1.4, color: C.ink }}>
        <strong style={{ color: T[verdict[0]].fg }}>Lecture · </strong>
        {verdict[1]}
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1120, top: 262, width: 680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, ...dl(200) }}>
        <MetricTile icon="checkCircle" title="Taux de réussite" tone={m.x >= 4 ? 'green' : m.x >= 3 ? 'yellow' : 'coral'} value={<>{m.x} / 5{delta(m.x, base.x, 'up', (n) => String(n))}</>} sub={`IC 95 % : ${pct(m.ci[0])} à ${pct(m.ci[1])}`}>
          <div style={{ position: 'relative', marginTop: 8, height: 10, borderRadius: 5, background: C.panel }}>
            <div style={{ position: 'absolute', left: `${m.ci[0] * 100}%`, width: `${(m.ci[1] - m.ci[0]) * 100}%`, top: 0, bottom: 0, borderRadius: 5, background: mix(C.teal, 55), transition: `all 400ms ${EASE}` }} />
            <div style={{ position: 'absolute', left: `${(m.x / 5) * 100}%`, top: -4, width: 4, height: 18, marginLeft: -2, borderRadius: 2, background: C.ink, transition: `left 400ms ${EASE}` }} />
          </div>
        </MetricTile>
        <MetricTile icon="clock" title="Temps moyen" tone="teal" value={<>{m.x ? mmss(m.time) : '—'}{m.x > 0 && base.x > 0 ? delta(m.time, base.time, 'down', (n) => mmss(n)) : null}</>} sub="des tâches réussies sans aide" />
        <MetricTile icon="alert" title="Erreurs" tone="teal" value={<>{m.err}{delta(m.err, base.err, 'down', (n) => String(n))}</>} sub="retours en arrière, clics inutiles (total)" />
        <MetricTile icon="star" title="Facilité perçue" tone={m.seq >= 5 ? 'green' : 'yellow'} value={<>{fmt1(m.seq)} / 7{delta(m.seq, base.seq, 'up', fmt1)}</>} sub="question unique après la tâche (SEQ)" />
      </div>
      <div className={A.fade} style={{ position: 'absolute', left: 1120, top: 700, width: 680, fontSize: 18, lineHeight: 1.45, color: C.soft, ...dl(500) }}>
        <strong style={{ color: C.ink }}>Pourquoi l’intervalle ?</strong> Avec 5 personnes, « 4 sur 5 » peut cacher un vrai taux de 36 % à 98 %. Les chiffres montrent une tendance ; les observations expliquent. En fin de test, le questionnaire SUS donne un score sur 100 (moyenne observée ≈ 68).
      </div>
    </>
  );
};

const M6_Metrics: Page = () => (
  <Frame mod={6}>
    <Title>Mesurer : quelques chiffres simples</Title>
    <Lede>Les résultats des cinq testeurs de Bouquin : cliquez un résultat pour le changer, comparez v1 et v2.</Lede>
    <MetricsLab />
  </Frame>
);

// ─── Analysing ──────────────────────────────────────────────────────────────
const M6_Analyse: Page = () => (
  <Frame mod={6} beats={3}>
    <Title>Analyser : des observations aux problèmes</Title>
    <Lede>On regroupe les observations semblables, on compte combien de testeurs les ont rencontrées, on qualifie la gravité.</Lede>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 300, width: 1680, ...dl(100) }}
      cols="1.3fr 1.3fr 110px 200px 1.2fr"
      size={21}
      hi={1}
      head={['Observations', 'Problème', 'Qui', 'Gravité', 'Piste']}
      rows={[
        ['Claire et Lucien ne voient pas la recherche ; Mounir tape dans le titre', 'Le champ de recherche ne ressemble pas à un champ', '3 / 5', <Tag key="a" tone="coral" size={18}>3 · majeur</Tag>, 'Bordure visible, loupe, libellé « Rechercher un livre »'],
        ['« C’est où, Jaurès ? » (×4)', 'Le nom de l’annexe ne suffit pas à choisir', '4 / 5', <Tag key="b" tone="coral" size={18}>3 · majeur</Tag>, 'Adresse, distance, horaires sous chaque lieu'],
        ['Yanis cherche un filtre « en rayon maintenant »', 'Le filtre « Disponible » n’est pas compris', '2 / 5', <Tag key="c" tone="yellow" size={18}>2 · mineur</Tag>, 'Renommer : « Disponible maintenant »'],
      ]}
    />
    <Callout cls={A.fade} title="Faits d’abord" tone="yellow" size={23} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(400) }}>
      Gardez les citations exactes : « C’est où, Jaurès ? » convainc mieux une équipe que « problème de compréhension du lieu ».
    </Callout>
  </Frame>
);

// ─── Severity & prioritisation ──────────────────────────────────────────────
const M6_Severity: Page = () => (
  <Frame mod={6} kind="exercice">
    <Title>Prioriser : gravité, puis impact et effort</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 220, width: 460, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '22px 26px', ...dl(100) }}>
      <Eyebrow c={modFg(6)}>Gravité (échelle de Nielsen)</Eyebrow>
      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {(
          [
            [0, 'grey', 'Pas un problème'],
            [1, 'grey', 'Cosmétique'],
            [2, 'yellow', 'Mineur'],
            [3, 'coral', 'Majeur'],
            [4, 'rasp', 'Bloquant'],
          ] as [number, Tone, string][]
        ).map(([n, tone, t]) => (
          <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, color: C.ink }}>
            <Num n={n} tone={tone} size={38} /> {t}
          </div>
        ))}
      </div>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 640, top: 220, width: 1160, height: 720, ...dl(200) }}>
      {[
        ['Gains rapides', 'fort impact · peu d’effort', 0, 0, 'green'],
        ['Grands chantiers', 'fort impact · gros effort', 1, 0, 'blue'],
        ['Petits plus', 'faible impact · peu d’effort', 0, 1, 'yellow'],
        ['À oublier', 'faible impact · gros effort', 1, 1, 'grey'],
      ].map(([t, s, cxx, cy, tone]) => (
        <div key={t as string} style={{ position: 'absolute', left: (cxx as number) * 585, top: (cy as number) * 365, width: 575, height: 355, boxSizing: 'border-box', borderRadius: 18, background: T[tone as Tone].bg, padding: '16px 20px' }}>
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 23, color: T[tone as Tone].fg }}>{t as string}</div>
          <div style={{ fontSize: 17, color: C.soft }}>{s as string}</div>
        </div>
      ))}
    </div>
    {[
      'Adresse et distance sous chaque lieu',
      'Champ de recherche plus visible',
      'Recherche tolérante aux fautes',
      'Renommer le filtre « Disponible »',
      'Couvertures plus grandes',
      'Notification SMS paramétrable',
    ].map((t, i) => (
      <Drag key={t} x={120} y={560 + i * 64} w={460} tone="teal" size={19}>
        {t}
      </Drag>
    ))}
    <Hint cls={A.fade} style={{ position: 'absolute', left: 640, top: 950, ...dl(400) }}>
      Dites-moi où placer chaque correction : je la déplace.
    </Hint>
  </Frame>
);

// ─── Nielsen heuristics ─────────────────────────────────────────────────────
const HEUR: [string, string][] = [
  ['Visibilité de l’état du système', 'Réservation en cours… confirmée'],
  ['Correspondance avec le monde réel', '« Prêt », « retour », pas « transaction »'],
  ['Contrôle et liberté', 'Annuler une réservation, revenir'],
  ['Cohérence et standards', 'Le retour en haut à gauche, partout'],
  ['Prévention des erreurs', 'Pas de bouton « Réserver » si indisponible'],
  ['Reconnaître plutôt que se souvenir', 'Les dernières recherches proposées'],
  ['Flexibilité et efficacité', 'Réserver en un geste depuis la liste'],
  ['Esthétique et minimalisme', 'Pas d’information inutile sur la fiche'],
  ['Comprendre et corriger les erreurs', '« Il manque 3 chiffres à votre carte »'],
  ['Aide et documentation', 'Où est l’annexe ? Un lien vers la carte'],
];

const M6_Heuristics: Page = () => (
  <Frame mod={6}>
    <Title>Sans utilisateur : les 10 heuristiques de Nielsen</Title>
    <Lede>Une revue experte, rapide et gratuite, avant ou entre deux tests. Elle ne remplace pas l’observation.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 18 }}>
      {HEUR.map(([t, ex], i) => (
        <div key={t} className={A.in} style={{ height: 290, boxSizing: 'border-box', background: C.card, borderRadius: 18, boxShadow: SHADOW_SM, padding: '20px 20px', ...dl(80 + i * 70) }}>
          <Num n={i + 1} tone="teal" size={40} />
          <div style={{ marginTop: 12, fontFamily: display, fontWeight: 800, fontSize: 21, lineHeight: 1.2, color: C.ink }}>{t}</div>
          <div style={{ marginTop: 8, fontSize: 18, lineHeight: 1.4, color: C.soft }}>{ex}</div>
        </div>
      ))}
    </div>
  </Frame>
);

// ─── Iterate ────────────────────────────────────────────────────────────────
const M6_Iterate: Page = () => (
  <Frame mod={6} beats={3}>
    <Title>Itérer : une boucle, pas une étape</Title>
    <svg width={760} height={620} viewBox="0 0 760 620" style={{ position: 'absolute', left: 120, top: 250 }}>
      <circle cx={380} cy={310} r={220} fill="none" stroke={mix(modC(6), 30)} strokeWidth={30} />
      <circle cx={380} cy={310} r={220} fill="none" stroke={modC(6)} strokeWidth={8} strokeDasharray="30 22" className={A.spin} />
      {[
        [380, 90, 'Concevoir', 'rasp'],
        [570, 420, 'Tester', 'teal'],
        [190, 420, 'Apprendre', 'violet'],
      ].map(([x, y, t, tone], i) => (
        <g key={t as string} className={b.pop(i + 1)} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <circle cx={x as number} cy={y as number} r={84} fill={STRONG[tone as Tone]} />
          <text x={x as number} y={(y as number) + 9} textAnchor="middle" style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 26, fill: '#fff' }}>
            {t as string}
          </text>
        </g>
      ))}
    </svg>
    <div style={{ position: 'absolute', left: 960, top: 280, width: 840, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <SynthRow n={1} tone="teal" d={200}>
        Corrigez d’abord les problèmes <strong>graves et fréquents</strong>.
      </SynthRow>
      <SynthRow n={2} tone="teal" d={320}>
        <strong>Versionnez</strong> : v1, v2… et un journal des changements (problème → modification).
      </SynthRow>
      <SynthRow n={3} tone="teal" d={440}>
        <strong>Retestez</strong> : une correction peut créer un nouveau problème.
      </SynthRow>
      <SynthRow n={4} tone="teal" d={560}>
        <strong>Arrêtez</strong> quand les tâches clés réussissent sans aide.
      </SynthRow>
    </div>
  </Frame>
);

const M6_Qcm: Page = () => (
  <QcmPage
    mod={6}
    n={6}
    title="Posture du modérateur"
    q="Pendant un test, la participante hésite longuement puis demande : « Je dois cliquer où ? ». Que faites-vous ?"
    explain="Le modérateur n’aide pas : il renvoie la question et note l’hésitation, qui est une donnée précieuse. On n’intervient qu’en cas de blocage prolongé, pour passer à la tâche suivante."
  >
    <Opt why="Piège ! Vous venez d’effacer le problème que le test devait révéler. Notez plutôt l’hésitation.">Vous lui montrez le bouton pour ne pas perdre de temps</Opt>
    <Opt ok why="Oui : on renvoie la question avec neutralité et on note précisément où elle hésite et ce qu’elle cherche.">Vous renvoyez la question : « Où pensez-vous qu’il faudrait cliquer ? »</Opt>
    <Opt why="Piège ! Son hésitation est justement l’information la plus utile du test.">Vous arrêtez : elle n’est pas représentative</Opt>
    <Opt why="Piège ! Expliquer l’écran, c’est tester votre explication, pas l’interface.">Vous lui expliquez l’écran, puis vous recommencez la tâche</Opt>
  </QcmPage>
);

const M6_Synth: Page = () => (
  <SynthPage mod={6} title="Module 6 · Ce qu’il faut retenir" poste={<>Ce mois-ci, observez une personne extérieure à votre projet utiliser une fonction que vous avez livrée. Trente minutes, une tâche, et vous vous taisez.</>}>
    <SynthRow n={1} tone="teal" d={100}>
      On <strong>observe</strong> ce que les gens font ; on ne leur demande pas s’ils aiment.
    </SynthRow>
    <SynthRow n={2} tone="teal" d={220}>
      <strong>5 testeurs par profil</strong>, puis on corrige et on reteste.
    </SynthRow>
    <SynthRow n={3} tone="teal" d={340}>
      Des <strong>scénarios réalistes</strong> qui ne donnent pas la solution.
    </SynthRow>
    <SynthRow n={4} tone="teal" d={460}>
      Analyser : <strong>regrouper, compter, qualifier</strong> la gravité, prioriser.
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M6_Section, M6_NotYou, M6_Methods, M6_WhenWhat, M6_Five, M6_Plan, M6_Tasks, M6_ThinkAloud, M6_Remote, M6_DemoLive, M6_Metrics, M6_Analyse, M6_Severity, M6_Heuristics, M6_Iterate, M6_Qcm, M6_Synth];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 6 (11:00 – 12:30)

OBJECTIF — Annoncer le module : méthodes de test, animation, analyse.

DIRE — « C'est le module le plus rentable de la formation. Observer cinq personnes utiliser votre interface pendant trente minutes vous apprendra plus que des heures de réunion. »

TRANSITION — « Commençons par une évidence qu'on oublie toujours. »`,
  `⏱ 3 min

OBJECTIF — Faire accepter qu'on ne peut pas juger soi-même son interface.

DIRE — Les trois cartes. « La malédiction du savoir : vous ne pouvez plus voir votre écran comme quelqu'un qui le découvre. Le faux consensus : on croit que les autres font comme nous. Et ce qu'on dit n'est pas ce qu'on fait : demandez "C'est clair ?", on vous répondra oui, par politesse. »

QUESTION — « Avez-vous déjà vu quelqu'un utiliser votre appli sans l'aider ? » Écoutez deux réponses.

TRANSITION — « Quelles méthodes existent ? »`,
  `⏱ 4 min

OBJECTIF — Situer les méthodes selon deux axes.

ANIMATION — Les méthodes apparaissent ; → beat 1 met en avant notre méthode.

DIRE — « Deux axes. En hauteur : ce que les gens disent (entretiens, questionnaires) ou ce qu'ils font (tests, statistiques). En largeur : qualitatif, qui répond à "pourquoi", ou quantitatif, qui répond à "combien". »

« Nous allons pratiquer le test modéré à voix haute : en bas à gauche, on observe ce qu'ils font, et on comprend pourquoi. »

TRANSITION — « Comment choisir ? »`,
  `⏱ 3 min

OBJECTIF — Relier chaque question à une méthode.

ANIMATION — Une ligne par clic (→ beat 1 à → beat 5).

DIRE — Commentez les ordres de grandeur : « 5 par profil pour un test qualitatif, des dizaines pour un premier clic ou un tri de cartes, beaucoup plus pour un test A/B, qui se fait en production. »

TRANSITION — « Pourquoi cinq ? »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Expliquer le « 5 utilisateurs » et ses limites.

ANIMATION — Laissez 5 testeurs et 31 % : environ 84-85 %. Montez à 15 : on gagne peu. Descendez à 1 : 31 %. Puis baissez la probabilité à 15 % (un public très hétérogène ou une interface complexe) : à 5 testeurs, on ne trouve plus que 56 % des problèmes.

DIRE — « Jakob Nielsen et Tom Landauer, 1993 : en moyenne, un testeur révèle environ 31 % des problèmes. Les suivants retrouvent surtout les mêmes. Avec 5, on en a vu environ 85 %. D'où la règle : 5 par profil, on corrige, on reteste. Trois tours de 5 valent mieux qu'un tour de 15. »

NUANCE — Valable pour le test qualitatif ; pas pour des statistiques.

TRANSITION — « Préparer un test. »`,
  `⏱ 4 min

OBJECTIF — Donner la structure d'un plan de test d'une page.

DIRE — Les six cartes. Insistez sur : « Les participants : pas vos collègues de l'équipe, ils en savent trop. Des gens qui ressemblent à Claire et Yanis. » Et sur le consentement : « Un enregistrement de visage et de voix, ce sont des données personnelles : accord écrit, conservation limitée. »

LIEN AVEC L'ATELIER 2 — « Vous rédigerez ce plan cet après-midi. »

TRANSITION — « La partie la plus délicate : les consignes. »`,
  `⏱ 5 min · EXERCICE (cartes à retourner)

OBJECTIF — Savoir écrire un scénario de test qui ne donne pas la solution.

ANIMATION — Pour chaque carte : « Qu'est-ce qui ne va pas ? » Écoutez une ou deux réponses (par prénom), demandez une reformulation, puis retournez.

LES TROIS DÉFAUTS — donner la solution ; employer le vocabulaire de l'appli (« Mes prêts », « prolongation ») ; poser une question d'opinion au lieu d'une tâche.

TRANSITION — « Pendant la séance, comment se comporter ? »`,
  `⏱ 4 min

OBJECTIF — Donner la posture du modérateur.

ANIMATION — → beat 1 : à faire ; → beat 2 : à éviter.

DIRE — Lisez la phrase d'accueil du lede : « C'est l'appli qu'on teste, pas vous. » Puis les deux colonnes. « Le plus dur, c'est de se taire. Comptez dans votre tête jusqu'à dix avant de relancer. Et ne défendez jamais votre design : vous êtes là pour apprendre. »

TRANSITION — « Et en distanciel, comme nous ? »`,
  `⏱ 3 min

OBJECTIF — Présenter les deux formes de test à distance.

DIRE — « Modéré : exactement ce que nous faisons en formation. Le participant partage son écran, ouvre le lien du prototype, pense à voix haute. Non modéré : une plateforme déroule les tâches et calcule les résultats ; plus rapide, mais impossible de relancer. »

À VÉRIFIER AVANT CHAQUE SESSION — Les outils cités (Maze, Lyssna) et leurs offres gratuites. Ils importent un prototype Figma.

TRANSITION — « Faisons-le en vrai. »`,
  `⏱ 10 min · DÉMO EN DIRECT (un volontaire)

OBJECTIF — Montrer un test modéré réel ; les autres s'entraînent à observer.

PRÉPARATION — Ayez votre propre prototype Bouquin (ou la démo du module 5, page « Démo · Le prototype de Bouquin ») accessible par un lien. Demandez un volontaire qui n'a pas regardé la démo de près.

ANIMATION —
1. Le volontaire ouvre le lien (collez-le dans le Chat) et partage son écran.
2. Phrase d'accueil ; lisez la tâche à voix haute (elle est à l'écran) ; lancez le minuteur.
3. Modérez : silence, relances neutres, aucune aide.
4. À la fin : « Sur 1 à 7, était-ce facile ? » puis remerciez chaleureusement.

LES AUTRES — Remplissent la grille dans leur document personnel. Puis deux ou trois personnes (par prénom) lisent une observation. Vérifiez qu'elles séparent bien le fait de l'interprétation.

TRANSITION — « Ce qu'on peut mesurer. »`,
  `⏱ 6 min

OBJECTIF — Donner des mesures simples, savoir les lire avec 5 testeurs, et le repère SUS.

DIRE — « Taux de réussite, temps, erreurs, facilité perçue : la question SEQ, "sur 1 à 7, cette tâche était-elle facile ?", après chaque tâche. »

SIMULATION — Le tableau reprend les testeurs de Bouquin (prototype v1).
1. Lisez les quatre tuiles : 3 sur 5 sans aide, facilité 3,8 sur 7.
2. Cliquez le résultat de Lucien (Échec → Réussie) : le taux passe à 4 sur 5, l'intervalle de confiance se déplace… mais reste très large : 36 % à 98 %. « Un testeur de plus ou de moins change tout : avec 5 personnes, c'est une tendance, pas une statistique. »
3. « Prototype v2 » : les flèches comparent avec la v1 (réussite, temps, erreurs, facilité). « Voilà ce qu'on présente après une itération. »
4. « Données d'origine » pour revenir.

REPÈRE — En fin de test, le questionnaire SUS : dix questions standardisées, un score sur 100, moyenne autour de 68 selon les travaux de Jeff Sauro. L'intervalle affiché est un intervalle de Wald ajusté, adapté aux petits échantillons.

TRANSITION — « Après les séances : l'analyse. »`,
  `⏱ 4 min

OBJECTIF — Montrer la chaîne observation → problème → gravité → piste.

ANIMATION — Une ligne par clic (→ beat 1 à → beat 3).

DIRE — « On regroupe les observations semblables, en cartes dans FigJam, dans un tableur ou un document. On formule le problème, on compte combien de testeurs l'ont rencontré, on note la gravité, puis une piste. »

À SOULIGNER — Garder les citations exactes : elles convainquent une équipe.

LIEN ATELIER 2 — « C'est exactement le tableau que vous remplirez cet après-midi. »

TRANSITION — « Comment prioriser ? »`,
  `⏱ 7 min · EXERCICE (matrice)

OBJECTIF — Prioriser des corrections selon la gravité, l'impact et l'effort.

DIRE — L'échelle de gravité de Nielsen (0 à 4). Puis la matrice impact / effort.

ANIMATION — « Dites-moi où placer chaque correction. » Pour chaque étiquette, un participant (par prénom) propose un quadrant, vous la déplacez. Faites discuter l'effort : « Recherche tolérante aux fautes » paraît petit… mais côté code, c'est un vrai chantier. « Vous, développeurs, êtes les mieux placés pour estimer l'effort : c'est votre apport au design. »

PROPOSITION — Gains rapides : adresse et distance, champ plus visible, renommer le filtre. Grands chantiers : recherche tolérante. Petits plus : couvertures plus grandes. À discuter : notification SMS paramétrable.

TRANSITION — « On peut aussi évaluer sans utilisateurs. »`,
  `⏱ 5 min

OBJECTIF — Présenter les 10 heuristiques comme complément au test.

DIRE — « Jakob Nielsen, 1994 : dix principes pour une revue experte. Rapide, gratuite, mais faite par des gens qui connaissent l'interface : elle ne remplace pas l'observation. » Parcourez-les avec l'exemple Bouquin de chaque carte ; arrêtez-vous sur 1 (visibilité de l'état), 5 (prévention des erreurs) et 9 (messages d'erreur utiles), qui concernent directement le code.

TRANSITION — « Et après ? On recommence. »`,
  `⏱ 3 min

OBJECTIF — Installer l'idée d'itération.

ANIMATION — Les trois étapes apparaissent (→ beat 1 à → beat 3).

DIRE — Les quatre règles. « Journal des changements : problème observé → modification. C'est ce que vous ferez à l'atelier 2. Et on s'arrête quand les tâches clés réussissent sans aide, pas quand c'est parfait. »

TRANSITION — « Une question. »`,
  `⏱ 2 min · QCM

RÉPONSE — B : renvoyer la question, noter l'hésitation.

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points. « Cet après-midi, après le module 7, vous mettez tout ça en pratique sur votre prototype. »

TRANSITION — « Bon appétit. À 13 h 30 : comment le design passe dans le code. »`,
];
// @@NOTES-END
