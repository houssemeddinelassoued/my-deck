// ─── Module 3 (2/2) · Agent, MCP, CLI, personnalisation, github.com, admin ───

// ─── Le mode Agent : une boucle outillée ────────────────────────────────────
const AG_STEPS: { icon: IconName; t: string; s: string; x: number; y: number }[] = [
  { icon: 'chat', t: 'Votre demande', s: 'objectif + contraintes', x: 150, y: 470 },
  { icon: 'list', t: 'Planifier', s: 'découper la tâche', x: 560, y: 300 },
  { icon: 'tool', t: 'Agir avec des outils', s: 'lire, éditer, terminal, MCP', x: 980, y: 300 },
  { icon: 'eye', t: 'Observer', s: 'sortie des tests, erreurs', x: 980, y: 640 },
  { icon: 'loop', t: 'Corriger', s: 'et recommencer', x: 560, y: 640 },
];
const M3_Agent: Page = () => (
  <Frame mod={3} beats={5}>
    <Title>Le mode Agent : une boucle, des outils, votre accord</Title>
    <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
      <Arrow x1={390} y1={500} x2={555} y2={380} color={C.rasp} n={1} curve={-30} />
      <Arrow x1={800} y1={370} x2={975} y2={370} color={C.rasp} n={2} />
      <Arrow x1={1100} y1={450} x2={1100} y2={635} color={C.rasp} n={3} />
      <Arrow x1={975} y1={710} x2={800} y2={710} color={C.rasp} n={4} />
      <Arrow x1={680} y1={635} x2={680} y2={455} color={C.rasp} n={4} d={400} />
    </svg>
    {AG_STEPS.map((s, i) => (
      <div key={s.t} className={i === 0 ? A.pop : b.pop(Math.min(i, 4))} style={{ position: 'absolute', left: s.x, top: s.y, width: 240, ...dl(i === 4 ? 300 : 0) }}>
        <div style={{ boxSizing: 'border-box', minHeight: 150, padding: '18px 20px 20px', background: i === 0 ? C.deep : C.rasp, color: '#fff' }}>
          <Icon name={s.icon} size={40} color={C.aqua} />
          <div style={{ marginTop: 10, fontSize: 26, fontWeight: 700, lineHeight: 1.15 }}>{s.t}</div>
          <div style={{ fontSize: 19, opacity: 0.9 }}>{s.s}</div>
        </div>
      </div>
    ))}
    <div style={{ position: 'absolute', left: 1320, top: 230, width: 480, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="tool" title="Les outils (tools)" size={22} pad={24} cls={A.in} style={dl(200)}>
        Lire et chercher dans les fichiers, éditer, lancer une commande ou les tests, appeler un serveur MCP. C’est ce qui rend l’agent autonome.
      </Card>
      <Card icon="hand" title="Les approbations" size={22} pad={24} cls={b.on(5)}>
        Une commande terminal ou un outil sensible attend votre accord. Vous relisez chaque modification avant de la garder.
      </Card>
    </div>
  </Frame>
);

// ─── MCP ────────────────────────────────────────────────────────────────────
const M3_MCP: Page = () => (
  <Frame mod={3} beats={3}>
    <Title>MCP : brancher l’agent sur vos outils</Title>
    <Lede>Model Context Protocol : un standard ouvert pour donner à un agent des outils et des données externes.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 860 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <div className={A.pop} style={{ width: 230, height: 150, background: C.rasp, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <Icon name="bot" size={44} color="#fff" />
          <span style={{ fontSize: 24, fontWeight: 700 }}>Agent (client)</span>
        </div>
        <FlowArrow w={90} color={C.rasp} dashed />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {(
            [
              ['github', 'Serveur MCP GitHub', 'issues, PR, dépôts', 1],
              ['database', 'Serveur base de données', 'schéma, requêtes en lecture', 2],
              ['globe', 'Serveur documentation', 'doc à jour d’une bibliothèque', 3],
            ] as [string, string, string, number][]
          ).map(([ic, t, s, beat]) => (
            <div key={t} className={b.left(beat)} style={{ width: 420, padding: '14px 18px', background: C.card, boxShadow: `${SHADOW}, inset 6px 0 0 ${C.teal}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {ic === 'github' ? <AppTile id="github" size={34} /> : <Icon name={ic as IconName} size={30} color={C.teal} />}
                <span style={{ fontSize: 24, fontWeight: 700, color: C.ink }}>{t}</span>
              </div>
              <div style={{ marginTop: 4, fontSize: 20, color: C.muted }}>{s}</div>
            </div>
          ))}
        </div>
      </div>
      <Callout tone="coral" icon="shield" title="Sécurité" size={22} cls={A.in} style={{ marginTop: 40, ...dl(500) }}>
        N’installez que des serveurs de confiance, avec le moins de droits possible : un outil MCP agit en votre nom. En organisation, une politique peut interdire MCP.
      </Callout>
    </div>
    <Code title=".vscode/mcp.json" size={21} cls={A.right} style={{ position: 'absolute', left: 1050, top: 300, width: 750, ...dl(300) }}>
      {'{\n  '}
      <Jk>"servers"</Jk>
      {': {\n    '}
      <Jk>"github"</Jk>
      {': {\n      '}
      <Jk>"type"</Jk>: <Js>"http"</Js>
      {',\n      '}
      <Jk>"url"</Jk>: <Js>"https://api.githubcopilot.com/mcp/"</Js>
      {'\n    }\n  }\n}'}
    </Code>
    <div className={A.fade} style={{ position: 'absolute', left: 1050, top: 690, width: 750, fontSize: 22, lineHeight: 1.45, color: C.soft, ...dl(600) }}>
      Un serveur expose des <strong>outils</strong> (actions), des <strong>ressources</strong> (données) et des <strong>prompts</strong>. Copilot CLI se configure avec <Ic>/mcp</Ic>.
    </div>
  </Frame>
);

// ─── Sessions, sous-agents, délégation ──────────────────────────────────────
const M3_Sessions: Page = () => (
  <Frame mod={3}>
    <Title>Sessions d’agent, sous-agents, délégation</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <Card icon="layers" title="Gérer ses sessions" size={23} pad={28} cls={A.in} style={{ height: 420, ...dl(100) }}>
        La vue des sessions d’agent liste ce qui tourne : en local dans l’IDE, dans le CLI, ou dans le cloud. On reprend, on arrête, on archive. Un sujet = une session.
      </Card>
      <Card icon="split" title="Déléguer à un sous-agent" size={23} pad={28} cls={A.in} style={{ height: 420, ...dl(220) }}>
        L’agent principal confie une sous-tâche (explorer le code, chercher une info) à un sous-agent qui a <strong>sa propre fenêtre de contexte</strong>. Seul le résultat revient : le contexte principal reste léger.
      </Card>
      <Card icon="cloud" title="Confier à l’agent cloud" size={23} pad={28} cls={A.in} style={{ height: 420, ...dl(340) }}>
        Assignez une issue à Copilot, ou <Ic>/delegate</Ic> depuis le CLI : l’agent travaille sur GitHub, dans un environnement isolé, et ouvre une pull request que vous relisez.
      </Card>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 700, width: 1680, display: 'flex', alignItems: 'center', gap: 0, ...dl(500) }}>
      {['Contexte principal saturé', 'Sous-agent : recherche dans 40 fichiers', '« Le prix est calculé dans trajets.js, ligne 31 »', 'Contexte principal : une ligne de plus'].map((t, i) => (
        <Fragment key={t}>
          <div style={{ flex: 1, boxSizing: 'border-box', minHeight: 110, padding: '16px 20px', background: i % 2 ? C.panel : C.card, boxShadow: SHADOW, fontSize: 22, lineHeight: 1.35, color: C.ink, display: 'flex', alignItems: 'center' }}>{t}</div>
          {i < 3 ? <FlowArrow w={60} color={C.rasp} /> : null}
        </Fragment>
      ))}
    </div>
    <Callout tone="violet" icon="flag" title="À l’examen" size={22} cls={A.in} style={{ position: 'absolute', left: 120, top: 860, width: 1680, ...dl(650) }}>
      Sous-agents = optimiser l’usage du contexte. Agent cloud = tâche autonome qui aboutit à une pull request.
    </Callout>
  </Frame>
);

// ─── Copilot CLI ────────────────────────────────────────────────────────────
const TL = ({ c = 'out', children, d = 0 }: { c?: 'cmd' | 'out' | 'ai' | 'ask' | 'dim'; children: ReactNode; d?: number }) => {
  const col = { cmd: '#E8EEEE', out: '#B9C7C8', ai: C.aqua, ask: '#F2C230', dim: '#7D8B8D' }[c];
  return (
    <div className={A.in} style={{ fontFamily: mono, fontSize: 22, lineHeight: 1.6, color: col, whiteSpace: 'pre-wrap', animationDuration: '400ms', ...dl(d) } as CSSProperties}>
      {c === 'cmd' ? <span style={{ color: C.aqua }}>$ </span> : null}
      {children}
    </div>
  );
};
const Term = ({ children }: { children: ReactNode }) => (
  <div style={{ marginTop: 22, height: 520, boxSizing: 'border-box', padding: '20px 26px', background: '#1E2A2C', overflow: 'hidden' }}>{children}</div>
);

const M3_CLI: Page = () => (
  <Frame mod={3}>
    <Title>Copilot CLI : l’agent dans votre terminal</Title>
    <Tabs initial="install" style={{ position: 'absolute', left: 120, top: 200, width: 1100 }}>
      <div className={A.in} style={{ display: 'flex', gap: 10 }}>
        <TabBtn id="install" icon="download">Installer</TabBtn>
        <TabBtn id="inter" icon="chat">Interactif</TabBtn>
        <TabBtn id="prog" icon="bolt">Programmatique</TabBtn>
        <TabBtn id="script" icon="code">Scripts et fichiers</TabBtn>
      </div>
      <TabPane id="install">
        <Term>
          <TL c="dim"># Node.js 22+ et npm 10+</TL>
          <TL c="cmd" d={150}>npm install -g @github/copilot</TL>
          <TL d={350}>added 1 package in 6s</TL>
          <TL c="cmd" d={600}>cd covoit-copilot && copilot</TL>
          <TL c="ask" d={850}>? Faire confiance aux fichiers de ce dossier ? (Oui / Oui, toujours / Non)</TL>
          <TL c="cmd" d={1100}>/login</TL>
          <TL c="ai" d={1300}>Connecté en tant que @vous · modèle : auto</TL>
        </Term>
      </TabPane>
      <TabPane id="inter">
        <Term>
          <TL c="cmd">Explique la structure de ce projet en 5 lignes</TL>
          <TL c="ai" d={250}>● Lecture de package.json, src/, test/…</TL>
          <TL c="ai" d={450}>Covoit est une petite API Node sans dépendance : src/trajets.js (règles), src/server.js (routes HTTP)…</TL>
          <TL c="cmd" d={800}>Lance les tests et résume les échecs</TL>
          <TL c="ask" d={1050}>? Exécuter « npm test » ? (Oui / Oui pour cette session / Non)</TL>
          <TL c="ai" d={1300}>1 échec : prixParPassager avec 0 place (division par zéro).</TL>
        </Term>
      </TabPane>
      <TabPane id="prog">
        <Term>
          <TL c="dim"># Une demande, une réponse, sans session : idéal pour un script ou la CI</TL>
          <TL c="cmd" d={150}>copilot -p "Résume les scripts npm de ce projet"</TL>
          <TL c="ai" d={450}>test : node --test · start : node src/server.js</TL>
          <TL c="dim" d={700}># Les outils autorisés se déclarent à l’avance</TL>
          <TL c="cmd" d={900}>copilot -p "Corrige le test rouge" --allow-tool 'shell(npm test)'</TL>
        </Term>
      </TabPane>
      <TabPane id="script">
        <Term>
          <TL c="cmd">Écris scripts/export-csv.js qui exporte data/trajets.json en CSV, puis lance-le</TL>
          <TL c="ai" d={250}>● Création de scripts/export-csv.js (24 lignes)</TL>
          <TL c="ask" d={500}>? Exécuter « node scripts/export-csv.js » ?</TL>
          <TL c="ai" d={750}>✓ export/trajets.csv écrit (8 lignes)</TL>
          <TL c="cmd" d={1000}>Renomme les fichiers de test en *.spec.js et mets à jour package.json</TL>
          <TL c="ai" d={1250}>● 3 fichiers renommés · package.json modifié · tests OK</TL>
        </Term>
      </TabPane>
    </Tabs>
    <div style={{ position: 'absolute', left: 1270, top: 200, width: 530, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Eyebrow cls={A.in} style={dl(200)}>
        Commandes utiles
      </Eyebrow>
      {(
        [
          ['/login', 'se connecter'],
          ['/model', 'choisir le modèle'],
          ['/mcp', 'gérer les serveurs MCP'],
          ['/agent', 'utiliser un agent personnalisé'],
          ['/delegate', 'confier la tâche à l’agent cloud'],
          ['/compact', 'résumer la session'],
          ['/help', 'toutes les commandes'],
        ] as [string, string][]
      ).map(([cmd, t], i) => (
        <div key={cmd} className={A.left} style={{ display: 'flex', alignItems: 'baseline', gap: 16, fontSize: 23, color: C.soft, ...dl(300 + i * 70) }}>
          <span style={{ width: 150, fontFamily: mono, fontWeight: 700, color: C.rasp }}>{cmd}</span>
          {t}
        </div>
      ))}
      <Callout tone="teal" icon="hand" title="Approbations" size={21} cls={A.in} style={{ marginTop: 10, ...dl(900) }}>
        Chaque outil demande votre accord, sauf ceux autorisés par --allow-tool. L’ancienne extension « gh copilot » (suggest, explain) est remplacée par Copilot CLI.
      </Callout>
    </div>
  </Frame>
);

// ─── Personnaliser : instructions, prompts, agents ──────────────────────────
const M3_Perso: Page = () => (
  <Frame mod={3} beats={5}>
    <Title>Personnaliser Copilot avec des fichiers du dépôt</Title>
    <Lede>Des fichiers Markdown versionnés : toute l’équipe obtient le même comportement.</Lede>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 280, width: 1680, ...dl(100) }}
      cols="1.45fr 1.25fr 1fr"
      size={23}
      hi={1}
      head={['Fichier', 'Rôle', 'Quand il s’applique']}
      rows={[
        [<span style={{ fontFamily: mono, fontSize: 21 }}>.github/copilot-instructions.md</span>, 'Conventions, architecture, bibliothèques du projet', 'À chaque demande du Chat et de l’agent'],
        [<span style={{ fontFamily: mono, fontSize: 21 }}>.github/instructions/*.instructions.md</span>, 'Règles pour certains fichiers (applyTo)', 'Si le fichier correspond au motif'],
        [<span style={{ fontFamily: mono, fontSize: 21 }}>AGENTS.md</span>, 'Les mêmes consignes, format partagé entre outils', 'Lu par les agents'],
        [<span style={{ fontFamily: mono, fontSize: 21 }}>.github/prompts/*.prompt.md</span>, 'Une demande réutilisable', 'Quand vous tapez /nom'],
        [<span style={{ fontFamily: mono, fontSize: 21 }}>.github/agents/*.agent.md</span>, 'Un agent personnalisé : rôle, outils, modèle', 'Quand vous le choisissez'],
      ]}
    />
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 860, width: 1680, fontSize: 23, color: C.soft, ...dl(800) }}>
      S’y ajoutent les instructions <strong>personnelles</strong> (vos préférences) et, en organisation, les instructions <strong>d’organisation</strong>. Ces fichiers servent aussi de standards à la revue de code de Copilot.
    </div>
  </Frame>
);

// ─── Sur github.com ─────────────────────────────────────────────────────────
const M3_GitHub: Page = () => (
  <Frame mod={3}>
    <Title>Sur github.com : revue, résumés, Spaces, Spark</Title>
    <Tabs initial="review" style={{ position: 'absolute', left: 120, top: 200, width: 1680 }}>
      <div className={A.in} style={{ display: 'flex', gap: 10 }}>
        <TabBtn id="review" icon="eye">Revue de code</TabBtn>
        <TabBtn id="summary" icon="doc">Résumé de PR</TabBtn>
        <TabBtn id="spaces" icon="folder">Spaces</TabBtn>
        <TabBtn id="spark" icon="sparkles">Spark</TabBtn>
      </div>
      {(
        [
          ['review', 'Copilot relit vos pull requests', ['Demandez Copilot comme relecteur, ou automatisez-le avec un ruleset sur la branche.', 'Il commente et propose des modifications à appliquer en un clic.', 'Vos standards de revue : les fichiers d’instructions du dépôt.', 'Une politique d’organisation active ou désactive la revue de code.'], 'La revue de Copilot complète la revue humaine : elle ne compte pas comme approbation.'],
          ['summary', 'Une description de PR en un clic', ['Copilot résume les changements : quoi, pourquoi, fichiers touchés.', 'Vous relisez et complétez avant de publier.', 'Gain : moins de PR sans description, revue plus rapide.'], 'Disponible avec les offres payantes, pas avec Copilot Free.'],
          ['spaces', 'Spaces : le bon contexte, partagé', ['Rassemblez dépôts, fichiers, notes et issues dans un espace.', 'Les réponses de Copilot s’appuient sur ce contexte choisi.', 'Partagez l’espace avec l’équipe : même source pour tous.'], 'Spaces remplace les anciennes « knowledge bases » d’Enterprise.'],
          ['spark', 'Spark : une micro-application en langage naturel', ['Décrivez l’application, Spark la génère et l’héberge.', 'Itérez en langage naturel ou dans le code.', 'Idéal pour un outil interne, un prototype.'], 'Consomme des crédits IA, selon l’offre.'],
        ] as [string, string, string[], string][]
      ).map(([id, t, items, note]) => (
        <TabPane key={id} id={id}>
          <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 30 }}>
            <div style={{ boxSizing: 'border-box', minHeight: 520, padding: '34px 38px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${C.rasp}` }}>
              <div style={{ fontFamily: display, fontSize: 42, lineHeight: 1.1, color: C.ink }}>{t}</div>
              <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
                {items.map((it) => (
                  <Bullet key={it} size={26}>
                    {it}
                  </Bullet>
                ))}
              </div>
            </div>
            <div style={{ position: 'relative', overflow: 'hidden', boxSizing: 'border-box', minHeight: 520, padding: '34px 38px', background: C.rasp, color: '#fff' }}>
              <Ribbon kind="arc" left={160} top={180} width={420} height={380} stroke={22} anim={false} />
              <Icon name="flag" size={44} color={C.aqua} />
              <div style={{ position: 'relative', marginTop: 18, fontSize: 30, lineHeight: 1.4 }}>{note}</div>
            </div>
          </div>
        </TabPane>
      ))}
    </Tabs>
  </Frame>
);

// ─── Lab 2 ──────────────────────────────────────────────────────────────────
const M3_Lab2: Page = () => (
  <Selon
    fill
    own={
      <AtelierPage
          mod={3}
          n="Lab 2"
          title="Personnaliser, déléguer à l’agent, passer au terminal"
          minutes={25}
          timerId="lab-2"
          objective={<>Donner des consignes au dépôt, réutiliser une demande, laisser l’agent ajouter une route, puis piloter Copilot CLI.</>}
          deliver={<>Deux fichiers dans .github, la route <strong>GET /trajets/:id/places</strong> testée, et <strong>scripts/export-csv.js</strong>.</>}
          crit={
            <>
              <CheckItem id="l2a" size={22}>Instructions et fichier de prompt créés</CheckItem>
              <CheckItem id="l2b" size={22}>Diff de l’agent relu, tests verts</CheckItem>
              <CheckItem id="l2c" size={22}>Une tâche faite dans Copilot CLI</CheckItem>
            </>
          }
        >
          <Do n={1}>Créez .github/copilot-instructions.md avec les 5 règles collées dans le Chat de la classe.</Do>
          <Do n={2}>Créez .github/prompts/nouvelle-route.prompt.md (modèle dans le guide des labs).</Do>
          <Do n={3}>Mode Agent : /nouvelle-route GET /trajets/:id/places. Approuvez npm test, relisez le diff.</Do>
          <Do n={4}>Terminal : npm install -g @github/copilot, puis copilot dans le dossier. Demandez scripts/export-csv.js.</Do>
          <Do n={5}>Mode programmatique : copilot -p "Résume les scripts npm de ce projet".</Do>
        </AtelierPage>
    }
    go={
      <AtelierPage
        mod={3}
        n="Lab 2"
        title="Building applications with GitHub Copilot agent mode"
        minutes={25}
        timerId="lab-2"
        tools="Portail GoDeploy · GitHub Codespaces dans le navigateur · votre compte GitHub (Copilot Free ou Pro)"
        source={<>Building applications with agent mode · dépôt <strong>skills/build-applications-w-copilot-agent-mode</strong></>}
        objective={<>Construire le prototype OctoFit Tracker (Mergington High School) en mode Agent : planifier, générer, tester, approuver chaque commande.</>}
        deliver={<>Les premières étapes de l’exercice validées, et un prototype qui tourne dans le Codespace.</>}
        crit={
          <>
            <CheckItem id="g2a" size={22}>Mode Agent sélectionné avant chaque prompt</CheckItem>
            <CheckItem id="g2b" size={22}>Chaque commande lue avant d’être approuvée</CheckItem>
            <CheckItem id="g2c" size={22}>Étapes validées par le dépôt</CheckItem>
          </>
        }
      >
        <Do n={1}>GoDeploy › Building applications with GitHub Copilot agent mode : ouvrez le dépôt Skills indiqué.</Do>
        <Do n={2}>Use this template, dépôt public, puis le Codespace. Ne modifiez pas les workflows.</Do>
        <Do n={3}>Dans le Chat, choisissez <strong>Agent</strong> dans la liste des modes, puis suivez les prompts du README.</Do>
        <Do n={4}>Lisez chaque commande avant de l’approuver, relisez les fichiers créés.</Do>
        <Do n={5}>Lancez l’application, testez-la, faites corriger par l’agent ce qui ne va pas. Finissez l’exercice (30 min) après la journée.</Do>
      </AtelierPage>
    }
  />
);

// ─── Administrer : politiques ───────────────────────────────────────────────
const M3_Politiques: Page = () => (
  <Frame mod={3} beats={3}>
    <Title>Administrer : sièges et politiques</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 700 }}>
      {(
        [
          ['Entreprise', 'impose une politique… ou laisse choisir', C.deep, 0],
          ['Organisation', 'active les fonctions, attribue les sièges', C.rasp, 1],
          ['Utilisateur', 'utilise ce qui est autorisé', C.teal, 2],
        ] as [string, string, string, number][]
      ).map(([t, s, c, i]) => (
        <Fragment key={t}>
          <div className={i === 0 ? A.pop : b.pop(i)} style={{ marginLeft: i * 60, width: 580 - i * 60, boxSizing: 'border-box', padding: '22px 26px', background: c, color: '#fff' }}>
            <div style={{ fontSize: 30, fontWeight: 700 }}>{t}</div>
            <div style={{ fontSize: 22, opacity: 0.92 }}>{s}</div>
          </div>
          {i < 2 ? (
            <div className={b.fade(i + 1)} style={{ marginLeft: i * 60 + 60, height: 40, width: 4, background: C.rule }} />
          ) : null}
        </Fragment>
      ))}
      <Callout tone="violet" icon="flag" title="À l’examen" size={22} cls={b.on(3)} style={{ marginTop: 34 }}>
        Retirer l’accès d’un employé : on retire son siège dans l’administration de l’organisation.
      </Callout>
    </div>
    <div style={{ position: 'absolute', left: 900, top: 220, width: 900 }}>
      <Eyebrow cls={A.in} style={dl(200)}>
        Ce que règle une politique
      </Eyebrow>
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {[
          ['code', 'Copilot dans l’IDE, le CLI, github.com'],
          ['brain', 'Les modèles autorisés'],
          ['eye', 'La revue de code, et sa version automatique'],
          ['plug', 'Les serveurs MCP'],
          ['cloud', 'L’agent cloud et les agents tiers'],
          ['globe', 'Suggestions qui correspondent au code public'],
          ['sparkles', 'Les fonctions en préversion'],
          ['users', 'Qui reçoit un siège : tous, équipes, personnes'],
        ].map(([ic, t], i) => (
          <div key={t} className={A.in} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 18px', background: C.card, boxShadow: SHADOW, fontSize: 22, lineHeight: 1.3, color: C.ink, ...dl(300 + i * 60) }}>
            <Icon name={ic as IconName} size={30} color={C.rasp} />
            {t}
          </div>
        ))}
      </div>
    </div>
  </Frame>
);

// ─── Journal d'audit et API REST ────────────────────────────────────────────
const M3_Audit: Page = () => (
  <Frame mod={3}>
    <Title>Journal d’audit et API REST</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 780, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Card icon="list" title="Le journal d’audit de l’organisation" size={23} pad={28} cls={A.in} style={dl(100)}>
        Filtrez sur les événements <Ic>copilot</Ic> : attribution et retrait de sièges, changements de politique, d’exclusions de contenu.
      </Card>
      <Callout tone="coral" icon="lock" title="Ce qu’il ne contient pas" size={23} cls={A.in} style={dl(250)}>
        Ni vos prompts, ni les suggestions, ni le contenu des conversations.
      </Callout>
      <Card icon="chart" title="Mesurer l’adoption" size={23} pad={28} cls={A.in} style={dl(400)}>
        Le tableau de bord et l’API des métriques Copilot donnent des indicateurs agrégés : utilisateurs actifs, suggestions acceptées, usage du chat.
      </Card>
    </div>
    <Code title="Gérer les sièges avec l’API REST" size={20} cls={A.right} style={{ position: 'absolute', left: 960, top: 220, width: 840, ...dl(300) }}>
      <Jc># Lister les sièges</Jc>
      {'\n'}
      <Jk>GET</Jk> /orgs/<Jn>{'{org}'}</Jn>/copilot/billing/seats
      {'\n\n'}
      <Jc># Donner un siège à des utilisateurs</Jc>
      {'\n'}
      <Jk>POST</Jk> /orgs/<Jn>{'{org}'}</Jn>/copilot/billing/selected_users
      {'\n'}
      {'{ '}
      <Js>"selected_usernames"</Js>: [<Js>"karim"</Js>, <Js>"sarah"</Js>]{' }'}
      {'\n\n'}
      <Jc># Retirer un siège</Jc>
      {'\n'}
      <Jk>DELETE</Jk> /orgs/<Jn>{'{org}'}</Jn>/copilot/billing/selected_users
      {'\n\n'}
      <Jc># Par équipe</Jc>
      {'\n'}
      <Jk>POST</Jk> | <Jk>DELETE</Jk> …/copilot/billing/selected_teams
    </Code>
    <div className={A.fade} style={{ position: 'absolute', left: 960, top: 820, width: 840, fontSize: 22, lineHeight: 1.45, color: C.soft, ...dl(600) }}>
      Utile pour automatiser l’arrivée et le départ des collaborateurs, ou synchroniser les sièges avec un annuaire.
    </div>
  </Frame>
);

const M3_Synth: Page = () => (
  <SynthPage mod={3} title="Module 3 · Ce qu’il faut retenir" poste={<>Un fichier d’instructions dans votre dépôt principal, et un fichier de prompt pour votre tâche la plus répétitive.</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Inline et NES gratuits en crédits ; Chat : @ participants, / commandes, # variables.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={180}>
      Ask, Plan, Agent : du conseil à l’action. L’agent utilise des outils, avec votre accord.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={260}>
      MCP branche des outils ; les sous-agents économisent le contexte ; l’agent cloud ouvre une PR.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={340}>
      Copilot CLI : npm install -g @github/copilot, interactif ou copilot -p.
    </SynthRow>
    <SynthRow n={5} tone="rasp" d={420}>
      Admin : politiques par organisation, journal d’audit sans prompts, API REST des sièges.
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M3_Agent, M3_MCP, M3_Sessions, M3_CLI, M3_Perso, M3_GitHub, M3_Lab2, M3_Politiques, M3_Audit, M3_Synth, P_Dejeuner];
// @@PAGES-END
// @@NOTES-BEGIN
export const __notes = [
  `⏱ 5 min

OBJECTIF — Comprendre la boucle de l’agent et le rôle des outils.

ANIMATION — → beat 1 à 4 : la boucle se construit (planifier, agir, observer, corriger) ; → beat 5 : les approbations.

DIRE — « Vous donnez l’objectif. » → beat 1 « L’agent planifie. » → beat 2 « Il agit avec des outils : lire, éditer, lancer le terminal, appeler un serveur MCP. » → beat 3 « Il observe : les tests passent-ils ? » → beat 4 « Il corrige et recommence, jusqu’à l’objectif. » → beat 5 « Et chaque commande sensible attend votre accord. »

À L’EXAMEN — « Comment les outils décuplent-ils un agent ? » Ils lui permettent d’agir sur l’environnement : terminal, fichiers, API.

TRANSITION — « Parmi ces outils, un standard : MCP. »`,
  `⏱ 4 min

OBJECTIF — Savoir ce qu’est MCP, comment le configurer, et ses risques.

ANIMATION — → beat 1 à 3 : trois serveurs MCP apparaissent.

DIRE — « MCP, Model Context Protocol : un standard ouvert. L’agent est le client ; chaque serveur lui apporte des outils. » → beat 1 « GitHub : issues, PR. » → beat 2 « Une base de données. » → beat 3 « Une documentation à jour : fini les API inventées. » Montrez le fichier .vscode/mcp.json : « Une entrée par serveur. »

SÉCURITÉ — « Un outil MCP agit en votre nom : serveurs de confiance, droits minimaux. Une organisation peut désactiver MCP par politique. »

TRANSITION — « Quand les tâches s’allongent, on gère des sessions et on délègue. »`,
  `⏱ 4 min

OBJECTIF — Couvrir « sessions d’agent » et « sous-agents pour optimiser le contexte », plus l’agent cloud.

DIRE — « Les sessions : un sujet, une session ; on les retrouve dans la vue des sessions. » → « Le sous-agent travaille dans sa propre fenêtre de contexte et ne renvoie que le résultat : regardez l’exemple en bas. » → « L’agent cloud : on lui assigne une issue, il ouvre une pull request. »

TRANSITION — « Cet agent existe aussi dans votre terminal : Copilot CLI. »`,
  `⏱ 6 min

OBJECTIF — Couvrir les objectifs Copilot CLI : définition, installation, commandes, usage interactif et en session, scripts et fichiers.

ANIMATION — Cliquez les quatre onglets dans l’ordre ; les lignes du terminal s’affichent en cascade. Lisez la colonne des commandes à droite.

DIRE — « Installer : npm install -g @github/copilot, avec Node 22 ou plus. On lance copilot dans le dossier, il demande si on fait confiance aux fichiers. » → « Interactif : une session, des questions, des actions approuvées. » → « Programmatique : copilot -p, une demande, une réponse : parfait pour un script. » → « Scripts et fichiers : il écrit, renomme, exécute, avec votre accord. »

À L’EXAMEN — Les anciennes questions citent « gh copilot » (suggest, explain) : c’était l’extension de GitHub CLI, remplacée par Copilot CLI.

TRANSITION — « Pour que l’agent respecte vos conventions, on personnalise. »`,
  `⏱ 4 min

OBJECTIF — Connaître les fichiers de personnalisation et leur portée.

ANIMATION — → beat 1 à 5 : une ligne par clic.

DIRE — → beat 1 « copilot-instructions.md : les conventions du projet, envoyées avec chaque demande. » → beat 2 « Des instructions ciblées avec applyTo : par exemple pour les fichiers de test. » → beat 3 « AGENTS.md : le même rôle, format partagé entre outils. » → beat 4 « Les fichiers de prompt : une demande réutilisable. » → beat 5 « Les agents personnalisés : un rôle, des outils, un modèle. »

À L’EXAMEN — « À quoi servent les fichiers d’instructions ? » Injecter automatiquement les conventions et l’architecture dans les requêtes.

TRANSITION — « Ces fichiers servent aussi sur github.com. »`,
  `⏱ 4 min

OBJECTIF — Couvrir revue de code, résumés de PR, Spaces et Spark.

ANIMATION — Cliquez les quatre onglets ; lisez le panneau sarcelle de chacun.

DIRE — « La revue de code : Copilot relit une PR, à la demande ou automatiquement grâce à un ruleset ; ses standards, ce sont vos fichiers d’instructions. » → « Le résumé de PR. » → « Spaces : un contexte choisi et partagé. » → « Spark : une micro-application en langage naturel. »

TRANSITION — « À vous : lab 2. »`,
  `⏱ 25 min · LAB 2 (individuel)

MODE GODEPLOY — Lab officiel « Building applications with GitHub Copilot agent mode » (OctoFit Tracker), prévu pour 30 min : arrêtez à 25, la suite se termine après la journée. Copilot Free : le mode Agent consomme vite le quota ; si un participant est bloqué, il suit l’écran d’un volontaire. Bonus pour les rapides (carte des 11 labs) : lab 08 « Introduction to MCP Server » (skills/integrate-mcp-with-copilot) ou lab 02 « Introduction to Copilot Spaces ».

OBJECTIF — Personnaliser le dépôt, utiliser un fichier de prompt en mode Agent, puis Copilot CLI.

ANIMATION — Collez dans le Chat de la classe les 5 règles d’instructions (elles sont aussi dans le guide des labs, page « Lab 2 ») :
- Code en JavaScript moderne (modules ES, async/await), sans dépendance externe.
- Tests avec node:test et node:assert/strict, dans test/.
- Commentaires et messages d’erreur en français.
- Toute nouvelle route HTTP a un test.
- Ne jamais écrire de secret dans le code : process.env.
Lancez le minuteur. Point d’étape à 10 et 20 minutes. Bloqué → partage d’écran 2 minutes.

RESTITUTION — Deux ou trois volontaires montrent le diff de l’agent : « Qu’avez-vous refusé ou corrigé ? »

PIÈGES — Copilot Free : quota d’agent limité ; si le quota est atteint, suivez l’étape 3 sur l’écran d’un volontaire et passez au CLI. Proxy d’entreprise : npm config set proxy. PowerShell : guillemets simples ou doubles selon le shell pour --allow-tool.

TRANSITION — « Côté administrateur maintenant. »`,
  `⏱ 4 min

OBJECTIF — Comprendre la hiérarchie entreprise → organisation → utilisateur et ce que règlent les politiques.

ANIMATION — → beat 1 et 2 : la hiérarchie se construit ; → beat 3 : l’encadré « À l’examen ».

DIRE — « L’entreprise peut imposer une politique, ou laisser chaque organisation décider. » → « L’organisation active les fonctions et attribue les sièges. » → « L’utilisateur utilise ce qui est autorisé. » Parcourez la grille de droite.

TRANSITION — « Et pour suivre et automatiser tout ça ? »`,
  `⏱ 3 min

OBJECTIF — Journal d’audit, métriques, API REST de gestion des sièges.

DIRE — « Le journal d’audit trace les sièges et les politiques. Pas vos prompts. » → « Les métriques : l’adoption, de façon agrégée. » → « L’API REST : lister, donner, retirer des sièges, par personne ou par équipe. »

À L’EXAMEN — « Où trouver les métriques d’adoption ? » Dans l’administration Copilot (tableau de bord, API des métriques), pas dans des logs locaux.

TRANSITION — « Ce qu’il faut retenir du module 3. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les cinq lignes. « Questions avant le déjeuner ? »

TRANSITION — « Bon appétit, on reprend à 14 h avec les prompts. »`,
  `⏱ 60 min · DÉJEUNER

LOGISTIQUE — Lancez le minuteur. Lancez l’émargement de l’après-midi dans Bienvenue Formateur à 14 h (code session 26202178).`,
];
// @@NOTES-END
