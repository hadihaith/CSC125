import { ch1 } from './ch1.js';
import { ch2 } from './ch2.js';
import { ch3 } from './ch3.js';
import { ch4 } from './ch4.js';
import { ch5 } from './ch5.js';

// To add Chapter 6+ later: create ch6.js and append it to this array.
export const CHAPTERS = [ch1, ch2, ch3, ch4, ch5];

export function getChapterById(id) {
  return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
}

export function getChapterItemIds(chapter) {
  return [
    ...chapter.codeLabs.map((i) => i.id),
    ...chapter.predictOutputs.map((i) => i.id),
    ...chapter.bugHunters.map((i) => i.id),
    ...chapter.quickChecks.map((i) => i.id),
  ];
}

export function getAllTrackableIds() {
  return CHAPTERS.flatMap(getChapterItemIds);
}

export function getExamPool(selectedChapterIds = null) {
  const pool = [];
  CHAPTERS.forEach((ch) => {
    if (selectedChapterIds && !selectedChapterIds.includes(ch.id)) return;
    ch.quickChecks.forEach((q) => {
      pool.push({
        id: `exam-${q.id}`,
        chapterId: ch.id,
        chapterNumber: ch.number,
        type: 'mcq',
        prompt: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      });
    });
    ch.predictOutputs.forEach((o) => {
      pool.push({
        id: `exam-${o.id}`,
        chapterId: ch.id,
        chapterNumber: ch.number,
        type: 'output',
        title: o.title,
        prompt: o.prompt,
        code: o.code,
        expectedOutput: o.expectedOutput,
        altAccepted: o.altAccepted || [],
        multiline: o.multiline,
        explanation: o.explanation,
      });
    });
    ch.bugHunters.forEach((b) => {
      pool.push({
        id: `exam-${b.id}`,
        chapterId: ch.id,
        chapterNumber: ch.number,
        type: 'bug',
        title: b.title,
        prompt: b.prompt,
        code: b.code,
        bugLine: b.bugLine,
        fixCode: b.fixCode,
        hint: b.hint,
        explanation: b.explanation,
      });
    });
  });
  return pool;
}
