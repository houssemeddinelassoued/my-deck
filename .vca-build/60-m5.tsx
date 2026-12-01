// ─── Module 5 · Skills, commandes, hooks, plugins ───────────────────────────
const M5_Divider: Page = () => (
  <Section
    n={5}
    title={
      <>
        Skills, commandes,
        <br />
        hooks, plugins
      </>
    }
    sub="Apprendre à l’agent vos savoir-faire, et lui poser des garde-fous qui ne dépendent pas de sa bonne volonté."
    dur="J2 · 13:30 – 15:30"
    labs={<Tag tone="green" size={19}>Atelier 4 · Skill et hook portables</Tag>}
  >
    <SecItem n={1}>Six façons d’étendre un agent : laquelle pour quel besoin ?</SecItem>
    <SecItem n={2}>Les skills : un savoir-faire chargé seulement quand il sert</SecItem>
    <SecItem n={3}>Commandes : les demandes que vous refaites chaque semaine</SecItem>
    <SecItem n={4}>Hooks : des garde-fous exécutés à coup sûr</SecItem>
    <SecItem n={5}>Plugins et marketplaces, puis l’Atelier 4</SecItem>
  </Section>
);
M5_Divider.transition = BLOOM;

// ─── Quel mécanisme pour quel besoin ? ──────────────────────────────────────
const M5_MECAS: { name: string; icon: IconName; tone: Tone; when: string }[] = [
  { name: 'Instructions', icon: 'note', tone: 'navy', when: 'lues à chaque session' },
  { name: 'Commande', icon: 'terminal', tone: 'blue', when: 'vous la lancez' },
  { name: 'Skill', icon: 'book', tone: 'violet', when: 'chargée si la tâche s’y prête' },
  { name: 'Hook', icon: 'shield', tone: 'coral', when: 'exécuté à chaque événement' },
  { name: 'Sous-agent', icon: 'bot', tone: 'teal', when: 'un contexte à part' },
  { name: 'MCP', icon: 'plug', tone: 'green', when: 'un outil externe' },
];
const M5_SITS: { q: string; a: number; why: string }[] = [
  { q: '« Les montants sont en centimes, jamais en float. »', a: 0, why: 'Une règle courte, vraie partout : AGENTS.md.' },
  { q: '« Notre façon d’ajouter une règle métier : spec, tests, code. »', a: 2, why: 'Un savoir-faire en plusieurs étapes, utile parfois : une skill.' },
  { q: '« Jamais de rm -rf, même si je dis oui par fatigue. »', a: 3, why: 'Doit être garanti, pas demandé : un hook PreToolUse.' },
  { q: '« Préparer la note de version de vendredi. »', a: 1, why: 'Vous la déclenchez, toujours la même : une commande.' },
  { q: '« Lire tout le module de tarification et me résumer. »', a: 4, why: 'Beaucoup de lecture, une conclusion : un sous-agent.' },
  { q: '« Lire le ticket Jira ESC-142. »', a: 5, why: 'Un système externe : un serveur MCP.' },
];

const M5_Choisir: Page = () => {
  const [si, setSi] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const s = M5_SITS[si];
  const next = () => {
    setSi((si + 1) % M5_SITS.length);
    setPick(null);
  };
  return (
    <Frame mod={5} kind="exercice">
      <Title>Six façons d’étendre un agent : laquelle ici ?</Title>
      <Lede>Six besoins d’Escale. Votez dans le Chat, puis cliquez le mécanisme.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: 16 }}>
        {M5_MECAS.map((m, i) => {
          const good = pick !== null && i === s.a;
          const bad = pick === i && i !== s.a;
          return (
            <div
              key={m.name}
              role="button"
              data-osd-interactive
              onClick={() => setPick(i)}
              style={{
                cursor: 'pointer',
                background: good ? T.green.bg : bad ? T.coral.bg : C.card,
                boxShadow: good ? `inset 0 0 0 3px ${STRONG.green}` : bad ? `inset 0 0 0 3px ${STRONG.coral}` : SHADOW,
                borderRadius: 20,
                padding: '18px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
                textAlign: 'center',
                transition: `all 250ms ${EASE}`,
              }}
            >
              <IconTile name={m.icon} tone={m.tone} size={56} solid />
              <span style={{ fontFamily: display, fontWeight: 800, fontSize: 24, color: C.navy }}>{m.name}</span>
              <span style={{ fontSize: 18, color: C.muted, lineHeight: 1.3 }}>{m.when}</span>
            </div>
          );
        })}
      </div>
      <div key={si} className={k('swap')} style={{ position: 'absolute', left: 120, top: 520, width: 1680, background: C.card, borderRadius: 22, boxShadow: SHADOW, padding: '28px 34px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Eyebrow c={C.violet} size={20}>
            Besoin {si + 1} / {M5_SITS.length}
          </Eyebrow>
          <Btn size={20} icon="arrow" onClick={next}>
            Besoin suivant
          </Btn>
        </div>
        <div style={{ marginTop: 14, fontSize: 34, fontWeight: 700, color: C.ink }}>{s.q}</div>
        {pick !== null ? (
          <div className={k('swap')} style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 14, fontSize: 25, color: pick === s.a ? T.green.fg : T.coral.fg }}>
            <Icon name={pick === s.a ? 'checkCircle' : 'x'} size={30} color={pick === s.a ? C.green : C.coral} />
            {pick === s.a ? s.why : `Plutôt : ${M5_MECAS[s.a].name}. ${s.why}`}
          </div>
        ) : null}
      </div>
      <div className={A.fade} style={{ position: 'absolute', left: 120, top: 860, width: 1680, ...dl(500) }}>
        <Callout tone="yellow" icon="bulb" title="La question qui tranche" size={22}>
          Qui déclenche ? Vous (commande), l’agent (skill), l’événement (hook). Et faut-il que ce soit garanti ? Alors ce n’est pas un texte : c’est un hook ou une permission.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Skills : chargement progressif (simulation) ────────────────────────────
type M5Lvl = 1 | 2 | 3;
const M5_SKILLS: { id: string; desc: string; res?: string }[] = [
  { id: 'regle-metier', desc: 'Ajouter une règle métier : spec, tests rouges, code.', res: 'gabarit-spec.md' },
  { id: 'migration-db', desc: 'Écrire une migration SQL réversible.', res: 'exemples/*.sql' },
  { id: 'note-version', desc: 'Rédiger la note de version depuis git log.' },
  { id: 'revue-securite', desc: 'Relire un diff : secrets, injections, dépendances.', res: 'checklist.md' },
  { id: 'e2e-playwright', desc: 'Écrire un test e2e du parcours de réservation.', res: 'helpers.ts' },
];
const M5_REQ: { q: string; lv: M5Lvl[] }[] = [
  { q: 'Explique-moi le dossier apps/', lv: [1, 1, 1, 1, 1] },
  { q: 'Ajoute la règle d’annulation tardive', lv: [3, 1, 1, 1, 1] },
  { q: 'Relis ma PR avant fusion', lv: [1, 1, 1, 3, 1] },
  { q: 'Teste le parcours et prépare la note', lv: [1, 1, 2, 1, 3] },
];
const M5_TOK = (l: M5Lvl) => (l === 1 ? 0.1 : l === 2 ? 1.5 : 2.6);

const M5_Skill: Page = () => {
  const [ri, setRi] = useState(0);
  const req = M5_REQ[ri];
  const tok = req.lv.reduce((a, l) => a + M5_TOK(l), 0);
  const LV: Record<M5Lvl, { t: string; tone: Tone }> = { 1: { t: 'nom + description', tone: 'grey' }, 2: { t: '+ instructions', tone: 'blue' }, 3: { t: '+ fichiers', tone: 'violet' } };
  return (
    <Frame mod={5}>
      <Title>Une skill : un dossier, un SKILL.md, chargé quand il sert</Title>
      <Lede>Le même format dans les trois outils. L’agent lit les descriptions ; le reste n’entre que si la demande le justifie.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 700, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <CodeDark file=".agents/skills/regle-metier/SKILL.md" size={19}>
          <span style={{ color: '#7C86A8' }}>---</span>
          {'\n'}
          <Ck>name</Ck>: regle-metier
          {'\n'}
          <Ck>description</Ck>: Ajouter ou modifier une règle
          {'\n'}
          {'  '}métier d’Escale (réservation, tarif). À utiliser
          {'\n'}
          {'  '}avant d’écrire du code dans packages/domain.
          {'\n'}
          <span style={{ color: '#7C86A8' }}>---</span>
          {'\n'}
          <Cf># Règle métier</Cf>
          {'\n'}1. Spec depuis [gabarit-spec.md](gabarit-spec.md)
          {'\n'}2. Questions ouvertes → à l’humain
          {'\n'}3. Tests rouges, commit, puis code
        </CodeDark>
        <div style={{ display: 'grid', gridTemplateColumns: '150px minmax(0, 1fr)', gap: '8px 14px', fontSize: 19, color: C.soft }}>
          <strong style={{ color: C.blue }}>Copilot</strong>
          <span>
            <PathChip size={17}>.github/skills/</PathChip> ou <PathChip size={17}>.agents/skills/</PathChip>
          </span>
          <strong style={{ color: C.coral }}>Claude Code</strong>
          <span>
            <PathChip size={17}>.claude/skills/</PathChip>
          </span>
          <strong style={{ color: C.green }}>Codex</strong>
          <span>
            <PathChip size={17}>.agents/skills/</PathChip>
          </span>
        </div>
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 870, top: 262, width: 930, boxSizing: 'border-box', background: C.card, borderRadius: 22, boxShadow: SHADOW, padding: '22px 26px', ...dl(200) }}>
        <PanelTitle icon="chat">Votre demande · cliquez</PanelTitle>
        <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
          {M5_REQ.map((r, i) => (
            <Btn key={r.q} size={18} ghost={i !== ri} onClick={() => setRi(i)} style={{ justifyContent: 'flex-start', whiteSpace: 'normal', textAlign: 'left' }}>
              {r.q}
            </Btn>
          ))}
        </div>
        <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {M5_SKILLS.map((s, i) => {
            const lv = req.lv[i];
            const L = LV[lv];
            return (
              <div key={`${ri}-${s.id}`} className={k('swap')} style={{ ...dl(i * 80), display: 'grid', gridTemplateColumns: '210px minmax(0, 1fr) 170px', gap: 12, alignItems: 'center', padding: '10px 14px', borderRadius: 14, background: lv > 1 ? T[L.tone].bg : C.panel, boxShadow: lv > 1 ? `inset 0 0 0 2px ${STRONG[L.tone]}` : 'none' }}>
                <span style={{ fontFamily: mono, fontSize: 18, fontWeight: 700, color: C.ink }}>{s.id}</span>
                <span style={{ fontSize: 17, lineHeight: 1.3, color: C.soft }}>
                  {s.desc}
                  {lv === 3 && s.res ? <strong style={{ color: T.violet.fg }}> + {s.res}</strong> : null}
                </span>
                <Tag tone={L.tone} size={16}>
                  {L.t}
                </Tag>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 14, fontSize: 20, color: C.soft }}>
          Contexte occupé :
          <div style={{ flex: 1, height: 16, borderRadius: 8, background: C.panel, overflow: 'hidden' }}>
            <div style={{ width: `${(tok / 6) * 100}%`, height: '100%', background: G.violet, transition: `width 450ms ${EASE}` }} />
          </div>
          <strong style={{ fontFamily: mono, color: C.ink }}>~{fr(tok, 1)} k tokens</strong>
        </div>
        <div style={{ marginTop: 6, fontSize: 16, color: C.faint }}>Ordres de grandeur illustratifs : cinq skills au repos ≈ 500 tokens.</div>
      </div>
    </Frame>
  );
};

// ─── Écrire une bonne skill ─────────────────────────────────────────────────
const M5_SkillBien: Page = () => (
  <Frame mod={5}>
    <Title>Écrire une skill qui se déclenche, et qui aide</Title>
    <Lede>Une skill qui ne se charge jamais ne sert à rien ; une skill trop longue coûte cher à chaque fois.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 26 }}>
      <div className={A.in} style={{ background: C.card, borderRadius: 22, boxShadow: SHADOW, padding: '24px 28px', borderTop: `7px solid ${C.green}`, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <PanelTitle icon="checkCircle" c={C.green}>
          Ce qui marche
        </PanelTitle>
        <Bullet tone="green" size={22}>
          <strong>La description dit quand</strong> : les mots que vous taperez (« règle métier », « tarif »).
        </Bullet>
        <Bullet tone="green" size={22}>
          <strong>Un corps court</strong>, des étapes numérotées ; le détail dans des fichiers cités.
        </Bullet>
        <Bullet tone="green" size={22}>
          <strong>Un script plutôt que de la prose</strong> pour ce qui doit être exact : <Ic>node scripts/nouvelle-migration.mjs</Ic>.
        </Bullet>
        <Bullet tone="green" size={22}>
          <strong>Un exemple</strong> d’entrée et de sortie attendues.
        </Bullet>
      </div>
      <div className={A.in} style={{ background: C.card, borderRadius: 22, boxShadow: SHADOW, padding: '24px 28px', borderTop: `7px solid ${C.coral}`, display: 'flex', flexDirection: 'column', gap: 14, ...dl(150) }}>
        <PanelTitle icon="alert" c={C.coral}>
          Ce qui rate
        </PanelTitle>
        <Bullet tone="coral" size={22}>
          « Aide pour le code » : description vague, chargée partout ou nulle part.
        </Bullet>
        <Bullet tone="coral" size={22}>
          Recopier AGENTS.md dans chaque skill : la règle générale est déjà là.
        </Bullet>
        <Bullet tone="coral" size={22}>
          Une skill fourre-tout de 800 lignes : découpez par tâche.
        </Bullet>
        <Bullet tone="coral" size={22}>
          L’installer sans la lire : une skill peut lancer des scripts (M8).
        </Bullet>
      </div>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 800, width: 1680, ...dl(400) }}>
      <Callout tone="violet" icon="flask" title="Tester une skill" size={22}>
        Session neuve, une demande formulée comme un collègue l’écrirait. La skill s’est-elle chargée ? L’agent a-t-il suivi les étapes ? Sinon, réécrivez la description.
      </Callout>
    </div>
  </Frame>
);

// ─── Commandes ──────────────────────────────────────────────────────────────
const M5_Commandes: Page = () => (
  <Frame mod={5}>
    <Title>Commandes : les demandes de chaque semaine</Title>
    <Lede>Un fichier Markdown, un nom, une barre oblique. Vous déclenchez ; l’agent exécute toujours la même demande.</Lede>
    <CodeDark file=".claude/commands/note-version.md" size={20} cls={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 820 }}>
      <span style={{ color: '#7C86A8' }}>---</span>
      {'\n'}
      <Ck>description</Ck>: Note de version depuis un tag
      {'\n'}
      <span style={{ color: '#7C86A8' }}>---</span>
      {'\n'}
      Lis git log depuis le tag <Cn>$ARGUMENTS</Cn>.{'\n'}
      Regroupe : nouveautés, corrections, technique.{'\n'}
      Une ligne par changement, pour des clients.{'\n'}
      Écris dans docs/notes/, ne commite pas.
    </CodeDark>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 600, width: 820, ...dl(200) }}>
      <CodeDark file="Dans l’agent" size={22}>
        <Cf>/note-version</Cf> v1.4.0
      </CodeDark>
    </div>
    <div style={{ position: 'absolute', left: 1000, top: 262, width: 800, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Row2 icon="code" tone="blue" title="Copilot · prompt files" d={150}>
        <PathChip size={18}>.github/prompts/note-version.prompt.md</PathChip> → <Ic>/note-version</Ic>
      </Row2>
      <Row2 icon="terminal" tone="coral" title="Claude Code · commandes" d={250}>
        <PathChip size={18}>.claude/commands/</PathChip> ; une skill s’appelle aussi par <Ic>/nom</Ic>
      </Row2>
      <Row2 icon="bot" tone="green" title="Codex · skills appelées à la main" d={350}>
        mentionner la skill par son nom (<Ic>$note-version</Ic>) ou la choisir dans la liste
      </Row2>
      <Callout tone="yellow" icon="bulb" title="Commande ou skill ?" size={21} cls={A.right} style={dl(500)}>
        Les outils convergent : une skill peut se lancer à la main. Écrivez une skill si l’agent doit aussi pouvoir la choisir seul.
      </Callout>
    </div>
  </Frame>
);

// ─── Hooks : cycle de vie (simulation) ──────────────────────────────────────
const M5_EVENTS = ['SessionStart', 'UserPromptSubmit', 'PreToolUse', 'PostToolUse', 'Stop'];
const M5_RUN: { ev: number; act: string; ok: string; blocked?: string; tone: Tone }[] = [
  { ev: 0, act: 'Session ouverte', ok: 'hook : injecte la branche et le dernier commit dans le contexte', tone: 'navy' },
  { ev: 1, act: '« Nettoie le build et ajoute le tarif heures creuses »', ok: 'hook : rien à signaler, la demande passe', tone: 'blue' },
  { ev: 2, act: 'Bash · npm test', ok: 'autorisé', tone: 'green' },
  { ev: 2, act: 'Bash · rm -rf apps/web/dist ../', ok: 'exécuté… le dossier parent est effacé', blocked: 'bloqué (exit 2) : « rm -rf interdit, utilise npm run clean »', tone: 'coral' },
  { ev: 2, act: 'Edit · tests/acceptance/tarifs.test.ts', ok: 'le test d’acceptation est modifié', blocked: 'bloqué : « les tests d’acceptation sont le contrat »', tone: 'coral' },
  { ev: 3, act: 'Edit · packages/domain/tarifs.ts', ok: 'hook : prettier + lint du fichier modifié', tone: 'violet' },
  { ev: 4, act: 'L’agent annonce : « terminé ! »', ok: 'fin de session, tests non lancés', blocked: 'hook : npm test rouge → « pas fini : 2 tests échouent »', tone: 'teal' },
];

const M5_Hooks: Page = () => {
  const [on, setOn] = useState(true);
  const [step, setStep] = useState(0);
  const cur = M5_RUN[Math.min(step, M5_RUN.length - 1)];
  return (
    <Frame mod={5}>
      <Title>Hooks : du code exécuté à chaque événement, à coup sûr</Title>
      <Lede>Une instruction est souvent suivie. Un hook l’est toujours : c’est un script, pas une demande. Déroulez la session.</Lede>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 14 }}>
        {M5_EVENTS.map((e, i) => {
          const act = step > 0 && cur.ev === i;
          return (
            <div key={e} style={{ textAlign: 'center', padding: '14px 10px', borderRadius: 16, fontFamily: mono, fontSize: 20, fontWeight: 700, background: act ? G.navy : C.card, color: act ? '#fff' : C.navy, boxShadow: SHADOW_SM, transition: `all 250ms ${EASE}` }}>
              {e}
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 120, top: 360, width: 1140, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {M5_RUN.slice(0, step).map((r, i) => {
          const blocked = on && r.blocked;
          const danger = !on && r.blocked;
          return (
            <div key={i} className={k('swap')} style={{ display: 'grid', gridTemplateColumns: '220px minmax(0, 1fr)', gap: 14, alignItems: 'center', padding: '10px 16px', borderRadius: 14, background: blocked ? T.green.bg : danger ? T.coral.bg : C.card, boxShadow: SHADOW_SM }}>
              <span style={{ fontFamily: mono, fontSize: 16, color: C.muted }}>{M5_EVENTS[r.ev]}</span>
              <div>
                <div style={{ fontFamily: mono, fontSize: 19, color: C.ink }}>{r.act}</div>
                <div style={{ fontSize: 18, color: blocked ? T.green.fg : danger ? T.coral.fg : C.soft, fontWeight: blocked || danger ? 700 : 400 }}>{blocked ? r.blocked : r.ok}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1310, top: 360, width: 490, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Toggle on={on} onChange={(v) => setOn(v)} label="Hooks de garde actifs" tone="green" size={22} />
          <div style={{ display: 'flex', gap: 10 }}>
            <Btn size={20} icon="play" disabled={step >= M5_RUN.length} onClick={() => setStep(step + 1)}>
              Étape suivante
            </Btn>
            <Btn size={20} icon="reset" ghost onClick={() => setStep(0)}>
              Rejouer
            </Btn>
          </div>
          <div style={{ fontSize: 18, color: C.muted }}>
            {step} / {M5_RUN.length} actions
          </div>
        </div>
        <Callout tone="yellow" icon="bulb" title="Comment un hook bloque" size={20}>
          Le script reçoit l’action en JSON sur l’entrée standard. Il refuse (code de sortie 2, ou une décision « deny ») et son message est renvoyé à l’agent, qui s’adapte.
        </Callout>
      </div>
    </Frame>
  );
};

// ─── Hook : le code, dans les trois outils ──────────────────────────────────
const M5_HookCode: Page = () => (
  <Frame mod={5}>
    <Title>Un hook de garde : un script, trois déclarations</Title>
    <Lede>Le script se partage ; seule la déclaration change d’un outil à l’autre. Formats du 28 nov. 2026, à revérifier.</Lede>
    <CodeDark file="scripts/garde.mjs" size={18} cls={A.in} style={{ position: 'absolute', left: 120, top: 262, width: 820 }}>
      <Ck>const</Ck> e = JSON.<Cf>parse</Cf>(<Ck>await</Ck> <Cf>lireStdin</Cf>());{'\n'}
      <Ck>const</Ck> cmd = e.tool_input?.command ?? <Cs>''</Cs>;{'\n'}
      <Ck>const</Ck> fichier = e.tool_input?.file_path ?? <Cs>''</Cs>;{'\n'}
      {'\n'}
      <Ck>if</Ck> (<Cs>/\brm\s+-rf\b/</Cs>.<Cf>test</Cf>(cmd)) <Cf>refuser</Cf>({'\n'}
      {'  '}
      <Cs>'rm -rf interdit : utilise npm run clean'</Cs>);{'\n'}
      <Ck>if</Ck> (fichier.<Cf>includes</Cf>(<Cs>'tests/acceptance/'</Cs>)) <Cf>refuser</Cf>({'\n'}
      {'  '}
      <Cs>'Tests d’acceptation = contrat : corrige le code'</Cs>);{'\n'}
      {'\n'}
      <Ck>function</Ck> <Cf>refuser</Cf>(msg) {'{'}
      {'\n'}
      {'  '}console.<Cf>error</Cf>(msg); process.<Cf>exit</Cf>(<Cn>2</Cn>);{'\n'}
      {'}'}
    </CodeDark>
    <div className={A.right} style={{ position: 'absolute', left: 1000, top: 262, width: 800, ...dl(200) }}>
      <LangTabs initial="Claude Code">
        <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
          <LangBtn lang="Claude Code" tone="coral" />
          <LangBtn lang="Copilot" tone="blue" />
          <LangBtn lang="Codex" tone="green" />
        </div>
        <LangPane lang="Claude Code">
          <CodeDark file=".claude/settings.json" size={18}>
            {'"hooks": {\n  "PreToolUse": [{\n    "matcher": "Bash|Edit|Write",\n    "hooks": [{ "type": "command",\n      "command": "node scripts/garde.mjs" }]\n  }]\n}'}
          </CodeDark>
          <div style={{ marginTop: 12, fontSize: 19, color: C.soft }}>Code de sortie 2 : action bloquée, message renvoyé à Claude.</div>
        </LangPane>
        <LangPane lang="Copilot">
          <CodeDark file=".github/hooks/garde.json" size={18}>
            {'{ "version": 1,\n  "hooks": { "preToolUse": [{\n    "type": "command",\n    "bash": "node scripts/garde.mjs"\n  }] } }'}
          </CodeDark>
          <div style={{ marginTop: 12, fontSize: 19, color: C.soft }}>Agent de Copilot CLI et agent cloud ; refus par une décision « deny » en JSON. Le script s’adapte en quelques lignes.</div>
        </LangPane>
        <LangPane lang="Codex">
          <CodeDark file=".codex/hooks.json" size={18}>
            {'{ "hooks": { "PreToolUse": [{\n    "matcher": "Bash",\n    "hooks": [{ "type": "command",\n      "command": "node scripts/garde.mjs" }]\n  }] } }'}
          </CodeDark>
          <div style={{ marginTop: 12, fontSize: 19, color: C.soft }}>En bêta, à activer dans la configuration. Vérifiez les événements couverts par votre version.</div>
        </LangPane>
      </LangTabs>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 860, width: 1680, ...dl(450) }}>
      <Callout tone="coral" icon="shield" title="Un hook exécute du code sur votre poste" size={21}>
        Avec vos droits, à chaque action. Ceux d’un plugin téléchargé aussi : on les lit avant d’installer.
      </Callout>
    </div>
  </Frame>
);

// ─── Plugins et marketplaces ────────────────────────────────────────────────
const M5PlugPart = ({ icon, tone, name, d }: { icon: IconName; tone: Tone; name: string; d: number }) => (
  <div className={A.pop} style={{ display: 'flex', alignItems: 'center', gap: 12, background: T[tone].bg, borderRadius: 14, padding: '12px 16px', boxShadow: `inset 0 0 0 2px ${T[tone].bd}`, ...dl(d) }}>
    <Icon name={icon} size={26} color={STRONG[tone]} />
    <span style={{ fontSize: 22, fontWeight: 700, color: T[tone].fg }}>{name}</span>
  </div>
);

const M5_Plugins: Page = () => (
  <Frame mod={5} kind="actu">
    <Title>Plugins : tout ça, empaqueté et partagé</Title>
    <Lede>Un plugin regroupe skills, commandes, sous-agents, hooks et MCP ; une marketplace en liste plusieurs.</Lede>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 270, width: 640, background: C.card, borderRadius: 24, boxShadow: SHADOW, padding: '24px 26px', borderTop: `8px solid ${C.violet}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <IconTile name="puzzle" tone="violet" size={56} solid />
        <span style={{ fontFamily: mono, fontWeight: 700, fontSize: 26, color: C.navy }}>escale-qualite</span>
      </div>
      <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
        <M5PlugPart icon="book" tone="violet" name="2 skills" d={200} />
        <M5PlugPart icon="terminal" tone="blue" name="3 commandes" d={280} />
        <M5PlugPart icon="bot" tone="teal" name="1 relecteur" d={360} />
        <M5PlugPart icon="shield" tone="coral" name="1 hook de garde" d={440} />
        <M5PlugPart icon="plug" tone="green" name="1 serveur MCP" d={520} />
        <M5PlugPart icon="doc" tone="grey" name="manifeste" d={600} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: 820, top: 270, width: 980, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Row2 icon="terminal" tone="coral" title="Claude Code" d={200}>
        <Ic>/plugin marketplace add org/depot</Ic> puis <Ic>/plugin install nom@marketplace</Ic>
      </Row2>
      <Row2 icon="code" tone="blue" title="Copilot" d={300}>
        plugins et marketplaces dans Copilot CLI et VS Code ; <Ic>github/awesome-copilot</Ic> en est une
      </Row2>
      <Row2 icon="bot" tone="green" title="Codex" d={400}>
        plugins installables ; skills et serveurs MCP au même format que les autres
      </Row2>
      <Callout tone="violet" icon="layers" title="Un format qui converge" size={21} cls={A.right} style={dl(550)}>
        SKILL.md, AGENTS.md et MCP sont communs ; les manifestes de plugin se rapprochent (Agent Plugins 1.0, août 2026). Vérifiez la compatibilité dans le README.
      </Callout>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 120, top: 860, width: 1680, ...dl(650) }}>
      <Callout tone="yellow" icon="bulb" title="Pour une équipe" size={21}>
        Une marketplace interne dans un dépôt de l’entreprise : chacun installe la même boîte à outils, versionnée et relue.
      </Callout>
    </div>
  </Frame>
);

// ─── Atelier 4 ──────────────────────────────────────────────────────────────
const M5_Lab: Page = () => (
  <LabPage
    mod={5}
    n="4"
    title="Une skill et un hook, portables entre outils"
    defi="skill"
    who="Individuel · 50 min"
    objective={
      <>
        Transformer la méthode de ce matin en <strong>skill regle-metier</strong>, et protéger le contrat par un <strong>hook de garde</strong>. Le tout lu par votre outil, et prêt pour les deux autres.
      </>
    }
    where={
      <>
        <PathChip size={19}>.agents/skills/regle-metier/</PathChip>
        <br />
        <PathChip size={19}>scripts/garde.mjs</PathChip> + déclaration du hook
        <br />
        JOURNAL.md : la skill s’est-elle chargée ?
      </>
    }
    minutes={50}
    crit={
      <>
        <CheckItem id="l4a" size={21}>npm run test:atelier4 vert</CheckItem>
        <CheckItem id="l4b" size={21}>La skill se charge sans être nommée</CheckItem>
        <CheckItem id="l4c" size={21}>rm -rf et tests/acceptance refusés</CheckItem>
      </>
    }
    suivi="Points d’étape à 15 min (SKILL.md écrit ?), 30 min (skill testée ?), 45 min (hook testé ?)."
  >
    <WStep n={1}>
      <strong>Skill</strong> · SKILL.md (nom, description qui dit quand) + <Ic>gabarit-spec.md</Ic> ; Claude : lien <Ic>.claude/skills</Ic>.
    </WStep>
    <WStep n={2}>
      <strong>Test</strong> · Session neuve : <Pr>ajoute le tarif heures creuses</Pr>. Chargée ? Étapes suivies ?
    </WStep>
    <WStep n={3}>
      <strong>Hook</strong> · Complétez <Ic>scripts/garde.mjs</Ic>, déclarez-le pour votre outil (page précédente).
    </WStep>
    <WStep n={4}>
      <strong>Preuve</strong> · <Ic>npm run test:atelier4</Ic> rejoue des actions piégées contre votre script.
    </WStep>
  </LabPage>
);

// ─── QCM ────────────────────────────────────────────────────────────────────
const M5_Qcm: Page = () => (
  <Frame mod={5} kind="qcm">
    <Title>QCM · Module 5 en quatre questions</Title>
    <QuizSeries y={200}>
      <QuizQ q="Votre skill ne se charge jamais. La cause la plus probable ?" explain="L’agent ne lit que le nom et la description pour décider. Une description vague, sans les mots de la tâche, ne déclenche rien.">
        <QOpt ok>La description ne dit pas quand l’utiliser</QOpt>
        <QOpt>Le corps est trop court</QOpt>
        <QOpt>Il faut redémarrer l’ordinateur</QOpt>
      </QuizQ>
      <QuizQ q="« Jamais de modification de tests/acceptance. » Quel mécanisme garantit la règle ?" explain="Un hook PreToolUse (ou une permission deny) s’exécute à chaque action : il ne dépend pas de la bonne volonté du modèle.">
        <QOpt>Une skill</QOpt>
        <QOpt ok>Un hook PreToolUse</QOpt>
        <QOpt>Une ligne dans AGENTS.md</QOpt>
      </QuizQ>
      <QuizQ q="Un hook refuse une action. Que se passe-t-il ensuite ?" explain="L’action n’a pas lieu, le message du script revient à l’agent, qui s’adapte : autre commande, autre approche, ou question à l’humain.">
        <QOpt>La session s’arrête</QOpt>
        <QOpt>L’action a lieu quand même, avec un avertissement</QOpt>
        <QOpt ok>Le message revient à l’agent, qui change d’approche</QOpt>
      </QuizQ>
      <QuizQ q="Quel dossier de skills lisent Copilot et Codex ?" explain=".agents/skills/ est lu par les deux ; Claude Code lit .claude/skills/, qu’un lien symbolique peut faire pointer au même endroit.">
        <QOpt ok>.agents/skills/</QOpt>
        <QOpt>.vscode/skills/</QOpt>
        <QOpt>node_modules/skills/</QOpt>
      </QuizQ>
    </QuizSeries>
  </Frame>
);

const M5_Pause: Page = () => <BreakPage mod={5} title="Pause" back="Reprise dans 15 minutes : MCP, brancher des outils à l’agent." minutes={15} />;

// @@PAGES-BEGIN
export const __pages = [M5_Divider, M5_Choisir, M5_Skill, M5_SkillBien, M5_Commandes, M5_Hooks, M5_HookCode, M5_Plugins, M5_Lab, M5_Qcm, M5_Pause];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 5 · 13:30

OBJECTIF — Annoncer le module : étendre l’agent avec vos savoir-faire et vos garde-fous.

DIRE — « Module 5. Ce matin, vous avez appliqué une méthode : spec, tests, code. Vous n’avez pas envie de la réexpliquer à chaque session. Cet après-midi, on l’apprend à l’agent, avec une skill. Et la règle “on ne touche pas aux tests d’acceptation”, on ne la demande plus : on la garantit, avec un hook. »

TRANSITION — « D’abord, la carte des mécanismes. »`,
  `⏱ 8 min · SIX MÉCANISMES (exercice interactif)

OBJECTIF — Savoir choisir entre instructions, commande, skill, hook, sous-agent et MCP.

DIRE — « Six mécanismes. Je lis un besoin d’Escale, vous votez dans le Chat, je clique. »

ANIMATION — Pour chaque besoin : lire, attendre les votes 15 secondes, cliquer la réponse majoritaire, commenter. Bouton « Besoin suivant ». Le besoin 3 (rm -rf) est le plus important.

DIRE (fin) — « La question qui tranche : qui déclenche ? Vous, l’agent, ou l’événement. Et faut-il que ce soit garanti ? Alors ce n’est pas un texte. »

TRANSITION — « Les skills, en détail. »`,
  `⏱ 10 min · SKILLS ET CHARGEMENT PROGRESSIF (simulation)

OBJECTIF — Comprendre le format SKILL.md et le chargement en trois niveaux.

DIRE — « Une skill : un dossier, un SKILL.md avec un nom et une description, et des fichiers à côté. Le format est le même dans les trois outils ; seul le dossier change. »

ANIMATION — Cliquer les quatre demandes dans l’ordre. Demande 1 : aucune skill ne se charge, seules les descriptions occupent le contexte. Demande 2 : regle-metier se charge entièrement, avec son gabarit. Demande 4 : deux skills, à deux niveaux différents.

DIRE (fin) — « C’est ce qui rend les skills économiques : vous pouvez en avoir trente, seules les descriptions sont lues tant qu’elles ne servent pas. Et c’est pour ça que la description fait tout. »

ATTENTION — Les nombres de tokens sont des ordres de grandeur pédagogiques.

TRANSITION — « Comment écrire une skill qui se déclenche. »`,
  `⏱ 6 min · ÉCRIRE UNE BONNE SKILL

OBJECTIF — Donner les règles d’écriture d’une skill et ses anti-modèles.

DIRE — « À gauche, ce qui marche : une description qui dit quand, avec les mots que vous taperez ; un corps court ; un script pour ce qui doit être exact ; un exemple. À droite, ce qui rate. Le dernier point compte : une skill peut lancer des scripts. On y revient demain au M8. »

DIRE (encadré) — « Et on teste une skill comme du code : session neuve, demande naturelle, on regarde si elle s’est chargée. »

TRANSITION — « Les commandes, pour ce que vous déclenchez vous-même. »`,
  `⏱ 6 min · COMMANDES

OBJECTIF — Montrer les commandes et leur équivalent dans chaque outil.

DIRE — « Une commande, c’est une demande que vous refaites souvent, rangée dans un fichier. $ARGUMENTS reçoit ce que vous tapez après le nom. Copilot appelle ça des prompt files ; Claude Code des commandes ; dans Codex, on appelle une skill à la main. »

DIRE (encadré) — « Les outils convergent : une skill peut se lancer à la main. Le critère : si l’agent doit pouvoir la choisir seul, c’est une skill. »

TRANSITION — « Les hooks : la partie qui ne se négocie pas. »`,
  `⏱ 10 min · HOOKS : CYCLE DE VIE (simulation)

OBJECTIF — Comprendre les événements d’une session et ce qu’un hook peut bloquer.

DIRE — « En haut, les événements d’une session. Un hook, c’est un script branché sur un événement. Déroulons une session, hooks actifs. »

ANIMATION — Cliquer « Étape suivante » sept fois en commentant. Au rm -rf : « bloqué, et le message dit quoi faire à la place ». Au Stop : « l’agent dit terminé, le hook lance les tests, ils sont rouges : il continue ». Puis désactiver les hooks, « Rejouer », et redérouler jusqu’au rm -rf : le dossier parent est effacé.

DIRE (fin) — « Un hook ne se fatigue pas et ne se laisse pas convaincre. Ce qui doit être garanti va dans un hook ou une permission. »

TRANSITION — « À quoi ça ressemble en vrai. »`,
  `⏱ 7 min · HOOK DE GARDE : LE CODE

OBJECTIF — Montrer un script de garde partageable et sa déclaration dans chaque outil.

DIRE — « Le script lit l’action en JSON, et refuse deux choses : rm -rf et l’écriture dans tests/acceptance. Code de sortie 2, message sur la sortie d’erreur. »

ANIMATION — Cliquer les trois onglets. Claude Code : settings.json, matcher. Copilot : un fichier dans .github/hooks, refus par une décision deny en JSON. Codex : en bêta.

ATTENTION — Formats relevés le 28 nov. 2026 et qui évoluent vite : vérifier la documentation de chaque outil la veille de la session.

DIRE (encadré) — « Un hook exécute du code avec vos droits. Ceux d’un plugin téléchargé aussi. »

TRANSITION — « Justement, les plugins. »`,
  `⏱ 6 min · PLUGINS ET MARKETPLACES

OBJECTIF — Situer les plugins comme paquets de tout ce qu’on vient de voir.

DIRE — « Un plugin, c’est une boîte : skills, commandes, sous-agents, hooks, serveurs MCP, et un manifeste. Une marketplace, c’est un dépôt qui en liste plusieurs. Les trois outils en ont ; les formats se rapprochent, mais on vérifie la compatibilité dans le README. »

DIRE (encadré) — « Pour une équipe : une marketplace interne, versionnée, relue. Tout le monde a la même boîte à outils. »

TRANSITION — « Votre Atelier 4. »`,
  `⏱ 50 min · ATELIER 4 (individuel)

OBJECTIF — Écrire une skill qui se déclenche et un hook de garde testé.

DIRE — « Atelier 4, 50 minutes. Vous transformez la méthode de ce matin en skill regle-metier, et vous écrivez le hook de garde. Le test de l’atelier rejoue des actions piégées contre votre script. »

ANIMATION — Lancer le minuteur. Points d’étape à 15, 30, 45 minutes dans le Chat.

ATTENTION — Sous Windows, le lien symbolique .claude/skills demande le mode développeur : à défaut, copier le dossier. Codex : si les hooks ne sont pas activés, le test de l’atelier valide quand même le script.

TRANSITION — « QCM, puis pause. »`,
  `⏱ 5 min · QCM MODULE 5 (réponses dans le Chat)

DIRE — « Quatre questions. Répondez dans le Chat. »

ANIMATION — 20 secondes par question, révéler, faire expliquer par un volontaire.`,
  `⏱ 15 min · PAUSE

DIRE — « Quinze minutes de pause. Au retour : MCP, pour que l’agent teste lui-même l’interface d’Escale. »`,
];
// @@NOTES-END
