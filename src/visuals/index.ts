// The article visuals, keyed by the id in each draft placeholder: <!-- visual: id | what it shows -->.
// enhanceEntryHtml swaps a placeholder for its visual. Every visual has a title and a description for
// screen readers, and a caption that says what to take away. Names in the visuals are made up.
import { startVisual, svg, box, arrow, text, badge, panel, legend, path, rect, circle, esc, type Kind } from './kit';

/** Animation types (DESIGN.md, "Animation types"). Only one so far. */
export type Anim = 'cascade-draw';
export interface Visual { caption: string; render: () => string; extra?: string; anim?: Anim; style?: string }

const shape = (d: string, kind: Kind, label: string, sub: string, cx: number, cy: number) =>
  `<g class="v-node v-${kind}" style="--i:0"><path d="${d}"/><text class="v-t" x="${cx}" y="${cy}" text-anchor="middle">${esc(label)}</text><text class="v-s" x="${cx}" y="${cy + 17}" text-anchor="middle">${esc(sub)}</text></g>`;

// ---------- An organization's brain ----------

const contextTax = () => svg('context-tax', 720, 345, 'The context tax',
  'Top: by hand, for every task, a person must know what matters, find it, pull out the parts, put them in order and paste them before starting, then repeat it for the next task. Bottom: with a shared brain, sources become shared context once, and people, AI tools and workflows all reuse it.', [
  panel(0, 0, 720, 152, 'Every task, by hand', 'WITHOUT SHARED CONTEXT'),
  ...[['Know what', 'matters'], ['Find it'], ['Pull out', 'the parts'], ['Put it', 'in order'], ['Paste it'], ['Start', 'the task']].flatMap((l, i) => {
    const x = 16 + i * 116;
    return [box(x, 60, 100, 46, l, i < 5 ? 'human' : 'plain'), i < 5 ? arrow([[x + 100, 83], [x + 116, 83]]) : ''];
  }),
  arrow([[646, 106], [646, 124], [66, 124], [66, 108]], { dashed: true, label: 'again, for every task and every person', lx: 356, ly: 142 }),
  panel(0, 170, 720, 175, 'Build it once, reuse it everywhere', 'WITH A SHARED BRAIN'),
  box(16, 238, 160, 56, ['Code, docs, pages,', 'tickets, people'], 'store'),
  arrow([[176, 266], [214, 266]], { accent: true }),
  box(214, 232, 190, 68, 'Shared context', 'ai', 'built once, kept fresh'),
  arrow([[404, 266], [436, 266], [436, 224], [470, 224]], { accent: true }),
  arrow([[404, 266], [470, 266]], { accent: true }),
  arrow([[404, 266], [436, 266], [436, 308], [470, 308]], { accent: true }),
  box(470, 206, 234, 36, 'People joining a team', 'human'),
  box(470, 248, 234, 36, 'AI tools and agents', 'ai'),
  box(470, 290, 234, 36, 'Every workflow', 'code'),
]);

const ragVsWiki = () => svg('rag-vs-wiki', 720, 384, 'RAG compared with a curated wiki',
  'Left, RAG: every question is embedded, a vector database returns similar chunks, and the model reasons over them. Right, the wiki: a keyword search over titles and tags finds the right curated page, the agent follows one link, and the answer cites the pages.', [
  panel(0, 0, 350, 384, 'RAG', 'ON EVERY QUESTION'),
  panel(370, 0, 350, 384, 'A curated wiki', 'ON EVERY QUESTION'),
  box(95, 60, 160, 36, 'Question'), arrow([[175, 96], [175, 118]]),
  box(95, 118, 160, 36, 'Embed it', 'code'), arrow([[175, 154], [175, 176]]),
  box(95, 176, 160, 46, 'Vector database', 'store', 'a server to run'), arrow([[175, 222], [175, 244]]),
  rect(52, 248, 54, 14, 'v-chunk'), rect(118, 262, 64, 14, 'v-chunk'), rect(194, 246, 46, 14, 'v-chunk'), rect(250, 264, 52, 14, 'v-chunk'), rect(148, 284, 42, 14, 'v-chunk'),
  text(175, 318, 'similar chunks, every time', 'v-s', 'middle'), arrow([[175, 324], [175, 336]]),
  box(65, 336, 220, 34, 'Model reasons over chunks', 'ai'),
  box(465, 60, 160, 36, 'Question'), arrow([[545, 96], [545, 118]]),
  box(465, 118, 160, 36, 'Search titles, tags', 'code'), arrow([[545, 154], [545, 176]], { accent: true }),
  box(465, 176, 160, 46, 'The right page', 'store', 'curated, cited'), arrow([[545, 222], [545, 248]], { accent: true, label: 'one link', lx: 590, ly: 240 }),
  box(465, 248, 160, 46, 'A linked page', 'store', 'one hop'), arrow([[545, 294], [545, 336]], { accent: true }),
  box(435, 336, 220, 34, 'Answer, with sources', 'ai'),
]);

const twoFoundations = () => svg('two-foundations', 720, 372, 'Two foundations merge into our design',
  "Karpathy's LLM wiki gives the method: raw sources, a wiki the LLM owns, and a schema file. Google's Open Knowledge Format gives the structure: one Markdown file per concept, a type in its header, and links that make a graph. Our design adds bundles by domain, fixed page types, provenance on every page, and review before publishing.", [
  panel(0, 0, 350, 230, "Karpathy's LLM wiki", 'THE METHOD'),
  box(16, 56, 318, 40, 'Schema', 'plain', 'CLAUDE.md / AGENTS.md'),
  box(16, 104, 318, 52, 'A wiki the LLM owns', 'ai', 'ingest · answer · lint'),
  box(16, 164, 318, 52, 'Raw sources', 'store', 'never change'),
  panel(370, 0, 350, 230, 'Open Knowledge Format', 'THE STRUCTURE'),
  box(390, 60, 140, 50, 'service.md', 'store', 'type: entity'),
  box(560, 60, 140, 50, 'retry-rule.md', 'store', 'type: concept'),
  box(475, 150, 140, 50, 'runbook.md', 'store', 'type: guide'),
  arrow([[530, 85], [560, 85]], { dashed: true }),
  arrow([[455, 110], [455, 175], [475, 175]], { dashed: true }),
  arrow([[635, 110], [635, 175], [615, 175]], { dashed: true }),
  text(545, 220, 'links turn files into a graph', 'v-s', 'middle'),
  arrow([[175, 230], [175, 262]], { accent: true }),
  arrow([[545, 230], [545, 262]], { accent: true }),
  panel(0, 262, 720, 110, "Our design: an organization's brain", 'WHAT WE ADDED'),
  box(16, 312, 164, 48, 'Bundles by domain', 'plain', 'not by team'),
  box(192, 312, 164, 48, 'Fixed page types', 'plain', '4 core questions'),
  box(368, 312, 164, 48, 'Provenance', 'plain', 'documented / inferred'),
  box(544, 312, 160, 48, 'Review to publish', 'human', "a person's yes"),
]);

const knowledgeCompiler = () => svg('knowledge-compiler', 720, 236, 'The knowledge compiler',
  'Raw sources are fingerprinted by a script, which hands a short work list of new, changed and gone sources to the AI curator. The curator writes pages. Scripted checks test format and links and send failures back. A person approves a review pull request, and the wiki and its relation graph are published.', [
  text(0, 28, 'CODE OWNS STATE, AI OWNS PROSE', 'v-k'),
  ...[
    [['Raw', 'sources'], 'store', 'docs, pages'], ['Fingerprint', 'code', 'what changed'], [['Work', 'list'], 'code', 'new · changed'],
    [['AI', 'curator'], 'ai', 'writes pages'], ['Checks', 'code', 'format, links'], [['Review', 'PR'], 'human', "a person's yes"], ['Wiki', 'store', '+ graph'],
  ].flatMap(([l, k, s], i) => {
    const x = i * 104;
    return [box(x, 54, 96, 72, l as string | string[], k as Kind, s as string), i < 6 ? arrow([[x + 96, 90], [x + 104, 90]], { accent: i === 2 || i === 3 }) : ''];
  }),
  arrow([[464, 126], [464, 156], [360, 156], [360, 128]], { dashed: true, label: 'fails: rewrite', lx: 412, ly: 174 }),
  legend(0, 222, ['code', 'ai', 'human', 'store']),
]);

const gradualDiscovery = () => svg('gradual-discovery', 720, 300, 'Gradual discovery',
  'Step 1: a tiny keyword search returns a short list. Step 2: the agent opens one page from it. Step 3: it follows one link to a related page. The rest of the wiki is never read.', [
  badge(10, 30, 1, 'ai'), text(28, 34, 'a tiny search', 'v-k'),
  box(0, 48, 210, 40, 'search: "retry policy"', 'code'),
  arrow([[210, 68], [246, 68]], { accent: true }),
  badge(256, 12, 2, 'ai'), text(274, 16, 'a short list, one opened', 'v-k'),
  ...['Payment retries', 'Retry policy', 'Vendor fallback', 'Timeouts'].map((l, i) => box(246, 26 + i * 30, 190, 24, l, i === 1 ? 'ai' : 'plain')),
  arrow([[436, 68], [486, 68]], { accent: true }),
  box(486, 26, 168, 92, 'Retry policy', 'store', 'one page read'),
  badge(700, 140, 3, 'ai'),
  arrow([[570, 118], [570, 172]], { accent: true, label: 'follows one link', lx: 638, ly: 150 }),
  box(486, 172, 168, 60, 'Idempotency', 'store', 'one hop'),
  text(0, 168, 'THE REST OF THE WIKI: NEVER READ', 'v-s'),
  `<g class="v-node" style="--i:2">${Array.from({ length: 64 }, (_, n) => `<rect class="v-ghostpage" x="${(n % 16) * 27}" y="${180 + Math.floor(n / 16) * 20}" width="21" height="13" rx="2"/>`).join('')}</g>`,
]);

const tokensFlat = () => svg('tokens-flat', 720, 280, 'Tokens per question stay flat as the wiki grows',
  'Two illustrative charts with no numbers. Left: as the number of pages grows, the tokens the agent reads per question stay roughly flat. Right: the work of the keyword search grows slowly.', [
  text(40, 24, 'Tokens read per question', 'v-h'),
  path('M40 50 V230 H330', 'v-axis'),
  path('M44 150 C 140 146, 240 144, 326 142', 'v-line v-line-x'),
  text(326, 128, 'stays flat', 'v-s v-lab-x', 'end'),
  text(330, 250, 'pages in the wiki →', 'v-s', 'end'),
  text(390, 24, 'Search work per question', 'v-h'),
  path('M390 50 V230 H680', 'v-axis'),
  path('M394 214 C 490 204, 590 170, 676 120', 'v-line v-line-dev'),
  text(676, 106, 'grows slowly', 'v-s v-lab-dev', 'end'),
  text(680, 250, 'pages in the wiki →', 'v-s', 'end'),
  text(40, 276, 'Illustrative shapes, not measured data.', 'v-s'),
]);

// The relation graph: made-up pages. Clicking a node shows its type, tags and neighbors (script in EntryLayout).
const GRAPH = {
  nodes: [
    { id: 'orders', label: 'orders-api', type: 'service', tags: 'orders, api', x: 170, y: 110 },
    { id: 'payments', label: 'payments', type: 'service', tags: 'payments, money', x: 360, y: 60 },
    { id: 'ledger', label: 'ledger', type: 'service', tags: 'money, records', x: 550, y: 110 },
    { id: 'bus', label: 'events bus', type: 'service', tags: 'messaging, async', x: 360, y: 190 },
    { id: 'idem', label: 'Idempotency', type: 'concept', tags: 'reliability', x: 160, y: 270 },
    { id: 'retry', label: 'Retry policy', type: 'concept', tags: 'reliability, rules', x: 350, y: 320 },
    { id: 'runbook', label: 'Runbook: failed payment', type: 'guide', tags: 'on-call', x: 560, y: 270 },
    { id: 'adr', label: 'Decision: async events', type: 'decision', tags: 'architecture', x: 90, y: 190 },
    { id: 'team', label: 'Team: core payments', type: 'team', tags: 'ownership', x: 640, y: 40 },
    { id: 'fallback', label: 'Vendor fallback', type: 'concept', tags: 'vendors, reliability', x: 620, y: 340 },
  ],
  edges: [['orders', 'payments'], ['payments', 'ledger'], ['orders', 'bus'], ['payments', 'bus'], ['ledger', 'bus'], ['orders', 'idem'], ['payments', 'retry'], ['idem', 'retry'], ['retry', 'runbook'], ['ledger', 'runbook'], ['adr', 'bus'], ['team', 'payments'], ['team', 'ledger'], ['fallback', 'runbook'], ['fallback', 'payments']],
};
const KIND_OF: Record<string, Kind> = { service: 'code', concept: 'ai', guide: 'human', decision: 'warn', team: 'plain' };
const relationGraph = () => {
  const at = Object.fromEntries(GRAPH.nodes.map((n) => [n.id, n]));
  const nb = (id: string) => GRAPH.edges.filter((e) => e.includes(id)).map((e) => at[e[0] === id ? e[1] : e[0]].label);
  return svg('relation-graph', 720, 370, 'A relation graph of wiki pages',
    'Ten made-up pages: services, concepts, a guide, a decision and a team, connected by the links between their pages. Select a page to see its type, tags and neighbors.', [
    ...GRAPH.edges.map(([a, b]) => `<line class="v-link v-node" style="--i:0" data-a="${a}" data-b="${b}" x1="${at[a].x}" y1="${at[a].y}" x2="${at[b].x}" y2="${at[b].y}"/>`),
    ...GRAPH.nodes.map((n) => `<g class="v-gnode v-node v-${KIND_OF[n.type]}" style="--i:1" tabindex="0" role="button" data-id="${n.id}" data-label="${esc(n.label)}" data-type="${n.type}" data-tags="${esc(n.tags)}" data-nb="${esc(nb(n.id).join(', '))}" aria-label="${esc(`${n.label}, ${n.type}`)}">` +
      `<circle cx="${n.x}" cy="${n.y}" r="12"/><text class="v-t v-small" x="${n.x}" y="${n.y + 30}" text-anchor="middle">${esc(n.label)}</text></g>`),
    legend(0, 362, ['code', 'ai', 'human', 'warn']).replace('script / check', 'service').replace('AI step', 'concept').replace('>person<', '>guide<').replace('problem', 'decision'),
  ]);
};

const greenBrown = () => svg('greenfield-vs-brownfield', 720, 400, 'Greenfield compared with brownfield',
  'Greenfield: one writer, one standard and a few sources grow a wiki together with the company. Brownfield: a shared monolith with many teams, a hundred-plus services and knowledge spread across repo docs, team pages, tickets and people, with the eight problems we hit marked by number.', [
  panel(0, 0, 230, 400, 'Greenfield', 'ONE SMALL TEAM'),
  box(24, 66, 182, 40, 'One writer', 'human'),
  box(24, 116, 182, 40, 'One standard', 'code'),
  box(24, 172, 56, 30, 'docs', 'store'), box(87, 172, 56, 30, 'code', 'store'), box(150, 172, 56, 30, 'notes', 'store'),
  arrow([[115, 202], [115, 250]], { accent: true }),
  box(24, 250, 182, 52, 'Wiki', 'store', 'grows with the company'),
  text(115, 340, "a weekend's work", 'v-s', 'middle'),
  panel(250, 0, 470, 400, 'Brownfield', 'A LARGE, EXISTING COMPANY'),
  box(270, 60, 200, 128, 'Shared monolith', 'store', 'many teams inside'),
  ...[[300, 160], [330, 168], [360, 158], [390, 170], [420, 160], [445, 168]].map(([x, y]) => circle(x, y, 5, 'v-dot')),
  ...Array.from({ length: 12 }, (_, n) => rect(490 + (n % 3) * 72, 60 + Math.floor(n / 3) * 32, 62, 24, 'v-svc', 5)),
  text(595, 202, '100+ services', 'v-s', 'middle'),
  ...[['Repo docs', 270], ['Team pages', 378], ['Tickets', 486], ["People's heads", 594]].map(([l, x]) => box(x as number, 222, (x as number) === 594 ? 110 : 100, 34, l as string, 'store')),
  badge(470, 62, 4), badge(704, 62, 1), badge(378, 222, 2), badge(270, 222, 5),
  ...['One standard, many teams', 'Where teams already write', 'Writing the first draft', 'A monolith, many owners', 'Where knowledge lives', 'Staying fresh at scale', 'Getting engineers to care', 'Trust, and proving it helps'].flatMap((l, i) => {
    const x = i < 4 ? 278 : 498; const y = 292 + (i % 4) * 26;
    return [badge(x, y - 4, i + 1), text(x + 16, y, l, 'v-t v-small')];
  }),
]);

const freshness = () => svg('freshness-options', 720, 360, 'Two ways to keep docs fresh',
  'Option A, where we started: a code change gets a matching docs change from a docs skill in the same pull request, a CI check makes sure of it, a person reviews code and docs together, and it merges. Option B, which we are piloting: merges flow into a central pipeline that runs the docs skill on what merged, checks it with scripts and publishes it, with nothing to do in the pull request. Both end at the docs store, the transport and the curator that feed the wiki.', [
  panel(0, 0, 470, 166, 'Option A: docs in the pull request', 'WHERE WE STARTED'),
  ...[[['Code', 'change'], 'plain', ''], [['Docs', 'skill'], 'ai', 'same PR'], [['CI', 'check'], 'code', 'required'], [['Person', 'reviews'], 'human', 'code + docs'], ['Merge', 'plain', '']].flatMap(([l, k, s], i) => {
    const x = 16 + i * 92;
    return [box(x, 72, 82, 64, l as string[], k as Kind, (s as string) || undefined), i < 4 ? arrow([[x + 82, 104], [x + 92, 104]]) : ''];
  }),
  panel(0, 184, 470, 176, 'Option B: a central docs pipeline', "WHAT WE'RE PILOTING"),
  ...[['Merges', 'plain', 'every repo'], [['Docs', 'skill'], 'ai', 'on merges'], [['Scripted', 'checks'], 'code', 'can block'], ['Publish', 'code', '']].flatMap(([l, k, s], i) => {
    const x = 16 + i * 112;
    return [box(x, 256, 100, 64, l as string | string[], k as Kind, (s as string) || undefined), i < 3 ? arrow([[x + 100, 288], [x + 112, 288]]) : ''];
  }),
  text(16, 344, 'nothing to run in the pull request', 'v-s'),
  text(500, 104, 'BOTH END HERE', 'v-k'),
  arrow([[466, 104], [482, 104], [482, 142], [500, 142]], { accent: true }),
  arrow([[452, 288], [482, 288], [482, 142], [500, 142]], { accent: true }),
  box(500, 120, 210, 44, 'Docs store', 'store'), arrow([[605, 164], [605, 186]]),
  box(500, 186, 210, 40, 'Transport', 'code'), arrow([[605, 226], [605, 248]]),
  box(500, 248, 210, 40, 'Curator', 'ai'), arrow([[605, 288], [605, 310]]),
  box(500, 310, 210, 40, 'Wiki', 'store'),
]);

const adapter = () => svg('adapter', 720, 255, 'One adapter for every workflow',
  'Four workflows, product, code exploration, code review and on-call, call one small adapter. The adapter syncs the wiki, loads its own instructions, asks it, and returns an answer with cited pages and a list of what it could not find.', [
  ...['Product workflow', 'Code exploration', 'Code review', 'On-call'].flatMap((l, i) => {
    const y = 16 + i * 52;
    return [box(0, y, 170, 40, l), arrow([[170, y + 20], [214, y + 20], [214, 112], [260, 112]])];
  }),
  box(260, 78, 160, 70, 'Adapter', 'code', 'sync · load · ask'),
  arrow([[420, 112], [500, 112]], { accent: true }),
  box(500, 66, 210, 92, 'One wiki', 'store', 'with its own instructions'),
  arrow([[605, 158], [605, 210], [340, 210], [340, 150]], { accent: true, label: "answer + cited pages + what's missing", lx: 472, ly: 236 }),
]);

const crossService = () => svg('cross-service-map', 720, 345, 'An illustrative cross-service map',
  'Made-up services, message topics and vendors. Orders and a scheduler publish events that a messaging service consumes; a templates service feeds it; it sends through two vendors and a backup. Circles mark the seams where problems hide: a status named differently, an id typed differently, and a fallback nobody remembered.', [
  box(20, 40, 130, 44, 'orders'), box(180, 48, 120, 28, 'order.created', 'store'),
  arrow([[150, 62], [180, 62]]), arrow([[300, 62], [400, 62], [400, 130]]),
  box(20, 140, 130, 44, 'templates'), arrow([[150, 162], [330, 162]]),
  box(20, 240, 130, 44, 'scheduler'), box(180, 248, 120, 28, 'job.due', 'store'),
  arrow([[150, 262], [180, 262]]), arrow([[300, 262], [370, 262], [370, 186]]),
  box(330, 130, 140, 56, 'messaging', 'plain', 'service'),
  box(560, 50, 150, 40, 'SMS vendor'), box(560, 140, 150, 40, 'Email vendor'), box(560, 240, 150, 40, 'Backup SMS'),
  arrow([[470, 145], [520, 145], [520, 70], [560, 70]]), arrow([[470, 160], [560, 160]]), arrow([[470, 174], [520, 174], [520, 260], [560, 260]], { dashed: true }),
  circle(400, 100, 15, 'v-seam'), text(382, 104, 'status named differently', 'v-s v-warn-t', 'end'),
  circle(240, 162, 15, 'v-seam'), text(240, 196, 'id typed differently', 'v-s v-warn-t', 'middle'),
  circle(520, 215, 15, 'v-seam'), text(710, 302, 'a fallback nobody remembered', 'v-s v-warn-t', 'end'),
  text(20, 334, 'Illustrative: made-up names. Circles mark the seams where problems hide.', 'v-s'),
]);

// ---------- Measured, not guessed ----------

const reviewChain = () => svg('review-chain', 720, 316, 'The review chain',
  'A script packages the change and scores its risk. A context step gathers the repository rules and, on a risky change, asks the company wiki through the wiki adapter; those pages go to the spec lane only. Five AI reviewer lanes run in parallel: standards, spec, correctness, tests, and security when the scope is risky. A synthesis step merges and ranks the findings, an adversarial critic verifies each one, a person approves at the human gate, and only then are comments posted.', [
  box(0, 112, 70, 56, 'Package', 'code', 'snapshot'), arrow([[70, 140], [84, 140]]),
  box(84, 112, 70, 56, 'Scope', 'code', 'risk'), arrow([[154, 140], [168, 140]]),
  box(60, 20, 110, 46, 'Company wiki', 'store', 'via the adapter'),
  arrow([[170, 43], [203, 43], [203, 112]], { dashed: true, accent: true, label: 'risky changes only', lx: 128, ly: 92 }),
  box(168, 112, 70, 56, 'Context', 'code', 'rules'),
  ...['standards', 'spec', 'correctness', 'tests', 'security'].flatMap((l, i) => {
    const y = 40 + i * 42; const ly = y + 17;
    return [arrow([[238, 140], [246, 140], [246, ly], [256, ly]], { accent: i === 1 }), box(256, y, 110, 34, l, 'ai', undefined, i === 4 ? 'data-optional="true"' : ''), arrow([[366, ly], [374, ly], [374, 140], [384, 140]])];
  }),
  text(311, 262, 'security runs on risky scope', 'v-s', 'middle'),
  text(311, 278, 'wiki pages reach the spec lane only', 'v-s v-lab-x', 'middle'),
  box(384, 112, 78, 56, 'Synthesis', 'ai', 'merge, rank'), arrow([[462, 140], [474, 140]]),
  box(474, 112, 76, 56, 'Verify', 'ai', 'a critic'), arrow([[550, 140], [562, 140]], { accent: true }),
  box(562, 112, 76, 56, ['Human', 'gate'], 'human'), arrow([[638, 140], [650, 140]], { accent: true }),
  box(650, 112, 70, 56, ['Posted', 'comments'], 'store'),
  legend(0, 308, ['code', 'ai', 'human', 'store']),
]);

const precisionRecall = () => svg('precision-recall', 720, 330, 'Precision, recall and F2',
  'Two overlapping sets: the known bugs and our comments. The overlap is matches, known bugs outside it are misses, and our comments outside it are wrong comments. Precision is matches divided by our comments; recall is matches divided by known bugs. F2 counts recall twice as much as precision, and a precision floor stops it from rewarding noise.', [
  circle(200, 160, 112, 'v-set v-set-a'), circle(340, 160, 112, 'v-set v-set-b'),
  text(150, 34, 'Known bugs', 'v-h', 'middle'), text(390, 34, 'Our comments', 'v-h', 'middle'),
  text(135, 165, 'misses', 'v-t', 'middle'), text(270, 158, 'matches', 'v-t v-lab-x', 'middle'), text(270, 176, 'real bugs', 'v-s', 'middle'), text(400, 156, 'wrong', 'v-t', 'middle'), text(400, 174, 'comments', 'v-t', 'middle'),
  text(500, 60, 'Precision', 'v-h'), text(500, 82, 'matches ÷ our comments', 'v-s'), text(500, 102, 'Are our comments real bugs?', 'v-t v-small'),
  text(500, 146, 'Recall', 'v-h'), text(500, 168, 'matches ÷ known bugs', 'v-s'), text(500, 188, 'Did we find the real bugs?', 'v-t v-small'),
  text(500, 232, 'F2', 'v-h'), text(500, 254, 'recall counts twice', 'v-s'),
  rect(500, 266, 50, 10, 'v-bar'), text(558, 275, 'precision', 'v-s'),
  rect(500, 284, 100, 10, 'v-bar v-bar-x'), text(608, 293, 'recall', 'v-s'),
  text(500, 320, '+ a precision floor', 'v-s v-warn-t'),
]);

const devHoldout = () => svg('dev-holdout', 720, 290, 'Dev keeps climbing, holdout flattens',
  'An illustrative chart. Over many experiments, the score on dev, the set we study and tune on, keeps climbing. The score on the holdout, the set nobody opens, rises at first and then flattens. The gap between them is overfitting.', [
  path('M60 24 V250 H690', 'v-axis'),
  text(60, 16, 'score', 'v-s'), text(690, 276, 'experiments →', 'v-s', 'end'),
  path('M60 226 C 200 186, 400 112, 680 46', 'v-line v-line-dev'),
  path('M60 230 C 200 192, 330 160, 680 152', 'v-line v-line-x'),
  path('M612 66 H628 M620 66 V146 M612 146 H628', 'v-gapline'),
  text(606, 110, 'the gap: overfitting', 'v-s v-warn-t', 'end'),
  text(686, 34, 'dev: where we look', 'v-s v-lab-dev', 'end'),
  text(686, 176, 'holdout: never opened', 'v-s v-lab-x', 'end'),
  text(60, 286, 'Illustrative shape, not measured data.', 'v-s'),
]);

const bucket = (x: number, n: number, title: string, q: string, labels: string[], fixes: [string, string, Kind][]) => [
  panel(x, 170, 350, 300, title, `BUCKET ${n}`),
  text(x + 16, 228, q, 'v-t v-small'),
  ...labels.map((l, i) => box(x + 16 + (i % 2) * 162, 242 + Math.floor(i / 2) * 30, 154, 24, l, l === 'not in answer key' ? 'human' : 'plain')),
  text(x + 16, 352, 'POINTS AT THE STEP THAT FIXES IT', 'v-k'),
  ...fixes.flatMap(([l, step, k], i) => {
    const y = 364 + i * 32;
    return [box(x + 16, y, 136, 24, l, 'warn'), arrow([[x + 152, y + 12], [x + 184, y + 12]], { accent: true }), box(x + 184, y, 150, 24, step, k)];
  }),
];

const signalsToClues = () => svg('signals-to-clues', 720, 500, 'From signals to clues: two label buckets',
  "Three inputs are joined: our findings with their reasoning, each step's decision, and the answer key with the judge's grade, so every prediction sits next to what was real. Scripts align, attribute and slice. Then every mistake goes into one of two label buckets. Misses answer why we missed a real issue, with labels such as logic bug, API contract, error handling, concurrency, security and docs mismatch. Wrong comments answer why a comment was wrong, with labels such as only asks for a test, duplicate, not a bug, true but unimportant, readability nit and not in the answer key. Each label points at the step that fixes it: logic bug and error handling to the correctness lane, only asks for a test to the tests lane, duplicate to the synthesis step, and not in the answer key means the comment was real and is kept.", [
  box(0, 0, 226, 46, 'Our findings', 'store', 'each claim + its reasoning'),
  box(247, 0, 226, 46, "Each step's decision", 'store', 'kept, cut, and why'),
  box(494, 0, 226, 46, 'The answer key', 'store', "+ the judge's grade"),
  arrow([[113, 46], [113, 70], [300, 70], [300, 84]]), arrow([[360, 46], [360, 84]]), arrow([[607, 46], [607, 70], [420, 70], [420, 84]]),
  box(160, 84, 400, 52, 'Our prediction, next to the answer', 'code', 'align · attribute · slice'),
  arrow([[300, 136], [300, 150], [175, 150], [175, 170]], { accent: true }),
  arrow([[420, 136], [420, 150], [545, 150], [545, 170]], { accent: true }),
  ...bucket(0, 1, 'Misses', 'Why did we miss a real issue?',
    ['logic bug', 'API contract', 'error handling', 'concurrency', 'security', 'docs mismatch'],
    [['logic bug', 'correctness lane', 'ai'], ['error handling', 'correctness lane', 'ai']]),
  ...bucket(370, 2, 'Wrong comments', 'Why was a comment wrong?',
    ['asks for a test', 'duplicate', 'not a bug', 'true, unimportant', 'readability nit', 'not in answer key'],
    [['asks for a test', 'tests lane', 'ai'], ['duplicate', 'synthesis step', 'ai'], ['not in answer key', 'real bug: keep it', 'human']]),
  text(0, 494, 'A model labels, scripts count, a person reviews the labels before anyone acts.', 'v-s'),
]);

const optimizerLoop = () => svg('optimizer-loop', 720, 330, 'The optimizer loop',
  'A loop: run on dev, collect signals, turn them into clues, the optimizer proposes three to five changes, the decision rule written in advance judges them, the holdout checks the winner, a person approves, and the next version runs again. The optimizer sits inside a read-only window: it reads prompts, settings, dev clues and past experiments, and cannot run commands, edit files, see the holdout or change the rule.', [
  text(0, 30, 'WHOEVER PROPOSES NEVER JUDGES', 'v-k'),
  rect(524, 44, 172, 90, 'v-fence', 12), text(610, 36, 'READ-ONLY WINDOW', 'v-k', 'middle'),
  ...[['Run on dev', 'code', ''], ['Signals', 'code', 'findings traced'], ['Clues', 'ai', 'labels + a person'], ['Optimizer', 'ai', '3–5 proposals']].flatMap(([l, k, s], i) => {
    const x = i * 180;
    return [box(x, 60, 140, 58, l, k as Kind, s || undefined), i < 3 ? arrow([[x + 140, 89], [x + 180, 89]]) : ''];
  }),
  arrow([[610, 118], [610, 240]], { accent: true }),
  ...[['Decision rule', 'code', 'written in advance'], ['Holdout check', 'code', 'never opened'], [['Person', 'approves'], 'human', ''], ['Next version', 'plain', '']].flatMap(([l, k, s], i) => {
    const x = 540 - i * 180;
    return [box(x, 240, 140, 58, l as string | string[], k as Kind, (s as string) || undefined), i < 3 ? arrow([[x, 269], [x - 40, 269]], { accent: true }) : ''];
  }),
  arrow([[70, 240], [70, 118]]),
  text(360, 166, 'The optimizer reads prompts, settings, dev clues and past experiments.', 'v-s', 'middle'),
  text(360, 186, "It can't run commands, edit files, see the holdout or change the rule.", 'v-s', 'middle'),
  legend(0, 324, ['code', 'ai', 'human']),
]);

export const VISUALS: Record<string, Visual> = {
  'context-tax': { caption: 'Without shared context, every task starts with the same manual work. With it, the work is done once.', render: contextTax },
  'rag-vs-wiki': { caption: 'RAG searches raw chunks on every question. The wiki starts at the right page and follows a curated link.', render: ragVsWiki },
  'two-foundations': { caption: 'Karpathy gives the method, OKF gives the structure; an organization needs a few more rules on top.', render: twoFoundations },
  'knowledge-compiler': { caption: 'Most of the compiler is code. The AI writes prose; scripts own state, checks and "done".', render: knowledgeCompiler },
  'gradual-discovery': { caption: 'A question costs a short list, one page and one link. The rest of the wiki is never read.', render: gradualDiscovery, style: '--cd-stagger: 120ms; --cd-cap: 2.4s' },
  'tokens-flat': { caption: 'The agent reads the same small amount as the wiki grows; only the search does more work.', render: tokensFlat },
  'relation-graph': { caption: 'Every link between pages is an edge. Select a page to see its type, tags and neighbors.', render: relationGraph, extra: '<p class="graph-info" aria-live="polite">Select a page to see its type, tags and links.</p>' },
  'greenfield-vs-brownfield': { caption: 'A small team can build this in a weekend. An existing company brings eight hard problems with it.', render: greenBrown },
  'freshness-options': { caption: 'Option A enforces a step in every pull request. Option B removes the step and does the work centrally.', render: freshness },
  adapter: { caption: 'One small adapter is how every workflow reaches the wiki, and how every improvement reaches every workflow.', render: adapter },
  'cross-service-map': { caption: 'Each repository documents itself; the wiki connects them. The problems live at the seams.', render: crossService },
  'review-chain': { caption: 'Scripts package and scope the change, the wiki adds context on risky changes, AI lanes review it, and nothing is posted without a person.', render: reviewChain },
  'precision-recall': { caption: 'Precision asks whether our comments are real; recall asks whether we found the real bugs.', render: precisionRecall },
  'dev-holdout': { caption: 'Tune long enough on dev and its score keeps climbing. The holdout tells you what really transfers.', render: devHoldout },
  'signals-to-clues': { caption: 'Two buckets, two questions. Every mistake gets a label, and every label points at the step that can fix it.', render: signalsToClues },
  'optimizer-loop': { caption: 'The optimizer only proposes. A rule written in advance, a locked holdout and a person decide.', render: optimizerLoop },
};

export function renderVisual(id: string): string | undefined {
  const v = VISUALS[id];
  if (!v) return undefined;
  startVisual();
  const style = v.style ? ` style="${v.style}"` : '';
  return `<figure class="visual" data-visual="${id}" data-anim="${v.anim ?? 'cascade-draw'}"${style}><div class="visual-art">${v.render()}</div>${v.extra ?? ''}<figcaption>${esc(v.caption)}</figcaption></figure>`;
}
