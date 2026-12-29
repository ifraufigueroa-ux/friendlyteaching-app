// Checks both Random Topic pools: npx tsx scripts/check-random-topics.mts
import { RANDOM_TOPICS, RANDOM_TOPIC_CATEGORIES } from '../src/lib/data/randomTopics';
import { A2_RANDOM_TOPICS, A2_RANDOM_TOPIC_CATEGORIES } from '../src/lib/data/randomTopicsA2';

let bad = 0;
const flag = (id: string, why: string) => { bad++; console.log(`${id}: ${why}`); };
const YES_NO = /^(do|does|did|is|are|was|were|can|could|would|will|have|has|had|should)\b(?!.*\bor\b)/i;
const COMMON = new Set('would first something world still family about friends social media change chile'.split(' '));
const plain = (s: string) => s.toLowerCase().replace(/[^a-z ]/g, '').split(' ').filter((w) => w.length > 4 && !COMMON.has(w));

for (const [name, pool, cats, words] of [['B1+', RANDOM_TOPICS, RANDOM_TOPIC_CATEGORIES, 13], ['A2', A2_RANDOM_TOPICS, A2_RANDOM_TOPIC_CATEGORIES, 8]] as const) {
  const ids = new Set<string>();
  let yesNo = 0;
  for (const t of pool) {
    if (ids.has(t.id)) flag(t.id, 'repeated id');
    ids.add(t.id);
    if (!(cats as readonly string[]).includes(t.category)) flag(t.id, `category ${t.category} has no chip`);
    if (t.followUps.length !== 3) flag(t.id, 'needs 3 questions');
    const closed = t.followUps.filter((q) => YES_NO.test(q)).length;
    yesNo += closed;
    if (closed > 1) flag(t.id, `${closed} yes/no questions`);
    for (const q of t.followUps) {
      if (!q.endsWith('?')) flag(t.id, `not a question: ${q}`);
      if (q.split(' ').length > words) flag(t.id, `long: ${q}`);
      if (q.split(' ').length < 2) flag(t.id, `too short: ${q}`);
    }
    if (name === 'A2' && !('answerTips' in t && t.answerTips)) flag(t.id, 'no answer tips');
  }
  pool.forEach((a, i) => pool.slice(i + 1).forEach((b) => {
    const x = plain(a.topic), y = plain(b.topic), same = x.filter((w) => y.includes(w)).length;
    if (same >= 2 && same / Math.min(x.length, y.length) > 0.6) flag(a.id, `close to ${b.id}: "${a.topic}" / "${b.topic}"`);
  }));
  console.log(`${name}: ${pool.length} cards, ${yesNo} yes/no questions — ${cats.map((c) => `${c} ${pool.filter((t) => t.category === c).length}`).join(', ')}`);
}
process.exit(bad ? 1 : 0);
