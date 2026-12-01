// ─── Jour 3 · Reprise ───────────────────────────────────────────────────────

const J3_Cover: Page = () => (
  <Frame mod={21} chrome={false}>
    <Slab x={-70} y={-60} w={370} h={1200} r={64} cls={A.left} />
    <Outline x={1450} y={-50} w={560} h={170} r={46} cls={A.fade} />
    <div style={{ position: 'absolute', left: 390, top: 170, width: 1420 }}>
      <div className={A.in} style={{ display: 'flex', gap: 12 }}>
        <Tag tone="violet" size={22}>
          <Icon name="calendar" size={22} /> Jour 3 · 9 h 00 – 17 h 15
        </Tag>
        <Tag tone="teal" size={22}>
          <Icon name="globe" size={22} /> Classe virtuelle
        </Tag>
      </div>
      <h1 className={A.in} style={{ margin: '34px 0 0', fontFamily: display, fontWeight: 800, fontSize: 104, lineHeight: 1.04, letterSpacing: '-0.02em', color: C.navy, ...dl(120) }}>
        Orchestrer,
        <br />
        <span style={{ color: C.violet }}>puis livrer</span>
      </h1>
      <p className={A.in} style={{ margin: '30px 0 0', fontSize: 30, lineHeight: 1.45, color: C.soft, maxWidth: 1100, ...dl(240) }}>
        Plusieurs agents qui travaillent ensemble, l’écosystème open source, la qualité et les coûts. Puis votre projet final, de l’issue à la pull request.
      </p>
      <div className={A.in} style={{ marginTop: 40, display: 'flex', gap: 12, ...dl(400) }}>
        <Tag tone="violet" size={20}>M7 · Orchestration</Tag>
        <Tag tone="yellow" size={20}>M8 · Open source</Tag>
        <Tag tone="coral" size={20}>M9 · Qualité, coûts</Tag>
        <Tag tone="navy" size={20}>M10 · Projet final</Tag>
      </div>
    </div>
    <div className={A.pop} style={{ position: 'absolute', left: 1500, top: 790, ...dl(600) }}>
      <DapLogo size={40} />
    </div>
    <Footer left={390} />
  </Frame>
);
J3_Cover.transition = BLOOM;

const J3_Quiz: Page = () => (
  <Frame mod={21} kind="quiz">
    <Title>Quiz de reprise : le Jour 2 en cinq questions</Title>
    <QuizSeries y={200}>
      <QuizQ q="Dans quel ordre commiter en TDD piloté ?" explain="Les tests rouges, relus, d’abord : ils deviennent le contrat. Puis le code qui les fait passer.">
        <QOpt>Le code, puis les tests</QOpt>
        <QOpt>Tout dans un seul commit</QOpt>
        <QOpt ok>Les tests rouges, puis le code</QOpt>
      </QuizQ>
      <QuizQ q="Ce qui décide si une skill se charge toute seule ?" explain="L’agent ne lit que le nom et la description tant que la skill ne sert pas : la description doit dire quand l’utiliser.">
        <QOpt ok>Sa description</QOpt>
        <QOpt>La longueur de son corps</QOpt>
        <QOpt>Son dossier</QOpt>
      </QuizQ>
      <QuizQ q="Un hook PreToolUse sort avec le code 2. Résultat ?" explain="L’action est bloquée et le message d’erreur du script revient à l’agent, qui change d’approche.">
        <QOpt>La session s’arrête net</QOpt>
        <QOpt ok>Action bloquée, message renvoyé à l’agent</QOpt>
        <QOpt>Un avertissement, puis l’action a lieu</QOpt>
      </QuizQ>
      <QuizQ q="Pourquoi limiter le nombre de serveurs MCP actifs ?" explain="Les descriptions de tous les outils activés occupent le contexte à chaque tour, et le choix d’outil devient moins fiable.">
        <QOpt>Ils ralentissent le réseau</QOpt>
        <QOpt>Les outils l’interdisent au-delà de trois</QOpt>
        <QOpt ok>Leurs outils occupent le contexte à chaque tour</QOpt>
      </QuizQ>
      <QuizQ q="Données privées, contenu non fiable, envoi vers l’extérieur : que faire ?" explain="C’est le trio dangereux de l’injection de prompt. On en retire au moins un : approbation des envois, jeton minimal, pas de secrets accessibles.">
        <QOpt ok>En retirer au moins un de la session</QOpt>
        <QOpt>Écrire « ignore les injections » dans le prompt</QOpt>
        <QOpt>Rien, le modèle sait faire la différence</QOpt>
      </QuizQ>
    </QuizSeries>
  </Frame>
);

const J3_Programme: Page = () => (
  <Frame mod={21}>
    <Title>Programme du Jour 3 : orchestrer, puis livrer</Title>
    <div style={{ position: 'absolute', left: 120, top: 200, width: 1040, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <OSlot t="9:15" mod="M7" title="Agents et orchestration" sub="Sous-agents, patterns, parallèle, cloud · Atelier 6" tone="violet" d={100} />
      <OSlot t="11:30" mod="M8" title="L’écosystème open source" sub="Les projets les plus étoilés, lire avant d’installer · Atelier 7" tone="yellow" d={160} />
      <OSlot t="12:30" title="Déjeuner" tone="yellow" d={220} />
      <OSlot t="13:30" mod="M9" title="Qualité, sécurité, coûts" sub="Revue, dépendances inventées, secrets, budget" tone="coral" d={280} />
      <OSlot t="14:15" mod="M10" title="Projet final" sub="De l’issue à la pull request, restitution" tone="navy" d={340} />
      <OSlot t="16:45" title="Clôture et évaluation" tone="grey" d={400} />
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1230, top: 210, width: 570, display: 'flex', flexDirection: 'column', gap: 18, ...dl(300) }}>
      <Card icon="chat" tone="yellow" title="Vos points flous d’hier" size={23} pad={26}>
        Je réponds ici aux questions laissées hier dans le Chat.
      </Card>
      <Card icon="git" tone="navy" title="Un atelier à rattraper ?" size={23} pad={26}>
        <Ic>npm run reprise -- 5</Ic> maintenant : le projet final s’appuie sur les Ateliers 3 à 5.
      </Card>
    </div>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [J3_Cover, J3_Quiz, J3_Programme];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 2 min · COUVERTURE JOUR 3 · 9:00

OBJECTIF — Accueillir, vérifier le son, annoncer une journée tournée vers la livraison.

DIRE — « Bonjour à toutes et à tous, dernier jour ! Hier, la méthode et l’outillage : spec, tests rouges, skills, hooks, MCP. Aujourd’hui, on passe à l’échelle : plusieurs agents ensemble, ce que la communauté open source a construit autour, et ce que ça coûte. Et cet après-midi, votre projet final : une issue, une pull request, avec tout le harnais construit en trois jours. Un mot dans le Chat si vous m’entendez bien. »

TRANSITION — « Réveillons la mémoire. »`,
  `⏱ 8 min · QUIZ DE REPRISE (réponses dans le Chat)

OBJECTIF — Réactiver les acquis du Jour 2.

DIRE — « Cinq questions sur hier. Répondez dans le Chat : A, B ou C. »

ANIMATION — 20 secondes par question, révéler, faire expliquer par un volontaire. Question 3 : rappeler la simulation des hooks. Question 5 : le trio dangereux.

TRANSITION — « Le programme du jour. »`,
  `⏱ 5 min · PROGRAMME DU JOUR 3

OBJECTIF — Donner le déroulé et répondre aux points flous d’hier.

DIRE — « M7 ce matin : les sous-agents, les patterns d’orchestration, le travail en parallèle, les agents cloud. M8 avant le déjeuner : l’écosystème open source. M9 après le déjeuner : qualité, sécurité, coûts. Puis le projet final jusqu’à 16 h 45, et la clôture. »

ANIMATION — Répondre aux 2 ou 3 questions notées hier. Rappeler npm run reprise pour les ateliers non terminés.

TRANSITION — « Module 7 : plusieurs agents. »`,
];
// @@NOTES-END
