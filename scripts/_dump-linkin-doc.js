const fs = require('fs');
const path = require('path');
const { getFirestore } = require('firebase-admin/firestore');
const { initAdmin } = require('./_lessonBackup');

const LESSON_ID = 'xReG1plZ2X1KtPZf6aQs';
const OUT = process.argv[2] || path.join(process.cwd(), 'scripts', '_linkin-dump.json');

(async () => {
  initAdmin();
  const snap = await getFirestore().collection('musicLessons').doc(LESSON_ID).get();
  if (!snap.exists) { console.error('not found'); process.exit(1); }
  const data = snap.data();
  fs.writeFileSync(OUT, JSON.stringify(data, null, 2));
  console.log('wrote', OUT);
  console.log('title:', data?.song?.title, '/', data?.song?.artist, '/ level:', data?.level);
  console.log('slides:', (data?.slides || []).map(s => s.type).join(' → '));
  process.exit(0);
})();
