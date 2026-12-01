// ─── Module 1 · L’IA sous le capot ──────────────────────────────────────────
// Pages M1_IAHistoire (11-m1-moteur) and M1_IAMLDL … M1_Engineering (12-m1-llm) are
// reused verbatim from .cpd2-build; this part lists the module and owns the notes.

const M1_Divider: Page = () => (
  <Section
    n={1}
    title={
      <>
        L’IA
        <br />
        sous le capot
      </>
    }
    sub="Chaque bonne pratique du vibe coding s’explique par la façon dont le modèle génère et par ce qu’il voit."
    dur="J1 · 9:30 – 10:45"
  >
    <SecItem n={1}>80 ans d’IA en une frise : du neurone formel aux équipes d’agents</SecItem>
    <SecItem n={2}>IA, machine learning, deep learning : neurones et entraînement</SecItem>
    <SecItem n={3}>Tokens, Transformer et attention</SecItem>
    <SecItem n={4}>Génération probabiliste et fenêtre de contexte</SecItem>
    <SecItem n={5}>Hallucinations, boucle agentique · prompt, contexte, harnais</SecItem>
  </Section>
);
M1_Divider.transition = BLOOM;

// ─── La fenêtre de contexte ─────────────────────────────────────────────────
const M1CtxSeg = ({ w, tone, label, k: tok, cls }: { w: number; tone: Tone; label: string; k: string; cls?: string }) => (
  <div className={cls} style={{ width: w, height: 104, boxSizing: 'border-box', borderRadius: 10, background: T[tone].bg, boxShadow: `inset 0 0 0 2px ${T[tone].bd}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 6px', flex: 'none' }}>
    <span style={{ fontSize: 18, fontWeight: 700, color: T[tone].fg, lineHeight: 1.2 }}>{label}</span>
    <span style={{ fontFamily: mono, fontSize: 16, color: T[tone].fg, opacity: 0.8, marginTop: 4 }}>{tok}</span>
  </div>
);

const M1_Contexte: Page = () => (
  <Frame mod={1} beats={2}>
    <Title>La fenêtre de contexte : tout ce que voit le modèle</Title>
    <Lede>Aucune mémoire entre deux appels : le harnais renvoie tout, à chaque tour. Hors de la fenêtre, rien n’existe.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 270, width: 1680 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Eyebrow c={C.navy} size={20}>
          Une session d’agent, après une heure de travail
        </Eyebrow>
        <span style={{ fontFamily: mono, fontSize: 19, color: C.muted }}>fenêtre de 200 k tokens · exemple</span>
      </div>
      <div style={{ marginTop: 14, height: 128, borderRadius: 16, boxShadow: `inset 0 0 0 3px ${C.navy}`, display: 'flex', alignItems: 'center', gap: 6, padding: '0 12px', boxSizing: 'border-box', overflow: 'hidden' }}>
        <M1CtxSeg w={150} tone="grey" label="Prompt système" k="≈ 12 k" />
        <M1CtxSeg w={190} tone="navy" label="Définitions d’outils" k="≈ 18 k" />
        <M1CtxSeg w={110} tone="violet" label="AGENTS.md" k="≈ 3 k" />
        <M1CtxSeg w={300} tone="blue" label="Fichiers lus" k="≈ 45 k" />
        <M1CtxSeg w={380} tone="yellow" label="Sorties d’outils (tests, logs)" k="≈ 62 k" />
        <M1CtxSeg w={200} tone="teal" label="Historique" k="≈ 30 k" />
        <M1CtxSeg w={90} tone="pink" label="Vous" k="1 k" />
        <div style={{ flex: 1, height: 104, borderRadius: 10, background: `repeating-linear-gradient(135deg, transparent 0 10px, ${C.panel} 10px 20px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: C.muted }}>
          libre
        </div>
      </div>
      <div className={b.on(1)} style={{ marginTop: 14, display: 'flex', gap: 36, fontSize: 21, color: C.soft }}>
        <span>
          <strong style={{ color: C.navy }}>1 k tokens</strong> ≈ 750 mots ≈ 100 lignes de code
        </span>
        <span>
          <strong style={{ color: C.navy }}>Fenêtres 2026</strong> : de 128 k à 1 M tokens selon le modèle
        </span>
        <span>
          <strong style={{ color: C.navy }}>La sortie</strong> aussi y compte
        </span>
      </div>
    </div>
    <div className={b.on(2)} style={{ position: 'absolute', left: 120, top: 560, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24 }}>
      <Card icon="loop" tone="navy" title="Renvoyé à chaque tour" size={22} pad={24}>
        Vingt tours = vingt fois le début de la session. D’où le coût, et le <strong>cache de prompt</strong> qui évite de tout repayer.
      </Card>
      <Card icon="eyeOff" tone="coral" title="Plein n’est pas mieux" size={22} pad={24}>
        Plus la fenêtre se remplit, moins chaque détail est bien lu, surtout au milieu (« lost in the middle », « context rot »).
      </Card>
      <Card icon="layers" tone="violet" title="Quand ça déborde" size={22} pad={24}>
        Le harnais <strong>compacte</strong> : il résume les anciens tours. Une consigne du début peut y disparaître.
      </Card>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 890, width: 1680, ...dl(800) }}>
      <Callout tone="yellow" icon="bulb" title="Pour le vibe coding" size={23}>
        Le contexte est un <strong>budget</strong>, pas un entrepôt : une tâche par session, les bons fichiers, le moins de bruit possible. On le mesure au Module 3.
      </Callout>
    </div>
  </Frame>
);

// ─── QCM ────────────────────────────────────────────────────────────────────
const M1_Qcm: Page = () => (
  <Frame mod={1} kind="qcm">
    <Title>QCM · Module 1 en quatre questions</Title>
    <QuizSeries y={200}>
      <QuizQ q="Pourquoi la même demande donne-t-elle deux codes différents ?" explain="À chaque pas, le modèle calcule une probabilité pour chaque token possible et en tire un : deux tirages divergent vite. La température règle l’étalement de ces choix.">
        <QOpt ok>Chaque token est tiré dans une distribution de probabilités</QOpt>
        <QOpt>Le modèle apprend entre vos deux demandes</QOpt>
        <QOpt>Le serveur choisit un modèle au hasard</QOpt>
      </QuizQ>
      <QuizQ q="Que sait le modèle de votre dépôt pendant une session ?" explain="Les poids sont figés après l’entraînement : le modèle ne connaît votre projet que par ce que le harnais place dans sa fenêtre de contexte, à chaque tour.">
        <QOpt>Tout : il a été entraîné sur GitHub</QOpt>
        <QOpt ok>Seulement ce que le harnais met dans sa fenêtre de contexte</QOpt>
        <QOpt>Ce qu’il a retenu de vos sessions précédentes</QOpt>
      </QuizQ>
      <QuizQ q="À quoi sert l’attention dans un Transformer ?" explain="Pour représenter un token, chaque couche d’attention pondère tous les autres tokens du contexte : « il » regarde « ticket », un « t » regarde « tickets ».">
        <QOpt>Choisir le modèle le plus rapide</QOpt>
        <QOpt>Compresser le contexte quand il est plein</QOpt>
        <QOpt ok>Pondérer les autres tokens pour interpréter chacun</QOpt>
      </QuizQ>
      <QuizQ q="Après deux heures, l’agent oublie une consigne du début. Le meilleur réflexe ?" explain="La consigne a pu être diluée ou résumée par la compaction. Une session neuve, avec un résumé court et les fichiers utiles, remet la consigne en pleine lumière ; la répéter dans AGENTS.md la rend permanente.">
        <QOpt ok>Nouvelle session : un résumé, les fichiers utiles, la consigne</QOpt>
        <QOpt>Passer à un modèle plus gros</QOpt>
        <QOpt>Répéter la consigne en majuscules dans le même fil</QOpt>
      </QuizQ>
    </QuizSeries>
  </Frame>
);

const M1_Pause: Page = () => <BreakPage mod={1} title="Pause" back="Reprise à 11 h 00 : le vibe coding, version pro." minutes={15} />;

// @@PAGES-BEGIN
export const __pages = [M1_Divider, M1_IAHistoire, M1_IAMLDL, M1_Neurones, M1_Entrainement, M1_Tokens, M1_Transformer, M1_Generation, M1_Contexte, M1_Hallucinations, M1_Agent, M1_Engineering, M1_Qcm, M1_Pause];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 1 · 9:30

OBJECTIF — Annoncer le module : comprendre le moteur pour comprendre les pratiques.

DIRE — « Premier module : l’IA sous le capot. Vous êtes développeurs, vous utilisez déjà ces outils. Mais chaque règle que je vais vous donner pendant trois jours, une tâche par session, des tests d’abord, un AGENTS.md court, s’explique par deux choses : la façon dont le modèle génère, et ce qu’il voit. Une heure et quart pour les poser. »

TRANSITION — « D’abord, quatre-vingts ans d’histoire, en une frise. »`,
  `⏱ 5 min · FRISE DE L’IA (interactive, 3 temps)

OBJECTIF — Situer les agents de code dans 80 ans d’histoire de l’IA, mettre des visages sur les grandes étapes, montrer l’accélération depuis 2017.

DIRE — « L’IA n’est pas née avec ChatGPT. 1943, McCulloch et Pitts modélisent le neurone. 1950, Turing pose la question : une machine peut-elle penser ? 1956, Dartmouth invente le mot. 1957, le perceptron de Rosenblatt apprend. Puis deux hivers : promesses non tenues, crédits coupés. Le renouveau vient de l’apprentissage : rétropropagation en 1986, réseaux convolutifs de Yann LeCun, pendant que Deep Blue bat Kasparov par la force brute. Puis le deep learning : ImageNet, AlexNet en 2012, AlphaGo en 2016. »

→ beat 1 « 2017 : l’article Transformer de Google, “Attention Is All You Need”. C’est l’architecture de tous les LLM actuels. GPT-3 en 2020, Copilot en 2021, ChatGPT fin 2022. »

→ beat 2 « Depuis 2024, les modèles agissent : MCP les branche à vos outils, 2025 est l’année des agents de code, Claude Code, Codex, le mode agent de Copilot, et février 2025 celle du mot “vibe coding”. 2026, celle des équipes d’agents. »

ANIMATION — Survoler un jalon ouvre sa fiche (personnes, contexte, anecdote) ; survoler une période affiche son résumé. En piocher deux ou trois selon le public : ELIZA, AlexNet entraîné dans une chambre, le coup 37 d’AlphaGo. Ne pas tout lire.

TRANSITION — « Remettons de l’ordre dans le vocabulaire. »`,
  `⏱ 3 min · IA, ML, DEEP LEARNING, LLM (3 temps + interaction)

OBJECTIF — Clarifier le vocabulaire : chaque terme est un cas particulier du précédent ; le machine learning inverse la programmation.

DIRE — « L’intelligence artificielle, c’est le grand cercle : toute machine qui fait une tâche qu’on dirait intelligente, y compris avec des règles écrites à la main. »

→ beat 1 « Le machine learning : on n’écrit plus les règles, on les fait apprendre à partir d’exemples. »

→ beat 2 « Le deep learning : de l’apprentissage avec des réseaux de neurones très profonds, depuis 2012. »

→ beat 3 « Et les LLM : des réseaux profonds géants entraînés sur du texte et du code. Votre agent de code est là, au centre. »

ANIMATION — En bas à droite, cliquer « Programmation classique » puis « Machine learning » : les entrées et la sortie s’inversent. « Vous, vous écrivez les règles. Le ML, lui, reçoit des exemples et fabrique les règles. C’est pour ça qu’il est fort sur le flou, et qu’on ne peut pas le prouver correct : on le teste. »

TRANSITION — « Ces règles apprises sont stockées dans des neurones artificiels. »`,
  `⏱ 3 min · NEURONE ET RÉSEAU (interactif, 2 temps)

OBJECTIF — Démystifier le neurone : une somme pondérée et un seuil ; un réseau, ce sont des couches de ces calculs.

DIRE — « Un neurone artificiel fait trois choses : multiplier chaque entrée par un poids, additionner, décider. Ici, un neurone jouet décide si un ticket est urgent. »

ANIMATION — Activer « En production » : la somme devient positive, le ticket passe URGENT. Activer « Simple faute de frappe » : poids négatif, il redevient normal. À droite, cliquer « Propager un signal ».

→ beat 1 « Personne n’a écrit 0,7 ou −0,6 : c’est l’entraînement qui trouve ces poids. »

→ beat 2 « GPT-3, en 2020 : 175 milliards de poids et 96 couches. Les modèles d’aujourd’hui sont plus grands encore. Le principe, lui, est celui de ce petit neurone. »

TRANSITION — « Comment trouve-t-on des milliards de poids ? En s’entraînant. »`,
  `⏱ 4 min · ENTRAÎNEMENT (interactif, 4 temps)

OBJECTIF — Faire comprendre l’entraînement : réduire l’erreur pas à pas ; les trois phases ; un modèle figé après coup.

DIRE — « Entraîner, c’est jouer à “devine le token suivant” sur des milliers de milliards d’exemples. À chaque erreur, on ajuste un peu les poids dans la direction qui réduit l’erreur : la descente de gradient. »

ANIMATION — Cliquer « Un pas » plusieurs fois : la boule descend. Monter le taux d’apprentissage vers 0,30 puis « 10 pas » : elle oscille ou diverge. « Trop prudent, c’est lent ; trop pressé, ça n’apprend plus. » Réinitialiser.

→ beat 1 « Phase 1, le pré-entraînement : des semaines sur des milliers de GPU. »

→ beat 2 « Phase 2 : on lui montre des consignes et de bonnes réponses ; il apprend à suivre une demande. »

→ beat 3 « Phase 3 : des humains, et de plus en plus des tests automatiques, notent ses réponses ; il apprend à préférer les meilleures. C’est là que les modèles de code apprennent à faire passer des tests, pour le meilleur et pour le pire. »

→ beat 4 « Ensuite, on fige les poids. Le modèle n’apprend rien pendant votre session. Ce qu’il sait d’Escale, il le sait uniquement par le contexte que le harnais lui envoie. »

TRANSITION — « On a parlé de tokens. C’est quoi, exactement ? »`,
  `⏱ 3 min · TOKENS (interactif, 1 temps)

OBJECTIF — Faire comprendre l’unité de base du modèle et ses trois conséquences : coût, limite de contexte, angles morts.

DIRE — « Le modèle ne lit ni des lettres ni des mots, il lit des tokens : des morceaux de mots. »

ANIMATION — Cliquer « Du code », puis « Du français », puis « La même chose en anglais » : comparer le nombre de caractères par token. Cliquer « Un identifiant » : un nom explicite se découpe en morceaux de sens. Activer « Ce que voit le modèle : des nombres ». Le découpage affiché est illustratif.

→ beat 1 « Trois conséquences. La facture : les agents se paient en tokens, entrée et sortie. La limite : la fenêtre de contexte se mesure en tokens. Les angles morts : compter des lettres ou des caractères dans une regex, c’est difficile pour lui. »

TRANSITION — « Comment le modèle relie-t-il ces tokens entre eux ? Avec l’attention. »`,
  `⏱ 4 min · TRANSFORMER ET ATTENTION (interactif, 1 temps)

OBJECTIF — Donner l’intuition de l’attention : chaque token pondère tous les autres pour comprendre le contexte.

DIRE — « 2017, Google publie le Transformer. Son idée : pour comprendre un token, chaque token regarde tous les autres et décide lesquels comptent. »

ANIMATION — Phrase : cliquer « il » : il regarde surtout « ticket ». Cliquer « refuse » puis « long ». Onglet « Du code » : cliquer le second « t » : il regarde « tickets », d’où les champs de ticket proposés ensuite. Les poids affichés sont illustratifs.

→ beat 1 « La chaîne complète : texte découpé en tokens, chaque token devient un vecteur, des dizaines de couches d’attention, puis une probabilité pour chaque token possible. On en choisit un, on l’ajoute… et on recommence. Conséquence pratique : de bons noms dans votre code, c’est du contexte que l’attention exploite. »

TRANSITION — « Ce choix du token suivant, regardons-le de près. »`,
  `⏱ 4 min · GÉNÉRATION PROBABILISTE (démo interactive, 1 temps)

OBJECTIF — Faire vivre la prédiction probabiliste et la température ; plausible n’est pas correct.

DIRE — « Après “new Date(ticket.echeance) <”, le modèle calcule une probabilité pour chaque suite. “maintenant”, le paramètre, est la bonne. “new Date()” et “Date.now()” marchent… mais ignorent le paramètre, et le code devient difficile à tester. “ticket.creeLe”, c’est une logique fausse. “aujourdhui”, une variable qui n’existe pas. »

ANIMATION — Température 0,2 : « Tirer un token » cinq fois, presque toujours la même réponse. Monter à 1,8 : tirer cinq fois, les suites douteuses apparaissent. Lire le compteur « suites douteuses ».

→ beat 1 « Le token tiré est ajouté, et il prédit le suivant. Deux conséquences pour le vibe coding : la même demande donne des codes différents, donc on ne juge pas un agent sur un seul essai ; et la suite la plus probable est celle qu’on voit le plus souvent sur Internet, pas forcément la bonne pour votre projet. Plausible n’est pas correct : c’est le test qui tranche. »

TRANSITION — « Ce que le modèle peut prendre en compte tient dans une fenêtre. »`,
  `⏱ 5 min · FENÊTRE DE CONTEXTE (2 temps)

OBJECTIF — Faire comprendre que le modèle est sans état, que tout est renvoyé à chaque tour, et que le contexte est un budget.

DIRE — « Le modèle n’a pas de mémoire entre deux appels. À chaque tour, le harnais lui renvoie tout : son prompt système, la définition de chaque outil, vos instructions, les fichiers lus, les sorties d’outils, l’historique, et votre message. Regardez qui prend la place : pas vous. Votre message fait mille tokens ; les sorties de tests et les logs en font soixante mille. »

→ beat 1 « Ordres de grandeur : mille tokens, c’est environ sept cent cinquante mots ou cent lignes de code. Les fenêtres vont de 128 000 à un million de tokens selon les modèles. Et la réponse générée compte aussi. »

→ beat 2 « Trois conséquences. Un : tout est renvoyé à chaque tour, d’où le coût, et le cache de prompt, qui évite de repayer un début de session identique. Deux : plein n’est pas mieux. Les études “lost in the middle” et “context rot” montrent qu’un détail est moins bien exploité quand la fenêtre se remplit, surtout au milieu. Trois : quand ça déborde, le harnais compacte, il résume, et une consigne du début peut disparaître. »

ANIMATION — Demander au micro : « Qui a déjà vu un agent “oublier” une règle au bout d’une heure ? » Écouter une ou deux réponses : c’est ce mécanisme.

TRANSITION — « Et quand le plausible est complètement faux, on parle d’hallucination. »`,
  `⏱ 3 min · HALLUCINATIONS (4 temps, cartes à retourner)

OBJECTIF — Expliquer pourquoi le modèle invente, et donner les premiers réflexes (approfondis au Module 9).

DIRE — « Le modèle ne consulte pas une base de faits. Il complète avec ce qui ressemble le plus à du vrai. »

→ beat 1 « Une méthode sortBy qui n’existe pas sur les tableaux JavaScript. »

→ beat 2 « Un paquet npm inventé : danger, quelqu’un a pu le publier exprès. On en reparle au Module 9, c’est le slopsquatting. »

→ beat 3 « Un réglage imaginaire, ignoré sans bruit. »

→ beat 4 « Pourquoi ? Motif rare, contexte incomplet, question qui présuppose la réponse. Vos parades : exécuter, tester, donner la doc à jour, par exemple avec Context7 au Module 6, vérifier la source. »

ANIMATION — Les cartes se retournent aussi au clic. Question au micro : « Laquelle vous a déjà piégé ? » (une ou deux réponses).

TRANSITION — « Donnons maintenant des outils au modèle, et le droit de recommencer : on obtient un agent. »`,
  `⏱ 4 min · LA BOUCLE AGENTIQUE (10 temps ou lecture automatique)

OBJECTIF — Faire comprendre ce qu’est un agent : un LLM + des outils + une boucle ; et la place de l’humain.

DIRE — « Le chat répond avec du texte. Un agent agit : il lit des fichiers, les modifie, lance des commandes, observe le résultat, et recommence jusqu’à l’objectif. »

ANIMATION — Avancer clic par clic : chaque clic ajoute une ligne au journal et allume le nœud correspondant (Réfléchir, Agir, Observer). → beat 1 il planifie ; → beat 2 il lit le test ; → beat 3 il observe la règle ; → beat 4 il édite ; → beat 5 il lance les tests, et vous approuvez la commande ; → beat 6 un échec ; → beat 7 il replanifie ; → beat 8 il corrige ; → beat 9 tout est vert ; → beat 10 il rend la main avec un résumé et un diff. Variante : bouton « Lecture automatique ».

DIRE (fin) — « Regardez l’étape 6 : il s’est trompé, et c’est le test qui l’a vu, pas lui. Sans test, l’agent aurait annoncé “terminé”. Toute la formation tient dans cette phrase : le vibe coding marche quand la boucle a un juge. »

TRANSITION — « Comment guider un modèle ou un agent ? Trois leviers. »`,
  `⏱ 4 min · PROMPT, CONTEXTE, HARNAIS (2 temps + clic sur les couches)

OBJECTIF — Distinguer les trois leviers : ce que l’on demande, ce que le modèle voit, le cadre dans lequel l’agent agit. Annoncer le fil des trois jours.

DIRE — « Le prompt engineering : l’art de formuler. Objectif, contraintes, format, exemple. »

→ beat 1 « Le context engineering, terme popularisé en 2025 : choisir ce que le modèle voit. Les bons fichiers, les règles du projet, une session propre, pas de bruit. C’est le Module 3. »

→ beat 2 « Le harness engineering, le harnais : le cadre de l’agent. Quels outils, quelles permissions, quels garde-fous automatiques comme les tests et les hooks, quel bac à sable, et une revue humaine à la fin. Plus vous déléguez, plus le harnais compte : c’est le sujet des Modules 3 à 7. »

ANIMATION — Cliquer chaque couche pour revenir sur un niveau ; le panneau de droite liste ce qu’on règle et où ça se trouve dans les outils.

TRANSITION — « Vérifions avant la pause. »`,
  `⏱ 5 min · QCM MODULE 1 (vote oral)

OBJECTIF — Vérifier : génération probabiliste, modèle sans état, attention, contexte qui se dilue.

DIRE — « Quatre questions. Répondez dans le Chat, A, B ou C, puis je clique. »

ANIMATION — Question 4 : faire le lien avec le Module 3, où la consigne permanente va dans AGENTS.md.

TRANSITION — « Pause de quinze minutes. »`,
  `⏱ 15 min · PAUSE · 10:45

DIRE — « Quinze minutes loin de l’écran. On reprend à 11 h 00 : ce qu’est vraiment le vibe coding, et votre premier atelier. »`,
];
// @@NOTES-END
