// ─── Module 9 · Qualité, sécurité, coûts ────────────────────────────────────
const M9_Divider: Page = () => (
  <Section
    n={9}
    title={
      <>
        Qualité, sécurité,
        <br />
        coûts
      </>
    }
    sub="Vous signez le code que l’agent écrit. Ce qu’on relit, ce qu’on interdit, ce que ça coûte, et quand on reprend la main."
    dur="J3 · 13:30 – 14:15"
  >
    <SecItem n={1}>La grille de revue du code généré</SecItem>
    <SecItem n={2}>Dépendances inventées : le slopsquatting (simulation)</SecItem>
    <SecItem n={3}>Secrets et données</SecItem>
    <SecItem n={4}>Ce que coûte votre façon de travailler (calculateur)</SecItem>
    <SecItem n={5}>Quand reprendre la main</SecItem>
  </Section>
);
M9_Divider.transition = BLOOM;

// ─── Grille de revue ────────────────────────────────────────────────────────
const M9_Revue: Page = () => (
  <Frame mod={9}>
    <Title>La grille de revue du code généré</Title>
    <Lede>Le code d’un agent compile, passe les tests et a l’air propre. Ses défauts sont ailleurs : voici où regarder.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1060 }}>
      <Checklist>
        <CheckItem id="m9a" size={23}>Périmètre : rien hors du plan (--stat d’abord)</CheckItem>
        <CheckItem id="m9b" size={23}>Tests : aucun modifié, les nouveaux peuvent échouer</CheckItem>
        <CheckItem id="m9c" size={23}>Dépendances : chacune demandée, existante, vérifiée</CheckItem>
        <CheckItem id="m9d" size={23}>Erreurs : rien d’avalé, rien de générique</CheckItem>
        <CheckItem id="m9e" size={23}>Entrées : validées côté serveur, requêtes paramétrées</CheckItem>
        <CheckItem id="m9f" size={23}>Doublons : la fonction n’existait-elle pas déjà ?</CheckItem>
        <CheckItem id="m9g" size={23}>Compréhension : je peux expliquer chaque ligne</CheckItem>
      </Checklist>
    </div>
    <div style={{ position: 'absolute', left: 1240, top: 262, width: 560, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="bot" tone="green" title="Le relecteur d’abord" size={21} pad={22} cls={A.right} style={dl(200)}>
        Votre sous-agent applique cette grille avant vous. Vous relisez ses remarques, puis le diff.
      </Card>
      <Card icon="shieldCheck" tone="navy" title="La CI ensuite" size={21} pad={22} cls={A.right} style={dl(350)}>
        Lint, tests, audit de dépendances, détection de secrets : ce qui se vérifie automatiquement ne dépend pas de votre attention.
      </Card>
      <Callout tone="yellow" icon="bulb" title="Le dernier point est le vrai" size={21} cls={A.right} style={dl(500)}>
        Si vous ne pouvez pas l’expliquer, vous ne pouvez pas le maintenir.
      </Callout>
    </div>
  </Frame>
);

// ─── Slopsquatting (simulation) ─────────────────────────────────────────────
const M9_PKGS: { name: string; v: 'ok' | 'none' | 'squat'; info: string }[] = [
  { name: 'zod', v: 'ok', info: 'Existe depuis 2020, des millions de téléchargements par semaine, mainteneur connu.' },
  { name: 'ical-generator', v: 'ok', info: 'Existe, maintenu, utilisé : un choix défendable, si la dépendance est vraiment nécessaire.' },
  { name: 'escale-date-utils', v: 'none', info: 'N’existe pas : le modèle l’a inventé. Aujourd’hui, l’installation échoue…' },
  { name: 'react-booking-calendar-pro', v: 'squat', info: 'Publié il y a 3 jours par un compte inconnu, 0 dépendant, un script postinstall. Quelqu’un a enregistré un nom que les modèles inventent souvent.' },
];

const M9_Slop: Page = () => {
  const [seen, setSeen] = useState<number[]>([]);
  return (
    <Frame mod={9} kind="exercice">
      <Title>Dépendances inventées : le slopsquatting</Title>
      <Lede>Les modèles inventent des noms plausibles ; des attaquants les enregistrent. Vérifiez chacun.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 20 }}>
        {M9_PKGS.map((p, i) => {
          const on = seen.includes(i);
          const tone: Tone = !on ? 'grey' : p.v === 'ok' ? 'green' : p.v === 'none' ? 'yellow' : 'coral';
          return (
            <div key={p.name} className={A.in} style={{ ...dl(i * 100), background: on ? T[tone].bg : C.card, borderRadius: 20, boxShadow: on ? `inset 0 0 0 3px ${STRONG[tone]}` : SHADOW, padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 14, minHeight: 340, boxSizing: 'border-box', transition: `all 250ms ${EASE}` }}>
              <div style={{ fontFamily: mono, fontSize: 19, color: C.muted }}>npm install</div>
              <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 24, color: C.ink, wordBreak: 'break-all' }}>{p.name}</div>
              {on ? (
                <div className={k('swap')} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <Tag tone={tone} size={18}>
                    {p.v === 'ok' ? 'légitime' : p.v === 'none' ? 'inexistant' : 'piège'}
                  </Tag>
                  <div style={{ fontSize: 19, lineHeight: 1.4, color: C.ink }}>{p.info}</div>
                </div>
              ) : (
                <Btn size={19} icon="search" onClick={() => setSeen([...seen, i])} style={{ marginTop: 'auto' }}>
                  Vérifier
                </Btn>
              )}
            </div>
          );
        })}
      </div>
      <div className={A.fade} style={{ position: 'absolute', left: 120, top: 650, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 22, ...dl(400) }}>
        <Card icon="search" tone="blue" title="Vérifier" size={20} pad={20}>
          <Ic>npm view &lt;nom&gt;</Ic> : date de création, mainteneurs, téléchargements, dépôt source.
        </Card>
        <Card icon="shield" tone="coral" title="Bloquer" size={20} pad={20}>
          Règle dans AGENTS.md + permission : aucun <Ic>npm install</Ic> sans votre accord.
        </Card>
        <Card icon="lock" tone="navy" title="Figer" size={20} pad={20}>
          Fichier de verrouillage commité, <Ic>npm ci</Ic> en CI, audit des dépendances.
        </Card>
      </div>
    </Frame>
  );
};

// ─── Secrets et données ─────────────────────────────────────────────────────
const M9_Secrets: Page = () => (
  <Frame mod={9}>
    <Title>Secrets et données : ce que l’agent ne doit jamais voir</Title>
    <Lede>Tout ce que l’agent lit part dans le contexte, donc chez le fournisseur du modèle. Et tout ce qu’il écrit peut être commité.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1040, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Row2 icon="eyeOff" tone="coral" title=".env hors de portée" d={100}>
        Permission deny en lecture sur <Ic>.env*</Ic> et les clés ; un <Ic>.env.example</Ic> sans valeurs pour l’agent.
      </Row2>
      <Row2 icon="shield" tone="navy" title="Un détecteur de secrets avant le commit" d={200}>
        gitleaks ou équivalent, en hook pre-commit et en CI.
      </Row2>
      <Row2 icon="users" tone="violet" title="Pas de données clients dans les prompts" d={300}>
        Jeux de données anonymisés ou générés, jamais une copie de la production.
      </Row2>
      <Row2 icon="doc" tone="teal" title="Les conditions de votre offre" d={400}>
        Rétention, entraînement sur vos données, région : l’offre entreprise et la politique de votre société décident.
      </Row2>
    </div>
    <div style={{ position: 'absolute', left: 1220, top: 262, width: 580, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Callout tone="coral" icon="alert" title="Le cas classique" size={22} cls={A.right} style={dl(300)}>
        « Le test échoue, voici le journal » : et le journal contient un jeton d’API. Relisez ce que vous collez.
      </Callout>
      <Card icon="key" tone="yellow" title="Un secret vu est un secret perdu" size={21} pad={22} cls={A.right} style={dl(450)}>
        S’il est passé dans un prompt ou un commit : on le révoque, on ne se contente pas de le supprimer.
      </Card>
    </div>
  </Frame>
);

// ─── Coûts (calculateur) ────────────────────────────────────────────────────
const M9Pick = ({ label, opts, v, set }: { label: string; opts: number[]; v: number; set: (n: number) => void }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    <span style={{ fontSize: 20, fontWeight: 700, color: C.ink }}>{label}</span>
    <div style={{ display: 'flex', gap: 8 }}>
      {opts.map((o) => (
        <Btn key={o} size={18} ghost={o !== v} onClick={() => set(o)}>
          {String(o)}
        </Btn>
      ))}
    </div>
  </div>
);

const M9_Couts: Page = () => {
  const [sess, setSess] = useState(6);
  const [tours, setTours] = useState(30);
  const [ctx, setCtx] = useState(60);
  const [cache, setCache] = useState(80);
  // Chaque tour renvoie le contexte : coût d'entrée ≈ tours × contexte moyen.
  const PRIX_IN = 3; // $ par million de tokens en entrée (illustratif)
  const PRIX_CACHE = 0.3; // $ par million de tokens lus en cache (illustratif)
  const PRIX_OUT = 15; // $ par million de tokens en sortie (illustratif)
  const inTok = sess * tours * ctx * 1000;
  const outTok = sess * tours * 800;
  const jour = (inTok * (1 - cache / 100) * PRIX_IN + inTok * (cache / 100) * PRIX_CACHE + outTok * PRIX_OUT) / 1e6;
  const mois = jour * 20;
  return (
    <Frame mod={9}>
      <Title>Ce que coûte votre façon de travailler</Title>
      <Lede>Chaque tour renvoie tout le contexte : le prix suit sa taille et le nombre de tours.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 820, background: C.card, borderRadius: 22, boxShadow: SHADOW, padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <M9Pick label="Sessions par jour" opts={[2, 6, 12]} v={sess} set={setSess} />
        <M9Pick label="Tours par session" opts={[10, 30, 80]} v={tours} set={setTours} />
        <M9Pick label="Contexte moyen (k tokens)" opts={[20, 60, 150]} v={ctx} set={setCtx} />
        <M9Pick label="Part lue en cache (%)" opts={[0, 50, 80]} v={cache} set={setCache} />
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1000, top: 262, width: 800, display: 'flex', flexDirection: 'column', gap: 18, ...dl(200) }}>
        <div style={{ background: G.navy, color: '#fff', borderRadius: 22, boxShadow: SHADOW, padding: '26px 30px' }}>
          <div style={{ fontSize: 22, opacity: 0.85 }}>Coût estimé par développeur, au tarif de l’API</div>
          <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', gap: 24 }}>
            <span style={{ fontFamily: display, fontWeight: 800, fontSize: 80 }}>{fr(jour, jour < 10 ? 1 : 0)} $</span>
            <span style={{ fontSize: 24, opacity: 0.85 }}>par jour</span>
          </div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>≈ {fr(mois, 0)} $ par mois (20 jours)</div>
          <div style={{ marginTop: 10, fontFamily: mono, fontSize: 17, opacity: 0.75 }}>
            {fr(inTok / 1e6, 1)} M tokens lus · {fr(outTok / 1e6, 2)} M écrits par jour
          </div>
        </div>
        <Card icon="bulb" tone="yellow" title="Les leviers qui comptent" size={20} pad={20}>
          Sessions courtes (une tâche, une session), contexte léger (skills, sous-agents), cache (préfixe stable). Mesurez avec ccusage ou le tableau de bord de votre offre.
        </Card>
        <div style={{ fontSize: 16, color: C.faint }}>Tarifs illustratifs (3 $ / 0,30 $ / 15 $ par million de tokens). Les abonnements forfaitaires plafonnent autrement : quotas, crédits.</div>
      </div>
    </Frame>
  );
};

// ─── Reprendre la main ──────────────────────────────────────────────────────
const M9_Main: Page = () => (
  <Frame mod={9}>
    <Title>Quand reprendre la main</Title>
    <Lede>L’agent est un outil, pas un collègue à qui l’on délègue sa responsabilité. Cinq signaux pour reprendre le clavier.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 18 }}>
      <M2Step n={1} icon="loop" tone="coral" title="Il tourne en rond" beat={0}>
        Trois essais sans progrès : on revient au dernier commit.
      </M2Step>
      <M2Step n={2} icon="alert" tone="yellow" title="Il sort du plan" beat={0}>
        Des fichiers inattendus dans le diff : on arrête et on recadre.
      </M2Step>
      <M2Step n={3} icon="lock" tone="navy" title="Le domaine est critique" beat={0}>
        Paiement, sécurité, données personnelles : vous écrivez, il relit.
      </M2Step>
      <M2Step n={4} icon="eyeOff" tone="violet" title="Vous ne comprenez plus" beat={0}>
        Si vous ne pouvez pas l’expliquer, vous ne le livrez pas.
      </M2Step>
      <M2Step n={5} icon="brain" tone="teal" title="Vous voulez apprendre" beat={0}>
        Un nouveau langage, un concept : écrivez d’abord, faites relire ensuite.
      </M2Step>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 720, width: 1680, ...dl(500) }}>
      <Callout tone="violet" icon="user" title="Vous signez le code" size={24}>
        Le nom dans le commit, c’est le vôtre. L’agent accélère l’écriture ; la responsabilité ne se délègue pas.
      </Callout>
    </div>
  </Frame>
);

// ─── QCM ────────────────────────────────────────────────────────────────────
const M9_Qcm: Page = () => (
  <Frame mod={9} kind="qcm">
    <Title>QCM · Modules 8 et 9 en quatre questions</Title>
    <QuizSeries y={200}>
      <QuizQ q="Un plugin a 200 000 étoiles. Qu’est-ce que ça garantit ?" explain="La popularité, rien de plus. Ses hooks et serveurs MCP exécutent du code avec vos droits : on lit, on épingle une version, on essaie à part.">
        <QOpt>Qu’il est sûr</QOpt>
        <QOpt>Qu’il marche avec tous les outils</QOpt>
        <QOpt ok>Qu’il est populaire, rien de plus</QOpt>
      </QuizQ>
      <QuizQ q="L’agent veut installer react-booking-calendar-pro, inconnu de vous. Premier geste ?" explain="Vérifier qu’il existe, depuis quand, par qui, avec quels téléchargements et quels scripts : les modèles inventent des noms que des attaquants enregistrent.">
        <QOpt ok>npm view : date, mainteneurs, téléchargements, scripts</QOpt>
        <QOpt>L’installer, les tests diront s’il marche</QOpt>
        <QOpt>Demander à l’agent s’il est sûr</QOpt>
      </QuizQ>
      <QuizQ q="Un jeton d’API est passé dans un prompt. Que faire ?" explain="Un secret vu est un secret perdu : on le révoque et on en génère un nouveau. Le supprimer du journal ne suffit pas.">
        <QOpt>Effacer l’historique de la conversation</QOpt>
        <QOpt ok>Le révoquer et en créer un nouveau</QOpt>
        <QOpt>Rien, le fournisseur ne stocke rien</QOpt>
      </QuizQ>
      <QuizQ q="Quel levier réduit le plus le coût d’une journée de travail avec un agent ?" explain="Chaque tour renvoie tout le contexte : des sessions courtes et un contexte léger divisent la facture bien plus que le choix d’une option.">
        <QOpt>Écrire des prompts plus polis</QOpt>
        <QOpt>Désactiver la coloration syntaxique</QOpt>
        <QOpt ok>Des sessions courtes et un contexte léger</QOpt>
      </QuizQ>
    </QuizSeries>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [M9_Divider, M9_Revue, M9_Slop, M9_Secrets, M9_Couts, M9_Main, M9_Qcm];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 9 · 13:30

OBJECTIF — Annoncer le module : garder la main sur la qualité, la sécurité et les coûts.

DIRE — « Module 9, court et dense. Vous signez le code que l’agent écrit. Alors : ce qu’on relit, ce qu’on interdit, ce que ça coûte, et quand on reprend le clavier. » (Lire deux ou trois mesures de l’Atelier 7 notées dans le Chat.)

TRANSITION — « La grille de revue. »`,
  `⏱ 7 min · GRILLE DE REVUE

OBJECTIF — Donner une grille de revue adaptée au code généré.

DIRE — « Le code d’un agent compile, passe les tests et a l’air propre. Ses défauts sont ailleurs. » (Cocher les sept points en les commentant ; rappeler les pièges de la revue de diff d’hier.)

DIRE (cartes) — « L’ordre : le relecteur d’abord, la CI ensuite, vous enfin. Et le dernier point est le vrai : si vous ne pouvez pas l’expliquer, vous ne pouvez pas le maintenir. »

TRANSITION — « Un risque propre au code généré : les dépendances inventées. »`,
  `⏱ 8 min · SLOPSQUATTING (simulation)

OBJECTIF — Comprendre les dépendances inventées et le squat de leurs noms.

DIRE — « L’agent propose quatre paquets. Avant de cliquer, votez dans le Chat : lequel installez-vous sans vérifier ? »

ANIMATION — Cliquer « Vérifier » sur zod, ical-generator, puis escale-date-utils (inexistant), puis le dernier (piège). Raconter : « des chercheurs ont montré que les modèles inventent souvent les mêmes noms ; il suffit de les enregistrer ».

DIRE (cartes) — « Vérifier, bloquer, figer. »

TRANSITION — « Les secrets. »`,
  `⏱ 6 min · SECRETS ET DONNÉES

OBJECTIF — Donner les règles de protection des secrets et des données.

DIRE — « Tout ce que l’agent lit part chez le fournisseur du modèle. Quatre règles : .env hors de portée, un détecteur de secrets, pas de données clients, et les conditions de votre offre. »

DIRE (encadrés) — « Le cas classique : le journal collé avec un jeton dedans. Et un secret vu est un secret perdu : on le révoque. »

TRANSITION — « Ce que ça coûte. »`,
  `⏱ 8 min · CALCULATEUR DE COÛTS (interactif)

OBJECTIF — Faire comprendre ce qui fait le coût : taille du contexte × nombre de tours.

ANIMATION — Partir des valeurs par défaut. Passer le contexte à 150 k : le coût bondit. Passer le cache à 0 : il bondit encore. Revenir à 20 k de contexte et 10 tours : il s’effondre.

DIRE — « Chaque tour renvoie tout le contexte. Une session de trois heures à 150 k tokens, c’est la facture. Les leviers : une tâche par session, un contexte léger grâce aux skills et sous-agents, et un préfixe stable pour profiter du cache. »

ATTENTION — Tarifs illustratifs : ne pas les présenter comme les prix d’un fournisseur. Avec un abonnement, la contrainte devient le quota, pas la facture.

TRANSITION — « Et parfois, la meilleure économie : reprendre le clavier. »`,
  `⏱ 5 min · REPRENDRE LA MAIN

OBJECTIF — Donner cinq signaux pour reprendre le clavier.

DIRE — « Cinq signaux : il tourne en rond, il sort du plan, le domaine est critique, vous ne comprenez plus, vous voulez apprendre. Le dernier compte : si l’agent écrit tout, vous n’apprenez plus. »

DIRE (encadré) — « Le nom dans le commit, c’est le vôtre. »

TRANSITION — « QCM, puis votre projet final. »`,
  `⏱ 5 min · QCM MODULES 8 ET 9 (réponses dans le Chat)

DIRE — « Quatre questions sur ce matin et ce début d’après-midi. Répondez dans le Chat. »

ANIMATION — 20 secondes par question, révéler, faire expliquer par un volontaire.`,
];
// @@NOTES-END
