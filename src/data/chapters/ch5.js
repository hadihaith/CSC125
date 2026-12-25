export const ch5 = {
  id: 'ch5',
  number: 5,
  shortTitle: 'Loops',
  title: 'Loops (while, do-while, for & Nested)',
  subtitle: 'Repeating work safely, tracing iterations, nested grids, break vs continue, and avoiding infinite loops.',
  accent: '#ec4899',
  estimatedMinutes: 25,
  sections: [
    {
      id: 'ch5-s1',
      title: '1. The 3 Loop Statements Compared',
      summary: 'Pick the right loop based on whether you know the count ahead of time or need at least 1 run.',
      table: {
        headers: ['Loop', 'Condition Check', 'Min Runs', 'Best Used For'],
        rows: [
          ['while', 'BEFORE body (pre-test)', '0 times', 'Unknown count (guessing game, sentinel 0)'],
          ['do-while', 'AFTER body (post-test)', '1 time', 'Menu / prompt at least once — ENDS WITH ;'],
          ['for', 'BEFORE body (init; cond; update)', '0 times', 'Known count (1 to 100, strings, grids)'],
        ],
      },
      trap: {
        title: 'do-while Semicolon Rule!',
        body: 'do { ... } while (cond); MUST end with a semicolon (;). By contrast, NEVER put a semicolon after while (cond); or for (...);!',
      },
    },
    {
      id: 'ch5-s2',
      title: '2. for Loop Structure & Scope',
      summary: 'A for loop packs 3 controls into one line so you are less likely to forget the update.',
      codeExample: {
        filename: 'ForBasics.java',
        code: `int sum = 0;
for (int i = 1; i <= 5; i++) {
  sum += i;
}
// System.out.println(i); <-- COMPILE ERROR! i only lives inside the for loop!
System.out.println(sum);  // 15`,
      },
      bullets: [
        'for ( ; ; ) { ... } is an infinite loop (empty condition defaults to true).',
        'A variable declared inside for (int i = 0; ...) CANNOT be used after the loop finishes.',
        'for (int i = 0; i < 10; ++i) and i++ produce the EXACT same sum in a standalone update.',
      ],
    },
    {
      id: 'ch5-s3',
      title: '3. Nested Loops',
      summary: 'Every single step of the OUTER loop runs the entire INNER loop from start to finish.',
      codeExample: {
        filename: 'NestedGrid.java',
        code: `for (int i = 1; i <= 3; i++) {
  for (int j = 1; j <= 4; j++) {
    System.out.println("Hello"); // Runs 3 × 4 = 12 times!
  }
}`,
      },
      tip: {
        title: 'Hand-Trace with a Variable Table',
        body: 'When j < i for i = 0..9, the inner body runs 0 + 1 + 2 + ... + 9 = 45 times!',
      },
    },
    {
      id: 'ch5-s4',
      title: '4. break vs continue (Plus The 6 Loop Bugs)',
      summary: 'One exits the loop completely; the other skips ONLY the current round.',
      bullets: [
        'break → immediately EXITS the entire innermost loop.',
        'continue → SKIPS the rest of the current iteration and jumps to the next round.',
        'Bug #1: Missing ; after do { ... } while (cond);',
        'Bug #2: Stray ; after for (i = 0; i < 5; i++); or while (j < 10); (empty loop body!).',
        'Bug #3: In a while loop, calling continue BEFORE i++ creates an infinite loop!',
        'Bug #4: Updating the outer variable (i++) inside the inner j loop.',
        'Bug #5: Off-by-one i <= word.length() crashes charAt(i) — use < instead!',
        'Bug #6: Using loop variable i outside its for loop.',
      ],
    },
  ],
  codeLabs: [
    {
      id: 'ch5-lab-1',
      title: 'Fix the while + continue Infinite Loop',
      prompt: 'When i reaches 2, continue jumps back to while (i < 5) and SKIPS i++, freezing the program forever! Move i++ so it always updates.',
      difficulty: 'Medium',
      filename: 'FixContinue.java',
      starterCode: `public class FixContinue {
  public static void main(String[] args) {
    int i = 0;
    while (i < 5) {
      if (i == 2)
        continue;
      System.out.println(i);
      i++;
    }
  }
}`,
      hint: 'Either increment i++ inside the if before continue, OR put i++ before the if (starting i = -1 or adjusting print). Putting i++; right before continue; (with braces!) is super clear.',
      solution: `public class FixContinue {
  public static void main(String[] args) {
    int i = 0;
    while (i < 5) {
      if (i == 2) {
        i++;
        continue;
      }
      System.out.println(i);
      i++;
    }
  }
}`,
      expectedOutput: '0\n1\n3\n4',
      simulateOutput: (_, c, ok) =>
        ok
          ? '0\n1\n3\n4'
          : '0\n1\n[INFINITE LOOP! Stuck at i = 2 forever...]',
      checks: [
        {
          id: 'inc-before-cont',
          label: 'Increments i++ before continue; (or moves i++ above if)',
          test: (_, c) =>
            /if\s*\(\s*i\s*==\s*2\s*\)\s*\{[\s\S]*i\+\+\s*;[\s\S]*continue\s*;[\s\S]*\}/.test(c) ||
            /while\s*\([^)]+\)\s*\{\s*i\+\+\s*;[\s\S]*if\s*\(\s*i\s*==\s*2\s*\)\s*continue\s*;/.test(c),
          failHint: 'Put i++; inside { i++; continue; } so i advances from 2 to 3 before jumping back to while!',
        },
        {
          id: 'has-cont',
          label: 'Keeps the continue statement',
          test: (_, c) => /\bcontinue\s*;/.test(c),
          failHint: 'Keep continue; to skip printing 2.',
        },
      ],
    },
    {
      id: 'ch5-lab-2',
      title: 'Fix Off-By-One String Loop',
      prompt: 'This loop crashes with StringIndexOutOfBoundsException at the end of "JAVA". Fix the loop condition!',
      difficulty: 'Easy',
      filename: 'PrintWord.java',
      starterCode: `public class PrintWord {
  public static void main(String[] args) {
    String word = "JAVA";
    for (int i = 0; i <= word.length(); i++) {
      System.out.print(word.charAt(i) + " ");
    }
  }
}`,
      hint: 'String indexes go from 0 to length() - 1. Change <= to <.',
      solution: `public class PrintWord {
  public static void main(String[] args) {
    String word = "JAVA";
    for (int i = 0; i < word.length(); i++) {
      System.out.print(word.charAt(i) + " ");
    }
  }
}`,
      expectedOutput: 'J A V A',
      simulateOutput: (_, c, ok) =>
        ok
          ? 'J A V A'
          : 'JAVA... StringIndexOutOfBoundsException: Index 4 out of bounds for length 4',
      checks: [
        {
          id: 'lt',
          label: 'Uses i < word.length() (strictly less than)',
          test: (_, c) => /i\s*<\s*word\.length\s*\(\s*\)/.test(c),
          failHint: 'Change i <= word.length() to i < word.length().',
        },
      ],
    },
    {
      id: 'ch5-lab-3',
      title: 'Convert while Loop into a for Loop',
      prompt: 'Rewrite the while loop below using a single for loop header that stops when sum >= 10000.',
      difficulty: 'Medium',
      filename: 'WhileToFor.java',
      starterCode: `public class WhileToFor {
  public static void main(String[] args) {
    // Original:
    // int i = 1; int sum = 0;
    // while (sum < 10000) { sum = sum + i; i++; }
    int sum = 0;
    for (/* init; condition; update */) {
      sum = sum + i;
    }
    System.out.println(sum);
  }
}`,
      hint: 'Write: for (int i = 1; sum < 10000; i++)',
      solution: `public class WhileToFor {
  public static void main(String[] args) {
    int sum = 0;
    for (int i = 1; sum < 10000; i++) {
      sum = sum + i;
    }
    System.out.println(sum);
  }
}`,
      expectedOutput: '10011',
      wrongOutput: 'Complete the for (init; condition; update) header.',
      checks: [
        {
          id: 'for-hdr',
          label: 'Uses for (int i = 1; sum < 10000; i++)',
          test: (_, c) => /for\s*\(\s*(?:int\s+)?i\s*=\s*1\s*;\s*sum\s*<\s*10000\s*;\s*(?:i\+\+|\+\+i)\s*\)/.test(c),
          failHint: 'Write: for (int i = 1; sum < 10000; i++)',
        },
        {
          id: 'sum-upd',
          label: 'Adds i to sum inside the loop body',
          test: (_, c) => /sum\s*=\s*sum\s*\+\s*i\s*;|sum\s*\+=\s*i\s*;/.test(c),
          failHint: 'Keep sum = sum + i; (or sum += i;) inside the loop.',
        },
      ],
    },
    {
      id: 'ch5-lab-4',
      title: 'Fix Both Semicolon Bugs (for & do-while)',
      prompt: 'Remove the stray semicolon after for (...) AND add the missing semicolon after while (j <= 5) in the do-while loop.',
      difficulty: 'Easy',
      filename: 'LoopSemis.java',
      starterCode: `public class LoopSemis {
  public static void main(String[] args) {
    for (int i = 1; i <= 3; i++); {
      System.out.println("Hi");
    }
    int j = 1;
    do {
      j++;
    } while (j <= 5)
  }
}`,
      hint: 'Line 3: delete the ; right before {. Line 9: add ; right after (j <= 5).',
      solution: `public class LoopSemis {
  public static void main(String[] args) {
    for (int i = 1; i <= 3; i++) {
      System.out.println("Hi");
    }
    int j = 1;
    do {
      j++;
    } while (j <= 5);
  }
}`,
      expectedOutput: 'Hi\nHi\nHi',
      wrongOutput: 'Check both the for line and the closing while line of do-while.',
      checks: [
        {
          id: 'no-for-semi',
          label: 'No stray semicolon after for (...)',
          test: (_, c) => /for\s*\([^)]+\)\s*\{/.test(c),
          failHint: 'Delete the ; after for (int i = 1; i <= 3; i++).',
        },
        {
          id: 'do-semi',
          label: 'do-while ends with while (j <= 5);',
          test: (_, c) => /while\s*\(\s*j\s*<=\s*5\s*\)\s*;/.test(c),
          failHint: 'Add ; at the end of while (j <= 5);',
        },
      ],
    },
    {
      id: 'ch5-lab-5',
      title: 'Convert while to do-while (Complete Program)',
      examStyle: 'Midterm Style',
      prompt: 'Convert the sentinel while loop (reads integers until 0 and sums them) into a complete Java program using a do-while loop.',
      instructions: [
        'Import java.util.Scanner and declare public class Test with public static void main(String[] args).',
        'Create Scanner input = new Scanner(System.in);, int sum = 0;, and int number;.',
        'Convert while (number != 0) into a do { ... } while (number != 0); loop (note the semicolon!).',
        'Inside the do block, prompt for an integer, read number = input.nextInt();, and add sum += number;.',
      ],
      difficulty: 'Hard',
      filename: 'Test.java',
      starterCode: `import java.util.Scanner;
public class Test {
  public static void main(String[] args) {
    // Write your do-while conversion here

  }
}`,
      hint: 'In do-while, the condition goes at the END (not after "do"!), and it MUST end with a semicolon: do { System.out.println("..."); number = input.nextInt(); sum += number; } while (number != 0);',
      solution: `import java.util.Scanner;
public class Test {
  public static void main(String[] args) {
    Scanner input = new Scanner(System.in);
    int sum = 0;
    int number;
    do {
      System.out.println("Enter an integer (the input ends if it is 0)");
      number = input.nextInt();
      sum += number;
    } while (number != 0);
    System.out.println("The sum is " + sum);
  }
}`,
      expectedOutput: 'Reads integers until 0 is entered and adds them into sum.',
      wrongOutput: 'Check every failed requirement above — remember do { ... } while (number != 0); ends with ;',
      checks: [
        {
          id: 'import-scanner',
          label: '1a. Imports java.util.Scanner;',
          test: (_, c) => /\bimport\s+java\.util\.(?:Scanner|\*)\s*;/.test(c),
          failHint: 'Keep import java.util.Scanner; at the top of the file.',
        },
        {
          id: 'cls-main',
          label: '1b. Declares public class Test and main method',
          test: (_, c) =>
            /\bpublic\s+class\s+Test\b/.test(c) &&
            /\bpublic\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s+\w+\s*\)/.test(c),
          failHint: 'Keep public class Test { public static void main(String[] args) { ... } }',
        },
        {
          id: 'scanner-vars',
          label: '2. Creates Scanner input, int sum = 0;, and declares number',
          test: (_, c) =>
            /Scanner\s+input\s*=\s*new\s+Scanner\s*\(\s*System\.in\s*\)\s*;/.test(c) &&
            /\bint\s+sum\s*=\s*0\s*;/.test(c) &&
            /\bint\s+number\b/.test(c),
          failHint: 'Watch typos ("new" not "ne", "sum" not "um"): Scanner input = new Scanner(System.in); int sum = 0; int number;',
        },
        {
          id: 'dowhile-syntax',
          label: '3. Uses valid do { ... } while (number != 0); (with trailing ;)',
          test: (_, c) =>
            /\bdo\s*\{[\s\S]*\}\s*while\s*\(\s*number\s*!=\s*0\s*\)\s*;/.test(c),
          failHint: 'Do NOT write do (number != 0)! Put the condition at the end with a semicolon: do { ... } while (number != 0);',
        },
        {
          id: 'read-and-sum',
          label: '4. Inside do block: reads input.nextInt() and updates sum',
          test: (_, c) => {
            const match = c.match(/\bdo\s*\{([\s\S]*)\}\s*while\s*\(/);
            if (!match) return false;
            const body = match[1];
            return (
              /number\s*=\s*input\.nextInt\s*\(\s*\)\s*;/.test(body) &&
              /(?:sum\s*\+=\s*number\s*;|sum\s*=\s*sum\s*\+\s*number\s*;)/.test(body)
            );
          },
          failHint: 'Inside the do { } braces, read number = input.nextInt(); (check spelling of input) and add sum += number;',
        },
      ],
    },
  ],
  predictOutputs: [
    {
      id: 'ch5-out-1',
      title: 'Countdown do-while Loop',
      prompt: 'Type the exact output separated by spaces.',
      code: `int i = 5;
do {
  System.out.print(i + " ");
  i--;
} while (i > 2);`,
      expectedOutput: '5 4 3',
      multiline: false,
      explanation: 'Prints 5 (i→4, >2), prints 4 (i→3, >2), prints 3 (i→2, NOT >2 → stops!).',
    },
    {
      id: 'ch5-out-2',
      title: 'Nested for Loops',
      prompt: 'Type all 6 numbers printed (space-separated).',
      code: `for (int i = 1; i <= 3; i++) {
  for (int j = 1; j <= 2; j++) {
    System.out.print((i + j) + " ");
  }
}`,
      expectedOutput: '2 3 3 4 4 5',
      multiline: false,
      explanation: 'i=1: 1+1=2, 1+2=3. i=2: 2+1=3, 2+2=4. i=3: 3+1=4, 3+2=5.',
    },
    {
      id: 'ch5-out-3',
      title: 'Stopping Early with break',
      prompt: 'Type the printed numbers (space-separated).',
      code: `int i = 1;
while (i <= 5) {
  if (i == 4)
    break;
  System.out.print(i + " ");
  i++;
}`,
      expectedOutput: '1 2 3',
      multiline: false,
      explanation: 'When i becomes 4, break exits the entire while loop immediately before printing 4.',
    },
    {
      id: 'ch5-out-4',
      title: 'Skipping Rounds with continue',
      prompt: 'Type the printed numbers (space-separated).',
      code: `for (int i = 1; i <= 6; i++) {
  if (i == 3 || i == 5)
    continue;
  System.out.print(i + " ");
}`,
      expectedOutput: '1 2 4 6',
      multiline: false,
      explanation: 'continue skips printing 3 and 5, then proceeds to the next iteration (i++).',
    },
    {
      id: 'ch5-out-5',
      title: 'TestBreak Sum >= 100',
      prompt: 'What 2 lines are printed?',
      code: `int sum = 0, number = 0;
while (number < 20) {
  number++;
  sum += number;
  if (sum >= 100)
    break;
}
System.out.println("The number is " + number);
System.out.println("The sum is " + sum);`,
      expectedOutput: 'The number is 14\nThe sum is 105',
      altAccepted: ['14\n105'],
      multiline: true,
      explanation: '1 + 2 + ... + 13 = 91 (< 100). Next step adds 14 → sum = 105 (>= 100) → break!',
    },
    {
      id: 'ch5-out-6',
      title: 'do-while Subtracting by 3',
      prompt: 'Type the numbers printed (space-separated).',
      code: `int number = 10;
do {
  System.out.print(number + " ");
  number -= 3;
} while (number > 0);`,
      expectedOutput: '10 7 4 1',
      multiline: false,
      explanation: '10 → 7 → 4 → 1 → -2 (loop stops when number > 0 is false).',
    },
    {
      id: 'ch5-out-7',
      title: 'Midterm Short Answer · Repeating Text',
      prompt: 'What is the output of the following code?',
      code: `for (int i = 1; i <= 3; i++) {
  System.out.print("Java ");
}`,
      expectedOutput: 'Java Java Java',
      multiline: false,
      explanation: 'Because print() stays on the same line and i runs for 1, 2, and 3, "Java " prints three times in a row.',
    },
  ],
  bugHunters: [
    {
      id: 'ch5-bug-1',
      title: 'Missing Semicolon After do-while',
      prompt: 'Click the line with the syntax error.',
      code: `public class Test {
  public static void main(String[] args) {
    int i = 1;
    do {
      System.out.println(i);
      i++;
    } while (i <= 5)
  }
}`,
      bugLine: 7,
      fixCode: '    } while (i <= 5);',
      hint: 'Check the very last line of a do-while statement.',
      explanation: 'Unlike while and for, a do-while loop MUST end with a semicolon (;).',
    },
    {
      id: 'ch5-bug-2',
      title: 'Stray Semicolon After for',
      prompt: 'Click the line that makes the loop body empty.',
      code: `public class Test {
  public static void main(String[] args) {
    for (int i = 1; i <= 5; i++);
    {
      System.out.println("Hello");
    }
  }
}`,
      bugLine: 3,
      fixCode: '    for (int i = 1; i <= 5; i++)',
      hint: 'Look closely at the end of the for header.',
      explanation: 'The semicolon ends the for loop immediately with an empty body, so "Hello" prints only ONCE!',
    },
    {
      id: 'ch5-bug-3',
      title: 'Wrong Counter Updated in Inner Loop',
      prompt: 'Click the nested loop line that causes an infinite loop.',
      code: `public class Test {
  public static void main(String[] args) {
    for (int i = 1; i <= 3; i++) {
      for (int j = 1; j <= 3; i++) {
        System.out.print(j + " ");
      }
    }
  }
}`,
      bugLine: 4,
      fixCode: '      for (int j = 1; j <= 3; j++) {',
      hint: 'Which variable should the inner j loop increment?',
      explanation: 'Line 4 increments i++ instead of j++, so j stays 1 forever!',
    },
    {
      id: 'ch5-bug-4',
      title: 'continue Skips Increment',
      prompt: 'Click the line that prevents i++ from running when i is 2.',
      code: `public class Test {
  public static void main(String[] args) {
    int i = 0;
    while (i < 5) {
      if (i == 2)
        continue;
      System.out.println(i);
      i++;
    }
  }
}`,
      bugLine: 6,
      fixCode: '      { i++; continue; }',
      hint: 'Trace what happens on the iteration where i equals 2.',
      explanation: 'continue jumps straight back to while (i < 5), skipping i++ at line 8 — infinite loop!',
    },
    {
      id: 'ch5-bug-5',
      title: 'Off-by-One <= length()',
      prompt: 'Click the line that causes StringIndexOutOfBoundsException.',
      code: `public class Test {
  public static void main(String[] args) {
    String word = "JAVA";
    for (int i = 0; i <= word.length(); i++) {
      System.out.print(word.charAt(i));
    }
  }
}`,
      bugLine: 4,
      fixCode: '    for (int i = 0; i < word.length(); i++) {',
      hint: 'Valid indexes for a 4-letter string are 0, 1, 2, 3.',
      explanation: 'i <= word.length() allows i = 4, which is past the last character of "JAVA". Use i < word.length().',
    },
    {
      id: 'ch5-bug-6',
      title: 'Variable Out of Scope',
      prompt: 'Click the line that fails to compile after the for loop.',
      code: `public class Test {
  public static void main(String[] args) {
    int sum = 0;
    for (int i = 1; i < 10; i++) {
      sum += i;
    }
    System.out.println("Sum = " + i);
  }
}`,
      bugLine: 7,
      fixCode: '    System.out.println("Sum = " + sum);',
      hint: 'Where was i declared?',
      explanation: 'i was declared inside the for loop header, so it does not exist after the closing brace }.',
    },
  ],
  quickChecks: [
    {
      id: 'ch5-qc-1',
      question: 'Which statement about while and do-while loops is CORRECT?',
      options: [
        'A while loop always executes at least once',
        'A do-while loop may execute zero times',
        'A while loop checks the condition before the body',
        'Both loops always execute at least once',
      ],
      correctIndex: 2,
      explanation: 'while is pre-test (checks condition first → 0+ runs); do-while is post-test (runs body first → 1+ runs).',
    },
    {
      id: 'ch5-qc-2',
      question: 'What does continue do inside a loop?',
      options: [
        'Exits the entire loop immediately',
        'Skips the current iteration and continues with the next iteration',
        'Restarts the program from main()',
        'Causes a compile error',
      ],
      correctIndex: 1,
      explanation: 'continue skips only the remaining lines of the current round; break exits the loop completely.',
    },
    {
      id: 'ch5-qc-3',
      question: 'How many times is "Hello" printed by outer i = 1..3 and inner j = 1..4?',
      options: ['3', '4', '7', '12'],
      correctIndex: 3,
      explanation: 'Outer runs 3 times × inner runs 4 times = 12 prints.',
    },
    {
      id: 'ch5-qc-4',
      question: 'What is wrong with: int i = 1; while (i <= 10) { System.out.println(i); }?',
      options: [
        'i should start at 0',
        'The condition is invalid',
        'i is never updated, causing an infinite loop',
        'println cannot be used inside a while loop',
      ],
      correctIndex: 2,
      explanation: 'Because i stays 1 forever, i <= 10 never becomes false.',
    },
    {
      id: 'ch5-qc-5',
      question: 'How many times does println execute in: for (i = 0; i < 10; i++) for (j = 0; j < i; j++)?',
      options: ['10', '45', '55', '100'],
      correctIndex: 1,
      explanation: 'Inner loop executes 0 + 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 45 times.',
    },
    {
      id: 'ch5-qc-6',
      tag: 'Loop Count',
      midtermStyle: true,
      question: 'How many times does the following Java loop execute? Assume that n is a positive integer greater than 3.',
      code: `int count = 3;
while (count < n) {
  count++;
}`,
      options: ['n + 3 times', 'n - 2 times', 'n times', 'n - 3 times'],
      correctIndex: 3,
      explanation: 'Test with n = 5: count runs for 3 and 4 (2 times = 5 - 3). So it executes exactly n - 3 times.',
    },
    {
      id: 'ch5-qc-7',
      tag: 'Output Trace',
      midtermStyle: true,
      question: 'What value is printed by the following loop?',
      code: `int result = 1;
for (int i = 1; i <= 4; i++)
  result *= i;
System.out.println(result);`,
      options: ['24', '16', '10', '4'],
      correctIndex: 0,
      explanation: 'This computes 4! (factorial): 1 × 1 = 1, × 2 = 2, × 3 = 6, × 4 = 24.',
    },
    {
      id: 'ch5-qc-8',
      tag: 'Loop Count',
      midtermStyle: true,
      question: 'How many times does this loop execute for a positive integer n?',
      code: `for (int i = 0; i <= n; i++) {
  // loop body
}`,
      options: ['n - 1 times', 'n times', 'n + 1 times', 'n + 2 times'],
      correctIndex: 2,
      explanation: 'i runs from 0 up through n inclusive (0, 1, 2, ..., n), which is n + 1 iterations.',
    },
    {
      id: 'ch5-qc-9',
      tag: 'True / False',
      midtermStyle: true,
      question: 'A do-while loop may execute its body zero times if the condition is initially false.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! A do-while loop is post-test: it executes its body FIRST, then checks the condition, so it ALWAYS runs at least once.',
    },
  ],
};
