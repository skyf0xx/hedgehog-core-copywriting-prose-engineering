import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkCopy } from '../index.mjs';

test('fails on text stacked with banned AI-tell vocabulary and phrasing', async () => {
  const text = `It's important to note that our platform is not just a tool — it's a comprehensive solution. We leverage cutting-edge technology to deliver a seamless, robust experience. This could potentially unlock a paradigm shift.`;
  const report = await checkCopy(text);
  assert.equal(report.pass, false);
  assert.ok(report.errorCount > 0);
  assert.ok(report.violations.some((v) => v.rule === 'tells/banned-word'));
  assert.ok(report.violations.some((v) => v.rule === 'tells/negation-formula'));
  assert.ok(report.violations.some((v) => v.rule === 'tells/hedge-stack'));
});

test('flags a because-not-because negation contrast', async () => {
  const text = `A draft ships because a script checked it and exited 0, not because an agent read it and judged it clean.`;
  const report = await checkCopy(text);
  assert.equal(report.pass, false);
  assert.ok(report.violations.some((v) => v.rule === 'tells/negation-formula'));
});

test('passes on plain, varied, concrete prose', async () => {
  const text = `Every handoff between Slack and your ticket tracker drops something. A decision made in chat never makes it into the ticket. We built a single feed that both tools write to. Comments sync both ways.`;
  const report = await checkCopy(text);
  assert.equal(report.pass, true);
  assert.equal(report.errorCount, 0);
});

test('flags repeated words as an error', async () => {
  const text = `The cat sat on the the mat and looked around the room slowly before deciding where to go next.`;
  const report = await checkCopy(text);
  assert.ok(report.violations.some((v) => v.rule === 'prose/repeated-word' && v.severity === 'error'));
});

test('reports Flesch metrics on a real document', async () => {
  const text = `The cat sat on the mat. It watched the birds fly across the yard, wondering if it should chase them or simply enjoy the warm afternoon sun instead.`;
  const report = await checkCopy(text);
  assert.equal(typeof report.metrics.fleschReadingEase, 'number');
  assert.equal(typeof report.metrics.fleschKincaidGrade, 'number');
});

test('flags low sentence-length variance (burstiness) on uniform sentences', async () => {
  const text = `The team shipped the feature today. The team tested the feature today. The team reviewed the feature today. The team deployed the feature today.`;
  const report = await checkCopy(text);
  assert.ok(report.violations.some((v) => v.rule === 'prose/low-burstiness'));
});

test('does not flag ordinary connective words as weasel words', async () => {
  const text = `Then there's the whiskers. The cat still runs the household from that chair by the window. It just makes the smugness official.`;
  const report = await checkCopy(text);
  const weaselWords = report.violations
    .filter((v) => v.rule === 'prose/weasel-word')
    .map((v) => v.message);
  assert.ok(
    !weaselWords.some((m) => /`(that|Then|still|just|also|so|about)`/i.test(m)),
    `expected no weasel-word hits on connective words, got: ${weaselWords.join(', ')}`,
  );
});

test('still flags genuine hedging as a weasel word', async () => {
  const text = `Some experts say the results are arguably promising, though the study reportedly used a small sample.`;
  const report = await checkCopy(text);
  assert.ok(report.violations.some((v) => v.rule === 'prose/weasel-word'));
});

test('flags a single em dash as an error, not just above a density threshold', async () => {
  const text = `The team shipped the release on Tuesday — a day ahead of plan, which nobody expected given how the sprint started out rocky and uncertain.`;
  const report = await checkCopy(text);
  assert.equal(report.pass, false);
  assert.ok(report.violations.some((v) => v.rule === 'tells/em-dash' && v.severity === 'error'));
});

test('flags trailing negation used for emphasis without a repeated word or second copula', async () => {
  const text = `A script runs on every draft and decides pass or fail, keeping the gate honest across every submission we run, not the model that wrote it.`;
  const report = await checkCopy(text);
  assert.ok(report.violations.some((v) => v.rule === 'tells/negation-formula' && /Trailing negation/.test(v.message)));
});

test('flags a short standalone fragment that restates the prior sentence for emphasis', async () => {
  const text = `The finished piece lands in your current folder, cleaned up and ready to publish today. Nothing else is left behind.`;
  const report = await checkCopy(text);
  assert.ok(report.violations.some((v) => v.rule === 'tells/emphatic-fragment'));
});

test('flags a paragraph over 100 words as a wall of text', async () => {
  const sentence = 'The team shipped the feature and tested it carefully before release. ';
  const text = sentence.repeat(15);
  const report = await checkCopy(text);
  assert.ok(report.violations.some((v) => v.rule === 'prose/wall-of-text' && v.severity === 'warning'));
});

test('does not flag a paragraph under 100 words', async () => {
  const text = `Every handoff between Slack and your ticket tracker drops something. A decision made in chat never makes it into the ticket. We built a single feed that both tools write to. Comments sync both ways.`;
  const report = await checkCopy(text);
  assert.ok(!report.violations.some((v) => v.rule === 'prose/wall-of-text'));
});

// Marketing-copy tells: each case is [rule, severity, example sentence].
const MARKETING_TELLS = [
  ['tells/negation-formula', 'error', "It's not a wallet, it's an identity layer."],
  ['tells/negation-formula', 'error', 'Not a platform, but a protocol.'],
  ['tells/negation-formula', 'error', 'Built for agents, not humans.'],
  ['tells/negation-stack', 'error', 'Reachable with no server, no domain and no open port.'],
  ['tells/negation-stack', 'error', 'Not another server. Not another domain.'],
  ['tells/negation-stack', 'error', 'No wallet required.'],
  ['tells/negative-tail', 'warning', 'Deploy in seconds, without any setup.'],
  ['tells/negative-reassurance', 'error', "Payments are handled, so you don't have to."],
  ['tells/brand-tag', 'error', 'Your first agent node, with toon'],
  ['tells/brand-tag', 'error', 'A new payment layer, powered by TOON.'],
  ['tells/participle-caveat', 'error', 'Works with any agent, shown on devnet.'],
  ['tells/explanatory-tail', 'warning', 'Your app receives requests, meaning payments happen automatically.'],
  ['tells/aphorism', 'error', 'Whoever pays sends one packet.'],
  ['tells/aphorism', 'error', 'Payment is the foundation of the agent economy.'],
  ['tells/staccato-fragments', 'error', 'Pay. Verify. Run.'],
  ['tells/staccato-fragments', 'error', 'Fast, simple and secure.'],
  ['tells/payoff-line', 'error', 'Install it and it just works.'],
  ['tells/colon-reveal', 'error', 'The result: instant settlement.'],
  ['tells/hook-opener', 'error', 'Meet TOON, the payment layer for agents.'],
  ['tells/hook-opener', 'error', 'Need a better way? The answer is TOON.'],
  ['tells/hook-opener', 'warning', 'Imagine a world where every request is paid.'],
  ['tells/mechanism-skip', 'error', 'TOON makes sure each one is paid.'],
  ['tells/personified-code', 'error', 'Requests are checked before your code sees them.'],
  ['tells/vague-locus', 'error', 'Run your app where it already lives.'],
  ['tells/time-to-value', 'warning', 'Go live in a single command.'],
  ['tells/zero-claim', 'error', 'Zero config, zero friction.'],
  ['tells/universal-claim', 'error', 'Run anything, anywhere.'],
  ['tells/universal-claim', 'error', 'Build agents, apps, and more.'],
  ['tells/marketing-formula', 'warning', 'A protocol that allows you to monetise requests.'],
  ['tells/ellipsis', 'warning', 'And the best part...'],
  ['tells/banned-phrase', 'error', 'A new way to build agent infrastructure.'],
  ['tells/banned-word', 'error', 'This makes deployment effortless.'],
];

for (const [rule, severity, text] of MARKETING_TELLS) {
  test(`flags ${rule} (${severity}): ${text}`, async () => {
    const report = await checkCopy(text);
    assert.ok(
      report.violations.some((v) => v.rule === rule && v.severity === severity),
      `expected ${rule} at ${severity}, got: ${report.violations.map((v) => `${v.rule}/${v.severity}`).join(', ')}`,
    );
  });
}

test('marketing-copy tells raise no errors on ordinary human prose', async () => {
  const samples = [
    `I moved to Lisbon in March, mostly because the rent in London had doubled. The first week was rough. I didn't speak a word of Portuguese, the flat had no hot water, and the landlord answered emails every third day. Then things settled. Whoever designed these streets hated cyclists. Still, I stayed.`,
    `To install the CLI, run npm install. If the build fails, check that Node 20 or later is installed, then clear the cache and try again. The config file lets you set a default region, an API key, and an output format. Make sure the key has write access before you deploy.`,
    `The bill passed in 1964, but its effects took a decade to arrive. Some historians point to the Voting Rights Act a year later; others credit local organizers who registered voters one county at a time. People did the work, at real cost, and often without any protection at all.`,
  ];
  for (const text of samples) {
    const report = await checkCopy(text);
    const tellErrors = report.violations.filter((v) => v.rule.startsWith('tells/') && v.severity === 'error');
    assert.deepEqual(tellErrors.map((v) => v.message), [], `unexpected tell errors on: ${text.slice(0, 40)}…`);
  }
});
