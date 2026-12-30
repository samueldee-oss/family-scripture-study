// Quiz-vs-reading audit (no network needed).
//   node tools/check-quizzes.js weeks/<folder>/index.html   (or several files)
// For every reading part's question, prints the question, the correct answer (option 0) and the
// verses shown, and flags words in the question or correct answer that do NOT appear in those verses.
// Flags are hints, not proof: also READ each printed question against its verses and confirm the
// wording (tense, who did what) matches the text exactly. E.g. a verse that says "there shall come
// water" must not be quizzed as "what came out?".
const fs = require('fs'), vm = require('vm');
const STOP = new Set('a an and the of to in on at for with by from is are was were be been do does did what who whom whose which where when why how that this these those it its his her their our your my me we you they he she him them i not no yes as or but if then than so shall will would could should can may might have has had said say saith unto thee thou thy thine ye us up out one all any also into over again'.split(' '));
const stem = w => w.replace(/(ing|ed|es|s|eth|est|th|ly)$/,'');
const words = s => (s.toLowerCase().replace(/[‘’]/g,"'").match(/[a-z']+/g) || []).map(w => w.replace(/'s$/,''));
function grab(html, name) {
  const m = html.match(new RegExp('(?:const|let|var) ' + name + '\\s*=\\s*([\\[{])')); if (!m) return null;
  let i = m.index + m[0].length - 1, depth = 0, q = null;
  for (let j = i; j < html.length; j++) { const c = html[j];
    if (q) { if (c === '\\') j++; else if (c === q) q = null; continue; }
    if (c === '/' && html[j + 1] === '*') { j = html.indexOf('*/', j) + 1; continue; } // skip /* comments */ (may hold apostrophes)
    if (c === '"' || c === "'" || c === '`') q = c;
    else if (c === '{' || c === '[') depth++;
    else if ((c === '}' || c === ']') && --depth === 0) { try { return vm.runInNewContext('(' + html.slice(i, j + 1) + ')', {}); } catch (e) { return null; } } } }
let flags = 0;
for (const file of process.argv.slice(2)) {
  const html = fs.readFileSync(file, 'utf8'), TEXT = grab(html, 'TEXT'), LEVELS = grab(html, 'LEVELS');
  if (!TEXT || !LEVELS) { console.log(file, ': could not read TEXT/LEVELS'); continue; }
  console.log('\n=== ' + file);
  LEVELS.forEach(L => { (L.parts || []).forEach((p, pi) => {
    const ch = String(p.ch), chap = TEXT[ch] || TEXT[ch.replace(/^.*\s/, '')] || {};
    const verses = []; for (let v = p.a; v <= p.b; v++) if (chap[v]) verses.push(chap[v]);
    const have = new Set(words(verses.join(' ')).map(stem));
    const correct = (p.o || [])[0] || '';
    const miss = [...new Set(words(correct).filter(w => !STOP.has(w) && w.length > 2 && !have.has(stem(w))))];
    // Tense check: a past-tense question ("what came out...") over verses that only promise/command ("shall", "will") is a mismatch.
    const ansW = words(correct).filter(w => !STOP.has(w) && w.length > 3).map(stem);
    const best = verses.map(v => ({ v, n: ansW.filter(w => words(v).map(stem).includes(w)).length })).sort((a, b) => b.n - a.n)[0];
    const pastQ = /\b(did|was|were|came|happened|found|had)\b/i.test(p.q) && !/\b(will|shall)\b/i.test(p.q);
    if (pastQ && best && best.n && /\b(shall|will|wilt|cometh|would)\b/i.test(best.v) && !/\b(was|were|came|saw|said|did|went)\b/i.test(best.v)) miss.push('TENSE: question is past tense but verse speaks of the future/promise');
    // Names in the question (capitalised words after the first word, other than God/Lord/Jesus) must appear in the shown verses.
    const names = (p.q.match(/(?<=[a-z,"“] )[A-Z][a-z]+(?:-[a-z]+)?/g) || []).filter(n => !/^(God|Lord|LORD|Jesus|Christ|I|Look)$/.test(n) && !have.has(stem(n.toLowerCase())));
    if (names.length) miss.push('NAME not in verses: ' + names.join(', '));
    const tag = miss.length ? '⚠️ ' : '   ';
    if (miss.length) flags++;
    console.log(`${tag}${L.dn} part ${pi + 1} (${ch} ${p.a}-${p.b}) Q: ${p.q}  A: ${correct}${miss.length ? '   [not in verses: ' + miss.join(', ') + ']' : ''}`);
  });
    // Checkpoint question (L.mid) covers the whole day's reading: check it against all of the day's verses.
    if (L.mid) {
      const all = (L.parts || []).flatMap(p => { const c = TEXT[String(p.ch)] || TEXT[String(p.ch).replace(/^.*\s/, '')] || {}; const o = []; for (let v = p.a; v <= p.b; v++) if (c[v]) o.push(c[v]); return o; });
      const have = new Set(words(all.join(' ')).map(stem)), correct = (L.mid.o || [])[0] || '';
      const miss = [...new Set(words(correct).filter(w => !STOP.has(w) && w.length > 2 && !have.has(stem(w))))];
      const names = (L.mid.q.match(/(?<=[a-z,"“] )[A-Z][a-z]+(?:-[a-z]+)?/g) || []).filter(n => !/^(God|Lord|LORD|Jesus|Christ|I|Look)$/.test(n) && !have.has(stem(n.toLowerCase())));
      if (names.length) miss.push('NAME not in verses: ' + names.join(', '));
      if (miss.length) { flags++; console.log(`⚠️ ${L.dn} CHECKPOINT Q: ${L.mid.q}  A: ${correct}   [not in verses: ${miss.join(', ')}]`); }
    }
  });
}
console.log(`\n${flags} question(s) flagged. Read each flagged one against its verses; also eyeball the unflagged ones for tense/wording.`);
