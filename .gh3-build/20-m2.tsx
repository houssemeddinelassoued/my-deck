// ─── Module 2 · Données et architecture de GitHub Copilot (10–15 %) ──────────

const M2_Section: Page = () => (
  <Section n={2} title="Données et architecture de Copilot" sub="Le chemin d’une suggestion, de votre frappe jusqu’à l’écran : construction du prompt, filtres, modèle, post-traitement, données." dur="35 min">
    <SecItem n={1}>Le cycle de vie d’une suggestion</SecItem>
    <SecItem n={2}>Comment le contexte est déterminé</SecItem>
    <SecItem n={3}>Filtres du proxy et post-traitement</SecItem>
    <SecItem n={4}>Usage, flux et conservation des données</SecItem>
    <SecItem n={5}>Les limites des LLM et de Copilot</SecItem>
  </Section>
);

// ─── Cycle de vie d'une suggestion (7 étapes, animé) ────────────────────────
const CYCLE: { icon: IconName; t: string; s: string; where: 'ide' | 'gh' | 'llm' }[] = [
  { icon: 'keyboard', t: 'Contexte collecté', s: 'avant et après le curseur, onglets, langage', where: 'ide' },
  { icon: 'lock', t: 'Prompt envoyé (TLS)', s: 'au proxy Copilot de GitHub', where: 'ide' },
  { icon: 'filter', t: 'Filtres d’entrée', s: 'langage toxique, hors sujet, tentative de détournement', where: 'gh' },
  { icon: 'brain', t: 'Génération', s: 'le modèle prédit la suite, token par token', where: 'llm' },
  { icon: 'shieldCheck', t: 'Post-traitement', s: 'toxicité, failles courantes, code public', where: 'gh' },
  { icon: 'sparkles', t: 'Suggestion affichée', s: 'texte grisé ou réponse du chat', where: 'ide' },
  { icon: 'thumbUp', t: 'Votre décision', s: 'accepter, modifier, rejeter : et ça recommence', where: 'ide' },
];
const WHERE = { ide: { label: 'Votre IDE', c: C.rasp }, gh: { label: 'Service GitHub Copilot', c: C.teal }, llm: { label: 'Modèle (LLM)', c: C.deep } };

const M2_Cycle: Page = () => {
  const X = (i: number) => 120 + i * 245;
  return (
    <Frame mod={2} beats={7}>
      <Title>Le cycle de vie d’une suggestion</Title>
      <Lede>Quelques centaines de millisecondes pour une suggestion inline. Sept étapes, la dernière vous appartient.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 280, display: 'flex', gap: 30 }}>
        {(['ide', 'gh', 'llm'] as const).map((w, i) => (
          <span key={w} className={A.fade} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 21, color: C.soft, ...dl(200 + i * 100) }}>
            <Mark size={16} color={WHERE[w].c} /> {WHERE[w].label}
          </span>
        ))}
      </div>
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
        <path d={`M ${X(0) + 100} 520 H ${X(6) + 100}`} stroke={C.rule} strokeWidth={6} />
        <path d={`M ${X(0) + 100} 520 H ${X(6) + 100}`} stroke={C.rasp} strokeWidth={6} pathLength={1} className={A.draw} style={dl(300)} />
        <FlowDot path={`M ${X(0) + 100} 520 H ${X(6) + 100}`} dur={3.2} r={10} color={C.aqua} />
      </svg>
      {CYCLE.map((c, i) => (
        <div key={c.t} className={i === 0 ? A.pop : b.pop(i)} style={{ position: 'absolute', left: X(i), top: 420, width: 200, ...vars({ o: 'center top' }) }}>
          <div style={{ margin: '0 auto', width: 200, height: 200, boxSizing: 'border-box', background: WHERE[c.where].c, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <span style={{ fontFamily: mono, fontSize: 20, color: C.aqua }}>{pad(i + 1)}</span>
            <Icon name={c.icon} size={56} color="#fff" />
          </div>
          <div style={{ marginTop: 16, fontSize: 25, fontWeight: 700, lineHeight: 1.2, color: C.ink, textAlign: 'center' }}>{c.t}</div>
          <div style={{ marginTop: 6, fontSize: 20, lineHeight: 1.35, color: C.muted, textAlign: 'center' }}>{c.s}</div>
        </div>
      ))}
      <Callout tone="teal" icon="bulb" title="Fill-in-the-middle" size={24} cls={b.on(7)} style={{ position: 'absolute', left: 120, top: 860, width: 1680 }}>
        Pour l’inline, Copilot envoie le code <strong>avant et après</strong> le curseur : le modèle remplit le trou au milieu.
      </Callout>
    </Frame>
  );
};

// ─── Comment le contexte est déterminé (simulateur) ─────────────────────────
type Src = { id: string; label: string; tokens: number; inline: boolean; chat: boolean; tone: Tone };
const SOURCES: Src[] = [
  { id: 'inst', label: 'Instructions du dépôt et personnelles', tokens: 6, inline: false, chat: true, tone: 'violet' },
  { id: 'cur', label: 'Fichier courant (avant et après le curseur)', tokens: 14, inline: true, chat: true, tone: 'rasp' },
  { id: 'tabs', label: 'Onglets ouverts voisins', tokens: 18, inline: true, chat: false, tone: 'teal' },
  { id: 'sel', label: 'Sélection et références #fichier', tokens: 12, inline: false, chat: true, tone: 'blue' },
  { id: 'ws', label: 'Recherche dans le projet (#codebase)', tokens: 22, inline: false, chat: true, tone: 'green' },
  { id: 'hist', label: 'Historique de la conversation', tokens: 38, inline: false, chat: true, tone: 'yellow' },
];

const M2_Contexte: Page = () => {
  const [mode, setMode] = useState<'inline' | 'chat'>('chat');
  const [on, setOn] = useState<Record<string, boolean>>({ inst: true, cur: true, tabs: true, sel: true, ws: false, hist: false });
  const usable = SOURCES.filter((s) => (mode === 'inline' ? s.inline : s.chat));
  const used = usable.filter((s) => on[s.id]);
  const total = used.reduce((n, s) => n + s.tokens, 0);
  const LIMIT = 100;
  const W = 1680;
  let acc = 0;
  return (
    <Frame mod={2}>
      <Title>Comment le contexte est déterminé</Title>
      <Lede>Le modèle ne voit que ce que Copilot met dans le prompt. Composez-le, et regardez la fenêtre se remplir.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 272, display: 'flex', alignItems: 'center', gap: 20, ...dl(100) }}>
        <Seg
          options={[
            ['inline', 'Suggestion inline'],
            ['chat', 'Copilot Chat'],
          ] as const}
          value={mode}
          onChange={setMode}
          size={22}
        />
        <Hint>Cliquez les sources pour les ajouter ou les retirer</Hint>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 360, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
        {SOURCES.map((s, i) => {
          const ok = mode === 'inline' ? s.inline : s.chat;
          const act = ok && on[s.id];
          return (
            <button
              key={s.id}
              type="button"
              data-osd-interactive
              disabled={!ok}
              onClick={(e) => {
                e.currentTarget.blur();
                setOn((o) => ({ ...o, [s.id]: !o[s.id] }));
              }}
              className={A.in}
              style={{ all: 'unset', boxSizing: 'border-box', cursor: ok ? 'pointer' : 'default', height: 118, padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 18, background: act ? T[s.tone].bg : C.card, boxShadow: `inset 0 0 0 ${act ? 3 : 1.5}px ${act ? STRONG[s.tone] : C.rule}`, opacity: ok ? 1 : 0.35, transition: 'all 220ms ease', ...dl(150 + i * 70) }}
            >
              <span style={{ flex: 'none', width: 30, height: 30, background: act ? STRONG[s.tone] : '#fff', boxShadow: `inset 0 0 0 2px ${STRONG[s.tone]}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {act ? <Icon name="check" size={20} color={s.tone === 'yellow' ? C.ink : '#fff'} sw={3} /> : null}
              </span>
              <span style={{ fontSize: 24, lineHeight: 1.3, color: C.ink }}>
                {s.label}
                <span style={{ display: 'block', fontSize: 19, color: C.muted }}>{ok ? `≈ ${s.tokens} % de la fenêtre` : mode === 'inline' ? 'non utilisé par l’inline' : 'non utilisé par le chat'}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 120, top: 660, width: W }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: C.soft }}>
          <span>Fenêtre de contexte du modèle</span>
          <span style={{ fontFamily: mono, color: total > LIMIT ? C.coral : C.ink }}>
            {total} % {total > LIMIT ? '· dépassement' : ''}
          </span>
        </div>
        <div style={{ position: 'relative', marginTop: 10, height: 64, background: C.panel, overflow: 'hidden' }}>
          {used.map((s) => {
            const x = acc;
            acc += s.tokens;
            return <div key={s.id} style={{ position: 'absolute', left: (Math.min(x, LIMIT) / LIMIT) * W, top: 0, bottom: 0, width: (Math.max(0, Math.min(s.tokens, LIMIT - x)) / LIMIT) * W, background: STRONG[s.tone], transition: `all 400ms ${EASE}` }} />;
          })}
        </div>
      </div>
      <div key={`${mode}-${total > LIMIT}`} className={A.in} style={{ position: 'absolute', left: 120, top: 800, width: 1680, animationDuration: '400ms' } as CSSProperties}>
        {total > LIMIT ? (
          <Callout tone="coral" icon="alert" title="La fenêtre déborde" size={24}>
            Copilot doit tronquer ou résumer : les éléments les plus anciens ou les moins pertinents sortent. En chat, une longue conversation est compactée automatiquement (ou avec <strong>/compact</strong>).
          </Callout>
        ) : mode === 'inline' ? (
          <Callout tone="teal" icon="bulb" title="Pour l’inline" size={24}>
            Le fichier courant et les onglets ouverts voisins : ouvrez les fichiers utiles, fermez ceux qui n’ont rien à voir. L’extension et le nom du fichier donnent le langage.
          </Callout>
        ) : (
          <Callout tone="teal" icon="bulb" title="Pour le chat" size={24}>
            Instructions, sélection, références explicites (#fichier, #codebase) et l’historique de la conversation. Un sujet = une conversation.
          </Callout>
        )}
      </div>
    </Frame>
  );
};

// ─── Filtres du proxy et post-traitement ────────────────────────────────────
const FilterCol = ({ title, tone, icon, items, d }: { title: string; tone: Tone; icon: IconName; items: ReactNode[]; d: number }) => (
  <div className={A.in} style={{ boxSizing: 'border-box', padding: '28px 30px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${STRONG[tone]}`, ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <IconTile name={icon} tone={tone} size={60} />
      <span style={{ fontFamily: body, fontWeight: 700, fontSize: 30, color: C.ink }}>{title}</span>
    </div>
    <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
      {items.map((it, i) => (
        <Bullet key={i} size={24} tone={tone}>
          {it}
        </Bullet>
      ))}
    </div>
  </div>
);

const M2_Proxy: Page = () => (
  <Frame mod={2}>
    <Title>Le proxy filtre, avant et après le modèle</Title>
    <Lede>Le service Copilot de GitHub se place entre votre IDE et le modèle. Ce qu’il fait… et ce qu’il ne fait pas.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <FilterCol
        title="Avant le modèle"
        tone="teal"
        icon="filter"
        d={100}
        items={[<>Langage toxique ou haineux bloqué</>, <>Demandes sans rapport avec le code écartées</>, <>Tentatives de détournement du prompt (injection) bloquées</>]}
      />
      <FilterCol
        title="Après le modèle"
        tone="rasp"
        icon="shieldCheck"
        d={220}
        items={[<>Filtre de toxicité sur la réponse</>, <>Détection de failles courantes : secrets en dur, injection SQL, chemins</>, <>Suggestions identiques à du code public : bloquées ou référencées (selon la politique)</>]}
      />
      <FilterCol
        title="Ce qu’il ne fait pas"
        tone="coral"
        icon="x"
        d={340}
        items={[<>Il ne compile pas et n’exécute pas le code</>, <>Il ne garantit pas que la logique est juste</>, <>Il ne remplace ni vos tests ni votre revue</>]}
      />
    </div>
    <Callout tone="violet" icon="flag" title="À l’examen" size={24} cls={A.in} style={{ position: 'absolute', left: 120, top: 800, width: 1680, ...dl(600) }}>
      « Proxy filtering » = les filtres d’entrée. « Post-processing » = les contrôles de la réponse, dont le filtre de correspondance avec le code public.
    </Callout>
  </Frame>
);

// ─── Données : usage, flux, conservation ────────────────────────────────────
const M2_Donnees: Page = () => (
  <Frame mod={2} beats={3}>
    <Title>Vos données : où elles vont, combien de temps</Title>
    <Lede>La question de votre RSSI. Réponse en trois temps.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 280, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <Card icon="lock" title="En transit" size={24} pad={28} cls={A.in} style={dl(100)}>
        Le prompt part chiffré (TLS) vers le service Copilot, puis vers le modèle. Les fournisseurs de modèles travaillent sous contrat avec GitHub.
      </Card>
      <Card icon="clock" title="Conservation" size={24} pad={28} cls={b.on(1)}>
        Business et Enterprise : prompts et suggestions de l’<strong>inline dans l’IDE</strong> ne sont pas conservés. Chat, CLI et autres usages : jusqu’à 28 jours. Données d’usage : plus longtemps.
      </Card>
      <Card icon="brain" title="Entraînement" size={24} pad={28} cls={b.on(2)}>
        Business et Enterprise : vos données ne servent pas à entraîner les modèles. Offres individuelles : un réglage personnel décide de l’usage de vos données.
      </Card>
    </div>
    <div className={b.on(3)} style={{ position: 'absolute', left: 120, top: 700, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
      <Callout tone="teal" icon="gear" title="Où le régler" size={24}>
        Offres individuelles : <strong>github.com/settings/copilot</strong>. Business et Enterprise : les politiques de l’organisation s’appliquent.
      </Callout>
      <Callout tone="yellow" icon="book" title="Où le prouver" size={24}>
        Le <strong>GitHub Copilot Trust Center</strong> rassemble sécurité, confidentialité et conformité.
      </Callout>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 930, ...dl(700) }}>
      Durées de conservation et réglages de données vérifiés en décembre 2026 : revérifiez dans le Trust Center avant chaque session.
    </Verified>
  </Frame>
);

// ─── Limites des LLM et de Copilot ──────────────────────────────────────────
const LIMITS: { icon: IconName; t: string; s: string }[] = [
  { icon: 'layers', t: 'Fenêtre limitée', s: 'Il ne voit qu’une partie du projet à la fois.' },
  { icon: 'calendar', t: 'Date de coupure', s: 'Rien après son entraînement, sauf ce que vous lui donnez.' },
  { icon: 'loop', t: 'Non déterministe', s: 'La même demande peut donner deux réponses différentes.' },
  { icon: 'cpu', t: 'N’exécute rien', s: 'Il prédit du texte : il ne vérifie pas que ça tourne (sauf un agent qui lance vos tests).' },
  { icon: 'globe', t: 'Inégal selon le langage', s: 'Meilleur sur les langages très présents dans le code public.' },
  { icon: 'alert', t: 'Peut se tromper avec aplomb', s: 'Une réponse fausse a le même ton qu’une réponse juste.' },
];
const M2_Limites: Page = () => (
  <Frame mod={2}>
    <Title>Les limites des LLM… donc de Copilot</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      {LIMITS.map((l, i) => (
        <Card key={l.t} icon={l.icon} title={l.t} size={24} pad={28} cls={A.in} style={{ height: 250, ...dl(100 + i * 90) }}>
          {l.s}
        </Card>
      ))}
    </div>
    <Callout tone="violet" icon="flag" title="À l’examen" size={24} cls={A.in} style={{ position: 'absolute', left: 120, top: 830, width: 1680, ...dl(700) }}>
      Quand la fenêtre est pleine, l’information la plus ancienne ou la moins pertinente est tronquée ou résumée. Aucune facturation en plus, aucun calcul local.
    </Callout>
  </Frame>
);

const M2_Synth: Page = () => (
  <SynthPage mod={2} title="Module 2 · Ce qu’il faut retenir" poste={<>Ouvrez les fichiers utiles, fermez les autres. Un sujet = une conversation.</>}>
    <SynthRow n={1} tone="rasp" d={100}>
      Sept étapes : contexte, envoi, filtres d’entrée, génération, post-traitement, affichage, votre décision.
    </SynthRow>
    <SynthRow n={2} tone="rasp" d={200}>
      Le contexte : fichier courant, onglets voisins, sélection, références, instructions, historique.
    </SynthRow>
    <SynthRow n={3} tone="rasp" d={300}>
      Le proxy filtre avant et après le modèle, mais ne compile rien.
    </SynthRow>
    <SynthRow n={4} tone="rasp" d={400}>
      Business et Enterprise : pas d’entraînement sur vos données, inline non conservé.
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M2_Section, M2_Cycle, M2_Contexte, M2_Proxy, M2_Donnees, M2_Limites, M2_Synth, P_Pause1];
// @@PAGES-END
// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 2 · 10 h 05

OBJECTIF — Annoncer le domaine « données et architecture » (10 à 15 %).

DIRE — « Que se passe-t-il entre le moment où vous tapez et le moment où le texte grisé apparaît ? Et où part votre code ? C’est le module 2. »

TRANSITION — « Suivons une suggestion, de bout en bout. »`,
  `⏱ 6 min

OBJECTIF — Connaître les sept étapes du cycle de vie d’une suggestion, avec les mots de l’examen.

ANIMATION — La ligne se trace et un point la parcourt. → beat 1 à 6 : une étape de plus à chaque clic ; → beat 7 affiche l’encadré « fill-in-the-middle ». Les couleurs indiquent où se passe chaque étape (IDE, service GitHub, modèle).

DIRE — « Étape 1 : l’IDE collecte le contexte. » → beat 1 « 2 : le prompt part, chiffré, vers le proxy de GitHub. » → beat 2 « 3 : des filtres d’entrée : langage toxique, demande hors sujet, tentative de détournement. » → beat 3 « 4 : le modèle génère, token par token. » → beat 4 « 5 : le post-traitement : toxicité, failles courantes, code public. » → beat 5 « 6 : la suggestion s’affiche. » → beat 6 « 7 : vous décidez, et la boucle recommence. » → beat 7 « Pour l’inline, Copilot envoie aussi ce qui suit le curseur : c’est le fill-in-the-middle. »

TRANSITION — « L’étape 1 est la plus importante pour vous : le contexte. »`,
  `⏱ 6 min · SIMULATION

OBJECTIF — Comprendre ce qui entre dans le prompt, selon qu’on est en inline ou en chat, et ce qui arrive quand la fenêtre déborde.

ANIMATION — Commencez en « Copilot Chat ». Ajoutez « Recherche dans le projet », puis « Historique » : la fenêtre déborde, l’encadré rouge explique la troncature et le compactage. Passez en « Suggestion inline » : seules deux sources restent actives (fichier courant, onglets voisins). Les pourcentages sont illustratifs.

DIRE — « En inline : le fichier courant et les onglets ouverts voisins. C’est pour ça qu’on ouvre les fichiers utiles. » → « En chat : instructions, sélection, références, recherche dans le projet, historique. » → « Trop de contexte ? Copilot tronque, ou résume la conversation. Rien n’est facturé en plus, rien ne s’arrête. »

À L’EXAMEN — Deux questions fréquentes : « Comment Copilot détermine-t-il le langage ? » (extension et syntaxe du fichier) et « Que se passe-t-il quand la limite de tokens est atteinte ? » (troncature ou résumé).

TRANSITION — « Ce prompt passe par le proxy de GitHub. Que filtre-t-il ? »`,
  `⏱ 4 min

OBJECTIF — Distinguer filtres d’entrée (proxy filtering) et post-traitement (post-processing).

DIRE — « Avant le modèle : toxicité, hors sujet, détournement. » → « Après : toxicité encore, failles courantes comme un secret en dur ou une injection SQL, et le filtre du code public. » → « Mais rien n’est compilé ni exécuté : la logique reste à vérifier. »

TRANSITION — « Et vos données dans tout ça ? »`,
  `⏱ 5 min

OBJECTIF — Répondre clairement à « où part mon code, combien de temps, pour quoi faire ».

ANIMATION — → beat 1 : conservation ; → beat 2 : entraînement ; → beat 3 : où régler, où prouver.

DIRE — « En transit : chiffré. » → beat 1 « En Business et Enterprise, l’inline dans l’IDE n’est pas conservé ; le chat et le CLI peuvent l’être jusqu’à 28 jours. » → beat 2 « Pas d’entraînement sur les données Business et Enterprise. Côté offres individuelles, c’est un réglage personnel : vérifiez le vôtre ce soir. » → beat 3 « Pour votre RSSI : le Trust Center. »

À VÉRIFIER — Les durées de conservation et le réglage des offres individuelles évoluent : relisez la page « GitHub Copilot Trust Center » et la documentation sur les données avant chaque session.

TRANSITION — « Dernier point du module : les limites. »`,
  `⏱ 4 min

OBJECTIF — Connaître les limites qui expliquent la plupart des erreurs de Copilot.

DIRE — Parcourez les six cartes en donnant un exemple vécu pour deux ou trois. « Non déterministe : relancez la même question, vous aurez une autre réponse. C’est normal. »

À L’EXAMEN — « Que se passe-t-il si la connexion Internet tombe ? » Les suggestions s’arrêtent : le modèle est dans le cloud.

TRANSITION — « Ce qu’il faut retenir. »`,
  `⏱ 1 min · SYNTHÈSE

DIRE — Relisez les quatre lignes. « Avant la pause, une question ? »

TRANSITION — « Pause de 15 minutes. On se retrouve à 10 h 55 pour le plus gros module de l’examen. »`,
  `⏱ 15 min · PAUSE

LOGISTIQUE — Lancez le minuteur. Coupez votre caméra et votre micro. Au retour, relancez par un « Tout le monde est là ? » et attendez les retardataires une minute.`,
];
// @@NOTES-END
