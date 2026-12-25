export const ch3 = {
  id: 'ch3',
  number: 3,
  shortTitle: 'Selections',
  title: 'Selections (if, else & switch)',
  subtitle: 'Making decisions with booleans, logical operators, multi-way ladders, random numbers, and switch.',
  accent: '#10b981',
  estimatedMinutes: 22,
  sections: [
    {
      id: 'ch3-s1',
      title: '1. boolean & The 6 Relational Operators',
      summary: 'A condition must evaluate to true or false. In Java, boolean CANNOT be cast to/from int!',
      table: {
        headers: ['Java', 'Math', 'Meaning', 'Example (radius = 5)'],
        rows: [
          ['<  /  <=', '<  /  ≤', 'Less than (or equal)', 'radius < 0 → false'],
          ['>  /  >=', '>  /  ≥', 'Greater than (or equal)', 'radius >= 5 → true'],
          ['==', '=', 'Equal to (comparison!)', 'radius == 0 → false'],
          ['!=', '≠', 'Not equal to', 'radius != 0 → true'],
        ],
      },
      trap: {
        title: '= vs ==',
        body: '= assigns a value. == compares two values. Writing if (x = 5) is a compile error in Java because 5 is not a boolean!',
      },
    },
    {
      id: 'ch3-s2',
      title: '2. if, if-else, Nested if & Multi-Way else if',
      summary: 'Only the FIRST matching branch in an if / else if chain executes — so ORDER matters!',
      codeExample: {
        filename: 'GradeLadder.java',
        code: `// Order highest threshold FIRST!
if (score >= 90)
  System.out.print("A");
else if (score >= 80)
  System.out.print("B");
else if (score >= 70)
  System.out.print("C");
else if (score >= 60)
  System.out.print("D");
else
  System.out.print("F");`,
      },
      tip: {
        title: 'Two Separate ifs vs else if',
        body: 'For number = 30: two separate ifs print BOTH "even" AND "multiple of 5". An if / else if stops after the first true branch ("even" only).',
      },
    },
    {
      id: 'ch3-s3',
      title: '3. Logical Operators & Math.random() Ranges',
      summary: 'Combine multiple conditions with !, &&, ||, and ^ (exclusive OR).',
      table: {
        headers: ['Operator', 'Name', 'When is it true?'],
        rows: [
          ['!', 'NOT', 'Flips true ↔ false'],
          ['&&', 'AND', 'ONLY when BOTH sides are true'],
          ['||', 'OR', 'When AT LEAST ONE side is true'],
          ['^', 'XOR', 'When the two sides are DIFFERENT (one true, one false)'],
        ],
      },
      bullets: [
        'Math.random() returns double d where 0.0 <= d < 1.0 (can be 0.0, NEVER 1.0!).',
        '0 to 9: (int)(Math.random() * 10)',
        'a to a+b-1: a + (int)(Math.random() * b)',
        'Example 10 to 50 inclusive (41 values): 10 + (int)(Math.random() * 41)',
      ],
    },
    {
      id: 'ch3-s4',
      title: '4. switch Statements & Fall-Through',
      summary: 'switch jumps to the matching case — without break;, execution falls right into the next case!',
      codeExample: {
        filename: 'ChineseZodiac.java',
        code: `switch (year % 12) {
  case 0: System.out.println("monkey"); break;
  case 1: System.out.println("rooster"); break;
  case 4: System.out.println("rat"); break;
  // Without break, Java keeps running the cases below!
  default: System.out.println("other animal");
}`,
      },
      bullets: [
        'Ternary shorthand: condition ? valueIfTrue : valueIfFalse (e.g., x > 5 ? "Yes" : "No").',
      ],
    },
    {
      id: 'ch3-s5',
      title: '5. The 5 Classic Selection Pitfalls',
      summary: 'Memorize these — almost every Chapter 3 "Find the Error" question uses one of them.',
      bullets: [
        '1. Forgetting { } braces when an if block has 2+ statements.',
        '2. Stray semicolon after if (x > 10); — creates an empty body and breaks else.',
        '3. Redundant == true: write if (even) instead of if (even == true).',
        '4. Dangling else: else ALWAYS attaches to the nearest unmatched if (use { } to override).',
        '5. Comparing calculated doubles with == (0.1 + 0.2 == 0.3 is false!).',
      ],
    },
  ],
  codeLabs: [
    {
      id: 'ch3-lab-1',
      title: 'Fix the Reversed Grade Ladder',
      prompt: 'Right now a score of 95 prints "D" because score >= 60 is checked first! Reorder the conditions from highest (90) to lowest (60).',
      difficulty: 'Easy',
      filename: 'FixGrades.java',
      starterCode: `public class FixGrades {
  public static void main(String[] args) {
    int score = 95;
    if (score >= 60)
      System.out.println("D");
    else if (score >= 70)
      System.out.println("C");
    else if (score >= 80)
      System.out.println("B");
    else if (score >= 90)
      System.out.println("A");
    else
      System.out.println("F");
  }
}`,
      hint: 'Check >= 90 first, then >= 80, then >= 70, then >= 60.',
      solution: `public class FixGrades {
  public static void main(String[] args) {
    int score = 95;
    if (score >= 90)
      System.out.println("A");
    else if (score >= 80)
      System.out.println("B");
    else if (score >= 70)
      System.out.println("C");
    else if (score >= 60)
      System.out.println("D");
    else
      System.out.println("F");
  }
}`,
      expectedOutput: 'A',
      simulateOutput: (_, c, ok) => (ok ? 'A' : 'D  <-- WRONG! score >= 60 matched first.'),
      checks: [
        {
          id: 'order',
          label: 'Checks 90 → 80 → 70 → 60 in descending order',
          test: (_, c) => {
            const i90 = c.indexOf('90');
            const i80 = c.indexOf('80');
            const i70 = c.indexOf('70');
            const i60 = c.indexOf('60');
            return i90 > -1 && i80 > -1 && i70 > -1 && i60 > -1 && i90 < i80 && i80 < i70 && i70 < i60;
          },
          failHint: 'Put score >= 90 before 80, 80 before 70, and 70 before 60.',
        },
        {
          id: 'letters',
          label: 'Maps 90→"A", 80→"B", 70→"C", 60→"D"',
          test: (_, c) =>
            /score\s*>=\s*90[\s\S]{0,45}"A"/.test(c) &&
            /score\s*>=\s*80[\s\S]{0,45}"B"/.test(c) &&
            /score\s*>=\s*70[\s\S]{0,45}"C"/.test(c) &&
            /score\s*>=\s*60[\s\S]{0,45}"D"/.test(c),
          failHint: 'Make sure each grade letter matches its threshold.',
        },
      ],
    },
    {
      id: 'ch3-lab-2',
      title: 'Simplify Boolean Assignment',
      prompt: 'Replace the 4-line if/else with a SINGLE clean boolean assignment statement for newLine.',
      difficulty: 'Easy',
      filename: 'SimplifyBool.java',
      starterCode: `public class SimplifyBool {
  public static void main(String[] args) {
    int count = 20;
    // Replace the if-else below with one line:
    boolean newLine;
    if (count % 10 == 0)
      newLine = true;
    else
      newLine = false;
    System.out.println(newLine);
  }
}`,
      hint: 'Write: boolean newLine = count % 10 == 0;',
      solution: `public class SimplifyBool {
  public static void main(String[] args) {
    int count = 20;
    boolean newLine = count % 10 == 0;
    System.out.println(newLine);
  }
}`,
      expectedOutput: 'true',
      wrongOutput: 'Remove the if/else and assign the boolean expression directly.',
      checks: [
        {
          id: 'no-if',
          label: 'Removes the unnecessary if / else',
          test: (_, c) => !/\bif\b/.test(c),
          failHint: 'Delete the if / else lines completely.',
        },
        {
          id: 'assign',
          label: 'Assigns count % 10 == 0 directly to newLine',
          test: (_, c) => /newLine\s*=\s*\(?\s*count\s*%\s*10\s*==\s*0\s*\)?\s*;/.test(c),
          failHint: 'Write: boolean newLine = count % 10 == 0;',
        },
      ],
    },
    {
      id: 'ch3-lab-3',
      title: 'Generate Random Integer 10 to 50 (Inclusive)',
      prompt: 'Write the expression so n is a random integer where 10 <= n <= 50.',
      difficulty: 'Medium',
      filename: 'RandomRange.java',
      starterCode: `public class RandomRange {
  public static void main(String[] args) {
    int n = 0; // Replace 0 with Math.random() formula
    System.out.println(n);
  }
}`,
      hint: 'Count how many integers are in 10..50 inclusive: 50 - 10 + 1 = 41! Formula: 10 + (int)(Math.random() * 41)',
      solution: `public class RandomRange {
  public static void main(String[] args) {
    int n = 10 + (int)(Math.random() * 41);
    System.out.println(n);
  }
}`,
      expectedOutput: 'Random value between 10 and 50 inclusive (e.g., 37)',
      wrongOutput: 'Use 10 + (int)(Math.random() * 41) to include both 10 and 50.',
      checks: [
        {
          id: 'start',
          label: 'Starts at 10 (minimum value)',
          test: (_, c) => /10\s*\+|\+\s*10\b/.test(c),
          failHint: 'Add 10 to shift the range start from 0 to 10.',
        },
        {
          id: 'cast',
          label: 'Casts Math.random() result to (int)',
          test: (_, c) => /\(\s*int\s*\)\s*\(\s*Math\.random\s*\(\s*\)\s*\*\s*41\s*\)/.test(c),
          failHint: 'Use (int)(Math.random() * 41) — notice parentheses around Math.random() * 41!',
        },
      ],
    },
    {
      id: 'ch3-lab-4',
      title: 'Fix the Dangling else with Braces',
      prompt: 'Currently nothing prints when i = 1, j = 2, k = 3 because else matches the inner if (i > k). Add { } so else matches the outer if (i > j) and prints "B".',
      difficulty: 'Medium',
      filename: 'DanglingElse.java',
      starterCode: `public class DanglingElse {
  public static void main(String[] args) {
    int i = 1, j = 2, k = 3;
    if (i > j)
      if (i > k)
        System.out.println("A");
    else
      System.out.println("B");
  }
}`,
      hint: 'Wrap the inner if (i > k) System.out.println("A"); inside { } braces after if (i > j).',
      solution: `public class DanglingElse {
  public static void main(String[] args) {
    int i = 1, j = 2, k = 3;
    if (i > j) {
      if (i > k)
        System.out.println("A");
    } else
      System.out.println("B");
  }
}`,
      expectedOutput: 'B',
      simulateOutput: (_, c, ok) => (ok ? 'B' : '(nothing printed!)  <-- else still belongs to inner if (i > k)'),
      checks: [
        {
          id: 'braces',
          label: 'Wraps inner if inside { } of outer if (i > j)',
          test: (_, c) => /if\s*\(\s*i\s*>\s*j\s*\)\s*\{[\s\S]*if\s*\(\s*i\s*>\s*k\s*\)[\s\S]*\}\s*else/.test(c),
          failHint: 'Place { after if (i > j) and } right before else.',
        },
      ],
    },
  ],
  predictOutputs: [
    {
      id: 'ch3-out-1',
      title: 'if-else Followed by Separate if',
      prompt: 'What letters are printed (one per line)?',
      code: `int x = 15;
int y = 10;
if (x > y)
  System.out.println("A");
else
  System.out.println("B");
if (x == 15)
  System.out.println("C");`,
      expectedOutput: 'A\nC',
      multiline: true,
      explanation: 'x > y is true so "A" prints (else skipped). Then the independent if (x == 15) is also true, printing "C".',
    },
    {
      id: 'ch3-out-2',
      title: 'Logical Operators & Nested if',
      prompt: 'What letters are printed (one per line)?',
      code: `int number = 12;
if (number % 2 == 0 && number % 3 == 0)
  System.out.println("A");
if (number % 2 == 0 || number % 5 == 0)
  System.out.println("B");
if (number > 10) {
  if (number < 20)
    System.out.println("C");
  else
    System.out.println("D");
}`,
      expectedOutput: 'A\nB\nC',
      multiline: true,
      explanation: '12 is divisible by both 2 and 3 (A), divisible by 2 (B), and is between 10 and 20 (C).',
    },
    {
      id: 'ch3-out-3',
      title: 'switch Fall-Through Trap',
      prompt: 'What is the final value of y?',
      code: `int x = 3, y = 3;
switch (x + 3) {
  case 6: y = 1;
  default: y += 1;
}
System.out.println(y);`,
      expectedOutput: '2',
      multiline: false,
      explanation: 'case 6 matches and sets y = 1, but there is NO break;! So Java falls through into default and runs y += 1 → 2.',
    },
    {
      id: 'ch3-out-4',
      title: 'Ternary Operator',
      prompt: 'What does this print?',
      code: `int x = 10;
System.out.println(x > 5 ? "Yes" : "No");`,
      expectedOutput: 'Yes',
      multiline: false,
      explanation: '10 > 5 is true, so the ternary operator picks the expression before the colon: "Yes".',
    },
    {
      id: 'ch3-out-5',
      title: 'Exclusive OR (^) Check',
      prompt: 'When number = 18, what line(s) print?',
      code: `int number = 18;
if (number % 2 == 0 && number % 3 == 0)
  System.out.println("BOTH");
if (number % 2 == 0 ^ number % 3 == 0)
  System.out.println("ONLY ONE");`,
      expectedOutput: 'BOTH',
      multiline: false,
      explanation: '18 is divisible by 2 (true) AND 3 (true). XOR (^) is false when BOTH operands are true!',
    },
  ],
  bugHunters: [
    {
      id: 'ch3-bug-1',
      title: 'Stray Semicolon After if',
      prompt: 'Click the line that breaks the if-else statement.',
      code: `public class Test {
  public static void main(String[] args) {
    int x = 5;
    if (x > 10);
      System.out.println("A");
    else
      System.out.println("B");
  }
}`,
      bugLine: 4,
      fixCode: '    if (x > 10)',
      hint: 'Check punctuation at the end of the if condition line.',
      explanation: 'The semicolon after if (x > 10); ends the if early, making the else orphaned (compile error)!',
    },
    {
      id: 'ch3-bug-2',
      title: 'Assignment Inside if',
      prompt: 'Click the buggy condition line.',
      code: `public class Test {
  public static void main(String[] args) {
    int x = 5;
    if (x = 5)
      System.out.println("Equal");
  }
}`,
      bugLine: 4,
      fixCode: '    if (x == 5)',
      hint: 'Are we assigning 5 or comparing to 5?',
      explanation: 'Use == to compare equality. Single = tries to assign int 5 inside a boolean condition.',
    },
    {
      id: 'ch3-bug-3',
      title: 'Floating-Point == Trap',
      prompt: 'Click the unreliable comparison line.',
      code: `public class Test {
  public static void main(String[] args) {
    double x = 0.1 + 0.2;
    if (x == 0.3)
      System.out.println("Equal");
    else
      System.out.println("Not equal");
  }
}`,
      bugLine: 4,
      fixCode: '    if (Math.abs(x - 0.3) < 1e-9)',
      hint: 'Remember 0.1 + 0.2 is 0.30000000000000004 in binary floating point!',
      explanation: 'Avoid == for calculated doubles. This prints "Not equal" due to round-off error.',
    },
    {
      id: 'ch3-bug-4',
      title: 'Missing Block Braces',
      prompt: 'Click the line that runs even when x is negative (because braces are missing).',
      code: `public class Test {
  public static void main(String[] args) {
    int x = -5;
    if (x > 0)
      System.out.println("Positive");
      System.out.println("The number is valid.");
  }
}`,
      bugLine: 6,
      fixCode: '    // Wrap lines 5–6 in { ... } after if (x > 0)',
      hint: 'Without { }, only ONE statement belongs to an if block.',
      explanation: 'Indentation fools humans, NOT Java! Line 6 always runs unless lines 5–6 are wrapped in { }.',
    },
    {
      id: 'ch3-bug-5',
      title: 'Missing Parentheses Around Condition',
      prompt: 'Click the syntax error line.',
      code: `public class Test {
  public static void main(String[] args) {
    double radius = 3.0;
    if radius >= 0 {
      System.out.println(radius * radius * 3.14);
    }
  }
}`,
      bugLine: 4,
      fixCode: '    if (radius >= 0) {',
      hint: 'Check what must always wrap the boolean condition after if.',
      explanation: 'Java requires parentheses around the condition: if (radius >= 0).',
    },
  ],
  quickChecks: [
    {
      id: 'ch3-qc-1',
      question: 'Which operator checks whether two values are equal in Java?',
      options: ['=', '==', '!=', '=>'],
      correctIndex: 1,
      explanation: '== tests equality; = is assignment.',
    },
    {
      id: 'ch3-qc-2',
      question: 'What is the result of (5 > 2 && 8 < 10)?',
      options: ['true', 'false', '5', '10'],
      correctIndex: 0,
      explanation: '5 > 2 is true AND 8 < 10 is true → true && true is true.',
    },
    {
      id: 'ch3-qc-3',
      question: 'What happens if a break statement is missing from a switch case?',
      options: [
        'The program stops immediately',
        'The next case may also execute (fall-through)',
        'A syntax error always occurs',
        'The switch is ignored',
      ],
      correctIndex: 1,
      explanation: 'Without break, execution falls straight through into the following case statements.',
    },
    {
      id: 'ch3-qc-4',
      question: 'Which of these values can Math.random() NEVER return?',
      options: ['0.0', '0.5', '0.234', '1.0'],
      correctIndex: 3,
      explanation: 'Math.random() satisfies 0.0 <= d < 1.0, so 1.0 is strictly excluded.',
    },
    {
      id: 'ch3-qc-5',
      question: 'When is p1 ^ p2 (XOR) true?',
      options: [
        'When both p1 and p2 are true',
        'When both p1 and p2 are false',
        'When p1 and p2 have different boolean values',
        'Always true',
      ],
      correctIndex: 2,
      explanation: 'XOR returns true if and only if the two operands differ (one true, one false).',
    },
    {
      id: 'ch3-qc-6',
      tag: 'What is Wrong?',
      midtermStyle: true,
      question: 'What is wrong with the following Java code?',
      code: `if (temperature >= 20)
  System.out.println("Warm");
else if (temperature >= 30)
  System.out.println("Hot");
else if (temperature >= 40)
  System.out.println("Very Hot");
else
  System.out.println("Cold");`,
      options: [
        'The conditions must be checked from the highest value to the lowest value.',
        'The else statement must be replaced with another else if.',
        'The comparison operator >= cannot be used with integers.',
        'The variable temperature cannot be used in an if statement.',
      ],
      correctIndex: 0,
      explanation: 'Because >= 20 is checked first, temperatures like 35 or 45 match "Warm" immediately and never reach "Hot" or "Very Hot". Always check >= 40, then >= 30, then >= 20.',
    },
    {
      id: 'ch3-qc-7',
      tag: 'True / False',
      midtermStyle: true,
      question: 'Math.random() returns an integer from 0 through 1 inclusive.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Math.random() returns a double d in the range 0.0 <= d < 1.0 (never an integer, and 1.0 is excluded).',
    },
    {
      id: 'ch3-qc-8',
      tag: 'Fill in the Blank',
      midtermStyle: true,
      question: 'Which operator should replace the blank to check that score is between 0 and 100 inclusive?',
      code: `if (score >= 0 _______ score <= 100)
  System.out.println("Valid score");`,
      options: ['&&', '||', '=', '!'],
      correctIndex: 0,
      explanation: 'Both conditions must be true at the same time, so use the logical AND operator (&&).',
    },
  ],
};
