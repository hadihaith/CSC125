import { ch1 } from './ch1.js';
import { ch2 } from './ch2.js';
import { ch3 } from './ch3.js';
import { ch4 } from './ch4.js';
import { ch5 } from './ch5.js';
import { ch6 } from './ch6.js';
import { ch7 } from './ch7.js';
import { ch8 } from './ch8.js';
import { ch9 } from './ch9.js';
import { ch10 } from './ch10.js';
import { ch11 } from './ch11.js';

export const CHAPTERS = [ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8, ch9, ch10, ch11];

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
        tag: q.tag || 'MCQ',
        code: q.code || null,
        prompt: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        points: 1,
      });
    });
    ch.predictOutputs.forEach((o) => {
      pool.push({
        id: `exam-${o.id}`,
        chapterId: ch.id,
        chapterNumber: ch.number,
        type: 'output',
        tag: 'Short Output',
        title: o.title,
        prompt: o.prompt,
        code: o.code,
        expectedOutput: o.expectedOutput,
        altAccepted: o.altAccepted || [],
        multiline: o.multiline,
        explanation: o.explanation,
        points: 2,
      });
    });
    ch.bugHunters.forEach((b) => {
      pool.push({
        id: `exam-${b.id}`,
        chapterId: ch.id,
        chapterNumber: ch.number,
        type: 'bug',
        tag: 'Spot the Bug',
        title: b.title,
        prompt: b.prompt,
        code: b.code,
        bugLine: b.bugLine,
        fixCode: b.fixCode,
        hint: b.hint,
        explanation: b.explanation,
        points: 1,
      });
    });
  });
  return pool;
}

function findItem(chapter, listKey, id) {
  return chapter[listKey].find((i) => i.id === id);
}

function shuffleCopy(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function toExamMcq(prefix, chId, qId) {
  const ch = getChapterById(chId);
  const q = findItem(ch, 'quickChecks', qId);
  return {
    id: `${prefix}-${q.id}`,
    chapterId: ch.id,
    chapterNumber: ch.number,
    type: 'mcq',
    tag: q.tag || 'MCQ',
    code: q.code || null,
    prompt: q.question,
    options: q.options,
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    points: 1,
  };
}

function toExamOutput(prefix, chId, oId, points = 2) {
  const ch = getChapterById(chId);
  const o = findItem(ch, 'predictOutputs', oId);
  return {
    id: `${prefix}-${o.id}`,
    chapterId: ch.id,
    chapterNumber: ch.number,
    type: 'output',
    tag: 'Short Output',
    title: o.title,
    prompt: o.prompt,
    code: o.code,
    expectedOutput: o.expectedOutput,
    altAccepted: o.altAccepted || [],
    multiline: o.multiline,
    explanation: o.explanation,
    points,
  };
}

function toExamCodeLab(prefix, chId, labId, points = 4) {
  const ch = getChapterById(chId);
  const lab = findItem(ch, 'codeLabs', labId);
  return {
    id: `${prefix}-${lab.id}`,
    chapterId: ch.id,
    chapterNumber: ch.number,
    type: 'codelab',
    tag: 'Full Program',
    prompt: lab.prompt,
    lab,
    points,
  };
}

/**
 * 15-question, 20-mark Moodle-style Midterm Mock (Ch 1–6):
 * - 4 × True / False (4 pts)
 * - 8 × Code MCQs (8 pts, including Ch 6 mystery(4))
 * - 2 × Short-Answer Output (4 pts, including printMessage("Java", 3))
 * - 1 × Full Program Code Lab (4 pts)
 */
export function getMidtermExam() {
  const tfPool = [
    ['ch1', 'ch1-qc-5'],
    ['ch1', 'ch1-qc-6'],
    ['ch3', 'ch3-qc-7'],
    ['ch4', 'ch4-qc-6'],
    ['ch5', 'ch5-qc-9'],
    ['ch6', 'ch6-qc-6'],
  ];
  const tfItems = shuffleCopy(tfPool).slice(0, 4).map(([c, id]) => toExamMcq('midterm', c, id));

  const mcqItems = [
    ['ch1', 'ch1-qc-7'],
    ['ch2', 'ch2-qc-6'],
    ['ch2', 'ch2-qc-7'],
    ['ch3', 'ch3-qc-6'],
    ['ch4', 'ch4-qc-7'],
    ['ch5', 'ch5-qc-6'],
    ['ch6', 'ch6-qc-1'],
    ['ch6', 'ch6-qc-3'],
  ].map(([c, id]) => toExamMcq('midterm', c, id));

  const shortOutputs = [
    toExamOutput('midterm', 'ch1', 'ch1-out-5', 2),
    toExamOutput('midterm', 'ch6', 'ch6-out-4', 2),
  ];

  const writingChoices = [
    ['ch4', 'ch4-lab-5'],
    ['ch5', 'ch5-lab-5'],
  ];
  const [wChId, wLabId] = writingChoices[Math.floor(Math.random() * writingChoices.length)];
  return [...tfItems, ...mcqItems, ...shortOutputs, toExamCodeLab('midterm', wChId, wLabId, 4)];
}

/**
 * 21-question, 30-mark Final Exam Mock (Ch 1–11):
 * - 6 × True / False (6 pts)
 * - 10 × Code & Concept MCQs spanning Ch 2–11 (10 pts)
 * - 3 × Short-Answer Output (6 pts: Ch 7 char sort, Ch 10 split, Ch 11 chaining)
 * - 2 × Exam Writing Code Labs (8 pts: Ch 9 Student + Ch 11 Car extends Vehicle)
 */
export function getFinalExam() {
  const tfPool = [
    ['ch3', 'ch3-qc-7'],
    ['ch4', 'ch4-qc-6'],
    ['ch6', 'ch6-qc-6'],
    ['ch7', 'ch7-qc-1'],
    ['ch8', 'ch8-qc-1'],
    ['ch9', 'ch9-qc-1'],
    ['ch10', 'ch10-qc-1'],
    ['ch10', 'ch10-qc-2'],
    ['ch11', 'ch11-qc-1'],
    ['ch11', 'ch11-qc-2'],
  ];
  const tfItems = shuffleCopy(tfPool).slice(0, 6).map(([c, id]) => toExamMcq('final', c, id));

  const mcqItems = [
    ['ch2', 'ch2-qc-7'],
    ['ch3', 'ch3-qc-6'],
    ['ch5', 'ch5-qc-6'],
    ['ch6', 'ch6-qc-5'],
    ['ch7', 'ch7-qc-4'],
    ['ch8', 'ch8-qc-4'],
    ['ch9', 'ch9-qc-3'],
    ['ch10', 'ch10-qc-6'],
    ['ch11', 'ch11-qc-3'],
    ['ch11', 'ch11-qc-4'],
  ].map(([c, id]) => toExamMcq('final', c, id));

  const shortOutputs = [
    toExamOutput('final', 'ch7', 'ch7-out-4', 2),
    toExamOutput('final', 'ch10', 'ch10-out-5', 2),
    toExamOutput('final', 'ch11', 'ch11-out-1', 2),
  ];

  const writingLabs = [
    toExamCodeLab('final', 'ch9', 'ch9-lab-4', 4),
    toExamCodeLab('final', 'ch11', 'ch11-lab-4', 4),
  ];

  return [...tfItems, ...mcqItems, ...shortOutputs, ...writingLabs];
}
