// ═══ Module 7 · Intégrer le design dans le développement (13:30–14:40) ═══════

const M7_Section: Page = () => (
  <Section n={7} title="Intégrer le design dans le développement" sub="Collaborer tôt, parler le même langage, et livrer l’expérience prévue… y compris ce que la maquette ne montrait pas." dur="1 h 10">
    <SecItem n={1}>Collaborer entre design et développement</SecItem>
    <SecItem n={2}>Tokens, composants, responsive</SecItem>
    <SecItem n={3}>États et accessibilité</SecItem>
    <SecItem n={4}>La passation (handoff) et l’IA</SecItem>
  </Section>
);

const M7_Gap: Page = () => (
  <Frame mod={7}>
    <Title>Le fossé entre la maquette et le code</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
      {[
        { t: 'Ce que vit le développeur', tone: 'blue' as Tone, items: ['Des valeurs « magiques » : 13 px, #9AA0A6, 0,7 d’opacité', 'Un seul état dessiné : pas de vide, d’erreur, de chargement', 'Un écran à 1440 px… et le mobile ?', 'Des textes courts et parfaits, des données réelles longues'] },
        { t: 'Ce que vit le designer', tone: 'rasp' as Tone, items: ['Un écran livré « presque pareil », à 4 px près partout', 'Des composants recodés au lieu d’être réutilisés', 'Des décisions prises en code sans être partagées', 'Découvrir le résultat en production'] },
      ].map((c, i) => (
        <div key={c.t} className={A.in} style={{ boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${STRONG[c.tone]}`, padding: '28px 32px', ...dl(100 + i * 180) }}>
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 30, color: C.ink }}>{c.t}</div>
          <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {c.items.map((x) => (
              <Bullet key={x} size={23} tone={c.tone}>
                {x}
              </Bullet>
            ))}
          </div>
        </div>
      ))}
    </div>
    <Callout cls={A.in} title="La cause" tone="yellow" size={24} style={{ position: 'absolute', left: 120, top: 700, width: 1680, ...dl(600) }}>
      Rarement la compétence : presque toujours une collaboration trop tardive, et deux vocabulaires différents pour les mêmes choses.
    </Callout>
  </Frame>
);

// ─── Collaborate early ──────────────────────────────────────────────────────
const M7_Collab: Page = () => (
  <Frame mod={7} beats={5}>
    <Title>Collaborer tôt, et à chaque étape</Title>
    <div style={{ position: 'absolute', left: 288, top: 400, width: 1344, height: 8, borderRadius: 4, background: C.rule }} />
    <div className={A.grow} style={{ position: 'absolute', left: 288, top: 400, width: 1344, height: 8, borderRadius: 4, background: modC(7), ...dl(200) }} />
    {(
      [
        ['Cadrage', 'Contraintes techniques, données disponibles, délais', 'target'],
        ['Wireframes', 'Revue : chaque donnée existe-t-elle dans l’API ? Quels états ?', 'layout'],
        ['Prototype', 'Animations réalistes ? Performance ? Accessibilité ?', 'pointer'],
        ['Développement', 'Revue côte à côte maquette / écran codé (« design QA »)', 'code'],
        ['Production', 'Mesures, retours utilisateurs, prochaine itération', 'chart'],
      ] as [string, string, IconName][]
    ).map(([t, s, ic], i) => (
      <div key={t} className={b.on(i + 1)} style={{ position: 'absolute', left: 288 + i * 336 - 150, top: 360, width: 300, textAlign: 'center' }}>
        <div style={{ width: 88, height: 88, margin: '0 auto', borderRadius: 99, background: '#fff', boxShadow: `0 0 0 6px ${modC(7)}, ${SHADOW_SM}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={ic} size={40} color={modC(7)} />
        </div>
        <div style={{ marginTop: 22, fontFamily: display, fontWeight: 800, fontSize: 25, color: C.ink }}>{t}</div>
        <div style={{ marginTop: 8, fontSize: 20, lineHeight: 1.4, color: C.soft }}>{s}</div>
      </div>
    ))}
    <Callout cls={A.fade} title="Un rituel simple" tone="yellow" icon="calendar" size={23} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(400) }}>
      Trente minutes de revue design + développement à chaque étape coûtent moins qu’une journée de reprise après la recette.
    </Callout>
  </Frame>
);

// ─── Design tokens ──────────────────────────────────────────────────────────
const TokLevel = ({ n, t, ex, d }: { n: number; t: string; ex: string; d: number }) => (
  <div className={A.left} style={{ display: 'flex', alignItems: 'center', gap: 18, background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '16px 22px', ...dl(d) }}>
    <Num n={n} tone="grey" size={44} style={{ background: modC(7) }} />
    <div>
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 24, color: C.ink }}>{t}</div>
      <div style={{ fontFamily: mono, fontSize: 19, color: C.soft }}>{ex}</div>
    </div>
  </div>
);

const M7_Tokens: Page = () => (
  <Frame mod={7}>
    <Title>Les design tokens : un seul vocabulaire</Title>
    <Lede>Des décisions de design nommées, stockées une fois, exportées vers Figma, le web, iOS, Android.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 760, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <TokLevel n={1} t="Primitifs : la palette brute" ex="green.700 = #1F7A5A" d={100} />
      <div className={A.fade} style={{ textAlign: 'center', fontSize: 30, color: C.faint, ...dl(200) }}>↓</div>
      <TokLevel n={2} t="Sémantiques : le rôle" ex="color.action.primary = {green.700}" d={300} />
      <div className={A.fade} style={{ textAlign: 'center', fontSize: 30, color: C.faint, ...dl(400) }}>↓</div>
      <TokLevel n={3} t="Composants : l’usage précis" ex="button.primary.bg = {color.action.primary}" d={500} />
      <Callout cls={A.in} title="Pourquoi trois niveaux ?" tone="blue" icon="bulb" size={21} style={dl(700)}>
        Changer de marque ou passer en mode sombre : on modifie les sémantiques, jamais chaque bouton.
      </Callout>
    </div>
    <div style={{ position: 'absolute', left: 940, top: 300, width: 860, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Code cls={A.right} title="tokens.json · format DTCG" size={20} style={dl(300)}>
        {'{'}
        {'\n'}  <Js>"color"</Js>: {'{'}
        {'\n'}    <Js>"action"</Js>: {'{'}
        {'\n'}      <Js>"primary"</Js>: {'{'} <Js>"$type"</Js>: <Js>"color"</Js>, <Js>"$value"</Js>: <Js>"{'{green.700}'}"</Js> {'}'}
        {'\n'}    {'}'}
        {'\n'}  {'}'}
        {'\n'}
        {'}'}
      </Code>
      <Code cls={A.right} title="généré → tokens.css" size={20} style={dl(450)}>
        :root {'{'} --color-action-primary: <Jn>#1F7A5A</Jn>; {'}'}
        {'\n'}.btn-primary {'{'} background: var(--color-action-primary); {'}'}
      </Code>
      <div className={A.right} style={{ fontSize: 20, lineHeight: 1.45, color: C.soft, ...dl(600) }}>
        Le format du W3C Design Tokens Community Group (première version stable en 2025) ; des outils comme Style Dictionary génèrent CSS, Swift, Kotlin.
      </div>
    </div>
  </Frame>
);

// ─── Reading a design (inspect) ─────────────────────────────────────────────
const IN_S = 0.84;

const M7_Inspect: Page = () => (
  <Frame mod={7} kind="demo">
    <Title>Lire une maquette comme un développeur</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 210, width: 1100 * IN_S, height: 720 * IN_S, ...dl(100) }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1100, height: 720, transform: `scale(${IN_S})`, transformOrigin: 'top left', borderRadius: 16, overflow: 'hidden', boxShadow: SHADOW, background: '#F5F5F5' }}>
      <div style={{ position: 'absolute', left: 90, top: 50, transform: 'scale(0.82)', transformOrigin: 'top left' }}>
        <div style={{ position: 'relative', width: 360, height: 760, overflow: 'hidden', boxShadow: '0 0 0 1px #DDD', background: '#fff' }}>
          <ScreenBook fid="ui" />
          <div style={{ position: 'absolute', left: 20, right: 20, bottom: 156, height: 52, boxShadow: '0 0 0 2px #0D99FF' }} />
          <div style={{ position: 'absolute', left: 20, bottom: 98, width: 2, height: 58, background: '#F24E1E' }} />
          <div style={{ position: 'absolute', left: 26, bottom: 118, padding: '1px 6px', background: '#F24E1E', color: '#fff', fontSize: 13, fontFamily: mono }}>10</div>
        </div>
      </div>
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 520, background: '#fff', borderLeft: '1px solid #E6E6E6', padding: 22, boxSizing: 'border-box', fontSize: 17 }}>
        <div style={{ fontWeight: 700, fontSize: 19, color: '#222' }}>Bouton / Primaire</div>
        <div style={{ marginTop: 4, color: '#888' }}>Instance · Type = Primaire · État = Défaut</div>
        <div style={{ marginTop: 16, fontSize: 14, fontWeight: 700, color: '#888' }}>MISE EN PAGE</div>
        <FgProp l="Largeur" v="Remplir (320)" />
        <FgProp l="Hauteur" v="52" />
        <FgProp l="Marges" v="14 24" />
        <div style={{ marginTop: 12, fontSize: 14, fontWeight: 700, color: '#888' }}>APPARENCE</div>
        <FgProp l="Fond" v="color/action/primary" />
        <FgProp l="Rayon" v="radius/md" />
        <div style={{ marginTop: 12, fontSize: 14, fontWeight: 700, color: '#888' }}>CODE</div>
        <div style={{ marginTop: 6, padding: 12, borderRadius: 8, background: '#F7F7F7', fontFamily: mono, fontSize: 15, lineHeight: 1.55, color: '#333', whiteSpace: 'pre' }}>
          {'background: var(--color-action-primary);\nborder-radius: var(--radius-md);\npadding: 14px 24px;'}
        </div>
        <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
          <span style={{ padding: '6px 12px', borderRadius: 6, background: '#F0F0F0', fontSize: 15 }}>Exporter SVG</span>
          <span style={{ padding: '6px 12px', borderRadius: 6, background: '#F0F0F0', fontSize: 15 }}>Copier CSS</span>
        </div>
      </div>
    </div>
    </div>
    <HotspotBoard x={1090} y={210} w={710} title="À lire dans l’inspecteur" intro={<Hint>Cliquez les pastilles 1 à 4 sur la maquette : chaque lecture s’explique ici.</Hint>}>
      <Hotspot n={1} x={120 + IN_S * 130} y={210 + IN_S * 560} title="Mesurer">
        Sélectionnez un élément, maintenez Alt et survolez un autre : l’écart s’affiche.
      </Hotspot>
      <Hotspot n={2} x={120 + IN_S * 1030} y={210 + IN_S * 30} title="Composant et variante">
        Le nom du composant et ses propriétés : c’est votre composant et ses props.
      </Hotspot>
      <Hotspot n={3} x={120 + IN_S * 880} y={210 + IN_S * 300} title="Variables, pas valeurs">
        Le fond affiche un nom de variable : utilisez le token, pas le code hexadécimal.
      </Hotspot>
      <Hotspot n={4} x={120 + IN_S * 830} y={210 + IN_S * 478} title="Exporter les ressources">
        Icônes en SVG, images aux bonnes densités, depuis le panneau d’export.
      </Hotspot>
    </HotspotBoard>
    <div style={{ position: 'absolute', left: 1090, top: 692, width: 710, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Callout cls={A.in} title="Dev Mode" tone="blue" icon="code" size={19} style={dl(300)}>
        Code par élément, statut « prêt pour le dev », comparaison des versions. Offres payantes.
      </Callout>
      <Callout cls={A.in} title="Sans Dev Mode" tone="grey" icon="eye" size={19} style={dl(450)}>
        En lecture : mesurer, lire propriétés et variables, exporter. Souvent suffisant.
      </Callout>
    </div>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 850, ...dl(600) }} />
  </Frame>
);

// ─── Auto layout → CSS ──────────────────────────────────────────────────────
const MapRow = ({ n, fig, css }: { n: number; fig: string; css: string }) => (
  <div className={b.on(n)} style={{ display: 'grid', gridTemplateColumns: '1fr 60px 1fr', alignItems: 'center', gap: 10 }}>
    <div style={{ padding: '12px 18px', borderRadius: 12, background: '#fff', boxShadow: `inset 0 0 0 2px #A259FF`, fontSize: 20, color: C.ink }}>{fig}</div>
    <div style={{ textAlign: 'center', fontSize: 28, color: modC(7) }}>→</div>
    <div style={{ padding: '12px 18px', borderRadius: 12, background: '#F7FAFC', boxShadow: `inset 0 0 0 1.5px ${C.rule}`, fontFamily: mono, fontSize: 18, color: C.ink }}>{css}</div>
  </div>
);

const M7_AutoToFlex: Page = () => (
  <Frame mod={7} beats={4}>
    <Title>De la carte Figma au composant codé</Title>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 230, width: 460, ...dl(100) }}>
      <div style={{ fontSize: 18, color: '#A259FF', fontWeight: 700, marginBottom: 8 }}>◇ Carte livre</div>
      <div style={{ display: 'flex', gap: 16, padding: 20, borderRadius: 16, background: '#fff', boxShadow: '0 0 0 2px #A259FF, 0 8px 18px -10px rgba(0,0,0,.3)' }}>
        <Cover fid="ui" w={84} h={124} t="L’Étranger" c1="#E9A23B" c2="#B5551E" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontFamily: '"Georgia", serif', fontWeight: 700, fontSize: 22, color: TL.ink }}>L’Étranger</div>
          <div style={{ fontSize: 16, color: TL.soft }}>Albert Camus · 1942</div>
          <span style={{ alignSelf: 'flex-start', padding: '3px 10px', borderRadius: 99, fontSize: 14, fontWeight: 700, background: TL.greenSoft, color: TL.green }}>● Disponible</span>
        </div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 640, top: 230, width: 1160, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <MapRow n={1} fig="Auto layout horizontal · espacement 16" css="display: flex; gap: var(--space-3);" />
      <MapRow n={2} fig="Marges 20 · rayon radius/lg" css="padding: 20px; border-radius: var(--radius-lg);" />
      <MapRow n={3} fig="Texte vertical · espacement 6 · Hug" css=".info { display: flex; flex-direction: column; gap: 6px; }" />
      <MapRow n={4} fig="Puce · alignement : début" css=".status { align-self: flex-start; }" />
    </div>
    <Code cls={A.fade} title="BookCard.tsx" size={19} style={{ position: 'absolute', left: 120, top: 560, width: 1680, boxSizing: 'border-box', ...dl(300) }}>
      <Jk>export function</Jk> BookCard({'{'} title, author, year, available, cover {'}'}: Book) {'{'}
      {'\n'}  <Jk>return</Jk> (
      {'\n'}    &lt;<Jk>article</Jk> className=<Js>"book-card"</Js>&gt;
      {'\n'}      &lt;<Jk>img</Jk> src={'{'}cover{'}'} alt=<Js>""</Js> /&gt;{'  '}
      <Jc>{'{/* décorative : le titre suit */}'}</Jc>
      {'\n'}      &lt;<Jk>div</Jk> className=<Js>"info"</Js>&gt;&lt;<Jk>h3</Jk>&gt;{'{'}title{'}'}&lt;/<Jk>h3</Jk>&gt;&lt;<Jk>p</Jk>&gt;{'{'}author{'}'} · {'{'}year{'}'}&lt;/<Jk>p</Jk>&gt;&lt;<Jk>Status</Jk> available={'{'}available{'}'} /&gt;&lt;/<Jk>div</Jk>&gt;
      {'\n'}    &lt;/<Jk>article</Jk>&gt;
      {'\n'}  );
      {'\n'}
      {'}'}
    </Code>
  </Frame>
);

// ─── Components & Storybook ─────────────────────────────────────────────────
const M7_Components: Page = () => (
  <Frame mod={7}>
    <Title>Une bibliothèque, deux miroirs</Title>
    <Lede>Le même composant existe dans Figma et dans le code, avec le même nom et les mêmes propriétés.</Lede>
    <Table
      cls={A.in}
      style={{ position: 'absolute', left: 120, top: 300, width: 1100, ...dl(100) }}
      cols="1fr 1fr"
      size={22}
      head={['Figma', 'Code']}
      rows={[
        ['Composant « Bouton »', <code key="a">{'<Button>'}</code>],
        ['Variante Type = Primaire', <code key="b">variant="primary"</code>],
        ['État = Désactivé', <code key="c">disabled</code>],
        ['Propriété texte « Libellé »', <code key="d">children</code>],
        ['Booléen « Avec icône »', <code key="e">icon?: ReactNode</code>],
        ['Variables de la collection', <code key="f">var(--color-…)</code>],
      ]}
    />
    <div style={{ position: 'absolute', left: 1280, top: 300, width: 520, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className={A.right} style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 26px', ...dl(300) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <AppTile id="storybook" size={50} />
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 26, color: C.ink }}>Storybook</div>
        </div>
        <div style={{ marginTop: 12, fontSize: 21, lineHeight: 1.45, color: C.soft }}>Le catalogue vivant des composants codés : chaque état, testable, documenté, partageable avec le design.</div>
      </div>
      <Callout cls={A.right} title="Source de vérité" tone="yellow" size={21} style={dl(450)}>
        Décidez ensemble qui fait foi. Le plus souvent : le code pour le comportement, Figma pour l’intention visuelle.
      </Callout>
    </div>
  </Frame>
);

// ─── Responsive (interactive) ───────────────────────────────────────────────
const RespLab = () => {
  const [w, setW] = useState(390);
  const cols = w < 600 ? 1 : w < 1024 ? 2 : 3;
  const bp = w < 600 ? 'mobile' : w < 1024 ? 'tablette' : 'bureau';
  const s = 0.72;
  return (
    <>
      <div style={{ position: 'absolute', left: 120, top: 280, width: 1680, height: 430, borderRadius: 'var(--osd-radius)', background: C.panel, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 20, top: 20, width: w * s, height: 390, boxSizing: 'border-box', background: '#fff', borderRadius: 14, boxShadow: `0 0 0 3px ${modC(7)}`, padding: 16 * s + 6, overflow: 'hidden', transition: `width 200ms ${EASE}` }}>
          <div style={{ fontFamily: '"Georgia", serif', fontWeight: 700, fontSize: 22, color: TL.ink, marginBottom: 12 }}>Nouveautés</div>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12 }}>
            {BOOKS.concat(BOOKS.slice(0, 2)).map((bk, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, padding: 10, borderRadius: 10, boxShadow: `inset 0 0 0 1.5px ${TL.line}` }}>
                <Cover fid="ui" w={36} h={52} t="" c1={bk.c1} c2={bk.c2} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: TL.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{bk.t}</div>
                  <div style={{ fontSize: 13, color: TL.soft }}>{bk.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 730, width: 1680, display: 'flex', alignItems: 'center', gap: 30 }}>
        <Eyebrow c={modFg(7)}>
          Largeur d’écran · {w} px · {bp} · {cols} colonne{cols > 1 ? 's' : ''}
        </Eyebrow>
        <div>
          <Range value={w} onChange={setW} min={320} max={1440} step={10} w={880} tone="grey" />
        </div>
      </div>
      <Code size={19} style={{ position: 'absolute', left: 120, top: 830, width: 1680, boxSizing: 'border-box', padding: '12px 22px' }}>
        .grid {'{'} display: grid; grid-template-columns: <Jn>1fr</Jn>; {'}'}
        {'\n'}@media (min-width: <Jn>600px</Jn>) {'{'} .grid {'{'} grid-template-columns: repeat(<Jn>2</Jn>, 1fr); {'}'} {'}'}
        {'\n'}@media (min-width: <Jn>1024px</Jn>) {'{'} .grid {'{'} grid-template-columns: repeat(<Jn>3</Jn>, 1fr); {'}'} {'}'}
      </Code>
    </>
  );
};

const M7_Responsive: Page = () => (
  <Frame mod={7} kind="demo">
    <Title>Le responsive : ce que la maquette doit préciser</Title>
    <Lede>Deux frames (mobile, bureau) ne suffisent pas : il faut décrire ce qui se passe entre les deux.</Lede>
    <RespLab />
  </Frame>
);

// ─── Forgotten states ───────────────────────────────────────────────────────
const StateBox = ({ children }: { children: ReactNode }) => (
  <div style={{ width: 860, height: 440, boxSizing: 'border-box', background: '#fff', borderRadius: 18, boxShadow: SHADOW, padding: 26 }}>{children}</div>
);
const Skel = ({ w, h = 14 }: { w: number | string; h?: number }) => <div className={A.blink} style={{ width: w, height: h, borderRadius: 7, background: '#E9ECEF' }} />;

const M7_States: Page = () => (
  <Frame mod={7} kind="demo">
    <Title>Les états que la maquette oublie</Title>
    <Lede>Liste des résultats de Bouquin : cliquez chaque état. Lesquels votre maquette prévoit-elle ?</Lede>
    <Tabs initial="Chargement" cls={A.in} style={{ position: 'absolute', left: 120, top: 290, width: 1680, ...dl(100) }}>
      <div style={{ display: 'flex', gap: 10 }}>
        {['Chargement', 'Vide', 'Erreur', 'Contenu long', 'Hors ligne'].map((t) => (
          <TabBtn key={t} id={t} tone="grey" />
        ))}
      </div>
      <div style={{ marginTop: 26, display: 'flex', gap: 40, alignItems: 'flex-start' }}>
        <div>
          <TabPane id="Chargement">
            <StateBox>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ display: 'flex', gap: 18, marginBottom: 22 }}>
                  <Skel w={70} h={100} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 8 }}>
                    <Skel w={300} h={18} />
                    <Skel w={200} />
                    <Skel w={120} />
                  </div>
                </div>
              ))}
            </StateBox>
          </TabPane>
          <TabPane id="Vide">
            <StateBox>
              <div style={{ textAlign: 'center', paddingTop: 40 }}>
                <Icon name="search" size={64} color={TL.soft} style={{ margin: '0 auto' }} />
                <div style={{ marginTop: 18, fontSize: 28, fontWeight: 700, color: TL.ink }}>Aucun livre pour « camu »</div>
                <div style={{ marginTop: 10, fontSize: 21, color: TL.soft }}>Vouliez-vous dire « Camus » ? Vérifiez l’orthographe ou cherchez par sujet.</div>
                <div style={{ display: 'inline-block', marginTop: 22, padding: '12px 24px', borderRadius: 12, background: TL.green, color: '#fff', fontWeight: 700, fontSize: 20 }}>Chercher « Camus »</div>
              </div>
            </StateBox>
          </TabPane>
          <TabPane id="Erreur">
            <StateBox>
              <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start', padding: 20, borderRadius: 14, background: '#FDECEA' }}>
                <Icon name="alert" size={40} color="#B3261E" />
                <div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: '#7A1C14' }}>Impossible de charger les résultats</div>
                  <div style={{ marginTop: 6, fontSize: 20, color: '#7A1C14' }}>La connexion semble interrompue. Vos filtres sont conservés.</div>
                  <div style={{ display: 'inline-block', marginTop: 14, padding: '10px 20px', borderRadius: 10, background: '#B3261E', color: '#fff', fontWeight: 700, fontSize: 19 }}>Réessayer</div>
                </div>
              </div>
            </StateBox>
          </TabPane>
          <TabPane id="Contenu long">
            <StateBox>
              <div style={{ display: 'flex', gap: 18 }}>
                <Cover fid="ui" w={70} h={100} t="" c1="#4D6B8A" c2="#22344A" />
                <div style={{ maxWidth: 560 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: TL.ink, lineHeight: 1.3 }}>Histoire de la littérature française du XXe siècle, de l’existentialisme au nouveau roman (tome 2)</div>
                  <div style={{ fontSize: 18, color: TL.soft, marginTop: 4 }}>Collectif sous la direction de Marie-Christine Lefebvre-Desrosiers</div>
                </div>
              </div>
              <div style={{ marginTop: 26, fontSize: 20, color: C.muted }}>Deux lignes puis points de suspension ? Retour à la ligne ? Quelle hauteur de ligne ?</div>
            </StateBox>
          </TabPane>
          <TabPane id="Hors ligne">
            <StateBox>
              <div style={{ padding: '10px 16px', borderRadius: 10, background: '#FFF4D6', color: '#7A5A00', fontSize: 20, fontWeight: 600 }}>Hors ligne · résultats du 26 novembre, 18 h 02</div>
              <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14, opacity: 0.7 }}>
                {BOOKS.slice(0, 2).map((bk) => (
                  <div key={bk.t} style={{ display: 'flex', gap: 16 }}>
                    <Cover fid="ui" w={56} h={80} t="" c1={bk.c1} c2={bk.c2} />
                    <div style={{ fontSize: 20, fontWeight: 700, color: TL.ink }}>{bk.t}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 18, fontSize: 19, color: C.muted }}>« Réserver » désactivé, avec une explication.</div>
            </StateBox>
          </TabPane>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card tone="grey" icon="list" title="À demander pour chaque écran">
            Chargement · vide · erreur · succès · contenu long · désactivé · focus · hors ligne · sans droits.
          </Card>
          <Callout title="Votre rôle" tone="yellow" size={21}>
            Si l’état n’est pas dessiné, proposez-le en wireframe plutôt que de l’improviser seul dans le code.
          </Callout>
        </div>
      </div>
    </Tabs>
  </Frame>
);

// ─── Accessibility at implementation ────────────────────────────────────────
const M7_A11y: Page = () => (
  <Frame mod={7}>
    <Title>L’accessibilité se joue dans le code</Title>
    <Lede>Le design en pose les bases (contraste, tailles, ordre) ; le code la rend réelle.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
      {(
        [
          ['code', 'HTML sémantique', '<button>, <nav>, <h1>…<h3>, <label> : le lecteur d’écran comprend la page.'],
          ['keyboard', 'Clavier', 'Tout se fait au clavier, dans un ordre logique, focus toujours visible.'],
          ['image', 'Alternatives', 'alt utile sur les images informatives, alt="" sur les décoratives.'],
          ['contrast', 'Contraste et couleur', '4,5 : 1 pour le texte, jamais la couleur seule.'],
          ['pointer', 'Cibles', '24 × 24 px minimum (WCAG 2.2), 44 px recommandés sur mobile.'],
          ['sparkles', 'Mouvement', 'prefers-reduced-motion respecté, pas de clignotement.'],
        ] as [IconName, string, string][]
      ).map(([ic, t, s], i) => (
        <Card key={t} cls={A.in} tone="blue" icon={ic} title={t} style={{ height: 230, ...dl(100 + i * 90) }}>
          {s}
        </Card>
      ))}
    </div>
    <Callout cls={A.in} title="Le cadre" tone="rasp" icon="shield" size={22} style={{ position: 'absolute', left: 120, top: 820, width: 1680, ...dl(700) }}>
      WCAG 2.2 niveau AA ; en France le RGAA pour le secteur public ; l’EAA européen depuis le 28 juin 2025. ARIA en dernier recours : d’abord le bon élément HTML.
    </Callout>
  </Frame>
);

// ─── Accessibility simulator ────────────────────────────────────────────────
// The same results page, coded carelessly or accessibly; seen through several
// kinds of vision, navigated with Tab, read by a (simulated) screen reader.
type AVision = 'normal' | 'deut' | 'prot' | 'achro' | 'low';
type ALine = { id: string; say: string; focus?: boolean; bad?: boolean };
const A_FILTER: Record<AVision, string> = {
  normal: 'none',
  deut: `url(#${P}-deut)`,
  prot: `url(#${P}-prot)`,
  achro: 'grayscale(1)',
  low: 'blur(2.2px) contrast(0.8)',
};

const a11yLines = (good: boolean, colorOnly: boolean): ALine[] =>
  good
    ? [
        { id: 'h2', say: '« Résultats pour camus », titre de niveau 2' },
        { id: 'search', say: '« Rechercher un livre », zone de recherche', focus: true },
        { id: 'img1', say: '« Couverture de L’Étranger », image' },
        { id: 'h3a', say: '« L’Étranger », titre de niveau 3' },
        { id: 'link1', say: '« Albert Camus », lien', focus: true },
        { id: 'st1', say: '« Disponible »' },
        { id: 'btn1', say: '« Réserver L’Étranger », bouton', focus: true },
        { id: 'h3b', say: '« La Peste », titre de niveau 3' },
        { id: 'st2', say: '« Indisponible »' },
        { id: 'btn2', say: '« Rejoindre la liste d’attente », bouton', focus: true },
      ]
    : [
        { id: 'h2', say: '« Résultats pour camus » (simple texte, pas un titre)', bad: true },
        { id: 'search', say: 'zone d’édition, « Titre, auteur… » (aucun libellé)', focus: true, bad: true },
        { id: 'img1', say: '« couverture-etranger point jpg », image', bad: true },
        { id: 'h3a', say: '« L’Étranger »' },
        { id: 'link1', say: '« Albert Camus », lien', focus: true },
        { id: 'st1', say: colorOnly ? '… rien : le point vert n’est pas lu' : '« Disponible »', bad: colorOnly },
        { id: 'btn1', say: '« Réserver » (une div : ni bouton, ni Tab)', bad: true },
        { id: 'h3b', say: '« La Peste »' },
        { id: 'st2', say: colorOnly ? '… rien : le point rouge n’est pas lu' : '« Indisponible »', bad: colorOnly },
        { id: 'btn2', say: '« Rejoindre la liste d’attente » (une div)', bad: true },
      ];

const A11ySim = () => {
  const [good, setGood] = useState(false);
  const [vision, setVision] = useState<AVision>('normal');
  const [colorOnly, setColorOnly] = useState(true);
  const [noOutline, setNoOutline] = useState(true);
  const [foc, setFoc] = useState<string | null>(null);
  const lines = a11yLines(good, colorOnly);
  const order = lines.filter((l) => l.focus).map((l) => l.id);
  const tab = (dir: 1 | -1) => {
    const i = foc ? order.indexOf(foc) : -1;
    const n = i < 0 ? (dir === 1 ? 0 : order.length - 1) : (i + dir + order.length) % order.length;
    setFoc(order[n]);
  };
  const ring = (id: string): CSSProperties => (foc === id && !noOutline ? { outline: `3px solid ${C.blue}`, outlineOffset: 3 } : {});
  const showOutline = !noOutline;
  const issues = lines.filter((l) => l.bad).length + (noOutline ? 1 : 0) + (good && colorOnly ? 1 : 0);
  const st = (ok: boolean) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 15, fontWeight: 700, color: ok ? '#2E9E5B' : '#D64545' }}>
      <span style={{ width: 13, height: 13, borderRadius: 99, background: ok ? '#2E9E5B' : '#D64545' }} />
      {colorOnly ? null : ok ? 'Disponible' : 'Indisponible'}
    </span>
  );
  const btn = (id: string, label: string) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', height: 38, padding: '0 16px', borderRadius: 10, background: TL.green, color: '#fff', fontWeight: 700, fontSize: 15, ...ring(id) }}>{label}</span>
  );
  const item = (n: 1 | 2) => {
    const bk = n === 1 ? BOOKS[0] : BOOKS[1];
    return (
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '14px 0', borderTop: `1px solid ${TL.line}` }}>
        {n === 1 && !good ? (
          <div style={{ width: 62, height: 88, borderRadius: 6, background: `linear-gradient(160deg, ${bk.c1}, ${bk.c2})` }} />
        ) : (
          <Cover fid="ui" w={62} h={88} t="" c1={bk.c1} c2={bk.c2} />
        )}
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: '"Georgia", serif', fontWeight: 700, fontSize: 21, color: TL.ink }}>{bk.t}</div>
          <div style={{ marginTop: 2, fontSize: 15 }}>
            <span style={{ color: '#1A5FB4', textDecoration: 'underline', borderRadius: 4, ...ring(`link${n}`) }}>{bk.a}</span>
            <span style={{ color: TL.soft }}> · {bk.y}</span>
          </div>
          <div style={{ marginTop: 6 }}>{st(bk.ok)}</div>
        </div>
        {btn(`btn${n}`, bk.ok ? 'Réserver' : 'Liste d’attente')}
      </div>
    );
  };
  return (
    <>
      <svg width={0} height={0} style={{ position: 'absolute' }} aria-hidden>
        <filter id={`${P}-deut`}>
          <feColorMatrix type="matrix" values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0" />
        </filter>
        <filter id={`${P}-prot`}>
          <feColorMatrix type="matrix" values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0" />
        </filter>
      </svg>
      {/* the page */}
      <div className={A.in} style={{ position: 'absolute', left: 120, top: 270, width: 760, height: 650, boxSizing: 'border-box', background: '#fff', borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, overflow: 'hidden', ...dl(100) }}>
        <div style={{ height: 40, background: '#EEF0F3', display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px' }}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
            <span key={c} style={{ width: 12, height: 12, borderRadius: 99, background: c }} />
          ))}
          <span style={{ marginLeft: 14, flex: 1, height: 24, borderRadius: 8, background: '#fff', fontSize: 13, color: C.muted, display: 'flex', alignItems: 'center', padding: '0 12px' }}>bouquin.val-dorme.fr/recherche?q=camus</span>
        </div>
        <div style={{ padding: '18px 30px', filter: A_FILTER[vision], transition: 'filter 400ms ease' }}>
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 25, color: TL.ink }}>Résultats pour « camus »</div>
          <div style={{ marginTop: 14 }}>
            {good ? <div style={{ fontSize: 15, fontWeight: 600, color: TL.ink, marginBottom: 6 }}>Rechercher un livre</div> : null}
            <div style={{ height: 44, borderRadius: 10, boxShadow: `inset 0 0 0 2px ${foc === 'search' ? C.blue : TL.line}`, display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 16, color: '#A3ABA7', ...ring('search') }}>Titre, auteur…</div>
          </div>
          <div style={{ marginTop: 14 }}>
            {item(1)}
            {item(2)}
          </div>
          <div style={{ marginTop: 10, fontSize: 15, color: TL.soft }}>Retrait possible à la médiathèque centrale ou à l’annexe Jaurès.</div>
        </div>
      </div>
      {/* controls */}
      <div className={A.right} style={{ position: 'absolute', left: 930, top: 270, width: 870, display: 'flex', flexDirection: 'column', gap: 14, ...dl(250) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ width: 96, fontFamily: display, fontWeight: 800, fontSize: 20, color: C.ink }}>Code</span>
          <Seg
            options={[
              ['bad', 'Négligé'],
              ['good', 'Accessible'],
            ]}
            value={good ? 'good' : 'bad'}
            onChange={(v) => {
              setGood(v === 'good');
              setColorOnly(v === 'bad');
              setNoOutline(v === 'bad');
              setFoc(null);
            }}
            tone={good ? 'green' : 'coral'}
            size={18}
          />
          <span key={issues} className={A.pop} style={{ marginLeft: 'auto', padding: '6px 14px', borderRadius: 99, background: issues ? T.coral.bg : T.green.bg, color: issues ? T.coral.fg : T.green.fg, fontWeight: 700, fontSize: 18 }}>
            {issues ? `${issues} problèmes` : 'Aucun problème'}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ width: 96, fontFamily: display, fontWeight: 800, fontSize: 20, color: C.ink }}>Vision</span>
          <Seg
            options={[
              ['normal', 'Normale'],
              ['deut', 'Deutéranopie'],
              ['prot', 'Protanopie'],
              ['achro', 'Achromatopsie'],
              ['low', 'Basse vision'],
            ]}
            value={vision}
            onChange={setVision}
            tone="blue"
            size={16}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 30, paddingLeft: 112 }}>
          <Toggle on={colorOnly} onChange={setColorOnly} label="Statut : couleur seule" tone="coral" size={18} />
          <Toggle on={noOutline} onChange={setNoOutline} label={<code style={{ fontFamily: mono, fontSize: 17 }}>outline: none</code>} tone="coral" size={18} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 112 }}>
          <Btn ghost tone="blue" size={18} onClick={() => tab(-1)}>
            ⇧ Tab
          </Btn>
          <Btn tone="blue" icon="keyboard" size={18} onClick={() => tab(1)}>
            Tab ⇥
          </Btn>
          <span style={{ fontSize: 17, color: C.muted }}>{order.length} éléments atteignables au clavier</span>
        </div>
        <div style={{ borderRadius: 16, background: '#1B2027', padding: '16px 20px', color: '#E8ECF1' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#9AA6B4' }}>
            <Icon name="mic" size={20} color="#9AA6B4" /> Lecteur d’écran (simulation)
          </div>
          <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 3 }}>
            {lines.map((l) => {
              const on = foc === l.id;
              return (
                <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '3px 10px', borderRadius: 8, fontSize: 17, lineHeight: 1.35, background: on ? '#2D5BD0' : 'transparent', color: l.bad ? '#FF9B85' : on ? '#fff' : '#CFD6DE', transition: 'background 200ms' }}>
                  <span style={{ width: 18, flex: 'none', color: l.focus ? '#7FB0FF' : '#56606C' }}>{l.focus ? '⇥' : '·'}</span>
                  {l.say}
                </div>
              );
            })}
          </div>
        </div>
        {foc && !showOutline ? <div style={{ fontSize: 18, color: T.coral.fg, fontWeight: 600 }}>Le focus est sur « {(lines.find((l) => l.id === foc)?.say ?? '').replace(/[«»]/g, '').split(',')[0].trim()} »… mais rien ne le montre à l’écran.</div> : null}
      </div>
    </>
  );
};

const M7_A11ySim: Page = () => (
  <Frame mod={7} kind="demo">
    <Title>Simulateur : la même page, vécue autrement</Title>
    <Lede>Changez la vision, naviguez au clavier, écoutez le lecteur d’écran. Puis passez le code en « Accessible ».</Lede>
    <A11ySim />
  </Frame>
);

// ─── Exercise: review accessibility in code ─────────────────────────────────
const M7_A11yEx: Page = () => (
  <Frame mod={7} kind="exercice">
    <Title>Exercice · Revue de code accessibilité</Title>
    <Lede>Cinq défauts dans ce fragment de la fiche livre. Annoncez-les : j’ouvre la pastille.</Lede>
    <Code cls={A.in} size={24} style={{ position: 'absolute', left: 120, top: 300, width: 1100, boxSizing: 'border-box', padding: '28px 34px', lineHeight: 2.1, ...dl(100) }}>
      &lt;<Jk>img</Jk> src=<Js>"couverture-etranger.jpg"</Js>&gt;
      {'\n'}&lt;<Jk>input</Jk> placeholder=<Js>"Rechercher"</Js>&gt;
      {'\n'}&lt;<Jk>span</Jk> class=<Js>"dispo"</Js> style=<Js>"color: green"</Js>&gt;●&lt;/<Jk>span</Jk>&gt;
      {'\n'}&lt;<Jk>div</Jk> class=<Js>"btn"</Js> onclick=<Js>"reserver()"</Js>&gt;Réserver&lt;/<Jk>div</Jk>&gt;
      {'\n'}
      {'\n'}<Jk>.btn</Jk>:focus {'{'} outline: <Jn>none</Jn>; {'}'}
    </Code>
    <Callout cls={A.in} title="Outils" tone="blue" icon="gear" size={21} style={{ position: 'absolute', left: 120, top: 720, width: 1100, ...dl(300) }}>
      Le panneau Accessibilité des outils de développement, un linter (eslint-plugin-jsx-a11y), un test au clavier seul, et un lecteur d’écran (NVDA, VoiceOver).
    </Callout>
    <HotspotBoard x={1270} y={262} w={530} title="Les cinq défauts" intro={<Hint>Cliquez les pastilles 1 à 5 sur le code : chaque défaut s’explique ici.</Hint>}>
      <Hotspot n={1} x={1180} y={352} title="Image sans alternative">
        alt="Couverture de L’Étranger" si elle informe ; alt="" si le titre suit déjà.
      </Hotspot>
      <Hotspot n={2} x={1180} y={402} title="Champ sans libellé">
        Le placeholder disparaît et n’est pas un libellé : &lt;label&gt; visible ou aria-label.
      </Hotspot>
      <Hotspot n={3} x={1180} y={452} title="La couleur seule">
        Un point vert n’est ni lu ni perçu par tous : écrire « Disponible ».
      </Hotspot>
      <Hotspot n={4} x={1180} y={502} title="Une div cliquable">
        Ni focalisable, ni annoncée comme bouton : &lt;button type="button"&gt;.
      </Hotspot>
      <Hotspot n={5} x={1180} y={602} title="Focus supprimé">
        Les utilisateurs du clavier ne savent plus où ils sont : styler :focus-visible.
      </Hotspot>
    </HotspotBoard>
  </Frame>
);

// ─── Handoff checklist ──────────────────────────────────────────────────────
const M7_Handoff: Page = () => (
  <Frame mod={7} kind="exercice">
    <Title>La passation (handoff) : la liste à vérifier</Title>
    <Lede>Avant de coder un écran, passez la maquette au crible. Ce qui manque devient une question, pas une supposition.</Lede>
    <Checklist style={{ position: 'absolute', left: 120, top: 300, width: 1680 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 540px', gap: 14, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <CheckItem id="h1" size={22} tone="blue">Frames et composants nommés</CheckItem>
          <CheckItem id="h2" size={22} tone="blue">Variables utilisées, pas de valeurs en dur</CheckItem>
          <CheckItem id="h3" size={22} tone="blue">Tous les états dessinés</CheckItem>
          <CheckItem id="h4" size={22} tone="blue">Comportement responsive décrit</CheckItem>
          <CheckItem id="h5" size={22} tone="blue">Contenus réels, y compris longs</CheckItem>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <CheckItem id="h6" size={22} tone="blue">Interactions et animations précisées</CheckItem>
          <CheckItem id="h7" size={22} tone="blue">Ressources exportables (SVG)</CheckItem>
          <CheckItem id="h8" size={22} tone="blue">Ordre de tabulation, libellés, alt</CheckItem>
          <CheckItem id="h9" size={22} tone="blue">Messages d’erreur rédigés</CheckItem>
          <CheckItem id="h10" size={22} tone="blue">Questions ouvertes listées</CheckItem>
        </div>
        <CheckScore
          max={10}
          label="Maquette prête à coder ?"
          levels={[
            { min: 0, text: 'Pas encore : une revue à deux s’impose.', tone: 'coral' },
            { min: 6, text: 'Presque : listez les questions restantes.', tone: 'yellow' },
            { min: 9, text: 'Prête : bon développement !', tone: 'green' },
          ]}
        />
      </div>
    </Checklist>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 740, ...dl(400) }}>
      Copiez cette liste dans le modèle de vos tickets : elle sert à chaque fonctionnalité.
    </Hint>
  </Frame>
);

// ─── AI & design-to-code ────────────────────────────────────────────────────
const M7_AI: Page = () => (
  <Frame mod={7}>
    <Title>L’IA entre la maquette et le code</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="violet" icon="plug" title="L’assistant lit la maquette" style={{ height: 360, ...dl(100) }}>
        Via un serveur MCP (celui de Figma en Dev Mode, par exemple), un assistant de code accède aux composants, variables et mises en page de la frame sélectionnée.
      </Card>
      <Card cls={A.in} tone="rasp" icon="sparkles" title="Du prompt au prototype" style={{ height: 360, ...dl(220) }}>
        Des outils génèrent un prototype codé à partir d’une description ou d’une maquette (Figma Make et d’autres). Utile pour un premier jet.
      </Card>
      <Card cls={A.in} tone="green" icon="checkCircle" title="Ce que vous vérifiez" style={{ height: 360, ...dl(340) }}>
        HTML sémantique, accessibilité, usage des tokens et des composants existants, responsive, états, performance. Comme une revue de code.
      </Card>
    </div>
    <Callout cls={A.in} title="Notre position" tone="yellow" icon="alert" size={24} style={{ position: 'absolute', left: 120, top: 630, width: 1680, ...dl(500) }}>
      L’IA accélère la traduction, pas la compréhension des utilisateurs. Plus votre maquette est propre (auto layout, variables, noms), meilleur est le code généré.
    </Callout>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 790, ...dl(700) }}>
      Outils et offres vérifiés en novembre 2026 : ils évoluent vite, revérifiez avant chaque session.
    </Verified>
  </Frame>
);

const M7_Qcm: Page = () => (
  <QcmPage
    mod={7}
    n={7}
    title="Tokens"
    q="La maquette utilise un gris #9AA0A6 en dur pour les textes secondaires, à six endroits. Que faites-vous côté code ?"
    explain="Une valeur répétée est un token qui s’ignore. On crée (ou réutilise) un token sémantique, et on le signale au design pour que la maquette utilise la même variable. Au passage, on vérifie le contraste."
  >
    <Opt why="Piège ! Six copies de la même valeur : le jour où elle change, vous en oublierez une.">Copier la valeur hexadécimale à chaque endroit</Opt>
    <Opt why="Piège ! Une décision de design prise seule dans le code : le fossé se creuse.">Choisir un gris proche qui vous paraît mieux</Opt>
    <Opt why="Piège ! Le gris le plus proche d’un framework n’est pas celui de votre design system.">Utiliser le gris le plus proche de votre framework CSS</Opt>
    <Opt ok why="Oui : --color-text-secondary, partagé avec Figma. Et vérifiez son contraste : #9AA0A6 sur blanc ne fait qu’environ 2,6 : 1.">Créer ou réutiliser un token sémantique, et le signaler au design</Opt>
  </QcmPage>
);

const M7_Synth: Page = () => (
  <SynthPage mod={7} title="Module 7 · Ce qu’il faut retenir" poste={<>Proposez une revue design + développement de trente minutes sur la prochaine fonctionnalité, avec la liste de passation en support.</>}>
    <SynthRow n={1} tone="grey" d={100}>
      <strong>Collaborer tôt</strong> : revue à chaque étape, pas seulement à la recette.
    </SynthRow>
    <SynthRow n={2} tone="grey" d={220}>
      <strong>Tokens et composants</strong> : le même vocabulaire dans Figma et dans le code.
    </SynthRow>
    <SynthRow n={3} tone="grey" d={340}>
      Demander les <strong>états oubliés</strong> et le <strong>responsive</strong>.
    </SynthRow>
    <SynthRow n={4} tone="grey" d={460}>
      L’<strong>accessibilité</strong> se code : sémantique, clavier, alternatives.
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M7_Section, M7_Gap, M7_Collab, M7_Tokens, M7_Inspect, M7_AutoToFlex, M7_Components, M7_Responsive, M7_States, M7_A11y, M7_A11ySim, M7_A11yEx, M7_Handoff, M7_AI, M7_Qcm, M7_Synth];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 7 (13:30 – 14:40)

OBJECTIF — Annoncer le module le plus proche du quotidien des participants.

DIRE — « On a conçu, prototypé, testé. Reste le moment où tout peut se perdre : le passage au code. On va voir comment collaborer, parler le même langage, et livrer aussi ce que la maquette ne montrait pas. »

TRANSITION — « D'abord, le constat. »`,
  `⏱ 3 min

OBJECTIF — Nommer les frustrations des deux côtés, sans accuser.

DIRE — Lisez les deux colonnes. « Ça vous parle ? » Écoutez deux témoignages (par prénom).

À SOULIGNER — « La cause n'est presque jamais la compétence : c'est une collaboration trop tardive, et deux vocabulaires. Les deux se corrigent. »

TRANSITION — « Collaborer quand ? À chaque étape. »`,
  `⏱ 4 min

OBJECTIF — Montrer les moments de collaboration.

ANIMATION — Une étape par clic (→ beat 1 à → beat 5).

DIRE — Commentez chaque étape avec la question que le développeur y apporte : « Cette donnée existe-t-elle dans l'API ? » au wireframe ; « Cette animation tiendra-t-elle sur un téléphone d'entrée de gamme ? » au prototype ; la revue côte à côte en développement.

TRANSITION — « Le premier outil d'un langage commun : les tokens. »`,
  `⏱ 5 min

OBJECTIF — Expliquer les trois niveaux de tokens et leur chaîne de production.

DIRE — « Primitifs : la palette brute. Sémantiques : le rôle — "couleur d'action principale". Composants : l'usage précis. Pourquoi trois niveaux ? Pour changer de marque ou passer en mode sombre en ne touchant qu'aux sémantiques. »

« Le format : celui du groupe communautaire du W3C sur les design tokens, dont la première version stable est sortie en 2025. Un outil comme Style Dictionary génère le CSS, mais aussi Swift pour iOS ou Kotlin pour Android. Dans Figma, les variables s'exportent par plugin ou par l'API. »

TRANSITION — « Comment lire une maquette ? »`,
  `⏱ 4 min · DÉMO

OBJECTIF — Savoir extraire l'information d'une maquette, avec ou sans Dev Mode.

ANIMATION — Cliquez les pastilles 1 à 4. Les explications s'affichent dans le panneau à côté de l'interface, jamais dessus ; elles s'accumulent. Puis, si possible, montrez-le en vrai dans Figma.

DIRE — « Alt au survol pour mesurer ; le composant et ses propriétés ; le nom de la variable plutôt que la valeur ; l'export des ressources. Le Dev Mode ajoute une vue dédiée, mais sur les offres payantes. Sans lui, on a déjà l'essentiel. »

À VÉRIFIER — Ce que l'offre gratuite donne en lecture (figma.com/pricing).

TRANSITION — « Concrètement, du composant Figma au composant React. »`,
  `⏱ 5 min

OBJECTIF — Montrer la traduction ligne à ligne d'une carte.

ANIMATION — Une correspondance par clic (→ beat 1 à → beat 4). Le code apparaît en bas.

DIRE — « Chaque réglage d'auto layout a son équivalent CSS. Remarquez l'image : alt vide, car le titre suit juste après — l'annoncer deux fois serait du bruit pour un lecteur d'écran. »

TRANSITION — « Et à l'échelle d'une bibliothèque ? »`,
  `⏱ 4 min

OBJECTIF — Aligner les bibliothèques de composants.

DIRE — Parcourez le tableau. « Mêmes noms, mêmes propriétés. Storybook est le catalogue vivant côté code ; c'est souvent là que designers et développeurs se retrouvent. »

SOURCE DE VÉRITÉ — À décider ensemble ; souvent : le code pour le comportement, Figma pour l'intention.

TRANSITION — « Ce que la maquette dit rarement : le responsive. »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Faire comprendre qu'il faut spécifier le comportement entre les tailles.

ANIMATION — Faites glisser de 320 à 1440 : la grille passe de 1 à 2 à 3 colonnes. Arrêtez-vous vers 590 et 610 : « Qu'est-ce qui doit se passer juste avant le point de rupture ? »

DIRE — « La maquette montre souvent 390 et 1440. Entre les deux, c'est vous qui décidez… à moins de poser la question. Les contraintes et l'auto layout de Figma, plus quelques notes, suffisent : largeurs min et max, nombre de colonnes, ce qui disparaît. »

TRANSITION — « Ce que la maquette oublie aussi : les états. »`,
  `⏱ 5 min · DÉMO

OBJECTIF — Rendre visibles les états non dessinés.

ANIMATION — Cliquez chaque onglet. « Votre maquette prévoit-elle cet état ? » Écoutez deux réponses.

DIRE — Chargement (squelette plutôt que rouet), vide (une suggestion, pas un cul-de-sac), erreur (ce qui s'est passé, ce qui est conservé, quoi faire), contenu long (règle de coupure), hors ligne (données datées, actions désactivées et expliquées).

VOTRE RÔLE — Proposer l'état en wireframe plutôt que l'improviser seul.

TRANSITION — « L'accessibilité, enfin, se joue dans le code. »`,
  `⏱ 4 min

OBJECTIF — Donner les six chantiers d'accessibilité côté code et le cadre réglementaire.

DIRE — Une phrase par carte. Insistez : « Le bon élément HTML fait 80 % du travail : un button est focalisable, activable au clavier, annoncé comme bouton. ARIA, c'est en dernier recours. »

CADRE — WCAG 2.2 AA ; RGAA en France pour le secteur public ; Acte européen sur l'accessibilité depuis le 28 juin 2025 pour de nombreux services numériques.

TRANSITION — « À vous de jouer : revue de code. »`,
  `⏱ 6 min · DÉMO INTERACTIVE

OBJECTIF — Faire vivre l'accessibilité : ce qui est invisible dans la maquette devient flagrant quand on change de vision, de clavier, de « lecteur ».

DÉMO — La page démarre en code « Négligé » (le badge compte les problèmes).
1. Vision : « Deutéranopie », puis « Protanopie ». Avec « Statut : couleur seule », les points vert et rouge se confondent : « Pour environ 8 % des hommes, ces deux livres sont dans le même état. » Désactivez « couleur seule » : le mot sauve l'information. « Basse vision » : le petit texte gris disparaît en premier.
2. Clavier : « Tab ⇥ » plusieurs fois. Seuls 2 éléments sont atteignables : les boutons « Réserver » (des div) sont sautés ; et avec outline: none, on ne voit pas où l'on est.
3. Lecteur d'écran : lisez le panneau. « couverture-etranger point jpg », un champ sans nom, un titre qui n'est pas un titre.
4. Passez en « Accessible » : 4 éléments au clavier, focus visible, chaque élément annoncé avec son rôle. Rejouez Tab.

DIRE — « Rien de tout ça ne se voit sur une maquette. Tout se joue dans le HTML : le bon élément, un libellé, un alt, un focus visible. »

TRANSITION — « À vous de jouer les relecteurs. »`,
  `⏱ 6 min · EXERCICE (repérage)

OBJECTIF — Repérer les défauts d'accessibilité les plus fréquents.

ANIMATION — « Cinq défauts. Annoncez-les. » Pour chaque bonne réponse (par prénom), ouvrez la pastille correspondante : le défaut et sa correction s'affichent dans le panneau de droite, à côté du code. Les explications s'affichent dans le panneau à côté de l'interface, jamais dessus ; elles s'accumulent.

LES CINQ — image sans alt ; champ sans libellé ; couleur seule ; div cliquable ; focus supprimé.

OUTILS — Panneau Accessibilité du navigateur, eslint-plugin-jsx-a11y, test au clavier seul (Tab, Entrée, Espace, Échap), lecteur d'écran (NVDA sous Windows, VoiceOver sous macOS et iOS).

TRANSITION — « Pour ne rien oublier : la liste de passation. »`,
  `⏱ 4 min · EXERCICE (liste)

ANIMATION — Pensez à une maquette de votre projet actuel. Lisez chaque critère ; chacun compte pour soi. Cochez à l'écran pour illustrer. Commentez le score : « Combien d'entre vous dépassent 6 ? » (réponse au micro, deux ou trois personnes).

DIRE — « Ce qui manque devient une question au designer, pas une supposition. Copiez cette liste dans vos modèles de tickets. »

LOGISTIQUE — Collez la liste dans le Chat.

TRANSITION — « Et l'IA dans tout ça ? »`,
  `⏱ 3 min

OBJECTIF — Situer l'IA dans le passage design → code, avec une position claire.

DIRE — « Deux usages en plein essor : un assistant de code qui lit la maquette via un serveur MCP — Figma en propose un avec le Dev Mode — et la génération d'un prototype codé à partir d'une description. Utile pour un premier jet. Mais vous relisez comme une revue de code : sémantique, accessibilité, tokens, responsive, états. »

À SOULIGNER — « Plus la maquette est propre — auto layout, variables, noms —, meilleur est le code généré. Tout ce qu'on a vu sert aussi à ça. »

À VÉRIFIER AVANT CHAQUE SESSION — Les outils et leurs offres.

TRANSITION — « Une question. »`,
  `⏱ 2 min · QCM

RÉPONSE — D : token sémantique, signalé au design. Bonus : #9AA0A6 sur blanc ≈ 2,6 : 1, insuffisant pour du texte.

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points.

TRANSITION — « Pause de 15 minutes. Ensuite, le dernier atelier : tester votre prototype et l'améliorer. »`,
];
// @@NOTES-END
