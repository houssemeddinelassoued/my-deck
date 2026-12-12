// ─── Module 7 · Examen blanc : 50 questions (banque .gh3-build/exam.json) ────

type ExamQ = { n: number; mod: number; q: string; opts: string[]; ok: number; why: string };
const EXAM: ExamQ[] = __EXAM_QUESTIONS__;

const EX_Section: Page = () => (
  <Section n={7} title="Examen blanc" sub="50 questions, 35 secondes chacune, chacun pour soi. Puis le corrigé commenté, sur les questions que vous choisissez." dur="45 min" kind="qcm">
    <SecItem n={1}>Les consignes</SecItem>
    <SecItem n={2}>Cinq blocs de dix questions</SecItem>
    <SecItem n={3}>La grille des réponses : comptez vos points</SecItem>
    <SecItem n={4}>Le corrigé commenté, puis la stratégie d’examen</SecItem>
  </Section>
);

// ─── Exam clock: 35 s per question, shared by every window (presenter + projection) ─
// localStorage holds { start, pausedAt, pausedTotal }; every window derives the current
// question from it, so the projection and the presenter view always show the same one.
const QSEC = 35;
const QMS = QSEC * 1000;
const N_Q = EXAM.length;
const EXAM_KEY = `osd-exam:${SLIDE_ID}`;
const EXAM_EVT = `${P}-exam`;
type ExamClock = { start: number | null; pausedAt: number | null; pausedTotal: number };
const NO_CLOCK: ExamClock = { start: null, pausedAt: null, pausedTotal: 0 };
const readClock = (): ExamClock => {
  if (typeof window === 'undefined') return NO_CLOCK;
  try {
    return { ...NO_CLOCK, ...(JSON.parse(window.localStorage.getItem(EXAM_KEY) ?? 'null') ?? {}) };
  } catch {
    return NO_CLOCK;
  }
};
const writeClock = (c: ExamClock) => {
  window.localStorage.setItem(EXAM_KEY, JSON.stringify(c));
  window.dispatchEvent(new Event(EXAM_EVT));
};
const elapsedOf = (c: ExamClock, now: number) => (c.start === null ? 0 : Math.max(0, (c.pausedAt ?? now) - c.start - c.pausedTotal));
// Clock positioned at the start of question index q (0-based), paused or running.
const clockAt = (q: number, paused: boolean): ExamClock => {
  const now = Date.now();
  return { start: now - q * QMS, pausedAt: paused ? now : null, pausedTotal: 0 };
};
const goNext = (current: number) => window.dispatchEvent(new CustomEvent('open-slide:goto', { detail: { index: current } }));

const useExamClock = (live: boolean) => {
  const [c, setC] = useState<ExamClock>(NO_CLOCK);
  const [now, setNow] = useState(0);
  useEffect(() => {
    const sync = () => {
      setC(readClock());
      setNow(Date.now());
    };
    sync();
    window.addEventListener('storage', sync);
    window.addEventListener(EXAM_EVT, sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener(EXAM_EVT, sync);
    };
  }, []);
  useEffect(() => {
    if (!live) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 200);
    return () => window.clearInterval(id);
  }, [live]);
  return [c, now] as const;
};

// Circular countdown: teal, then red for the last 10 seconds.
const EXAM_RED = '#D62828';
const ExamRing = ({ left, left_s, frac, paused, size = 210 }: { left: number; left_s: string; frac: number; paused: boolean; size?: number }) => {
  const R = size / 2 - 14;
  const circ = 2 * Math.PI * R;
  const red = !paused && left <= 10;
  const col = paused ? C.muted : red ? EXAM_RED : C.rasp;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ display: 'block' }} aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={R} fill="#fff" stroke={C.panel} strokeWidth={20} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={R}
          fill="none"
          stroke={col}
          strokeWidth={20}
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - frac)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 220ms linear, stroke 300ms ease' }}
        />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: col, transition: 'color 300ms ease' }}>
        <span style={{ fontFamily: body, fontWeight: 700, fontSize: paused ? 34 : 78, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{paused ? 'Pause' : left_s}</span>
        {paused ? null : <span style={{ marginTop: 2, fontSize: 20, fontWeight: 700, letterSpacing: '0.1em' }}>SECONDES</span>}
      </div>
    </div>
  );
};

const mmss = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
};

const EX_Consignes: Page = () => {
  const live = useIsActivePage();
  const { current } = useSlidePageNumber();
  const [c, now] = useExamClock(live);
  const el = elapsedOf(c, now);
  const running = c.start !== null && el < N_Q * QMS;
  return (
    <Frame mod={7} kind="qcm">
      <Title>Les consignes de l’examen blanc</Title>
      <div style={{ position: 'absolute', left: 120, top: 220, width: 1000, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Do n={1} tone="violet">
          Prenez une feuille, ou la <strong>grille de réponses</strong> du guide des labs (dernière page).
        </Do>
        <Do n={2} tone="violet">
          <strong>50 questions</strong>, en 5 blocs de 10. Chaque question reste <strong>35 secondes</strong> à l’écran, puis la suivante arrive toute seule.
        </Do>
        <Do n={3} tone="violet">
          Notez la lettre A, B, C ou D pour chaque numéro. Le compteur passe au <strong style={{ color: EXAM_RED }}>rouge</strong> pendant les 10 dernières secondes.
        </Do>
        <Do n={4} tone="violet">
          <strong>Ni Copilot, ni recherche, ni réponse dans le Chat</strong> : c’est votre diagnostic, pas une compétition.
        </Do>
        <Do n={5} tone="violet">
          Un doute ? Notez votre meilleure option et un « ? » : à l’examen, une réponse vide vaut zéro.
        </Do>
      </div>
      <div style={{ position: 'absolute', left: 1200, top: 220, width: 600, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22 }}>
        <div className={A.in} style={{ display: 'flex', alignItems: 'center', gap: 22, ...dl(200) }}>
          <ExamRing left={QSEC} left_s={String(QSEC)} frac={1} paused={false} size={170} />
          <div style={{ fontSize: 24, lineHeight: 1.4, color: C.soft }}>
            50 × 35 s
            <br />
            <strong style={{ color: C.ink }}>≈ 29 minutes</strong>
          </div>
        </div>
        <Btn
          icon="play"
          size={26}
          onClick={() => {
            writeClock(clockAt(0, false));
            goNext(current);
          }}
        >
          {running ? 'Relancer depuis la question 1' : 'Lancer l’examen'}
        </Btn>
        {running ? (
          <Hint>Examen en cours : question {Math.min(N_Q, Math.floor(el / QMS) + 1)} sur 50.</Hint>
        ) : (
          <Hint>Le bouton démarre le chronomètre et ouvre le bloc 1.</Hint>
        )}
      </div>
    </Frame>
  );
};

// One block of 10 questions, paced by the exam clock (35 s each, automatic).
const ExamBloc = ({ bloc }: { bloc: number }) => {
  const live = useIsActivePage();
  const { current } = useSlidePageNumber();
  const [c, now] = useExamClock(live);
  const lo = bloc * 10;
  const hi = Math.min(N_Q, lo + 10);
  const started = c.start !== null;
  const paused = c.pausedAt !== null;
  const el = elapsedOf(c, now);
  const gq = started ? Math.floor(el / QMS) : lo;
  const finished = started && gq >= N_Q;
  const inBloc = gq >= lo && gq < hi;
  const qi = finished && bloc === 4 ? N_Q - 1 : inBloc ? gq : lo;
  const q = EXAM[qi];
  const leftMs = inBloc ? QMS - (el % QMS) : QMS;

  // Arriving on this page by hand while the clock is elsewhere: the clock follows the page.
  const wasLive = useRef(false);
  useEffect(() => {
    if (live && !wasLive.current) {
      const cl = readClock();
      const g = cl.start === null ? lo : Math.floor(elapsedOf(cl, Date.now()) / QMS);
      if (cl.start !== null && g < N_Q && (g < lo || g >= hi)) writeClock(clockAt(lo, cl.pausedAt !== null));
    }
    wasLive.current = live;
  }, [live, lo, hi]);
  // End of the block: turn the page by itself (once, right after the last question).
  const turned = useRef(false);
  useEffect(() => {
    if (!live) {
      turned.current = false;
      return;
    }
    if (started && !paused && !turned.current && el >= hi * QMS && el < hi * QMS + 2500) {
      turned.current = true;
      goNext(current);
    }
  }, [live, started, paused, el, hi, current]);

  const act = (f: () => void) => () => f();
  const ctl: CSSProperties = { position: 'absolute', left: 120, top: 905, display: 'flex', alignItems: 'center', gap: 12 };
  return (
    <Frame mod={7} kind="qcm" label={`Examen blanc · Bloc ${bloc + 1} sur 5`}>
      <div style={{ position: 'absolute', left: 120, top: 112, display: 'flex', gap: 8 }}>
        {EXAM.slice(lo, hi).map((x, i) => {
          const j = lo + i;
          return (
            <span key={x.n} style={{ width: 62, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 19, background: j === qi ? C.deep : started && j < gq ? mix(C.deep, 25) : C.panel, color: j === qi ? '#fff' : started && j < gq ? C.deep : C.muted, transition: 'all 300ms ease' }}>
              {x.n}
            </span>
          );
        })}
      </div>
      <div style={{ position: 'absolute', right: 120, top: 96 }}>
        <ExamRing left={leftMs / 1000} left_s={String(Math.ceil(leftMs / 1000))} frac={started && inBloc ? leftMs / QMS : 1} paused={started && paused} />
      </div>
      <div key={q.n} className={A.in} style={{ position: 'absolute', left: 120, top: 260, width: 1680, animationDuration: '450ms' } as CSSProperties}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 26, maxWidth: 1400 }}>
          <span style={{ flex: 'none', fontFamily: display, fontSize: 96, lineHeight: 1, color: C.deep }}>{q.n}</span>
          <span style={{ fontSize: 40, lineHeight: 1.3, color: C.ink }}>{q.q}</span>
        </div>
        <div style={{ marginTop: 44, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
          {q.opts.map((o, i) => (
            <div key={i} style={{ boxSizing: 'border-box', minHeight: 128, display: 'flex', alignItems: 'center', gap: 22, padding: '18px 26px', background: C.card, boxShadow: SHADOW }}>
              <span style={{ flex: 'none', width: 58, height: 58, display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.deep, color: '#fff', fontFamily: body, fontWeight: 700, fontSize: 30 }}>{LETTERS[i]}</span>
              <span style={{ fontSize: 28, lineHeight: 1.35, color: C.ink }}>{o}</span>
            </div>
          ))}
        </div>
      </div>
      {!started ? (
        <div style={ctl}>
          <Btn icon="play" size={22} onClick={act(() => writeClock(clockAt(lo, false)))}>
            Lancer l’examen à la question {lo + 1}
          </Btn>
          <Hint>35 secondes par question, défilement automatique.</Hint>
        </div>
      ) : finished ? (
        <div style={ctl}>
          <Tag tone="green" size={22}>
            <Icon name="checkCircle" size={22} /> Examen terminé
          </Tag>
          <Btn ghost icon="reset" size={18} onClick={act(() => writeClock(NO_CLOCK))}>
            Réinitialiser
          </Btn>
        </div>
      ) : (
        <div style={ctl}>
          <Btn ghost size={18} onClick={act(() => writeClock(clockAt(Math.max(lo, qi - 1), paused)))} disabled={qi <= lo}>
            ‹ Précédente
          </Btn>
          <Btn icon={paused ? 'play' : 'pause'} size={18} onClick={act(() => (paused ? writeClock({ ...c, pausedTotal: c.pausedTotal + (Date.now() - (c.pausedAt ?? Date.now())), pausedAt: null }) : writeClock({ ...c, pausedAt: Date.now() })))}>
            {paused ? 'Reprendre' : 'Pause'}
          </Btn>
          <Btn ghost size={18} onClick={act(() => writeClock(clockAt(qi + 1, paused)))}>
            Suivante ›
          </Btn>
          <span style={{ marginLeft: 18, fontFamily: mono, fontSize: 21, color: C.muted }}>Temps restant · {mmss(N_Q * QMS - el)}</span>
        </div>
      )}
    </Frame>
  );
};

const EX_Bloc1: Page = () => <ExamBloc bloc={0} />;
const EX_Bloc2: Page = () => <ExamBloc bloc={1} />;
const EX_Bloc3: Page = () => <ExamBloc bloc={2} />;
const EX_Bloc4: Page = () => <ExamBloc bloc={3} />;
const EX_Bloc5: Page = () => <ExamBloc bloc={4} />;

// ─── Grille des réponses ────────────────────────────────────────────────────
const EX_Grille: Page = () => (
  <Frame mod={7} kind="qcm" beats={1}>
    <Title>La grille : comptez vos points</Title>
    <Lede>Un point par bonne réponse. Notez les numéros manqués : on les corrige ensemble.</Lede>
    <div style={{ position: 'absolute', left: 120, top: 270, width: 1120, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 8 }}>
      {EXAM.map((q, i) => (
        <div key={q.n} className={A.in} style={{ height: 104, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: C.panel, boxShadow: `inset 0 -5px 0 ${modC(q.mod)}`, ...dl(i * 12) }}>
          <span style={{ fontFamily: mono, fontSize: 18, color: C.muted }}>{q.n}</span>
          <span className={b.pop(1)} style={{ fontFamily: body, fontWeight: 700, fontSize: 38, color: C.deep, ...dl(i * 15) }}>
            {LETTERS[q.ok]}
          </span>
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 1300, top: 270, width: 500, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Eyebrow cls={A.in}>Votre lecture</Eyebrow>
      {(
        [
          ['green', '40 à 50', 'Prêt : réservez votre date d’examen.'],
          ['yellow', '35 à 39', 'Presque : révisez vos domaines faibles, refaites un test d’entraînement.'],
          ['coral', 'Moins de 35', 'Reprenez les modules manqués et les labs avant de vous inscrire.'],
        ] as [Tone, string, string][]
      ).map(([tone, s, t], i) => (
        <div key={s} className={A.right} style={{ padding: '18px 22px', background: T[tone].bg, boxShadow: `inset 8px 0 0 ${STRONG[tone]}`, ...dl(300 + i * 120) }}>
          <div style={{ fontSize: 30, fontWeight: 700, color: T[tone].fg }}>{s}</div>
          <div style={{ marginTop: 4, fontSize: 22, lineHeight: 1.35, color: C.ink }}>{t}</div>
        </div>
      ))}
      <div className={A.fade} style={{ marginTop: 6, fontSize: 20, lineHeight: 1.4, color: C.muted, ...dl(800) }}>
        Le trait de couleur sous chaque case indique le module. Repère : 80 % ici donne de la marge pour les 700 / 1 000 de l’examen réel.
      </div>
    </div>
  </Frame>
);

// ─── Corrigé commenté : le formateur choisit un numéro, puis révèle la réponse ─
const EX_Review: Page = () => {
  const [sel, setSel] = useState(1);
  const [shown, setShown] = useState(false);
  const [seen, setSeen] = useState<number[]>([]);
  const q = EXAM.find((x) => x.n === sel) ?? EXAM[0];
  const pick = (n: number) => {
    setSel(n);
    setShown(false);
  };
  const reveal = () => {
    setShown(true);
    setSeen((s) => (s.includes(sel) ? s : [...s, sel]));
  };
  return (
    <Frame mod={7} kind="qcm">
      <Title>Le corrigé commenté</Title>
      <Lede>Annoncez les numéros qui vous ont posé problème : je les ouvre, vous votez, puis je révèle.</Lede>
      <div style={{ position: 'absolute', left: 120, top: 270, width: 540, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
        {EXAM.map((x) => {
          const on = x.n === sel;
          const done = seen.includes(x.n);
          return (
            <button
              key={x.n}
              type="button"
              data-osd-interactive
              onClick={(e) => {
                e.currentTarget.blur();
                pick(x.n);
              }}
              style={{ all: 'unset', cursor: 'pointer', height: 58, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 20, background: on ? C.deep : done ? mix(C.green, 18) : C.panel, color: on ? '#fff' : C.ink, boxShadow: `inset 0 -4px 0 ${modC(x.mod)}` }}
            >
              {x.n}
            </button>
          );
        })}
      </div>
      <div key={q.n} className={A.right} style={{ position: 'absolute', left: 720, top: 270, width: 1080, animationDuration: '350ms' } as CSSProperties}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Tag tone="grey" size={19}>
            Question {q.n}
          </Tag>
          <Tag tone="teal" size={19}>
            Module {q.mod} · {MOD_TITLES[q.mod]}
          </Tag>
        </div>
        <div style={{ marginTop: 16, fontSize: 31, lineHeight: 1.3, color: C.ink }}>{q.q}</div>
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {q.opts.map((o, i) => {
            const ok = shown && i === q.ok;
            const off = shown && i !== q.ok;
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 18px', background: ok ? T.green.bg : C.card, boxShadow: ok ? `inset 0 0 0 3px ${C.green}` : SHADOW, opacity: off ? 0.45 : 1, transition: 'all 350ms ease' }}>
                <span style={{ flex: 'none', width: 42, height: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', background: ok ? C.green : C.panel, color: ok ? '#fff' : C.soft, fontWeight: 700, fontSize: 22 }}>{LETTERS[i]}</span>
                <span style={{ fontSize: 23, lineHeight: 1.35, color: C.ink }}>{o}</span>
                {ok ? <Icon name="check" size={28} color={C.green} sw={3} style={{ marginLeft: 'auto' }} /> : null}
              </div>
            );
          })}
        </div>
        {shown ? (
          <Callout key="why" tone="violet" icon="bulb" title={`Réponse ${LETTERS[q.ok]} · pourquoi`} size={23} cls={A.in} style={{ marginTop: 18 }}>
            {q.why}
          </Callout>
        ) : (
          <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 18 }}>
            <Btn icon="eye" size={22} onClick={reveal}>
              Révéler la réponse
            </Btn>
            <Hint>Faites d’abord voter : « A, B, C ou D ? »</Hint>
          </div>
        )}
      </div>
    </Frame>
  );
};

// ─── Stratégie d'examen ─────────────────────────────────────────────────────
const EX_Strategie: Page = () => (
  <Frame mod={7}>
    <Title>Le jour J : six réflexes d’examen</Title>
    <div style={{ position: 'absolute', left: 120, top: 220, width: 1680, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      {(
        [
          ['search', 'Lisez toute la question', 'Repérez BEST, FIRST, MOST, NOT : un mot change la réponse.'],
          ['x', 'Éliminez d’abord', 'Deux options sont souvent absurdes. Restent deux : relisez la question.'],
          ['flag', 'Marquez et avancez', 'Une question bloque ? Marquez-la pour revue, revenez à la fin.'],
          ['clock', 'Gérez votre temps', '100 minutes : faites un point à mi-parcours. +30 min possibles si l’anglais vous ralentit.'],
          ['check', 'Ne laissez rien vide', 'Pas de pénalité pour une mauvaise réponse : répondez à tout.'],
          ['book', 'Pensez fonctions disponibles', 'L’examen porte surtout sur le GA. Le vocabulaire est celui de la documentation officielle.'],
        ] as [IconName, string, string][]
      ).map(([icon, t, s], i) => (
        <Card key={t} icon={icon} title={t} size={23} pad={28} cls={A.in} style={{ height: 300, ...dl(100 + i * 90) }}>
          {s}
        </Card>
      ))}
    </div>
    <Callout tone="teal" icon="monitor" title="Avant de vous inscrire" size={23} cls={A.in} style={{ position: 'absolute', left: 120, top: 890, width: 1680, ...dl(700) }}>
      Faites le test d’entraînement gratuit de Microsoft Learn (« Practice Assessment ») et la démo de l’environnement d’examen.
    </Callout>
  </Frame>
);

// @@PAGES-BEGIN
export const __pages = [EX_Section, EX_Consignes, EX_Bloc1, EX_Bloc2, EX_Bloc3, EX_Bloc4, EX_Bloc5, EX_Grille, EX_Review, EX_Strategie];
// @@PAGES-END
// @@NOTES-BEGIN
export const __notes = [
  `⏱ 1 min · EXAMEN BLANC · 16 h 05

OBJECTIF — Faire passer un diagnostic individuel sur les six domaines.

DIRE — « Place à l’entraînement : 50 questions, 30 minutes. Puis la grille, et le corrigé des questions que vous choisirez. »

TRANSITION — « Les consignes. »`,
  `⏱ 2 min · CONSIGNES

OBJECTIF — Cadre clair : chacun pour soi, réponses sur papier, score personnel.

ANIMATION — Lisez les cinq consignes. Rappelez où est la grille de réponses (dernière page du guide des labs, bouton Labs). Puis cliquez « Lancer l’examen » : le chronomètre démarre et le bloc 1 s’ouvre. Ensuite tout est automatique : 35 secondes par question, changement de page à la fin de chaque bloc. Le chronomètre est partagé entre la vue présentateur et la projection.

DIRE — « Personne ne verra votre score : il sert à savoir quoi réviser. Pas de Copilot, pas de recherche. »

TRANSITION — « Bloc 1. »`,
  `⏱ 6 min · BLOC 1 (questions 1 à 10)

ANIMATION — Défilement automatique : une question toutes les 35 secondes, compteur circulaire sarcelle puis rouge pendant les 10 dernières secondes. Lisez chaque question à voix haute avec ses options, puis taisez-vous. Boutons en bas : « ‹ Précédente », « Pause / Reprendre » (une coupure de son, une question), « Suivante › ». À la question 10, la page passe seule au bloc 2. Si vous changez de page à la main, le chronomètre se cale sur le début du bloc affiché. Ne commentez rien pendant l’examen.`,
  `⏱ 6 min · BLOC 2 (questions 11 à 20)

ANIMATION — Automatique. Le « Temps restant » en bas indique la fin prévue de l’examen.`,
  `⏱ 6 min · BLOC 3 (questions 21 à 30)

ANIMATION — Automatique. Annoncez « mi-parcours » au début du bloc.`,
  `⏱ 6 min · BLOC 4 (questions 31 à 40)

ANIMATION — Automatique.`,
  `⏱ 6 min · BLOC 5 (questions 41 à 50)

ANIMATION — Automatique. À la fin de la question 50, la grille s’ouvre seule (réponses encore masquées). « Réinitialiser » remet le chronomètre à zéro pour une autre session.`,
  `⏱ 3 min · GRILLE

ANIMATION — La grille s’affiche sans les lettres ; → beat 1 les révèle. Laissez deux minutes pour compter.

DIRE — « Comptez vos points, pour vous. Notez les numéros manqués. » Lisez les trois paliers. « Le trait de couleur vous dit de quel module vient chaque question : c’est votre liste de révision. »

TRANSITION — « Quels numéros voulez-vous qu’on corrige ? »`,
  `⏱ 8 min · CORRIGÉ COMMENTÉ

OBJECTIF — Corriger les questions qui ont posé problème au groupe, pas toutes.

ANIMATION — Demandez « Quels numéros vous ont posé problème ? Annoncez-les au micro. » Cliquez le numéro : la question s’affiche SANS la réponse. Faites voter à voix haute (« A, B, C ou D ? »), écoutez une justification, puis « Révéler la réponse » : la bonne option passe en vert, l’explication apparaît. Les numéros déjà corrigés restent teintés en vert dans la grille. Notez les numéros cités plusieurs fois : ils disent ce qu’il faut réexpliquer. Visez 6 à 8 questions.

TRANSITION — « Dernier conseil avant la clôture : comment passer l’examen. »`,
  `⏱ 3 min · STRATÉGIE

OBJECTIF — Donner les réflexes d’examen.

DIRE — Parcourez les six cartes. « Le plus important : lisez toute la question, et ne laissez rien vide. »

TRANSITION — « Et pour s’inscrire ? »`,
];
// @@NOTES-END
