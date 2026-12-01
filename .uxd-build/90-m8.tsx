// ═══ Module 8 · Atelier 2 · Test utilisateur et itération (14:55–16:40) ═════

const M8_Section: Page = () => (
  <Section n={8} kind="atelier" title="Atelier 2 · Test utilisateur et itération" sub="Préparer un test, analyser les retours de cinq lecteurs, corriger votre prototype : la version 2 de Bouquin." dur="1 h 45">
    <SecItem n={1}>Votre plan de test</SecItem>
    <SecItem n={2}>Analyser les retours de cinq testeurs</SecItem>
    <SecItem n={3}>Prioriser et corriger : la v2</SecItem>
    <SecItem n={4}>Restitution avant / après</SecItem>
  </Section>
);

const M8_Context: Page = () => (
  <Frame mod={8} kind="atelier">
    <Title>Comment se déroule cet atelier</Title>
    <Lede>Chacun sur son poste, sur son propre prototype. Les retours de testeurs sont fournis : cinq séances menées sur un prototype de Bouquin proche du vôtre.</Lede>
    <Chain
      x={150}
      y={330}
      size={120}
      gap={210}
      items={[
        { icon: 'list', tone: 'yellow', label: 'A · Planifier', sub: '15 min · votre plan de test' },
        { icon: 'search', tone: 'yellow', label: 'B · Analyser', sub: '25 min · cinq comptes rendus' },
        { icon: 'loop', tone: 'yellow', label: 'C · Itérer', sub: '35 min · votre prototype v2' },
        { icon: 'mic', tone: 'rasp', label: 'Restituer', sub: '12 min · 2 ou 3 volontaires' },
      ]}
    />
    <div style={{ position: 'absolute', left: 120, top: 640, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
      <Card cls={A.in} tone="teal" icon="book" title="Les comptes rendus" style={dl(600)}>
        Dans le Chat et dans votre guide : observations, citations, réussite, temps, facilité, pour cinq testeurs.
      </Card>
      <Card cls={A.in} tone="rasp" icon="users" title="Et le vrai test ?" style={dl(750)}>
        Après la formation : faites passer votre v2 à 3 à 5 personnes de votre entourage, avec le plan rédigé aujourd’hui.
      </Card>
    </div>
  </Frame>
);

// ─── The five reports ───────────────────────────────────────────────────────
type Rep = { id: string; who: string; ctx: string; t1: string; t2: string; seq: string; obs: string[] };
const REPORTS: Rep[] = [
  { id: 'Claire', who: 'Claire, 67 ans', ctx: 'Android, police agrandie', t1: 'Réussie avec difficulté · 2 min 40', t2: 'Échec : cherche dans « Profil »', seq: '3 / 7', obs: ['15 s sur l’accueil : « Où est-ce que je tape ? »', 'Panneau de retrait : « Jaurès, c’est la rue Jaurès ? C’est loin ? »', 'Confirmation relue deux fois : « Donc c’est réservé ? Quand est-ce que j’y vais ? »'] },
  { id: 'Yanis', who: 'Yanis, 24 ans', ctx: 'iPhone, dans le tram', t1: 'Réussie · 38 s', t2: 'Réussie · 20 s', seq: '6 / 7', obs: ['« Disponible, ça veut dire en rayon maintenant, ou réservable ? »', 'Voudrait réserver depuis la liste, sans ouvrir la fiche', 'Ne lit pas la confirmation, ferme l’appli'] },
  { id: 'Mounir', who: 'Mounir, 41 ans', ctx: 'Réserve pour ses enfants', t1: 'Réussie · 1 min 30', t2: 'Réussie · 45 s', seq: '5 / 7', obs: ['Cherche un filtre « Jeunesse » : n’en trouve pas', 'Choisit la médiathèque centrale sans lire : « C’était coché ? »', '« L’annexe, c’est celle près de l’école ? »'] },
  { id: 'Sophie', who: 'Sophie, 35 ans', ctx: 'Basse vision, zoom système', t1: 'Réussie · 2 min', t2: 'Échec : ne trouve pas « Mes prêts »', seq: '3 / 7', obs: ['« Le gris du résumé, je ne le lis pas »', 'Texte agrandi : le bouton Réserver passe sous la barre d’onglets', '« Le point vert, ça veut dire quoi ? »'] },
  { id: 'Lucien', who: 'Lucien, 72 ans', ctx: 'Petit smartphone, peu d’usage', t1: 'Échec : abandon après 3 min', t2: 'Non passée', seq: '2 / 7', obs: ['Touche « Nouveautés » en pensant chercher', 'Ne reconnaît pas le champ de recherche (« C’est un titre ? »)', '« Je préfère téléphoner à la médiathèque. »'] },
];

const M8_Retours: Page = () => (
  <Frame mod={8} kind="cas">
    <Title>Les retours de cinq testeurs</Title>
    <Lede>Tâche 1 : réserver L’Étranger à l’annexe la plus proche. Tâche 2 : prolonger un prêt qui arrive à échéance.</Lede>
    <Tabs initial="Claire" cls={A.in} style={{ position: 'absolute', left: 120, top: 290, width: 1680, ...dl(100) }}>
      <div style={{ display: 'flex', gap: 10 }}>
        {REPORTS.map((r) => (
          <TabBtn key={r.id} id={r.id} tone="yellow" icon="user" />
        ))}
      </div>
      {REPORTS.map((r) => (
        <TabPane key={r.id} id={r.id}>
          <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '520px 1fr', gap: 28 }}>
            <div style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 28px' }}>
              <div style={{ fontFamily: display, fontWeight: 800, fontSize: 32, color: C.ink }}>{r.who}</div>
              <div style={{ fontSize: 21, color: C.soft }}>{r.ctx}</div>
              <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 21, color: C.ink }}>
                <div>
                  <strong>Tâche 1</strong> · {r.t1}
                </div>
                <div>
                  <strong>Tâche 2</strong> · {r.t2}
                </div>
                <div>
                  <strong>Facilité perçue</strong> · {r.seq}
                </div>
              </div>
            </div>
            <div style={{ background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: SHADOW, padding: '24px 28px' }}>
              <Eyebrow c={modFg(8)}>Observations et citations</Eyebrow>
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {r.obs.map((o) => (
                  <Bullet key={o} size={24} tone="yellow">
                    {o}
                  </Bullet>
                ))}
              </div>
            </div>
          </div>
        </TabPane>
      ))}
    </Tabs>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 860, ...dl(400) }}>
      Les cinq comptes rendus complets sont dans le Chat et dans votre guide du participant.
    </Hint>
  </Frame>
);

// ─── Step A ─────────────────────────────────────────────────────────────────
const M8_A2a: Page = () => (
  <AtelierPage
    mod={8}
    n="Atelier 2 · Étape A"
    title="Votre plan de test"
    objective="Préparer un test que vous pourriez mener demain, sur votre prototype."
    deliver="Dans votre document : un plan de test d’une page (objectifs, profils, trois scénarios, mesures, déroulé)."
    minutes={15}
    timerId="a2-etape-a"
    tools="Votre document personnel · votre prototype Figma"
    crit={
      <>
        <CheckItem id="ob" size={21}>2 objectifs formulés en questions</CheckItem>
        <CheckItem id="sc" size={21}>3 scénarios qui ne donnent pas la solution</CheckItem>
        <CheckItem id="me" size={21}>Des mesures pour chaque scénario</CheckItem>
      </>
    }
  >
    <Do n={1}>Écrivez deux questions auxquelles le test doit répondre.</Do>
    <Do n={2}>Profils : qui recruter, combien (5 par profil), comment.</Do>
    <Do n={3}>Trois scénarios réalistes : réserver ; un livre indisponible ; retrouver où récupérer sa réservation.</Do>
    <Do n={4}>Mesures : réussite, temps, erreurs, facilité perçue (1 à 7).</Do>
    <Do n={5}>Passez vous-même le scénario 1 à voix haute dans votre prototype, chronomètre en main : notez deux hésitations.</Do>
    <Bonus>Rédigez la phrase d’accueil et le texte de consentement à l’enregistrement.</Bonus>
  </AtelierPage>
);

// ─── Step B ─────────────────────────────────────────────────────────────────
const M8_A2b: Page = () => (
  <AtelierPage
    mod={8}
    n="Atelier 2 · Étape B"
    title="Analyser les cinq comptes rendus"
    objective="Passer des observations aux problèmes, et choisir les trois à corriger en priorité."
    deliver="Un tableau : observations → problème → nombre de testeurs → gravité (0 à 4) → piste, et votre top 3."
    minutes={25}
    timerId="a2-etape-b"
    tools="Les comptes rendus (Chat, guide) · un tableur, un document ou FigJam"
    crit={
      <>
        <CheckItem id="rg" size={21}>Observations regroupées en problèmes</CheckItem>
        <CheckItem id="gv" size={21}>Fréquence et gravité pour chacun</CheckItem>
        <CheckItem id="t3" size={21}>Un top 3 argumenté</CheckItem>
      </>
    }
  >
    <Do n={1}>Lisez les cinq comptes rendus ; soulignez chaque hésitation, échec ou citation.</Do>
    <Do n={2}>Regroupez les observations semblables : une ligne par problème.</Do>
    <Do n={3}>Pour chaque problème : combien de testeurs ? Quelle gravité (0 à 4) ?</Do>
    <Do n={4}>Ajoutez la vérification « à froid » : quelle heuristique de Nielsen est en jeu ?</Do>
    <Do n={5}>Choisissez votre top 3 : grave, fréquent, et corrigeable dans votre prototype.</Do>
    <Bonus>Placez vos problèmes dans la matrice impact / effort, en estimant l’effort côté code.</Bonus>
  </AtelierPage>
);

// ─── Check-in with reveal ───────────────────────────────────────────────────
const M8_Point: Page = () => (
  <Frame mod={8} kind="atelier" beats={1} label="Atelier 2 · Point d’étape">
    <Title>Point d’étape : vos priorités</Title>
    <Lede>Annoncez votre numéro de problème le plus grave. Puis → : ce que la plupart des analyses font ressortir.</Lede>
    <Poll cls={A.in} style={{ position: 'absolute', left: 120, top: 300, width: 860, ...dl(150) }}>
      <PollRow id="p1" tone="coral" icon="search" label="1 · La recherche ne se voit pas" />
      <PollRow id="p2" tone="coral" icon="map" label="2 · Le lieu de retrait est incompris" />
      <PollRow id="p3" tone="yellow" icon="book" label="3 · Prolonger un prêt est introuvable" />
      <PollRow id="p4" tone="yellow" icon="contrast" label="4 · Lisibilité : contraste, zoom" />
      <PollRow id="p5" tone="grey" icon="star" label="5 · Autre problème" />
    </Poll>
    <div className={b.on(1)} style={{ position: 'absolute', left: 1060, top: 300, width: 740, boxSizing: 'border-box', background: C.card, borderRadius: 'var(--osd-radius)', boxShadow: `${SHADOW}, inset 0 7px 0 ${modC(8)}`, padding: '26px 30px' }}>
      <Eyebrow c={modFg(8)}>Ce qui ressort le plus souvent</Eyebrow>
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <SynthRow n={1} tone="coral" d={0}>
          <strong>Recherche invisible</strong> · 3 sur 5, dont un abandon : gravité 4
        </SynthRow>
        <SynthRow n={2} tone="coral" d={0}>
          <strong>Lieu de retrait</strong> sans adresse ni distance · 3 sur 5 : gravité 3
        </SynthRow>
        <SynthRow n={3} tone="yellow" d={0}>
          <strong>Lisibilité</strong> : résumé gris, bouton masqué au zoom · 2 sur 5 : gravité 3
        </SynthRow>
      </div>
      <div style={{ marginTop: 16, fontSize: 20, lineHeight: 1.4, color: C.soft }}>« Prolonger » (2 échecs) est grave aussi, mais hors des quatre écrans : à noter pour la suite.</div>
    </div>
  </Frame>
);

// ─── Step C ─────────────────────────────────────────────────────────────────
const M8_A2c: Page = () => (
  <AtelierPage
    mod={8}
    n="Atelier 2 · Étape C"
    title="Itérer : votre prototype v2"
    objective="Corriger vos trois problèmes prioritaires dans le prototype, et garder la trace de chaque changement."
    deliver="Une page « Prototype v2 » jouable en ▶, et une frame « Journal des changements » : problème → modification → comment le vérifier."
    minutes={35}
    timerId="a2-etape-c"
    tools="Figma (votre brouillon) · votre tableau d’analyse"
    crit={
      <>
        <CheckItem id="v2" size={21}>Les 3 corrections sont visibles et jouables</CheckItem>
        <CheckItem id="jr" size={21}>Le journal des changements est rempli</CheckItem>
        <CheckItem id="rt" size={21}>Le parcours complet marche toujours</CheckItem>
      </>
    }
  >
    <Do n={1}>Dupliquez « Prototype v1 » → « Prototype v2 ».</Do>
    <Do n={2}>Corrigez le problème 1, puis rejouez le parcours en ▶.</Do>
    <Do n={3}>Corrigez les problèmes 2 et 3, de la même façon.</Do>
    <Do n={4}>Ajoutez une frame « Journal des changements » : trois lignes, problème → modification → comment le vérifier.</Do>
    <Do n={5}>Rejouez tout le parcours sur téléphone si possible : aucune régression ?</Do>
    <Bonus>Ajoutez l’accès à « Mes prêts » et le bouton « Prolonger » : le problème 4.</Bonus>
  </AtelierPage>
);

// ─── Restitution ────────────────────────────────────────────────────────────
const M8_Restit: Page = () => (
  <Frame mod={8} kind="atelier" label="Atelier 2 · Restitution">
    <Title>Avant / après : deux ou trois volontaires</Title>
    <Lede>Trois minutes chacun, en partage d’écran : un problème, votre modification, comment vous la vérifieriez.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1060, display: 'grid', gridTemplateColumns: '1fr 80px 1fr', alignItems: 'center' }}>
      <div className={A.in} style={{ ...dl(100) }}>
        <Eyebrow c={T.coral.fg}>Avant · v1</Eyebrow>
        <div style={{ marginTop: 10, transform: 'scale(1)', transformOrigin: 'top left' }}>
          <Phone s={0.6}>
            <ScreenBook fid="ui" sheet />
          </Phone>
        </div>
      </div>
      <div className={A.fade} style={{ textAlign: 'center', fontSize: 50, color: modC(8), ...dl(300) }}>
        →
      </div>
      <div className={A.in} style={{ ...dl(400) }}>
        <Eyebrow c={T.green.fg}>Après · v2</Eyebrow>
        <div style={{ marginTop: 10, width: 384 * 0.6, height: 784 * 0.6, borderRadius: 32, boxShadow: `inset 0 0 0 3px ${C.rule}`, background: C.card, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 20, boxSizing: 'border-box', fontSize: 20, color: C.muted }}>
          Votre écran corrigé, en partage d’écran
        </div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1260, top: 300, width: 540, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Timer id="m8-restitution" minutes={12} label="Restitution" cls={A.right} style={dl(300)} />
      <Card cls={A.right} tone="yellow" icon="chat" title="Rétroaction" style={dl(450)}>
        Un point fort, une piste, au micro. Et une question : « Comment le testerais-tu ? »
      </Card>
    </div>
  </Frame>
);

const M8_Synth: Page = () => (
  <SynthPage mod={8} title="Atelier 2 · Ce qu’il faut retenir" poste={<>Menez votre premier vrai test : votre v2, votre plan de test, trois personnes de votre entourage, trente minutes chacune. Puis une v3.</>}>
    <SynthRow n={1} tone="yellow" d={100}>
      Un test se <strong>prépare</strong> : objectifs, profils, scénarios, mesures.
    </SynthRow>
    <SynthRow n={2} tone="yellow" d={220}>
      On analyse des <strong>faits</strong> : regrouper, compter, qualifier.
    </SynthRow>
    <SynthRow n={3} tone="yellow" d={340}>
      On corrige le <strong>plus grave et le plus fréquent</strong> d’abord.
    </SynthRow>
    <SynthRow n={4} tone="yellow" d={460}>
      Chaque version garde un <strong>journal</strong>, et se reteste.
    </SynthRow>
  </SynthPage>
);

// @@PAGES-BEGIN
export const __pages = [M8_Section, M8_Context, M8_Retours, M8_A2a, M8_A2b, M8_Point, M8_A2c, M8_Restit, M8_Synth];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · MODULE 8 · ATELIER 2 (14:55 – 16:40)

OBJECTIF — Lancer le dernier atelier : du test à la version 2.

DIRE — « Dernier atelier, et le plus proche de la réalité d'un projet : préparer un test, analyser des retours réels, corriger. Vous repartirez avec un prototype v2 et une méthode. »

TRANSITION — « Comment ça va se passer. »`,
  `⏱ 3 min

OBJECTIF — Expliquer le déroulé, et pourquoi les retours sont fournis.

DIRE — « En classe virtuelle, chacun sur son poste, on ne peut pas recruter de vrais lecteurs. Je vous fournis donc les comptes rendus de cinq séances menées sur un prototype de Bouquin proche du vôtre. Vous les analysez, puis vous corrigez votre propre prototype. Et après la formation, vous menez le vrai test avec votre entourage, grâce au plan que vous rédigez maintenant. »

LOGISTIQUE — Collez dans le Chat les cinq comptes rendus complets (ils sont aussi dans le guide).

TRANSITION — « Découvrons ces cinq testeurs. »`,
  `⏱ 5 min · FIL ROUGE

OBJECTIF — Présenter les cinq comptes rendus.

ANIMATION — Cliquez chaque onglet ; lisez une ou deux citations par testeur, en variant le ton : ce sont de vraies réactions.

À NE PAS FAIRE — Donner l'analyse : laissez les participants trouver eux-mêmes les problèmes (étape B). Contentez-vous de lire.

TRANSITION — « D'abord, votre plan de test. »`,
  `⏱ 15 min · ATELIER (individuel)

OBJECTIF — Un plan de test d'une page, réutilisable après la formation.

ANIMATION — Lancez le minuteur. Point d'étape à 8 minutes : « Où en êtes-vous : objectifs, scénarios, mesures ? »

À SURVEILLER — Les scénarios qui donnent la solution (« cliquez sur… ») : renvoyez à l'exercice du module 6. L'étape 5 (s'auto-tester à voix haute) surprend : « Vous allez déjà trouver deux hésitations. »

TRANSITION — « Place à l'analyse. »`,
  `⏱ 25 min · ATELIER (individuel)

OBJECTIF — Transformer des observations en problèmes priorisés.

ANIMATION — Lancez le minuteur. Point d'étape à 12 minutes (« Combien de problèmes avez-vous déjà ? »). Quelqu'un est bloqué → partage d'écran 2 minutes.

ATTENDU — Environ 6 à 8 problèmes : recherche invisible (Claire, Lucien, Mounir indirectement), lieu de retrait incompris (Claire, Mounir, et Yanis qui ne lit pas), « Disponible » ambigu (Yanis, Sophie), confirmation peu claire (Claire), lisibilité et zoom (Sophie, Claire), « Prolonger » introuvable (Claire, Sophie), pas de filtre Jeunesse (Mounir), réserver depuis la liste (Yanis).

TRANSITION — « Comparons vos priorités. »`,
  `⏱ 4 min · POINT D'ÉTAPE

ANIMATION — Chacun annonce le numéro de son problème le plus grave ; cliquez une fois par réponse. Puis → beat 1 : ce qui ressort le plus souvent.

DIRE — « Si votre top 3 est différent, ce n'est pas faux : vérifiez que vous avez bien pesé la fréquence et la gravité. Un abandon, comme celui de Lucien, pèse lourd. »

TRANSITION — « Maintenant, on corrige. »`,
  `⏱ 35 min · ATELIER (individuel)

OBJECTIF — Un prototype v2 jouable et un journal des changements.

ANIMATION — Lancez le minuteur. Points d'étape à 12 et 25 minutes (« Problème 1, 2 ou 3 ? »). Demandez dès maintenant deux ou trois volontaires pour la restitution.

PISTES DE CORRECTION (si quelqu'un sèche) —
• Recherche : un vrai champ, bordure visible, loupe, libellé « Rechercher un livre, un auteur ».
• Lieu : adresse, distance, horaires sous chaque lieu ; aucune option présélectionnée ; mémoriser le choix.
• Lisibilité : résumé plus foncé (4,5 : 1), bouton qui reste visible au zoom (auto layout plutôt que position absolue).
• Confirmation : quoi, où, à partir de quand, comment on sera prévenu.

TRANSITION — « Montrez-nous ! »`,
  `⏱ 12 min · RESTITUTION (2 ou 3 volontaires)

ANIMATION — Les volontaires partagent leur écran, 3 minutes chacun : un problème, la modification, comment la vérifier. Lancez le minuteur.

RÉTROACTION — Après chacun, un ou deux participants (par prénom) : un point fort, une piste. Posez la question « Comment le testerais-tu ? ». Synthétisez.

LES AUTRES — Une capture avant / après dans le Chat, s'ils le souhaitent.

TRANSITION — « Ce qu'il faut retenir. »`,
  `⏱ 2 min · SYNTHÈSE

DIRE — Relisez les quatre points. « Et le défi : un vrai test, avec votre v2, trois personnes de votre entourage, trente minutes chacune. Vous verrez, c'est addictif. »

TRANSITION — « Il est temps de conclure. »`,
];
// @@NOTES-END
