const { test } = require('node:test');
const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const html = readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = Array.from(html.matchAll(/<script[^>]+src="([^"]+)"/g), match => match[1]);
const data = new Map();
const context = vm.createContext({
  read: (key, fallback) => data.has(key) ? JSON.parse(data.get(key)) : fallback,
  write: (key, value) => { data.set(key, JSON.stringify(value)); return true; },
});
for (const script of scripts.filter(file => file !== 'app.js')) {
  vm.runInContext(readFileSync(path.join(root, script), 'utf8'), context, { filename: script });
}
const evaluate = expression => vm.runInContext(expression, context);
const topics = evaluate('allTopics().map(({topic})=>topic)');
const coverage = evaluate('CLF_CURRICULUM.coverage');
const prepCoverage = evaluate('CLF_CURRICULUM.coveragePractice');
const topicIDs = new Set(topics.map(topic => topic.id));
const forms = evaluate('[CLF_CURRICULUM.weeks[5], CLF_MOCK_B]');

test('all official objective IDs, indexed services and all 34 lessons have usable mappings', () => {
  const objectiveIDs = ['1.1','1.2','1.3','1.4','2.1','2.2','2.3','2.4','3.1','3.2',
    '3.3','3.4','3.5','3.6','3.7','3.8','4.1','4.2','4.3'];
  assert.deepEqual(Array.from(coverage, ([id]) => id), objectiveIDs);
  const direct = coverage.flatMap(([, , ids]) => ids);
  const prep = prepCoverage.map(([id]) => id);
  for (const id of [...direct, ...prep]) assert.ok(topicIDs.has(id), id);
  assert.equal(topicIDs.size, 34);
  assert.equal(new Set([...direct, ...prep]).size, topicIDs.size);
  const serviceEntries = evaluate('CLF_SERVICE_GROUPS.flatMap(([, entries]) => Object.entries(entries))');
  assert.equal(serviceEntries.length, 111);
  for (const [service, id] of serviceEntries) assert.ok(topicIDs.has(id), service);
  const visuals = evaluate('CLF_VISUALS');
  for (const topic of topics) {
    assert.ok(existsSync(path.join(root, 'assets', 'lessons', topic.id + '.svg')), topic.id);
    assert.ok(visuals[topic.id]?.nodes?.length, topic.id);
    assert.ok(topic.reference.walkthrough.steps.length > 1, topic.id);
    assert.ok(topic.sources.every(source => /^https:\/\//.test(source.url)), topic.id);
  }
});

test('the two full mock forms meet their blueprint and have distinct, valid question banks', () => {
  const knownStems = new Set(evaluate(`[...allTopics().flatMap(({topic})=>topic.quiz),
    ...CLF_CURRICULUM.weeks.filter(w=>!w.timedMinutes).flatMap(w=>w.checkpoint),
    ...CLF_TRANSFER].map(q=>q.stem)`));
  for (const form of forms) {
    assert.equal(form.timedMinutes, 90);
    assert.equal(form.checkpoint.length, 65);
    assert.equal(form.checkpoint.filter(q => q.correct.length > 1).length, 10);
    assert.deepEqual([1,2,3,4].map(d => form.checkpoint.filter(q => q.domain === d).length), [16,19,22,8]);
    for (const q of form.checkpoint) {
      assert.ok(!knownStems.has(q.stem), q.stem);
      knownStems.add(q.stem);
      assert.ok(topicIDs.has(q.topic), q.topic);
      assert.ok(q.why.trim().length > 20, q.stem);
      assert.equal(new Set(q.options).size, q.options.length);
      assert.ok(q.options.length >= (q.correct.length === 1 ? 4 : 5));
      assert.equal(new Set(q.correct).size, q.correct.length);
      assert.ok(q.correct.length > 0 && q.correct.every(choice => !!q.options[choice]));
    }
  }
});

test('expired attempts retain the original deadline and score only exact answers', () => {
  data.clear();
  const result = evaluate(`(() => {
    const a = CLF_CURRICULUM.weeks[5], b = CLF_MOCK_B;
    const draft = newMockDraft(b, 1_000);
    const multi = b.checkpoint.findIndex(q=>q.correct.length > 1);
    const single = b.checkpoint.findIndex(q=>q.correct.length === 1);
    draft.answers[multi] = b.checkpoint[multi].correct.slice(0, 1);
    draft.answers[single] = b.checkpoint[single].correct.slice();
    draft.flags = [multi];
    write(mockDraftKey(b), draft);
    const saved = mockDraft(b);
    const activeSeconds = mockClock(saved.deadline - (saved.start + 1_000));
    const expiredSeconds = mockClock(-1);
    const result = gradeMock(b, saved, saved.deadline + 3000);
    return {
      exact: result.correct, elapsed: result.elapsed, activeSeconds, expiredSeconds,
      flags: saved.flags.length, bCleared: mockDraft(b) === null,
      lastSaved: read(mockResultKey(b), null)?.correct,
      untouchedA: mockDraft(a) === null && read(mockResultKey(a), null) === null,
    };
  })()`);
  assert.deepEqual({ ...result }, {
    exact: 1, elapsed: 5_400_000, activeSeconds: '89:59', expiredSeconds: '00:00',
    flags: 1, bCleared: true, lastSaved: 1, untouchedA: true,
  });
});

test('each comparison links to a lesson and changes the correct service between cases', () => {
  const comparisons = evaluate('CLF_COMPARISONS');
  assert.equal(comparisons.length, 9);
  assert.equal(new Set(comparisons.map(set => set.id)).size, comparisons.length);
  for (const set of comparisons) {
    assert.ok(topicIDs.has(set.topic));
    assert.equal(set.cases.length, 2);
    assert.notEqual(set.cases[0][1], set.cases[1][1]);
    for (const [scenario, answer, explanation] of set.cases) {
      assert.ok(scenario && set.options[answer] && explanation, set.id);
    }
  }
});


test('the notebook has a concrete cue, takeaways, and a separate note key for every lesson', () => {
  const entries = evaluate(`allTopics().map(({topic})=>({
    id:topic.id, cue:CLF_NOTEBOOK_CUES[topic.id], points:topic.reference.summary,
    recall:topic.recall[0], key:lessonNoteKey(topic.id), href:notebookHref(topic),
  }))`);
  assert.equal(entries.length, 34);
  assert.equal(evaluate('Object.keys(CLF_NOTEBOOK_CUES).length'), entries.length);
  assert.equal(new Set(entries.map(entry => entry.key)).size, entries.length);
  for (const entry of entries) {
    assert.ok(entry.cue?.length > 30, entry.id);
    assert.ok(entry.points.length >= 3 && entry.points.every(Boolean), entry.id);
    assert.ok(entry.recall?.length === 2 && entry.recall.every(Boolean), entry.id);
    assert.equal(entry.href, '#aws/cloud-practitioner/notes/' + entry.id);
    assert.notEqual(entry.key, 'courseNotes:aws/cloud-practitioner', entry.id);
  }
});
