// AI-tell detection: vocabulary, phrasing, and structural patterns that
// mark text as LLM-generated rather than human-written. Sourced from
// Wikipedia's "Signs of AI writing" essay (WikiProject AI Cleanup),
// conorbronsdon/avoid-ai-writing, and cross-checked against this
// project's own prior art in landing-copy's Writing standard. Custom
// regex — no library covers GPT-specific tells, unlike prose-quality's
// grammar/readability checks, which lean on retext and write-good.
//
// Frequency, not presence, is what makes most of these read as
// AI-generated: one hedge stack or rule-of-three in a long document is
// normal prose, so those structural checks count against a per-1000-word
// threshold rather than flag on first occurrence. Vocabulary/phrase
// checks and the em dash are the exception — flagged on every occurrence,
// since a banned word (and, per this project's own house style, the em
// dash itself) has no legitimate frequency floor to allow for.

const BANNED_WORDS = [
  'delve', 'tapestry', 'boundaries', 'elevate', 'unleash', 'robust',
  'seamless', 'leverage', 'moreover', 'furthermore', 'crucial', 'pivotal',
  'garner', 'bolster', 'underscore', 'showcase', 'showcasing', 'foster',
  'fostering', 'enhance', 'align', 'landscape', 'intricate', 'intricacies',
  'meticulous', 'meticulously', 'testament', 'vibrant', 'interplay',
  'navigate', 'myriad', 'synergy', 'holistic', 'multifaceted', 'nuanced',
  'comprehensive', 'cutting-edge', 'transformative', 'groundbreaking',
  'innovative', 'game-changer', 'harness', 'revolutionize', 'utilize',
  'facilitate', 'empower', 'streamline', 'unlock', 'realm', 'resonate',
  'compelling', 'paramount', 'surpass', 'mosaic', 'ecosystem', 'symphony',
  'labyrinth', 'beacon', 'cornerstone', 'bedrock', 'cacophony',
  'kaleidoscope', 'odyssey', 'dynamic',
  // Marketing hype: superlatives and inflated verbs that claim an effect
  // without naming what changes.
  'effortless', 'effortlessly', 'frictionless', 'seamlessly', 'ultimate',
  'unparalleled', 'unmatched', 'game-changing', 'next-gen',
  'next-generation', 'revolutionary', 'blazing', 'blazingly',
  'supercharge', 'turbocharge', 'reimagine',
];

const BANNED_PHRASES = [
  "it's important to note that", 'it is important to note that',
  'it is worth noting that', "it's worth noting that",
  'at its core', 'when it comes to', 'in the realm of',
  'play a vital role in', 'plays a vital role in',
  'delve into the intricacies', 'in today\'s fast-paced world',
  'unlock the potential of', 'in conclusion', 'in summary',
  'to summarize', 'i hope this helps',
  'studies show', 'experts agree', 'research suggests',
  'industry reports', 'observers have cited',
  'the future looks bright', 'only time will tell',
  'a new way to', 'a new era of', 'everything you need',
  'from idea to production', 'handles everything', 'handle everything',
  'takes care of everything', 'takes care of the rest',
  'take care of the rest', 'on your behalf',
];

const RULE_OF_THREE = /\b(\w+),\s+(\w+),?\s+(?:and|or)\s+(\w+)\b/gi;
const TITLE_CASE_HEADER = /^#{1,6}\s+([A-Z][a-z]*(\s+[A-Z][a-z]*){2,})$/gm;
const EM_DASH = /—/g;
const NEGATION_FORMULA = /\b(?:is|are|it['’]?s|this\s+is|that['’]?s|we['’]?re)\s+not\s+(?:just\s+|only\s+|merely\s+)?[^.;,]{2,60}[,;—-]\s*(?:it['’]?s|they['’]?re|we['’]?re)\s+/gi;
const NEGATION_CONTRAST = /\b(\w+)\s+[^.;,]{2,60},\s+(?:and\s+)?not\s+\1\s+[^.;]{2,60}/gi;
// Bare "[clause], not [phrase]." / "[clause] — not [phrase]." — the same
// negation-as-emphasis move as NEGATION_FORMULA/NEGATION_CONTRAST, but
// without a repeated word or a second copula holding it together. Requires
// the negated phrase to run, comma-free, to the end of the sentence, since
// that's what marks it as the emphatic last word ("Built for agents, not
// humans.") rather than an aside that keeps going ("..., not surprisingly,
// it rained" or "..., not shorts, unless it rains").
const NEGATION_TRAILING = /[,—.]\s*[Nn]ot\s+[^.;,!?]{2,60}[.!](?=\s|$)/g;
// A short (<=6 word) sentence, standalone after a `. `/`\n`, that restates
// or emphasizes the prior claim rather than adding new information —
// "Nothing else is left behind.", "Every time, not once." The AI tell is
// the terse fragment-as-emphasis shape, not short sentences generally, so
// this only matches sentences built from absolute/emphasis vocabulary.
const EMPHATIC_FRAGMENT = /(?:^|[.!?]\s+)((?:Nothing|Every time|Not once|Always|Never|Only|Just|Every single time)\b[^.!?]{0,40}[.!?])/g;
const HEDGE_STACK = /\b(could|may|might)\s+(potentially|possibly|eventually|ultimately)\b/gi;
const COPULA_AVOIDANCE = /\b(serves as|stands as|marks a|functions as|represents a)\b/gi;

// --- Marketing-copy tells ------------------------------------------------
// Constructions that show up in LLM-written product copy far more than in
// human copy. Errors are patterns narrow enough that a hit is almost
// always the tell; warnings are shapes a human also writes on purpose,
// reported so the writer looks, but not enough to fail the gate.

// "Not a platform, but a protocol." / "Not just a tool but a movement." /
// "Not another tool, just a better way." — sentence-initial "Not" set
// against a reframe.
const NOT_X_BUT_Y = /(?:^|[.!?]\s+)Not\s+[^.!?;]{1,50}?,?\s+(?:but|just)\s+(?:a|an|the|also|one|another)\b[^.!?]*/gm;
// "It's not just a payment layer." — the setup half of the reframe with
// the payoff left implied.
const NOT_JUST = /\bnot\s+(?:just|only|merely)\s+(?:a|an|the|another|about)\b/gi;

// "no server, no domain and no open port" / "No server, no domain, no
// open port." — the product defined by a list of what it lacks.
const NEGATION_STACK = /\bno\s+[\w-]+(?:\s+[\w-]+)?(?:(?:,\s*|,?\s+(?:and|or)\s+)no\s+[\w-]+(?:\s+[\w-]+)?){2,}/gi;
// "Not another server. Not another domain." / "No setup. No config." —
// the same list split into back-to-back negative fragments.
const NEGATION_FRAGMENTS = /(?:^|[.!?]\s+)(?:No|Not)\s+[^.!?\n]{1,30}[.!?]\s+(?:No|Not)\s+[^.!?\n]{1,30}[.!?]/gm;
const NO_X_REQUIRED = /\bno\s+[\w-]+(?:\s+[\w-]+)?\s+(?:required|needed|necessary)\b/gi;
const NEGATIVE_TAIL = /,\s*(?:with\s+no|without)\s+(?:any\s+)?[\w-]+/gi;
const SO_YOU_DONT_HAVE_TO = /\bso\s+(?:you|your\s+\w+|users?)\s+(?:don['’]?t|doesn['’]?t|never|won['’]?t)\s+(?:have|need)\s+to\b/gi;
const NEGATIVE_REASSURANCE = /\b(?:you\s+don['’]?t\s+need|you\s+do\s+not\s+need|there['’]?s\s+no\s+need|there\s+is\s+no\s+need)\b/gi;

// "Your first agent node, with TOON" — a verbless label line with the
// brand tacked on after a comma.
const BRAND_TAG_LINE = /^[^.!?\n]{3,60},\s+(?:with|by|from|on)\s+\S+?[.!]?$/gm;
const POWERED_BY_TAG = /,\s*(?:powered|backed|driven|fueled|fuelled)\s+by\b/gi;
const ONBOARDING_LABEL = /\byour\s+(?:very\s+first|first|own|next)\s+[\w-]+/gi;
// "..., shown on devnet" — a trailing participle that buries a
// limitation (it only runs on a test network) as an aside.
const PARTICIPLE_CAVEAT = /,\s*(?:(?:shown|demonstrated)\s+on\s+\w+|(?:deployed|live|running|hosted|tested|available)\s+on\s+(?:devnet|testnet|mainnet|staging|localhost)\b)/gi;
const EXPLANATORY_TAIL = /,\s*(?:meaning|allowing|enabling|ensuring|empowering|letting|giving\s+you)\b/gi;

// "Whoever pays sends one packet." — a generic subject plus a short
// law-like rule standing in for an explanation. Both verbs in the simple
// present: that's the pseudo-law shape, where a past-tense "Whoever
// designed these streets hated cyclists" is an ordinary sentence.
const WHOEVER_APHORISM = /(?:^|[.!?]\s+)Whoever\s+\w+s\s+\w+s\b[^.!?,]{0,40}[.!]/gm;
// "Pay. Verify. Run." / "Fast. Open. Yours." / "One channel. Every app.
// Every request." — three back-to-back fragments of 1–3 words.
const STACCATO_FRAGMENTS = /(?:^|(?<=[.!?]\s))(?:[A-Z][\w'’-]*(?:\s+[\w'’-]+){0,2}[.!]\s+){2}[A-Z][\w'’-]*(?:\s+[\w'’-]+){0,2}[.!](?=\s|$)/gm;
// "Fast, simple and secure." — a whole sentence that is nothing but a
// triple of adjectives or nouns.
const TAGLINE_TRIPLE = /(?:^|(?<=[.!?]\s))[A-Z][\w-]*,\s+[\w-]+,?\s+(?:and|or)\s+[\w-]+[.!](?=\s|$)/gm;
const PAYOFF_LINE = /\b(?:that['’]?s\s+it|that['’]?s\s+all(?:\s+it\s+takes|\s+you\s+need)?|all\s+it\s+takes|just\s+works|simple\s+as\s+that|just\s+like\s+that|it['’]?s\s+that\s+(?:easy|simple)|out\s+of\s+the\s+box)\b/gi;
const COLON_REVEAL = /(?:^|[.!?]\s+)(?:the\s+)?(?:result|answer|catch|secret|kicker|truth|best\s+part|twist|upshot|bottom\s+line)\s*:\s*\S/gim;
const HOOK_OPENER = /(?:^|[.!?]\s+)(?:Meet|Introducing|Say\s+hello\s+to|Tired\s+of|Ready\s+to|Ever\s+wondered)\b/gm;
const SOFT_HOOK_OPENER = /(?:^|[.!?]\s+)(?:Imagine|What\s+if)\b/gm;
const QUESTION_ANSWER = /\?\s+(?:The\s+answer|Simple|Easy|Enter|Meet)\b/g;
const IS_THE_FUTURE = /\b(?:is|are)\s+the\s+(?:future|foundation|key|answer|backbone)\s+(?:of|to)\b/gi;

// "TOON makes sure each one is paid" — names the outcome, hides the
// mechanism. Third person only: an imperative "make sure the oven is hot"
// is an instruction, not the tell.
const MECHANISM_SKIP = /\b(?:makes\s+sure|ensures|takes\s+care\s+of|handles)\s+(?:that\s+)?(?:each|every|all|everything)\b/gi;
// "before your code sees it", "your app doesn't care" — software given
// perception or wants instead of a described behaviour.
const PERSONIFIED_CODE = /\b(?:(?:your|the|its)\s+(?:code|app|agent|server|backend|machine|system)\s+(?:sees|knows|thinks|wants|decides|cares|notices|understands|doesn['’]?t\s+(?:care|know|need\s+to\s+know))|before\s+(?:your|the)\s+\w+\s+(?:sees|knows|touches|notices)\s+(?:it|them))\b/gi;
const DOES_IT_FOR_YOU = /\b(?:handles?|takes?\s+care\s+of|does|manages?)\b[^.!?]{0,40}\bfor\s+you\b/gi;
// "where it already lives" — a cozy location in place of a concrete one.
const VAGUE_LOCUS = /\bwhere\s+(?:(?:it|they)\s+(?:already\s+)?(?:lives?|sits?|belongs?)|(?:you|your\s+\w+)\s+already\s+(?:lives?|runs?|sits?|works?|are|is))\b/gi;

const TIME_TO_VALUE = /\bin\s+(?:(?:just|only|under|less\s+than)\s+)?(?:a\s+few|one|a\s+single|two|three|five|ten|\d+)\s+(?:minutes?|seconds?|clicks?|lines?(?:\s+of\s+code)?|steps?|commands?)\b|\bin\s+(?:mere\s+)?(?:seconds|minutes)\b/gi;
const ZERO_CLAIM = /\bzero[- ](?:config(?:uration)?|setup|friction|hassle|effort|overhead|boilerplate|headaches?)\b/gi;
const UNIVERSAL_PAIR = /\b(?:anything|anyone|everything|everyone),\s*(?:anywhere|everywhere|anytime|any\s+\w+)\b/gi;
const WHEREVER_YOU = /\b(?:whatever|wherever|whenever|however)\s+you\s+(?:want|like|need|choose|are)\b/gi;
const AND_MORE = /\b(?:and\s+(?:much\s+)?more|and\s+beyond)\s*[.!]/gi;
const EVERYTHING_X_NEEDS = /\beverything\s+your\s+\w+\s+needs?\b/gi;

// Benefit connectors: each is ordinary English once, so these warn rather
// than fail, but a page full of them is the template showing.
const MARKETING_FORMULA = /\b(?:the\s+future\s+of|the\s+power\s+of|(?:built|designed|made|engineered|crafted)\s+(?:specifically\s+)?(?:for|to)|(?:aims?|strives?)\s+to|(?:lets?|allows?)\s+(?:you|your\s+\w+|anyone|developers|teams)\b|so\s+you\s+can|which\s+means)\b/gi;
const WHETHER_OR = /(?:^|[.!?]\s+)Whether\b[^.!?]{3,80}\bor\b[^.!?]{1,60},/gm;
const ELLIPSIS = /\.{3}|…/g;

// [pattern, rule, severity, message]
const PATTERN_RULES = [
  [NOT_X_BUT_Y, 'tells/negation-formula', 'error', '"Not X, but Y" reframe — state the positive claim directly'],
  [NOT_JUST, 'tells/negation-formula', 'warning', '"Not just X" setup — say what it is instead of what it is more than'],
  [NEGATION_STACK, 'tells/negation-stack', 'error', 'List of absences ("no X, no Y and no Z") — say what the reader gets, not what is missing'],
  [NEGATION_FRAGMENTS, 'tells/negation-stack', 'error', 'Back-to-back negative fragments ("No X. No Y.") — say what the reader gets, not what is missing'],
  [NO_X_REQUIRED, 'tells/negation-stack', 'error', '"No X required" framed as a feature — name what the reader does instead'],
  [NEGATIVE_TAIL, 'tells/negative-tail', 'warning', 'Negative qualifier tacked on after a comma ("…, without any setup") — fold it into the claim or cut it'],
  [SO_YOU_DONT_HAVE_TO, 'tells/negative-reassurance', 'error', '"So you don\'t have to" reassurance — name the work that disappears'],
  [NEGATIVE_REASSURANCE, 'tells/negative-reassurance', 'warning', '"You don\'t need…" reassurance — say what the reader does need, or cut it'],
  [BRAND_TAG_LINE, 'tells/brand-tag', 'error', 'Verbless label with a brand tagged on after a comma ("Your first X, with Y") — write a sentence that says what happens'],
  [POWERED_BY_TAG, 'tells/brand-tag', 'error', '"…, powered by X" tag — say what X does'],
  [ONBOARDING_LABEL, 'tells/brand-tag', 'warning', '"Your first/own/next X" onboarding label — name the concrete thing'],
  [PARTICIPLE_CAVEAT, 'tells/participle-caveat', 'error', 'Limitation buried in a trailing participle ("…, shown on devnet") — state it as its own sentence'],
  [EXPLANATORY_TAIL, 'tells/explanatory-tail', 'warning', 'Comma-attached explanation ("…, meaning/allowing/ensuring…") — make it its own sentence with a subject'],
  [WHOEVER_APHORISM, 'tells/aphorism', 'error', '"Whoever…" pseudo-law — explain the mechanism plainly'],
  [IS_THE_FUTURE, 'tells/aphorism', 'error', '"X is the future/foundation/key of Y" slogan — make a claim the reader can check'],
  [STACCATO_FRAGMENTS, 'tells/staccato-fragments', 'error', 'Three back-to-back fragments ("Pay. Verify. Run.") — write a sentence'],
  [TAGLINE_TRIPLE, 'tells/staccato-fragments', 'error', 'Sentence that is only a triple ("Fast, simple and secure.") — back one of the three with a fact'],
  [PAYOFF_LINE, 'tells/payoff-line', 'error', 'Minimizing payoff ("that\'s it", "just works", "all it takes") — show the steps instead'],
  [COLON_REVEAL, 'tells/colon-reveal', 'error', 'Colon reveal ("The result: …") — state the result in a sentence'],
  [HOOK_OPENER, 'tells/hook-opener', 'error', 'Formulaic opener ("Meet", "Introducing", "Ready to", "Tired of") — open with the concrete claim'],
  [SOFT_HOOK_OPENER, 'tells/hook-opener', 'warning', '"Imagine" / "What if" opener — open with the concrete claim'],
  [QUESTION_ANSWER, 'tells/hook-opener', 'error', 'Rhetorical question answered by the brand ("Need X? The answer is Y.") — state the claim'],
  [MECHANISM_SKIP, 'tells/mechanism-skip', 'error', 'Outcome verb that skips the mechanism ("makes sure each…", "handles everything") — say how'],
  [PERSONIFIED_CODE, 'tells/personified-code', 'error', 'Software given perception or wants ("before your code sees it") — describe what the software does'],
  [DOES_IT_FOR_YOU, 'tells/personified-code', 'warning', '"…for you" service framing — name what is done'],
  [VAGUE_LOCUS, 'tells/vague-locus', 'error', 'Cozy, vague location ("where it already lives") — name the actual place'],
  [TIME_TO_VALUE, 'tells/time-to-value', 'warning', 'Time-to-value boast ("in a single command", "in 5 minutes") — keep it only if it is measured and true'],
  [ZERO_CLAIM, 'tells/zero-claim', 'error', '"Zero X" claim ("zero config") — say what the reader does instead'],
  [UNIVERSAL_PAIR, 'tells/universal-claim', 'error', 'Universal pair ("anything, anywhere") — name the real scope'],
  [WHEREVER_YOU, 'tells/universal-claim', 'error', '"Wherever/whatever you want" — name the real scope'],
  [AND_MORE, 'tells/universal-claim', 'error', '"…and more" list ending — finish the list or cut the ending'],
  [EVERYTHING_X_NEEDS, 'tells/universal-claim', 'error', '"Everything your X needs" — list what is actually included'],
  [MARKETING_FORMULA, 'tells/marketing-formula', 'warning', 'Formulaic benefit connector — check the sentence makes a concrete claim'],
  [WHETHER_OR, 'tells/marketing-formula', 'warning', '"Whether X or Y, …" opener — address one reader'],
  [ELLIPSIS, 'tells/ellipsis', 'warning', 'Ellipsis tease — finish the thought'],
];

function countPer1000Words(count, wordCount) {
  return wordCount === 0 ? 0 : (count / wordCount) * 1000;
}

function excerptAround(text, index, length, radius = 40) {
  const start = Math.max(0, index - radius);
  const end = Math.min(text.length, index + length + radius);
  return `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`;
}

export function checkTells(text, { wordCount }) {
  const violations = [];

  for (const word of BANNED_WORDS) {
    const re = new RegExp(`\\b${word}\\b`, 'gi');
    let match;
    while ((match = re.exec(text)) !== null) {
      violations.push({
        rule: 'tells/banned-word',
        grain: 'sentence',
        severity: 'error',
        message: `Banned AI-tell word: "${match[0]}"`,
        excerpt: excerptAround(text, match.index, match[0].length),
        location: {},
      });
    }
  }

  for (const phrase of BANNED_PHRASES) {
    const re = new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    let match;
    while ((match = re.exec(text)) !== null) {
      violations.push({
        rule: 'tells/banned-phrase',
        grain: 'sentence',
        severity: 'error',
        message: `Banned AI-tell phrase: "${match[0]}"`,
        excerpt: excerptAround(text, match.index, match[0].length),
        location: {},
      });
    }
  }

  for (const [re, rule, message] of [
    [NEGATION_FORMULA, 'tells/negation-formula', 'Negation formula ("it\'s not X, it\'s Y") — state the positive claim directly'],
    [NEGATION_CONTRAST, 'tells/negation-formula', 'Negation contrast ("X because Y, not because Z") — state the positive claim directly'],
    [NEGATION_TRAILING, 'tells/negation-formula', 'Trailing negation ("X — not Y.") used for emphasis — state the positive claim directly'],
    [EMPHATIC_FRAGMENT, 'tells/emphatic-fragment', 'Short standalone fragment restating the prior claim for emphasis — cut it or fold it into the sentence before it'],
    [HEDGE_STACK, 'tells/hedge-stack', 'Stacked hedge ("could potentially", "may eventually") — pick one claim and state it'],
    [COPULA_AVOIDANCE, 'tells/copula-avoidance', 'Copula avoidance — plain "is/are" reads clearer than dressed-up substitutes'],
  ]) {
    let match;
    re.lastIndex = 0;
    while ((match = re.exec(text)) !== null) {
      violations.push({
        rule,
        grain: 'sentence',
        severity: 'error',
        message: `${message}: "${match[0]}"`,
        excerpt: excerptAround(text, match.index, match[0].length),
        location: {},
      });
    }
  }

  for (const [re, rule, severity, message] of PATTERN_RULES) {
    let match;
    re.lastIndex = 0;
    while ((match = re.exec(text)) !== null) {
      if (match[0].length === 0) {
        re.lastIndex++;
        continue;
      }
      const hit = match[0].replace(/^[.!?\s]+/, '');
      violations.push({
        rule,
        grain: 'sentence',
        severity,
        message: `${message}: "${hit.trim()}"`,
        excerpt: excerptAround(text, match.index, match[0].length),
        location: {},
      });
    }
  }

  // Zero-tolerance: humans reaching for a dash in running prose almost
  // always reach for a hyphen or comma, not an em dash — the character
  // itself is a tell regardless of frequency, so every occurrence flags.
  let emDashMatch;
  EM_DASH.lastIndex = 0;
  while ((emDashMatch = EM_DASH.exec(text)) !== null) {
    violations.push({
      rule: 'tells/em-dash',
      grain: 'sentence',
      severity: 'error',
      message: 'Em dash — a known AI tic; use a comma, period, or parentheses instead',
      excerpt: excerptAround(text, emDashMatch.index, emDashMatch[0].length),
      location: {},
    });
  }

  const ruleOfThreeCount = (text.match(RULE_OF_THREE) || []).length;
  if (ruleOfThreeCount > 1) {
    violations.push({
      rule: 'tells/rule-of-three-density',
      grain: 'document',
      severity: 'warning',
      message: `Rule-of-three cascade ("X, Y, and Z") used ${ruleOfThreeCount} times — a rhythm tool used sparingly, not a default shape`,
      excerpt: '',
      location: {},
    });
  }

  const titleCaseHeaders = (text.match(TITLE_CASE_HEADER) || []).length;
  if (titleCaseHeaders > 0) {
    violations.push({
      rule: 'tells/title-case-header',
      grain: 'document',
      severity: 'warning',
      message: `${titleCaseHeaders} header(s) in Title Case — use sentence case`,
      excerpt: '',
      location: {},
    });
  }

  return violations;
}
