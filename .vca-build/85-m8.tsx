// ─── Module 8 · L'écosystème open source ────────────────────────────────────
const M8_Divider: Page = () => (
  <Section
    n={8}
    title={
      <>
        L’écosystème
        <br />
        open source
      </>
    }
    sub="Des centaines de milliers d’étoiles pour des skills, des méthodes, des compresseurs de contexte. Ce qui vaut le détour, et comment l’installer sans risque."
    dur="J3 · 11:30 – 12:30"
    labs={<Tag tone="green" size={19}>Atelier 7 · Plugin mesuré</Tag>}
  >
    <SecItem n={1}>Le palmarès par catégorie, étoiles datées</SecItem>
    <SecItem n={2}>Six projets à connaître, et ce qu’ils changent</SecItem>
    <SecItem n={3}>Lire avant d’installer : une skill, un hook, un serveur MCP exécutent du code</SecItem>
    <SecItem n={4}>Atelier 7 : installer, mesurer, garder ou désinstaller</SecItem>
  </Section>
);
M8_Divider.transition = BLOOM;

// ─── Palmarès (interactif) ──────────────────────────────────────────────────
const M8_CATS: { name: string; icon: IconName; tone: Tone; repos: [string, number, string][] }[] = [
  {
    name: 'Skills et méthodes',
    icon: 'book',
    tone: 'violet',
    repos: [
      ['obra/superpowers', 328775, 'skills de méthode : brainstorm, plan, TDD, débogage'],
      ['affaan-m/everything-claude-code', 312207, 'agents, skills, hooks et commandes prêts à l’emploi'],
      ['multica-ai/andrej-karpathy-skills', 236519, 'règles de conduite inspirées de Karpathy'],
      ['anthropics/skills', 201768, 'skills officielles et spécification du format'],
      ['nextlevelbuilder/ui-ux-pro-max-skill', 155423, 'intelligence de design d’interface'],
      ['github/awesome-copilot', 41646, 'instructions, agents, skills pour Copilot'],
    ],
  },
  {
    name: 'Spec-driven',
    icon: 'doc',
    tone: 'blue',
    repos: [
      ['github/spec-kit', 152556, 'spec → plan → tâches → code'],
      ['Fission-AI/OpenSpec', 75939, 'propositions de changement sur l’existant'],
      ['gsd-build/get-shit-done', 64116, 'méthode de livraison par contexte frais'],
      ['bmad-code-org/BMAD-METHOD', 55857, 'équipe agile simulée par des agents'],
      ['eyaltoledano/claude-task-master', 28567, 'gestion de tâches pilotée par l’IA'],
    ],
  },
  {
    name: 'Contexte et tokens',
    icon: 'gauge',
    tone: 'teal',
    repos: [
      ['JuliusBrussee/caveman', 123451, 'réponses télégraphiques : moins de tokens en sortie'],
      ['thedotmack/claude-mem', 120326, 'mémoire persistante entre sessions'],
      ['headroomlabs-ai/headroom', 81046, 'compression des sorties d’outils volumineuses'],
      ['mksglu/context-mode', 34557, 'exécute en bac à sable, n’injecte que le résultat'],
      ['yamadashy/repomix', 29488, 'empaquette un dépôt en un fichier pour l’IA'],
      ['ccusage/ccusage', 19632, 'consommation et coût depuis les journaux locaux'],
    ],
  },
  {
    name: 'Orchestration',
    icon: 'org',
    tone: 'navy',
    repos: [
      ['ruvnet/ruflo', 82583, 'essaims d’agents (ex-claude-flow)'],
      ['BloopAI/vibe-kanban', 28845, 'tableau kanban d’agents en worktrees'],
      ['smtg-ai/claude-squad', 8879, 'plusieurs sessions d’agents dans le terminal'],
    ],
  },
  {
    name: 'Serveurs MCP',
    icon: 'plug',
    tone: 'green',
    repos: [
      ['upstash/context7', 65575, 'documentation à jour des bibliothèques'],
      ['ChromeDevTools/chrome-devtools-mcp', 59680, 'console, réseau, performance'],
      ['microsoft/playwright-mcp', 40237, 'piloter un navigateur'],
      ['github/github-mcp-server', 34810, 'issues, PR, CI'],
      ['oraios/serena', 31778, 'navigation sémantique du code'],
    ],
  },
  {
    name: 'Annuaires et outils',
    icon: 'archive',
    tone: 'yellow',
    repos: [
      ['hesreallyhim/awesome-claude-code', 58970, 'liste commentée de ressources'],
      ['anthropics/claude-plugins-official', 48524, 'marketplace officielle de plugins'],
      ['musistudio/claude-code-router', 38394, 'router les requêtes vers d’autres modèles'],
      ['davila7/claude-code-templates', 34249, 'catalogue de modèles installables'],
    ],
  },
];

const M8_Palmares: Page = () => {
  const [ci, setCi] = useState(0);
  const c = M8_CATS[ci];
  const max = 330000;
  return (
    <Frame mod={8} kind="actu">
      <Title>Le palmarès open source, par catégorie</Title>
      <Lede>Étoiles GitHub relevées le 28 nov. 2026. Une étoile mesure la popularité, pas la qualité ni la sécurité.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: 12 }}>
        {M8_CATS.map((q, i) => (
          <Btn key={q.name} icon={q.icon} ghost={i !== ci} size={19} onClick={() => setCi(i)} style={{ justifyContent: 'center', whiteSpace: 'normal' }}>
            {q.name}
          </Btn>
        ))}
      </div>
      <div key={ci} style={{ position: 'absolute', left: 120, top: 360, width: 1680, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {c.repos.map(([r, s, what], i) => (
          <div key={r} className={k('swap')} style={{ ...dl(i * 70), display: 'grid', gridTemplateColumns: '520px minmax(0, 1fr) 150px', gap: 20, alignItems: 'center' }}>
            <div>
              <div style={{ fontFamily: mono, fontSize: 21, fontWeight: 700, color: C.ink }}>{r}</div>
              <div style={{ fontSize: 18, color: C.muted }}>{what}</div>
            </div>
            <div style={{ height: 30, borderRadius: 8, background: C.panel, overflow: 'hidden' }}>
              <div className={A.grow} style={{ ...dl(i * 70), transformOrigin: 'left', width: `${(s / max) * 100}%`, height: '100%', background: STRONG[c.tone] }} />
            </div>
            <span style={{ fontFamily: mono, fontSize: 22, fontWeight: 700, color: T[c.tone].fg, textAlign: 'right' }}>★ {fr(s / 1000, 0)} k</span>
          </div>
        ))}
      </div>
      <div className={A.fade} style={{ position: 'absolute', left: 120, top: 960, fontSize: 18, color: C.faint, ...dl(500) }}>
        Relevé : gh api repos/&lt;dépôt&gt; --jq .stargazers_count · périssable, à relancer avant chaque session.
      </div>
    </Frame>
  );
};

// ─── Six projets à connaître ────────────────────────────────────────────────
const M8_FOCUS: { name: string; icon: IconName; tone: Tone; what: string; gain: string; mesure: string }[] = [
  { name: 'Superpowers', icon: 'book', tone: 'violet', what: 'Une bibliothèque de skills de méthode : brainstorm, plan, TDD, débogage systématique, revue.', gain: 'Le workflow du Jour 2, empaqueté et déclenché automatiquement.', mesure: 'L’agent pose-t-il plus de questions ? Écrit-il les tests d’abord ?' },
  { name: 'Spec Kit', icon: 'doc', tone: 'blue', what: 'Des commandes pour passer de la spec au plan, aux tâches, au code.', gain: 'Une spec versionnée qui survit à la session.', mesure: 'Combien de questions tranchées avant le code ?' },
  { name: 'Headroom', icon: 'layers', tone: 'teal', what: 'Compresse les sorties volumineuses (journaux, JSON, pages) avant qu’elles n’entrent dans le contexte ; l’original reste récupérable.', gain: 'Des sessions plus longues avant compaction.', mesure: 'Tokens consommés sur la même tâche, avec et sans.' },
  { name: 'context-mode', icon: 'terminal', tone: 'navy', what: 'Exécute commandes et analyses dans un bac à sable, indexe les sorties, n’injecte que la réponse.', gain: 'Un test qui crache 5 000 lignes ne pollue plus la session.', mesure: 'Contexte occupé après une session de débogage.' },
  { name: 'claude-mem', icon: 'archive', tone: 'pink', what: 'Capture ce qui se passe dans les sessions et le réinjecte dans les suivantes.', gain: 'Moins de « rappelle-toi que… » en début de session.', mesure: 'La mémoire injectée est-elle juste et utile ?' },
  { name: 'ccusage', icon: 'chart', tone: 'yellow', what: 'Lit les journaux locaux et calcule tokens et coût par jour, session, modèle.', gain: 'Savoir ce que coûte votre façon de travailler.', mesure: 'C’est l’instrument de mesure de l’Atelier 7.' },
];

const M8_Focus: Page = () => {
  const [sel, setSel] = useState(0);
  const f = M8_FOCUS[sel];
  return (
    <Frame mod={8}>
      <Title>Six projets à connaître, et ce qu’ils changent</Title>
      <Lede>Choisis pour leur effet sur le quotidien, pas pour leurs étoiles. Cliquez un projet.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 560, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 14 }}>
        {M8_FOCUS.map((p, i) => {
          const on = sel === i;
          return (
            <div key={p.name} role="button" data-osd-interactive onClick={() => setSel(i)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, padding: '16px 16px', borderRadius: 18, background: on ? T[p.tone].bg : C.card, boxShadow: on ? `inset 0 0 0 3px ${STRONG[p.tone]}` : SHADOW_SM, transition: `all 250ms ${EASE}` }}>
              <IconTile name={p.icon} tone={p.tone} size={46} solid={on} />
              <span style={{ fontFamily: display, fontWeight: 800, fontSize: 22, color: C.navy }}>{p.name}</span>
            </div>
          );
        })}
      </div>
      <div key={sel} className={k('swap')} style={{ position: 'absolute', left: 740, top: 262, width: 1060, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Card icon={f.icon} tone={f.tone} title={f.name} size={24} pad={28}>
          {f.what}
        </Card>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 18 }}>
          <Card icon="trend" tone="green" title="Ce que vous y gagnez" size={21} pad={22}>
            {f.gain}
          </Card>
          <Card icon="flask" tone="navy" title="Ce que vous mesurez" size={21} pad={22}>
            {f.mesure}
          </Card>
        </div>
      </div>
      <div className={A.fade} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(400) }}>
        <Callout tone="yellow" icon="alert" title="Portabilité : à vérifier projet par projet" size={22}>
          Beaucoup sont nés pour Claude Code ; certains couvrent aussi Copilot et Codex, via les skills ou MCP. Le README fait foi, à la date du jour.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Lire avant d'installer ─────────────────────────────────────────────────
const M8_Lire: Page = () => (
  <Frame mod={8} kind="exercice">
    <Title>Lire avant d’installer : vous donnez les clés de votre poste</Title>
    <Lede>Un plugin peut contenir des hooks et des serveurs MCP : du code exécuté avec vos droits, à chaque action de l’agent.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1060 }}>
      <Checklist>
        <CheckItem id="m8a" size={23}>Qui maintient ? Dernier commit, issues traitées, licence</CheckItem>
        <CheckItem id="m8b" size={23}>Les hooks : quels scripts, sur quels événements ?</CheckItem>
        <CheckItem id="m8c" size={23}>Les serveurs MCP : quel réseau, quels fichiers, quels jetons ?</CheckItem>
        <CheckItem id="m8d" size={23}>Les scripts d’installation : que lancent-ils ?</CheckItem>
        <CheckItem id="m8e" size={23}>Une version épinglée, pas la branche principale</CheckItem>
        <CheckItem id="m8f" size={23}>Essai dans un dépôt de test, pas sur le code client</CheckItem>
        <CheckItem id="m8g" size={23}>Désinstallation propre : où a-t-il écrit ?</CheckItem>
      </Checklist>
    </div>
    <div style={{ position: 'absolute', left: 1240, top: 262, width: 560, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="star" tone="yellow" title="Les étoiles ne sont pas un audit" size={21} pad={22} cls={A.right} style={dl(200)}>
        Un dépôt populaire peut changer de mains, ou publier une version piégée. On relit à chaque mise à jour.
      </Card>
      <Card icon="bot" tone="violet" title="Faites lire l’agent" size={21} pad={22} cls={A.right} style={dl(350)}>
        <Pr>liste tout ce que ce plugin exécute, lit et envoie sur le réseau</Pr>, en lecture seule. Puis vérifiez vous-même les points cités.
      </Card>
      <Callout tone="coral" icon="shield" title="En entreprise" size={21} cls={A.right} style={dl(500)}>
        Une liste de plugins validés, une marketplace interne, et les autres bloqués par la configuration gérée.
      </Callout>
    </div>
  </Frame>
);

// ─── Atelier 7 ──────────────────────────────────────────────────────────────
const M8_Lab: Page = () => (
  <LabPage
    mod={8}
    n="7"
    title="Installer un outil, mesurer, décider"
    defi="plugin"
    who="Individuel · 30 min"
    objective={
      <>
        Choisir un projet de la liste compatible avec votre outil, l’installer <strong>après l’avoir lu</strong>, et mesurer son effet sur <strong>la même tâche</strong>, avant et après.
      </>
    }
    where={
      <>
        JOURNAL.md : fiche de lecture (7 points)
        <br />
        Mesure A / B : tokens, tours, résultat
        <br />
        Décision : garder ou désinstaller
      </>
    }
    minutes={30}
    crit={
      <>
        <CheckItem id="l7a" size={21}>Fiche de lecture remplie avant l’installation</CheckItem>
        <CheckItem id="l7b" size={21}>Mesure avant / après sur la même tâche</CheckItem>
        <CheckItem id="l7c" size={21}>Décision argumentée, outil retiré si inutile</CheckItem>
      </>
    }
    suivi="Points d’étape à 8 min (projet choisi et lu ?), 18 min (mesure A faite ?), 27 min (décision ?)."
  >
    <WStep n={1}>
      <strong>Lire</strong> · Un projet compatible (README) ; fiche de lecture avec l’agent en lecture seule.
    </WStep>
    <WStep n={2}>
      <strong>Mesurer A</strong> · Tâche de référence : <Ic>npm run tache:mesure</Ic> puis <Pr>trouve pourquoi ce test échoue</Pr>.
    </WStep>
    <WStep n={3}>
      <strong>Installer, mesurer B</strong> · Version épinglée, session neuve, même tâche.
    </WStep>
    <WStep n={4}>
      <strong>Décider</strong> · Tokens, tours, qualité : on garde, ou on désinstalle proprement.
    </WStep>
  </LabPage>
);

const M8_Dejeuner: Page = () => <BreakPage mod={8} title="Déjeuner" back="Reprise à 13 h 30 : qualité, sécurité, coûts, puis votre projet final." minutes={60} icon="smile" />;

// @@PAGES-BEGIN
export const __pages = [M8_Divider, M8_Palmares, M8_Focus, M8_Lire, M8_Lab, M8_Dejeuner];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 8 · 11:30

OBJECTIF — Annoncer le module : l’écosystème open source autour des agents de code.

DIRE — « Module 8. Autour de ces outils, la communauté a construit énormément : des skills, des méthodes, des outils pour économiser du contexte, des serveurs MCP. Certains dépôts ont plus de 300 000 étoiles. On fait le tour, on en retient six, et on apprend à installer sans se mettre en danger. »

TRANSITION — « Le palmarès. »`,
  `⏱ 8 min · LE PALMARÈS (interactif)

OBJECTIF — Donner une carte de l’écosystème par catégorie.

ANIMATION — Cliquer les six catégories. Commenter une ligne par catégorie : Superpowers, Spec Kit, Headroom et context-mode, vibe-kanban, Context7, la marketplace officielle.

DIRE — « Une étoile mesure la popularité. Pas la qualité, et encore moins la sécurité. »

ATTENTION — Étoiles relevées le 28 nov. 2026 avec gh api : relancer avant chaque session et redater la page. Les noms de dépôts changent parfois (ruflo s’appelait claude-flow).

TRANSITION — « Six projets à connaître. »`,
  `⏱ 10 min · SIX PROJETS (interactif)

OBJECTIF — Comprendre ce que six projets changent au quotidien, et comment le mesurer.

ANIMATION — Cliquer chaque projet. Pour chacun : ce qu’il fait, ce qu’on y gagne, ce qu’on mesure. Pour Headroom et context-mode : « ils s’attaquent au problème du Jour 1, le budget de contexte ». Pour ccusage : « l’instrument de mesure de l’atelier ».

DIRE (encadré) — « Beaucoup sont nés pour Claude Code. Certains couvrent Copilot et Codex, souvent via les skills ou MCP. Le README fait foi. »

ATTENTION — Vérifier la compatibilité de chaque projet avec les outils des participants avant la session, et préparer la liste pour l’atelier.

TRANSITION — « Avant d’installer quoi que ce soit : lire. »`,
  `⏱ 6 min · LIRE AVANT D’INSTALLER

OBJECTIF — Donner une checklist de lecture d’un plugin, d’une skill ou d’un serveur MCP.

DIRE — « Un plugin, c’est du code exécuté avec vos droits, à chaque action. Sept points à vérifier. » (Cocher les points en les commentant.)

DIRE (cartes) — « Les étoiles ne sont pas un audit. Faites lire l’agent, en lecture seule, puis vérifiez. Et en entreprise : une liste blanche, une marketplace interne. »

TRANSITION — « À vous : installer, mesurer, décider. »`,
  `⏱ 30 min · ATELIER 7 (individuel)

OBJECTIF — Installer un outil open source après l’avoir lu, et mesurer son effet.

DIRE — « Atelier 7, 30 minutes. Vous choisissez un projet compatible avec votre outil, vous le lisez, vous mesurez une tâche de référence sans, puis avec. Et vous décidez : garder ou désinstaller. Les deux réponses sont bonnes si elles sont mesurées. »

ANIMATION — Lancer le minuteur. Coller dans le Chat la liste des projets compatibles par outil, préparée la veille.

ATTENTION — Pas d’installation globale sur un poste client sans accord. En cas de doute, ccusage (lecture seule des journaux) ou une skill de Superpowers suffisent.

TRANSITION — « Déjeuner. »`,
  `⏱ 60 min · DÉJEUNER

DIRE — « Bon appétit ! Reprise à 13 h 30 : qualité, sécurité et coûts, puis votre projet final. Notez dans le Chat ce que votre mesure a donné : j’en lirai deux ou trois au retour. »`,
];
// @@NOTES-END
