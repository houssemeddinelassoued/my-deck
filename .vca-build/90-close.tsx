// ─── Clôture ────────────────────────────────────────────────────────────────

const CKey = ({ n, tone, title, children, d }: { n: number; tone: Tone; title: string; children: ReactNode; d: number }) => (
  <div className={A.in} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', background: C.card, borderRadius: 16, boxShadow: SHADOW_SM, padding: '16px 22px', ...dl(d) }}>
    <Num n={n} tone={tone} size={42} />
    <div>
      <div style={{ fontSize: 25, fontWeight: 700, color: C.ink, lineHeight: 1.25 }}>{title}</div>
      <div style={{ fontSize: 20, color: C.soft, lineHeight: 1.35, marginTop: 4 }}>{children}</div>
    </div>
  </div>
);

const C_Cles: Page = () => (
  <Frame mod={30} kind="synthese">
    <Title>Les 10 clés à emporter</Title>
    <div style={{ position: 'absolute', left: 120, top: 200, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 18 }}>
      <CKey n={1} tone="blue" title="Le modèle prédit ; il ne vérifie pas" d={100}>
        Plausible n’est pas correct : la preuve, ce sont les tests.
      </CKey>
      <CKey n={2} tone="teal" title="Le contexte est un budget" d={150}>
        Une tâche par session ; sous-agents pour lire ; skills pour charger à la demande.
      </CKey>
      <CKey n={3} tone="navy" title="Le harnais fait l’agent" d={200}>
        AGENTS.md court et mesuré, partagé par les trois outils.
      </CKey>
      <CKey n={4} tone="green" title="Spec et plan relus avant le code" d={250}>
        Les questions de l’agent sont des bogues évités.
      </CKey>
      <CKey n={5} tone="coral" title="Les tests rouges d’abord, verrouillés" d={300}>
        Le test est le contrat : on corrige le code, jamais le test.
      </CKey>
      <CKey n={6} tone="violet" title="Une skill pour le savoir-faire" d={350}>
        La description déclenche ; le corps reste court.
      </CKey>
      <CKey n={7} tone="pink" title="Un hook pour la garantie" d={400}>
        Ce qui doit être sûr n’est pas une consigne : c’est un script.
      </CKey>
      <CKey n={8} tone="yellow" title="Une donnée n’est jamais un ordre" d={450}>
        MCP, issues, pages web : retirez un élément du trio dangereux.
      </CKey>
      <CKey n={9} tone="teal" title="Un seul agent, jusqu’à preuve du contraire" d={500}>
        Explorateur, relecteur, parallèle : quand ça paie, mesuré.
      </CKey>
      <CKey n={10} tone="navy" title="Vous signez le code" d={550}>
        Relu, compris, expliqué : puis seulement, fusionné.
      </CKey>
    </div>
  </Frame>
);

const CHorizon = ({ icon, tone, when, title, children, d }: { icon: IconName; tone: Tone; when: string; title: string; children: ReactNode; d: number }) => (
  <div className={A.in} style={{ background: C.card, borderRadius: 20, boxShadow: SHADOW, padding: '22px 26px', borderTop: `7px solid ${STRONG[tone]}`, ...dl(d) }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <IconTile name={icon} tone={tone} size={54} solid />
      <div>
        <Eyebrow c={T[tone].fg} size={18}>
          {when}
        </Eyebrow>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 26, color: C.ink }}>{title}</div>
      </div>
    </div>
    <div style={{ marginTop: 14, fontSize: 22, color: C.soft, lineHeight: 1.45 }}>{children}</div>
  </div>
);

const C_Plan: Page = () => (
  <Frame mod={30}>
    <Title>Votre plan d’action : 30 jours pour en faire un réflexe</Title>
    <Lede>Écrivez-le dans votre JOURNAL.md, avec une date pour chaque ligne.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 262, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24 }}>
      <CHorizon icon="rocket" tone="blue" when="Lundi" title="Le harnais de votre projet" d={100}>
        Un AGENTS.md mesuré en A/B, les permissions et un hook de garde. Une première tâche menée spec, plan, tests rouges.
      </CHorizon>
      <CHorizon icon="book" tone="violet" when="Semaine 2" title="Vos deux premières skills" d={220}>
        Les deux demandes que vous refaites le plus, en skills testées. Un relecteur en lecture seule.
      </CHorizon>
      <CHorizon icon="users" tone="green" when="Fin du mois" title="Partager et mesurer" d={340}>
        Skills, hooks et agents proposés à l’équipe dans un plugin. Vos coûts mesurés, un outil open source évalué.
      </CHorizon>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 720, width: 1680 }}>
      <Callout tone="yellow" icon="bulb" title="Le bon indicateur" size={24} cls={A.in} style={dl(600)}>
        Pas « combien de lignes l’agent a écrites », mais « combien de ses propositions j’ai refusées à bon escient, et combien de tests protègent mon code ».
      </Callout>
    </div>
  </Frame>
);

const C_Ressources: Page = () => (
  <Frame mod={30}>
    <Title>Ressources pour continuer</Title>
    <div style={{ position: 'absolute', left: 120, top: 200, width: 1040, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Row2 icon="archive" tone="green" title="Votre kit d’ateliers" d={100}>
        Le dépôt escale-vibe, ses corrigés par étape et le guide : le bouton « Labs » de ce support.
      </Row2>
      <Row2 icon="code" tone="blue" title="Copilot" d={180}>
        code.visualstudio.com/docs/copilot · docs.github.com/copilot · github.blog/changelog
      </Row2>
      <Row2 icon="terminal" tone="coral" title="Claude Code" d={260}>
        code.claude.com/docs · skills, hooks, sous-agents, plugins
      </Row2>
      <Row2 icon="bot" tone="navy" title="Codex" d={340}>
        developers.openai.com/codex · AGENTS.md, skills, MCP
      </Row2>
      <Row2 icon="layers" tone="violet" title="Les standards communs" d={420}>
        agents.md · agentskills.io · modelcontextprotocol.io
      </Row2>
      <Row2 icon="shield" tone="yellow" title="Sécurité" d={500}>
        OWASP Top 10 for LLM Applications · genai.owasp.org
      </Row2>
    </div>
    <div className={A.right} style={{ position: 'absolute', left: 1220, top: 210, width: 580, display: 'flex', flexDirection: 'column', gap: 18, ...dl(300) }}>
      <Card icon="star" tone="teal" title="Le palmarès bouge vite" size={22} pad={26}>
        Les dépôts du M8 changent chaque mois. Relancez les étoiles, relisez les README, et gardez ce que vous avez mesuré.
      </Card>
      <Card icon="chat" tone="yellow" title="Une question dans un mois ?" size={22} pad={26}>
        Les coordonnées du formateur sont dans le Chat et sur la page suivante.
      </Card>
    </div>
  </Frame>
);

const C_Eval: Page = () => (
  <Frame mod={30} kind="exercice">
    <Title>Votre avis compte : évaluation de la formation</Title>
    <Lede>Le questionnaire de satisfaction arrive dans le Chat. Cinq minutes, maintenant, pendant que tout est frais.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 270, width: 1060, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <CKey n={1} tone="blue" title="Questionnaire « à chaud »" d={100}>
        Contenu, rythme, ateliers, animation : soyez francs, c’est ce qui améliore la formation.
      </CKey>
      <CKey n={2} tone="violet" title="Questionnaire « à froid »" d={200}>
        Dans quelques semaines : ce que vous avez réellement mis en pratique.
      </CKey>
      <CKey n={3} tone="green" title="Le mot de la fin, au micro" d={300}>
        Une phrase chacun : ce que vous ferez différemment lundi.
      </CKey>
    </div>
    <Timer id="evaluation" minutes={5} label="Questionnaire" cls={A.right} style={{ position: 'absolute', left: 1240, top: 280, width: 560, ...dl(300) }} />
  </Frame>
);

const C_Merci: Page = () => (
  <Frame mod={30} chrome={false}>
    <Slab x={-70} y={-60} w={370} h={1200} r={64} cls={A.left} />
    <Outline x={1450} y={-50} w={560} h={170} r={46} cls={A.fade} />
    <div style={{ position: 'absolute', left: 390, top: 200, width: 1400 }}>
      <h1 className={A.in} style={{ margin: 0, fontFamily: display, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: '-0.02em', color: C.navy }}>
        Merci !
      </h1>
      <p className={A.in} style={{ margin: '34px 0 0', fontSize: 34, lineHeight: 1.45, color: C.soft, maxWidth: 1100, ...dl(200) }}>
        L’agent écrit, <strong style={{ color: C.navy }}>vous décidez</strong>… et vous signez. Bon code à toutes et à tous !
      </p>
    </div>
    <div className={A.fade} style={{ position: 'absolute', left: 1360, top: 560, ...dl(700) }}>
      <div style={{ transform: 'rotate(-7deg)', fontFamily: '"Mr Dafoe", "Segoe Script", cursive', fontSize: 78, color: C.electric, lineHeight: 1 }}>Together we grow</div>
    </div>
    <Portrait w={170} x={390} y={640} cls={A.in} />
    <div className={A.in} style={{ position: 'absolute', left: 620, top: 664, ...dl(300) }}>
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 40, color: C.navy }}>{AUTHOR}</div>
      <div style={{ marginTop: 8, fontSize: 24, color: C.soft }}>Docaposte Institute · IA appliquée au développement</div>
    </div>
    <div className={A.pop} style={{ position: 'absolute', left: 1500, top: 790, ...dl(600) }}>
      <DapLogo size={40} />
    </div>
    <Footer left={390} />
  </Frame>
);
C_Merci.transition = BLOOM;

// @@PAGES-BEGIN
export const __pages = [C_Cles, C_Plan, C_Ressources, C_Eval, C_Merci];
// @@PAGES-END

// @@NOTES-BEGIN
export const __notes = [
  `⏱ 5 min · LES 10 CLÉS · 16:45

OBJECTIF — Synthétiser les trois jours en dix réflexes.

DIRE — « Dix clés, dix réflexes. » (Les parcourir en reliant chacune à un atelier : le contexte au simulateur du Jour 1, le harnais à l’Atelier 2, la spec et les tests rouges à l’Atelier 3, la skill et le hook au 4, l’injection au 5, l’orchestration au 6.) « Si vous ne deviez en garder qu’une : vous signez le code. »

TRANSITION — « Comment en faire un réflexe ? Un plan d’action. »`,
  `⏱ 3 min · PLAN D’ACTION

OBJECTIF — Transformer la formation en actions datées.

DIRE — « Trois horizons. Lundi : le harnais de votre projet, AGENTS.md mesuré, permissions, un hook, et une première tâche menée avec la méthode. Semaine deux : vos deux premières skills, et un relecteur. Fin du mois : partager avec l’équipe dans un plugin, et mesurer vos coûts. Écrivez-le dans votre journal, avec une date. »

DIRE — « Et le bon indicateur : combien de propositions vous avez refusées à bon escient, et combien de tests protègent votre code. »

TRANSITION — « Les ressources pour continuer. »`,
  `⏱ 2 min · RESSOURCES

OBJECTIF — Donner les ressources de référence.

DIRE — « Votre kit d’ateliers reste à vous. La documentation des trois outils, et les trois standards communs : AGENTS.md, les skills, MCP. Pour la sécurité, le Top 10 OWASP des applications LLM. Et le palmarès open source bouge chaque mois : gardez ce que vous avez mesuré. »

ATTENTION — Vérifier les URL de documentation avant la session ; coller les coordonnées du formateur dans le Chat.

TRANSITION — « Votre avis, maintenant. »`,
  `⏱ 5 min · ÉVALUATION (minuteur 5 min)

OBJECTIF — Recueillir la satisfaction à chaud et le mot de la fin.

DIRE — « Le questionnaire est dans le Chat : cinq minutes, maintenant. Dans quelques semaines, un questionnaire à froid. Puis, une phrase chacun au micro : ce que vous ferez différemment lundi. »

ANIMATION — Coller le lien du questionnaire. Lancer le minuteur. Tour de parole final dans l’ordre de la liste.

TRANSITION — « Merci à toutes et à tous. »`,
  `⏱ 1 min · MERCI

DIRE — « Merci pour ces trois jours et pour votre énergie. L’agent écrit, vous décidez, et vous signez. Bon code à toutes et à tous, et à bientôt ! »`,
];
// @@NOTES-END
