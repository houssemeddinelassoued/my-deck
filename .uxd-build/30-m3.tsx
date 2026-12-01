// ═══ Module 3 · Outils de design (13:30–14:45) ══════════════════════════════

const M3_Section: Page = () => (
  <Section n={3} title="Outils de design" sub="Figma, Sketch, Adobe XD : où en sont-ils ? Puis prise en main de Figma, avec des concepts que vous connaissez déjà." dur="1 h 15">
    <SecItem n={1}>Panorama : Figma, Sketch, Adobe XD… et Penpot</SecItem>
    <SecItem n={2}>L’interface de Figma</SecItem>
    <SecItem n={3}>Frames, auto layout, composants, variables</SecItem>
    <SecItem n={4}>Prise en main guidée</SecItem>
  </Section>
);

// ─── Landscape ──────────────────────────────────────────────────────────────
const ToolCard = ({ app, status, tone, d, children }: { app: AppId; status: string; tone: Tone; d: number; children: ReactNode }) => (
  <div className={A.in} style={{ boxSizing: 'border-box', height: 560, background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${STRONG[tone]}`, padding: '30px 28px', display: 'flex', flexDirection: 'column', ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <AppTile id={app} size={64} />
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 32, color: C.ink }}>{APPS[app].name}</div>
    </div>
    <Tag tone={tone} size={19} style={{ marginTop: 18, alignSelf: 'flex-start' }}>
      {status}
    </Tag>
    <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 21, lineHeight: 1.4, color: C.soft }}>{children}</div>
  </div>
);

const M3_Landscape: Page = () => (
  <Frame mod={3}>
    <Title>Panorama des outils de design d’interface</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
      <ToolCard app="figma" status="La référence du marché" tone="green" d={100}>
        <Bullet size={21} tone="green">Navigateur et appli Windows / macOS</Bullet>
        <Bullet size={21} tone="green">Collaboration en temps réel</Bullet>
        <Bullet size={21} tone="green">Prototypage, variables, Dev Mode</Bullet>
        <Bullet size={21} tone="green">Offre gratuite « Starter »</Bullet>
      </ToolCard>
      <ToolCard app="sketch" status="macOS uniquement" tone="yellow" d={220}>
        <Bullet size={21} tone="yellow">Appli native Mac, rapide, hors ligne</Bullet>
        <Bullet size={21} tone="yellow">Abonnement, ou licence Mac seule (environ 120 $ par poste)</Bullet>
        <Bullet size={21} tone="yellow">Espace web pour partager et inspecter</Bullet>
      </ToolCard>
      <ToolCard app="xd" status="En maintenance depuis 2023" tone="coral" d={340}>
        <Bullet size={21} tone="coral">Plus de nouvelles fonctions : correctifs et sécurité seulement</Bullet>
        <Bullet size={21} tone="coral">Plus vendu seul</Bullet>
        <Bullet size={21} tone="coral">À éviter pour un nouveau projet ; savoir lire un fichier existant</Bullet>
      </ToolCard>
      <ToolCard app="penpot" status="Alternative open source" tone="teal" d={460}>
        <Bullet size={21} tone="teal">Navigateur, gratuit, auto-hébergeable</Bullet>
        <Bullet size={21} tone="teal">Mise en page Flex et Grid, comme en CSS</Bullet>
        <Bullet size={21} tone="teal">Inspection du code incluse</Bullet>
      </ToolCard>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 816, ...dl(700) }}>
      Statuts et offres vérifiés en novembre 2026 : revérifiez avant chaque session.
    </Verified>
    <Callout cls={A.fade} title="Le programme cite Figma, Sketch et XD" tone="blue" icon="bulb" size={22} style={{ position: 'absolute', left: 120, top: 860, width: 1680, padding: '12px 24px', ...dl(800) }}>
      Les concepts sont les mêmes partout (frames, composants, prototypage) : ce que vous apprenez dans Figma se transpose.
    </Callout>
  </Frame>
);

// ─── Comparison ─────────────────────────────────────────────────────────────
const Ok = () => <Icon name="check" size={24} color={C.green} sw={3} />;
const M3_Compare: Page = () => (
  <Frame mod={3} beats={6}>
    <Title>Comparatif pour une équipe de développement</Title>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 220, width: 1680, ...dl(100) }}
      cols="300px 1fr 1fr 1fr 1fr"
      size={21}
      hi={1}
      head={['', 'Figma', 'Sketch', 'Adobe XD', 'Penpot']}
      rows={[
        ['Plateforme', 'Navigateur, Windows, macOS', 'macOS (+ web pour consulter)', 'Windows, macOS', 'Navigateur'],
        ['Temps réel à plusieurs', <Ok key="a" />, 'Oui, sur abonnement', 'Limité', <Ok key="b" />],
        ['Prototypage', 'Avancé : variables, conditions', 'Liens, transitions', 'Liens, auto-animate', 'Liens, transitions'],
        ['Passage au code', 'Dev Mode (payant), inspection', 'Inspection web', 'Partage pour les devs', 'Inspection CSS incluse'],
        ['Coût', 'Gratuit (Starter) puis par poste', 'Abonnement ou licence Mac', 'Plus vendu seul', 'Gratuit, open source'],
        ['Statut 2026', <span key="c" style={{ color: T.green.fg, fontWeight: 700 }}>Actif, très diffusé</span>, <span key="d" style={{ color: T.green.fg, fontWeight: 700 }}>Actif</span>, <span key="e" style={{ color: T.coral.fg, fontWeight: 700 }}>Maintenance</span>, <span key="f" style={{ color: T.green.fg, fontWeight: 700 }}>Actif</span>],
      ]}
    />
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 930, ...dl(500) }} />
  </Frame>
);

// ─── Why Figma here ─────────────────────────────────────────────────────────
const M3_WhyFigma: Page = () => (
  <Frame mod={3}>
    <Title>Pourquoi Figma pour ces deux jours</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 820, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <SynthRow n={1} tone="green" d={100}>
        Fonctionne sur <strong>tous les postes</strong>, dans le navigateur, sans installation.
      </SynthRow>
      <SynthRow n={2} tone="green" d={220}>
        C’est l’outil que vous croiserez le plus en entreprise, côté design <strong>et</strong> côté dev.
      </SynthRow>
      <SynthRow n={3} tone="green" d={340}>
        Ses concepts se lisent comme du code : <strong>flexbox, composants, tokens</strong>.
      </SynthRow>
      <SynthRow n={4} tone="green" d={460}>
        L’offre gratuite suffit pour nos ateliers.
      </SynthRow>
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1020, top: 230, width: 780, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '28px 34px', ...dl(300) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <AppTile id="figma" size={56} />
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 30, color: C.ink }}>L’offre Starter (gratuite)</div>
      </div>
      <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {[
          ['check', 'Brouillons personnels illimités', true],
          ['check', 'Prototypage interactif, mode présentation, appli mobile', true],
          ['check', 'Composants, auto layout, variables', true],
          ['check', '3 fichiers de design partagés en équipe', true],
          ['x', 'Pas de Dev Mode ni de bibliothèques d’équipe', false],
          ['x', 'Historique limité à 30 jours, crédits IA limités', false],
        ].map(([ic, t, ok]) => (
          <div key={t as string} style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, color: C.ink }}>
            <span style={{ width: 34, height: 34, borderRadius: 99, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', background: ok ? T.green.bg : T.coral.bg }}>
              <Icon name={ic as IconName} size={20} sw={3} color={ok ? T.green.fg : T.coral.fg} />
            </span>
            {t as string}
          </div>
        ))}
      </div>
      <Verified style={{ marginTop: 22 }} />
    </div>
    <Callout cls={A.in} title="Pour les ateliers" tone="yellow" size={23} style={{ position: 'absolute', left: 120, top: 830, width: 1680, ...dl(600) }}>
      Travaillez dans vos <strong>brouillons</strong> : ils ne comptent pas dans la limite des 3 fichiers partagés.
    </Callout>
  </Frame>
);

// ─── Figma interface (UI3) ──────────────────────────────────────────────────
const FgLayer = ({ name, ind = 0, on = false, icon = 'frame' as IconName }: { name: string; ind?: number; on?: boolean; icon?: IconName }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: `5px 10px 5px ${12 + ind * 18}px`, borderRadius: 6, background: on ? '#E5F4FF' : 'transparent', fontSize: 16, color: '#333' }}>
    <Icon name={icon} size={15} color="#888" /> {name}
  </div>
);
const FgProp = ({ l, v }: { l: string; v: string }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, color: '#333', padding: '4px 0' }}>
    <span style={{ color: '#888' }}>{l}</span>
    <span style={{ fontFamily: mono }}>{v}</span>
  </div>
);

const FG_S = 0.62;

const M3_Interface: Page = () => (
  <Frame mod={3} kind="demo">
    <Title>L’interface de Figma, en cinq zones</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 232, width: 1680 * FG_S, height: 730 * FG_S, ...dl(100) }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1680, height: 730, transform: `scale(${FG_S})`, transformOrigin: 'top left', borderRadius: 16, overflow: 'hidden', boxShadow: SHADOW, background: '#F5F5F5', fontFamily: body }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 290, background: '#fff', borderRight: '1px solid #E6E6E6', padding: 14, boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <AppTile id="figma" size={30} />
          <span style={{ fontWeight: 700, fontSize: 17, color: '#222' }}>Bouquin · Claire</span>
        </div>
        <div style={{ marginTop: 18, fontSize: 13, fontWeight: 700, color: '#888', letterSpacing: 1 }}>PAGES</div>
        <FgLayer name="Atelier 1 · Wireframes" on icon="doc" />
        <FgLayer name="Prototype v1" icon="doc" />
        <div style={{ marginTop: 16, fontSize: 13, fontWeight: 700, color: '#888', letterSpacing: 1 }}>CALQUES</div>
        <FgLayer name="Accueil" on />
        <FgLayer name="Barre d’onglets" ind={1} icon="layout" />
        <FgLayer name="Carte Mes prêts" ind={1} icon="layout" />
        <FgLayer name="Recherche" ind={1} icon="search" />
        <FgLayer name="Résultats" />
        <FgLayer name="Fiche du livre" />
        <FgLayer name="Confirmation" />
      </div>
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 320, background: '#fff', borderLeft: '1px solid #E6E6E6', padding: 14, boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <span style={{ width: 34, height: 34, borderRadius: 8, background: '#F0F0F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="play" size={16} color="#333" />
          </span>
          <span style={{ padding: '7px 16px', borderRadius: 8, background: '#0D99FF', color: '#fff', fontSize: 15, fontWeight: 600 }}>Partager</span>
        </div>
        <div style={{ marginTop: 16, display: 'flex', gap: 18, fontSize: 16, fontWeight: 700, borderBottom: '1px solid #EEE', paddingBottom: 8 }}>
          <span style={{ color: '#222' }}>Design</span>
          <span style={{ color: '#999' }}>Prototype</span>
        </div>
        <div style={{ marginTop: 12, fontSize: 13, fontWeight: 700, color: '#888' }}>FRAME</div>
        <FgProp l="L" v="360" />
        <FgProp l="H" v="760" />
        <div style={{ marginTop: 12, fontSize: 13, fontWeight: 700, color: '#888' }}>AUTO LAYOUT</div>
        <FgProp l="Direction" v="↓ verticale" />
        <FgProp l="Espacement" v="16" />
        <FgProp l="Marges" v="20" />
        <div style={{ marginTop: 12, fontSize: 13, fontWeight: 700, color: '#888' }}>REMPLISSAGE</div>
        <FgProp l="Fond" v="#FFFFFF" />
      </div>
      <div style={{ position: 'absolute', left: 520, top: 50, fontSize: 15, color: '#888' }}>Accueil</div>
      <div style={{ position: 'absolute', left: 520, top: 74, transform: 'scale(0.7)', transformOrigin: 'top left', boxShadow: '0 0 0 2px #0D99FF' }}>
        <div style={{ position: 'relative', width: 360, height: 760, overflow: 'hidden' }}>
          <ScreenHome fid="wf" />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 860, top: 74, transform: 'scale(0.7)', transformOrigin: 'top left' }}>
        <div style={{ position: 'relative', width: 360, height: 760, overflow: 'hidden', boxShadow: '0 0 0 1px #DDD' }}>
          <ScreenResults fid="wf" />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 600, bottom: 22, display: 'flex', gap: 6, padding: 8, borderRadius: 14, background: '#fff', boxShadow: '0 4px 18px rgba(0,0,0,.15)' }}>
        {(['cursor', 'frame', 'layout', 'pen', 'type', 'chat'] as IconName[]).map((ic, i) => (
          <span key={ic} style={{ width: 44, height: 44, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: i === 0 ? '#0D99FF' : 'transparent' }}>
            <Icon name={ic} size={22} color={i === 0 ? '#fff' : '#333'} />
          </span>
        ))}
        <span style={{ width: 1, background: '#E6E6E6', margin: '4px 6px' }} />
        <span style={{ padding: '0 12px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, color: '#333' }}>
          <Icon name="code" size={20} color="#333" /> Dev Mode
        </span>
      </div>
    </div>
    </div>
    <Callout cls={A.in} title="Une analogie qui aide" tone="blue" icon="code" size={22} style={{ position: 'absolute', left: 120, top: 716, width: 1042, ...dl(500) }}>
      Même disposition que les outils de développement du navigateur : à gauche l’arbre du document (le DOM), à droite l’inspecteur de styles, au centre l’aperçu.
    </Callout>
    <HotspotBoard
      x={1200}
      y={232}
      w={600}
      title="Les cinq zones"
      intro={<Hint>Cliquez les pastilles 1 à 5 sur l’interface : chaque zone s’explique ici.</Hint>}
    >
      <Hotspot n={1} x={120 + FG_S * 750} y={232 + FG_S * 680} title="Barre d’outils (en bas)">
        Déplacer (V), Frame (F), Formes (R), Plume (P), Texte (T), Commentaire (C). Au bout : le bouton Dev Mode.
      </Hotspot>
      <Hotspot n={2} x={120 + FG_S * 140} y={232 + FG_S * 210} title="Pages et calques (à gauche)">
        L’arbre du document, comme le DOM : frames, groupes, calques. Renommez-les : ce seront vos composants.
      </Hotspot>
      <Hotspot n={3} x={120 + FG_S * 1040} y={232 + FG_S * 350} title="Le canevas">
        Espace infini. Chaque écran est une frame. Molette + Ctrl pour zoomer, barre d’espace pour se déplacer.
      </Hotspot>
      <Hotspot n={4} x={120 + FG_S * 1440} y={232 + FG_S * 210} title="Propriétés (à droite)">
        Onglet Design : taille, auto layout, couleurs, texte. Onglet Prototype : les interactions (module 5).
      </Hotspot>
      <Hotspot n={5} x={120 + FG_S * 1600} y={232 + FG_S * 40} title="Présenter et partager">
        ▶ lance le prototype ; « Partager » donne un lien en lecture ou en édition.
      </Hotspot>
    </HotspotBoard>
  </Frame>
);

// ─── Frames, groups, constraints ────────────────────────────────────────────
const M3_Frames: Page = () => (
  <Frame mod={3}>
    <Title>Frames, groupes et contraintes</Title>
    <Lede>La frame est la brique de base : un conteneur, comme une &lt;div&gt;. Le groupe n’est qu’un regroupement.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="teal" icon="frame" title="Frame · F" style={{ height: 380, ...dl(100) }}>
        A une taille, un fond, des marges, peut masquer son contenu et porter un <strong>auto layout</strong>. Préréglages : téléphone, tablette, bureau.
        <Code size={19} style={{ marginTop: 14, padding: '10px 16px' }}>
          {'<div class="screen">…</div>'}
        </Code>
      </Card>
      <Card cls={A.in} tone="grey" icon="layers" title="Groupe · Ctrl + G" style={{ height: 380, ...dl(220) }}>
        Aucune propriété propre : sa taille suit son contenu. Pratique pour déplacer, mais pas pour mettre en page.
        <div style={{ marginTop: 14, fontSize: 20, color: C.muted }}>Règle simple : en cas de doute, une frame.</div>
      </Card>
      <Card cls={A.in} tone="blue" icon="ruler" title="Contraintes" style={{ height: 380, ...dl(340) }}>
        Comment un élément réagit quand sa frame change de taille : collé à gauche, à droite, centré, étiré, proportionnel.
        <Code size={19} style={{ marginTop: 14, padding: '10px 16px' }}>
          {'left: 16px; right: 16px; /* étiré */'}
        </Code>
      </Card>
    </div>
    <Callout cls={A.in} title="Bon réflexe" tone="yellow" size={24} style={{ position: 'absolute', left: 120, top: 740, width: 1680, ...dl(500) }}>
      Nommez vos frames comme vos composants (« Carte livre », « Barre d’onglets ») : le passage au code en sera plus simple.
    </Callout>
  </Frame>
);

// ─── Auto layout = flexbox (interactive) ────────────────────────────────────
const AutoLayoutLab = () => {
  const [dir, setDir] = useState<'row' | 'column'>('row');
  const [gap, setGap] = useState(16);
  const [padv, setPad] = useState(24);
  const [fill, setFill] = useState(false);
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 290, width: 600, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <Btn size={20} tone="teal" ghost={dir !== 'row'} onClick={() => setDir('row')}>
            → Horizontal
          </Btn>
          <Btn size={20} tone="teal" ghost={dir !== 'column'} onClick={() => setDir('column')}>
            ↓ Vertical
          </Btn>
        </div>
        <div>
          <Eyebrow c={T.teal.fg}>Espacement · {gap}</Eyebrow>
          <div style={{ marginTop: 10 }}>
            <Range value={gap} onChange={setGap} min={0} max={48} step={4} w={560} tone="teal" />
          </div>
        </div>
        <div>
          <Eyebrow c={T.teal.fg}>Marges internes · {padv}</Eyebrow>
          <div style={{ marginTop: 10 }}>
            <Range value={padv} onChange={setPad} min={0} max={48} step={4} w={560} tone="teal" />
          </div>
        </div>
        <Toggle on={fill} onChange={setFill} label="Enfants en « Remplir » (Fill)" tone="teal" size={23} />
        <Code title="Ce que vous coderiez" size={20}>
          .actions {'{'}
          {'\n'}  display: <Jk>flex</Jk>;
          {'\n'}  flex-direction: <Jk>{dir}</Jk>;
          {'\n'}  gap: <Jn>{gap}px</Jn>;
          {'\n'}  padding: <Jn>{padv}px</Jn>;
          {'\n'}
          {'}'}
          {fill ? (
            <>
              {'\n'}.actions &gt; * {'{'} flex: <Jn>1</Jn>; {'}'}
            </>
          ) : null}
        </Code>
      </div>
      <div style={{ position: 'absolute', left: 800, top: 290, width: 1000, height: 400, borderRadius: 'var(--osd-radius)', background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: dir, gap, padding: padv, width: fill ? 760 : 'auto', background: '#fff', borderRadius: 16, boxShadow: '0 0 0 2px #A259FF', transition: `all 300ms ${EASE}` }}>
          {['Réserver', 'Ajouter à mes envies', 'Partager'].map((t, i) => (
            <div key={t} style={{ flex: fill ? 1 : 'none', padding: '14px 22px', borderRadius: 12, background: i === 0 ? TL.green : '#fff', color: i === 0 ? '#fff' : TL.green, boxShadow: i === 0 ? 'none' : `inset 0 0 0 2px ${TL.green}`, fontSize: 21, fontWeight: 700, textAlign: 'center', whiteSpace: 'nowrap' }}>
              {t}
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 800, top: 720, width: 1000 }}>
        <Table
          cols="1fr 1fr"
          size={20}
          head={['Figma · auto layout', 'CSS']}
          rows={[
            ['Direction, espacement, marges', 'flex-direction, gap, padding'],
            ['Alignement (grille 3 × 3)', 'justify-content, align-items'],
            ['Hug · Fill · Fixed', 'fit-content · flex: 1 · width: 240px'],
          ]}
        />
      </div>
    </>
  );
};

const M3_AutoLayout: Page = () => (
  <Frame mod={3} kind="demo">
    <Title>L’auto layout, c’est flexbox</Title>
    <Lede>Maj + A sur une sélection : les éléments s’alignent, s’espacent et s’adaptent à leur contenu.</Lede>
    <AutoLayoutLab />
  </Frame>
);

// ─── Components & variants = components & props ─────────────────────────────
// Component playground: edit the main component once (radius) → every instance
// follows; set the props of one instance → its code follows.
type BType = 'primary' | 'secondary' | 'danger';
type BState = 'default' | 'hover' | 'pressed' | 'focus' | 'disabled' | 'loading';
type BSize = 'sm' | 'md' | 'lg';
type BProps = { type: BType; state: BState; size: BSize; icon: boolean; label: string };

const LiveButton = ({ p, radius, w }: { p: BProps; radius: number; w?: number | string }) => {
  const dims = { sm: [15, 36, 14], md: [18, 48, 20], lg: [21, 58, 26] }[p.size];
  const base = { primary: TL.green, secondary: '#fff', danger: '#C2361B' }[p.type];
  const dark = { primary: '#145C43', secondary: TL.greenSoft, danger: '#9A2812' }[p.type];
  const darker = { primary: '#0F4A36', secondary: '#CFE8DA', danger: '#7E200E' }[p.type];
  const off = p.state === 'disabled';
  const bg = off ? '#DCE1DE' : p.state === 'hover' ? dark : p.state === 'pressed' ? darker : base;
  const fg = off ? '#8C9993' : p.type === 'secondary' ? TL.green : '#fff';
  const ring = p.type === 'secondary' && !off ? `inset 0 0 0 2px ${TL.green}` : '';
  const focus = p.state === 'focus' ? `0 0 0 3px #fff, 0 0 0 6px ${C.blue}` : '';
  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10, width: w, height: dims[1], padding: `0 ${dims[2]}px`, boxSizing: 'border-box', borderRadius: radius, background: bg, color: fg, fontWeight: 700, fontSize: dims[0], whiteSpace: 'nowrap', maxWidth: '100%', boxShadow: [ring, focus].filter(Boolean).join(', ') || 'none', transform: p.state === 'pressed' ? 'scale(0.96)' : 'none', transition: 'all 250ms ease' }}>
      {p.state === 'loading' ? (
        <svg className={A.spin} width={dims[0] + 4} height={dims[0] + 4} viewBox="0 0 24 24" fill="none" stroke={fg} strokeWidth={3} strokeLinecap="round">
          <path d="M12 3a9 9 0 1 1-9 9" />
        </svg>
      ) : p.icon ? (
        <Icon name="book" size={dims[0] + 4} color={fg} />
      ) : null}
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.state === 'loading' ? 'Réservation…' : p.label}</span>
      {p.state === 'hover' ? (
        <span style={{ position: 'absolute', right: -6, bottom: -18 }}>
          <Icon name="cursor" size={26} color={C.ink} />
        </span>
      ) : null}
    </div>
  );
};

const PropRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', alignItems: 'center', gap: 14 }}>
    <span style={{ fontSize: 18, fontWeight: 600, color: '#555' }}>{label}</span>
    <div>{children}</div>
  </div>
);

const B_DEFAULT: BProps = { type: 'primary', state: 'default', size: 'md', icon: false, label: 'Réserver' };

const CompLab = () => {
  const [p, setP] = useState<BProps>(B_DEFAULT);
  const [radius, setRadius] = useState(12);
  const [pulse, setPulse] = useState(0);
  const set = <K extends keyof BProps>(k: K, v: BProps[K]) => setP((o) => ({ ...o, [k]: v }));
  const pseudo = { hover: ':hover', pressed: ':active', focus: ':focus-visible' } as Record<string, string>;
  const purple = '#A259FF';
  return (
    <>
      {/* canvas: main component + instances */}
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 280, width: 800, height: 320, boxSizing: 'border-box', background: '#F5F5F5', borderRadius: 16, boxShadow: SHADOW, padding: 22, ...dl(100) }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8, color: purple, fontWeight: 700, fontSize: 19 }}>
            <Icon name="component" size={20} color={purple} /> Composant principal · Bouton
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 17, color: '#555' }}>
            Rayon
            <Seg
              options={[
                ['0', '0'],
                ['12', '12'],
                ['28', '28'],
              ]}
              value={String(radius)}
              onChange={(v) => {
                setRadius(Number(v));
                setPulse((n) => n + 1);
              }}
              tone="violet"
              size={16}
            />
          </span>
        </div>
        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '200px 1fr', gap: 18 }}>
          <div style={{ height: 210, borderRadius: 12, border: `2.5px dashed ${purple}`, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <LiveButton p={B_DEFAULT} radius={radius} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1.55fr 1fr 1fr', gap: 12 }}>
            {(
              [
                ['Fiche du livre', true, p],
                ['Liste d’attente', false, { ...B_DEFAULT, type: 'secondary', label: 'Me prévenir', size: 'sm' }],
                ['Mes prêts', false, { ...B_DEFAULT, type: 'danger', label: 'Annuler', size: 'sm' }],
              ] as [string, boolean, BProps][]
            ).map(([t, selected, bp]) => (
              <div key={t} style={{ height: 210, boxSizing: 'border-box', borderRadius: 12, background: '#fff', padding: '12px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: selected ? `0 0 0 2.5px ${C.blue}` : `0 0 0 1.5px #E3E3E3` }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: selected ? C.blue : '#888' }}>{selected ? '◇ Instance sélectionnée' : '◇ Instance'}</div>
                  <div style={{ marginTop: 4, fontSize: 16, fontWeight: 700, color: TL.ink }}>{t}</div>
                  <WfLine w="90%" h={8} style={{ marginTop: 8 }} />
                  <WfLine w="60%" h={8} style={{ marginTop: 6 }} />
                </div>
                <div key={pulse} className={pulse ? A.pop : undefined} style={{ display: 'flex', justifyContent: 'center' }}>
                  <LiveButton p={bp} radius={radius} w={selected ? '100%' : undefined} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* properties panel */}
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 626, width: 800, boxSizing: 'border-box', background: '#fff', borderRadius: 16, boxShadow: SHADOW, padding: '18px 24px', display: 'flex', flexDirection: 'column', gap: 12, ...dl(250) }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 19, color: '#333' }}>
            <AppTile id="figma" size={24} /> Propriétés de l’instance « Fiche du livre »
          </span>
          <Btn ghost icon="reset" tone="violet" size={15} onClick={() => setP(B_DEFAULT)}>
            Réinitialiser
          </Btn>
        </div>
        <PropRow label="Type">
          <Seg options={[['primary', 'Primaire'], ['secondary', 'Secondaire'], ['danger', 'Danger']] as const} value={p.type} onChange={(v) => set('type', v)} tone="violet" size={16} />
        </PropRow>
        <PropRow label="État">
          <Seg options={[['default', 'Défaut'], ['hover', 'Survol'], ['pressed', 'Pressé'], ['focus', 'Focus'], ['disabled', 'Désactivé'], ['loading', 'Chargement']] as const} value={p.state} onChange={(v) => set('state', v)} tone="violet" size={15} />
        </PropRow>
        <PropRow label="Taille">
          <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
            <Seg options={[['sm', 'S'], ['md', 'M'], ['lg', 'L']] as const} value={p.size} onChange={(v) => set('size', v)} tone="violet" size={16} />
            <Toggle on={p.icon} onChange={(v) => set('icon', v)} label="Icône" tone="violet" size={18} />
          </div>
        </PropRow>
        <PropRow label="Libellé">
          <Seg options={[['Réserver', 'Réserver'], ['Rejoindre la liste d’attente', 'Texte long']] as const} value={p.label} onChange={(v) => set('label', v)} tone="violet" size={16} />
        </PropRow>
      </div>
      {/* generated code */}
      <div style={{ position: 'absolute', left: 980, top: 280, width: 820, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Code cls={A.right} title="Le même composant, en React" size={20} style={dl(300)}>
          &lt;<Jk>Button</Jk>
          {'\n'}  variant=<Js>"{p.type}"</Js>
          {'\n'}  size=<Js>"{p.size}"</Js>
          {p.icon ? (
            <>
              {'\n'}  icon={'{'}&lt;<Jk>BookIcon</Jk> /&gt;{'}'}
            </>
          ) : null}
          {p.state === 'disabled' ? (
            <>
              {'\n'}  <Jk>disabled</Jk>
            </>
          ) : null}
          {p.state === 'loading' ? (
            <>
              {'\n'}  <Jk>loading</Jk>
            </>
          ) : null}
          {'\n'}&gt;
          {'\n'}  {p.label}
          {'\n'}&lt;/<Jk>Button</Jk>&gt;
          {'\n'}
          {'\n'}<Jc>{'/* composant principal */'}</Jc>
          {'\n'}.btn {'{'} border-radius: <Jn>{radius}px</Jn>; {'}'}
          {pseudo[p.state] ? (
            <>
              {'\n'}
              <Jc>{`/* « ${p.state === 'hover' ? 'Survol' : p.state === 'pressed' ? 'Pressé' : 'Focus'} » n’est pas une prop : */`}</Jc>
              {'\n'}.btn<Jk>{pseudo[p.state]}</Jk> {'{'} … {'}'}
            </>
          ) : null}
        </Code>
        <Callout cls={A.right} title="Variantes Figma ≠ props React" tone="yellow" size={21} style={dl(450)}>
          Survol, pressé, focus : des variantes dans Figma, des <strong>pseudo-classes</strong> en CSS. Désactivé, chargement, taille, type : de vraies <strong>props</strong>.
        </Callout>
        <div className={A.right} style={{ display: 'flex', gap: 14, fontSize: 20, color: C.soft, alignItems: 'center', ...dl(550) }}>
          Créer un composant : <Kbd>Ctrl + Alt + K</Kbd> · <Kbd>⌘ + ⌥ + K</Kbd>
        </div>
      </div>
    </>
  );
};

const M3_Components: Page = () => (
  <Frame mod={3}>
    <Title>Composants et variantes = composants et props</Title>
    <Lede>Un composant principal, des instances partout : on le modifie une fois, toutes les instances suivent.</Lede>
    <CompLab />
  </Frame>
);

// ─── Variables = design tokens ──────────────────────────────────────────────
// Variables with modes: switch the mode, the table column lights up and the
// screen re-skins; the contrast of the primary button is computed live.
type TokMode = 'light' | 'dark' | 'hc';
const TOK_ROWS: [string, string, string, string][] = [
  ['color/action/primary', '#1F7A5A', '#6FCF97', '#00513A'],
  ['color/action/on-primary', '#FFFFFF', '#0B1F17', '#FFFFFF'],
  ['color/text/default', '#1E2A26', '#F1F5F3', '#000000'],
  ['color/text/muted', '#5B6B64', '#A9B8B1', '#1E2A26'],
  ['color/surface/page', '#F7F6F1', '#121816', '#FFFFFF'],
  ['color/surface/card', '#FFFFFF', '#1D2622', '#FFFFFF'],
  ['color/border', '#E3E8E5', '#2E3A35', '#000000'],
  ['radius/md', '12', '12', '12'],
];
const TOK_COL: Record<TokMode, number> = { light: 1, dark: 2, hc: 3 };
const tok = (mode: TokMode, name: string) => TOK_ROWS.find((r) => r[0] === name)?.[TOK_COL[mode]] ?? '#000';
const hexRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const contrastOf = (a: string, z: string) => {
  const [l1, l2] = [relLum(hexRgb(a)), relLum(hexRgb(z))].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

const TokLab = () => {
  const [mode, setMode] = useState<TokMode>('light');
  const v = (n: string) => tok(mode, n);
  const btnRatio = contrastOf(v('color/action/primary'), v('color/action/on-primary'));
  const txtRatio = contrastOf(v('color/text/muted'), v('color/surface/card'));
  const fmt = (r: number) => r.toFixed(1).replace('.', ',');
  const tr = 'background 450ms ease, color 450ms ease, box-shadow 450ms ease';
  const col = TOK_COL[mode];
  return (
    <>
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 280, width: 1000, boxSizing: 'border-box', background: '#fff', borderRadius: 16, boxShadow: SHADOW, overflow: 'hidden', ...dl(100) }}>
        <div style={{ padding: '12px 22px', background: '#F5F5F5', fontWeight: 700, fontSize: 19, color: '#333', display: 'flex', alignItems: 'center', gap: 10 }}>
          <AppTile id="figma" size={26} /> Variables locales · collection « Bouquin »
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr 1fr 1fr', fontSize: 18 }}>
          {['Nom', 'Clair', 'Sombre', 'Contraste élevé'].map((h, i) => (
            <div key={h} style={{ padding: '9px 18px', fontWeight: 700, color: i === col ? '#fff' : '#888', background: i === col ? C.teal : 'transparent', borderBottom: '1px solid #EEE', transition: tr }}>
              {h}
            </div>
          ))}
          {TOK_ROWS.map((r) => (
            <Fragment key={r[0]}>
              <div style={{ padding: '9px 18px', fontFamily: mono, fontSize: 16, color: '#333', borderBottom: '1px solid #F3F3F3' }}>{r[0]}</div>
              {[1, 2, 3].map((i) => (
                <div key={i} style={{ padding: '9px 18px', display: 'flex', alignItems: 'center', gap: 10, fontFamily: mono, fontSize: 16, color: '#333', borderBottom: '1px solid #F3F3F3', background: i === col ? mix(C.teal, 12) : 'transparent', transition: tr }}>
                  {r[i].startsWith('#') ? <span style={{ width: 20, height: 20, borderRadius: 6, background: r[i], boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.2)' }} /> : null}
                  {r[i]}
                </div>
              ))}
            </Fragment>
          ))}
        </div>
      </div>
      <div className={A.right} style={{ position: 'absolute', left: 1170, top: 280, width: 630, ...dl(250) }}>
        <Seg
          options={[
            ['light', 'Clair'],
            ['dark', 'Sombre'],
            ['hc', 'Contraste élevé'],
          ]}
          value={mode}
          onChange={setMode}
          tone="teal"
          size={20}
        />
        <div style={{ marginTop: 12, fontFamily: mono, fontSize: 18, color: C.soft }}>
          &lt;html data-theme=<span style={{ color: '#2B7A33' }}>"{mode}"</span>&gt;
        </div>
        <div style={{ marginTop: 12, height: 300, borderRadius: 18, padding: 22, boxSizing: 'border-box', background: v('color/surface/page'), boxShadow: `inset 0 0 0 2px ${C.rule}`, transition: tr }}>
          <div style={{ display: 'flex', gap: 18, padding: 18, borderRadius: 12, background: v('color/surface/card'), boxShadow: `inset 0 0 0 ${mode === 'hc' ? 2.5 : 1.5}px ${v('color/border')}`, transition: tr }}>
            <Cover fid="ui" w={78} h={112} t="L’Étranger" c1="#E9A23B" c2="#B5551E" />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: '"Georgia", serif', fontWeight: 700, fontSize: 25, color: v('color/text/default'), transition: tr }}>L’Étranger</div>
              <div style={{ marginTop: 4, fontSize: 17, color: v('color/text/muted'), transition: tr }}>Albert Camus · Roman · 1942</div>
              <div style={{ marginTop: 16, height: 46, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: v('color/action/primary'), color: v('color/action/on-primary'), fontWeight: 700, fontSize: 18, transition: tr }}>Réserver ce livre</div>
            </div>
          </div>
          <div style={{ marginTop: 14, fontSize: 16, color: v('color/text/muted'), transition: tr }}>Même composant, mêmes noms de variables : seules les valeurs changent.</div>
        </div>
        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {(
            [
              ['Bouton', btnRatio, 4.5],
              ['Texte secondaire', txtRatio, 4.5],
            ] as [string, number, number][]
          ).map(([t, r, min]) => (
            <div key={t} style={{ padding: '10px 16px', borderRadius: 12, background: r >= 7 ? T.green.bg : r >= min ? T.teal.bg : T.coral.bg }}>
              <div style={{ fontSize: 16, color: C.soft }}>{t}</div>
              <div style={{ fontFamily: display, fontWeight: 800, fontSize: 26, color: r >= min ? T.green.fg : T.coral.fg }}>
                {fmt(r)} : 1 <span style={{ fontSize: 17, fontWeight: 700 }}>{r >= 7 ? 'AAA' : r >= min ? 'AA' : 'insuffisant'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const M3_Tokens: Page = () => (
  <Frame mod={3}>
    <Title>Styles et variables = vos design tokens</Title>
    <Lede>Des valeurs nommées, réutilisées partout, avec des modes (clair, sombre…) : vos custom properties.</Lede>
    <TokLab />
    <Callout cls={A.in} title="Styles ou variables ?" tone="blue" icon="bulb" size={21} style={{ position: 'absolute', left: 120, top: 730, width: 1000, ...dl(500) }}>
      Les <strong>styles</strong> regroupent plusieurs propriétés (police, taille, interligne). Les <strong>variables</strong> sont des valeurs uniques, avec des modes : en CSS, un bloc <code style={{ fontFamily: mono }}>[data-theme]</code> par mode.
    </Callout>
  </Frame>
);

// ─── Shortcuts ──────────────────────────────────────────────────────────────
const M3_Shortcuts: Page = () => (
  <Frame mod={3}>
    <Title>Les raccourcis qui font gagner des heures</Title>
    <Lede>Sur Mac : Ctrl devient ⌘ et Alt devient ⌥.</Lede>
    {[
      { x: 120, rows: [['Frame', 'F'], ['Rectangle · Ellipse', 'R · O'], ['Texte', 'T'], ['Plume', 'P'], ['Dupliquer', 'Ctrl + D'], ['Grouper', 'Ctrl + G']] },
      { x: 980, rows: [['Auto layout', 'Maj + A'], ['Créer un composant', 'Ctrl + Alt + K'], ['Tout afficher', 'Maj + 1'], ['Mesurer un écart', 'Alt (au survol)'], ['Actions rapides', 'Ctrl + /'], ['Lancer le prototype', 'Ctrl + Alt + Entrée']] },
    ].map((col, ci) => (
      <div key={ci} className={A.in} style={{ position: 'absolute', left: col.x, top: 290, width: 820, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '14px 30px', ...dl(100 + ci * 150) }}>
        {col.rows.map(([l, kk], i) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderTop: i ? `1.5px solid ${C.rule}` : 'none', fontSize: 25, color: C.ink }}>
            <span>{l}</span>
            <Kbd>{kk}</Kbd>
          </div>
        ))}
      </div>
    ))}
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 860, ...dl(500) }}>
      Tous les raccourcis : menu Aide → Raccourcis clavier (Ctrl + Maj + ?)
    </Hint>
  </Frame>
);

// ─── Guided hands-on ────────────────────────────────────────────────────────
const M3_Hands: Page = () => (
  <AtelierPage
    mod={3}
    n="Prise en main"
    kind="exercice"
    title="Un bouton, un composant, des variables"
    objective="Manipuler les quatre concepts clés avant l’atelier : frame, auto layout, composant, variable."
    deliver="Dans votre brouillon « Bouquin · Prénom », une page « Prise en main » avec un composant Bouton à deux variantes et deux variables de couleur."
    minutes={20}
    timerId="m3-prise-en-main"
    crit={
      <>
        <CheckItem id="al" size={21}>Le bouton s’adapte à son libellé (auto layout)</CheckItem>
        <CheckItem id="cp" size={21}>Un composant avec 2 variantes</CheckItem>
        <CheckItem id="vr" size={21}>Des couleurs issues de variables</CheckItem>
      </>
    }
  >
    <Do n={1}>
      Créez une page « Prise en main », puis une frame téléphone (<Kbd>F</Kbd>, préréglage iPhone ou Android).
    </Do>
    <Do n={2}>
      Tapez un texte « Réserver » (<Kbd>T</Kbd>), puis <Kbd>Maj + A</Kbd> : marges 12 / 24, rayon 12, fond vert.
    </Do>
    <Do n={3}>
      <Kbd>Ctrl + Alt + K</Kbd> : c’est un composant. Ajoutez une variante (« + » sur le composant) : État = Désactivé, fond gris.
    </Do>
    <Do n={4}>
      Placez trois instances dans une auto layout verticale, espacement 16. Changez le libellé d’une instance.
    </Do>
    <Do n={5}>
      Panneau de droite, sans sélection → Variables locales : créez <code>primaire</code> et <code>texte</code>, appliquez-les au bouton.
    </Do>
    <Bonus>Dans l’onglet Prototype, reliez la variante Défaut à une variante Survol « Au survol » : le bouton réagit dans la présentation.</Bonus>
  </AtelierPage>
);

// ─── Community & AI ─────────────────────────────────────────────────────────
const M3_Community: Page = () => (
  <Frame mod={3}>
    <Title>Ne partez pas de zéro : communauté, plugins, IA</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="teal" icon="grid" title="Fichiers de la communauté" style={{ height: 440, ...dl(100) }}>
        Kits de wireframes, kits officiels Material 3 (Google) et iOS (Apple), design systems publics. On duplique, on s’en inspire, on respecte la licence.
      </Card>
      <Card cls={A.in} tone="violet" icon="plug" title="Plugins" style={{ height: 440, ...dl(220) }}>
        Vérifier le contraste, importer des icônes, générer des contenus factices réalistes, renommer des calques. Un plugin lit votre fichier : préférez ceux qui sont reconnus.
      </Card>
      <Card cls={A.in} tone="rasp" icon="sparkles" title="L’IA dans les outils" style={{ height: 440, ...dl(340) }}>
        Générer un premier écran ou un prototype à partir d’une description (Figma Make), du texte de remplissage, renommer des calques… Crédits limités sur l’offre gratuite.
      </Card>
    </div>
    <Callout cls={A.in} title="Notre position" tone="yellow" icon="alert" size={24} style={{ position: 'absolute', left: 120, top: 700, width: 1680, ...dl(500) }}>
      L’IA est utile pour explorer des variantes ou aller vite sur un écran standard. Elle ne remplace ni la connaissance des utilisateurs, ni le test : un écran généré se teste comme les autres.
    </Callout>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 860, ...dl(700) }}>
      Fonctions d’IA vérifiées en novembre 2026 : elles évoluent vite, revérifiez avant chaque session.
    </Verified>
  </Frame>
);

const M3_Qcm: Page = () => (
  <QcmPage
    mod={3}
    n={4}
    title="Auto layout"
    q="Vous voulez que trois boutons gardent 16 px d’écart et s’adaptent à la longueur de leur libellé. Que faites-vous dans Figma ?"
    explain="L’auto layout, c’est flexbox : gap 16 et largeur « Hug » (fit-content) pour s’adapter au contenu. Un groupe ou des contraintes ne gèrent ni l’espacement ni le contenu."
  >
    <Opt why="Piège ! Un groupe ne fait que regrouper : si un libellé s’allonge, les boutons se chevauchent.">Je les groupe (Ctrl + G)</Opt>
    <Opt ok why="Oui : auto layout horizontal, espacement 16, et chaque bouton en « Hug » (s’adapte à son contenu). C’est display: flex; gap: 16px.">Une auto layout avec un espacement de 16 et des boutons en « Hug »</Opt>
    <Opt why="Piège ! Les contraintes décrivent la réaction au redimensionnement de la frame parente, pas l’espacement entre frères.">Des contraintes « Gauche et droite »</Opt>
    <Opt why="Piège ! Une grille de mise en page aide à aligner à l’œil, mais n’espace rien automatiquement.">Une grille de mise en page de 12 colonnes</Opt>
  </QcmPage>
);

const M3_Synth: Page = () => (
  <SynthPage
    mod={3}
    title="Module 3 · Ce qu’il faut retenir"
    poste={<>Ouvrez une maquette Figma de votre projet en lecture : repérez ses composants, ses variables et ses auto layouts. Lesquels existent déjà dans votre code ?</>}
  >
    <SynthRow n={1} tone="teal" d={100}>
      <strong>Figma</strong> domine ; Sketch reste sur Mac ; <strong>XD est en maintenance</strong> ; Penpot est l’alternative libre.
    </SynthRow>
    <SynthRow n={2} tone="teal" d={220}>
      <strong>Frame</strong> = conteneur ; <strong>auto layout</strong> = flexbox.
    </SynthRow>
    <SynthRow n={3} tone="teal" d={340}>
      <strong>Composant + variantes</strong> = composant + props, avec tous ses états.
    </SynthRow>
    <SynthRow n={4} tone="teal" d={460}>
      <strong>Variables</strong> = design tokens, avec des modes (clair, sombre).
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M3_Section, M3_Landscape, M3_Compare, M3_WhyFigma, M3_Interface, M3_Frames, M3_AutoLayout, M3_Components, M3_Tokens, M3_Shortcuts, M3_Hands, M3_Community, M3_Qcm, M3_Synth];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 3 (13:30 – 14:45)

OBJECTIF — Faire le point sur les outils, puis prendre Figma en main avec des concepts de développeur.

DIRE — « Le programme cite Figma, Sketch et Adobe XD. On va voir où en est chacun en 2026 — il y a eu du changement — puis on ouvre Figma. Vous allez voir : vous connaissez déjà la moitié des concepts. »

TRANSITION — « Le panorama. »`,
  `⏱ 5 min

OBJECTIF — Donner une image juste et datée du marché.

DIRE —
• Figma : « Navigateur et appli, collaboration en temps réel comme dans un Google Docs, prototypage avancé. C'est la référence, et celui que vous croiserez le plus. »
• Sketch : « Le pionnier (2010), appli native Mac, toujours actif. Abonnement ou licence Mac seule, environ 120 dollars par poste avec un an de mises à jour. Pour vous, développeurs sous Windows : vous le consulterez via son espace web. »
• Adobe XD : « Adobe l'a placé en maintenance en 2023 : correctifs et sécurité, plus de nouvelles fonctions, et il n'est plus vendu seul. Vous pouvez encore tomber sur des fichiers XD : sachez les lire, mais ne démarrez pas un projet avec. »
• Penpot : « Open source, dans le navigateur, auto-hébergeable : intéressant pour les organisations qui veulent garder leurs fichiers chez elles. Sa mise en page reprend Flex et Grid du CSS. »

À VÉRIFIER AVANT CHAQUE SESSION — les statuts et les prix (sketch.com/pricing, figma.com/pricing, page d'aide Adobe XD).

TRANSITION — « Côte à côte, avec vos critères de développeur. »`,
  `⏱ 4 min

OBJECTIF — Comparer avec les critères qui comptent pour une équipe de développement.

ANIMATION — Une ligne par clic (→ beat 1 à → beat 6).

DIRE — Insistez sur « Passage au code » : « Le Dev Mode de Figma est payant ; sans lui, on inspecte quand même les propriétés, on mesure, on exporte. Penpot inclut l'inspection CSS gratuitement. » Et sur « Statut 2026 ».

QUESTION — « Dans vos projets, qu'utilisent les designers ? » Écoutez deux réponses.

TRANSITION — « Pourquoi Figma pour ces deux jours ? »`,
  `⏱ 3 min

OBJECTIF — Justifier le choix et fixer les limites de l'offre gratuite.

DIRE — Les quatre raisons, puis l'offre Starter : « Brouillons personnels illimités, prototypage, composants, auto layout, variables : tout ce qu'il faut pour nos ateliers. Les limites : trois fichiers partagés en équipe, pas de Dev Mode, historique de 30 jours, crédits IA limités. »

À DIRE — « Travaillez dans vos brouillons : ils ne comptent pas dans la limite. »

À VÉRIFIER AVANT CHAQUE SESSION — Les limites de l'offre Starter changent (figma.com/pricing). Si une limite de pages par fichier s'applique, une page par atelier suffit.

TRANSITION — « Ouvrons l'interface. »`,
  `⏱ 6 min · DÉMO

OBJECTIF — Repérer les cinq zones de l'interface (UI3) avant de manipuler.

ANIMATION — Cliquez les pastilles 1 à 5 dans l'ordre. Les explications s'affichent dans le panneau à côté de l'interface, jamais dessus ; elles s'accumulent. Puis passez dans Figma en partage d'écran et montrez la même chose en vrai (2–3 minutes) : créer une frame, un texte, déplacer, zoomer.

DIRE —
1. « La barre d'outils est en bas, depuis la nouvelle interface de 2024. »
2. « À gauche, l'arbre des calques : votre DOM. Renommez ! "Frame 427" n'aide personne. »
3. « Le canevas est infini ; chaque écran est une frame. »
4. « À droite, les propriétés : Design et Prototype. »
5. « En haut à droite : Présenter et Partager. »

TRANSITION — « La brique de base : la frame. »`,
  `⏱ 4 min

OBJECTIF — Distinguer frame, groupe et contraintes.

DIRE — « La frame, c'est votre div : une taille, un fond, des marges, et elle peut porter un auto layout. Le groupe n'a pas de propriétés : il suit son contenu. En cas de doute : une frame. »

« Les contraintes, c'est le positionnement : collé à gauche, à droite, étiré entre les deux — votre left: 16px; right: 16px. »

TRANSITION — « Et la propriété la plus importante pour vous : l'auto layout. »`,
  `⏱ 7 min · DÉMO

OBJECTIF — Établir l'équivalence auto layout = flexbox par la manipulation.

ANIMATION — Basculez horizontal / vertical, faites glisser l'espacement et les marges, activez « Remplir ». Le CSS se met à jour à gauche. Commentez le tableau en bas.

DIRE — « Maj + A sur une sélection. Direction, espacement, marges : flex-direction, gap, padding. L'alignement : justify-content et align-items. Et les trois modes de taille : Hug, c'est fit-content ; Fill, c'est flex: 1 ; Fixed, une largeur fixe. »

À SOULIGNER — « Une maquette faite en auto layout est une maquette qui se code. Sans auto layout, ce sont des positions absolues : demandez-en une version en auto layout. »

TRANSITION — « Deuxième concept familier : les composants. »`,
  `⏱ 6 min

OBJECTIF — Établir l'équivalence variantes = props, et montrer ce qui n'en est pas une.

SIMULATION —
1. Rayon du composant principal : 0, puis 28. Les trois instances suivent d'un coup (petit rebond). « On le modifie une fois : toutes les instances suivent. Comme un composant React partagé. »
2. Panneau des propriétés de l'instance « Fiche du livre » : Type « Secondaire », puis « Danger » ; Taille L ; Icône. Le code React à droite se met à jour.
3. État « Survol », « Pressé », « Focus » : le code affiche un commentaire. « Dans Figma ce sont des variantes ; en CSS, des pseudo-classes : :hover, :active, :focus-visible. Pas des props. » Puis « Désactivé » et « Chargement » : là, de vraies props.
4. Libellé « Texte long » : « Rejoindre la liste d'attente » remplit le bouton. Question : « Et sur un petit écran ? Tronquer ou passer à la ligne ? » C'est une décision à prendre avec le design.

À SOULIGNER — Les états oubliés : focus clavier, chargement, erreur. « C'est souvent le développeur qui les découvre au moment de coder. Demandez-les tôt. »

TRANSITION — « Troisième concept : les variables. »`,
  `⏱ 5 min

OBJECTIF — Établir l'équivalence variables = design tokens = custom properties, et montrer à quoi servent les modes.

SIMULATION — Cliquez « Sombre », puis « Contraste élevé ». La colonne du mode s'allume dans le tableau, l'aperçu change de peau, et les deux pastilles recalculent le contraste en direct (bouton et texte secondaire, seuils AA et AAA).
DIRE — « Même composant, mêmes noms de variables : seules les valeurs changent. Dans le code, c'est un attribut data-theme sur la balise html, et un bloc de custom properties par mode. »

STYLES OU VARIABLES — Le style regroupe plusieurs propriétés (style de texte : police, taille, interligne) ; la variable est une valeur unique avec des modes.

À VÉRIFIER — Le nombre de modes par collection dépend de l'offre Figma.

TRANSITION — « Quelques raccourcis avant de pratiquer. »`,
  `⏱ 2 min

OBJECTIF — Donner les raccourcis indispensables pour l'exercice et l'atelier.

DIRE — Lisez rapidement. Insistez sur Maj + A (auto layout), Ctrl + Alt + K (composant), Alt au survol (mesurer un écart : très utile aux développeurs), Ctrl + / (actions rapides : on tape le nom d'une commande).

LOGISTIQUE — Collez la liste dans le Chat.

TRANSITION — « À vous : vingt minutes de prise en main. »`,
  `⏱ 20 min · EXERCICE GUIDÉ (individuel)

OBJECTIF — Que chacun ait manipulé frame, auto layout, composant et variable avant l'atelier.

ANIMATION — Lancez le minuteur. Faites la première étape en partage d'écran avec eux (2 minutes), puis laissez faire. Points d'étape à 8 et 15 minutes : « Où en êtes-vous : étape 2, 3, 4 ? » Quelqu'un est bloqué → partage d'écran 2 minutes.

PIÈGES FRÉQUENTS —
• L'auto layout s'applique au texte seul et non au bouton : sélectionner le texte puis Maj + A crée bien une frame autour.
• La variante : sélectionner le composant, puis « + » (ajouter une variante) dans le panneau de droite.
• Les variables : désélectionner tout pour voir « Variables locales » dans le panneau de droite.

BONUS — Interaction « Au survol » entre variantes : une introduction au module 5.

TRANSITION — « Petit tour des ressources pour ne pas partir de zéro. »`,
  `⏱ 3 min

OBJECTIF — Montrer les ressources existantes et poser une position claire sur l'IA.

DIRE — « La communauté Figma : des kits de wireframes, les kits officiels de Google et d'Apple. Les plugins : contraste, icônes, contenus factices. Attention, un plugin lit votre fichier : en entreprise, vérifiez la politique de sécurité. »

IA — « Figma Make génère un prototype à partir d'une description ; d'autres fonctions renomment les calques ou remplissent du texte. Utile pour explorer. Mais un écran généré se teste comme les autres : l'IA ne connaît pas vos utilisateurs. »

À VÉRIFIER AVANT CHAQUE SESSION — les fonctions d'IA et les crédits de l'offre gratuite.

TRANSITION — « Vérifions l'essentiel. »`,
  `⏱ 2 min · QCM

RÉPONSE — B : auto layout, espacement 16, « Hug ».
• A ✗ — Le groupe ne gère pas l'espacement.
• C ✗ — Les contraintes gèrent le redimensionnement du parent.
• D ✗ — La grille aligne, elle n'espace pas.

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points. « Frame, auto layout, composants, variables : quatre mots de designer qui sont, pour vous, div, flexbox, props et tokens. »

TRANSITION — « Pause de 15 minutes. Ensuite, premier atelier : vos wireframes de Bouquin. »`,
];
// @@NOTES-END
