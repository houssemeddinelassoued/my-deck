// ─── Module 10 · Projet final ───────────────────────────────────────────────
const M10_Divider: Page = () => (
  <Section
    n={10}
    title={
      <>
        Projet final :
        <br />
        de l’issue à la PR
      </>
    }
    sub="Une vraie fonctionnalité d’Escale, avec tout le harnais construit en trois jours. Vous décidez, l’agent exécute, vous livrez."
    dur="J3 · 14:15 – 16:45"
    labs={<Tag tone="green" size={19}>Projet individuel · restitution</Tag>}
  >
    <SecItem n={1}>Le brief : la liste d’attente</SecItem>
    <SecItem n={2}>Le parcours conseillé, et les points d’étape</SecItem>
    <SecItem n={3}>1 h 40 de projet, plus une pause de 15 minutes</SecItem>
    <SecItem n={4}>Restitution : 2 ou 3 volontaires montrent leur PR</SecItem>
  </Section>
);
M10_Divider.transition = BLOOM;

// ─── Le brief ───────────────────────────────────────────────────────────────
const M10_Brief: Page = () => (
  <Frame mod={10}>
    <Title>Le brief : la liste d’attente d’Escale</Title>
    <Lede>Une issue réelle du dépôt, à livrer en pull request. Les règles sont incomplètes exprès : à vous de les faire préciser.</Lede>
    <CodeDark file="Issue #88 · Liste d’attente" size={20} cls={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 860 }}>
      <Cf>## Besoin</Cf>
      {'\n'}Quand un créneau est complet, je veux m’inscrire{'\n'}en liste d’attente. Si une place se libère, le{'\n'}premier inscrit est prévenu et a 30 min pour{'\n'}confirmer ; sinon, on passe au suivant.
      {'\n\n'}
      <Cf>## Critères</Cf>
      {'\n'}- API : inscription, désinscription, position{'\n'}- Domaine : promotion à l’annulation{'\n'}- Interface : bouton « Liste d’attente »{'\n'}- Notification : simulée (journal)
    </CodeDark>
    <div style={{ position: 'absolute', left: 1040, top: 262, width: 760, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className={A.right} style={{ fontSize: 22, fontWeight: 700, color: C.navy }}>
        Ce que la PR doit montrer
      </div>
      <Row2 icon="doc" tone="blue" title="Une spec avec les questions tranchées" d={100}>
        specs/liste-attente/ : spec, plan, tâches
      </Row2>
      <Row2 icon="flask" tone="coral" title="Des tests rouges avant le code" d={180}>
        visible dans git log ; npm run garde vert
      </Row2>
      <Row2 icon="pointer" tone="green" title="Un test e2e du parcours" d={260}>
        écrit avec l’aide de Playwright MCP
      </Row2>
      <Row2 icon="eye" tone="violet" title="Une relecture par votre sous-agent" d={340}>
        ses remarques, et ce que vous en avez fait
      </Row2>
      <Row2 icon="gauge" tone="navy" title="Vos chiffres dans JOURNAL.md" d={420}>
        sessions, tokens (ou quota), interventions
      </Row2>
    </div>
  </Frame>
);

// ─── Le parcours conseillé ──────────────────────────────────────────────────
const M10_STEPS: { t: string; dur: string; title: string; tone: Tone; icon: IconName; txt: string }[] = [
  { t: '14:30', dur: '25 min', title: 'Spec et plan', tone: 'blue', icon: 'doc', txt: 'Skill regle-metier, questions de l’agent, plan relu.' },
  { t: '14:55', dur: '20 min', title: 'Tests rouges', tone: 'coral', icon: 'flask', txt: 'Domaine et API, relus, commités. Hook de garde actif.' },
  { t: '15:15', dur: '15 min', title: 'Domaine au vert', tone: 'violet', icon: 'code', txt: 'L’explorateur au besoin ; une tâche, un commit.' },
  { t: '15:45', dur: '25 min', title: 'API et interface', tone: 'teal', icon: 'layers', txt: 'En parallèle dans un worktree si vous êtes à l’aise.' },
  { t: '16:10', dur: '15 min', title: 'E2E, relecture, PR', tone: 'green', icon: 'git', txt: 'Playwright MCP, relecteur, corrections, PR.' },
];

const M10_Parcours: Page = () => (
  <Frame mod={10}>
    <Title>Le parcours conseillé, et ce qui compte</Title>
    <Lede>Pause 15:30 – 15:45. Mieux vaut une PR incomplète et propre qu’une PR que vous ne savez pas expliquer.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 18 }}>
      {M10_STEPS.map((s, i) => (
        <div key={s.title} className={A.in} style={{ ...dl(i * 110), background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '20px 20px', borderTop: `7px solid ${STRONG[s.tone]}`, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <IconTile name={s.icon} tone={s.tone} size={48} />
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: mono, fontSize: 20, fontWeight: 700, color: C.navy }}>{s.t}</div>
              <div style={{ fontSize: 16, color: C.muted }}>{s.dur}</div>
            </div>
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, color: C.ink }}>{s.title}</div>
          <div style={{ fontSize: 19, lineHeight: 1.4, color: C.soft }}>{s.txt}</div>
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 120, top: 640, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 22 }}>
      <Card icon="chat" tone="yellow" title="Bloqué plus de 10 minutes ?" size={21} pad={22} cls={A.in} style={dl(600)}>
        Un message dans le Chat ; je viens voir votre écran partagé.
      </Card>
      <Card icon="git" tone="navy" title="Points de reprise" size={21} pad={22} cls={A.in} style={dl(700)}>
        <Ic>npm run reprise -- p1</Ic> (spec) à <Ic>p3</Ic> (domaine vert) si le temps file.
      </Card>
      <Card icon="star" tone="violet" title="Bonus" size={21} pad={22} cls={A.in} style={dl(800)}>
        Confier l’interface à un agent cloud depuis une issue, et comparer sa PR à la vôtre.
      </Card>
    </div>
  </Frame>
);

// ─── Le projet ──────────────────────────────────────────────────────────────
const M10_Lab: Page = () => (
  <LabPage
    mod={10}
    n="P"
    title="La liste d’attente, de l’issue à la pull request"
    defi="livrer"
    who="Individuel · 14:30 – 16:25, pause comprise"
    objective={
      <>
        Livrer l’issue #88 en PR avec <strong>tout le harnais</strong> : spec, tests rouges d’abord, skill, hook, MCP, relecteur. Vous prenez les décisions ; l’agent écrit.
      </>
    }
    where={
      <>
        PR sur votre dépôt, branche <Ic>projet</Ic>
        <br />
        <PathChip size={19}>specs/liste-attente/</PathChip>
        <br />
        JOURNAL.md : chiffres et décisions
      </>
    }
    minutes={115}
    crit={
      <>
        <CheckItem id="pa" size={21}>npm run test:projet vert</CheckItem>
        <CheckItem id="pb" size={21}>git log : tests rouges avant le code</CheckItem>
        <CheckItem id="pc" size={21}>PR : résumé, e2e, remarques du relecteur</CheckItem>
      </>
    }
    suivi="Points d’étape à 14:55 (spec ?), 15:15 (tests rouges ?), 16:10 (domaine et API verts ?), 16:25 (PR ?)."
  >
    <WStep n={1}>
      <strong>Spécifier</strong> · skill regle-metier, questions tranchées, plan relu.
    </WStep>
    <WStep n={2}>
      <strong>Tester d’abord</strong> · rouges, relus, commités ; garde active.
    </WStep>
    <WStep n={3}>
      <strong>Implémenter</strong> · domaine, API, interface ; sous-agents et worktree au besoin.
    </WStep>
    <WStep n={4}>
      <strong>Livrer</strong> · e2e via MCP, relecteur, PR, JOURNAL.md.
    </WStep>
  </LabPage>
);

const M10_Pause: Page = () => <BreakPage mod={10} title="Pause" back="Reprise à 15 h 45 : API et interface, puis la PR." minutes={15} />;

// ─── Restitution ────────────────────────────────────────────────────────────
const M10_Restit: Page = () => (
  <Frame mod={10} kind="synthese">
    <Title>Restitution : votre PR à l’écran</Title>
    <Lede>Deux ou trois volontaires, cinq minutes chacun, écran partagé. Les autres réagissent dans le Chat.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1040, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Row2 icon="git" tone="violet" title="La PR : résumé, tests, e2e" d={100}>
        Ce qui est livré, ce qui ne l’est pas, et pourquoi.
      </Row2>
      <Row2 icon="chat" tone="blue" title="La décision qui a tout changé" d={200}>
        Une question tranchée, un plan corrigé, une dépendance refusée.
      </Row2>
      <Row2 icon="eye" tone="green" title="Ce que le harnais a attrapé" d={300}>
        Le hook, le relecteur, un test : qu’auraient-ils laissé passer sans vous ?
      </Row2>
      <Row2 icon="gauge" tone="navy" title="Vos chiffres" d={400}>
        Sessions, tokens ou quota, nombre d’interventions.
      </Row2>
    </div>
    <div style={{ position: 'absolute', left: 1220, top: 262, width: 580, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Timer id="restit-projet" minutes={5} label="Volontaire" compact cls={A.right} style={dl(200)} />
      <Callout tone="yellow" icon="bulb" title="Pour les autres" size={21} cls={A.right} style={dl(350)}>
        Dans le Chat : une chose que vous reprenez de cette PR dans votre propre travail.
      </Callout>
    </div>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [M10_Divider, M10_Brief, M10_Parcours, M10_Lab, M10_Pause, M10_Restit];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 10 · 14:15

OBJECTIF — Lancer le projet final.

DIRE — « Module 10 : le projet final. Une vraie fonctionnalité, la liste d’attente, de l’issue à la pull request. Vous avez tout : la méthode du Jour 2, la skill, le hook, MCP, le relecteur. Vous décidez, l’agent exécute, vous livrez. »

TRANSITION — « Le brief. »`,
  `⏱ 8 min · LE BRIEF

OBJECTIF — Présenter l’issue et ce que la PR doit montrer.

DIRE — « L’issue 88. Les règles sont incomplètes exprès : que se passe-t-il si le premier ne confirme pas ? si deux places se libèrent ? si l’inscrit a déjà une réservation au même moment ? C’est à l’agent de vous poser ces questions, et à vous de trancher. »

DIRE (droite) — « La PR doit montrer cinq choses : la spec, les tests rouges d’abord, un test e2e, une relecture, vos chiffres. »

TRANSITION — « Le parcours conseillé. »`,
  `⏱ 5 min · LE PARCOURS

OBJECTIF — Donner un découpage horaire et les filets de sécurité.

DIRE — « Cinq étapes, avec des heures. Pause de 15 h 30 à 15 h 45. Et une règle : une PR incomplète mais propre vaut mieux qu’une PR complète que vous ne pouvez pas expliquer. »

DIRE (cartes) — « Bloqué plus de dix minutes : le Chat. Le temps file : les points de reprise. Et un bonus pour ceux qui vont vite : confier l’interface à un agent cloud et comparer. »

TRANSITION — « C’est parti. »`,
  `⏱ 115 min · PROJET FINAL (individuel, pause comprise) · 14:30 – 16:25

OBJECTIF — Livrer une fonctionnalité complète avec tout le harnais.

DIRE — « Jusqu’à 16 h 25, pause comprise. Je lance le minuteur. Je passe voir les écrans à la demande ; points d’étape dans le Chat aux heures du parcours. »

ANIMATION — Lancer le minuteur. À 15:30, afficher la page Pause, puis revenir ici à 15:45. Aux points d’étape, demander un mot dans le Chat (« spec », « rouge », « vert », « PR »).

ATTENTION — Repérer pendant le projet 2 ou 3 volontaires aux parcours différents (un qui a tout livré, un qui a fait un choix intéressant, un qui a été sauvé par le harnais) et leur proposer de présenter.

TRANSITION — « Restitution. »`,
  `⏱ 15 min · PAUSE

DIRE — « Quinze minutes de pause. Laissez votre session ouverte : on reprend exactement où vous en êtes. »`,
  `⏱ 20 min · RESTITUTION (2–3 volontaires, 5 min chacun)

OBJECTIF — Partager des PR réelles et ce que le harnais a apporté.

DIRE — « Deux ou trois volontaires, cinq minutes chacun, écran partagé. Votre PR, la décision qui a tout changé, ce que le harnais a attrapé, vos chiffres. Les autres : dans le Chat, une chose que vous reprenez. »

ANIMATION — Minuteur de 5 minutes par volontaire. Après chacun, lire une ou deux réactions du Chat.

TRANSITION — « Il est temps de conclure. »`,
];
// @@NOTES-END
