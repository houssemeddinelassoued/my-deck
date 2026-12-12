// ─── Module 4 · Prompt engineering et contexte (10–15 %) ─────────────────────

const M4_Section: Page = () => (
  <Section n={4} title="Prompt engineering et contexte" sub="Structurer une demande, choisir entre zero-shot et few-shot, comprendre l’historique du chat, appliquer les bonnes pratiques." dur="40 min · lab 3" kind="atelier">
    <SecItem n={1}>La structure d’un bon prompt, les « 4 S »</SecItem>
    <SecItem n={2}>Zero-shot, one-shot, few-shot</SecItem>
    <SecItem n={3}>Le flux du prompt et l’historique du chat</SecItem>
    <SecItem n={4}>Bonnes pratiques et pièges · lab 3</SecItem>
  </Section>
);

// ─── Structure + 4 S ────────────────────────────────────────────────────────
const Seg4 = ({ c, label, children, beat }: { c: string; label: string; children: ReactNode; beat: number }) => (
  <div className={beat ? b.on(beat) : A.in} style={{ display: 'flex', gap: 18, alignItems: 'stretch' }}>
    <div style={{ width: 10, flex: 'none', background: c }} />
    <div>
      <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: c }}>{label}</div>
      <div style={{ fontSize: 25, lineHeight: 1.4, color: C.ink }}>{children}</div>
    </div>
  </div>
);

const M4_Structure: Page = () => (
  <Frame mod={4} beats={4}>
    <Title>Un bon prompt : la structure et les « 4 S »</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 900, boxSizing: 'border-box', padding: '28px 32px', background: C.card, boxShadow: SHADOW, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Eyebrow>Un prompt pour Covoit</Eyebrow>
      <Seg4 c={C.teal} label="Contexte" beat={0}>
        Dans src/trajets.js, les trajets ont une date ISO et un nombre de places.
      </Seg4>
      <Seg4 c={C.rasp} label="Intention" beat={1}>
        Écris annulerReservation(trajet, passager) qui rend la place au trajet.
      </Seg4>
      <Seg4 c={C.coral} label="Contraintes" beat={2}>
        Erreur en français si le passager n’a pas réservé. Pas de dépendance.
      </Seg4>
      <Seg4 c={C.deep} label="Exemple et format" beat={3}>
        Même style que reserverPlace. Ajoute un test node:test pour chaque cas.
      </Seg4>
    </div>
    <div style={{ position: 'absolute', left: 1080, top: 220, width: 720, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
      {(
        [
          ['Single', 'Une seule tâche par prompt', 'Pas « fais l’API, les tests et la doc ».'],
          ['Specific', 'Spécifique et explicite', 'Noms, types, règles, cas d’erreur.'],
          ['Short', 'Court', 'Précis sans être verbeux.'],
          ['Surround', 'Entouré de contexte', 'Fichiers ouverts, noms parlants, commentaires.'],
        ] as [string, string, string][]
      ).map(([s, t, ex], i) => (
        <div key={s} className={b.pop(4)} style={{ boxSizing: 'border-box', height: 250, padding: '24px 24px', background: C.rasp, color: '#fff', ...dl(i * 120) }}>
          <div style={{ fontFamily: display, fontSize: 46, lineHeight: 1 }}>{s}</div>
          <div style={{ marginTop: 12, fontSize: 24, fontWeight: 700 }}>{t}</div>
          <div style={{ marginTop: 8, fontSize: 21, lineHeight: 1.35, color: C.aqua }}>{ex}</div>
        </div>
      ))}
    </div>
    <div className={b.on(4)} style={{ position: 'absolute', left: 120, top: 830, width: 1680, fontSize: 24, color: C.soft }}>
      Les « 4 S » du parcours Microsoft Learn : <strong style={{ color: C.ink }}>Single, Specific, Short, Surround</strong>. Un nommage explicite (calculerPrix plutôt que f) fait partie du contexte.
    </div>
  </Frame>
);

// ─── Laboratoire de prompt (simulation) ─────────────────────────────────────
const ING: { id: string; label: string; text: string; tone: Tone }[] = [
  { id: 'ctx', label: 'Contexte', text: 'Projet Node sans dépendance, tests node:test.', tone: 'teal' },
  { id: 'goal', label: 'Objectif précis', text: 'Génère validerPlaque(plaque) pour les plaques françaises AA-123-AA.', tone: 'rasp' },
  { id: 'cons', label: 'Contraintes', text: 'Majuscules seulement, lettres I, O, U interdites, renvoie un booléen.', tone: 'coral' },
  { id: 'ex', label: 'Exemples', text: 'Valides : AB-123-CD. Invalides : AB123CD, AI-123-CD.', tone: 'violet' },
  { id: 'fmt', label: 'Format', text: 'Une fonction exportée + 4 tests, sans explication.', tone: 'blue' },
];
const OUTS = [
  { min: 0, code: 'function check(p) {\n  return p.length > 0;\n}', note: 'Vague : Copilot devine. Rien n’est vérifié.' },
  { min: 2, code: 'export function validerPlaque(p) {\n  return /^[A-Z]{2}-\\d{3}-[A-Z]{2}$/.test(p);\n}', note: 'Mieux : le format est là, mais les lettres interdites passent.' },
  { min: 4, code: 'export function validerPlaque(p) {\n  return /^[A-HJ-NP-TV-Z]{2}-\\d{3}-[A-HJ-NP-TV-Z]{2}$/.test(p);\n}\n\ntest("AB-123-CD valide", …)\ntest("AI-123-CD invalide", …)', note: 'Précis : règles, exemples et format respectés. Reste à relire et à tester.' },
];
const M4_PromptLab: Page = () => {
  const [on, setOn] = useState<Record<string, boolean>>({ goal: true });
  const n = ING.filter((i) => on[i.id]).length;
  const out = [...OUTS].reverse().find((o) => n >= o.min) ?? OUTS[0];
  return (
    <Frame mod={4} kind="exercice">
      <Title>Laboratoire : améliorer un prompt</Title>
      <Lede>Dites-moi quel ingrédient ajouter. Regardez la réponse changer.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 280, width: 760, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {ING.map((g, i) => (
          <div key={g.id} className={A.in} style={dl(100 + i * 80)}>
            <Toggle on={!!on[g.id]} onChange={(v) => setOn((o) => ({ ...o, [g.id]: v }))} tone={g.tone} size={25} label={<strong>{g.label}</strong>} />
            <div style={{ marginLeft: 82, marginTop: 4, fontSize: 21, lineHeight: 1.35, color: on[g.id] ? C.ink : C.faint, transition: 'color 250ms ease' }}>{g.text}</div>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 960, top: 280, width: 840 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Eyebrow>Qualité de la demande</Eyebrow>
          <div style={{ flex: 1, height: 14, background: C.panel, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(n / ING.length) * 100}%`, background: n >= 4 ? C.green : n >= 2 ? C.yellow : C.coral, transition: `width 500ms ${EASE}` }} />
          </div>
          <span style={{ fontFamily: mono, fontSize: 22, color: C.ink }}>{n}/5</span>
        </div>
        <div key={out.min} className={A.in} style={{ animationDuration: '400ms' } as CSSProperties}>
          <div style={{ marginTop: 22, padding: '22px 26px', background: '#1E2A2C', color: '#E8EEEE', fontFamily: mono, fontSize: 22, lineHeight: 1.55, whiteSpace: 'pre-wrap', minHeight: 250 }}>{out.code}</div>
          <Callout tone={out.min >= 4 ? 'green' : out.min >= 2 ? 'yellow' : 'coral'} icon={out.min >= 4 ? 'checkCircle' : 'alert'} title="Ce qu’on obtient" size={23} style={{ marginTop: 18 }}>
            {out.note}
          </Callout>
        </div>
      </div>
    </Frame>
  );
};

// ─── Zero-shot, one-shot, few-shot ──────────────────────────────────────────
const M4_Shots: Page = () => (
  <Frame mod={4}>
    <Title>Zero-shot, one-shot, few-shot</Title>
    <Lede>Le nombre d’exemples donnés dans le prompt. Plus la structure attendue est précise, plus les exemples aident.</Lede>
    <Tabs initial="zero" style={{ position: 'absolute', left: 120, top: 280, width: 1680 }}>
      <div className={A.in} style={{ display: 'flex', gap: 10 }}>
        <TabBtn id="zero">Zero-shot</TabBtn>
        <TabBtn id="one">One-shot</TabBtn>
        <TabBtn id="few">Few-shot</TabBtn>
        <TabBtn id="cot">Étape par étape</TabBtn>
      </div>
      {(
        [
          ['zero', 'Génère 3 trajets de covoiturage en JSON.', '[{ "from": "Lyon", "to": "Paris", "seats": 3 }, …]', 'Aucun exemple : le modèle choisit seul les champs et leur nom. Rapide, mais le format varie.', 'coral'],
          ['one', 'Génère 3 trajets en JSON, sur ce modèle :\n{ "id": "T1", "depart": "Lyon", "arrivee": "Grenoble", "date": "2026-12-14T08:00", "places": 3, "prix": 12 }', '{ "id": "T2", "depart": "Nantes", … }\n{ "id": "T3", … }', 'Un exemple : les champs sont repris. Les valeurs peuvent rester peu variées.', 'yellow'],
          ['few', 'Génère 10 trajets en JSON. Exemples :\n{ … "places": 3, "prix": 12 }\n{ … "places": 1, "prix": 0 }   // trajet gratuit\n{ … "places": 0, "prix": 15 }  // complet', '10 trajets au bon format,\ndont des cas limites : gratuit, complet…', 'Plusieurs exemples : le format ET la variété voulue, cas limites compris. Idéal pour des données de test.', 'green'],
          ['cot', 'Avant d’écrire le code, liste les cas à gérer, étape par étape, puis implémente.', '1. Passager inconnu → erreur\n2. Trajet passé → erreur\n3. Sinon, rendre la place…', 'Faire raisonner par étapes réduit les oublis sur une tâche complexe. Le mode Plan applique cette idée.', 'blue'],
        ] as [string, string, string, string, Tone][]
      ).map(([id, prompt, res, why, tone]) => (
        <TabPane key={id} id={id}>
          <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
            <PromptBox label="Prompt" size={23}>
              <span style={{ whiteSpace: 'pre-wrap' }}>{prompt}</span>
            </PromptBox>
            <AnswerBox id="copilot" label="Réponse (extrait)" size={23}>
              <span style={{ fontFamily: mono, fontSize: 21, whiteSpace: 'pre-wrap' }}>{res}</span>
            </AnswerBox>
          </div>
          <Callout tone={tone} icon="bulb" title="À retenir" size={24} style={{ marginTop: 26 }}>
            {why}
          </Callout>
        </TabPane>
      ))}
    </Tabs>
  </Frame>
);

// ─── Flux du prompt et historique ───────────────────────────────────────────
const M4_Flux: Page = () => {
  const turns = [
    { q: '« Écris annulerReservation »', a: 'fonction proposée' },
    { q: '« Ajoute un test pour le trajet passé »', a: 'test ajouté' },
    { q: '« Et le README ? »', a: 'section ajoutée' },
  ];
  return (
    <Frame mod={4} beats={4}>
      <Title>Le flux du prompt : l’historique voyage avec vous</Title>
      <Lede>À chaque message, Copilot renvoie au modèle les instructions, le contexte… et l’historique de la conversation.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30 }}>
        {turns.map((t, i) => (
          <div key={t.q} className={i === 0 ? A.in : b.on(i)} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Eyebrow size={19}>Message {i + 1}</Eyebrow>
            <div style={{ padding: '10px 16px', background: T.violet.bg, fontSize: 20, color: T.violet.fg }}>Instructions + contexte</div>
            {turns.slice(0, i).map((h) => (
              <div key={h.q} style={{ padding: '10px 16px', background: T.yellow.bg, fontSize: 20, color: C.ink }}>
                Historique : {h.q} → {h.a}
              </div>
            ))}
            <div style={{ padding: '14px 16px', background: C.rasp, color: '#fff', fontSize: 23, fontWeight: 700 }}>{t.q}</div>
            <div style={{ height: 8 + i * 0, display: 'flex', alignItems: 'center', gap: 10, fontSize: 20, color: C.muted }}>
              <Icon name="arrow" size={22} color={C.muted} /> {t.a}
            </div>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 120, top: 760, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
        <Callout tone="teal" icon="loop" title="L’historique sert de contexte" size={23} cls={b.on(3)}>
          On peut affiner par petites touches (« plus court », « en TypeScript ») sans tout répéter.
        </Callout>
        <Callout tone="coral" icon="alert" title="Mais il pèse" size={23} cls={b.on(4)}>
          Il remplit la fenêtre et peut entraîner des confusions : nouveau sujet = nouvelle conversation, et /compact pour résumer.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Bonnes pratiques ou pièges : jeu de tri ────────────────────────────────
const M4_Tri: Page = () => (
  <Frame mod={4} kind="exercice">
    <Title>Bonne pratique ou piège ?</Title>
    <Lede>Dites-moi où va chaque étiquette : je la déplace.</Lede>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 560, width: 820, height: 400, background: T.green.bg, boxShadow: `inset 0 0 0 2px ${C.green}` }}>
      <div style={{ padding: '16px 22px', fontSize: 24, fontWeight: 700, color: T.green.fg }}>Bonne pratique</div>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 980, top: 560, width: 820, height: 400, background: T.coral.bg, boxShadow: `inset 0 0 0 2px ${C.coral}` }}>
      <div style={{ padding: '16px 22px', fontSize: 24, fontWeight: 700, color: T.coral.fg }}>Piège</div>
    </div>
    <Drag x={120} y={290} w={400} tone="grey" size={22}>Découper une grosse tâche en petites étapes</Drag>
    <Drag x={540} y={290} w={400} tone="grey" size={22}>Tout demander dans un seul prompt géant</Drag>
    <Drag x={960} y={290} w={400} tone="grey" size={22}>Garder ouverts les fichiers qui servent d’exemple</Drag>
    <Drag x={1380} y={290} w={420} tone="grey" size={22}>Écrire en majuscules pour « insister »</Drag>
    <Drag x={120} y={410} w={400} tone="grey" size={22}>Donner un exemple du format attendu</Drag>
    <Drag x={540} y={410} w={400} tone="grey" size={22}>Garder 20 onglets sans rapport ouverts</Drag>
    <Drag x={960} y={410} w={400} tone="grey" size={22}>Nommer clairement : calculerPrix()</Drag>
    <Drag x={1380} y={410} w={420} tone="grey" size={22}>Rester dans la même conversation pour tout</Drag>
  </Frame>
);

// ─── Lab 3 ──────────────────────────────────────────────────────────────────
const M4_Lab3: Page = () => (
  <Selon
    fill
    own={
      <AtelierPage
          mod={4}
          n="Lab 3"
          title="Prompts : du vague au précis"
          minutes={20}
          timerId="lab-3"
          objective={<>Comparer un prompt vague et un prompt structuré, puis générer des données de test avec le few-shot.</>}
          deliver={<>validerPlaque et validerEmail dans <strong>src/validation.js</strong>, testées, et <strong>data/trajets-demo.json</strong> (10 trajets).</>}
          crit={
            <>
              <CheckItem id="l3a" size={22}>Les deux versions comparées</CheckItem>
              <CheckItem id="l3b" size={22}>Regex testées, cas invalides compris</CheckItem>
              <CheckItem id="l3c" size={22}>10 trajets au bon format, cas limites inclus</CheckItem>
            </>
          }
        >
          <Do n={1}>Dans le Chat (Ask) : « valide une plaque ». Notez ce qui manque.</Do>
          <Do n={2}>Recommencez avec un prompt en 5 ingrédients (modèle dans le guide). Comparez.</Do>
          <Do n={3}>Même méthode pour validerEmail. Demandez les tests, puis npm test.</Do>
          <Do n={4}>Few-shot : collez 3 trajets d’exemple (dont un complet et un gratuit) et demandez-en 10.</Do>
          <Do n={5}>Vérifiez le JSON : format, dates, cas limites. Corrigez par un prompt court.</Do>
        </AtelierPage>
    }
    go={
      <AtelierPage
        mod={4}
        n="Lab 3"
        title="Using advanced GitHub Copilot features"
        minutes={20}
        timerId="lab-3"
        tools="Portail GoDeploy · GitHub Codespaces dans le navigateur · votre compte GitHub (Copilot Free ou Pro)"
        source={<>Using advanced GitHub Copilot features, parts 1 et 2 · Codespace <strong>MicrosoftDocs/mslearn-advanced-copilot</strong></>}
        objective={<>Faire évoluer une API Python (Travel Weather) en affinant ses prompts : une route, son test, puis la documentation du projet.</>}
        deliver={<>La route <strong>/countries/{'{country}'}</strong>, un test pour l’Espagne qui passe, et un README qui explique comment lancer le projet.</>}
        crit={
          <>
            <CheckItem id="g3a" size={22}>Prompt affiné jusqu’au bon résultat</CheckItem>
            <CheckItem id="g3b" size={22}>Test corrigé en donnant du contexte</CheckItem>
            <CheckItem id="g3c" size={22}>README généré, puis relu</CheckItem>
          </>
        }
      >
        <Do n={1}>Partie 1 : lancez le Codespace codespaces.new/MicrosoftDocs/mslearn-advanced-copilot. L’API démarre sur le port 8000.</Do>
        <Do n={2}>Partie 2 : dans main.py, Ctrl+I : « Create a new route that exposes the cities of a country/region. » Essayez, affinez.</Do>
        <Do n={3}>Sélectionnez la route : /tests pour un test avec l’Espagne. Il est faux ? Dites-le au Chat, avec le contexte.</Do>
        <Do n={4}>README.md : demandez au Chat (#codebase ou @workspace) comment lancer le projet, puis documentez.</Do>
        <Do n={5}>Comparez : qu’est-ce qui a amélioré la réponse, le contexte ou la formulation ?</Do>
      </AtelierPage>
    }
  />
);

const M4_Synth: Page = () => (
  <SynthPage mod={4} title="Module 4 · Ce qu’il faut retenir" poste={<>Gardez un modèle de prompt en 5 ingrédients, et un fichier de prompt pour vos données de test.</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Contexte, intention, contraintes, exemples, format. Les « 4 S » : Single, Specific, Short, Surround.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={200}>
      Zero-shot : aucun exemple. Few-shot : plusieurs exemples pour imposer le format.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={300}>
      L’historique fait partie du prompt : un sujet = une conversation.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={400}>
      Contexte ciblé plutôt que massif : les bons fichiers, de bons noms.
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M4_Section, M4_Structure, M4_PromptLab, M4_Shots, M4_Flux, M4_Tri, M4_Lab3, M4_Synth];
// @@PAGES-END
// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 4 · 14 h 00

OBJECTIF — Relancer l’après-midi et annoncer le domaine « prompt engineering » (10 à 15 %).

LOGISTIQUE — L’émargement de l’après-midi est lancé ? Si non, faites-le maintenant (Bienvenue Formateur, code session 26202178).

DIRE — « Bon retour ! On attaque avec ce qui fait la différence au quotidien : bien demander. »

TRANSITION — « Qu’est-ce qu’un bon prompt ? »`,
  `⏱ 5 min

OBJECTIF — Donner une structure de prompt et les « 4 S » de Microsoft Learn.

ANIMATION — Le contexte est affiché ; → beat 1 à 3 : intention, contraintes, exemple et format ; → beat 4 : les quatre cartes « 4 S ».

DIRE — « Contexte : où on est. » → beat 1 « Intention : ce que je veux, précisément. » → beat 2 « Contraintes : erreurs, dépendances. » → beat 3 « Exemple et format. » → beat 4 « Microsoft résume ça en 4 S : Single, une tâche ; Specific ; Short ; Surround, entouré de contexte. »

À L’EXAMEN — « Quelle formulation est la plus efficace pour créer une API ? » Celle qui donne la route, la validation, la sécurité et la gestion d’erreurs.

TRANSITION — « Vérifions-le en direct. »`,
  `⏱ 5 min · SIMULATION

OBJECTIF — Montrer l’effet de chaque ingrédient sur la réponse.

ANIMATION — Seul « Objectif précis » est actif au départ. Demandez : « Quel ingrédient ajoutons-nous ? » et activez ce qu’on vous annonce. À 2 ingrédients, la regex apparaît ; à 4, les lettres interdites et les tests. Les réponses sont illustratives.

DIRE — « Avec l’objectif seul, Copilot devine. » → « Avec les contraintes et les exemples, il respecte la règle des lettres I, O, U interdites. » → « Même parfait, on relit et on teste. »

TRANSITION — « Les exemples justement : combien en donner ? »`,
  `⏱ 5 min

OBJECTIF — Distinguer zero-shot, one-shot, few-shot, et le raisonnement par étapes.

ANIMATION — Cliquez les quatre onglets dans l’ordre.

DIRE — « Zero-shot : aucun exemple. » → « One-shot : un exemple, le format est repris. » → « Few-shot : plusieurs exemples, et on obtient aussi la variété : trajet gratuit, complet. » → « Étape par étape : on fait d’abord lister les cas, puis coder. »

À L’EXAMEN — « Pourquoi des exemples few-shot dans un prompt complexe ? » Pour montrer le format attendu.

TRANSITION — « Et dans une conversation, que reçoit le modèle à chaque message ? »`,
  `⏱ 4 min

OBJECTIF — Couvrir « prompt process flow » et « chat history usage ».

ANIMATION — Le message 1 est affiché ; → beat 1 et 2 : messages 2 et 3, avec l’historique qui s’empile ; → beat 3 et 4 : les deux encadrés.

DIRE — « Message 1 : instructions, contexte, ma question. » → beat 1 « Message 2 : on renvoie aussi le message 1 et sa réponse. » → beat 2 « Message 3 : l’historique s’allonge. » → beat 3 « C’est pratique : on affine sans répéter. » → beat 4 « Mais ça remplit la fenêtre : nouveau sujet, nouvelle conversation. »

TRANSITION — « Faisons le tri entre bonnes pratiques et pièges. »`,
  `⏱ 4 min · EXERCICE

OBJECTIF — Ancrer les bonnes pratiques par un tri collectif.

ANIMATION — Lisez une étiquette, demandez « Bonne pratique ou piège ? », écoutez une réponse au micro et glissez l’étiquette dans la zone annoncée. Corrigez si besoin en expliquant.

CORRIGÉ — Bonnes pratiques : découper ; fichiers d’exemple ouverts ; donner un exemple du format ; nommer clairement. Pièges : prompt géant ; majuscules ; 20 onglets sans rapport ; une seule conversation pour tout.

TRANSITION — « À vous : lab 3. »`,
  `⏱ 20 min · LAB 3 (individuel)

MODE GODEPLOY — Lab officiel « Using advanced GitHub Copilot features », parties 1 et 2 (Travel Weather API en Python). Le Codespace met plusieurs minutes à démarrer : faites-le lancer dès la page de section du module 4. Insistez sur l’étape 3 : corriger un test faux en donnant du contexte au Chat, c’est exactement le flux du prompt.

OBJECTIF — Pratiquer la structure de prompt et le few-shot sur Covoit.

ANIMATION — Lancez le minuteur. Le guide des labs (page « Lab 3 ») contient le modèle de prompt en 5 ingrédients et les 3 trajets d’exemple à copier. Point d’étape à 10 minutes. Bloqué → partage d’écran 2 minutes.

RESTITUTION — Deux volontaires lisent leur prompt « vague » puis leur prompt « structuré », et montrent la différence de résultat.

PIÈGES — La regex des plaques : lettres I, O et U interdites, tirets obligatoires. Les dates générées : vérifier le format ISO.

TRANSITION — « Ce qu’il faut retenir. »`,
  `⏱ 1 min · SYNTHÈSE

DIRE — Relisez les quatre lignes.

TRANSITION — « Module 5 : produire plus, et mieux : tests, sécurité, code legacy. »`,
];
// @@NOTES-END
