// ─── Jour 2 · Reprise ───────────────────────────────────────────────────────

const J2_Cover: Page = () => (
  <Frame mod={10} chrome={false}>
    <Squares s={250} x={1532} y={62} delay={200} />
    <div style={{ position: 'absolute', left: 120, top: 160, width: 1360 }}>
      <div className={A.in} style={{ display: 'flex', gap: 12 }}>
        <Tag tone="blue" size={22}>
          <Icon name="calendar" size={22} /> Jour 2 · 9 h 00 – 15 h 30
        </Tag>
        <Tag tone="navy" size={22}>
          <Icon name="bot" size={22} /> Skills, MCP et agents
        </Tag>
      </div>
      <h1 className={A.in} style={{ margin: '34px 0 0', fontFamily: display, fontWeight: 700, fontSize: 124, lineHeight: 1.0, letterSpacing: '-0.01em', color: C.ink, ...dl(120) }}>
        Automatiser,
        <br />
        <span style={{ color: C.blue }}>déléguer à un agent</span>
      </h1>
      <p className={A.in} style={{ margin: '30px 0 0', fontSize: 30, lineHeight: 1.45, color: C.soft, maxWidth: 1150, ...dl(240) }}>
        Une Skill, un serveur MCP et la boucle d’outils pour le pipeline ; puis une équipe d’agents sur le dépôt, encadrée par le harnais d’hier.
      </p>
      <div className={A.in} style={{ marginTop: 40, display: 'flex', gap: 12, ...dl(400) }}>
        <Tag tone="teal" size={20}>
          M4 · API, Skills et MCP
        </Tag>
        <Tag tone="violet" size={20}>
          M5 · Agents et sous-agents
        </Tag>
        <Tag tone="pink" size={20}>
          M6 · Défi final
        </Tag>
      </div>
    </div>
    <div className={A.pop} style={{ position: 'absolute', right: 120, top: 760, ...dl(600) }}>
      <LogoPlate which="both" h={70} pad={18} />
    </div>
    <Footer />
  </Frame>
);
J2_Cover.transition = BLOOM;

const J2_Quiz: Page = () => (
  <Frame mod={10} kind="quiz">
    <Title>Quiz de reprise : le Jour 1 en cinq questions</Title>
    <QuizSeries y={200}>
      <QuizQ q="Sur Opus 5.5, comment demander plus de réflexion ?" explain="La réflexion adaptative est toujours active ; on règle sa profondeur par l’effort (ou /effort dans Claude Code). budget_tokens est refusé sur les modèles 2026.">
        <QOpt>Activer la réflexion avec un budget_tokens plus élevé</QOpt>
        <QOpt ok>Augmenter le niveau d’effort (effort: "high")</QOpt>
        <QOpt>Ajouter « réfléchis étape par étape » dans le prompt système</QOpt>
      </QuizQ>
      <QuizQ q="Où placer la question dans un prompt qui contient 40 fichiers ?" explain="Documents en haut, consignes ensuite, question tout à la fin : meilleure qualité, et cet ordre maximise le cache.">
        <QOpt>Tout en haut, pour que le modèle sache quoi chercher en lisant</QOpt>
        <QOpt>Juste après les consignes, avant les documents</QOpt>
        <QOpt ok>À la fin, après les documents et les consignes</QOpt>
      </QuizQ>
      <QuizQ q="Pourquoi choisir les exemples few-shot par du code ?" explain="Des exemples fixes biaisent : le modèle imite le seul cas montré. Choisis par demande, ils varient… ce qui casse le cache s’ils sont placés avant le contenu stable : mettez-les après.">
        <QOpt ok>Pour montrer des cas proches et variés, sans biaiser vers un seul</QOpt>
        <QOpt>Pour raccourcir le prompt : on n’envoie que les exemples utiles</QOpt>
        <QOpt>Pour profiter du cache : les exemples restent identiques d’un appel à l’autre</QOpt>
      </QuizQ>
      <QuizQ q="La boucle a échoué 3 fois de suite. Que fait le harnais ?" explain="Il s’arrête et escalade vers un humain avec l’historique. Une boucle sans limite brûle du temps et des jetons.">
        <QOpt>Il passe à un modèle plus fort et relance trois tours</QOpt>
        <QOpt ok>Il s’arrête et rend la main à un humain, avec l’historique</QOpt>
        <QOpt>Il garde la meilleure des trois versions et la commite</QOpt>
      </QuizQ>
      <QuizQ q="Votre évaluation montre 9 / 12. Un collègue propose de retirer les 3 cas « trop durs »." explain="Le jeu de référence est figé : on n’en retire pas un cas raté. Une étiquette fausse se corrige (avec une trace), elle ne se supprime pas. On ajoute des cas quand la réalité en révèle de nouveaux.">
        <QOpt>On les retire s’ils sont mal étiquetés, sinon on les garde</QOpt>
        <QOpt>On les déplace dans un jeu « difficile » qui ne bloque pas</QOpt>
        <QOpt ok>Non : jeu figé, on corrige le système et on re-mesure</QOpt>
      </QuizQ>
    </QuizSeries>
  </Frame>
);

const J2_Programme: Page = () => (
  <Frame mod={10}>
    <Title>Programme du Jour 2</Title>
    <div style={{ position: 'absolute', left: 120, top: 200, width: 1040, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <OSlot t="9:15" mod="M4" title="API, tool use, Skills et MCP" sub="Requête, boucle d’outils, injection, Skills, MCP" tone="teal" d={100} />
      <OSlot t="9:55" title="Atelier 3 · Skills, MCP et pipeline" sub="Skill ajouter-champ, boucle d’outils Java, serveur MCP" tone="green" d={160} />
      <OSlot t="11:20" title="Pause" tone="yellow" d={220} />
      <OSlot t="11:30" mod="M5" title="Agents et sous-agents" sub="Boucle agentique, surfaces, sous-agents, orchestration" tone="violet" d={280} />
      <OSlot t="12:00" title="Déjeuner" tone="yellow" d={340} />
      <OSlot t="12:30" title="Atelier 4 · agents et sous-agents" sub="Relecteur, orchestration Java + TypeScript, /livrer, plugin" tone="green" d={400} />
      <OSlot t="14:25" mod="M6" title="Atelier 5 · défi final en autonomie" tone="pink" d={460} />
      <OSlot t="15:00" title="Restitution, QCM final, clôture" tone="grey" d={520} />
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1230, top: 210, width: 570, ...dl(300) }}>
      <Card icon="chat" tone="yellow" title="Vos questions d’hier" size={23} pad={26}>
        Je réponds ici aux points restés flous.
        <div style={{ marginTop: 14, fontSize: 21, color: C.muted, fontStyle: 'italic' }}>
          Atelier 2 pas terminé ? <Ic>node guichet.mjs reprise A2.5</Ic> maintenant : l’Atelier 3 réutilise le contrat et les hooks d’hier.
        </div>
      </Card>
    </div>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [J2_Cover, J2_Quiz, J2_Programme];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · COUVERTURE JOUR 2 · J2 9:00

OBJECTIF — Accueillir, annoncer la journée : automatiser puis déléguer à un agent.

DIRE — « Bonjour à toutes et à tous. Hier, Claude Code a reçu une mémoire et un harnais. Ce matin, on lui donne des procédures, les Skills, et des outils, MCP, et on termine le pipeline par l’API. Cet après-midi, il travaille en équipe : un relecteur, une orchestration, une commande /livrer et un plugin. »

TRANSITION — « Cinq questions pour se remettre en route. »`,
  `⏱ 6 min · QUIZ DE REPRISE (vote oral)

OBJECTIF — Réactiver les notions du Jour 1.

DIRE — « Cinq questions, vote à voix haute. »

ANIMATION — Une minute par question. Si la question 4 ou 5 est ratée par la majorité, revenir 1 minute sur la page « Évaluer avant d’affirmer ».

TRANSITION — « Le programme du jour. »`,
  `⏱ 2 min · PROGRAMME DU JOUR 2

OBJECTIF — Donner le déroulé et organiser les reprises.

DIRE — « Ce matin, l’API et le tool use, puis les Skills et MCP ; à l’Atelier 3, une Skill ajoute un champ du formulaire TypeScript jusqu’à la base, et un serveur MCP vous laisse interroger les demandes depuis Claude Code. Après la pause, les agents et les sous-agents ; cet après-midi, l’Atelier 4 et le défi final. »

ANIMATION — Faire lancer maintenant reprise A2.5 à ceux qui n’ont pas fini l’Atelier 2.

TRANSITION — « Module 4 : l’API, puis les Skills et MCP. »`,
];
// @@NOTES-END
