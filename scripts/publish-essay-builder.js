// Publishes content/html-lessons/essay-builder.html to the Essay Builder lesson.
//   node scripts/publish-essay-builder.js          → dry run, changes nothing
//   node scripts/publish-essay-builder.js --yes    → backs up the lesson, then writes
// Deploy the app first: this version needs the saved-work support in HtmlContentSlide.
const fs = require('fs');
const path = require('path');
const { initAdmin, backupLessonDoc } = require('./_lessonBackup');
const { getFirestore } = require('firebase-admin/firestore');

const LESSON_ID = 'H3oCL2YBd9LuzuPmm6P3';
const FILE = path.join(__dirname, '..', 'content', 'html-lessons', 'essay-builder.html');

(async () => {
  initAdmin();
  const db = getFirestore();
  const html = fs.readFileSync(FILE, 'utf8');
  if (!html.includes('name="ft-saved-work"')) throw new Error('File has no saved-work marker');
  const ref = db.collection('lessons').doc(LESSON_ID);
  const lesson = (await ref.get()).data();
  if (!lesson || !/essay builder/i.test(lesson.title)) throw new Error('Unexpected lesson');
  if (lesson.slides?.length !== 1 || lesson.slides[0].type !== 'html_content') throw new Error('Unexpected slides');
  console.log(`${lesson.title}: ${lesson.slides[0].htmlContent.length} → ${html.length} characters`);
  if (!process.argv.includes('--yes')) { console.log('Dry run. Add --yes to publish.'); return; }
  await backupLessonDoc(db, LESSON_ID, 'before-saved-essays', 'lessons');
  await ref.update({ slides: [{ ...lesson.slides[0], htmlContent: html }] });
  console.log('✓ Published');
})().then(() => process.exit(0), (e) => { console.error(e.message); process.exit(1); });
