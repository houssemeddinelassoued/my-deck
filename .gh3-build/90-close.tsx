// ─── Clôture ─────────────────────────────────────────────────────────────────

const CL_Inscription: Page = () => (
  <Frame mod={9} label="Clôture · Passer l’examen">
    <Title>Passer l’examen GH-300 : mode d’emploi</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 0 }}>
      {(
        [
          ['user', 'Profil Microsoft Learn', 'Créez ou reliez votre profil de certification.'],
          ['calendar', 'Planifier', 'Page de la certification « GitHub Copilot » › Planifier l’examen (Pearson VUE).'],
          ['monitor', 'En ligne ou en centre', 'En ligne : webcam, pièce calme, bureau dégagé, test système avant.'],
          ['clock', 'Aménagement', 'Anglais non maternel : demandez 30 minutes de plus.'],
          ['star', 'Après', 'Badge et certificat sur Learn. Renouvellement annuel, gratuit, en ligne.'],
        ] as [IconName, string, string][]
      ).map(([icon, t, s], i) => (
        <Fragment key={t}>
          <div className={A.in} style={{ position: 'relative', boxSizing: 'border-box', height: 400, margin: '0 8px', padding: '28px 24px', background: i % 2 ? C.panel : C.card, boxShadow: `${SHADOW}, inset 0 6px 0 ${C.rasp}`, ...dl(100 + i * 120) }}>
            <Num n={i + 1} size={48} />
            <div style={{ marginTop: 16 }}>
              <Icon name={icon} size={40} color={C.rasp} />
            </div>
            <div style={{ marginTop: 12, fontSize: 28, fontWeight: 700, lineHeight: 1.2, color: C.ink }}>{t}</div>
            <div style={{ marginTop: 10, fontSize: 22, lineHeight: 1.4, color: C.soft }}>{s}</div>
          </div>
        </Fragment>
      ))}
    </div>
    <Callout tone="teal" icon="loop" title="En cas d’échec" size={23} cls={A.in} style={{ position: 'absolute', left: 120, top: 700, width: 1680, ...dl(800) }}>
      Nouvelle tentative possible 24 heures après la première, puis selon la politique de Microsoft. Le rapport de score indique vos domaines faibles : c’est votre plan de révision.
    </Callout>
    <Verified cls={A.fade} style={{ position: 'absolute', left: 120, top: 900, ...dl(900) }}>
      Prix selon le pays de passage. Modalités vérifiées en décembre 2026 sur Microsoft Learn.
    </Verified>
  </Frame>
);

const CL_Ressources: Page = () => (
  <Frame mod={9} label="Clôture · Vos ressources">
    <Title>Pour réviser : vos ressources</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
      <Card icon="book" title="Microsoft Learn" size={24} pad={30} cls={A.in} style={dl(100)}>
        <Bullet size={24}>Parcours « GitHub Copilot Fundamentals », parties 1 et 2</Bullet>
        <Bullet size={24}>
          Guide d’étude officiel : <span style={{ fontFamily: mono, fontSize: 22 }}>aka.ms/GH300-StudyGuide</span>
        </Bullet>
        <Bullet size={24}>Test d’entraînement gratuit et démo de l’examen</Bullet>
      </Card>
      <Card icon="doc" title="docs.github.com/copilot" size={24} pad={30} cls={A.in} style={dl(200)}>
        <Bullet size={24}>Offres, fonctionnalités, politiques, exclusions</Bullet>
        <Bullet size={24}>Le GitHub Copilot Trust Center</Bullet>
        <Bullet size={24}>Le changelog GitHub : ce qui vient de sortir</Bullet>
      </Card>
      <Selon
        own={
          <Card icon="code" title="Bouton Labs" size={24} pad={30} cls={A.in} style={{ height: '100%', ...dl(300) }}>
            Le guide des 4 labs et le dépôt modèle Covoit (github.com/houssemeddinelassoued/covoit-copilot) : refaites-les, puis faites les bonus.
          </Card>
        }
        go={
          <Card icon="code" title="Les autres labs officiels GoDeploy" size={22} pad={30} cls={A.in} style={{ height: '100%', ...dl(300) }}>
            Agent cloud (offre Pro ou plus), JavaScript, Python, et les bonus Spaces, MCP et revue de code si vous ne les avez pas faits. Tant que votre accès GoDeploy est ouvert.
          </Card>
        }
      />
      <Card icon="star" title="Bouton Bonus" size={24} pad={30} cls={A.in} style={dl(400)}>
        La fiche de révision GH-300 : l’essentiel des six domaines et les 50 questions corrigées.
      </Card>
    </div>
  </Frame>
);

const CL_Plan: Page = () => (
  <Frame mod={9} label="Clôture · Votre plan de révision">
    <Title>Votre plan de révision</Title>
    <Lede>À écrire dans un document à vous, avec vos numéros manqués à l’examen blanc.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680 }}>
      <div className={A.grow} style={{ position: 'absolute', left: 0, right: 0, top: 46, height: 4, background: C.rule, ...dl(100) }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
        {(
          [
            ['J + 1', 'Relire la fiche de révision. Lister vos deux domaines les plus faibles.'],
            ['J + 3', 'Refaire les labs de ces domaines, avec les bonus.'],
            ['J + 7', 'Parcours Microsoft Learn sur ces domaines, puis le test d’entraînement.'],
            ['J + 10 à 14', 'Score ≥ 80 % au test d’entraînement ? Passez l’examen.'],
          ] as [string, string][]
        ).map(([d, t], i) => (
          <div key={d} className={A.in} style={dl(250 + i * 150)}>
            <div style={{ width: 96, height: 96, background: i === 3 ? C.deep : C.rasp, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: body, fontWeight: 700, fontSize: d.length > 6 ? 20 : 28, textAlign: 'center' }}>{d}</div>
            <div style={{ marginTop: 22, fontSize: 27, lineHeight: 1.4, color: C.ink }}>{t}</div>
          </div>
        ))}
      </div>
    </div>
    <Callout tone="yellow" icon="flag" title="Le conseil" size={24} cls={A.in} style={{ position: 'absolute', left: 120, top: 760, width: 1680, ...dl(900) }}>
      Utilisez Copilot tous les jours d’ici l’examen : l’examen interroge des réflexes d’utilisateur, pas une mémoire de documentation.
    </Callout>
  </Frame>
);

const CL_Eval: Page = () => (
  <Frame mod={9} label="Clôture · Votre avis">
    <Title>Pour finir : votre avis compte</Title>
    <div style={{ position: 'absolute', left: 120, top: 230, width: 820, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Card icon="mic" title="Tour rapide au micro" size={25} pad={30} cls={A.in} style={dl(100)}>
        Une phrase chacun : ce que vous ferez différemment avec Copilot dès demain.
      </Card>
      <Card icon="list" title="Évaluation ib Cegos" size={25} pad={30} cls={A.in} style={dl(250)}>
        Le questionnaire d’évaluation à chaud arrive par le lien que je vous envoie. Cinq minutes, maintenant, tant que c’est frais.
      </Card>
      <Card icon="doc" title="Émargement" size={25} pad={30} cls={A.in} style={dl(400)}>
        Pensez à signer l’émargement de l’après-midi, si ce n’est pas déjà fait.
      </Card>
    </div>
    <Photo id="atelier" x={1020} y={230} w={780} h={620} cls={A.right} style={dl(300)} />
  </Frame>
);

// Back cover (template « fin » : full teal, arc ribbon, version block, white logo).
const CL_Merci: Page = () => (
  <Frame mod={9} chrome={false} bg={C.rasp}>
    <Ribbon kind="arc" left={224} top={0} width={1279} height={1080} stroke={30} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', color: '#fff' }}>
      <div className={A.in} style={{ fontFamily: display, fontSize: 120, lineHeight: 1 }}>
        Merci !
      </div>
      <div className={A.in} style={{ marginTop: 26, fontSize: 36, ...dl(200) }}>
        Bonne préparation, et bon examen GH-300.
      </div>
      <div className={A.in} style={{ marginTop: 18, fontFamily: mono, fontSize: 24, color: C.aqua, ...dl(320) }}>
        houssemeddine.lassoued@gmail.com
      </div>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 116, bottom: 40, display: 'flex', flexDirection: 'column', gap: 14, fontFamily: body, fontWeight: 700, fontSize: 22, color: '#fff', ...dl(500) }}>
      <span>Formateur référent : {AUTHOR}</span>
      <span>Date de création : décembre 2026</span>
      <span>Date de mise à jour : 11 décembre 2026</span>
      <span>Version : 1.0 · MSGH300</span>
    </div>
    <div style={{ position: 'absolute', right: 100, bottom: 45 }}>
      <Logo white width={253} />
    </div>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [CL_Inscription, CL_Ressources, CL_Plan, CL_Eval, CL_Merci];
// @@PAGES-END
// @@NOTES-BEGIN
export const __notes = [
  `⏱ 2 min · CLÔTURE · 16 h 50

OBJECTIF — Que chacun sache comment s’inscrire et quoi faire en cas d’échec.

DIRE — « Profil Microsoft Learn, puis planification par Pearson VUE, en ligne ou en centre. N’oubliez pas les 30 minutes de plus si l’anglais vous ralentit. » → « En cas d’échec : nouvelle tentative 24 heures après, et le rapport de score vous dit quoi réviser. »

À VÉRIFIER — Politique de nouvelle tentative, renouvellement et aménagements sur la page de la certification avant chaque session.

TRANSITION — « Vos ressources pour réviser. »`,
  `⏱ 1 min

DIRE — « Microsoft Learn pour le parcours officiel et le test d’entraînement, la documentation GitHub, le guide des labs, et la fiche de révision dans le bouton Bonus. »

LOGISTIQUE — Collez dans le Chat le lien du bouton Bonus (fiche de révision) et le lien du guide d’étude officiel.

MODE GODEPLOY — Rappelez la carte des 11 labs : les trois labs « après la journée » (agent cloud, JavaScript, Python) et les bonus non faits (Spaces, MCP, revue de code), ainsi que la durée de validité des codes GoDeploy.`,
  `⏱ 2 min

OBJECTIF — Transformer le score de l’examen blanc en plan d’action personnel.

DIRE — « J + 1 : la fiche. J + 3 : les labs de vos domaines faibles. J + 7 : Learn et le test d’entraînement. Au-dessus de 80 %, foncez. »

TRANSITION — « Pour finir, votre avis. »`,
  `⏱ 5 min

OBJECTIF — Clôturer : un mot de chacun, l’évaluation ib Cegos, l’émargement.

ANIMATION — Appelez chaque participant par son prénom pour une phrase (ordre de la liste). Envoyez le lien d’évaluation à chaud dans le Chat. Vérifiez l’émargement de l’après-midi dans Bienvenue Formateur (code session 26202178, code formation MSGH300_2026).

DIRE — « Merci pour vos réponses. »

APRÈS LA SESSION — Clôturez la session dans Bienvenue Formateur ; déposez les documents demandés sur le Portail formateurs ib Cegos.`,
  `⏱ fin · 17 h 00

DIRE — « Merci à tous pour cette journée, et bon examen ! Je reste quelques minutes connecté pour vos questions. »`,
];
// @@NOTES-END
