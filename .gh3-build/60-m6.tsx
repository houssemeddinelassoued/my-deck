// ─── Module 6 · Confidentialité, exclusions de contenu et garde-fous (10–15 %) ─

const M6_Section: Page = () => (
  <Section n={6} title="Confidentialité, exclusions et garde-fous" sub="Exclure des fichiers, régler l’éditeur, filtrer le code public, savoir à qui appartient le code, dépanner." dur="25 min">
    <SecItem n={1}>Les exclusions de contenu</SecItem>
    <SecItem n={2}>Les réglages de l’éditeur</SecItem>
    <SecItem n={3}>Le filtre du code public, la propriété des sorties</SecItem>
    <SecItem n={4}>Dépanner suggestions et exclusions</SecItem>
  </Section>
);

// ─── Exclusions de contenu ──────────────────────────────────────────────────
const M6_Exclusions: Page = () => (
  <Frame mod={6} beats={3}>
    <Title>Exclure des fichiers de Copilot</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 800, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card icon="lock" title="Ce que ça fait" size={23} pad={26} cls={A.in} style={dl(100)}>
        Dans un fichier exclu : pas de suggestion inline, et son contenu ne sert pas de contexte aux autres suggestions ni au Chat.
      </Card>
      <Card icon="users" title="Qui le configure" size={23} pad={26} cls={b.on(1)}>
        L’administrateur d’un dépôt, le propriétaire d’une organisation, ou l’entreprise. Offres <strong>Business et Enterprise</strong> seulement.
      </Card>
      <Card icon="clock" title="Quand c’est actif" size={23} pad={26} cls={b.on(2)}>
        Jusqu’à 30 minutes pour se propager aux IDE ; recharger la fenêtre accélère la prise en compte.
      </Card>
    </div>
    <div style={{ position: 'absolute', left: 980, top: 220, width: 820 }}>
      <Code title="Réglages du dépôt › Copilot › Exclusion de contenu" size={21} cls={A.right} style={dl(200)}>
        <Jc># Chemins relatifs à la racine du dépôt</Jc>
        {'\n'}- <Js>"/secrets.json"</Js>
        {'\n'}- <Js>"**/.env"</Js>
        {'\n'}- <Js>"/config/**"</Js>
        {'\n\n'}
        <Jc># Au niveau organisation : par dépôt</Jc>
        {'\n'}
        <Jk>covoit</Jk>:{'\n'}  - <Js>"/data/clients/**"</Js>
        {'\n'}
        <Jk>"*"</Jk>:{'\n'}  - <Js>"**/*.pem"</Js>
      </Code>
      <Callout tone="coral" icon="alert" title="Les limites à connaître" size={22} cls={b.on(3)} style={{ marginTop: 20 }}>
        D’après la documentation GitHub, les exclusions ne sont pas appliquées par Copilot CLI, l’agent cloud ni le mode Agent de l’IDE. Ni les liens symboliques, ni les infos que l’IDE fournit lui-même (types, signatures).
      </Callout>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 950, ...dl(700) }}>
      Limites vérifiées en décembre 2026 (« Configuring content exclusion ») : la liste évolue, revérifiez.
    </Verified>
  </Frame>
);

// ─── Réglages de l'éditeur ──────────────────────────────────────────────────
const M6_Editeur: Page = () => (
  <Frame mod={6}>
    <Title>Les réglages de l’éditeur et du compte</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 820 }}>
      <Code title="settings.json de VS Code" size={21} cls={A.in} style={dl(100)}>
        {'"'}
        <Jk>github.copilot.enable</Jk>
        {'": {\n  '}
        <Js>"*"</Js>: <Jn>true</Jn>,{'\n  '}
        <Js>"markdown"</Js>: <Jn>false</Jn>,{'\n  '}
        <Js>"plaintext"</Js>: <Jn>false</Jn>
        {'\n}'}
      </Code>
      <div className={A.in} style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 14, ...dl(300) }}>
        <Bullet size={24}>Activer ou désactiver par langage, par espace de travail</Bullet>
        <Bullet size={24}>Mettre en pause l’inline depuis l’icône de la barre d’état</Bullet>
        <Bullet size={24}>Choisir les modèles disponibles (si l’offre le permet)</Bullet>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1020, top: 220, width: 780, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Card icon="user" title="Sur github.com/settings/copilot" size={23} pad={26} cls={A.right} style={dl(200)}>
        Offres individuelles : suggestions correspondant au code public, usage de vos données, fonctions en préversion, MCP.
      </Card>
      <Card icon="org" title="En organisation" size={23} pad={26} cls={A.right} style={dl(320)}>
        Les politiques de l’organisation priment : un réglage verrouillé apparaît grisé dans vos paramètres.
      </Card>
    </div>
  </Frame>
);

// ─── Le filtre du code public ───────────────────────────────────────────────
const M6_CodePublic: Page = () => {
  const [block, setBlock] = useState(true);
  return (
    <Frame mod={6}>
      <Title>Suggestions qui correspondent au code public</Title>
      <Lede>Copilot compare la suggestion (et environ 150 caractères autour) au code public de GitHub.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 280, display: 'flex', alignItems: 'center', gap: 24, ...dl(100) }}>
        <span style={{ fontSize: 26, fontWeight: 700, color: C.ink }}>Politique :</span>
        <Seg
          options={[
            ['block', 'Bloquer'],
            ['allow', 'Autoriser'],
          ] as const}
          value={block ? 'block' : 'allow'}
          onChange={(v) => setBlock(v === 'block')}
          size={24}
        />
      </div>
      <div key={String(block)} className={A.in} style={{ position: 'absolute', left: 120, top: 380, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, animationDuration: '400ms' } as CSSProperties}>
        {block ? (
          <>
            <Card icon="shield" title="La suggestion est écartée" size={25} pad={32}>
              Si elle correspond à du code public, Copilot ne la propose pas. Vous recevez une autre suggestion, ou rien.
            </Card>
            <Card icon="scale" title="Côté juridique" size={25} pad={32}>
              C’est la configuration à garder pour bénéficier de l’indemnisation en propriété intellectuelle des offres Business et Enterprise.
            </Card>
          </>
        ) : (
          <>
            <Card icon="link" title="Elle est proposée, avec sa référence" size={25} pad={32}>
              Le référencement du code (code referencing) indique le dépôt d’origine et sa licence : dans l’IDE (journal Copilot) et sur github.com.
            </Card>
            <Card icon="alert" title="À vous de vérifier la licence" size={25} pad={32}>
              Une licence copyleft peut imposer des obligations à votre projet. En cas de doute : refusez la suggestion.
            </Card>
          </>
        )}
      </div>
      <Callout tone="violet" icon="flag" title="À l’examen" size={23} cls={A.in} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(500) }}>
        Le filtre se règle dans les paramètres personnels (offres individuelles) ou par politique d’organisation. Il fait partie des garde-fous, avec les exclusions et la revue humaine.
      </Callout>
    </Frame>
  );
};

// ─── Propriété et limites des sorties ───────────────────────────────────────
const M6_Propriete: Page = () => (
  <Frame mod={6}>
    <Title>À qui appartient le code généré ?</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <Card icon="user" title="À vous" size={25} pad={30} cls={A.in} style={{ height: 380, ...dl(100) }}>
        GitHub ne revendique pas la propriété des suggestions. Le code que vous acceptez est le vôtre, comme le code que vous écrivez.
      </Card>
      <Card icon="humanCheck" title="Votre responsabilité" size={25} pad={30} cls={A.in} style={{ height: 380, ...dl(220) }}>
        Vous répondez de sa qualité, de sa sécurité et du respect des licences : relire et tester restent obligatoires.
      </Card>
      <Card icon="scale" title="L’indemnisation PI" size={25} pad={30} cls={A.in} style={{ height: 380, ...dl(340) }}>
        Business et Enterprise : GitHub défend le client contre certaines réclamations de propriété intellectuelle, filtre du code public activé.
      </Card>
    </div>
    <Callout tone="coral" icon="alert" title="Les limites des sorties" size={24} cls={A.in} style={{ position: 'absolute', left: 120, top: 660, width: 1680, ...dl(500) }}>
      Une sortie peut être fausse, non sûre, datée, ou proche d’un code sous licence. Aucune garantie de résultat : Copilot est un assistant, pas un auteur.
    </Callout>
  </Frame>
);

// ─── Dépannage (arbre de décision) ──────────────────────────────────────────
const TROUBLE: { id: string; sym: string; steps: string[] }[] = [
  { id: 'none', sym: 'Aucune suggestion', steps: ['Icône de la barre d’état : connecté ? En pause ?', 'Langage désactivé dans github.copilot.enable ?', 'Fichier exclu par la politique ?', 'Réseau : proxy, pare-feu, certificat d’entreprise', 'Copilot Free : quota de 2 000 complétions atteint ?'] },
  { id: 'excl', sym: 'L’exclusion ne s’applique pas', steps: ['Attendre jusqu’à 30 minutes, puis recharger la fenêtre', 'Vérifier la syntaxe des chemins (racine, **)', 'Mode Agent, CLI ou agent cloud : non couverts', 'Le dépôt est-il bien celui configuré ?'] },
  { id: 'bad', sym: 'Suggestions hors sujet', steps: ['Ouvrir les fichiers utiles, fermer les autres', 'Un commentaire plus précis, des noms explicites', 'Nouvelle conversation, références #file', 'Instructions du dépôt à jour ?'] },
  { id: 'chat', sym: 'Le Chat refuse ou s’arrête', steps: ['Crédits IA épuisés ou limite de débit', 'Politique : modèle ou fonction désactivé', 'Conversation trop longue : /compact ou nouvelle', 'Journaux : Sortie › GitHub Copilot'] },
];
const M6_Depannage: Page = () => {
  const [cur, setCur] = useState('none');
  const t = TROUBLE.find((x) => x.id === cur) ?? TROUBLE[0];
  return (
    <Frame mod={6} kind="exercice">
      <Title>Dépanner : du symptôme à la cause</Title>
      <Lede>Choisissez un symptôme. Dites-moi d’abord ce que vous vérifieriez.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 600, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {TROUBLE.map((x, i) => {
          const on = x.id === cur;
          return (
            <button
              key={x.id}
              type="button"
              data-osd-interactive
              onClick={(e) => {
                e.currentTarget.blur();
                setCur(x.id);
              }}
              className={A.left}
              style={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', padding: '24px 28px', display: 'flex', alignItems: 'center', gap: 18, fontSize: 28, fontWeight: 700, color: on ? '#fff' : C.ink, background: on ? C.rasp : C.card, boxShadow: on ? 'none' : SHADOW, ...dl(100 + i * 90) }}
            >
              <Icon name="alert" size={32} color={on ? C.aqua : C.rasp} />
              {x.sym}
            </button>
          );
        })}
      </div>
      <div key={cur} className={A.right} style={{ position: 'absolute', left: 800, top: 290, width: 1000, display: 'flex', flexDirection: 'column', gap: 14, animationDuration: '400ms' } as CSSProperties}>
        <Eyebrow>Dans l’ordre</Eyebrow>
        {t.steps.map((s, i) => (
          <div key={s} className={A.in} style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '18px 22px', background: C.panel, fontSize: 26, color: C.ink, ...dl(i * 90) }}>
            <Num n={i + 1} size={40} />
            {s}
          </div>
        ))}
      </div>
    </Frame>
  );
};

const M6_Synth: Page = () => (
  <SynthPage mod={6} title="Module 6 · Ce qu’il faut retenir" poste={<>Vérifiez ce soir votre réglage « code public » et l’usage de vos données sur github.com/settings/copilot.</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Exclusions : dépôt, organisation, entreprise ; Business et Enterprise ; jusqu’à 30 minutes.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={200}>
      Elles ne couvrent pas tout : mode Agent, CLI, agent cloud selon la documentation.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={300}>
      Code public : Bloquer, ou Autoriser avec référence et licence.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={400}>
      Le code accepté est le vôtre, et votre responsabilité.
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M6_Section, M6_Exclusions, M6_Editeur, M6_CodePublic, M6_Propriete, M6_Depannage, M6_Synth];
// @@PAGES-END
// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 6 · 15 h 40

OBJECTIF — Dernier domaine (10 à 15 %) avant l’examen blanc.

DIRE — « Les garde-fous : ce qu’on exclut, ce qu’on filtre, à qui appartient le code, et comment dépanner. »

TRANSITION — « Premier garde-fou : l’exclusion de contenu. »`,
  `⏱ 5 min

OBJECTIF — Savoir ce que fait une exclusion, qui la configure, en combien de temps, et ses limites.

ANIMATION — → beat 1 : qui ; → beat 2 : quand ; → beat 3 : les limites.

DIRE — « Un fichier exclu : pas de suggestion, et il ne sert pas de contexte. » Montrez la syntaxe à droite. → beat 1 « Configurée par le dépôt, l’organisation ou l’entreprise, en Business et Enterprise. » → beat 2 « Jusqu’à 30 minutes pour arriver dans l’IDE. » → beat 3 « Et des limites : la documentation indique que l’agent, le CLI et l’agent cloud ne l’appliquent pas. Un secret ne doit donc jamais être dans le dépôt. »

À VÉRIFIER — La liste des limites évolue d’une version de la documentation à l’autre : relisez « Configuring content exclusion » avant chaque session.

TRANSITION — « Côté développeur, d’autres réglages. »`,
  `⏱ 3 min

OBJECTIF — Couvrir « configure editor settings ».

DIRE — « Activer ou couper Copilot par langage, ici pour le Markdown et le texte brut. » → « Côté compte : github.com/settings/copilot. En organisation, les politiques priment. »

TRANSITION — « Un réglage mérite sa page : le code public. »`,
  `⏱ 4 min

OBJECTIF — Comprendre Bloquer et Autoriser, et le référencement du code.

ANIMATION — Commencez sur « Bloquer », puis basculez sur « Autoriser ».

DIRE — « Bloquer : la suggestion qui correspond à du code public est écartée. C’est aussi la condition de l’indemnisation PI. » → « Autoriser : elle est proposée, avec le dépôt d’origine et sa licence. À vous de juger. »

TRANSITION — « Et ce code, à qui appartient-il ? »`,
  `⏱ 3 min

OBJECTIF — Propriété, responsabilité, indemnisation, limites des sorties.

DIRE — « Le code accepté est à vous… et votre responsabilité. » → « L’indemnisation PI en Business et Enterprise. » → « Et aucune garantie : Copilot est un assistant. »

À L’EXAMEN — « Qu’est-ce que l’IP indemnification ? » Une protection juridique contre certaines réclamations de propriété intellectuelle.

TRANSITION — « Dernier objectif du domaine : dépanner. »`,
  `⏱ 5 min · EXERCICE

OBJECTIF — Couvrir « resolve issues with suggestions and content exclusions ».

ANIMATION — Pour chaque symptôme : demandez « Que vérifiez-vous en premier ? », écoutez deux réponses, puis cliquez le symptôme pour afficher les vérifications dans l’ordre.

TRANSITION — « Ce qu’il faut retenir, puis l’examen blanc. »`,
  `⏱ 1 min · SYNTHÈSE

DIRE — Relisez les quatre lignes. « Vous avez vu les six domaines. Passons à l’examen blanc. »`,
];
// @@NOTES-END
