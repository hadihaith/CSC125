export function normalizeOutput(str) {
  return String(str ?? '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .join('\n');
}

export function stripComments(code) {
  return String(code ?? '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*/g, '');
}

export function evaluateCodeLab(lab, rawCode) {
  const code = String(rawCode ?? '');
  const clean = stripComments(code);
  const results = lab.checks.map((check) => {
    let passed = false;
    try {
      passed = Boolean(check.test(code, clean));
    } catch {
      passed = false;
    }
    return {
      id: check.id,
      label: check.label,
      passed,
      failHint: check.failHint,
    };
  });
  const allPassed = results.every((r) => r.passed);
  const output =
    typeof lab.simulateOutput === 'function'
      ? lab.simulateOutput(code, clean, allPassed)
      : allPassed
      ? lab.expectedOutput
      : lab.wrongOutput || 'Output does not match yet — fix the failed checks above.';
  return { allPassed, results, output };
}

export function checkPredictedOutput(item, userAnswer) {
  const actual = normalizeOutput(userAnswer);
  const expected = normalizeOutput(item.expectedOutput);
  const accepted = [expected, ...(item.altAccepted || []).map(normalizeOutput)];
  const isCorrect = item.caseInsensitive
    ? accepted.some((a) => a.toLowerCase() === actual.toLowerCase())
    : accepted.includes(actual);
  return { isCorrect, actual, expected };
}

export function validateIdentifier(rawName) {
  const name = rawName.trim();
  const JAVA_KEYWORDS = new Set([
    'abstract', 'assert', 'boolean', 'break', 'byte', 'case', 'catch', 'char',
    'class', 'const', 'continue', 'default', 'do', 'double', 'else', 'enum',
    'extends', 'final', 'finally', 'float', 'for', 'goto', 'if', 'implements',
    'import', 'instanceof', 'int', 'interface', 'long', 'native', 'new',
    'package', 'private', 'protected', 'public', 'return', 'short', 'static',
    'strictfp', 'super', 'switch', 'synchronized', 'this', 'throw', 'throws',
    'transient', 'try', 'void', 'volatile', 'while', 'true', 'false', 'null',
  ]);

  if (!name) {
    return { valid: false, reason: 'Type a name to test it.', rules: [] };
  }
  const hasValidChars = /^[A-Za-z0-9_$]+$/.test(name);
  const startsValid = /^[A-Za-z_$]/.test(name);
  const notKeyword = !JAVA_KEYWORDS.has(name);
  const valid = hasValidChars && startsValid && notKeyword;

  const rules = [
    { label: 'Starts with a letter, _, or $ (not a digit)', ok: startsValid },
    { label: 'Contains only letters, digits, _, or $ (no spaces, +, -, #)', ok: hasValidChars },
    { label: 'Is not a Java reserved keyword / literal', ok: notKeyword },
  ];

  let convention = 'Valid identifier';
  if (valid) {
    if (/^[A-Z][A-Z0-9_]*$/.test(name) && name.length > 1) {
      convention = 'Matches CONSTANT naming (ALL_CAPS)';
    } else if (/^[A-Z]/.test(name)) {
      convention = 'Matches Class naming (PascalCase)';
    } else {
      convention = 'Matches variable / method naming (camelCase)';
    }
  }
  return { valid, rules, convention, isKeyword: !notKeyword };
}
