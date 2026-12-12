// ─── Module 3 (1/2) · Les fonctionnalités de Copilot : offres, IDE, Chat ─────

const M3_Section: Page = () => (
  <Section n={3} title="Les fonctionnalités de Copilot" sub="Le plus gros domaine de l’examen : offres, IDE, Chat et modes, agent, MCP, CLI, personnalisation, github.com et administration." dur="2 h 05 · 2 labs" kind="atelier">
    <SecItem n={1}>Les offres et les surfaces de Copilot</SecItem>
    <SecItem n={2}>Dans l’IDE : inline, NES, Chat, modes · lab 1</SecItem>
    <SecItem n={3}>Agent, MCP, sessions, Copilot CLI</SecItem>
    <SecItem n={4}>Personnaliser, github.com · lab 2</SecItem>
    <SecItem n={5}>Politiques, journal d’audit, API REST</SecItem>
  </Section>
);

// ─── Les offres ─────────────────────────────────────────────────────────────
const yes = <Icon name="check" size={26} color={C.green} sw={3} />;
const no = <Icon name="minus" size={26} color={C.faint} sw={3} />;
const M3_Offres: Page = () => {
  const [org, setOrg] = useState(false);
  return (
    <Frame mod={3}>
      <Title>Les offres Copilot</Title>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 196, display: 'flex', alignItems: 'center', gap: 20, ...dl(100) }}>
        <Seg
          options={[
            ['ind', 'Offres individuelles'],
            ['org', 'Offres d’organisation'],
          ] as const}
          value={org ? 'org' : 'ind'}
          onChange={(v) => setOrg(v === 'org')}
          size={22}
        />
        <Hint>Depuis juin 2026, le chat et les agents consomment des crédits IA (1 crédit = 0,01 $)</Hint>
      </div>
      {org ? (
        <Table
          key="org"
          cls={A.in}
          style={{ position: 'absolute', left: 120, top: 290, width: 1680 }}
          cols="1.5fr 1fr 1fr"
          size={23}
          head={['', 'Business', 'Enterprise']}
          rows={[
            ['Prix', '19 $ par siège et par mois', '39 $ par siège et par mois'],
            ['Crédits IA inclus', '1 900 par utilisateur, mis en commun', '3 900 par utilisateur, mis en commun'],
            ['Prérequis', 'Une organisation GitHub', 'GitHub Enterprise Cloud'],
            ['Gestion centrale des sièges et politiques', yes, yes],
            ['Exclusion de contenu, journal d’audit', yes, yes],
            ['Pas d’entraînement sur vos données', yes, yes],
            ['Indemnisation propriété intellectuelle', yes, yes],
            ['Contexte d’entreprise étendu (politiques d’entreprise, plus de crédits)', no, yes],
          ]}
        />
      ) : (
        <Table
          key="ind"
          cls={A.in}
          style={{ position: 'absolute', left: 120, top: 290, width: 1680 }}
          cols="1.5fr 1fr 1fr 1fr 1fr"
          size={23}
          head={['', 'Free', 'Pro', 'Pro+', 'Max']}
          rows={[
            ['Prix par mois', '0 $', '10 $', '39 $', '100 $'],
            ['Complétions et NES', '2 000 / mois', 'illimitées', 'illimitées', 'illimitées'],
            ['Crédits IA (chat, agents)', 'limités', '1 500', '7 000', '20 000'],
            ['Choix du modèle', 'automatique', 'une sélection', 'premium', 'priorité'],
            ['Mode Agent, Copilot CLI, MCP', yes, yes, yes, yes],
            ['Agent cloud, revue de PR', no, yes, yes, yes],
            ['Gestion centrale, exclusions', no, no, no, no],
          ]}
        />
      )}
      <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 920, ...dl(500) }}>
        Prix et allocations vérifiés le 11 décembre 2026 (docs.github.com, page des offres) : ils changent souvent, revérifiez.
      </Verified>
    </Frame>
  );
};

// ─── Où vit Copilot ─────────────────────────────────────────────────────────
const M3_Surfaces: Page = () => (
  <Frame mod={3}>
    <Title>Où vit Copilot</Title>
    <Lede>Un même compte, quatre surfaces. L’examen vous demande de choisir la bonne.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 290, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
      {(
        [
          ['vscode', 'Dans l’IDE', 'VS Code, Visual Studio, JetBrains, Xcode, Eclipse, Neovim. Une extension, puis connexion GitHub.', 'inline · Chat · modes · Agent'],
          ['cli', 'Dans le terminal', 'Copilot CLI : un agent qui lit, modifie et exécute, avec votre accord.', 'sessions · scripts · /delegate'],
          ['github', 'Sur github.com', 'Chat, résumés et revue de pull requests, Spaces, Spark, agent cloud.', 'PR · issues · Spaces'],
          ['copilot', 'Sur mobile', 'GitHub Mobile : poser une question, relire une PR, suivre un agent.', 'Chat · notifications'],
        ] as [AppId, string, string, string][]
      ).map(([app, t, s, tag], i) => (
        <div key={t} className={A.in} style={{ boxSizing: 'border-box', height: 440, padding: '30px 30px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${C.rasp}`, display: 'flex', flexDirection: 'column', ...dl(100 + i * 110) }}>
          <AppTile id={app} size={72} />
          <div style={{ marginTop: 22, fontSize: 32, fontWeight: 700, color: C.ink }}>{t}</div>
          <div style={{ marginTop: 12, fontSize: 24, lineHeight: 1.42, color: C.soft }}>{s}</div>
          <div style={{ marginTop: 'auto', fontFamily: mono, fontSize: 19, color: C.rasp }}>{tag}</div>
        </div>
      ))}
    </div>
    <Callout tone="teal" icon="key" title="Activer Copilot dans l’IDE" size={24} cls={A.in} style={{ position: 'absolute', left: 120, top: 790, width: 1680, ...dl(600) }}>
      Installer l’extension officielle depuis la marketplace de l’IDE, puis <strong>se connecter avec son compte GitHub</strong> : c’est elle qui vérifie la licence. L’icône Copilot de la barre d’état dit si tout va bien.
    </Callout>
  </Frame>
);

// ─── Démo : inline + NES (éditeur simulé, piloté par les beats) ─────────────
const EdLine = ({ n, children, ghost, cls, hi }: { n: number; children?: ReactNode; ghost?: boolean; cls?: string; hi?: boolean }) => (
  <div className={cls} style={{ display: 'flex', fontFamily: mono, fontSize: 25, lineHeight: '42px', background: hi ? mix(C.aqua, 35) : 'transparent', transition: 'background 400ms ease' }}>
    <span style={{ width: 60, flex: 'none', textAlign: 'right', paddingRight: 18, color: '#7D8B8D' }}>{n}</span>
    <span style={{ whiteSpace: 'pre', color: ghost ? '#8A9A9C' : '#E8EEEE', fontStyle: ghost ? 'italic' : 'normal' }}>{children}</span>
  </div>
);
const Kw = ({ children }: { children: ReactNode }) => <span style={{ color: '#7FD1D8' }}>{children}</span>;
const Cm = ({ children }: { children: ReactNode }) => <span style={{ color: '#8FA89A' }}>{children}</span>;

const M3_DemoInline: Page = () => {
  const [ref, n] = useBeats();
  return (
    <Frame mod={3} kind="demo" beats={5}>
      <Title>Démo · inline et suggestions de modification (NES)</Title>
      <div ref={ref} className={A.in} style={{ position: 'absolute', left: 120, top: 210, width: 1060, height: 700, background: '#1E2A2C', ...dl(100) }}>
        <div style={{ height: 46, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', background: '#152022', color: '#B9C7C8', fontFamily: mono, fontSize: 19 }}>
          <Icon name="doc" size={20} color={C.aqua} /> src/trajets.js
        </div>
        <div style={{ padding: '16px 0' }}>
          <EdLine n={12}>
            <Kw>export function</Kw> reserverPlace(trajet, {n >= 4 ? 'nombre' : 'nb'}, passager) {'{'}
          </EdLine>
          <EdLine n={13} hi={n === 4}>
            {'  '}
            <Kw>if</Kw> ({n >= 5 ? 'nombre' : 'nb'} {'>'} trajet.placesLibres) <Kw>throw new</Kw> Error(<span style={{ color: '#E6C07B' }}>'complet'</span>);
          </EdLine>
          <EdLine n={14} hi={n === 4}>
            {'  '}trajet.placesLibres -= {n >= 5 ? 'nombre' : 'nb'};
          </EdLine>
          <EdLine n={15}>{'}'}</EdLine>
          <EdLine n={16} />
          <EdLine n={17}>
            <Cm>// Durée du trajet en minutes, à partir de deux heures "HH:MM"</Cm>
          </EdLine>
          {n >= 1 ? (
            <>
              <EdLine n={18} ghost={n < 2}>
                {n >= 2 ? <Kw>export function</Kw> : 'export function'} dureeEnMinutes(depart, arrivee) {'{'}
              </EdLine>
              <EdLine n={19} ghost={n < 2}>
                {'  '}const [h1, m1] = depart.split(':').map(Number);
              </EdLine>
              <EdLine n={20} ghost={n < 2}>
                {'  '}const [h2, m2] = arrivee.split(':').map(Number);
              </EdLine>
              <EdLine n={21} ghost={n < 2}>
                {'  '}return (h2 * 60 + m2) - (h1 * 60 + m1);
              </EdLine>
              <EdLine n={22} ghost={n < 2}>
                {'}'}
              </EdLine>
            </>
          ) : (
            <EdLine n={18}>
              <span className={A.blink} style={{ display: 'inline-block', width: 3, height: 30, background: C.aqua, verticalAlign: 'middle' }} />
            </EdLine>
          )}
        </div>
        {n === 4 ? (
          <div className={A.pop} style={{ position: 'absolute', left: 560, top: 108, padding: '6px 14px', background: C.yellow, color: C.ink, fontFamily: body, fontWeight: 700, fontSize: 19 }}>
            NES : Tab pour appliquer →
          </div>
        ) : null}
      </div>
      <div style={{ position: 'absolute', left: 1230, top: 210, width: 570, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {(
          [
            [1, <Kbd>Entrée</Kbd>, 'Le commentaire décrit l’intention : la suggestion grisée apparaît.'],
            [2, <Kbd>Tab</Kbd>, 'Accepter. Échap pour refuser, Alt+] pour la suggestion suivante, Ctrl+→ mot par mot.'],
            [3, <Kbd>F2</Kbd>, 'Je renomme nb en nombre sur la ligne 12…'],
            [4, <Kbd>Tab</Kbd>, '…et NES propose la modification suivante, là où elle doit aller.'],
            [5, <Kbd>Tab</Kbd>, 'Appliquée. Les suggestions inline et NES ne consomment pas de crédits.'],
          ] as [number, ReactNode, string][]
        ).map(([i, key, t]) => (
          <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: '14px 18px', background: n === i ? T.rasp.bg : C.card, boxShadow: `inset 0 0 0 ${n === i ? 3 : 1.5}px ${n === i ? C.rasp : C.rule}`, opacity: n >= i ? 1 : 0.4, transition: 'all 300ms ease' }}>
            <Num n={i} size={36} />
            <div style={{ fontSize: 22, lineHeight: 1.4, color: C.ink }}>
              {key} {t}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
};

// ─── Copilot Chat : le composeur ────────────────────────────────────────────
const PARTS = [
  ['', 'aucun', 'Copilot répond avec le contexte par défaut.'],
  ['@workspace', '@workspace', 'Questions sur tout le projet (dans les versions récentes : #codebase).'],
  ['@terminal', '@terminal', 'Commandes shell, erreurs de console et de build.'],
  ['@vscode', '@vscode', 'Réglages et commandes de l’éditeur.'],
  ['@github', '@github', 'Issues, PR et dépôts sur github.com.'],
] as const;
const CMDS = [
  ['', 'aucune', ''],
  ['/explain', '/explain', 'Explique le code en langage naturel.'],
  ['/fix', '/fix', 'Propose un correctif pour une erreur ou un bug.'],
  ['/tests', '/tests', 'Génère des tests unitaires.'],
  ['/doc', '/doc', 'Ajoute les commentaires de documentation.'],
  ['/new', '/new', 'Crée la structure d’un nouveau projet.'],
  ['/clear', '/clear', 'Repart d’une conversation vide.'],
] as const;
const VARS = [
  ['', 'aucune', ''],
  ['#selection', '#selection', 'le code sélectionné'],
  ['#file', '#file', 'un fichier précis'],
  ['#codebase', '#codebase', 'une recherche dans le projet'],
  ['#terminalLastCommand', '#terminalLastCommand', 'la dernière commande et sa sortie'],
] as const;

const ChipCol = <V extends string>({ title, items, value, set, d }: { title: string; items: readonly (readonly [V, string, string])[]; value: V; set: (v: V) => void; d: number }) => (
  <div className={A.in} style={{ display: 'flex', flexDirection: 'column', gap: 10, ...dl(d) }}>
    <Eyebrow size={19}>{title}</Eyebrow>
    {items.map(([v, label]) => {
      const on = v === value;
      return (
        <button
          key={label}
          type="button"
          data-osd-interactive
          onClick={(e) => {
            e.currentTarget.blur();
            set(v);
          }}
          style={{ all: 'unset', cursor: 'pointer', padding: '10px 16px', fontFamily: v ? mono : body, fontSize: 22, color: on ? '#fff' : v ? C.ink : C.muted, background: on ? C.rasp : C.card, boxShadow: on ? 'none' : `inset 0 0 0 1.5px ${C.rule}` }}
        >
          {label}
        </button>
      );
    })}
  </div>
);

const M3_Chat: Page = () => {
  const [p, setP] = useState<(typeof PARTS)[number][0]>('');
  const [c, setC] = useState<(typeof CMDS)[number][0]>('/explain');
  const [v, setV] = useState<(typeof VARS)[number][0]>('#selection');
  const line = [p, c, v].filter(Boolean).join(' ');
  const what = [PARTS.find((x) => x[0] === p)?.[2], CMDS.find((x) => x[0] === c)?.[2], v ? `Contexte ajouté : ${VARS.find((x) => x[0] === v)?.[2]}.` : ''].filter(Boolean);
  return (
    <Frame mod={3} kind="exercice">
      <Title>Copilot Chat : participants, commandes, variables</Title>
      <Lede>Composez une demande. Je vous dis ce que Copilot en fera.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 280, width: 1000, display: 'grid', gridTemplateColumns: '1fr 1fr 1.25fr', gap: 22 }}>
        <ChipCol title="Participant @" items={PARTS} value={p} set={setP} d={100} />
        <ChipCol title="Commande /" items={CMDS} value={c} set={setC} d={200} />
        <ChipCol title="Variable #" items={VARS} value={v} set={setV} d={300} />
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1180, top: 280, width: 620, ...dl(300) }}>
        <div style={{ padding: '20px 24px', background: '#1E2A2C', color: '#E8EEEE', fontFamily: mono, fontSize: 24, minHeight: 64 }}>
          {line || '…'} <span style={{ color: '#8A9A9C' }}>Pourquoi ce test échoue ?</span>
        </div>
        <div key={line} className={A.in} style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12, animationDuration: '350ms' } as CSSProperties}>
          {what.map((w) => (
            <div key={w} style={{ display: 'flex', gap: 12, fontSize: 24, lineHeight: 1.4, color: C.ink }}>
              <Mark size={12} />
              <span style={{ marginTop: -8 }}>{w}</span>
            </div>
          ))}
        </div>
        <Callout tone="violet" icon="flag" title="À l’examen" size={22} style={{ marginTop: 26 }}>
          /explain explique, /fix corrige, /tests teste. @terminal pour le shell. Une erreur ? Collez la trace et le code concerné.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Les modes : Ask, Plan, Agent (et Edit) ─────────────────────────────────
const M3_Modes: Page = () => (
  <Frame mod={3} beats={4}>
    <Title>Ask, Plan, Agent : choisir son niveau d’autonomie</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 210, width: 1680, ...dl(100) }}>
      <div style={{ position: 'relative', height: 16, background: C.panel }}>
        <div className={A.grow} style={{ position: 'absolute', inset: 0, display: 'flex', ...dl(300) }}>
          <div style={{ flex: 1, background: C.aqua }} />
          <div style={{ flex: 2, background: C.rasp }} />
          <div style={{ flex: 1, background: C.deep }} />
        </div>
      </div>
      <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', fontSize: 20, color: C.muted }}>
        <span>Vous gardez la main</span>
        <span>Copilot agit, vous approuvez</span>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 320, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
      {(
        [
          ['chat', 'Ask', 'Répond, explique, propose du code dans la conversation.', 'Ne modifie aucun fichier.', 'Comprendre, explorer', 1],
          ['list', 'Plan', 'Étudie le projet en lecture seule et propose un plan d’action.', 'Vous corrigez le plan, puis vous le passez à l’agent.', 'Préparer une tâche', 2],
          ['pen', 'Edit (Copilot Edits)', 'Modifications sur plusieurs fichiers, que vous relisez et acceptez.', 'Déprécié dans VS Code : l’Agent le remplace.', 'Terme encore à l’examen', 3],
          ['bot', 'Agent', 'Planifie, modifie les fichiers, lance des commandes et des tests, corrige.', 'Chaque commande sensible demande votre accord.', 'Tâches en plusieurs étapes', 4],
        ] as [IconName, string, string, string, string, number][]
      ).map(([icon, t, s, warn, use, beat]) => (
        <div key={t} className={b.on(beat)} style={{ boxSizing: 'border-box', height: 520, padding: '28px 28px', background: C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${beat === 3 ? C.faint : C.rasp}`, display: 'flex', flexDirection: 'column' }}>
          <IconTile name={icon} tone={beat === 3 ? 'grey' : 'rasp'} size={64} />
          <div style={{ marginTop: 18, fontSize: 32, fontWeight: 700, color: C.ink }}>{t}</div>
          <div style={{ marginTop: 12, fontSize: 23, lineHeight: 1.42, color: C.soft }}>{s}</div>
          <div style={{ marginTop: 12, fontSize: 21, lineHeight: 1.4, color: C.muted }}>{warn}</div>
          <div style={{ marginTop: 'auto' }}>
            <Tag tone={beat === 3 ? 'grey' : 'rasp'} size={19}>
              {use}
            </Tag>
          </div>
        </div>
      ))}
    </div>
  </Frame>
);

// ─── Limites, options, retours, réutilisation ───────────────────────────────
const M3_ChatLimites: Page = () => (
  <Frame mod={3}>
    <Title>Le Chat : options, retours et limites</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 26 }}>
      <Card icon="gear" title="Options" size={23} pad={28} cls={A.in} style={{ height: 470, ...dl(100) }}>
        <Bullet size={23}>Choix du modèle selon la tâche (selon l’offre et les politiques)</Bullet>
        <Bullet size={23}>Insérer ou appliquer le code proposé, copier</Bullet>
        <Bullet size={23}>Régénérer une réponse, reprendre une conversation passée</Bullet>
        <Bullet size={23}>Nouvelle conversation par sujet</Bullet>
      </Card>
      <Card icon="thumbUp" title="Retours" size={23} pad={28} cls={A.in} style={{ height: 470, ...dl(200) }}>
        <Bullet size={23}>Pouce vers le haut ou vers le bas sur chaque réponse</Bullet>
        <Bullet size={23}>Signaler une réponse problématique</Bullet>
        <Bullet size={23}>Vos retours améliorent l’outil, ils ne corrigent pas la réponse en cours : reformulez</Bullet>
      </Card>
      <Card icon="alert" title="Limites" size={23} pad={28} cls={A.in} style={{ height: 470, ...dl(300) }}>
        <Bullet size={23}>Crédits IA et limites de débit selon l’offre</Bullet>
        <Bullet size={23}>Fenêtre de contexte : conversation compactée quand elle devient longue</Bullet>
        <Bullet size={23}>Réponses parfois fausses : on vérifie</Bullet>
      </Card>
    </div>
    <Callout tone="teal" icon="copy" title="Réutiliser une demande : les fichiers de prompt" size={24} cls={A.in} style={{ position: 'absolute', left: 120, top: 740, width: 1680, ...dl(500) }}>
      Un fichier <strong>.github/prompts/nom.prompt.md</strong> se lance avec <strong>/nom</strong> dans le Chat : même consigne, réponses cohérentes, partagées avec l’équipe par le dépôt. On en écrit un au lab 2.
    </Callout>
  </Frame>
);

// ─── Lab 1 ──────────────────────────────────────────────────────────────────
const M3_Lab1: Page = () => (
  <Selon
    fill
    own={
      <AtelierPage
          mod={3}
          n="Lab 1"
          title="Copilot dans l’IDE"
          minutes={25}
          timerId="lab-1"
          objective={<>Écrire, modifier, expliquer et corriger du code de Covoit avec l’inline, NES et le Chat.</>}
          deliver={<>La fonction <strong>dureeEnMinutes</strong> dans src/trajets.js et une suite de tests entièrement verte.</>}
          crit={
            <>
              <CheckItem id="l1a" size={22}>dureeEnMinutes générée et relue</CheckItem>
              <CheckItem id="l1b" size={22}>Le test rouge corrigé avec /fix</CheckItem>
              <CheckItem id="l1c" size={22}>npm test : tout est vert</CheckItem>
            </>
          }
        >
          <Do n={1}>Dans src/trajets.js, sous le commentaire de dureeEnMinutes : acceptez une suggestion inline (Tab, ou Alt+] pour une autre).</Do>
          <Do n={2}>Renommez le paramètre nb de reserverPlace en nombre : suivez les suggestions NES.</Do>
          <Do n={3}>Sélectionnez rechercherTrajets, Ctrl+I, puis /explain.</Do>
          <Do n={4}>npm test : un test échoue. Dans le Chat : /fix avec #terminalLastCommand. Relisez, appliquez, relancez.</Do>
          <Do n={5}>Demandez « Où est calculé le prix d’un trajet ? » avec #codebase, puis vérifiez dans le code.</Do>
        </AtelierPage>
    }
    go={
      <AtelierPage
        mod={3}
        n="Lab 1"
        title="Introduction to GitHub Copilot"
        minutes={25}
        timerId="lab-1"
        tools="Portail GoDeploy · GitHub Codespaces dans le navigateur · votre compte GitHub (Copilot Free ou Pro)"
        source={<>Introduction to GitHub Copilot · dépôt <strong>skills/getting-started-with-github-copilot</strong></>}
        objective={<>Développer avec les suggestions de Copilot dans un Codespace préconfiguré, essayer les modes du Chat, puis faire résumer et relire sa pull request.</>}
        deliver={<>Les étapes de l’exercice validées par le dépôt (le README passe à l’étape suivante) et une pull request résumée par Copilot.</>}
        crit={
          <>
            <CheckItem id="g1a" size={22}>Dépôt créé depuis le modèle, Codespace lancé</CheckItem>
            <CheckItem id="g1b" size={22}>Au moins deux étapes validées</CheckItem>
            <CheckItem id="g1c" size={22}>PR résumée et relue par Copilot</CheckItem>
          </>
        }
      >
        <Do n={1}>GoDeploy › Introduction to GitHub Copilot : ouvrez github.com/skills/getting-started-with-github-copilot.</Do>
        <Do n={2}>Start course ou Use this template, dépôt public. Attendez 20 secondes, rafraîchissez la page.</Do>
        <Do n={3}>Suivez le README : lancez le Codespace préconfiguré, Copilot y est déjà installé.</Do>
        <Do n={4}>Faites chaque étape avec l’inline et le Chat (Ask, puis Agent) : relisez avant d’accepter.</Do>
        <Do n={5}>Ouvrez la pull request : demandez à Copilot un résumé, puis une revue.</Do>
      </AtelierPage>
    }
  />
);

// @@PAGES-BEGIN
export const __pages = [M3_Section, M3_Offres, M3_Surfaces, M3_DemoInline, M3_Chat, M3_Modes, M3_ChatLimites, M3_Lab1];
// @@PAGES-END
// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 3 · 10 h 55

OBJECTIF — Annoncer le plus gros domaine : 25 à 30 % de l’examen, deux labs.

DIRE — « Plus d’un quart de l’examen porte sur les fonctionnalités. On va de l’IDE au terminal, puis sur github.com, et on termine côté administrateur. Deux labs, chacun sur son poste. »

TRANSITION — « D’abord : qui a droit à quoi ? Les offres. »`,
  `⏱ 5 min

OBJECTIF — Connaître les offres et ce qui distingue Business et Enterprise.

ANIMATION — Commencez sur « Offres individuelles », puis passez sur « Offres d’organisation » avec le bouton.

DIRE — « Free : 2 000 complétions par mois et un peu de chat : de quoi suivre les labs. Pro, Pro+ et Max : complétions illimitées et de plus en plus de crédits IA pour le chat et les agents. » → « Côté organisation : Business ajoute la gestion centrale des sièges, les politiques, les exclusions, le journal d’audit, l’indemnisation PI et l’engagement de ne pas entraîner sur vos données. Enterprise s’appuie sur GitHub Enterprise Cloud, avec plus de crédits et le niveau entreprise. »

À L’EXAMEN — « Différence majeure de Business par rapport aux offres individuelles ? » La gestion centralisée : licences, politiques, confidentialité. Les anciennes questions parlent de « Copilot Individual » : c’est l’ancien nom de Pro.

À VÉRIFIER — Prix, crédits et contenu des offres changent souvent : relisez docs.github.com (« Plans for GitHub Copilot ») avant chaque session.

TRANSITION — « Ces offres donnent accès à Copilot sur quatre surfaces. »`,
  `⏱ 3 min

OBJECTIF — Situer chaque surface, et savoir comment Copilot s’active dans l’IDE.

DIRE — Parcourez les quatre cartes. → « Dans l’IDE : on installe l’extension officielle depuis la marketplace, puis on se connecte avec son compte GitHub. Pas de script, pas de navigateur spécial. »

À L’EXAMEN — « Action requise après l’installation ? » S’authentifier avec un compte GitHub.

TRANSITION — « Voyons l’inline en action. »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Montrer l’inline et NES avec les raccourcis.

ANIMATION — Page pilotée par les clics (beats 1 à 5) ; idéalement, refaites ensuite la même chose en vrai dans VS Code sur le dépôt Covoit.

DIRE — « Je tape un commentaire qui décrit l’intention. » → beat 1 « Entrée : la suggestion grisée arrive. » → beat 2 « Tab pour accepter. Alt+] pour en voir une autre. » → beat 3 « Je renomme nb en nombre. » → beat 4 « NES, Next Edit Suggestions, devine la modification suivante et me montre où. » → beat 5 « Tab : appliquée. Et tout ça ne consomme pas de crédits. »

À L’EXAMEN — Obtenir une suggestion sans le Chat : un commentaire descriptif dans le code, puis Entrée.

TRANSITION — « Passons au Chat. »`,
  `⏱ 6 min · EXERCICE

OBJECTIF — Maîtriser participants (@), commandes (/) et variables (#).

ANIMATION — Proposez trois situations et faites composer la demande à voix haute : « Un test échoue dans le terminal » (@terminal ou /fix + #terminalLastCommand), « Je découvre un fichier » (/explain + #file), « Il me manque des tests » (/tests + #selection). Cliquez les choix annoncés.

DIRE — « @ choisit à qui on parle, / choisit l’action, # ajoute du contexte. »

À L’EXAMEN — /explain, /fix, /tests reviennent souvent, comme @terminal.

TRANSITION — « Le Chat a aussi plusieurs modes. »`,
  `⏱ 5 min

OBJECTIF — Choisir le bon mode selon la tâche.

ANIMATION — → beat 1 à 4 : Ask, Plan, Edit, Agent.

DIRE — → beat 1 « Ask : on discute, rien n’est modifié. » → beat 2 « Plan : Copilot étudie le projet en lecture seule et propose un plan ; vous le corrigez avant de l’exécuter. » → beat 3 « Edit, ou Copilot Edits : des modifications sur plusieurs fichiers que vous acceptez une par une. Il est déprécié dans VS Code, mais le terme reste dans les questions. » → beat 4 « Agent : il planifie, modifie, lance les tests et corrige, en vous demandant votre accord pour les commandes. »

TRANSITION — « Quelques options et limites du Chat à connaître. »`,
  `⏱ 3 min

OBJECTIF — Couvrir l’objectif « limites, options, retours et commandes du Chat, fichiers de prompt ».

DIRE — Parcourez les trois cartes, puis l’encadré : « Un fichier de prompt, c’est une demande enregistrée dans le dépôt, qu’on relance avec une barre oblique. Toute l’équipe obtient des réponses cohérentes. »

TRANSITION — « À vous : lab 1. »`,
  `⏱ 25 min · LAB 1 (individuel)

MODE GODEPLOY — Lab officiel « Introduction to GitHub Copilot » (skills/getting-started-with-github-copilot). Après chaque étape, le workflow met à jour le README en une vingtaine de secondes : demandez de rafraîchir la page. Restitution : deux volontaires montrent la PR résumée par Copilot.

OBJECTIF — Pratiquer inline, NES, /explain, /fix et #codebase sur Covoit.

ANIMATION — Lancez le minuteur. Le guide des labs (bouton Labs, page « Lab 1 ») reprend chaque étape avec des indices. Point d’étape toutes les 8 minutes : « Où en êtes-vous : étape 1, 2, 3 ? ». Un participant bloqué → partage d’écran 2 minutes.

RESTITUTION — Deux ou trois volontaires partagent leur écran (2 minutes chacun) : leur fonction dureeEnMinutes et le correctif de /fix. Question à poser : « Avez-vous relu le correctif avant de l’appliquer ? »

PIÈGES — Copilot Free : quota de chat limité, privilégiez l’inline. Si la suggestion de dureeEnMinutes ne gère pas un trajet après minuit, c’est une bonne occasion de parler des cas limites (module 5).

TRANSITION — « Montons d’un cran : le mode Agent. »`,
];
// @@NOTES-END
