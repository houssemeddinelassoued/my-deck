// ─── Module 5 · Productivité, tests et sécurité (10–15 %) ────────────────────

const M5_Section: Page = () => (
  <Section n={5} title="Productivité, tests et sécurité" sub="Générer, refactorer, documenter, moderniser du code legacy, écrire des tests et des assertions, corriger failles et lenteurs." dur="50 min · lab 4" kind="atelier">
    <SecItem n={1}>Les cas d’usage du quotidien</SecItem>
    <SecItem n={2}>Moderniser du code legacy</SecItem>
    <SecItem n={3}>Tests unitaires, d’intégration, cas limites</SecItem>
    <SecItem n={4}>Sécurité et performance · lab 4</SecItem>
  </Section>
);

// ─── Cas d'usage ────────────────────────────────────────────────────────────
const USES: [string, IconName, string, string, string][] = [
  ['gen', 'code', 'Générer', '« Écris une fonction qui regroupe les trajets par ville d’arrivée. »', 'Du code à partir d’une intention : commentaire, Chat ou agent.'],
  ['refa', 'layers', 'Refactorer', '« Extrais la validation de reserverPlace dans une fonction dédiée, sans changer le comportement. »', 'Toujours avec des tests verts avant et après : le risque, c’est la régression.'],
  ['doc', 'doc', 'Documenter', '/doc sur la sélection, ou « Écris la section Installation du README. »', 'JSDoc, README, messages de commit, résumés de PR.'],
  ['learn', 'book', 'Apprendre', '« Explique ce module comme à un nouvel arrivant. » /explain', 'Moins de recherches hors de l’IDE : moins de changements de contexte.'],
  ['data', 'database', 'Données d’exemple', '« Génère 20 trajets réalistes, dont 3 complets, au format de data/trajets.json. »', 'Jeux de test, fixtures, données de démo, sans données réelles.'],
  ['conv', 'loop', 'Convertir', '« Convertis ce fichier JavaScript en TypeScript avec des types stricts. »', 'Changer de langage, de version, de bibliothèque. Une regex depuis une phrase.'],
];
const M5_Usages: Page = () => (
  <Frame mod={5}>
    <Title>Les cas d’usage qui font gagner du temps</Title>
    <Tabs initial="gen" style={{ position: 'absolute', left: 120, top: 210, width: 1680 }}>
      <div className={A.in} style={{ display: 'flex', gap: 10 }}>
        {USES.map(([id, icon, t]) => (
          <TabBtn key={id} id={id} icon={icon}>
            {t}
          </TabBtn>
        ))}
      </div>
      {USES.map(([id, icon, t, prompt, why]) => (
        <TabPane key={id} id={id}>
          <div style={{ marginTop: 34, display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 30 }}>
            <div style={{ position: 'relative', overflow: 'hidden', boxSizing: 'border-box', height: 520, padding: '36px 38px', background: C.rasp, color: '#fff' }}>
              <Ribbon kind="wave" left={330} top={250} width={360} height={300} stroke={24} anim={false} />
              <Icon name={icon} size={64} color={C.aqua} />
              <div style={{ position: 'relative', marginTop: 22, fontFamily: display, fontSize: 56, lineHeight: 1.05 }}>{t}</div>
              <div style={{ position: 'relative', marginTop: 20, fontSize: 28, lineHeight: 1.4 }}>{why}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <PromptBox label="Exemple de demande" size={27}>
                {prompt}
              </PromptBox>
              <Callout tone="teal" icon="checkCircle" title="Le réflexe" size={25}>
                Relire, lancer les tests, et garder la main sur l’architecture : Copilot accélère, il ne décide pas.
              </Callout>
            </div>
          </div>
        </TabPane>
      ))}
    </Tabs>
  </Frame>
);

// ─── Démo : moderniser du legacy ────────────────────────────────────────────
const M5_Legacy: Page = () => (
  <Frame mod={5} kind="demo" beats={3}>
    <Title>Démo · moderniser un module legacy</Title>
    <Lede>src/legacy/notifications.js : des rappels imbriqués, écrits il y a dix ans.</Lede>
    <Code title="Avant" size={19} cls={A.in} style={{ position: 'absolute', left: 120, top: 280, width: 800, ...dl(100) }}>
      <Jk>var</Jk> notifier = <Jk>function</Jk>(id, cb) {'{'}
      {'\n  '}lireTrajet(id, <Jk>function</Jk>(err, t) {'{'}
      {'\n    '}
      <Jk>if</Jk> (err) <Jk>return</Jk> cb(err);
      {'\n    '}lirePassagers(t, <Jk>function</Jk>(err, ps) {'{'}
      {'\n      '}
      <Jk>if</Jk> (err) <Jk>return</Jk> cb(err);
      {'\n      '}envoyer(ps, <Jk>function</Jk>(err) {'{'}
      {'\n        '}cb(err, ps.length);
      {'\n      '}
      {'});\n    });\n  });\n};'}
    </Code>
    <PromptBox label="La demande" size={22} cls={b.on(1)} style={{ position: 'absolute', left: 120, top: 760, width: 800 }}>
      « Réécris notifier en async/await avec les versions promesses des fonctions. Garde la même signature publique, et vérifie avec les tests existants. »
    </PromptBox>
    <Code title="Après" size={19} cls={b.left(2)} style={{ position: 'absolute', left: 1000, top: 280, width: 800 }}>
      <Jk>export async function</Jk> notifier(id) {'{'}
      {'\n  '}
      <Jk>const</Jk> trajet = <Jk>await</Jk> lireTrajet(id);
      {'\n  '}
      <Jk>const</Jk> passagers = <Jk>await</Jk> lirePassagers(trajet);
      {'\n  '}
      <Jk>await</Jk> envoyer(passagers);
      {'\n  '}
      <Jk>return</Jk> passagers.length;
      {'\n}'}
    </Code>
    <Callout tone="coral" icon="alert" title="Attention à la signature" size={22} cls={b.on(3)} style={{ position: 'absolute', left: 1000, top: 620, width: 800 }}>
      La version moderne renvoie une promesse : les appelants qui passaient un rappel cassent. Copilot l’a-t-il signalé ? Les tests vous le diront.
    </Callout>
  </Frame>
);

// ─── Tests ──────────────────────────────────────────────────────────────────
const M5_Tests: Page = () => (
  <Frame mod={5} beats={3}>
    <Title>Des tests avec Copilot : d’abord la spécification</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 760, display: 'flex', flexDirection: 'column', gap: 18 }}>
      {(
        [
          ['coral', 'Rouge', 'J’écris le test d’abord : il décrit le comportement voulu, et il échoue.', 0],
          ['green', 'Vert', 'Je demande l’implémentation qui fait passer ce test.', 1],
          ['blue', 'Refactor', 'J’améliore le code, les tests restent verts.', 2],
        ] as [Tone, string, string, number][]
      ).map(([tone, t, s, beat]) => (
        <div key={t} className={beat ? b.left(beat) : A.left} style={{ display: 'flex', gap: 20, alignItems: 'center', padding: '22px 26px', background: T[tone].bg, boxShadow: `inset 8px 0 0 ${STRONG[tone]}` }}>
          <span style={{ fontFamily: display, fontSize: 44, color: T[tone].fg, width: 170 }}>{t}</span>
          <span style={{ fontSize: 24, lineHeight: 1.4, color: C.ink }}>{s}</span>
        </div>
      ))}
      <Callout tone="violet" icon="flag" title="À l’examen" size={22} cls={b.on(3)}>
        En TDD, on écrit le test d’abord, puis on demande l’implémentation. /tests génère des tests unitaires ; un test d’intégration vérifie plusieurs modules ensemble (ici : la route HTTP).
      </Callout>
    </div>
    <Code title="test/trajets.test.js (généré, relu)" size={19} cls={A.right} style={{ position: 'absolute', left: 940, top: 220, width: 860, ...dl(200) }}>
      <Jk>import</Jk> {'{ test }'} <Jk>from</Jk> <Js>'node:test'</Js>;{'\n'}
      <Jk>import</Jk> assert <Jk>from</Jk> <Js>'node:assert/strict'</Js>;{'\n\n'}
      test(<Js>'refuse plus de places que disponibles'</Js>, () ={'>'} {'{'}
      {'\n  '}
      <Jk>const</Jk> t = {'{ placesLibres: 2, passagers: [] }'};{'\n  '}
      assert.throws(() ={'>'} reserverPlace(t, <Jn>3</Jn>, <Js>'ana'</Js>), /complet/);
      {'\n  '}assert.equal(t.placesLibres, <Jn>2</Jn>);{'  '}
      <Jc>// rien n’a bougé</Jc>
      {'\n});\n\n'}
      test(<Js>'refuse un nombre de places nul ou négatif'</Js>, () ={'>'} {'{'}
      {'\n  '}assert.throws(() ={'>'} reserverPlace(t, <Jn>0</Jn>, <Js>'ana'</Js>));
      {'\n});'}
    </Code>
  </Frame>
);

// ─── Exercice : les cas limites ─────────────────────────────────────────────
const EDGE: [string, string][] = [
  ['0 place demandée', 'Refuser : nombre entier ≥ 1'],
  ['Nombre négatif ou décimal', 'Refuser : 1,5 place n’existe pas'],
  ['Plus de places que libres', 'Refuser, sans modifier le trajet'],
  ['Trajet déjà parti', 'Refuser : date passée'],
  ['Même passager deux fois', 'Refuser ou cumuler : à décider !'],
  ['Conducteur passager', 'Refuser : il est déjà dans la voiture'],
  ['Passager vide ou absent', 'Refuser : identifiant obligatoire'],
  ['Deux réservations en même temps', 'Concurrence : au-delà du test unitaire'],
];
const EdgeFront = ({ n }: { n: number }) => (
  <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
    <Num n={n} size={46} />
    <span style={{ fontSize: 24, color: C.muted }}>Cas limite ?</span>
  </div>
);
const M5_CasLimites: Page = () => (
  <Frame mod={5} kind="exercice">
    <Title>Chasse aux cas limites : reserverPlace(trajet, nombre, passager)</Title>
    <Lede>Annoncez un cas limite au micro : je retourne la carte correspondante. Copilot les a-t-il tous trouvés ?</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22 }}>
      {EDGE.map(([t, s], i) => (
        <FlipCard key={t} w={403} h={250} cls={A.in} style={dl(80 + i * 60)} backTone={i === 7 ? 'yellow' : 'green'}
          front={<EdgeFront n={i + 1} />}
          back={
            <div>
              <div style={{ fontSize: 27, fontWeight: 700, color: C.ink }}>{t}</div>
              <div style={{ marginTop: 10, fontSize: 22, lineHeight: 1.4, color: C.soft }}>{s}</div>
            </div>
          }
        />
      ))}
    </div>
    <PromptBox label="Le prompt qui fait gagner du temps" size={23} cls={A.in} style={{ position: 'absolute', left: 120, top: 860, width: 1680, ...dl(700) }}>
      « Liste les cas limites de reserverPlace, puis écris une assertion pour chacun. »
    </PromptBox>
  </Frame>
);

// ─── Sécurité et performance : repérez les failles ──────────────────────────
const SrvLine = ({ n, children, bad }: { n: number; children?: ReactNode; bad?: boolean }) => (
  <div style={{ display: 'flex', fontFamily: mono, fontSize: 19, lineHeight: '33px', background: bad ? 'rgba(200,85,61,.14)' : 'transparent' }}>
    <span style={{ width: 46, flex: 'none', textAlign: 'right', paddingRight: 14, color: '#7D8B8D' }}>{n}</span>
    <span style={{ whiteSpace: 'pre', color: '#E8EEEE' }}>{children}</span>
  </div>
);
const M5_Securite: Page = () => (
  <Frame mod={5} kind="exercice">
    <Title>Repérez les failles de src/server.js</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 200, width: 1000, height: 760, boxSizing: 'border-box', padding: '16px 0', background: '#1E2A2C', ...dl(100) }}>
      <SrvLine n={3}>const CLE_CARTES = "sk_live_9f2c41aa0d";</SrvLine>
      <SrvLine n={4} />
      <SrvLine n={5}>if (url.pathname === "/recherche") {'{'}</SrvLine>
      <SrvLine n={6}>  const q = url.searchParams.get("q");</SrvLine>
      <SrvLine n={7}>  res.end(`&lt;h1&gt;Résultats pour ${'{'}q{'}'}&lt;/h1&gt;`);</SrvLine>
      <SrvLine n={8}>{'}'}</SrvLine>
      <SrvLine n={9} />
      <SrvLine n={10}>if (url.pathname === "/export") {'{'}</SrvLine>
      <SrvLine n={11}>  const f = url.searchParams.get("fichier");</SrvLine>
      <SrvLine n={12}>  res.end(readFileSync("data/" + f));</SrvLine>
      <SrvLine n={13}>{'}'}</SrvLine>
      <SrvLine n={14} />
      <SrvLine n={15}>const sql = "SELECT * FROM trajets</SrvLine>
      <SrvLine n={16}>  WHERE ville = '" + ville + "'";</SrvLine>
      <SrvLine n={17} />
      <SrvLine n={18}>for (const r of reservations)</SrvLine>
      <SrvLine n={19}>  r.trajet = trajets.find(t =&gt; t.id === r.id);</SrvLine>
    </div>
    <HotspotBoard x={1170} y={200} w={630} title="Failles repérées" intro={<Hint>Annoncez une faille et sa ligne : je clique le repère.</Hint>}>
      <Hotspot n={1} x={1040} y={232} title="Secret en dur (ligne 3)" tag="secret">
        Il finit dans l’historique Git. → process.env.CLE_CARTES, et secret scanning avec protection au push.
      </Hotspot>
      <Hotspot n={2} x={1040} y={331} title="XSS (ligne 7)" tag="injection">
        q est renvoyé tel quel dans du HTML. → Échapper la sortie (ou ne renvoyer que du JSON), valider l’entrée.
      </Hotspot>
      <Hotspot n={3} x={1040} y={463} title="Traversée de chemin (ligne 12)" tag="fichiers">
        fichier=../../.env lit n’importe quel fichier. → Liste blanche de noms, path.basename, vérifier le dossier final.
      </Hotspot>
      <Hotspot n={4} x={1040} y={562} title="Injection SQL (lignes 15-16)" tag="injection">
        La valeur est concaténée dans la requête. → Requête paramétrée.
      </Hotspot>
      <Hotspot n={5} x={1040} y={661} title="Performance (lignes 18-19)" tag="perf">
        find dans une boucle : O(n × m). → Indexer les trajets dans une Map une fois, puis lire en O(1).
      </Hotspot>
    </HotspotBoard>
  </Frame>
);

// ─── Lab 4 ──────────────────────────────────────────────────────────────────
const M5_Lab4: Page = () => (
  <Selon
    fill
    own={
      <AtelierPage
          mod={5}
          n="Lab 4"
          title="Tests, failles et code legacy"
          minutes={30}
          timerId="lab-4"
          objective={<>Couvrir reserverPlace par des tests de cas limites, corriger les failles de server.js, moderniser le module legacy.</>}
          deliver={<>Des tests de cas limites verts, server.js corrigé (secret, XSS, chemin), notifications.js en async/await.</>}
          crit={
            <>
              <CheckItem id="l4a" size={22}>Au moins 5 cas limites testés</CheckItem>
              <CheckItem id="l4b" size={22}>3 failles corrigées, correctifs relus</CheckItem>
              <CheckItem id="l4c" size={22}>Legacy modernisé, tests verts</CheckItem>
            </>
          }
        >
          <Do n={1}>Sélectionnez reserverPlace : /tests. Puis « Liste les cas limites et ajoute une assertion pour chacun ».</Do>
          <Do n={2}>npm test. Un cas échoue ? Corrigez la fonction, pas le test, sauf s’il est faux.</Do>
          <Do n={3}>Ouvrez src/server.js : « Fais une revue de sécurité de ce fichier, classe les failles par gravité ».</Do>
          <Do n={4}>Corrigez les failles une par une avec Copilot. Relancez npm test après chacune.</Do>
          <Do n={5}>src/legacy/notifications.js : modernisez en async/await, en gardant les tests verts.</Do>
        </AtelierPage>
    }
    go={
      <AtelierPage
        mod={5}
        n="Lab 4"
        title="Develop unit tests using GitHub Copilot"
        minutes={30}
        timerId="lab-4"
        tools="Environnement de lab GoDeploy (Git, .NET SDK 9, VS Code + C# Dev Kit) · votre compte GitHub"
        source={<>Develop unit tests using GitHub Copilot · application <strong>MicrosoftLearning/mslearn-github-copilot-dev</strong> (C#)</>}
        objective={<>Étendre le projet de tests unitaires d’une application de bibliothèque : une nouvelle classe de tests en mode Agent, des tests ciblés, puis l’exécution.</>}
        deliver={<>Une classe de tests pour l’accès aux données et des tests de <strong>GetLoan</strong> qui passent.</>}
        crit={
          <>
            <CheckItem id="g4a" size={22}>Approche de test existante comprise</CheckItem>
            <CheckItem id="g4b" size={22}>Tests générés puis relus, cas limites compris</CheckItem>
            <CheckItem id="g4c" size={22}>dotnet test : tout est vert</CheckItem>
          </>
        }
      >
        <Do n={1}>GoDeploy › Develop unit tests : téléchargez et dézippez AZ2007LabAppM4.zip, ouvrez la solution dans VS Code.</Do>
        <Do n={2}>Demandez au Chat (Ask) d’expliquer l’approche du projet UnitTests existant.</Do>
        <Do n={3}>Mode Agent : créez la nouvelle classe de tests pour les classes d’accès aux données.</Do>
        <Do n={4}>Générez les tests de GetLoan, puis demandez les cas limites oubliés.</Do>
        <Do n={5}>Lancez les tests, corrigez ce qui échoue, relisez chaque assertion.</Do>
      </AtelierPage>
    }
  />
);

const M5_Synth: Page = () => (
  <SynthPage mod={5} title="Module 5 · Ce qu’il faut retenir" poste={<>Avant chaque refactoring : des tests verts. Après chaque génération : « quels cas limites ? ».</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Générer, refactorer, documenter, apprendre, données d’exemple, convertir, moderniser.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={200}>
      Refactoring : le risque, c’est la régression. Les tests sont votre filet.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={300}>
      /tests pour les tests unitaires ; en TDD, le test d’abord ; demandez les cas limites.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={400}>
      Copilot aide à repérer secrets, XSS, injections et lenteurs. La validation reste humaine.
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M5_Section, M5_Usages, M5_Legacy, M5_Tests, M5_CasLimites, M5_Securite, M5_Lab4, M5_Synth, P_Pause2];
// @@PAGES-END
// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 5 · 14 h 40

OBJECTIF — Annoncer le domaine « productivité » (10 à 15 %) : génération, refactoring, documentation, legacy, tests, sécurité.

DIRE — « On a vu comment parler à Copilot. Voyons ce qu’on lui fait faire, et comment on vérifie. »

TRANSITION — « Six cas d’usage du quotidien. »`,
  `⏱ 5 min

OBJECTIF — Parcourir les cas d’usage cités par l’examen.

ANIMATION — Cliquez les six onglets. Pour deux ou trois, demandez : « Qui l’a déjà fait ? Avec quel résultat ? »

DIRE — « Générer. » → « Refactorer : le risque principal, c’est la régression ou le cas limite oublié. » → « Documenter. » → « Apprendre : moins de recherches, moins de changements de contexte. » → « Données d’exemple. » → « Convertir : JavaScript vers TypeScript, une regex depuis une phrase. »

À L’EXAMEN — « Copilot peut-il convertir du JavaScript en TypeScript ? » Oui. « Les regex ? » Il traduit une demande en langage naturel en expression régulière, à tester.

TRANSITION — « Le cas le plus rentable : le code legacy. »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Montrer une modernisation et son piège.

ANIMATION — → beat 1 : le prompt ; → beat 2 : le code moderne ; → beat 3 : l’alerte sur la signature. Idéalement, faites-le en vrai sur src/legacy/notifications.js.

DIRE — « Une pyramide de rappels. » → beat 1 « Ma demande précise : async/await, même signature, vérifier avec les tests. » → beat 2 « Le résultat est plus lisible. » → beat 3 « Mais la signature a changé : les appelants cassent. Voilà pourquoi les tests d’abord. »

TRANSITION — « Les tests, justement. »`,
  `⏱ 5 min

OBJECTIF — Tests unitaires et d’intégration, TDD avec Copilot, assertions.

ANIMATION — Rouge est affiché ; → beat 1 et 2 : vert, refactor ; → beat 3 : l’encadré examen.

DIRE — « Rouge : le test décrit ce que je veux. » → beat 1 « Vert : Copilot implémente. » → beat 2 « Refactor : on améliore. » → beat 3 « Et à droite, un test généré et relu : deux cas, avec des assertions précises. »

TRANSITION — « Les cas limites : c’est là que Copilot oublie le plus. »`,
  `⏱ 5 min · EXERCICE

OBJECTIF — Faire trouver les cas limites par le groupe, puis montrer le prompt qui les obtient de Copilot.

ANIMATION — Les participants annoncent des cas au micro ; cliquez la carte qui correspond. Après 3 minutes, retournez celles qui restent.

DIRE — « Le cas 5 n’a pas de bonne réponse technique : c’est une règle métier à décider. Copilot ne peut pas la deviner. » → « Le cas 8 dépasse le test unitaire. »

TRANSITION — « Après les cas limites, les failles. »`,
  `⏱ 6 min · EXERCICE

OBJECTIF — Reconnaître secrets en dur, XSS, traversée de chemin, injection SQL, et une lenteur.

ANIMATION — Demandez : « Quelle faille voyez-vous, à quelle ligne ? » Cliquez le repère annoncé : l’explication s’ouvre dans le panneau. « Tout afficher » pour finir.

DIRE — « Copilot peut signaler ces schémas et proposer une version plus sûre. Ses filtres bloquent aussi certains schémas à la génération. Mais c’est vous qui validez. »

À L’EXAMEN — Secret en dur = « hardcoded credentials ». XSS : échappement et validation des entrées.

TRANSITION — « Vous allez corriger ces failles vous-mêmes : lab 4. »`,
  `⏱ 30 min · LAB 4 (individuel)

MODE GODEPLOY — Lab officiel « Develop unit tests using GitHub Copilot » (C#, environ 25 min). Il demande Git, le SDK .NET 9 et l’extension C# Dev Kit : utilisez l’environnement de lab GoDeploy. S’il manque, basculez sur « Leveling up code reviews and pull requests » (skills/copilot-code-review), qui couvre la revue de code et les instructions de revue. C’est aussi le bonus (lab 09) pour ceux qui finissent le lab 4 en avance.

OBJECTIF — Tests de cas limites, correction de failles, modernisation, chacun sur son poste.

ANIMATION — Lancez le minuteur. Le guide (page « Lab 4 ») détaille les indices dans l’ordre. Points d’étape à 10 et 20 minutes. Bloqué → partage d’écran 2 minutes.

RESTITUTION — Deux ou trois volontaires montrent un correctif de sécurité : « Qu’a proposé Copilot, qu’avez-vous changé ? »

PIÈGES — Corriger le test au lieu du code ; accepter un correctif XSS qui échappe trop tôt (dans les données au lieu de la sortie) ; oublier la traversée de chemin avec des chemins encodés (%2e%2e).

TRANSITION — « Ce qu’il faut retenir. »`,
  `⏱ 1 min · SYNTHÈSE

DIRE — Relisez les quatre lignes.

TRANSITION — « Courte pause de 10 minutes. On se retrouve à 15 h 40 pour les garde-fous, puis l’examen blanc. »`,
  `⏱ 10 min · PAUSE

LOGISTIQUE — Lancez le minuteur. Au retour, annoncez la suite : garde-fous (25 min) puis examen blanc.`,
];
// @@NOTES-END
