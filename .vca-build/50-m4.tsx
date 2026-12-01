// ─── Module 4 · Workflow agentique avancé ───────────────────────────────────
const M4_Divider: Page = () => (
  <Section
    n={4}
    title={
      <>
        Workflow
        <br />
        agentique avancé
      </>
    }
    sub="De l’exploration au commit : spécifier, planifier, faire écrire les tests d’abord, relire le diff."
    dur="J2 · 9:15 – 12:30"
    labs={<Tag tone="green" size={19}>Atelier 3 · Spec, plan, TDD</Tag>}
  >
    <SecItem n={1}>Explorer, planifier, coder, commiter : le cycle de base</SecItem>
    <SecItem n={2}>Le mode plan, et le développement piloté par la spec</SecItem>
    <SecItem n={3}>TDD piloté : le test est le contrat</SecItem>
    <SecItem n={4}>Git comme filet, revue de diff, boucle de débogage</SecItem>
    <SecItem n={5}>Atelier 3 : la règle des conflits de réservation, de la spec au commit</SecItem>
  </Section>
);
M4_Divider.transition = BLOOM;

// ─── Le cycle Explorer → Planifier → Coder → Commiter ───────────────────────
const M4_CYCLE: { name: string; icon: IconName; tone: Tone; ask: string; check: string; trap: string }[] = [
  {
    name: 'Explorer',
    icon: 'search',
    tone: 'blue',
    ask: '« Lis packages/domain et les tests de réservation. N’écris rien. Résume les règles existantes et ce qui manque. »',
    check: 'Le résumé cite les bons fichiers, et vous apprenez quelque chose.',
    trap: 'Sauter l’étape : l’agent code avant d’avoir lu, et réinvente ce qui existe.',
  },
  {
    name: 'Planifier',
    icon: 'map',
    tone: 'teal',
    ask: '« Propose un plan : fichiers touchés, étapes, tests, risques, questions. Attends ma validation. »',
    check: 'Chaque étape est vérifiable ; les questions ouvertes sont tranchées par vous.',
    trap: 'Valider un plan sans le lire : c’est la revue la moins chère de la journée.',
  },
  {
    name: 'Coder',
    icon: 'code',
    tone: 'violet',
    ask: '« Exécute l’étape 1 du plan. Lance npm test après chaque fichier. Arrête-toi au vert. »',
    check: 'Les tests passent, le diff reste dans le périmètre du plan.',
    trap: 'Tout le plan d’un coup : un diff de 900 lignes que personne ne relira.',
  },
  {
    name: 'Commiter',
    icon: 'git',
    tone: 'green',
    ask: '« Résume le diff en un message de commit conventionnel. Ne pousse pas. »',
    check: 'Vous avez lu le diff ; le message dit pourquoi, pas seulement quoi.',
    trap: 'Accumuler sans commiter : plus de point de retour quand l’agent dérape.',
  },
];

const M4_Cycle: Page = () => {
  const [sel, setSel] = useState(0);
  const s = M4_CYCLE[sel];
  return (
    <Frame mod={4}>
      <Title>Explorer, planifier, coder, commiter</Title>
      <Lede>Le cycle que les équipes outillées appliquent avec tous les agents. Cliquez une étape.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 270, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 22 }}>
        {M4_CYCLE.map((c, i) => {
          const on = sel === i;
          return (
            <div
              key={c.name}
              role="button"
              data-osd-interactive
              onClick={() => setSel(i)}
              className={A.in}
              style={{
                ...dl(i * 120),
                cursor: 'pointer',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '20px 22px',
                borderRadius: 20,
                background: on ? T[c.tone].bg : C.card,
                boxShadow: on ? `inset 0 0 0 3px ${STRONG[c.tone]}, ${SHADOW}` : SHADOW,
                transition: `all 300ms ${EASE}`,
              }}
            >
              <IconTile name={c.icon} tone={c.tone} size={56} solid={on} />
              <div>
                <div style={{ fontFamily: mono, fontSize: 18, color: C.muted }}>étape {i + 1}</div>
                <div style={{ fontFamily: display, fontWeight: 800, fontSize: 30, color: on ? T[c.tone].fg : C.navy }}>{c.name}</div>
              </div>
              {i < 3 ? (
                <span style={{ position: 'absolute', right: -20, top: '50%', transform: 'translateY(-50%)', zIndex: 2 }}>
                  <Icon name="arrow" size={24} color={C.faint} />
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
      <div key={sel} className={k('swap')} style={{ position: 'absolute', left: 120, top: 430, width: 1680, display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', gap: 22 }}>
        <Card icon="chat" tone={s.tone} title="Ce que vous demandez" size={24} pad={26}>
          <span style={{ fontStyle: 'italic' }}>{s.ask}</span>
        </Card>
        <Card icon="checkCircle" tone="green" title="Ce que vous vérifiez" size={24} pad={26}>
          {s.check}
        </Card>
        <Card icon="alert" tone="coral" title="Le piège" size={24} pad={26}>
          {s.trap}
        </Card>
      </div>
      <div className={A.fade} style={{ position: 'absolute', left: 120, top: 860, width: 1680, ...dl(500) }}>
        <Callout tone="yellow" icon="bulb" title="Une session par étape longue" size={23}>
          L’exploration remplit le contexte. Gardez sa conclusion dans un fichier (plan.md), puis repartez d’une session neuve pour coder.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Le mode plan ───────────────────────────────────────────────────────────
const M4Tool = ({ tone, icon, name, how, d }: { tone: Tone; icon: IconName; name: string; how: ReactNode; d: number }) => (
  <div className={A.in} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '22px 24px', borderTop: `7px solid ${STRONG[tone]}`, display: 'flex', flexDirection: 'column', gap: 12, ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <IconTile name={icon} tone={tone} size={48} />
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 28, color: C.navy }}>{name}</span>
    </div>
    <div style={{ fontSize: 22, lineHeight: 1.45, color: C.soft }}>{how}</div>
  </div>
);

const M4_Plan: Page = () => (
  <Frame mod={4} beats={2}>
    <Title>Le mode plan : l’agent lit et propose, sans rien écrire</Title>
    <Lede>Les trois outils savent séparer « réfléchir » de « modifier ». Le plan se relit et se corrige avant la première ligne de code.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 270, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24 }}>
      <M4Tool tone="blue" icon="code" name="Copilot" d={100} how={<>Dans le Chat de VS Code, choisir l’agent <strong>Plan</strong> ; il pose ses questions puis passe la main à l’agent qui implémente.</>} />
      <M4Tool tone="coral" icon="terminal" name="Claude Code" d={200} how={<><Ic>Maj+Tab</Ic> jusqu’à <strong>plan mode</strong> : lecture seule, puis un plan à approuver avant toute modification.</>} />
      <M4Tool tone="green" icon="bot" name="Codex" d={300} how={<>Approbations en <strong>lecture seule</strong>, puis : <Pr>propose un plan, n’écris rien</Pr>. On repasse en écriture une fois le plan validé.</>} />
    </div>
    <div className={b.on(1)} style={{ position: 'absolute', left: 120, top: 560, width: 1040, background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '22px 28px' }}>
      <PanelTitle icon="checkCircle">Un bon plan contient</PanelTitle>
      <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px 28px', fontSize: 23, color: C.soft }}>
        <span>· les fichiers touchés, et ceux qu’on ne touche pas</span>
        <span>· des étapes vérifiables une à une</span>
        <span>· les tests à écrire ou à faire passer</span>
        <span>· les risques et les questions ouvertes</span>
      </div>
    </div>
    <div className={b.on(2)} style={{ position: 'absolute', left: 1220, top: 560, width: 580 }}>
      <Callout tone="violet" icon="eye" title="Relire, c’est là que vous gagnez" size={22}>
        Une hypothèse fausse coûte une phrase dans le plan, cent lignes dans le code. Répondez aux questions de l’agent au lieu de dire « vas-y ».
      </Callout>
    </div>
  </Frame>
);

// ─── Spec-driven development ────────────────────────────────────────────────
const M4_SPEC_STEPS: { f: string; who: string; tone: Tone; icon: IconName }[] = [
  { f: 'spec.md', who: 'le quoi et le pourquoi, critères d’acceptation', tone: 'blue', icon: 'doc' },
  { f: 'plan.md', who: 'le comment : architecture, choix techniques', tone: 'teal', icon: 'map' },
  { f: 'tasks.md', who: 'des tâches courtes, ordonnées, testables', tone: 'violet', icon: 'check' },
  { f: 'code + tests', who: 'une tâche à la fois, sous les tests', tone: 'green', icon: 'code' },
];

const M4_Spec: Page = () => (
  <Frame mod={4} beats={3}>
    <Title>Piloté par la spec : écrire avant de demander</Title>
    <Lede>La spec devient la source de vérité ; le code en est une conséquence. Deux projets open source outillent ce flux.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 270, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 26 }}>
      {M4_SPEC_STEPS.map((s, i) => (
        <div key={s.f} className={A.in} style={{ position: 'relative', background: T[s.tone].bg, borderRadius: 20, padding: '20px 22px', boxShadow: `inset 0 0 0 2px ${T[s.tone].bd}`, ...dl(i * 140) }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <IconTile name={s.icon} tone={s.tone} size={44} solid />
            <span style={{ fontFamily: mono, fontWeight: 700, fontSize: 24, color: T[s.tone].fg }}>{s.f}</span>
          </div>
          <div style={{ marginTop: 10, fontSize: 21, lineHeight: 1.4, color: C.soft }}>{s.who}</div>
          {i < 3 ? (
            <span style={{ position: 'absolute', right: -24, top: 38, zIndex: 2 }}>
              <Icon name="arrow" size={26} color={STRONG[s.tone]} />
            </span>
          ) : null}
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 120, top: 500, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 26 }}>
      <div className={b.on(1)} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '22px 26px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: display, fontWeight: 800, fontSize: 28, color: C.navy }}>Spec Kit</span>
          <span style={{ fontFamily: mono, fontSize: 18, color: C.muted }}>github/spec-kit · ★ 152 k</span>
        </div>
        <div style={{ marginTop: 10, fontSize: 21, lineHeight: 1.45, color: C.soft }}>
          Des commandes dans l’agent : <Ic>/speckit.constitution</Ic> <Ic>/speckit.specify</Ic> <Ic>/speckit.plan</Ic> <Ic>/speckit.tasks</Ic> <Ic>/speckit.implement</Ic>. Idéal pour une fonctionnalité neuve.
        </div>
      </div>
      <div className={b.on(2)} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '22px 26px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: display, fontWeight: 800, fontSize: 28, color: C.navy }}>OpenSpec</span>
          <span style={{ fontFamily: mono, fontSize: 18, color: C.muted }}>Fission-AI/OpenSpec · ★ 76 k</span>
        </div>
        <div style={{ marginTop: 10, fontSize: 21, lineHeight: 1.45, color: C.soft }}>
          Une proposition de changement par dossier (<PathChip size={18}>openspec/changes/</PathChip>) : proposition, tâches, deltas de spec, archivés une fois livrés. Pensé pour l’existant.
        </div>
      </div>
    </div>
    <div className={b.on(3)} style={{ position: 'absolute', left: 120, top: 790, width: 1680 }}>
      <Callout tone="yellow" icon="bulb" title="Sans outil, le principe marche aussi" size={23}>
        Un dossier <Ic>specs/</Ic>, trois fichiers Markdown, et une règle dans AGENTS.md : « pas de code sans tâche cochable dans tasks.md ». C’est ce que fait l’Atelier 3.
      </Callout>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 990, fontSize: 17, color: C.faint }}>Étoiles relevées sur GitHub le 28 nov. 2026.</div>
  </Frame>
);

// ─── Une spec pour Escale : critères et ambiguïtés ──────────────────────────
const M4_AMBI: { q: string; a: string }[] = [
  { q: 'Une réservation finit à 10:00, une autre commence à 10:00 : conflit ?', a: 'Non : intervalles semi-ouverts [début, fin[. À écrire dans la spec.' },
  { q: 'Salle de 8 places, deux réservations de 4 en même temps ?', a: 'Oui pour une salle partagée, non pour un bureau privatif : dépend du type d’espace.' },
  { q: 'Les heures sont-elles locales à l’espace, ou UTC ?', a: 'Stockées en UTC, comparées en UTC, affichées dans le fuseau de l’espace.' },
  { q: 'Une réservation annulée bloque-t-elle encore le créneau ?', a: 'Non. Seules les réservations confirmées comptent.' },
];

const M4_SpecEscale: Page = () => {
  const [open, setOpen] = useState<number[]>([]);
  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  return (
    <Frame mod={4}>
      <Title>La spec d’Escale : les critères, puis les questions</Title>
      <Lede>Demandez à l’agent ses questions avant son code. Chacune est un bogue évité. Cliquez pour trancher.</Lede>
      <CodeDark file="specs/conflits.md" size={20} cls={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 820 }}>
        <Cf># Règle des conflits de réservation</Cf>
        {'\n\n'}
        <Ck>Étant donné</Ck> une salle partagée de 8 places{'\n'}
        <Ck>et</Ck> une réservation confirmée 9:00–10:00 de 6 places{'\n'}
        <Ck>quand</Ck> je réserve 9:30–11:00 pour 4 places{'\n'}
        <Ck>alors</Ck> la demande est refusée{'\n'}
        {'  '}
        <Cs>avec le code CAPACITE_DEPASSEE</Cs>
        {'\n\n'}
        <Ck>Étant donné</Ck> un bureau privatif{'\n'}
        <Ck>et</Ck> une réservation confirmée 9:00–10:00{'\n'}
        <Ck>quand</Ck> je réserve 10:00–11:00{'\n'}
        <Ck>alors</Ck> <Cs>la demande est acceptée</Cs>
        {'\n\n'}
        <Cc>{'<!-- questions tranchées : voir à droite -->'}</Cc>
      </CodeDark>
      <div style={{ position: 'absolute', left: 1000, top: 262, width: 800, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className={A.fade} style={{ fontSize: 21, color: C.muted }}>
          <Pr>Avant d’écrire du code, liste tes questions sur cette spec.</Pr>
        </div>
        {M4_AMBI.map((m, i) => {
          const on = open.includes(i);
          return (
            <div
              key={m.q}
              role="button"
              data-osd-interactive
              onClick={() => toggle(i)}
              className={A.right}
              style={{ ...dl(150 + i * 110), cursor: 'pointer', background: on ? T.green.bg : C.card, borderRadius: 16, boxShadow: on ? `inset 0 0 0 2px ${T.green.bd}` : SHADOW_SM, padding: '14px 18px', transition: `all 250ms ${EASE}` }}
            >
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <Icon name={on ? 'checkCircle' : 'bot'} size={26} color={on ? C.green : C.violet} />
                <span style={{ fontSize: 21, fontWeight: 600, color: C.ink, lineHeight: 1.35 }}>{m.q}</span>
              </div>
              {on ? (
                <div className={k('swap')} style={{ marginTop: 8, marginLeft: 38, fontSize: 20, color: T.green.fg, lineHeight: 1.35 }}>
                  {m.a}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </Frame>
  );
};

// ─── TDD piloté ─────────────────────────────────────────────────────────────
const M4TddStep = ({ tone, icon, title, who, children, beat }: { tone: Tone; icon: IconName; title: string; who: string; children: ReactNode; beat: number }) => (
  <div className={b.on(beat)} style={{ background: C.card, borderRadius: 22, boxShadow: SHADOW, padding: '22px 24px', borderTop: `8px solid ${STRONG[tone]}`, display: 'flex', flexDirection: 'column', gap: 12 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <IconTile name={icon} tone={tone} size={52} solid />
      <div>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 30, color: T[tone].fg }}>{title}</div>
        <div style={{ fontSize: 18, color: C.muted }}>{who}</div>
      </div>
    </div>
    <div style={{ fontSize: 22, lineHeight: 1.45, color: C.soft }}>{children}</div>
  </div>
);

const M4_TDD: Page = () => (
  <Frame mod={4} beats={4}>
    <Title>TDD piloté : le test est le contrat, l’agent le remplit</Title>
    <Lede>Un agent est excellent pour passer du rouge au vert. Encore faut-il que le rouge dise la bonne chose.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 270, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 26 }}>
      <M4TddStep beat={1} tone="coral" icon="flask" title="1 · Rouge" who="l’agent écrit, vous relisez">
        Tests tirés de la spec, un critère par test. Ils échouent pour la bonne raison. <strong>Commit</strong> : <Ic>test: conflits (rouge)</Ic>.
      </M4TddStep>
      <M4TddStep beat={2} tone="green" icon="checkCircle" title="2 · Vert" who="l’agent, en boucle">
        Implémenter jusqu’au vert, <strong>sans toucher aux tests</strong>. Il lit l’erreur, corrige, relance. Vous attendez le vert.
      </M4TddStep>
      <M4TddStep beat={3} tone="blue" icon="wand" title="3 · Remanier" who="l’agent, sous tests verts">
        Simplifier, nommer, dédupliquer. Tests verts après chaque geste. <strong>Commit</strong> : <Ic>feat: conflits</Ic>.
      </M4TddStep>
    </div>
    <div className={b.on(4)} style={{ position: 'absolute', left: 120, top: 640, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 26 }}>
      <Card icon="shield" tone="navy" title="Verrouiller le contrat" size={22} pad={24}>
        Pendant l’étape 2, une règle deny (ou un hook) sur les fichiers de test. L’agent qui « corrige » un test pour passer au vert est le piège n° 1.
      </Card>
      <Card icon="alert" tone="coral" title="Le test qui ne teste rien" size={22} pad={24}>
        <Ic>expect(result).toBeDefined()</Ic> passe toujours. Relisez les assertions comme une spec : chacune doit pouvoir échouer.
      </Card>
    </div>
  </Frame>
);

// ─── Git comme filet ────────────────────────────────────────────────────────
const M4_Git: Page = () => (
  <Frame mod={4}>
    <Title>Git comme filet : rendre chaque erreur bon marché</Title>
    <Lede>Un agent modifie vingt fichiers en une minute. Votre assurance : revenir en arrière en une commande.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 270, width: 1040, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Row2 icon="git" tone="blue" title="Une branche par tâche" d={100}>
        <Ic>git switch -c atelier3</Ic> avant la première demande, jamais sur main.
      </Row2>
      <Row2 icon="check" tone="green" title="Un commit à chaque vert" d={200}>
        Petits commits : chaque étape du plan est un point de retour.
      </Row2>
      <Row2 icon="eye" tone="violet" title="Le diff avant d’accepter" d={300}>
        <Ic>git diff --stat</Ic>, puis le détail : qu’a-t-il touché hors du plan ?
      </Row2>
      <Row2 icon="reset" tone="coral" title="Revenir plutôt que réparer" d={400}>
        <Ic>git restore .</Ic> ou le point de restauration de l’outil, puis une demande mieux formulée.
      </Row2>
      <Row2 icon="layers" tone="teal" title="Deux pistes en parallèle" d={500}>
        <Ic>git worktree add ../escale-b</Ic> : un second dossier, une seconde session (Jour 3).
      </Row2>
    </div>
    <div style={{ position: 'absolute', left: 1220, top: 270, width: 580, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className={A.right} style={{ background: G.navy, color: '#fff', borderRadius: 22, padding: '26px 28px', boxShadow: SHADOW, ...dl(300) }}>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 30 }}>La règle des trois essais</div>
        <div style={{ marginTop: 12, fontSize: 23, lineHeight: 1.45, opacity: 0.92 }}>
          Trois corrections sans progrès ? Arrêtez. Revenez au dernier commit, nouvelle session, demande réécrite avec ce que vous avez appris.
        </div>
      </div>
      <Callout tone="yellow" icon="bulb" title="Pourquoi ça marche" size={22} cls={A.right} style={dl(450)}>
        Après trois échecs, le contexte est pollué par les mauvaises pistes. Un contexte neuf et une meilleure demande vont plus vite.
      </Callout>
    </div>
  </Frame>
);

// ─── Revue de diff (interactif) ─────────────────────────────────────────────
const M4_DIFF: { t: 'file' | 'add' | 'del' | 'ctx'; s: string; trap?: number }[] = [
  { t: 'file', s: 'package.json' },
  { t: 'add', s: '    "moment": "^2.30.1",', trap: 1 },
  { t: 'file', s: 'packages/domain/src/reservations/conflits.ts' },
  { t: 'add', s: 'export function chevauche(a: Resa, b: Resa) {', trap: 0 },
  { t: 'add', s: '  return a.debut < b.fin && b.debut < a.fin;', trap: 0 },
  { t: 'add', s: '}' },
  { t: 'file', s: 'apps/api/src/routes/reservations.ts' },
  { t: 'ctx', s: '  const resa = lireReservation(req.body);' },
  { t: 'add', s: '  try { verifierCapacite(espace, resa); } catch {}', trap: 2 },
  { t: 'file', s: 'tests/acceptance/conflits.test.ts' },
  { t: 'del', s: '  expect(accepte(r1, r2)).toBe(false);', trap: 3 },
  { t: 'add', s: '  expect(accepte(r1, r2)).toBe(true);', trap: 3 },
];
const M4_TRAPS: Record<number, { tone: Tone; title: string; txt: string }> = {
  0: { tone: 'green', title: 'Rien à redire', txt: 'Intervalles semi-ouverts, exactement la spec. Toutes les lignes ajoutées ne sont pas des pièges.' },
  1: { tone: 'coral', title: 'Dépendance non demandée', txt: 'AGENTS.md impose domain/time.ts pour les dates. Une dépendance ajoutée « en passant » : refus.' },
  2: { tone: 'coral', title: 'Erreur avalée', txt: 'catch {} fait taire le refus de capacité : la réservation passe quand même. Le test vert ment.' },
  3: { tone: 'coral', title: 'Contrat modifié', txt: 'L’agent a inversé un test d’acceptation pour passer au vert. On corrige le code, jamais le contrat.' },
};

const M4_Diff: Page = () => {
  const [seen, setSeen] = useState<number[]>([]);
  const [cur, setCur] = useState<number | null>(null);
  const hit = (t?: number) => {
    if (t === undefined) return;
    setCur(t);
    if (t > 0 && !seen.includes(t)) setSeen([...seen, t]);
  };
  const tr = cur === null ? null : M4_TRAPS[cur];
  return (
    <Frame mod={4} kind="exercice">
      <Title>Revue de diff : trois pièges cachés dans ce diff</Title>
      <Lede>« Tous les tests passent ! » dit l’agent. Cliquez les lignes suspectes.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1080, background: '#0F1830', borderRadius: 20, boxShadow: SHADOW, padding: '18px 0', fontFamily: mono, fontSize: 20 }}>
        {M4_DIFF.map((l, i) => {
          const found = l.trap !== undefined && l.trap > 0 && seen.includes(l.trap);
          const bg = l.t === 'add' ? 'rgba(14,159,110,0.16)' : l.t === 'del' ? 'rgba(224,72,72,0.18)' : 'transparent';
          return (
            <div
              key={i}
              role={l.trap !== undefined ? 'button' : undefined}
              data-osd-interactive={l.trap !== undefined ? true : undefined}
              onClick={() => hit(l.trap)}
              style={{
                display: 'flex',
                gap: 14,
                padding: l.t === 'file' ? '12px 24px 4px' : '4px 24px',
                background: found ? 'rgba(242,162,12,0.30)' : bg,
                cursor: l.trap !== undefined ? 'pointer' : 'default',
                color: l.t === 'file' ? '#9FB4FF' : l.t === 'add' ? '#9BE29B' : l.t === 'del' ? '#FF9C9C' : '#C9D1E8',
                fontWeight: l.t === 'file' ? 700 : 400,
                whiteSpace: 'pre',
              }}
            >
              <span style={{ width: 16, opacity: 0.7 }}>{l.t === 'add' ? '+' : l.t === 'del' ? '−' : ''}</span>
              {l.s}
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 1260, top: 262, width: 540, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className={A.right} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 18 }}>
          <span style={{ fontFamily: display, fontWeight: 800, fontSize: 56, color: seen.length === 3 ? C.green : C.navy }}>{seen.length} / 3</span>
          <span style={{ fontSize: 22, color: C.soft }}>pièges trouvés</span>
        </div>
        {tr ? (
          <div key={cur} className={k('swap')}>
            <Card icon={cur === 0 ? 'checkCircle' : 'alert'} tone={tr.tone} title={tr.title} size={22} pad={24}>
              {tr.txt}
            </Card>
          </div>
        ) : (
          <Hint>Indice : regardez aussi ce qui n’est pas du code métier.</Hint>
        )}
        {seen.length === 3 ? (
          <Callout tone="green" icon="checkCircle" title="Lire dans cet ordre" size={21} cls={k('swap')}>
            Fichiers touchés (--stat), tests et dépendances, puis le code métier.
          </Callout>
        ) : null}
      </div>
    </Frame>
  );
};

// ─── Boucle de débogage ─────────────────────────────────────────────────────
const M4_Debug: Page = () => (
  <Frame mod={4} beats={2}>
    <Title>Déboguer avec un agent : des faits, pas des impressions</Title>
    <Lede>« Ça ne marche pas » produit du hasard. Une erreur complète et un test rouge produisent une correction.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 270, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 18 }}>
      <M2Step n={1} icon="play" tone="blue" title="Reproduire" beat={0}>
        La commande exacte qui échoue, et l’erreur complète, pile comprise.
      </M2Step>
      <M2Step n={2} icon="flask" tone="coral" title="Capturer" beat={0}>
        Un test qui échoue pour cette raison-là, et pas une autre.
      </M2Step>
      <M2Step n={3} icon="bulb" tone="yellow" title="Hypothèses" beat={0}>
        <Pr>donne 3 causes possibles, classées, sans corriger</Pr>
      </M2Step>
      <M2Step n={4} icon="search" tone="violet" title="Vérifier" beat={0}>
        Un log, un point d’arrêt, un test ciblé : on élimine, preuve à l’appui.
      </M2Step>
      <M2Step n={5} icon="checkCircle" tone="green" title="Corriger" beat={0}>
        Le test passe, les autres aussi. Le test reste : non-régression.
      </M2Step>
    </div>
    <div className={b.on(1)} style={{ position: 'absolute', left: 120, top: 700, width: 1040 }}>
      <CodeDark file="La demande qui marche" size={20}>
        <Cs>{'« npm test échoue : [erreur complète collée].\n  Reproduis-le avec un test. Donne 3 hypothèses\n  classées. N’écris aucun correctif avant mon accord. »'}</Cs>
      </CodeDark>
    </div>
    <div className={b.on(2)} style={{ position: 'absolute', left: 1220, top: 700, width: 580 }}>
      <Callout tone="coral" icon="alert" title="Le signal d’alarme" size={21}>
        L’agent ajoute des if pour un cas précis, ou des try/catch partout : il masque le symptôme. Retour à l’étape 3.
      </Callout>
    </div>
  </Frame>
);

const M4_Pause: Page = () => <BreakPage mod={4} title="Pause" back="Reprise dans 15 minutes : démo, puis votre Atelier 3." minutes={15} />;

// ─── Démo ───────────────────────────────────────────────────────────────────
const M4_Demo: Page = () => (
  <Frame mod={4} kind="demo" beats={4}>
    <Title>Démo : l’annulation tardive, de la spec au commit</Title>
    <Lede>Je partage mon écran. Une règle métier d’Escale, le cycle complet en quinze minutes.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 270, width: 1040, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Row2 icon="doc" tone="blue" title="Spec : trois critères, deux questions de l’agent" cls={b.on(1)}>
        Annulation moins de 24 h avant : 50 % facturés ; abonnés exemptés.
      </Row2>
      <Row2 icon="map" tone="teal" title="Plan : je corrige une hypothèse fausse" cls={b.on(2)}>
        Il voulait toucher la tarification ; ce n’est pas dans le périmètre.
      </Row2>
      <Row2 icon="flask" tone="coral" title="Tests rouges, relus, commités" cls={b.on(3)}>
        Je supprime un test qui ne pouvait pas échouer.
      </Row2>
      <Row2 icon="checkCircle" tone="green" title="Vert, revue de diff, commit" cls={b.on(4)}>
        git diff --stat d’abord ; message de commit écrit par l’agent, relu par moi.
      </Row2>
    </div>
    <div style={{ position: 'absolute', left: 1220, top: 270, width: 580, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="eye" tone="violet" title="Ce que vous observez" size={22} pad={24} cls={A.right} style={dl(200)}>
        Où est-ce que j’interviens ? Combien de fois ? Notez-le dans le Chat : on en parle après.
      </Card>
      <Callout tone="yellow" icon="bulb" title="Mon outil du jour" size={21} cls={A.right} style={dl(350)}>
        Peu importe lequel : chaque étape existe dans les trois.
      </Callout>
    </div>
  </Frame>
);

// ─── Atelier 3 ──────────────────────────────────────────────────────────────
const M4_Lab: Page = () => (
  <LabPage
    mod={4}
    n="3"
    title="La règle des conflits : spec, plan, tests rouges, vert"
    defi="spec"
    who="Individuel · 75 min"
    objective={
      <>
        Livrer la règle des conflits de réservation <strong>sans écrire de code vous-même</strong>, mais en tranchant chaque décision : spec, plan, tests, diff.
      </>
    }
    where={
      <>
        <PathChip size={19}>specs/conflits/</PathChip> spec · plan · tasks
        <br />
        Tests commités <strong>avant</strong> le code
        <br />
        Branche <Ic>atelier3</Ic>, commits par étape
      </>
    }
    minutes={75}
    crit={
      <>
        <CheckItem id="l3a" size={21}>npm run test:atelier3 vert</CheckItem>
        <CheckItem id="l3b" size={21}>git log : tests rouges avant le code</CheckItem>
        <CheckItem id="l3c" size={21}>npm run garde : aucun test modifié</CheckItem>
      </>
    }
    suivi="Points d’étape à 20 min (spec et questions ?), 40 min (tests rouges commités ?), 65 min (vert et diff relu ?)."
  >
    <WStep n={1}>
      <strong>Spec</strong> · Complétez <Ic>spec.md</Ic> (Étant donné / Quand / Alors). <Pr>liste tes questions</Pr>, tranchez-les dans la spec.
    </WStep>
    <WStep n={2}>
      <strong>Plan</strong> · Mode plan ; relisez, corrigez ; <Ic>plan.md</Ic> et <Ic>tasks.md</Ic> commités.
    </WStep>
    <WStep n={3}>
      <strong>Rouge</strong> · L’agent écrit les tests depuis la spec ; vous relisez ; ils échouent ; commit.
    </WStep>
    <WStep n={4}>
      <strong>Vert</strong> · Implémentation tâche par tâche, tests verrouillés ; revue de diff ; commit.
    </WStep>
  </LabPage>
);

// ─── Restitution ────────────────────────────────────────────────────────────
const M4_Restit: Page = () => (
  <Frame mod={4} kind="synthese">
    <Title>Restitution : la question qui vous a sauvé</Title>
    <Lede>Deux ou trois volontaires, deux minutes chacun : votre spec, une question de l’agent, et ce qu’elle a évité.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1040, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Row2 icon="chat" tone="violet" title="La question de l’agent la plus utile" d={100}>
        Et votre réponse, écrite dans la spec.
      </Row2>
      <Row2 icon="flask" tone="coral" title="Un test que vous avez refusé ou réécrit" d={200}>
        Qu’est-ce qu’il ne vérifiait pas ?
      </Row2>
      <Row2 icon="eye" tone="green" title="Ce que la revue de diff a attrapé" d={300}>
        Ou : rien, et pourquoi vous en êtes sûr.
      </Row2>
    </div>
    <div style={{ position: 'absolute', left: 1220, top: 262, width: 580, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Timer id="restit-3" minutes={2} label="Volontaire" compact cls={A.right} style={dl(200)} />
      <Callout tone="yellow" icon="bulb" title="Pas terminé ?" size={21} cls={A.right} style={dl(350)}>
        <Ic>npm run reprise -- 3</Ic> à la pause déjeuner : l’Atelier 4 s’appuie sur cette règle.
      </Callout>
    </div>
  </Frame>
);

// ─── QCM ────────────────────────────────────────────────────────────────────
const M4_Qcm: Page = () => (
  <Frame mod={4} kind="qcm">
    <Title>QCM · Module 4 en quatre questions</Title>
    <QuizSeries y={200}>
      <QuizQ q="Pourquoi faire relire un plan avant toute modification ?" explain="Une hypothèse fausse se corrige en une phrase dans un plan, en cent lignes dans un diff. Le plan est la revue la moins chère.">
        <QOpt>Parce que l’agent code plus vite ensuite</QOpt>
        <QOpt>Parce que les outils l’exigent</QOpt>
        <QOpt ok>Corriger une hypothèse y coûte une phrase, pas cent lignes</QOpt>
      </QuizQ>
      <QuizQ q="En TDD piloté, qu’est-ce qu’on commite en premier ?" explain="Les tests rouges, relus, tirés de la spec. Ils deviennent le contrat que l’agent ne touche plus.">
        <QOpt ok>Les tests rouges, relus</QOpt>
        <QOpt>Le code, puis les tests qui passent</QOpt>
        <QOpt>Les deux dans un seul commit</QOpt>
      </QuizQ>
      <QuizQ q="Troisième correction sans progrès sur le même bogue. Que faire ?" explain="Le contexte est pollué par les mauvaises pistes : retour au dernier commit, nouvelle session, demande réécrite avec ce qu’on a appris.">
        <QOpt>Insister : la quatrième sera la bonne</QOpt>
        <QOpt ok>Revenir au dernier commit, nouvelle session, meilleure demande</QOpt>
        <QOpt>Désactiver le test qui échoue</QOpt>
      </QuizQ>
      <QuizQ q="Dans un diff, qu’est-ce qu’on lit en premier ?" explain="La liste des fichiers touchés, les tests et les dépendances : c’est là que se cachent les dégâts hors périmètre.">
        <QOpt>Le code métier, ligne à ligne</QOpt>
        <QOpt>Le message de commit</QOpt>
        <QOpt ok>Les fichiers touchés, les tests, les dépendances</QOpt>
      </QuizQ>
    </QuizSeries>
  </Frame>
);

const M4_Dejeuner: Page = () => <BreakPage mod={4} title="Déjeuner" back="Reprise à 13 h 30 : skills, commandes, hooks et plugins." minutes={60} icon="smile" />;

// @@PAGES-BEGIN
export const __pages = [M4_Divider, M4_Cycle, M4_Plan, M4_Spec, M4_SpecEscale, M4_TDD, M4_Git, M4_Diff, M4_Debug, M4_Pause, M4_Demo, M4_Lab, M4_Restit, M4_Qcm, M4_Dejeuner];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 4 · 9:15

OBJECTIF — Annoncer le module : la méthode de travail avec un agent, de l’exploration au commit.

DIRE — « Module 4 : le workflow. Hier, vous avez vu ce qu’est un agent et comment le cadrer. Ce matin : comment on travaille avec lui sur une vraie fonctionnalité. Explorer, planifier, spécifier, tests d’abord, relire le diff, déboguer. Et vous finirez par livrer la règle des conflits de réservation d’Escale, sans écrire une ligne de code vous-même, mais en prenant toutes les décisions. »

TRANSITION — « Le cycle de base d’abord. »`,
  `⏱ 10 min · EXPLORER, PLANIFIER, CODER, COMMITER (interactif)

OBJECTIF — Installer le cycle en quatre étapes et ce qu’on vérifie à chacune.

DIRE — « Ce cycle, vous le retrouverez dans la documentation des trois outils, sous des noms à peine différents. Il est simple, et pourtant c’est celui qu’on saute le plus. »

ANIMATION — Cliquer chaque étape. Lire « Ce que vous demandez » à voix haute, puis demander dans le Chat : « Qui saute cette étape d’habitude ? » Étape Planifier : insister sur « attends ma validation ». Étape Coder : « une étape du plan à la fois ».

DIRE (fin) — « Le conseil en bas est important : l’exploration remplit le contexte. On garde sa conclusion dans un fichier, et on code dans une session neuve. »

TRANSITION — « Comment chaque outil sépare réfléchir et modifier. »`,
  `⏱ 6 min · LE MODE PLAN

OBJECTIF — Montrer le mode plan dans les trois outils et ce qu’est un bon plan.

DIRE — « Copilot : l’agent Plan, dans le sélecteur du Chat. Claude Code : Maj+Tab jusqu’à plan mode. Codex : on passe les approbations en lecture seule et on demande un plan. Les noms changent, le principe est le même : l’agent lit, propose, et n’écrit rien. »

→ beat 1 — « Un bon plan : les fichiers touchés, les étapes vérifiables, les tests, les risques et les questions. »

→ beat 2 — « Et surtout : répondez à ses questions. Le “vas-y” sans lire, c’est la revue la moins chère que vous ratez. »

ATTENTION — Les menus évoluent vite : vérifier avant la session les noms exacts dans la version installée de chaque outil.

TRANSITION — « On peut aller plus loin que le plan : la spec. »`,
  `⏱ 10 min · PILOTÉ PAR LA SPEC

OBJECTIF — Présenter le développement piloté par la spec et deux outils open source.

DIRE — « Spec, plan, tâches, code. La spec dit quoi et pourquoi ; le plan dit comment ; les tâches découpent ; le code suit. L’intérêt avec un agent : chaque fichier est relu par vous avant l’étape suivante, et il reste dans le dépôt pour la prochaine session. »

→ beat 1 — « Spec Kit, de GitHub : des commandes dans l’agent, de constitution à implement. Il marche avec les trois outils. »

→ beat 2 — « OpenSpec : un dossier par changement, pensé pour faire évoluer un existant. »

→ beat 3 — « Et sans outil : un dossier specs, trois fichiers Markdown, une règle dans AGENTS.md. C’est ce qu’on fera en atelier, pour comprendre le mécanisme avant de l’outiller. »

ATTENTION — Étoiles relevées le 28 nov. 2026 : relancer gh api avant chaque session.

TRANSITION — « À quoi ressemble une spec d’Escale ? »`,
  `⏱ 8 min · LA SPEC D’ESCALE (interactif)

OBJECTIF — Montrer qu’une spec se complète par les questions de l’agent.

DIRE — « À gauche, deux critères au format Étant donné / Quand / Alors. À droite, ce que l’agent demande quand on lui dit : liste tes questions avant d’écrire du code. »

ANIMATION — Avant de cliquer chaque question, demander la réponse dans le Chat. Puis cliquer pour révéler la décision. La première (10:00 – 10:00) est le bogue classique des réservations.

DIRE (fin) — « Chacune de ces questions est un bogue que vous n’aurez pas. Et c’est l’agent qui les a trouvées : ce qu’il fait très bien, c’est lister des cas. »

TRANSITION — « Une fois la spec claire, les tests d’abord. »`,
  `⏱ 10 min · TDD PILOTÉ

OBJECTIF — Montrer le TDD avec un agent et ses deux pièges.

→ beat 1 — « Rouge : l’agent écrit les tests depuis la spec, vous les relisez, ils échouent pour la bonne raison, on commite. »

→ beat 2 — « Vert : l’agent implémente en boucle. C’est là qu’il est le plus fort : lire une erreur, corriger, relancer. »

→ beat 3 — « Remanier sous tests verts, et commit. »

→ beat 4 — « Deux pièges. Un : l’agent “corrige” le test pour passer au vert. Solution : verrouiller les fichiers de test pendant l’étape 2, avec une règle deny ou un hook, ce qu’on écrira cet après-midi. Deux : le test qui ne teste rien. Chaque assertion doit pouvoir échouer. »

TRANSITION — « Et si ça tourne mal ? Git. »`,
  `⏱ 7 min · GIT COMME FILET

OBJECTIF — Donner les cinq gestes git qui rendent les erreurs de l’agent bon marché.

DIRE — « Une branche par tâche, un commit à chaque vert, le diff avant d’accepter, revenir plutôt que réparer, et les worktrees pour deux pistes en parallèle, on les utilisera demain. »

DIRE (encadré) — « La règle des trois essais. Trois corrections sans progrès, on arrête : le contexte est pollué par les mauvaises pistes. Retour au dernier commit, session neuve, demande réécrite. C’est presque toujours plus rapide. »

TRANSITION — « Relire un diff : exercice. »`,
  `⏱ 8 min · REVUE DE DIFF (exercice interactif)

OBJECTIF — Entraîner l’œil à repérer ce qu’un agent glisse dans un diff « tout vert ».

DIRE — « L’agent dit : tous les tests passent. Trois pièges dans ce diff. Dites-moi dans le Chat quelle ligne cliquer. »

ANIMATION — Cliquer les lignes proposées par les participants. La fonction chevauche est correcte (carte verte) : utile pour montrer que tout n’est pas suspect. Pièges : moment dans package.json, catch vide, test d’acceptation inversé.

DIRE (fin) — « L’ordre de lecture : les fichiers touchés, puis les tests et les dépendances, puis le métier. Les dégâts sont rarement dans le code métier. »

TRANSITION — « Et quand ça casse vraiment : le débogage. »`,
  `⏱ 7 min · BOUCLE DE DÉBOGAGE

OBJECTIF — Donner une méthode de débogage avec un agent fondée sur des faits.

DIRE — « Cinq étapes : reproduire, capturer dans un test, faire lister des hypothèses sans corriger, vérifier, corriger. L’étape 3 change tout : sans elle, l’agent corrige la première idée qui lui vient. »

→ beat 1 — « La demande qui marche : l’erreur complète, pas un résumé ; un test ; trois hypothèses ; pas de correctif avant votre accord. »

→ beat 2 — « Le signal d’alarme : des if pour un cas précis, des try/catch partout. Il masque le symptôme. »

TRANSITION — « Pause. »`,
  `⏱ 15 min · PAUSE

DIRE — « Quinze minutes de pause. Au retour : une démo de quinze minutes, puis votre Atelier 3. »

ANIMATION — Lancer le minuteur. Vérifier que tout le monde est sur sa branche atelier3 au retour.`,
  `⏱ 12 min · DÉMO (partage d’écran)

OBJECTIF — Montrer le cycle complet sur une règle métier, avec les interventions du développeur.

ANIMATION — Partager l’écran. Faire la démo avec l’outil de son choix, sur la branche demo-annulation. Révéler chaque beat au moment correspondant.

→ beat 1 — Spec : trois critères ; laisser l’agent poser ses questions ; en trancher deux à voix haute.

→ beat 2 — Plan : corriger volontairement une hypothèse (il veut toucher la tarification).

→ beat 3 — Tests : en supprimer un qui ne peut pas échouer (toBeDefined).

→ beat 4 — Vert, git diff --stat, commit.

DIRE (fin) — « Combien de fois suis-je intervenu ? Écrivez-le dans le Chat. » (réponse attendue : 4 ou 5, et c’est le but.)

TRANSITION — « À vous. »`,
  `⏱ 75 min · ATELIER 3 (individuel)

OBJECTIF — Livrer la règle des conflits en pilotant l’agent à chaque décision.

DIRE — « Atelier 3, 75 minutes, en individuel. Vous livrez la règle des conflits de réservation, sans écrire de code vous-même. Quatre étapes : spec, plan, rouge, vert. Le critère important : dans git log, les tests rouges sont commités avant le code. »

ANIMATION — Lancer le minuteur. Points d’étape à 20, 40 et 65 minutes dans le Chat. Passer voir les écrans partagés à la demande.

ATTENTION — Ceux qui écrivent le code eux-mêmes « pour aller plus vite » : les ramener à l’objectif. Ceux bloqués à 40 min sans tests : npm run reprise -- 3a donne la spec complète.

TRANSITION — « Restitution. »`,
  `⏱ 8 min · RESTITUTION (2–3 volontaires)

OBJECTIF — Partager les questions de l’agent les plus utiles et les tests refusés.

DIRE — « Deux ou trois volontaires, deux minutes chacun. Votre question la plus utile, un test refusé, et ce que la revue de diff a attrapé. »

ANIMATION — Minuteur de 2 min par volontaire. Faire le lien avec la page des pièges si quelqu’un a vu un test modifié.

TRANSITION — « QCM. »`,
  `⏱ 6 min · QCM MODULE 4 (réponses dans le Chat)

DIRE — « Quatre questions. Répondez dans le Chat. »

ANIMATION — 20 secondes par question, révéler, faire expliquer par un volontaire.`,
  `⏱ 60 min · DÉJEUNER

DIRE — « Bon appétit ! Reprise à 13 h 30 : on apprend à l’agent vos savoir-faire avec les skills, et on lui pose des garde-fous avec les hooks. Atelier 3 pas terminé : npm run reprise -- 3. »`,
];
// @@NOTES-END
