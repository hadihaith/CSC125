export const ch4 = {
  id: 'ch4',
  number: 4,
  shortTitle: 'Math, Chars & Strings',
  title: 'Math Functions, Characters & Strings',
  subtitle: 'Working with radians, Unicode chars, Character helpers, String indexing, slicing, and comparisons.',
  accent: '#f59e0b',
  estimatedMinutes: 25,
  sections: [
    {
      id: 'ch4-s1',
      title: '1. Math Class Essentials (Watch Out for Radians!)',
      summary: 'Java’s Math methods live in java.lang — no import needed.',
      bullets: [
        'Math.pow(2, 3) → 8.0 and Math.sqrt(25) → 5.0 (both return double).',
        'Math.sin(), Math.cos(), Math.acos() expect RADIANS — NOT degrees!',
        'Always convert degrees first: Math.sin(Math.toRadians(90)) → 1.0.',
      ],
      trap: {
        title: 'Math.sin(90) Is NOT 1.0!',
        body: '90 is treated as 90 radians (≈ 0.894). Wrap degrees in Math.toRadians(90) first!',
      },
    },
    {
      id: 'ch4-s2',
      title: '2. char, Unicode, Escapes & Character Class',
      summary: 'A char holds ONE character in single quotes (\'A\') and stores its numeric Unicode code behind the scenes.',
      table: {
        headers: ['Category / Escape', 'Meaning / Unicode Value', 'Example'],
        rows: [
          ['Digits \'0\'–\'9\'', 'Unicode 48–57', '(int)\'1\' → 49'],
          ['Uppercase \'A\'–\'Z\'', 'Unicode 65–90', '(char)65 → \'A\''],
          ['Lowercase \'a\'–\'z\'', 'Unicode 97–122', '\'a\' < \'A\' is FALSE (97 > 65)!'],
          ['\\n  \\t  \\\\  \\"', 'Newline, Tab, Backslash, Quote', '"He said \\"Hi\\""'],
        ],
      },
      bullets: [
        'Helper methods (no import): Character.isDigit(ch), isLetter(ch), isLowerCase(ch), isUpperCase(ch), toLowerCase(ch), toUpperCase(ch).',
        'Random lowercase letter: (char)(\'a\' + Math.random() * 26).',
        'Casting double to char drops decimals first: (char)65.25 → \'A\'.',
      ],
    },
    {
      id: 'ch4-s3',
      title: '3. String Objects, Indexing & Scanner Reading',
      summary: 'Unlike primitives (int, char), String is a reference type (an object) — so you call methods on it with dot notation.',
      bullets: [
        'Indexes start at 0 and end at length() - 1. Spaces count toward length()!',
        '"Welcome to Java".length() → 15, charAt(0) → \'W\', charAt(15) → StringIndexOutOfBoundsException!',
        'toLowerCase(), toUpperCase(), trim() (removes start/end whitespace ONLY, NOT middle spaces).',
        'input.next() reads ONE word (stops at space); input.nextLine() reads the WHOLE line.',
        'To read a single char: char ch = input.next().charAt(0); (there is NO nextChar()!).',
      ],
    },
    {
      id: 'ch4-s4',
      title: '4. Comparing, Slicing, Searching & Parsing',
      summary: 'The 4 String skills tested most often on CSC 125 exams.',
      table: {
        headers: ['Operation', 'Use This', 'Watch Out For'],
        rows: [
          ['Content Equality', 's1.equals(s2)', '== checks memory reference, NOT text!'],
          ['Alphabetical Order', 's1.compareTo(s2)', '< 0 before, 0 equal, > 0 after (Unicode order)'],
          ['Slice Substring', 's.substring(start, end)', 'end index is NOT included!'],
          ['Find Position', 'indexOf() / lastIndexOf()', 'Returns -1 when not found (case-sensitive)'],
          ['Parse Numbers', 'Integer.parseInt("123")', 'Double.parseDouble("12.3") — invalid throws NumberFormatException'],
        ],
      },
      codeExample: {
        filename: 'SplitName.java',
        code: `String s = "Kim Jones";
int space = s.indexOf(' ');          // 3
String first = s.substring(0, space); // "Kim" (0, 1, 2)
String last = s.substring(space + 1); // "Jones"`,
      },
    },
  ],
  codeLabs: [
    {
      id: 'ch4-lab-1',
      title: 'Read a Single Character Safely',
      prompt: 'Scanner has NO nextChar() method and input.next() returns a String. Fix line 6 so it stores the first character in char letter.',
      difficulty: 'Easy',
      filename: 'ReadChar.java',
      starterCode: `import java.util.Scanner;
public class ReadChar {
  public static void main(String[] args) {
    Scanner input = new Scanner(System.in);
    System.out.print("Enter a letter: ");
    char letter = input.next();
    System.out.println(letter);
  }
}`,
      hint: 'Chain .charAt(0) onto input.next(): input.next().charAt(0);',
      solution: `import java.util.Scanner;
public class ReadChar {
  public static void main(String[] args) {
    Scanner input = new Scanner(System.in);
    System.out.print("Enter a letter: ");
    char letter = input.next().charAt(0);
    System.out.println(letter);
  }
}`,
      expectedOutput: 'Reads the first character into char letter without compile errors.',
      wrongOutput: 'Compile error: incompatible types — String cannot be converted to char.',
      checks: [
        {
          id: 'charAt0',
          label: 'Reads char using input.next().charAt(0)',
          test: (_, c) => /char\s+letter\s*=\s*input\.next\s*\(\s*\)\s*\.charAt\s*\(\s*0\s*\)\s*;/.test(c),
          failHint: 'Change line 6 to: char letter = input.next().charAt(0);',
        },
      ],
    },
    {
      id: 'ch4-lab-2',
      title: 'Convert Degrees to Radians for Math.sin',
      prompt: 'Fix the angle bug so Math.sin computes sin(90°) = 1.0 instead of sin(90 radians).',
      difficulty: 'Easy',
      filename: 'TrigDegrees.java',
      starterCode: `public class TrigDegrees {
  public static void main(String[] args) {
    double angle = 90;
    double result = Math.sin(angle);
    System.out.println(result);
  }
}`,
      hint: 'Wrap angle in Math.toRadians(angle).',
      solution: `public class TrigDegrees {
  public static void main(String[] args) {
    double angle = 90;
    double result = Math.sin(Math.toRadians(angle));
    System.out.println(result);
  }
}`,
      expectedOutput: '1.0',
      simulateOutput: (_, c, ok) =>
        ok ? '1.0' : '0.8939966636005579  <-- WRONG! 90 was treated as radians.',
      checks: [
        {
          id: 'rad',
          label: 'Uses Math.toRadians(angle) inside Math.sin(...)',
          test: (_, c) => /Math\.sin\s*\(\s*Math\.toRadians\s*\(\s*(?:angle|90)\s*\)\s*\)/.test(c),
          failHint: 'Replace Math.sin(angle) with Math.sin(Math.toRadians(angle)).',
        },
      ],
    },
    {
      id: 'ch4-lab-3',
      title: 'Extract First & Last Name',
      prompt: 'Use indexOf(\' \') and substring() to split s = "Kim Jones" into firstName ("Kim") and lastName ("Jones").',
      difficulty: 'Medium',
      filename: 'SplitFullName.java',
      starterCode: `public class SplitFullName {
  public static void main(String[] args) {
    String s = "Kim Jones";
    int spaceIndex = s.indexOf(' ');
    String firstName = "";
    String lastName = "";
    System.out.println(firstName + " | " + lastName);
  }
}`,
      hint: 'firstName is s.substring(0, spaceIndex) and lastName is s.substring(spaceIndex + 1).',
      solution: `public class SplitFullName {
  public static void main(String[] args) {
    String s = "Kim Jones";
    int spaceIndex = s.indexOf(' ');
    String firstName = s.substring(0, spaceIndex);
    String lastName = s.substring(spaceIndex + 1);
    System.out.println(firstName + " | " + lastName);
  }
}`,
      expectedOutput: 'Kim | Jones',
      wrongOutput: 'Use substring(0, spaceIndex) and substring(spaceIndex + 1).',
      checks: [
        {
          id: 'first',
          label: 'firstName = s.substring(0, spaceIndex);',
          test: (_, c) => /firstName\s*=\s*s\.substring\s*\(\s*0\s*,\s*spaceIndex\s*\)\s*;/.test(c),
          failHint: 'Set firstName = s.substring(0, spaceIndex);',
        },
        {
          id: 'last',
          label: 'lastName = s.substring(spaceIndex + 1);',
          test: (_, c) => /lastName\s*=\s*s\.substring\s*\(\s*spaceIndex\s*\+\s*1\s*\)\s*;/.test(c),
          failHint: 'Set lastName = s.substring(spaceIndex + 1); (skip the space!).',
        },
      ],
    },
    {
      id: 'ch4-lab-4',
      title: 'Replace "Java" with "HTML" via substring',
      prompt: 'Update message from "Welcome to Java" to "Welcome to HTML" using substring(0, 11) + "HTML".',
      difficulty: 'Easy',
      filename: 'ReplaceTail.java',
      starterCode: `public class ReplaceTail {
  public static void main(String[] args) {
    String message = "Welcome to Java";
    // Update message using substring(0, 11) + "HTML"

    System.out.println(message);
  }
}`,
      hint: 'Write: message = message.substring(0, 11) + "HTML";',
      solution: `public class ReplaceTail {
  public static void main(String[] args) {
    String message = "Welcome to Java";
    message = message.substring(0, 11) + "HTML";
    System.out.println(message);
  }
}`,
      expectedOutput: 'Welcome to HTML',
      wrongOutput: 'Use message.substring(0, 11) + "HTML" and assign back to message.',
      checks: [
        {
          id: 'sub',
          label: 'Calls message.substring(0, 11) + "HTML"',
          test: (_, c) => /message\s*=\s*message\.substring\s*\(\s*0\s*,\s*11\s*\)\s*\+\s*"HTML"\s*;/.test(c),
          failHint: 'Write: message = message.substring(0, 11) + "HTML";',
        },
      ],
    },
    {
      id: 'ch4-lab-5',
      title: 'CheckCharacter (Full Midterm Program)',
      examStyle: 'Midterm Style',
      prompt: 'Write a complete Java program according to the numbered instructions below.',
      instructions: [
        'Name your class CheckCharacter.',
        'Include the main method.',
        "Declare and initialize a character variable ch with the value 'A'.",
        'Use Character.isLetter() to check whether the character is a letter.',
        'If it is a letter, use Character.toUpperCase() to convert it to uppercase.',
        'Check whether it is a vowel (A, E, I, O, U). Display Vowel if it is a vowel; otherwise, display Consonant.',
        'If it is not a letter, display Invalid input.',
      ],
      difficulty: 'Hard',
      filename: 'CheckCharacter.java',
      starterCode: `// Write the complete CheckCharacter class below
`,
      hint: "Careful with spelling: public (not pubic), String[] args (capital S), char ch = 'A'; (single quotes!), Character.isLetter(ch), Character.toUpperCase(ch), and System.out.println(\"...\");",
      solution: `public class CheckCharacter {
  public static void main(String[] args) {
    char ch = 'A';
    if (Character.isLetter(ch)) {
      ch = Character.toUpperCase(ch);
      if (ch == 'A' || ch == 'E' || ch == 'I' || ch == 'O' || ch == 'U') {
        System.out.println("Vowel");
      } else {
        System.out.println("Consonant");
      }
    } else {
      System.out.println("Invalid input");
    }
  }
}`,
      expectedOutput: 'Vowel',
      wrongOutput: 'Check every failed step in the rubric above — watch spelling, quotes, and capitalization.',
      checks: [
        {
          id: 'cls',
          label: '1. Declares public class CheckCharacter',
          test: (_, c) => /\bpublic\s+class\s+CheckCharacter\b/.test(c),
          failHint: 'Watch spelling & capitalization (not "pubic" or "Checkcharacter"): public class CheckCharacter',
        },
        {
          id: 'main',
          label: '2. Includes public static void main(String[] args)',
          test: (_, c) => /\bpublic\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s+\w+\s*\)/.test(c),
          failHint: 'Check spelling & capitalization: public static void main(String[] args) (capital S in String!)',
        },
        {
          id: 'char-init',
          label: "3. Declares char ch = 'A';",
          test: (_, c) => /\bchar\s+ch\s*=\s*'A'\s*;/.test(c),
          failHint: "Use single quotes for a char literal: char ch = 'A';",
        },
        {
          id: 'is-letter',
          label: '4. Checks Character.isLetter(ch)',
          test: (_, c) => /\bif\s*\(\s*Character\.isLetter\s*\(\s*ch\s*\)\s*\)/.test(c),
          failHint: 'Watch spelling: if (Character.isLetter(ch)) — not "Charcacter" or "iLeter"!',
        },
        {
          id: 'to-upper',
          label: '5. Calls Character.toUpperCase(ch)',
          test: (_, c) => /Character\.toUpperCase\s*\(\s*ch\s*\)/.test(c),
          failHint: 'Convert to uppercase using: ch = Character.toUpperCase(ch);',
        },
        {
          id: 'vowel-check',
          label: '6. Checks vowels A, E, I, O, U and prints "Vowel" / "Consonant"',
          test: (_, c) =>
            /ch\s*==\s*'A'/.test(c) &&
            /ch\s*==\s*'E'/.test(c) &&
            /ch\s*==\s*'I'/.test(c) &&
            /ch\s*==\s*'O'/.test(c) &&
            /ch\s*==\s*'U'/.test(c) &&
            /System\.out\.println\s*\(\s*"Vowel"\s*\)\s*;/.test(c) &&
            /System\.out\.println\s*\(\s*"Consonant"\s*\)\s*;/.test(c),
          failHint: 'Compare each vowel with == and ||, then use System.out.println("Vowel"); and System.out.println("Consonant");',
        },
        {
          id: 'invalid',
          label: '7. Prints "Invalid input" in the else branch',
          test: (_, c) => /\belse\b[\s\S]*System\.out\.println\s*\(\s*"Invalid input"\s*\)\s*;/.test(c),
          failHint: 'In the outer else branch, write: System.out.println("Invalid input");',
        },
      ],
    },
  ],
  predictOutputs: [
    {
      id: 'ch4-out-1',
      title: 'String vs char Addition Trap (Classic!)',
      prompt: 'Hint: \'1\' has Unicode value 49. Type all 5 printed lines!',
      code: `System.out.println("1" + 1);
System.out.println('1' + 1);
System.out.println("1" + 1 + 1);
System.out.println("1" + (1 + 1));
System.out.println('1' + 1 + 1);`,
      expectedOutput: '11\n50\n111\n12\n51',
      multiline: true,
      explanation: '"1" + 1 concatenates → "11". \'1\' + 1 adds ints (49 + 1) → 50. "1" + 1 + 1 goes left-to-right → "111". "1" + (1 + 1) → "12". \'1\' + 1 + 1 → 49 + 1 + 1 = 51.',
    },
    {
      id: 'ch4-out-2',
      title: 'char Increment & Subtraction',
      prompt: 'Type the 3 printed lines (one per line).',
      code: `char x = 'a';
char y = 'c';
System.out.println(++x);
System.out.println(y++);
System.out.println(x - y);`,
      expectedOutput: 'b\nc\n-2',
      multiline: true,
      explanation: '++x moves \'a\'→\'b\' and prints b. y++ prints c then moves y to \'d\'. Then \'b\' (98) - \'d\' (100) = -2!',
    },
    {
      id: 'ch4-out-3',
      title: 'String length() and charAt()',
      prompt: 'Type the 3 printed lines.',
      code: `String s = "Programming";
System.out.println(s.length());
System.out.println(s.charAt(0));
System.out.println(s.charAt(3));`,
      expectedOutput: '11\nP\ng',
      multiline: true,
      explanation: '"Programming" has 11 letters. Index 0 is P, 1 is r, 2 is o, 3 is g.',
    },
    {
      id: 'ch4-out-4',
      title: 'equals() vs compareTo() Case Sensitivity',
      prompt: 'Type the 2 boolean values printed (one per line).',
      code: `String s1 = "Java";
String s2 = "java";
System.out.println(s1.equals(s2));
System.out.println(s1.compareTo(s2) < 0);`,
      expectedOutput: 'false\ntrue',
      multiline: true,
      explanation: 'equals is case-sensitive → false. \'J\' (74) < \'j\' (106) in Unicode, so compareTo is negative → true.',
    },
    {
      id: 'ch4-out-5',
      title: 'indexOf & lastIndexOf',
      prompt: 'Type the 3 integers returned (one per line).',
      code: `String s = "Welcome to Java";
System.out.println(s.indexOf('o', 5));
System.out.println(s.lastIndexOf('o', 5));
System.out.println(s.indexOf('j'));`,
      expectedOutput: '9\n4\n-1',
      multiline: true,
      explanation: 'Searching forward from index 5 finds \'o\' in "to" at index 9. Searching backward from 5 finds \'o\' in "Welcome" at index 4. Lowercase \'j\' is missing → -1.',
    },
  ],
  bugHunters: [
    {
      id: 'ch4-bug-1',
      title: 'Reading a char Wrong',
      prompt: 'Click the line with the incompatible types error.',
      code: `import java.util.Scanner;
public class Test {
  public static void main(String[] args) {
    Scanner input = new Scanner(System.in);
    System.out.print("Enter a letter: ");
    char letter = input.next();
    System.out.println(letter);
  }
}`,
      bugLine: 6,
      fixCode: '    char letter = input.next().charAt(0);',
      hint: 'What type does input.next() return?',
      explanation: 'input.next() returns a String, not a char. Append .charAt(0) to extract the first character.',
    },
    {
      id: 'ch4-bug-2',
      title: 'Index Out of Bounds',
      prompt: 'Click the line that crashes at runtime.',
      code: `public class Test {
  public static void main(String[] args) {
    String word = "Hello";
    System.out.println(word.charAt(5));
  }
}`,
      bugLine: 4,
      fixCode: '    System.out.println(word.charAt(4)); // Last index is length() - 1',
      hint: 'Count the valid indexes of "Hello" starting from 0!',
      explanation: '"Hello" has length 5, so valid indexes are 0, 1, 2, 3, 4. charAt(5) throws StringIndexOutOfBoundsException.',
    },
    {
      id: 'ch4-bug-3',
      title: 'Assignment = Instead of == with compareTo',
      prompt: 'Click the broken if condition.',
      code: `public class Test {
  public static void main(String[] args) {
    String c1 = "Germany";
    String c2 = "France";
    if (c1.compareTo(c2) = 0)
      System.out.println("Equal");
  }
}`,
      bugLine: 5,
      fixCode: '    if (c1.compareTo(c2) == 0)',
      hint: 'Check the equality operator after compareTo(c2).',
      explanation: 'Use == to check if compareTo returned 0, never single =.',
    },
    {
      id: 'ch4-bug-4',
      title: 'Calling .equals() on a Primitive char',
      prompt: 'Click the illegal method call line.',
      code: `public class Test {
  public static void main(String[] args) {
    char letter = 'A';
    if (letter.equals('A'))
      System.out.println("The letter is A.");
  }
}`,
      bugLine: 4,
      fixCode: "    if (letter == 'A')",
      hint: 'Is char a primitive or an object?',
      explanation: 'char is a primitive type — it has no methods! Compare chars with == instead of .equals().',
    },
    {
      id: 'ch4-bug-5',
      title: 'Comparing Strings with == Instead of .equals()',
      prompt: 'Click the line that compares references instead of contents.',
      code: `public class Test {
  public static void main(String[] args) {
    String s1 = "Java";
    String s2 = new String("Java");
    if (s1 == s2)
      System.out.println("Equal");
  }
}`,
      bugLine: 5,
      fixCode: '    if (s1.equals(s2))',
      hint: 'Remember: == compares object references, NOT string text.',
      explanation: 's1 == s2 evaluates to false here because they are different objects! Always use s1.equals(s2) for String contents.',
    },
  ],
  quickChecks: [
    {
      id: 'ch4-qc-1',
      question: 'What is the output of System.out.println(Math.pow(2, 3));?',
      options: ['6.0', '8.0', '9.0', '8'],
      correctIndex: 1,
      explanation: 'Math.pow returns a double, so 2^3 prints as 8.0.',
    },
    {
      id: 'ch4-qc-2',
      question: 'What is the output of char ch = \'A\'; System.out.println((int) ch);?',
      options: ['1', '64', '65', '97'],
      correctIndex: 2,
      explanation: '\'A\' has Unicode value 65 (\'a\' is 97).',
    },
    {
      id: 'ch4-qc-3',
      question: 'What does "Computer".charAt(2) return?',
      options: ['\'C\'', '\'o\'', '\'m\'', '\'p\''],
      correctIndex: 2,
      explanation: 'Index 0 = C, 1 = o, 2 = m.',
    },
    {
      id: 'ch4-qc-4',
      question: 'What does "Apple".compareTo("Banana") return?',
      options: ['A positive value', '0', 'A negative value', 'true'],
      correctIndex: 2,
      explanation: '\'A\' (65) comes before \'B\' (66), so compareTo returns a negative integer (-1).',
    },
    {
      id: 'ch4-qc-5',
      question: 'What is the output of "Programming".indexOf("gram")?',
      options: ['2', '3', '4', '5'],
      correctIndex: 1,
      explanation: 'P(0) r(1) o(2) g(3) — "gram" begins at index 3.',
    },
    {
      id: 'ch4-qc-6',
      tag: 'True / False',
      midtermStyle: true,
      question: 'The equals() method returns true when two Strings have the same contents.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! Always use equals() to compare String text contents; == only checks if two variables point to the same object in memory.',
    },
    {
      id: 'ch4-qc-7',
      tag: 'Fill in the Blank',
      midtermStyle: true,
      question: 'Which method should replace the blank to check whether ch is a letter?',
      code: `char ch = 'a';
if (Character._______(ch))
  System.out.println("Letter");`,
      options: ['isLetter', 'toUpperCase', 'charAt', 'equals'],
      correctIndex: 0,
      explanation: 'Character.isLetter(ch) returns true if ch is a letter (uppercase or lowercase) and false otherwise.',
    },
  ],
};
