// ─── Module 1 · Utiliser GitHub Copilot de façon responsable (15–20 %) ───────

const M1_Section: Page = () => (
  <Section n={1} title="Utiliser Copilot de façon responsable" sub="Risques et limites de l’IA générative, principes éthiques, dommages et parades, validation de la sortie." dur="30 min">
    <SecItem n={1}>Les risques et les limites de l’IA générative</SecItem>
    <SecItem n={2}>Les six principes de l’IA responsable</SecItem>
    <SecItem n={3}>Dommages possibles et parades</SecItem>
    <SecItem n={4}>Valider la sortie, opérer Copilot avec soin</SecItem>
  </Section>
);

// ─── Risques et limites ─────────────────────────────────────────────────────
const RISKS: { icon: IconName; title: string; text: string; ex: string }[] = [
  { icon: 'alert', title: 'Hallucinations', text: 'Une réponse plausible mais fausse : fonction, option ou bibliothèque inventée.', ex: 'npm install express-validatorz' },
  { icon: 'shield', title: 'Code non sûr', text: 'Le modèle a appris sur du code public, failles comprises.', ex: '"SELECT … WHERE id = " + id' },
  { icon: 'calendar', title: 'Connaissances datées', text: 'Une date de coupure : API dépréciées, versions anciennes.', ex: 'request() au lieu de fetch()' },
  { icon: 'scale', title: 'Biais', text: 'Les biais des données d’entraînement se retrouvent dans les sorties.', ex: 'noms, exemples, cas oubliés' },
  { icon: 'book', title: 'Licences', text: 'Une suggestion peut reproduire du code public sous licence.', ex: 'bloc GPL recopié' },
  { icon: 'humanCheck', title: 'Sur-confiance', text: 'Le biais d’automatisation : on accepte sans lire parce que « ça marche ».', ex: 'Tab, Tab, Tab…' },
];

const M1_Risques: Page = () => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Frame mod={1}>
      <Title>Ce que l’IA générative fait mal</Title>
      <Lede>Six risques à connaître pour l’examen… et pour votre code. Cliquez une carte pour un exemple.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
        {RISKS.map((r, i) => {
          const on = open === i;
          return (
            <button
              key={r.title}
              type="button"
              data-osd-interactive
              onClick={(e) => {
                e.currentTarget.blur();
                setOpen(on ? null : i);
              }}
              className={A.in}
              style={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', height: 300, padding: '28px 30px', background: on ? C.rasp : C.card, boxShadow: on ? 'none' : `${SHADOW}, inset 0 6px 0 ${C.rasp}`, display: 'flex', flexDirection: 'column', transition: 'background 250ms ease', ...dl(100 + i * 90) }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <Icon name={r.icon} size={40} color={on ? '#fff' : C.rasp} />
                <span style={{ fontFamily: body, fontWeight: 700, fontSize: 30, color: on ? '#fff' : C.ink }}>{r.title}</span>
              </div>
              <div style={{ marginTop: 14, fontSize: 24, lineHeight: 1.4, color: on ? '#fff' : C.soft }}>{r.text}</div>
              <div style={{ marginTop: 'auto', fontFamily: mono, fontSize: 20, color: on ? C.aqua : C.muted, opacity: on ? 1 : 0.0, transition: 'opacity 250ms ease' }}>{r.ex}</div>
            </button>
          );
        })}
      </div>
    </Frame>
  );
};

// ─── Les six principes de l'IA responsable (Microsoft) ──────────────────────
const PRINCIPLES: { id: string; name: string; icon: IconName; def: string; copilot: string }[] = [
  { id: 'equite', name: 'Équité', icon: 'scale', def: 'Traiter toutes les personnes de manière juste.', copilot: 'Relire les exemples et les données de test générés : variété des noms, des langues, des cas.' },
  { id: 'fiabilite', name: 'Fiabilité et sécurité', icon: 'shieldCheck', def: 'Fonctionner de façon fiable et sûre, y compris dans les cas imprévus.', copilot: 'Tests, revue de code et analyse statique avant toute fusion.' },
  { id: 'confidentialite', name: 'Confidentialité et sécurité', icon: 'lock', def: 'Protéger les données personnelles et résister aux attaques.', copilot: 'Exclusions de contenu, aucun secret dans un prompt, politiques d’organisation.' },
  { id: 'inclusion', name: 'Inclusion', icon: 'users', def: 'Servir et impliquer tout le monde.', copilot: 'Demander du code accessible : libellés, contraste, navigation au clavier.' },
  { id: 'transparence', name: 'Transparence', icon: 'eye', def: 'Rendre compréhensibles le fonctionnement et les limites.', copilot: 'Référencement du code public, mention de l’IA dans la PR quand l’équipe le demande.' },
  { id: 'responsabilite', name: 'Responsabilité', icon: 'humanCheck', def: 'Des personnes restent responsables du système.', copilot: 'Le développeur qui accepte et l’organisation qui livre répondent du code.' },
];

const M1_Principes: Page = () => (
  <Frame mod={1}>
    <Title>Les six principes de l’IA responsable</Title>
    <Lede>Le cadre de Microsoft, repris par le module « IA responsable » du parcours GH-300. Choisissez un principe.</Lede>
    <Tabs initial="equite" style={{ position: 'absolute', left: 120, top: 280, width: 1680 }}>
      <div className={A.in} style={{ display: 'flex', gap: 10 }}>
        {PRINCIPLES.map((p) => (
          <TabBtn key={p.id} id={p.id} icon={p.icon}>
            {p.name}
          </TabBtn>
        ))}
      </div>
      {PRINCIPLES.map((p) => (
        <TabPane key={p.id} id={p.id}>
          <div style={{ marginTop: 34, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
            <div style={{ boxSizing: 'border-box', height: 420, padding: '36px 40px', background: C.rasp, color: '#fff', position: 'relative', overflow: 'hidden' }}>
              <Ribbon kind="curl" left={640} top={-40} width={180} height={260} stroke={22} anim={false} />
              <Icon name={p.icon} size={64} color={C.aqua} />
              <div style={{ marginTop: 22, fontFamily: display, fontSize: 52, lineHeight: 1.1 }}>{p.name}</div>
              <div style={{ marginTop: 18, fontSize: 30, lineHeight: 1.4 }}>{p.def}</div>
            </div>
            <div style={{ boxSizing: 'border-box', height: 420, padding: '36px 40px', background: C.panel }}>
              <Eyebrow>Avec Copilot, concrètement</Eyebrow>
              <div style={{ marginTop: 20, fontSize: 32, lineHeight: 1.45, color: C.ink }}>{p.copilot}</div>
            </div>
          </div>
        </TabPane>
      ))}
    </Tabs>
  </Frame>
);

// ─── Dommages et parades ────────────────────────────────────────────────────
const M1_Dommages: Page = () => (
  <Frame mod={1} beats={5}>
    <Title>Dommages possibles, parades concrètes</Title>
    <Lede>À l’examen, on vous demande souvent la meilleure parade à un risque donné.</Lede>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 280, width: 1680, ...dl(100) }}
      cols="0.9fr 1.3fr 1.5fr"
      size={24}
      hi={1}
      head={['Dommage', 'Exemple', 'Parade']}
      rows={[
        ['Faille de sécurité', 'Requête SQL construite par concaténation', 'Revue humaine, analyse de code (code scanning), tests'],
        ['Fuite de secret', 'Clé d’API écrite en dur dans le code', 'Secret scanning et protection au push, variables d’environnement'],
        ['Dépendance fictive', 'Paquet inventé… ou typosquatté', 'Vérifier l’existence, la réputation et la licence du paquet'],
        ['Problème de licence', 'Bloc recopié d’un dépôt public', 'Filtre « code public » sur Bloquer, ou référence et licence vérifiées'],
        ['Exclusion, biais', 'Validation qui rejette les noms à accent', 'Cas de test variés, revue avec un regard extérieur'],
      ]}
    />
  </Frame>
);

// ─── Valider la sortie : la boucle ──────────────────────────────────────────
const LOOP = [
  { n: 1, icon: 'sparkles' as IconName, t: 'Générer', s: 'Copilot propose' },
  { n: 2, icon: 'eye' as IconName, t: 'Comprendre', s: 'je lis chaque ligne' },
  { n: 3, icon: 'check' as IconName, t: 'Tester', s: 'tests, cas limites' },
  { n: 4, icon: 'users' as IconName, t: 'Faire relire', s: 'revue de code humaine' },
  { n: 5, icon: 'git' as IconName, t: 'Fusionner', s: 'et j’en réponds' },
];

const M1_Valider: Page = () => {
  const cx0 = 700;
  const cy0 = 600;
  const R = 270;
  const pts = LOOP.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / LOOP.length;
    return { x: cx0 + R * Math.cos(a), y: cy0 + R * Math.sin(a) };
  });
  return (
    <Frame mod={1} beats={5}>
      <Title>Valider la sortie : vous êtes le pilote</Title>
      <Lede w={1000}>Une suggestion n’est qu’une proposition. Elle compile ? Ça ne prouve rien.</Lede>
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
        <circle cx={cx0} cy={cy0} r={R} fill="none" stroke={C.rule} strokeWidth={6} />
        <circle cx={cx0} cy={cy0} r={R} fill="none" stroke={C.rasp} strokeWidth={6} pathLength={1} transform={`rotate(-90 ${cx0} ${cy0})`} className={A.draw} style={dl(300)} />
        <FlowDot path={`M ${cx0} ${cy0 - R} A ${R} ${R} 0 1 1 ${cx0 - 0.1} ${cy0 - R}`} dur={6} r={11} color={C.aqua} />
      </svg>
      {LOOP.map((l, i) => (
        <div key={l.t} className={i === 0 ? A.pop : b.pop(i)} style={{ position: 'absolute', left: pts[i].x - 110, top: pts[i].y - 70, width: 220, textAlign: 'center' }}>
          <div style={{ margin: '0 auto', width: 84, height: 84, background: i === 4 ? C.deep : C.rasp, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={l.icon} size={44} color="#fff" />
          </div>
          <div style={{ display: 'inline-block', marginTop: 8, padding: '4px 12px', background: '#fff' }}>
            <div style={{ fontSize: 27, fontWeight: 700, color: C.ink }}>{l.t}</div>
            <div style={{ fontSize: 21, color: C.muted }}>{l.s}</div>
          </div>
        </div>
      ))}
      <div style={{ position: 'absolute', left: 1180, top: 300, width: 620, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Callout tone="coral" icon="alert" title="Compile ≠ correct" size={24} cls={b.on(2)}>
          Un code peut être syntaxiquement juste et logiquement faux : c’est un bug algorithmique.
        </Callout>
        <Callout tone="teal" icon="users" title="La revue reste humaine" size={24} cls={b.on(4)}>
          L’IA n’a ni le contexte métier ni la responsabilité. La revue Copilot complète la revue humaine, sans la remplacer.
        </Callout>
        <Callout tone="violet" icon="flag" title="À l’examen" size={24} cls={b.on(5)}>
          Responsable du code déployé : le développeur qui l’a accepté et l’organisation qui le maintient. Jamais l’outil.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Opérer Copilot de façon responsable : check-list ───────────────────────
const M1_Operer: Page = () => (
  <Frame mod={1}>
    <Title>Opérer Copilot avec soin : votre check-list</Title>
    <Lede>Comptez pour vous combien de réflexes vous avez déjà. Je coche à l’écran pour illustrer.</Lede>
    <Checklist style={{ position: 'absolute', left: 120, top: 280, width: 1100, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <CheckItem id="lire">Je lis et je comprends une suggestion avant de l’accepter.</CheckItem>
      <CheckItem id="tests">Je fais passer les tests, et j’en ajoute pour le code généré.</CheckItem>
      <CheckItem id="secrets">Je ne colle jamais de secret, de mot de passe ou de donnée client dans un prompt.</CheckItem>
      <CheckItem id="paquets">Je vérifie qu’un paquet suggéré existe, est maintenu et a une licence compatible.</CheckItem>
      <CheckItem id="politiques">Je respecte les politiques de mon organisation (modèles, exclusions, code public).</CheckItem>
      <CheckItem id="feedback">Je signale les mauvaises réponses (pouce vers le bas) pour améliorer l’outil.</CheckItem>
    </Checklist>
    <div style={{ position: 'absolute', left: 1300, top: 280, width: 500 }}>
      <CheckScore
        max={6}
        label="Mes réflexes"
        levels={[
          { min: 0, text: 'On construit ces réflexes aujourd’hui.', tone: 'coral' },
          { min: 3, text: 'Bonne base : visez les six.', tone: 'yellow' },
          { min: 6, text: 'Pilote confirmé.', tone: 'green' },
        ]}
      />
    </div>
  </Frame>
);

// ─── Exercice : accepter ou pas ? ───────────────────────────────────────────
const SugFront = ({ n, title, children }: { n: number; title: string; children: ReactNode }) => (
  <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <Num n={n} size={42} />
      <span style={{ fontSize: 25, fontWeight: 700, color: C.ink }}>{title}</span>
    </div>
    <div style={{ marginTop: 16, flex: 1, background: '#F7FAFA', boxShadow: `inset 0 0 0 1.5px ${C.rule}`, padding: '14px 18px', fontFamily: mono, fontSize: 19, lineHeight: 1.55, whiteSpace: 'pre', color: C.ink }}>{children}</div>
    <div style={{ marginTop: 14, fontSize: 20, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.rasp }}>Accepter, modifier ou refuser ?</div>
  </div>
);
const SugBack = ({ verdict, ok, children }: { verdict: string; ok: boolean; children: ReactNode }) => (
  <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div style={{ fontFamily: display, fontSize: 46, color: ok ? C.green : C.coral }}>{verdict}</div>
    <div style={{ marginTop: 14, fontSize: 23, lineHeight: 1.45, color: C.ink }}>{children}</div>
  </div>
);

const M1_Exo: Page = () => (
  <Frame mod={1} kind="exercice" beats={3}>
    <Title>Accepter, modifier ou refuser ?</Title>
    <Lede>Trois suggestions reçues dans Covoit. Votez à voix haute pour chacune, puis je retourne la carte.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 280, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <FlipCard w={542} h={600} flipAt={1} backTone="coral" cls={A.in} style={dl(100)}
        front={
          <SugFront n={1} title="Connexion à l’API cartes">
            {`const cle = "sk_live_9f2c41aa";\nconst carte = await fetch(\n  \`\${URL}?key=\${cle}\`\n);`}
          </SugFront>
        }
        back={
          <SugBack verdict="Refuser" ok={false}>
            Un secret écrit en dur finit dans l’historique Git. Lire la clé dans une variable d’environnement, et activer la protection au push.
          </SugBack>
        }
      />
      <FlipCard w={542} h={600} flipAt={2} backTone="yellow" cls={A.in} style={dl(200)}
        front={
          <SugFront n={2} title="Valider un e-mail">
            {`import validator from\n  "email-validator-pro";\n\nvalidator.check(email);`}
          </SugFront>
        }
        back={
          <SugBack verdict="Vérifier d’abord" ok={false}>
            Ce paquet existe-t-il vraiment ? Qui le maintient, sous quelle licence ? Un paquet halluciné peut être réservé par un attaquant.
          </SugBack>
        }
      />
      <FlipCard w={542} h={600} flipAt={3} backTone="green" cls={A.in} style={dl(300)}
        front={
          <SugFront n={3} title="Prix par passager">
            {`// arrondi au centime\nreturn Math.round(\n  (total / places) * 100\n) / 100;`}
          </SugFront>
        }
        back={
          <SugBack verdict="Accepter… et tester" ok>
            Lisible et conforme au commentaire. Mais que se passe-t-il si places vaut 0 ? Ajoutez ce cas de test : c’est le lab 1.
          </SugBack>
        }
      />
    </div>
  </Frame>
);

// ─── Synthèse ───────────────────────────────────────────────────────────────
const M1_Synth: Page = () => (
  <SynthPage mod={1} title="Module 1 · Ce qu’il faut retenir" poste={<>Avant d’accepter : lire, tester, vérifier les paquets. Jamais de secret dans un prompt.</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Hallucination = réponse plausible mais fausse. Biais d’automatisation = trop faire confiance.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={200}>
      Six principes : équité, fiabilité et sécurité, confidentialité, inclusion, transparence, responsabilité.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={300}>
      Chaque dommage a sa parade : revue, tests, scans, filtre du code public.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={400}>
      La responsabilité reste humaine : le développeur et son organisation.
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M1_Section, M1_Risques, M1_Principes, M1_Dommages, M1_Valider, M1_Operer, M1_Exo, M1_Synth];
// @@PAGES-END
// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 1 · 9 h 35

OBJECTIF — Annoncer le premier domaine : 15 à 20 % de l’examen, et le socle de tout le reste.

DIRE — « Premier domaine : utiliser Copilot de façon responsable. Il pèse jusqu’à 20 % de l’examen. On voit les risques, les principes, les parades, et ce que veut dire valider une sortie. »

TRANSITION — « Commençons par ce que l’IA générative fait mal. »`,
  `⏱ 5 min

OBJECTIF — Nommer les six risques avec le vocabulaire de l’examen.

ANIMATION — Cliquez chaque carte : elle passe en sarcelle et affiche un exemple. Demandez à chaque fois : « Qui l’a déjà vécu ? Racontez en une phrase. » Écoutez une ou deux réponses au micro.

DIRE — « Hallucination : une réponse plausible mais fausse. » → « Code non sûr : le modèle a appris sur du code public, failles comprises. » → « Connaissances datées : la date de coupure. » → « Biais : ceux des données. » → « Licences : du code public recopié. » → « Et le plus sournois : la sur-confiance, qu’on appelle biais d’automatisation. »

À L’EXAMEN — « Biais d’automatisation » et « hallucination » sont des termes attendus : sachez les définir.

TRANSITION — « Face à ces risques, Microsoft pose six principes. »`,
  `⏱ 4 min

OBJECTIF — Connaître les six principes et savoir les traduire dans le quotidien d’un développeur.

ANIMATION — Cliquez les six onglets dans l’ordre. Pour chacun, lisez la définition, puis la traduction concrète.

DIRE — « Équité, fiabilité et sécurité, confidentialité et sécurité, inclusion, transparence, responsabilité. Le module Microsoft Learn “IA responsable avec GitHub Copilot” s’appuie sur ces six principes. »

À L’EXAMEN — Une question peut décrire une situation (« des exemples générés n’utilisent que des prénoms anglais ») et demander le principe concerné (équité).

TRANSITION — « Passons des principes aux dommages concrets. »`,
  `⏱ 4 min

OBJECTIF — Associer chaque dommage à sa parade.

ANIMATION — → beat 1 à 5 : une ligne à la fois. Pour chaque ligne, lisez le dommage et demandez la parade avant de cliquer : « Quelle parade ? Répondez au micro. »

DIRE — → beat 1 « Une faille : revue, code scanning, tests. » → beat 2 « Un secret : secret scanning et protection au push. » → beat 3 « Une dépendance fictive : on vérifie qu’elle existe. » → beat 4 « La licence : le filtre du code public, qu’on configure au module 6. » → beat 5 « Les biais : des cas de test variés. »

TRANSITION — « Toutes ces parades reposent sur une boucle de validation. »`,
  `⏱ 4 min

OBJECTIF — Ancrer la boucle générer → comprendre → tester → faire relire → fusionner.

ANIMATION — Le cercle se trace et un point fait le tour en boucle. → beat 1 à 4 : les étapes 2 à 5 apparaissent ; les encadrés de droite arrivent aux beats 2, 4 et 5.

DIRE — « Copilot génère. » → beat 1 « Moi, je comprends : si je ne sais pas l’expliquer, je ne l’accepte pas. » → beat 2 « Je teste. Attention : un code qui compile peut renvoyer un résultat faux. » → beat 3 « Je fais relire. » → beat 4 « La revue reste humaine, même si Copilot peut aussi relire. » → beat 5 « Je fusionne, et j’en réponds. »

À L’EXAMEN — Question classique : « Qui porte la responsabilité du code généré une fois déployé ? » Le développeur et l’organisation.

TRANSITION — « Faisons le point sur vos propres réflexes. »`,
  `⏱ 3 min

OBJECTIF — Transformer les principes en réflexes personnels.

ANIMATION — Lisez chaque ligne. Chacun compte pour soi ; vous cochez à l’écran pour illustrer, puis montrez le score.

DIRE — « Comptez pour vous : combien de ces six réflexes avez-vous déjà ? » Demandez à deux volontaires lequel leur manque le plus, et pourquoi.

TRANSITION — « Mettons ces réflexes à l’épreuve sur trois suggestions. »`,
  `⏱ 5 min · EXERCICE

OBJECTIF — Juger une suggestion en quelques secondes.

ANIMATION — Pour chaque carte : lisez la suggestion, faites voter à voix haute (« accepter », « modifier » ou « refuser »), écoutez deux justifications, puis → retourne la carte (beats 1 à 3).

DIRE — → beat 1 « Refuser : un secret en dur. » → beat 2 « Vérifier d’abord : ce paquet existe-t-il ? » → beat 3 « Accepter, mais tester le cas places = 0. Vous le corrigerez vous-mêmes au lab 1. »

TRANSITION — « Ce qu’il faut retenir du module 1. »`,
  `⏱ 1 min · SYNTHÈSE

DIRE — Relisez les quatre lignes, puis la carte de droite : « Dès demain : lire, tester, vérifier les paquets. »

TRANSITION — « Module 2 : comment Copilot traite vos données, de la frappe à la suggestion. »`,
];
// @@NOTES-END
