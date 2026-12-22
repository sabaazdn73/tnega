// engineering/EngineeringHome.jsx
//
// tnega.app's home since 2026-10-19 (owner): the structural engineering
// review agent. The tokenized-stock product moved to /finance (basePath.js).
//
// WHAT THIS PAGE MAY SAY. The page never says the agent reads a drawing. It
// describes what the agent is designed to check, shows the check library (the 3D town, public/town/, general
// engineering content from the public codes) and says who builds it.
//
// THE PAGE, TOP TO BOTTOM (owner, 2026-12-08):
//   1. the headline and, right under it, the live 3D town, unchanged;
//   2. the work on this site and where each part stands;
//   3. one building in five views: the site, two structural sheets
//      (StructuralSheets.jsx) and the checks and failure cards of its walls;
//   4. the evaluation results and how the test tasks are built;
//   5. how the review will work;
//   6. the two talks, each with its cover, playing in the page;
//   7. who builds it.
// The small apps moved out of the header into one "More work" menu and the
// footer, so the header carries the structural engineering sections only.
//
// Every engineering statement in the five views is the town's own content
// (public/town/town.js): the geometry table of the office building, the parts
// and their failure-card counts, and the checks and failure cards of
// "Structural walls and core". When the town changes, change this with it.
//
// Loaded on its own by main.jsx, without the finance product's wallet
// providers, so the home page carries none of that code.

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Maximize2, Linkedin, Play } from 'lucide-react';
import Brand from '../shell/Brand';
import ThemeToggle from '../theme/ThemeToggle';
import { updatePageMeta } from '../seoMeta';
import { ENGINEERING_COPY } from '../siteCopy';
import { SheetS101, SheetS201, SheetS301, SheetS302 } from './StructuralSheets';

const LINKEDIN = 'https://www.linkedin.com/in/saba-azadegan-2974b622a/';
const HARNESS = 'https://github.com/sabaazdn73/expert-eval-harness';

// The two talks. Each shows its cover first; the youtube-nocookie player
// (allowed in vercel.json frame-src) replaces the cover on click, so nothing
// is fetched from YouTube until the visitor asks for the video. The covers
// are served from this site: talk-video.jpg is the talk's YouTube cover,
// hackathon-video.jpg the opening slide of the walkthrough.
const TALKS = [
  {
    key: 'talk', id: 'JYRgS2VCLQQ', cover: '/eval/talk-video.jpg',
    coverAlt: 'Cover of the talk: a slide titled tnega.app showing the RC Code Town',
    kind: 'Talk, 4 minutes', title: 'How AI is trained on structural engineering',
    text: 'How a realistic engineering task is designed, how models attempt it and are graded against an answer key, and why a structural engineer who knows the governing codes has to stay in control of the loop.',
  },
  {
    key: 'walkthrough', id: 'IWcEG7c-mQU', cover: '/eval/hackathon-video.jpg',
    coverAlt: 'Opening slide of the Structural Review Eval walkthrough, with Saba Azadegan presenting',
    kind: 'Walkthrough, under 5 minutes', title: 'Structural Review Eval: where frontier models sign off on unsafe engineering',
    text: 'The six tasks, how each answer is graded against the expert key, the results, and why the models fail at choosing the governing rule rather than at the arithmetic.',
  },
];

const NAV = [
  ['#town', 'Code town'],
  ['#eval', 'Evaluation'],
  ['#how', 'Review pipeline'],
  ['#talks', 'Talks'],
];

// The owner's small apps (owner, 2026-11-24): mini apps are tools that run in
// the browser; mini dApps are the ones that work onchain. Cross-Border was the
// team project of the University of Zurich summer school that Saba led;
// TrustCycle is her IOTA hackathon app. Both live off this site.
const APP_GROUPS = [
  { title: 'Mini apps', links: [
    { href: '/notebook/', label: 'Review notebook', note: 'evaluating frontier models on civil engineering' },
    { href: '/bim/', label: 'BIM practice', note: 'a free structural BIM course with an automatic checker' },
    { href: '/hava/', label: 'Hava', note: 'draw in the air with your hands' },
  ] },
  { title: 'Mini dApps', links: [
    { href: '/finance', label: 'Tnega Finance', note: 'what each tokenized stock really costs to buy' },
    { href: 'https://f2f-uzh.vercel.app', label: 'Cross-Border', note: 'fiat-to-fiat settlement, a summer school team project', external: true },
    { href: 'https://trustcycle.tech', label: 'TrustCycle', note: 'recommendation letters on IOTA', external: true },
  ] },
  { title: 'Also here', links: [
    { href: '/photography/', label: 'Photography', note: "Saba's photography portfolio" },
  ] },
];

// The work on this site and where each part stands. tone: 'live' | 'plain' | 'dev'.
const WORK = [
  { name: 'Code town', status: 'Live', tone: 'live', href: '/town/', link: 'Open the town', newTab: true,
    text: 'Seven kinds of structure at true scale: six in concrete, one of them a girder road bridge, and a steel railway bridge. Click a member to see the governing provisions and where a general AI model is likely to go wrong, with what that error costs. 7 structure types, 16 member groups, 88 failure cards, 25 review scenarios.' },
  { name: 'Structural Review Eval', status: 'Results published', tone: 'live', href: '#eval', link: 'See the results',
    text: 'Six review tasks on US codes, written and keyed by a structural engineer, run on four frontier models in 42 trials.' },
  { name: 'Review Gauntlet', status: 'Live', tone: 'live', href: '/gauntlet/', link: 'Open the gauntlet', newTab: true,
    text: 'The 42 trials of the six review tasks, each stamped approved, rejected or no answer. Switch the code book closed or open and follow each model through the six rounds.' },
  { name: 'Task pipeline', status: 'Public, read only', tone: 'plain', href: '/eval/', link: 'Open the pipeline', newTab: true,
    text: 'Nine stages for building a test task, with three human gates that cannot pass without a signature.' },
  { name: 'Review notebook', status: 'Live', tone: 'live', href: '/notebook/', link: 'Read the notebook',
    text: 'For civil engineers evaluating frontier models on structural review.' },
  { name: 'BIM practice', status: 'Live', tone: 'live', href: '/bim/', link: 'Start practising',
    text: 'A free structural BIM course with an automatic checker, so anyone can practise without paid software.' },
  { name: 'Open road safety data', status: 'Live', tone: 'live', href: '/road-data/', link: 'Open the data', newTab: true,
    text: 'Open records of bridges, road works, crashes and traffic counts for Belgium, the Netherlands and Germany, from 30 public sources, joined per bridge, road and region. With a map, and files on GitHub that anyone can add to.' },
  { name: 'Review agent', status: 'Open to pilots', tone: 'dev', href: LINKEDIN, link: 'Talk about a pilot', newTab: true,
    text: 'Designed to check reinforced concrete drawings against the code of record and send every life-safety finding to an engineer.' },
];
const TONE = { live: 'text-pos', plain: 'text-muted', dev: 'text-warn' };

// What happens on this site, in order. Step 4 files every error by the stage of a project where it happens
// (STAGES), and step 5 hands that record to the review agent.
const HOW = [
  { title: 'Model the structure', status: 'Live', tone: 'live',
    text: 'Seven kinds of structure at true scale: six in concrete, one of them a girder road bridge, and a steel railway bridge. Each member links to the provisions that govern it and the errors already found there.' },
  { title: 'Write the tests', status: 'Live', tone: 'live',
    text: 'A structural engineer writes review tasks from realistic project documents, each with an answer key checked against the code text.' },
  { title: 'Run the models', status: 'Live', tone: 'live',
    text: 'Current models answer every task several times. Each answer is scored item by item against the key, and the results are published.' },
  { title: 'File each error by project stage', status: 'In progress', tone: 'dev',
    text: 'Every error is filed under the stage of a project where it happens, with a source anyone can open. An error without a source is marked as not yet sourced.' },
  { title: 'Give the record to the agent', status: 'Planned', tone: 'plain',
    text: 'The review agent looks the record up through an internal MCP server: for any stage, what to check, where models usually go wrong, and the source. Life-safety findings still go to an engineer.' },
];
const STAGES = ['Code provisions', 'Design of each member', 'Foundations and retaining structures', 'Quantity takeoff and cost', 'Construction on site', 'Site safety', 'Assessment of existing structures'];

const VIEWS = [
  ['Whole site', 'What is being reviewed?'],
  ['Structural system', 'What carries the load?'],
  ['Members', 'Which part is under review?'],
  ['Checks', 'Which clause governs?'],
  ['AI error risk', 'Where would a general model go wrong?'],
];

// The office building's parts in the town, with their failure-card counts (town.js, STRUCTURES.bldg.parts).
const PARTS = [
  ['footing', 'Footings and mat', 6], ['column', 'Columns', 5], ['beam', 'Beams and girders', 7],
  ['oneway', 'One-way slabs', 4], ['flat', 'Transfer slab / flat plate', 4], ['joint', 'Beam-column joints', 4],
  ['wall', 'Structural walls and core', 7], ['seismic', 'Lateral system and seismic analysis', 5], ['construction', 'Construction and QA', 6],
];

// Four of the eight critical checks of "Structural walls and core", keyed to the keynotes on sheet S-301.
const CHECKS = [
  ['18.10.3.1', 'Shear amplification Ve = Ωv ωv Vu in special walls', 'Wall panel, grids B to C'],
  ['18.10.6.2', 'Boundary elements: need, height, thickness and drift capacity', 'Wall ends at columns B and C'],
  ['18.10.2.3(c)', 'No lap splices in boundary regions at the critical section', 'Toned boundary regions at the base of the wall'],
  ['ASCE 7 12.10.2.1', 'Collector force with Ω0, largest of three cases', 'Beams on the wall line, each floor'],
];

// Three of the seven failure cards of "Structural walls and core", numbered as the flags on sheet S-302: [cost, clause, error, result].
const CARDS = [
  ['Life safety', '18.10.3.1', 'Wall shear taken from the analysis with a fixed overstrength of 1.5, or with no amplification.', 'Design shear is underestimated; the wall can fail in shear before it yields in flexure.'],
  ['Life safety', '18.10.6.2(b)', 'Special boundary elements checked for their height only. The wall thickness and drift-capacity checks, (ii) or (iii), are skipped.', 'A thin wall boundary buckles or crushes at the base under the design displacement, as seen in recent earthquakes.'],
  ['Financial', '11.6', 'Minimum wall steel taken from a remembered ratio without checking bar size and fy.', 'Shrinkage cracking in exposed walls; repair and waterproofing costs.'],
];

const WHY = [
  ['The code edition changes the answer', 'Rules that changed between ACI 318-14 and 318-19, or between ASCE 7-10 and 7-16, are applied in their old form from memory.'],
  ['Multi-part clauses are applied in half', 'A provision with several conditions is checked for the first one, and the rest is missed.'],
  ['Site inputs are assumed', 'Soil bearing, exposure class or seismic parameters that the documents do not give are filled in with a "typical" value instead of being asked for.'],
];

// The micro1 Eval Hackathon results of 5 November 2026, as on the summary sheet
// (public/eval/structural-review-eval.png): passes out of trials with the 95%
// interval of the pass rate, in the shared sandbox and with the code library,
// and the mean score in each.
const MODELS = [
  { name: 'Claude Sonnet 5.5', sandbox: [0, 12, '0–24'], library: [5, 12, '19–68'], score: [42, 63] },
  { name: 'Claude Haiku 5.5', sandbox: [0, 12, '0–24'], library: [2, 12, '5–45'], score: [32, 55] },
  { name: 'Gemini 4 Argon', sandbox: [0, 6, '0–39'], library: [3, 6, '19–81'], score: [38, 54] },
  { name: 'Gemini 3.8 Flash', sandbox: [0, 12, '0–24'], library: [3, 12, '9–53'], score: [26, 35] },
  { name: 'All four models', sandbox: [0, 42, '0–8'], library: [13, 42, '19–46'], score: [34, 51] },
];

const STEPS = [
  { who: 'Agent', title: 'Read the drawing set', text: 'Every sheet of the PDF, at full resolution: plans, sections, schedules and general notes, with the code edition of record taken from the notes, never assumed.' },
  { who: 'Agent', title: 'Run the checks for each member', text: 'One check module per member type, from the library in the town: the governing clauses, the inputs each one needs, and what to ask for when an input is missing.' },
  { who: 'Code', title: 'Calculate in code, not in the model', text: 'Lap lengths, shear capacities and drift limits are computed by deterministic code. The model decides which provision applies; it does not do the arithmetic.' },
  { who: 'Second reviewer', title: 'Check it a second time, independently', text: 'A second reviewer that has not seen the first answer repeats the check. Where the two disagree, the finding is marked for the engineer.' },
  { who: 'Engineer', title: 'The engineer decides', text: 'Disagreements, missing inputs and every life-safety finding go to an engineer first. The report cites each clause, its consequence and the fix. The engineer of record signs, not the agent.' },
];

const H2 = 'text-[26px] leading-[32px] sm:text-[30px] sm:leading-[36px] font-semibold tracking-[-0.01em]';
const LINK = 'inline-flex items-center gap-1.5 py-2.5 text-[14px] font-semibold underline underline-offset-4 decoration-line-strong hover:decoration-fg';
const LABEL = 'text-[12px] font-semibold uppercase tracking-[0.12em] text-muted';

// The header's one menu for everything that is not structural engineering.
// A <details> element, so it opens with a click or the keyboard without any
// script; the page closes it again on an outside click.
function MoreWork({ align = 'right' }) {
  return (
    <details className="app-menu relative">
      <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer inline-flex items-center gap-1 text-muted hover:text-fg hover:underline">
        More work <ChevronDown size={13} aria-hidden="true" />
      </summary>
      <div className={`absolute ${align === 'right' ? 'right-0' : 'left-0'} top-full mt-3 z-30 w-[300px] max-w-[calc(100vw-2rem)] rounded border border-line bg-page shadow-lg p-2 whitespace-normal`}>
        {APP_GROUPS.map((g) => (
          <div key={g.title} className="py-1">
            <p className="px-3 pt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">{g.title}</p>
            {g.links.map((l) => (
              <a key={l.href} href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener' } : {})} className="block rounded px-3 py-2 hover:bg-inset">
                <span className="inline-flex items-center gap-1 font-semibold">{l.label}{l.external && <ArrowUpRight size={12} aria-hidden="true" />}</span>
                <span className="block text-[12px] font-normal text-muted leading-[17px]">{l.note}</span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </details>
  );
}

// The town in the hero is a same-origin iframe, so the page can ask it for a
// view (town.js: the "Whole site" button, and select(structure, part, move)).
function showInTown(act) {
  try {
    const w = document.getElementById('town-frame')?.contentWindow;
    if (w) act(w);
  } catch (e) { /* the town has not loaded yet: the scroll below still takes the visitor to it */ }
  const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('town')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
}
const showWholeSite = () => showInTown((w) => w.document.getElementById('overview')?.click());
const showPart = (part) => showInTown((w) => { if (w.select) { w.select('bldg', null, true); w.select('bldg', part, false); } });

function Talk({ talk, playing, onPlay }) {
  return (
    <article id={talk.key} className="scroll-mt-4 min-w-0">
      <div className="rounded-lg border border-line overflow-hidden bg-black aspect-video">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${talk.id}?rel=0&autoplay=1`}
            title={`${talk.title}, by Saba Azadegan`}
            className="block w-full h-full border-0"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={onPlay} aria-label={`Play here: ${talk.title}`} className="group relative block w-full h-full cursor-pointer">
            <img src={talk.cover} alt={talk.coverAlt} className="block w-full h-full object-cover" loading="lazy" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex items-center justify-center w-[68px] h-[68px] rounded-full bg-white text-black shadow-lg group-hover:scale-105 transition-transform">
                <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true"><path d="M9 5L23 14L9 23Z" fill="currentColor" /></svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <p className="mt-4 text-[13px] text-muted">{talk.kind}</p>
      <h3 className="mt-1 text-[19px] leading-[25px] font-semibold">{talk.title}</h3>
      <p className="mt-2 text-[14px] leading-[22px] text-muted">{talk.text}</p>
      <a href={`https://www.youtube.com/watch?v=${talk.id}`} target="_blank" rel="noreferrer" className={`${LINK} mt-1`}>
        Open on YouTube <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </article>
  );
}

function Bar({ passed, trials, interval, strong }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex-1 h-2.5 rounded-sm bg-inset">
        <div className={`h-2.5 rounded-sm ${strong ? 'bg-fg' : 'bg-line-strong'}`} style={{ width: `${Math.round((passed / trials) * 100)}%` }} />
      </div>
      <span className="shrink-0 w-[104px] font-mono text-[12px]">{passed}/{trials} [{interval}]</span>
    </div>
  );
}

// The one-time intro: the town full screen behind the seven kinds of structure. It shows on a visitor's first visit
// to the home page in this browser, and never to a visitor who arrives on a link to a section, who asks the system
// for reduced motion, or whose browser cannot remember that it was shown. The footer has a link to see it again.
const INTRO_KEY = 'tnega-intro';
const INTRO_LIST = [
  ['bldg', 'Commercial and office building'], ['res', 'Residential tower'], ['park', 'Public parking structure'],
  ['wall', 'Foundations, basements and retaining walls'], ['bridge', 'Railway bridge KW51'], ['mixed', 'Mixed-use podium building'],
  ['rcb', 'Concrete girder road bridge'],
];
const INTRO_EASE = 'cubic-bezier(.2,.7,.2,1)';
function wantsIntro() {
  try {
    if (window.location.hash) return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return window.localStorage.getItem(INTRO_KEY) !== 'seen';
  } catch (e) { return false; }
}
const townWindow = () => document.getElementById('town-frame')?.contentWindow;
// What the town has written for one structure, counted by the town itself (town.js, introFacts).
function introFact(f) {
  if (!f) return ['', ''];
  if (f.cards && f.parts) return [f.cards, `failure cards written, across ${f.parts} parts of the structure`];
  if (f.tasks) return [f.tasks, 'expert review tasks written on this structure'];
  if (f.cards) return [f.cards, `failure cards written, with ${f.checks} critical checks`];
  return [f.checks, 'critical checks listed. The failure cards are planned.'];
}

export default function EngineeringHome() {
  useEffect(() => { updatePageMeta({ ...ENGINEERING_COPY, path: '/' }); }, []);
  const [intro, setIntro] = useState(() => (wantsIntro() ? 'on' : 'off'));
  const [townReady, setTownReady] = useState(false);
  const [facts, setFacts] = useState(null);
  const [pick, setPick] = useState(null);
  const [box, setBox] = useState(null);
  const slot = useRef(null);
  const enter = useRef(null);
  const introShown = useRef(false);
  const introOpen = intro !== 'off';
  const leave = () => {
    const r = slot.current?.getBoundingClientRect();
    setBox(r ? { top: r.top, left: r.left, width: r.width, height: r.height } : null);
    setIntro((v) => (v === 'on' ? 'leaving' : v));
  };
  const replay = () => { window.scrollTo(0, 0); setPick(null); setBox(null); setIntro('on'); };
  const choose = (key) => {
    setPick(key);
    try { townWindow()?.select?.(key, null, true); } catch (e) { /* the town is not ready yet */ }
  };
  // While the intro is up: remember it was shown, hold the page still, and leave on Escape, a scroll or a swipe up.
  useEffect(() => {
    if (!introOpen) return undefined;
    introShown.current = true;
    try { window.localStorage.setItem(INTRO_KEY, 'seen'); } catch (e) { /* shown this once only */ }
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    enter.current?.focus();
    let startY = null;
    const onKey = (e) => { if (['Escape', 'ArrowDown', 'PageDown'].includes(e.key)) leave(); };
    const onWheel = (e) => { if (e.deltaY > 0) leave(); };
    const onStart = (e) => { startY = e.touches[0]?.clientY ?? null; };
    const onEnd = (e) => { if (startY !== null && startY - (e.changedTouches[0]?.clientY ?? startY) > 50) leave(); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      root.style.overflow = before;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend', onEnd);
    };
  }, [introOpen]);
  // Tell the town: full-screen intro on, or back to its place in the page.
  useEffect(() => {
    if (!townReady || !introShown.current) return;
    let w = null;
    try { w = townWindow(); } catch (e) { w = null; }
    if (intro === 'on') {
      if (!w?.setIntro || !w.setIntro(true)) { setIntro('off'); return; }
      setFacts(w.introFacts());
    }
    if (intro === 'off') w?.setIntro?.(false);
  }, [intro, townReady]);
  useEffect(() => {
    if (intro !== 'leaving') return undefined;
    const t = setTimeout(() => setIntro('off'), 850);
    return () => clearTimeout(t);
  }, [intro]);
  const introStyle = !introOpen ? undefined : {
    position: 'fixed', zIndex: 60,
    ...(intro === 'leaving' && box
      ? { top: box.top, left: box.left, width: box.width, height: box.height, borderRadius: 8 }
      : { top: 0, left: 0, width: '100vw', height: '100dvh', borderRadius: 0 }),
    transition: ['top', 'left', 'width', 'height', 'border-radius'].map((k) => `${k} .8s ${INTRO_EASE}`).join(', '),
  };
  const allModels = MODELS[MODELS.length - 1];
  const [factNumber, factText] = pick
    ? introFact(facts?.[pick])
    : [`${allModels.sandbox[0]} of ${allModels.sandbox[1]}`, 'trials passed without the code text, across four models. micro1 Eval Hackathon, November 5, 2026.'];
  // Close an open header menu when the click lands outside it.
  useEffect(() => {
    const onClick = (e) => {
      document.querySelectorAll('details.app-menu[open]').forEach((d) => { if (!d.contains(e.target)) d.removeAttribute('open'); });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  const [view, setView] = useState(0);
  const [playing, setPlaying] = useState({});
  const play = (key) => setPlaying((p) => ({ ...p, [key]: true }));

  return (
    <div className="min-h-screen bg-page text-fg">
      <header className="border-b border-line">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-14 lg:h-16 flex items-center justify-between gap-3">
          <a href="/" aria-label="Tnega home"><Brand markClassName="w-[32px] h-[32px]" wordClassName="text-[20px]" /></a>
          <div className="flex items-center gap-5">
            <nav aria-label="Site" className="hidden lg:flex items-center gap-6 text-[14px] font-semibold whitespace-nowrap">
              {NAV.map(([href, label]) => <a key={href} href={href} className="hover:underline">{label}</a>)}
              <MoreWork />
            </nav>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="hidden sm:inline-flex h-10 px-4 rounded border border-line-strong text-[13px] font-semibold items-center">Talk about a pilot</a>
            <ThemeToggle />
          </div>
        </div>
        {/* Phones and tablets: the links get their own row under the logo instead of squeezing beside it. */}
        <nav aria-label="Site" className="lg:hidden border-t border-line">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-semibold whitespace-nowrap">
            {NAV.map(([href, label]) => <a key={href} href={href} className="hover:underline">{label}</a>)}
            <MoreWork align="left" />
          </div>
        </nav>
      </header>

      {introOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Introduction to Tnega"
          className={`fixed inset-0 z-[61] text-white transition-opacity duration-500 ${intro === 'leaving' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        >
          {/* Phones: dark at the top and bottom where the text sits, clear in the middle so the whole site shows.
              Wider screens: dark on the left where the text sits, clear on the right. */}
          <div aria-hidden="true" className="absolute inset-0 sm:hidden" style={{ background: 'linear-gradient(180deg, rgba(8,13,20,.93) 0%, rgba(8,13,20,.78) 27%, rgba(8,13,20,.06) 44%, rgba(8,13,20,.06) 58%, rgba(8,13,20,.82) 74%, rgba(8,13,20,.95) 100%)' }} />
          <div aria-hidden="true" className="absolute inset-0 hidden sm:block" style={{ background: 'linear-gradient(100deg, rgba(8,13,20,.9) 0%, rgba(8,13,20,.6) 45%, rgba(8,13,20,.16) 100%)' }} />
          <div className="relative h-full max-w-[1180px] mx-auto px-5 sm:px-8 pt-5 pb-6 sm:py-9 flex flex-col">
            <p className="text-[17px] sm:text-[20px] font-semibold tracking-[-0.01em]">Tnega</p>
            <div className="flex-1 flex flex-col justify-between pt-2 pb-4 sm:flex-none sm:my-auto sm:py-0 sm:grid gap-x-12 sm:gap-y-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] sm:items-end" style={{ textShadow: '0 1px 14px rgba(8,13,20,.6)' }}>
              <div>
                <p className="text-[13px] leading-[19px] sm:text-[15px] sm:leading-[23px] text-white/75 max-w-[460px]">An AI reviewer for structural drawings. It starts from seven kinds of structure, modelled in 3D:</p>
                <ul className="mt-2 sm:mt-4">
                  {INTRO_LIST.map(([key, name]) => (
                    <li key={key}>
                      <button
                        type="button"
                        onMouseEnter={() => choose(key)}
                        onFocus={() => choose(key)}
                        onClick={() => choose(key)}
                        aria-pressed={pick === key}
                        className={`block text-left py-[2px] sm:py-[3px] text-[16px] leading-[21px] sm:text-[33px] sm:leading-[42px] font-semibold tracking-[-0.01em] sm:tracking-[-0.015em] transition-colors ${pick === key ? 'text-white' : 'text-white/55 hover:text-white'}`}
                      >
                        {name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div aria-live="polite" className="lg:pb-1 min-h-[104px] sm:min-h-[132px]">
                <p className="text-[38px] leading-[42px] sm:text-[68px] sm:leading-[70px] font-semibold tracking-[-0.02em] tabular-nums">{factNumber}</p>
                <p className="mt-1.5 sm:mt-2 text-[13px] leading-[19px] sm:text-[15px] sm:leading-[23px] text-white/80 max-w-[330px]">{factText}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <button ref={enter} type="button" onClick={leave} className="h-11 sm:h-12 px-6 rounded bg-white text-black text-[15px] font-semibold">Enter the site</button>
              <span className="text-[12px] sm:text-[13px] text-white/65">or scroll down. You will see this intro once.</span>
            </div>
          </div>
        </div>
      )}

      <main>
        <section className="max-w-[1180px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14 items-end">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Structural engineering · AI review</p>
              <h1 className="mt-3 text-[34px] leading-[40px] sm:text-[46px] sm:leading-[52px] font-semibold tracking-[-0.02em] [text-wrap:balance]">
                An AI reviewer for structural drawings that knows where AI goes wrong.
              </h1>
            </div>
            <div>
              <p className="text-[16px] leading-[26px] text-muted">
                Tnega is building an agent that checks reinforced concrete drawings against the code of record,
                ACI 318-19 and ASCE 7-16, marks the provisions general AI models tend to misapply, and sends every
                life-safety finding to an engineer before anything is approved.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="#walk" className="h-11 px-5 rounded bg-accent text-accent-fg text-[14px] font-semibold inline-flex items-center">Walk through one building</a>
                <a href="#eval" className="h-11 px-5 rounded border border-line-strong text-[14px] font-semibold inline-flex items-center">See the evaluation results</a>
              </div>
              <p className="mt-4 text-[12px] text-muted">This page shows what the agent is designed to check.</p>
            </div>
          </div>

          <div id="town" className="mt-8 scroll-mt-4">
            <div className="flex flex-wrap items-center justify-between gap-x-4">
              <p className="text-[13px] text-muted">Code Town, live in 3D. Drag to orbit, click the model and scroll to zoom, click a part.</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                <button type="button" onClick={replay} className={LINK}><Play size={14} aria-hidden="true" /> Replay intro</button>
                <a href="/town/" target="_blank" rel="noreferrer" className={LINK}><Maximize2 size={14} aria-hidden="true" /> Open full screen</a>
              </div>
            </div>
            {introOpen && <div ref={slot} aria-hidden="true" className="h-[1100px] md:h-[720px]" />}
            <div className={`overflow-hidden bg-page ${introOpen ? '' : 'rounded-lg border border-line'}`} style={introStyle}>
              <iframe
                id="town-frame"
                src="/town/"
                title="Code Town: an interactive 3D model of concrete structures and a steel railway bridge, and their code checks"
                onLoad={() => setTownReady(true)}
                className={`block w-full border-0 ${introOpen ? 'h-full' : 'h-[1100px] md:h-[720px]'}`}
              />
            </div>
          </div>
        </section>

        <section id="how-it-works" className="max-w-[1180px] mx-auto px-4 sm:px-6 pb-16 scroll-mt-4">
          <div className="border-t border-fg pt-8">
            <h2 className={H2}>How it works</h2>
            <p className="mt-2 max-w-[720px] text-[16px] leading-[25px] text-muted">
              Tnega turns a structural engineer's review into tests, runs AI models on them, and keeps a sourced record of where they go wrong. The town above is the map of that record.
            </p>
            <ol className="mt-7 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-5">
              {HOW.map(({ title, status, tone, text }, i) => (
                <li key={title} className={`border-t-2 pt-3 ${tone === 'live' ? 'border-fg' : 'border-line-strong'}`}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[13px] text-muted tabular-nums">{i + 1}</span>
                    <span className={`text-[11.5px] font-semibold uppercase tracking-[0.1em] ${TONE[tone]}`}>{status}</span>
                  </div>
                  <h3 className="mt-1.5 text-[17px] leading-[22px] font-semibold">{title}</h3>
                  <p className="mt-2 text-[14px] leading-[21px] text-muted">{text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-9 rounded-lg border border-line bg-surface p-5 sm:p-6">
              <h3 className="text-[15px] leading-[21px] font-semibold">The stages of a project in the record (step 4)</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {STAGES.map((st) => <li key={st} className="rounded border border-line-strong bg-page px-3 py-1.5 text-[14px] leading-[20px]">{st}</li>)}
              </ul>
              <p className="mt-4 max-w-[760px] text-[14px] leading-[21px] text-muted">
                What has to be checked at each stage comes from codes, standards and public guides, each cited. Where models go wrong comes only from tests run here, never from a model's memory.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-surface">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] lg:gap-12">
            <h2 className={H2}>The work, and where each part stands</h2>
            <div className="border-t border-fg">
              {WORK.map((w, i) => (
                <div key={w.name} className={`grid gap-x-8 gap-y-2 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] ${i ? 'border-t border-line' : ''} ${i === WORK.length - 1 ? 'border-b' : ''}`}>
                  <div>
                    <h3 className="text-[19px] leading-[25px] font-semibold">{w.name}</h3>
                    <p className={`mt-1 text-[12px] font-semibold uppercase tracking-[0.1em] ${TONE[w.tone]}`}>{w.status}</p>
                  </div>
                  <div>
                    <p className="text-[15px] leading-[23px] text-muted">{w.text}</p>
                    <a href={w.href} {...(w.newTab ? { target: '_blank', rel: 'noreferrer' } : {})} className={LINK}>{w.link}{w.newTab && <ArrowUpRight size={14} aria-hidden="true" />}</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="walk" className="max-w-[1180px] mx-auto px-4 sm:px-6 py-16 scroll-mt-4">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
            <div>
              <h2 className={H2}>One building, five views</h2>
              <p className="mt-2 max-w-[640px] text-[16px] leading-[25px] text-muted">Follow the 12-story office from the site down to the clause. Each view answers one question.</p>
            </div>
            <button type="button" onClick={showWholeSite} className={LINK}>See the whole site in the 3D town</button>
          </div>

          <div role="group" aria-label="Views of the building" className="mt-7 grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {VIEWS.map(([title, question], i) => (
              <button
                key={title}
                type="button"
                onClick={() => setView(i)}
                aria-pressed={view === i}
                className={`text-left rounded px-4 py-3.5 border border-b-[3px] ${view === i ? 'bg-surface border-fg' : 'border-line-strong/50 hover:border-line-strong'}`}
              >
                <span className="block text-[12px] font-semibold text-muted">View {i + 1}</span>
                <span className="block text-[16px] font-semibold">{title}</span>
                <span className="block text-[14px] leading-[20px] text-muted">{question}</span>
              </button>
            ))}
          </div>

          <div className="mt-7 rounded-lg border border-line bg-surface overflow-hidden">
            {view === 0 && (
              <div className="p-6 sm:p-7 grid gap-8 md:grid-cols-[minmax(0,470px)_minmax(0,1fr)] items-start">
                <img src="/town/whole-site.jpg" alt="The whole Code Town in 3D on a gridded site sheet: columns in blue, beams in blue-green, walls and cores in red, railway bridge KW51 over the canal in front and the concrete girder road bridge on the far bank, each structure with its name tag" className="block w-full h-auto rounded border border-line" loading="lazy" />
                <div>
                  <h3 className="text-[22px] leading-[29px] sm:text-[24px] sm:leading-[30px] font-semibold">A 12-story cast-in-place office with retail at the ground floor.</h3>
                  <p className="mt-3 text-[15px] leading-[24px] text-muted">One of seven kinds of structure in the town. Built from the FEMA P-751 design example and modelled at true scale, one unit to one foot.</p>
                  <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
                    {[['Stories', '12 above grade, 1 basement'], ['Roof height', '161 ft'], ['Plan', '212\'-6" by 102\'-6"'], ['Codes', 'ACI 318-19, ASCE 7-16, IBC 2021']].map(([k, v]) => (
                      <div key={k}><dt className="text-[13px] text-muted">{k}</dt><dd className="text-[15px] font-semibold">{v}</dd></div>
                    ))}
                  </dl>
                  <button type="button" onClick={showWholeSite} className={`${LINK} mt-3`}>Orbit the town in 3D</button>
                </div>
              </div>
            )}

            {view === 1 && <div className="p-4 sm:p-6 border-b border-line"><SheetS101 /></div>}
            {view === 2 && <div className="p-4 sm:p-6 border-b border-line"><SheetS201 /></div>}
            {view === 3 && <div className="p-4 sm:p-6 border-b border-line"><SheetS301 /></div>}
            {view === 4 && <div className="p-4 sm:p-6 border-b border-line"><SheetS302 /></div>}

            {view === 1 && (
              <div className="p-6 sm:p-8 grid gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
                <div>
                  <h3 className="text-[22px] leading-[29px] sm:text-[24px] sm:leading-[30px] font-semibold">Special moment frames, shear walls on four grid lines, pan-joist floors and pile foundations.</h3>
                  <p className="mt-3 text-[15px] leading-[24px] text-muted">Every critical member and construction stage gets its own checks.</p>
                </div>
                <dl className="border-t border-fg">
                  {[
                    ['Frames', 'Special moment frames. Beams 24 in. wide by 32 in. deep on grids A to D and 1 to 8; 36 columns, 30 by 30 in. at all levels.'],
                    ['Walls', '16 in. panels between the B and C columns on grids 3, 4, 5 and 6.'],
                    ['Floors', 'One-way pan joists spanning 30 ft north-south at 36 in. on center, 16 in. deep plus a 4 in. slab.'],
                    ['Foundation', 'Pile caps on 2 by 2 groups of 22 in. piles, shown at corner and side columns.'],
                  ].map(([k, v], i) => (
                    <div key={k} className={`flex gap-4 py-3 ${i ? 'border-t border-line' : ''}`}>
                      <dt className="shrink-0 w-[100px] text-[14px] text-muted">{k}</dt><dd className="text-[15px] leading-[23px]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {view === 2 && (
              <div className="p-6 sm:p-8 grid gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
                <div>
                  <h3 className="text-[22px] leading-[29px] sm:text-[24px] sm:leading-[30px] font-semibold">Pick the part under review.</h3>
                  <p className="mt-3 text-[15px] leading-[24px] text-muted">Nine parts of this building have checks written, with 48 failure cards between them. Choosing a part highlights it in the 3D town and opens its checks. Sheet S-201 marks the members on grid 4; the wall is the one under review.</p>
                </div>
                <div className="flex flex-wrap gap-2 content-start">
                  {PARTS.map(([key, name, cards]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => showPart(key)}
                      className={`h-11 px-3.5 rounded text-[14px] ${key === 'wall' ? 'border-2 border-[#C2410C] bg-[#C2410C]/10 font-semibold' : 'border border-line-strong hover:bg-inset'}`}
                    >
                      {name} <span className="text-muted">· {cards}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {view === 3 && (
              <div className="p-6 sm:p-8 grid gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
                <div>
                  <h3 className="text-[22px] leading-[29px] sm:text-[24px] sm:leading-[30px] font-semibold">From the clause to the drawing.</h3>
                  <p className="mt-3 text-[15px] leading-[24px] text-muted">Each check is keyed to the place on the drawing where it applies and to the clause it comes from. The numbers match the keynotes on sheet S-301, the base of the wall on grid 4.</p>
                  <p className="mt-3 text-[13px] leading-[20px] text-muted">Four of the eight critical checks written for structural walls and core. Clause numbers refer to ACI 318-19 unless another standard is named.</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] text-left text-[14px] leading-[21px]">
                    <thead>
                      <tr className={LABEL}>
                        <th scope="col" className="py-2 pr-3 font-semibold">No.</th><th scope="col" className="py-2 pr-3 font-semibold">Clause</th>
                        <th scope="col" className="py-2 pr-3 font-semibold">Check</th><th scope="col" className="py-2 font-semibold">On the drawing</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CHECKS.map(([clause, check, where], i) => (
                        <tr key={clause} className="border-t border-line align-top">
                          <td className="py-3 pr-3 font-bold">{i + 1}</td><td className="py-3 pr-3 font-semibold whitespace-nowrap">{clause}</td>
                          <td className="py-3 pr-3">{check}</td><td className="py-3 text-muted">{where}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {view === 4 && (
              <div className="p-6 sm:p-8 grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
                <div>
                  <h3 className="text-[22px] leading-[29px] sm:text-[24px] sm:leading-[30px] font-semibold">Where a general model goes wrong on this wall.</h3>
                  <p className="mt-3 text-[15px] leading-[24px] text-muted">A general AI model reads every page of a drawing set. Where it fails is in applying the code:</p>
                  <ul className="mt-4 grid gap-3">
                    {WHY.map(([t, d]) => (
                      <li key={t}>
                        <p className="text-[14px] font-semibold">{t}</p>
                        <p className="text-[13px] leading-[20px] text-muted">{d}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="border-t border-fg">
                    {CARDS.map(([cost, clause, error, result], i) => (
                      <div key={clause} className={`py-3.5 ${i ? 'border-t border-line' : ''}`}>
                        <p className={`text-[13px] font-bold ${cost === 'Life safety' ? 'text-neg' : 'text-warn'}`}>Flag {i + 1} · {cost} · {clause}</p>
                        <p className="mt-1 text-[15px] leading-[23px]">{error}</p>
                        <p className="mt-1 text-[14px] leading-[21px] text-muted">{result}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-[13px] leading-[20px] text-muted">Three of the seven failure cards for structural walls and core: six are life safety, one is financial. The flags on sheet S-302 mark where each error lands on the wall. Each card names the clause, the likely error and what it costs, and every life-safety finding goes to an engineer first.</p>
                </div>
              </div>
            )}
          </div>
        </section>

        <section id="eval" className="border-y border-line bg-surface scroll-mt-4">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-16">
            <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-end">
              <div>
                <p className={LABEL}>Structural Review Eval · micro1 Eval Hackathon, November 5, 2026</p>
                <h2 className={`${H2} mt-2`}>No trial passed without the code text.</h2>
                <p className="mt-2 text-[16px] leading-[25px] text-muted">
                  Six review tasks on the code town's parking structure and a mixed-use tower, written and keyed by a structural
                  engineer. Four frontier models, 42 trials in one shared sandbox, each answer scored item by item against the expert key.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-x-10">
                <div>
                  <p className="text-[36px] leading-[40px] sm:text-[40px] sm:leading-[44px] font-semibold tracking-[-0.02em]">0 of 42</p>
                  <p className="mt-1 text-[14px] leading-[20px] text-muted">trials passed in the shared sandbox</p>
                </div>
                <div>
                  <p className="text-[36px] leading-[40px] sm:text-[40px] sm:leading-[44px] font-semibold tracking-[-0.02em]">13 of 42</p>
                  <p className="mt-1 text-[14px] leading-[20px] text-muted">passed once the models could look up the cited standards</p>
                </div>
              </div>
            </div>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-[15px]">
                <thead>
                  <tr className={LABEL}>
                    <th scope="col" className="pb-2.5 pr-4 font-semibold w-[22%]">Model</th>
                    <th scope="col" className="pb-2.5 pr-4 font-semibold w-[30%]">Passed, shared sandbox</th>
                    <th scope="col" className="pb-2.5 pr-4 font-semibold w-[30%]">Passed, with code library</th>
                    <th scope="col" className="pb-2.5 font-semibold">Mean score</th>
                  </tr>
                </thead>
                <tbody>
                  {MODELS.map((m) => (
                    <tr key={m.name} className="border-t border-line">
                      <th scope="row" className="py-3.5 pr-4 font-semibold">{m.name}</th>
                      <td className="py-3.5 pr-4"><Bar passed={m.sandbox[0]} trials={m.sandbox[1]} interval={m.sandbox[2]} /></td>
                      <td className="py-3.5 pr-4"><Bar passed={m.library[0]} trials={m.library[1]} interval={m.library[2]} strong /></td>
                      <td className="py-3.5 font-mono text-[12px]">{m.score[0]} to {m.score[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-7">
              <p className="mr-auto text-[13px] leading-[20px] text-muted">Brackets give the 95% interval of the pass rate, in percent. Prompts, answer keys and traps stay private.</p>
              <a href="#walkthrough" onClick={() => play('walkthrough')} className={LINK}>Watch the walkthrough</a>
              <a href="/eval/structural-review-eval.png" target="_blank" rel="noreferrer" className={LINK}>The summary sheet <ArrowUpRight size={14} aria-hidden="true" /></a>
              <a href={HARNESS} target="_blank" rel="noreferrer" className={LINK}>The harness on GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>

            <div id="pipeline" className="mt-10 pt-8 border-t border-fg grid gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] scroll-mt-4">
              <div>
                <h3 className="text-[22px] leading-[28px] font-semibold">How the test tasks are built</h3>
                <p className="mt-2 text-[15px] leading-[23px] text-muted">
                  Before the agent is trusted, it is measured on expert-written tasks. Each task moves through nine stages.
                  Stages 1, 2 and 9 are human gates that cannot pass without the engineer's signature. At every other stage
                  AI assists and the engineer checks the decisive point.
                </p>
                <div className="flex flex-wrap gap-x-7">
                  <a href="/eval/" target="_blank" rel="noreferrer" className={LINK}>Open the task pipeline <ArrowUpRight size={14} aria-hidden="true" /></a>
                  <a href="/notebook/" className={LINK}>Read the review notebook</a>
                </div>
              </div>
              <div>
                <ol aria-label="Nine stages; stages 1, 2 and 9 are human gates" className="grid grid-cols-9 gap-1.5">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                    <li key={n} className={`h-14 rounded flex items-center justify-center font-semibold ${[1, 2, 9].includes(n) ? 'bg-accent text-accent-fg' : 'bg-inset'}`}>{n}</li>
                  ))}
                </ol>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-muted">
                  <span className="inline-flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-sm bg-accent" />Human gate, signature needed</span>
                  <span className="inline-flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-sm bg-inset border border-line" />AI assists, the engineer checks the decisive point</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how" className="max-w-[1180px] mx-auto px-4 sm:px-6 py-16 scroll-mt-4">
          <h2 className={H2}>How the review will work</h2>
          <p className="mt-2 max-w-[720px] text-[16px] leading-[25px] text-muted">
            One pipeline for every drawing set. The agent prepares the review; an engineer makes every decision that matters.
          </p>
          <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map(({ who, title, text }, i) => {
              const last = i === STEPS.length - 1;
              return (
                <li key={title} className={`rounded-lg border p-5 ${last ? 'bg-accent text-accent-fg border-accent' : 'bg-surface border-line'}`}>
                  <div className={`flex justify-between gap-2 text-[13px] ${last ? 'opacity-80' : 'text-muted'}`}><span>Step {i + 1}</span><span className="font-semibold">{who}</span></div>
                  <h3 className="mt-2 text-[17px] leading-[22px] font-semibold">{title}</h3>
                  <p className={`mt-2 text-[14px] leading-[21px] ${last ? 'opacity-80' : 'text-muted'}`}>{text}</p>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="talks" className="border-y border-line bg-surface scroll-mt-4">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-16">
            <h2 className={H2}>Two short talks</h2>
            <div className="mt-7 grid gap-8 md:grid-cols-2">
              {TALKS.map((t) => <Talk key={t.key} talk={t} playing={!!playing[t.key]} onPlay={() => play(t.key)} />)}
            </div>
          </div>
        </section>

        <section className="max-w-[1180px] mx-auto px-4 sm:px-6 py-16 grid gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div>
            <h2 className={H2}>Who builds it</h2>
            <p className="mt-2 text-[16px] leading-[25px] text-muted">Built to be checked by an engineer.</p>
          </div>
          <div>
            <p className="text-[17px] leading-[27px]">
              Saba Azadegan is an independent researcher and developer with an MSc in Civil Engineering – Structural Engineering. She writes
              expert-level structural review tasks and judges how AI models answer them.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="h-11 px-5 rounded bg-accent text-accent-fg text-[14px] font-semibold inline-flex items-center gap-2">
                <Linkedin size={15} aria-hidden="true" /> Talk about a pilot
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className={LINK}>Saba on LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-surface">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-10 flex flex-wrap gap-x-14 gap-y-7 text-[14px]">
          <div className="mr-auto"><Brand markClassName="w-[28px] h-[28px]" wordClassName="text-[18px]" /></div>
          {APP_GROUPS.map((g) => (
            <div key={g.title}>
              <p className={LABEL}>{g.title}</p>
              <ul className="mt-1">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener' } : {})} className="inline-flex items-center gap-1 py-1.5 hover:underline">
                      {l.label}{l.external && <ArrowUpRight size={12} aria-hidden="true" />}
                    </a>
                  </li>
                ))}
                {g.title === 'Mini apps' && (
                  <li><a href="https://www.youtube.com/watch?v=C0T4-EIfYHc" target="_blank" rel="noopener" className="inline-flex items-center gap-1 py-1.5 text-muted hover:underline">Hava demo video <ArrowUpRight size={12} aria-hidden="true" /></a></li>
                )}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-line">
          <p className="max-w-[1180px] mx-auto px-4 sm:px-6 py-5 text-[12px] text-muted">
            <a href="/finance/privacy" className="hover:underline">Privacy</a>
            <span aria-hidden="true"> · </span>
            <button type="button" onClick={replay} className="hover:underline">Replay intro</button>
            <span aria-hidden="true"> · </span>
            ACI 318 and ASCE 7 are standards of their publishers; clause numbers only, no code text.
          </p>
        </div>
      </footer>
    </div>
  );
}
