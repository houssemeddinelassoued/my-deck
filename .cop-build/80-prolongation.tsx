// ─── Prolongation · TP 6 · Livraison orchestrée (60 min, après la journée) ──
// Point de départ : le dépôt SalleLibre fini (github.com/houssemeddinelassoued/SalleLibre).
// Énoncé et guide PDF : node .cop-labs/tp6.mjs (sources labs/copilot-avance/tp6/).

const P6_Divider: Page = () => (
  <Section
    n={9}
    eyebrow="PROLONGATION · TP 6"
    big="+1h"
    title={
      <>
        Livrer avec
        <br />
        une équipe d’agents
      </>
    }
    sub="De l’Issue à la revue humaine : des rails CI/CD, trois skills, un pattern d’orchestration au choix, et la dernière décision pour vous."
    dur="60 min · après la journée · TP inclus"
    labs={<Tag tone="green" size={19}>TP 6 · livraison orchestrée</Tag>}
  >
    <SecItem n={1}>Les rails : CI/CD et branche protégée</SecItem>
    <SecItem n={2}>L’Issue et ses critères d’acceptation</SecItem>
    <SecItem n={3}>Un livreur, quatre patterns d’orchestration</SecItem>
    <SecItem n={4}>PR, CI et revue Copilot</SecItem>
    <SecItem n={5}>La revue humaine finale et la recette</SecItem>
  </Section>
);
P6_Divider.transition = BLOOM;

// ─── Le parcours ────────────────────────────────────────────────────────────
type P6Who = 'ia' | 'humain' | 'outil';
const P6_STATIONS: { icon: IconName; tone: Tone; title: string; sub: string; who: P6Who; beat: number }[] = [
  { icon: 'ticket', tone: 'grey', title: 'Issue', sub: 'critères testables · skill redaction-issue', who: 'humain', beat: 0 },
  { icon: 'layers', tone: 'teal', title: 'Plan', sub: 'Architecte, ou tests d’abord · ARRÊT 1', who: 'humain', beat: 1 },
  { icon: 'flask', tone: 'pink', title: 'Lots', sub: 'Testeur, Livreur, Auditeur · un commit par lot', who: 'ia', beat: 1 },
  { icon: 'doc', tone: 'blue', title: 'PR', sub: 'Closes #n · skill description-pr', who: 'ia', beat: 2 },
  { icon: 'checkCircle', tone: 'teal', title: 'CI', sub: 'verifier : typecheck, couverture, audit', who: 'outil', beat: 2 },
  { icon: 'eye', tone: 'violet', title: 'Revue Copilot', sub: 'chaque commentaire : appliqué ou refusé', who: 'ia', beat: 2 },
  { icon: 'humanCheck', tone: 'green', title: 'Revue humaine', sub: 'diff des tests d’abord · fusion', who: 'humain', beat: 3 },
  { icon: 'rocket', tone: 'navy', title: 'Recette', sub: 'livrer attend votre approbation', who: 'humain', beat: 3 },
];

const P6Station = ({ i, s }: { i: number; s: (typeof P6_STATIONS)[number] }) => (
  <div
    className={s.beat ? b.pop(s.beat) : A.pop}
    style={{
      position: 'absolute',
      left: 120 + i * 212,
      top: 296,
      width: 190,
      height: 250,
      boxSizing: 'border-box',
      background: C.card,
      borderRadius: 18,
      boxShadow: s.who === 'humain' ? `0 0 0 3px ${C.green}, ${SHADOW}` : SHADOW,
      padding: '14px 14px',
      borderTop: `6px solid ${STRONG[s.tone]}`,
      ...dl(i * 60),
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <IconTile name={s.icon} tone={s.tone} size={44} />
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 18, color: C.faint }}>{i + 1}</span>
    </div>
    <div style={{ marginTop: 10, fontFamily: display, fontWeight: 800, fontSize: 21, color: C.ink, lineHeight: 1.15 }}>{s.title}</div>
    <div style={{ marginTop: 6, fontSize: 17, lineHeight: 1.35, color: C.soft, minHeight: 70 }}>{s.sub}</div>
    <div style={{ position: 'absolute', left: 14, bottom: 14 }}>
      <Tag tone={s.who === 'ia' ? 'violet' : s.who === 'humain' ? 'green' : 'grey'} size={15}>
        {s.who === 'ia' ? 'Agents' : s.who === 'humain' ? 'Vous' : 'Outil'}
      </Tag>
    </div>
  </div>
);

const P6_Parcours: Page = () => (
  <Frame mod={9} beats={4}>
    <Title>De l’Issue à la recette : huit étapes, quatre décisions</Title>
    <Lede>Les agents produisent, la CI prouve, Copilot relit en premier. Vous décidez quatre fois : cadres verts.</Lede>
    <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
      <path d="M 215 284 H 1705" stroke={C.rule} strokeWidth={4} strokeDasharray="10 14" className={A.march} />
    </svg>
    {P6_STATIONS.map((s, i) => (
      <P6Station key={s.title} i={i} s={s} />
    ))}
    <div className={b.on(4)} style={{ position: 'absolute', left: 120, top: 600, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      <Card tone="teal" icon="route" title="Les rails, posés d’abord" size={22}>
        <span style={{ fontFamily: mono, fontSize: 19 }}>ci.yml</span> (verifier + livrer), <span style={{ fontFamily: mono, fontSize: 19 }}>main</span> protégée, environnement <span style={{ fontFamily: mono, fontSize: 19 }}>recette</span> avec approbation.
      </Card>
      <Card tone="pink" icon="sparkles" title="Trois skills" size={22}>
        <span style={{ fontFamily: mono, fontSize: 19 }}>pipeline-ci</span>, <span style={{ fontFamily: mono, fontSize: 19 }}>redaction-issue</span>, <span style={{ fontFamily: mono, fontSize: 19 }}>description-pr</span> : trois procédures écrites une fois.
      </Card>
      <Card tone="violet" icon="bot" title="Un livreur" size={22}>
        Un agent qui orchestre selon votre pattern, avec deux arrêts au moins et l’Auditeur bloquant.
      </Card>
    </div>
    <div className={b.on(4)} style={{ position: 'absolute', left: 120, top: 880, display: 'flex', alignItems: 'center', gap: 12, fontSize: 22, color: C.muted, ...dl(250) }}>
      <Icon name="git" size={24} color={C.electric} />
      Point de départ : votre fork de <span style={{ fontFamily: mono, color: C.navy }}>github.com/houssemeddinelassoued/SalleLibre</span>, 121 tests verts.
    </div>
  </Frame>
);

// ─── Les rails ──────────────────────────────────────────────────────────────
const P6Rail = ({ n, tone, icon, title, children }: { n: number; tone: Tone; icon: IconName; title: string; children: ReactNode }) => (
  <div className={b.on(n)} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '16px 20px', borderLeft: `7px solid ${STRONG[tone]}` }}>
    <IconTile name={icon} tone={tone} size={46} />
    <div>
      <div style={{ fontSize: 24, fontWeight: 700, color: C.ink }}>{title}</div>
      <div style={{ marginTop: 4, fontSize: 20, lineHeight: 1.4, color: C.soft }}>{children}</div>
    </div>
  </div>
);

const P6_Rails: Page = () => (
  <Frame mod={9} beats={3}>
    <Title>Les rails d’abord : vérifier, livrer, protéger main</Title>
    <Lede>Phase 1, avant tout code. Copilot écrit le YAML avec la skill pipeline-ci ; vous le relisez avec les quatre vérifications.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 900 }}>
      <CodeDark file=".github/workflows/ci.yml" size={18}>
        <Ck>on</Ck>: {'{'} <Ck>pull_request</Ck>, <Ck>push</Ck>: {'{'} <Ck>branches</Ck>: [main] {'}'} {'}'}
        {'\n'}
        <Ck>permissions</Ck>: {'{'} <Ck>contents</Ck>: <Cs>read</Cs> {'}'}
        {'\n'}
        <Ck>jobs</Ck>:{'\n'}
        {'  '}<Ck>verifier</Ck>:{'\n'}
        {'    '}<Ck>runs-on</Ck>: <Cs>ubuntu-latest</Cs>
        {'\n'}
        {'    '}<Ck>steps</Ck>:{'\n'}
        {'      '}- <Ck>uses</Ck>: <Cs>actions/checkout@v7</Cs>
        {'\n'}
        {'      '}- <Ck>uses</Ck>: <Cs>actions/setup-node@v7</Cs> <Cc># Node 22, cache npm</Cc>
        {'\n'}
        {'      '}- <Ck>run</Ck>: <Cs>npm ci</Cs>
        {'\n'}
        {'      '}- <Ck>run</Ck>: <Cs>npm run typecheck</Cs>
        {'\n'}
        {'      '}- <Ck>run</Ck>: <Cs>npx vitest run --coverage …</Cs> <Cc># ≥ 90 %</Cc>
        {'\n'}
        {'      '}- <Ck>run</Ck>: <Cs>npm audit --audit-level=high</Cs>
        {'\n'}
        {'  '}<Ck>livrer</Ck>:{'\n'}
        {'    '}<Ck>needs</Ck>: <Cs>verifier</Cs>
        {'\n'}
        {'    '}<Ck>if</Ck>: <Cn>push sur main</Cn> <Cc># jamais sur une PR</Cc>
        {'\n'}
        {'    '}<Ck>environment</Ck>: <Cs>recette</Cs> <Cc># approbation humaine</Cc>
        {'\n'}
        {'    '}<Ck>steps</Ck>: <Cc># checkout, puis upload-artifact@v7</Cc>
      </CodeDark>
    </div>
    <div style={{ position: 'absolute', left: 1080, top: 262, width: 720, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <P6Rail n={1} tone="teal" icon="checkCircle" title="verifier, sur chaque PR">
        Typecheck, tests avec couverture ≥ 90 %, audit des dépendances. Un statut requis : rouge, pas de fusion.
      </P6Rail>
      <P6Rail n={2} tone="blue" icon="lock" title="main protégée par un ruleset">
        PR obligatoire, statut verifier requis, revue Copilot demandée automatiquement, force-push bloqué.
      </P6Rail>
      <P6Rail n={3} tone="navy" icon="rocket" title="livrer, seulement sur main">
        Après la fusion, le job attend dans l’environnement recette : c’est vous qui approuvez le déploiement.
      </P6Rail>
      <div className={b.on(3)} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 19, color: C.muted, ...dl(250) }}>
        <Icon name="clock" size={20} color={C.electric} /> Versions vérifiées le 15 décembre 2026 : checkout, setup-node et upload-artifact en v7.
      </div>
    </div>
  </Frame>
);

// ─── Les quatre patterns ────────────────────────────────────────────────────
const P6Pattern = ({
  l,
  tone,
  name,
  kind,
  flow,
  when,
  cost,
  feat,
  cls,
}: {
  l: string;
  tone: Tone;
  name: string;
  kind: string;
  flow: string;
  when: string;
  cost: string;
  feat: string;
  cls: string;
}) => (
  <div className={cls} style={{ boxSizing: 'border-box', height: 286, background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '20px 24px', borderLeft: `8px solid ${STRONG[tone]}` }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <Num n={l} tone={tone} size={46} />
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 27, color: C.ink }}>{name}</div>
      <Tag tone={tone} size={16}>
        {kind}
      </Tag>
    </div>
    <div style={{ marginTop: 14, fontFamily: mono, fontSize: 18, lineHeight: 1.45, color: C.navy, background: T[tone].bg, borderRadius: 10, padding: '8px 12px' }}>{flow}</div>
    <div style={{ marginTop: 12, fontSize: 20, lineHeight: 1.4, color: C.soft }}>
      <strong style={{ color: C.ink }}>Quand</strong> · {when}
    </div>
    <div style={{ marginTop: 8, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <Tag tone="grey" size={16}>
        <Icon name="gauge" size={17} /> {cost}
      </Tag>
      <Tag tone="green" size={16}>
        <Icon name="target" size={17} /> {feat}
      </Tag>
    </div>
  </div>
);

const P6_Patterns: Page = () => (
  <Frame mod={9} beats={4}>
    <Title>Quatre patterns au choix, un garde-fou commun</Title>
    <Lede>Vous en choisissez un, vous l’écrivez dans votre livreur, vous l’annoncez en restitution. Entre crochets : vos arrêts.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
      <P6Pattern
        cls={A.in}
        l="A"
        tone="teal"
        name="Relais par lots"
        kind="séquentiel"
        flow="Architecte → [plan] → Testeur → Livreur → Auditeur, lot après lot → [diff]"
        when="une feature longue, bien découpable."
        cost="≈ 2 + 3 par lot"
        feat="L · Liste d’attente"
      />
      <P6Pattern
        cls={b.on(1)}
        l="B"
        tone="violet"
        name="Éventail puis synthèse"
        kind="parallèle"
        flow="3 en parallèle → synthèse → [plan] → code → 3 en parallèle → [diff]"
        when="une feature à risques, où plusieurs regards comptent."
        cost="≈ 6 + 2 par lot"
        feat="M · Taux d’occupation"
      />
      <P6Pattern
        cls={b.on(2)}
        l="C"
        tone="pink"
        name="Boucle courte"
        kind="évaluateur"
        flow="tests rouges → [tests] → code ⇄ évaluation, 3 tours au plus → [diff]"
        when="une petite feature aux critères vérifiables."
        cost="≈ 1 + 2 par tour"
        feat="S · Export iCal"
      />
      <P6Pattern
        cls={b.on(3)}
        l="D"
        tone="blue"
        name="Délégation au cloud"
        kind="asynchrone"
        flow="Issue → agent cloud → PR → éventail local → @copilot → [revue]"
        when="une tâche bien spécifiée, si votre offre inclut l’agent cloud."
        cost="1 session cloud + 3 relecteurs"
        feat="S ou M"
      />
    </div>
    <div className={b.on(4)} style={{ position: 'absolute', left: 120, top: 892, width: 1680, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 18, background: G.navy, color: '#fff', borderRadius: 18, padding: '16px 26px' }}>
      <Icon name="shield" size={34} color="#fff" />
      <span style={{ fontSize: 24, lineHeight: 1.35 }}>
        <strong>Garde-fou, quel que soit le pattern</strong> · l’Auditeur peut bloquer un lot · <span style={{ fontFamily: mono }}>verifier</span> est un statut requis · deux arrêts humains au moins.
      </span>
    </div>
  </Frame>
);

// ─── TP 6 ───────────────────────────────────────────────────────────────────
const P6Feat = ({ size, tone, title, route }: { size: string; tone: Tone; title: string; route: string }) => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
    <Num n={size} tone={tone} size={38} />
    <span style={{ fontSize: 22, lineHeight: 1.35, color: C.soft }}>
      <strong style={{ color: C.ink }}>{title}</strong> · <span style={{ fontFamily: mono, fontSize: 18, color: C.electric }}>{route}</span>
    </span>
  </div>
);

const P6_TP: Page = () => (
  <LabPage
    mod={9}
    n="6"
    title="Livraison orchestrée, de l’Issue à la revue humaine"
    defi="livraison"
    who="Individuel · 2 ou 3 volontaires présentent"
    minutes={45}
    stack="TypeScript, Node 22, Express"
    feats={
      <Tag tone="navy" size={19}>
        <Icon name="route" size={20} /> pattern A, B, C ou D au choix
      </Tag>
    }
    where={
      <>
        <PathChip>.github/workflows/ci.yml</PathChip>
        <br />
        3 skills · <PathChip>livreur.agent.md</PathChip>
        <br />
        Issue → PR → revue → recette
      </>
    }
    objective={<>Livrer une fonctionnalité de {PROJECT} jusqu’en recette avec vos agents et vos skills, sous une CI qui prouve, en gardant la dernière décision.</>}
    crit={
      <>
        <CheckItem id="tp6-1" size={20}>Rails : verifier vert, main protégée</CheckItem>
        <CheckItem id="tp6-2" size={20}>Issue : 3 critères testables au moins</CheckItem>
        <CheckItem id="tp6-3" size={20}>Livreur : votre pattern, 2 arrêts, Auditeur</CheckItem>
        <CheckItem id="tp6-4" size={20}>PR liée, CI verte, revue Copilot triée</CheckItem>
        <CheckItem id="tp6-5" size={20}>Revue écrite, fusion, recette approuvée</CheckItem>
      </>
    }
  >
    Six phases : rails, Issue, livreur, production, PR, revue humaine. Une fonctionnalité au choix :
    <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <P6Feat size="S" tone="green" title="Export iCal de mes réservations" route="GET /api/bookings/mine.ics" />
      <P6Feat size="M" tone="blue" title="Taux d’occupation (admin)" route="GET /api/rooms/{id}/occupancy" />
      <P6Feat size="L" tone="violet" title="Liste d’attente (déjà décidée)" route="POST /api/waitlist" />
    </div>
    <TpBonus>En retard ? Réduisez la fonctionnalité à un lot, jamais la chaîne : elle doit atteindre la recette.</TpBonus>
  </LabPage>
);

// ─── Restitution ────────────────────────────────────────────────────────────
const P6_Restit: Page = () => (
  <Frame mod={9} kind="atelier">
    <Title>Restitution : la frise de votre PR, trois minutes</Title>
    <Lede>Deux ou trois volontaires, en partage d’écran, depuis l’onglet Conversation de la PR.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 760, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <CPart n={1} tone="blue" min="1 min" title="La frise">
        Issue, commits par lot, statuts, revue Copilot, votre revue, fusion, déploiement en recette.
      </CPart>
      <CPart n={2} tone="violet" min="1 min" title="Le pattern">
        Lequel, pourquoi, et combien de sous-agents il a appelés.
      </CPart>
      <CPart n={3} tone="green" min="1 min" title="Le refus">
        Une proposition d’agent ou de Copilot que vous avez refusée, et pourquoi.
      </CPart>
      <Timer id="restitution-tp6" minutes={3} label="Restitution" compact cls={A.in} style={dl(500)} />
    </div>
    <Checklist>
      <div className={A.right} style={{ position: 'absolute', left: 940, top: 262, width: 500, display: 'flex', flexDirection: 'column', gap: 10, ...dl(200) }}>
        <Eyebrow c={C.navy} size={19}>
          Grille d’écoute · sur 10
        </Eyebrow>
        <CheckItem id="r6-1" size={21}>Issue et critères testables</CheckItem>
        <CheckItem id="r6-2" w={2} size={21}>CI et branche protégée</CheckItem>
        <CheckItem id="r6-3" w={2} size={21}>Pattern annoncé = pattern joué</CheckItem>
        <CheckItem id="r6-4" size={21}>Trois skills dans les Références</CheckItem>
        <CheckItem id="r6-5" w={2} size={21}>PR prouvée, revue triée</CheckItem>
        <CheckItem id="r6-6" size={21}>Revue humaine, fusion, recette</CheckItem>
        <CheckItem id="r6-7" size={21}>Un refus argumenté</CheckItem>
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1480, top: 300, width: 320, ...dl(350) }}>
        <CheckScore
          max={10}
          label="Score"
          levels={[
            { min: 0, text: 'À consolider.', tone: 'grey' },
            { min: 5, text: 'Solide.', tone: 'blue' },
            { min: 8, text: 'Prêt pour la prod.', tone: 'green' },
          ]}
        />
      </div>
    </Checklist>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [P6_Divider, P6_Parcours, P6_Rails, P6_Patterns, P6_TP, P6_Restit];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 30 s · DIVISEUR · PROLONGATION · TP 6

OBJECTIF — Annoncer la prolongation : une livraison complète, de l’Issue à la recette, avec les agents et les skills de la journée.

DIRE — « La journée est finie, on prolonge d’une heure. Aujourd’hui, vous avez construit SalleLibre et toute une équipe d’agents. Il manque ce qui fait d’un dépôt un produit : une Issue au départ, une CI qui prouve, une revue, une recette. On repart du dépôt SalleLibre terminé, celui que vous avez déjà : même point de départ pour tout le monde. »

TRANSITION — « Voici le parcours. »`,
  `⏱ 90 s · LE PARCOURS (4 temps)

OBJECTIF — Montrer la chaîne complète et les quatre moments où l’humain décide.

DIRE — « Tout part d’une Issue, avec des critères d’acceptation testables : c’est vous qui la validez, d’où le cadre vert. »
→ beat 1 « Le plan, ou les tests d’abord selon votre pattern : premier arrêt, deuxième décision. Puis les lots : Testeur, Livreur, Auditeur. »
→ beat 2 « La PR, décrite par une skill. La CI prouve. Copilot relit en premier, et chaque commentaire reçoit une décision : appliqué, ou refusé avec une raison. »
→ beat 3 « La revue humaine : le diff des tests d’abord, puis la fusion. Et la recette : le déploiement attend votre approbation. Quatre décisions, toutes à vous. »
→ beat 4 « Trois briques à ajouter au dépôt : les rails, posés avant le code ; trois skills ; un livreur, l’agent qui orchestre selon votre pattern. Point de départ : votre fork de SalleLibre, 121 tests verts. »

TRANSITION — « Les rails d’abord. »`,
  `⏱ 60 s · LES RAILS (3 temps)

OBJECTIF — Poser la CI/CD et la protection de branche avant la fonctionnalité.

DIRE — « Phase 1, huit minutes. Vous écrivez la skill pipeline-ci, puis vous demandez le workflow à Copilot. Deux jobs : verifier sur chaque PR, livrer seulement sur main. »
→ beat 1 « verifier, c’est la preuve : typecheck, tests avec un seuil de couverture à 90 %, et l’audit des dépendances. Le dépôt est à 96 % : le seuil tient. »
→ beat 2 « Un ruleset protège main : PR obligatoire, verifier requis, revue Copilot automatique si votre offre l’inclut. Après la phase 1, plus personne n’écrit directement dans main, ni vous ni vos agents. »
→ beat 3 « livrer attend dans l’environnement recette : sans votre clic, rien ne part. Les versions des actions sont à jour au 15 décembre : si Copilot vous propose une v3 ou une v4, c’est sa date d’entraînement qui parle. »

TRANSITION — « Ensuite, votre choix d’orchestration. »`,
  `⏱ 2 min · LES QUATRE PATTERNS (4 temps)

OBJECTIF — Faire choisir un pattern, en connaissant son usage, son coût et son risque.

DIRE — « A, le relais par lots : c’est votre chef d’orchestre du TP 5. Idéal pour la liste d’attente, dont les cinq lots sont déjà décidés dans PLAN.md. »
→ beat 1 « B, l’éventail : trois sous-agents en parallèle sur l’Issue, une synthèse, puis trois en parallèle sur le diff. Des regards indépendants, pour une feature à risques comme le taux d’occupation, réservé à l’admin. Trois fois plus cher. »
→ beat 2 « C, la boucle courte : les tests d’abord, puis produire et évaluer, trois tours au plus. Au troisième échec, la main revient. Parfait pour l’export iCal, un format normé. »
→ beat 3 « D, la délégation au cloud : l’Issue est assignée à l’agent cloud Copilot, qui ouvre la PR pendant que vous faites passer votre outillage par sa propre PR. Il faut que votre offre l’inclue. »
→ beat 4 « Quel que soit le choix, le garde-fou ne change pas : l’Auditeur peut bloquer, verifier est requis, deux arrêts humains au moins. »

ANIMATION — Demander à deux volontaires, par prénom, quel pattern ils prennent et pourquoi. Pas de vote général.

TRANSITION — « À vous. »`,
  `⏱ 45 min (minuteur) · TP 6

OBJECTIF — Livrer une fonctionnalité de SalleLibre jusqu’en recette : Issue, rails CI/CD, skills, orchestration au choix, PR vérifiée, revue humaine.

DIRE — « TP individuel, 45 minutes. Je colle dans le Chat l’énoncé, le guide, les squelettes des trois skills et le workflow à trous. Six phases : les rails, l’Issue, le livreur, la production, la PR, la revue humaine. Le guide donne pour chaque phase des indices dans l’ordre : lisez-les seulement si vous êtes bloqués. Une règle : en retard, réduisez la fonctionnalité, jamais la chaîne. Une petite feature qui atteint la recette vaut plus qu’une grosse sans revue. Première commande : gh repo set-default vers votre fork, sinon vos Issues partent sur mon dépôt. »

ANIMATION — Coller dans le Chat : les deux PDF (bouton Labs › TP 6), l’annexe A (trois skills) et l’annexe B (workflow à trous). Lancer le minuteur. Points d’étape au micro : 8 min « verifier est vert ? », 18 min « livreur lancé ? », 30 min « premier lot vert ? », 40 min « PR ouverte ? ». Quelqu’un bloqué partage son écran 2 minutes. Repérer deux ou trois volontaires au parcours intéressant (une faille bloquée, un commentaire Copilot refusé, un pattern D).

PIÈGES FRÉQUENTS — Issues désactivées sur un fork ; workflows à activer dans l’onglet Actions ; « Prevent self-review » coché sur recette ; la CI d’une PR ouverte par Copilot attend « Approve and run workflows ».

TRANSITION — « Place à la restitution. »`,
  `⏱ 10 min · RESTITUTION (2–3 volontaires)

OBJECTIF — Montrer une livraison tracée de bout en bout, et un refus argumenté.

DIRE — « Deux ou trois volontaires, trois minutes chacun, depuis l’onglet Conversation de la PR : la frise, le pattern, le refus. Les autres, déposez une capture de votre frise dans le Chat si vous le souhaitez. »

ANIMATION — Appeler les volontaires repérés, par prénom. Minuteur 3 min par présentation. Cocher la grille pendant l’écoute, puis un point fort et une piste au micro. Terminer sur la question : « qui a refusé un commentaire de Copilot ? Pourquoi ? » à deux volontaires.

TRANSITION — « Merci : vous repartez avec un dépôt qui livre, et la méthode pour le refaire sur le vôtre. »`,
];
// @@NOTES-END
