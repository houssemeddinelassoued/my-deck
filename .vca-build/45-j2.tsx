// ─── Jour 2 · Reprise ───────────────────────────────────────────────────────

const J2_Cover: Page = () => (
  <Frame mod={20} chrome={false}>
    <Slab x={-70} y={-60} w={370} h={1200} r={64} cls={A.left} />
    <Outline x={1450} y={-50} w={560} h={170} r={46} cls={A.fade} />
    <div style={{ position: 'absolute', left: 390, top: 170, width: 1420 }}>
      <div className={A.in} style={{ display: 'flex', gap: 12 }}>
        <Tag tone="violet" size={22}>
          <Icon name="calendar" size={22} /> Jour 2 · 9 h 00 – 17 h 15
        </Tag>
        <Tag tone="teal" size={22}>
          <Icon name="globe" size={22} /> Classe virtuelle
        </Tag>
      </div>
      <h1 className={A.in} style={{ margin: '34px 0 0', fontFamily: display, fontWeight: 800, fontSize: 104, lineHeight: 1.04, letterSpacing: '-0.02em', color: C.navy, ...dl(120) }}>
        La méthode,
        <br />
        <span style={{ color: C.teal }}>puis l’outillage</span>
      </h1>
      <p className={A.in} style={{ margin: '30px 0 0', fontSize: 30, lineHeight: 1.45, color: C.soft, maxWidth: 1100, ...dl(240) }}>
        Spécifier, planifier, faire écrire les tests d’abord ; puis apprendre à l’agent vos savoir-faire, poser des garde-fous et lui brancher des outils.
      </p>
      <div className={A.in} style={{ marginTop: 40, display: 'flex', gap: 12, ...dl(400) }}>
        <Tag tone="teal" size={20}>M4 · Workflow avancé</Tag>
        <Tag tone="violet" size={20}>M5 · Skills, hooks, plugins</Tag>
        <Tag tone="green" size={20}>M6 · MCP</Tag>
      </div>
    </div>
    <div className={A.pop} style={{ position: 'absolute', left: 1500, top: 790, ...dl(600) }}>
      <DapLogo size={40} />
    </div>
    <Footer left={390} />
  </Frame>
);
J2_Cover.transition = BLOOM;

const J2_Quiz: Page = () => (
  <Frame mod={20} kind="quiz">
    <Title>Quiz de reprise : le Jour 1 en cinq questions</Title>
    <QuizSeries y={200}>
      <QuizQ q="Température 0, même prompt, deux fois : le code produit est…" explain="À température 0, le modèle prend toujours le token le plus probable : la sortie devient (presque) déterministe. Plausible pour autant, pas forcément correct.">
        <QOpt ok>Presque toujours identique, et pas forcément juste</QOpt>
        <QOpt>Garanti correct</QOpt>
        <QOpt>Aléatoire à chaque fois</QOpt>
      </QuizQ>
      <QuizQ q="Une session dure depuis 3 heures, l’agent oublie vos règles. Le premier réflexe ?" explain="La fenêtre est pleine ou compactée : les règles anciennes se diluent. Nouvelle session, avec AGENTS.md et un résumé de l’état.">
        <QOpt>Répéter les règles en majuscules</QOpt>
        <QOpt ok>Nouvelle session : AGENTS.md + résumé de l’état</QOpt>
        <QOpt>Changer de modèle</QOpt>
      </QuizQ>
      <QuizQ q="Vibe coding pur (on ne lit pas le code) : pour quoi est-ce raisonnable ?" explain="Un prototype jetable, une maquette, un script ponctuel : là où l’erreur coûte peu et se voit tout de suite.">
        <QOpt>Le calcul de facturation</QOpt>
        <QOpt>La migration de la base de production</QOpt>
        <QOpt ok>Une maquette qu’on jettera vendredi</QOpt>
      </QuizQ>
      <QuizQ q="Quel fichier lisent à la fois Copilot et Codex, et Claude Code via un import ?" explain="AGENTS.md. Claude Code lit CLAUDE.md, qui peut contenir @AGENTS.md : une seule source pour trois outils.">
        <QOpt ok>AGENTS.md</QOpt>
        <QOpt>README.md</QOpt>
        <QOpt>.editorconfig</QOpt>
      </QuizQ>
      <QuizQ q="L’agent ne doit jamais lancer git push. Le plus fiable ?" explain="Une instruction est souvent suivie ; une règle de permission deny bloque toujours. On écrit les deux, mais on compte sur la seconde.">
        <QOpt>Le demander poliment dans AGENTS.md</QOpt>
        <QOpt ok>Une règle deny dans les permissions de l’outil</QOpt>
        <QOpt>Surveiller le terminal</QOpt>
      </QuizQ>
    </QuizSeries>
  </Frame>
);

const J2_Programme: Page = () => (
  <Frame mod={20}>
    <Title>Programme du Jour 2 : la méthode, puis l’outillage</Title>
    <div style={{ position: 'absolute', left: 120, top: 200, width: 1040, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <OSlot t="9:15" mod="M4" title="Workflow agentique avancé" sub="Explorer, planifier, spec, TDD, revue de diff · Atelier 3" tone="teal" d={100} />
      <OSlot t="10:45" title="Pause" tone="yellow" d={160} />
      <OSlot t="12:30" title="Déjeuner" tone="yellow" d={220} />
      <OSlot t="13:30" mod="M5" title="Skills, commandes, hooks, plugins" sub="Écrire un savoir-faire et un garde-fou portables · Atelier 4" tone="violet" d={280} />
      <OSlot t="15:30" mod="M6" title="MCP : brancher des outils" sub="L’agent teste l’interface lui-même · Atelier 5" tone="green" d={340} />
      <OSlot t="17:00" title="Bilan du jour" tone="grey" d={400} />
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1230, top: 210, width: 570, display: 'flex', flexDirection: 'column', gap: 18, ...dl(300) }}>
      <Card icon="chat" tone="yellow" title="Vos points flous d’hier" size={23} pad={26}>
        Je réponds ici aux questions laissées hier dans le Chat.
      </Card>
      <Card icon="git" tone="navy" title="Atelier 2 pas terminé ?" size={23} pad={26}>
        <Ic>npm run reprise -- 2</Ic> maintenant : vous repartez du corrigé, l’Atelier 3 s’appuie dessus.
      </Card>
    </div>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [J2_Cover, J2_Quiz, J2_Programme];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 2 min · COUVERTURE JOUR 2 · 9:00

OBJECTIF — Accueillir, vérifier le son, relancer la dynamique.

DIRE — « Bonjour à toutes et à tous, bienvenue dans ce deuxième jour ! Hier, on a ouvert le moteur et posé le harnais d’Escale. Aujourd’hui, deux temps. Le matin, la méthode : comment on travaille avec un agent sur une vraie fonctionnalité, spec, plan, tests d’abord. L’après-midi, l’outillage : apprendre à l’agent vos savoir-faire, lui poser des garde-fous, lui brancher des outils. Tout le monde m’entend bien ? Un petit mot dans le Chat si oui. »

TRANSITION — « On commence par réveiller la mémoire. »`,
  `⏱ 8 min · QUIZ DE REPRISE (réponses dans le Chat)

OBJECTIF — Réactiver les acquis du Jour 1 (évaluation continue).

DIRE — « Cinq questions sur hier. Répondez dans le Chat : A, B ou C. »

ANIMATION — Laisser 20 secondes par question, révéler, puis demander à un volontaire d’expliquer en une phrase. Question 2 : faire le lien avec le simulateur de budget. Question 5 : rappeler que l’Atelier 2 a posé cette règle deny.

TRANSITION — « Voici le programme de la journée. »`,
  `⏱ 5 min · PROGRAMME DU JOUR 2

OBJECTIF — Donner le déroulé et répondre aux points flous d’hier.

DIRE — « Trois modules aujourd’hui. Le M4, toute la matinée : le workflow d’un développeur qui travaille avec un agent, de l’exploration au commit. Le M5 : skills, commandes, hooks et plugins. Le M6 : MCP, pour que l’agent teste lui-même l’interface. Trois ateliers, sur le même dépôt Escale. »

ANIMATION — Répondre aux 2 ou 3 questions notées hier. Rappeler : « Atelier 2 pas terminé ? npm run reprise -- 2, maintenant. »

TRANSITION — « Module 4 : comment on travaille, vraiment, avec un agent. »`,
];
// @@NOTES-END
