// Publishes content/html-lessons/ielts-essay-introduction.html to its lesson.
//   node scripts/publish-ielts-essay-introduction.js          → dry run, changes nothing
//   node scripts/publish-ielts-essay-introduction.js --yes    → backs up the lesson, then writes
// Deploy the app first: this version needs the slide layout in the classroom page.
const fs = require('fs');
const path = require('path');
const { initAdmin, backupLessonDoc } = require('./_lessonBackup');
const { getFirestore } = require('firebase-admin/firestore');

const LESSON_ID = 'GNlYd4mphDthpyWjWNdu';
const FILE = path.join(__dirname, '..', 'content', 'html-lessons', 'ielts-essay-introduction.html');

(async () => {
  initAdmin();
  const db = getFirestore();
  const html = fs.readFileSync(FILE, 'utf8');
  if (!html.includes('name="ft-saved-work"')) throw new Error('File has no saved-work marker');
  const ref = db.collection('lessons').doc(LESSON_ID);
  const lesson = (await ref.get()).data();
  if (!lesson || !/IELTS Essay Writing · Introduction/i.test(lesson.title)) throw new Error('Unexpected lesson');
  if (lesson.slides?.length !== 1 || lesson.slides[0].type !== 'html_content') throw new Error('Unexpected slides');
  console.log(`${lesson.title}: ${lesson.slides[0].htmlContent.length} → ${html.length} characters`);
  if (!process.argv.includes('--yes')) { console.log('Dry run. Add --yes to publish.'); return; }
  await backupLessonDoc(db, LESSON_ID, 'before-slides', 'lessons');
  const slides = [{ ...lesson.slides[0], htmlContent: html }];
  await ref.update({ slides, slidesJson: JSON.stringify(slides) });
  console.log('✓ Published');
})().then(() => process.exit(0), (e) => { console.error(e.message); process.exit(1); });
