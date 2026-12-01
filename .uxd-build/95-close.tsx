// ═══ Clôture (16:40–17:00) ══════════════════════════════════════════════════

const CL_Recap: Page = () => (
  <Frame mod={9}>
    <Title>Deux jours, huit modules</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      {(
        [
          [1, 'UI et UX : l’expérience entière, et sa partie visible'],
          [5, 'Prototyper : une question, un parcours cliquable'],
          [2, 'Principes : Gestalt, hiérarchie, typographie, couleur'],
          [6, 'Tester : observer, 5 par profil, analyser'],
          [3, 'Outils : Figma, auto layout, composants, variables'],
          [7, 'Intégrer : tokens, états, responsive, accessibilité'],
          [4, 'Atelier 1 : le parcours et les wireframes de Bouquin'],
          [8, 'Atelier 2 : plan de test, analyse, prototype v2'],
        ] as [number, string][]
      ).map(([n, t], i) => (
        <DayMod key={n} n={n} d={100 + i * 80}>
          {t}
        </DayMod>
      ))}
    </div>
    <Quote cls={A.in} style={{ position: 'absolute', left: 120, top: 760, width: 1600, ...dl(800) }} by="Le fil des deux jours">
      Le design n’est pas fini quand la maquette l’est : c’est le code qui livre l’expérience.
    </Quote>
  </Frame>
);

const CL_Plan: Page = () => (
  <Frame mod={9} kind="exercice">
    <Title>Votre plan d’action</Title>
    <Lede>Dans votre document personnel : trois actions concrètes pour le mois qui vient. Puis un tour rapide au micro.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      {(
        [
          ['rocket', 'rasp', 'Dès lundi', 'Une habitude : wireframe de dix minutes avant de coder, contrôle du contraste, liste des états…'],
          ['users', 'teal', 'Ce mois-ci', 'Un test : votre v2 de Bouquin ou une fonction de votre projet, avec trois personnes.'],
          ['link', 'blue', 'Avec l’équipe', 'Un rituel : revue design + développement, liste de passation, tokens partagés.'],
        ] as [IconName, Tone, string, string][]
      ).map(([ic, tone, t, s], i) => (
        <Card key={t} cls={A.in} tone={tone} icon={ic} title={t} style={{ height: 340, ...dl(100 + i * 150) }}>
          {s}
        </Card>
      ))}
    </div>
    <Timer id="cl-plan" minutes={5} label="Plan d’action" compact cls={A.in} style={{ position: 'absolute', left: 120, top: 700, ...dl(600) }} />
  </Frame>
);

const CL_Ressources: Page = () => (
  <Frame mod={9}>
    <Title>Pour aller plus loin</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      <Card cls={A.in} tone="violet" icon="book" title="Livres" style={{ height: 470, ...dl(100) }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Bullet size={21} tone="violet">Steve Krug · Don’t Make Me Think</Bullet>
          <Bullet size={21} tone="violet">Don Norman · The Design of Everyday Things</Bullet>
          <Bullet size={21} tone="violet">A. Wathan et S. Schoger · Refactoring UI</Bullet>
          <Bullet size={21} tone="violet">Jon Yablonski · Laws of UX</Bullet>
        </div>
      </Card>
      <Card cls={A.in} tone="blue" icon="globe" title="Sites de référence" style={{ height: 470, ...dl(220) }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Bullet size={21} tone="blue">nngroup.com · articles du Nielsen Norman Group</Bullet>
          <Bullet size={21} tone="blue">lawsofux.com · les lois de l’UX</Bullet>
          <Bullet size={21} tone="blue">w3.org/WAI · WCAG 2.2</Bullet>
          <Bullet size={21} tone="blue">accessibilite.numerique.gouv.fr · RGAA</Bullet>
        </div>
      </Card>
      <Card cls={A.in} tone="teal" icon="grid" title="Systèmes et outils" style={{ height: 470, ...dl(340) }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Bullet size={21} tone="teal">m3.material.io · Material Design 3</Bullet>
          <Bullet size={21} tone="teal">developer.apple.com/design · Human Interface Guidelines</Bullet>
          <Bullet size={21} tone="teal">help.figma.com · aide et tutoriels Figma</Bullet>
          <Bullet size={21} tone="teal">designtokens.org · le format des tokens</Bullet>
        </div>
      </Card>
    </div>
    <Hint cls={A.fade} style={{ position: 'absolute', left: 120, top: 740, ...dl(600) }}>
      Les liens sont dans le Chat et dans votre guide du participant.
    </Hint>
  </Frame>
);

const CL_Eval: Page = () => (
  <Frame mod={9}>
    <Title>Évaluation de la formation</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
      <Card cls={A.in} tone="rasp" icon="star" title="Votre avis" style={{ height: 360, ...dl(100) }}>
        Le questionnaire d’évaluation : lien dans le Chat. Cinq minutes, maintenant, pendant que tout est frais. Vos remarques font évoluer la formation.
      </Card>
      <Card cls={A.in} tone="blue" icon="checkCircle" title="Vos acquis" style={{ height: 360, ...dl(250) }}>
        Le formateur évalue les acquis à partir des mises en situation réalisées : vos wireframes (atelier 1) et votre analyse et votre prototype v2 (atelier 2).
      </Card>
    </div>
    <Timer id="cl-eval" minutes={5} label="Questionnaire" compact cls={A.in} style={{ position: 'absolute', left: 120, top: 640, ...dl(500) }} />
  </Frame>
);

const CL_Merci: Page = () => (
  <Frame mod={9} chrome={false}>
    <CoRing x={1440} y={540} r={330} sw={70} color={mix(C.rasp, 16)} delay={100} />
    <img src={logoComundi} alt="Comundi" className={A.fade} style={{ position: 'absolute', left: 104, top: 64, height: 150, width: 150, display: 'block' }} />
    <div style={{ position: 'absolute', left: 120, top: 330, width: 1000 }}>
      <h1 className={A.in} style={{ margin: 0, fontFamily: display, fontWeight: 800, fontSize: 130, lineHeight: 1, letterSpacing: '-0.03em', color: C.ink }}>
        Merci !
      </h1>
      <p className={A.in} style={{ margin: '30px 0 0', fontSize: 34, lineHeight: 1.4, color: C.soft, ...dl(150) }}>
        {isLightExport() ? 'À très bientôt pour la formation : pensez à créer votre compte Figma gratuit avant le premier jour.' : 'Et maintenant : un wireframe avant de coder, un test avant de livrer.'}
      </p>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 120, top: 760, display: 'flex', alignItems: 'center', gap: 22, ...dl(400) }}>
      <img src={formateur} alt={AUTHOR} style={{ width: 96, height: 96, borderRadius: 999, objectFit: 'cover', objectPosition: '50% 20%', display: 'block', boxShadow: `0 0 0 4px #fff, 0 0 0 8px ${C.rasp}` }} />
      <div>
        <div style={{ fontSize: 29, fontWeight: 600, color: C.ink }}>{AUTHOR}</div>
        <div style={{ fontSize: 23, color: C.muted }}>Formateur · Comundi</div>
      </div>
    </div>
    <div className={A.in} style={{ position: 'absolute', left: 1250, top: 150, ...dl(300) }}>
      <Phone s={0.95}>
        <ScreenDone fid="ui" />
      </Phone>
    </div>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [CL_Recap, CL_Plan, CL_Ressources, CL_Eval, CL_Merci];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 3 min · CLÔTURE (16:40 – 17:00)

OBJECTIF — Remettre les deux jours en perspective.

DIRE — Parcourez les huit modules en une phrase chacun, en reprenant un moment fort vécu ensemble (À PERSONNALISER : une trouvaille d'un participant, une restitution marquante).

TRANSITION — « Et maintenant, qu'allez-vous en faire ? »`,
  `⏱ 7 min · PLAN D'ACTION

OBJECTIF — Que chacun reparte avec trois actions concrètes.

ANIMATION — Lancez le minuteur de 5 minutes : chacun écrit ses trois actions dans son document personnel. Puis tour rapide au micro, par prénom (ordre de la liste) : une action chacun, 20 secondes.

TRANSITION — « Quelques ressources pour continuer. »`,
  `⏱ 2 min

OBJECTIF — Donner des ressources fiables.

DIRE — « Si vous ne lisez qu'un livre : Don't Make Me Think, de Steve Krug. Court, drôle, et toujours juste. Pour l'accessibilité : les WCAG 2.2 et le RGAA. »

LOGISTIQUE — Collez les liens dans le Chat.

TRANSITION — « Avant de nous quitter : l'évaluation. »`,
  `⏱ 5 min · ÉVALUATION

ANIMATION — Collez le lien du questionnaire d'évaluation dans le Chat ; lancez le minuteur ; restez disponible pour les questions.

DIRE — « Votre avis compte vraiment : il fait évoluer la formation. Pour l'évaluation des acquis, je m'appuie sur ce que vous avez produit : vos wireframes et votre v2 avec son journal des changements. »

LOGISTIQUE — Assistance technique en distanciel, 5 j / 7 : digitalearning@comundi.fr. Le support de cours est remis au format numérique.

TRANSITION — « Merci. »`,
  `⏱ 1 min

DIRE — « Merci pour votre participation et votre énergie pendant ces deux jours. Retenez juste ceci : un wireframe avant de coder, un test avant de livrer. Bonne continuation ! »`,
];
// @@NOTES-END
