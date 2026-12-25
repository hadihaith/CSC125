export const ch10 = {
  id: 'ch10',
  number: 10,
  shortTitle: 'OO Thinking',
  title: 'Object-Oriented Thinking',
  subtitle: 'Class abstraction, encapsulation, UML relationships (association, aggregation, composition), wrapper classes, autoboxing, immutable Strings, interning, and regex.',
  accent: '#eab308',
  estimatedMinutes: 30,
  sections: [
    {
      id: 'ch10-s1',
      title: '1. Class Abstraction, Encapsulation & Procedural vs. OOP',
      summary: 'Class abstraction separates WHAT a class does (its public UML contract) from HOW it works inside (encapsulation — hidden private fields and implementation details).',
      table: {
        headers: ['Aspect', 'Procedural Programming', 'Object-Oriented Programming (OOP)'],
        rows: [
          ['Primary unit', 'Functions / methods', 'Objects (data + methods bundled together)'],
          ['Data vs. behavior', 'Separate — data passed into methods', 'Combined inside a class blueprint'],
          ['Abstraction & hiding', 'Low — callers see data layout', 'High — private fields + public contract (ADT)'],
          ['Reusability', 'Copy/adapt functions', 'Instantiate & extend classes cleanly'],
        ],
      },
      codeExample: {
        filename: 'UseBMIClass.java',
        code: `public class BMI {
  private String name;     // Hidden implementation details
  private double weight;   // in pounds
  private double height;   // in inches

  public double getBMI() {
    double bmi = weight * 0.45359237 /
      ((height * 0.0254) * (height * 0.0254));
    return Math.round(bmi * 100) / 100.0;
  }
}
// Caller only sees the contract: bmi.getBMI()`,
      },
      tip: {
        title: 'Abstract Data Type (ADT)',
        body: 'A class whose internal representation is hidden behind private fields and public methods is called an ADT — users interact with its UML signature without needing to know how formulas or storage work.',
      },
    },
    {
      id: 'ch10-s2',
      title: '2. Class Relationships: Association, Aggregation & Composition',
      summary: 'Real programs connect multiple classes. UML draws three levels of "has-a" relationships using lines, multiplicities, and hollow vs. filled diamonds.',
      table: {
        headers: ['Relationship', 'UML Symbol', 'Ownership / Lifetime', 'Slide Example'],
        rows: [
          ['Association', 'Solid line (—)', 'General link between independent classes with multiplicities (*, 5..60, 0..3, 1)', 'Student * — 5..60 Course'],
          ['Aggregation', 'Hollow diamond (◇)', 'Weak "has-a": part can exist independently without the whole', 'Student ◇— Address · Person ◇— Supervisor'],
          ['Composition', 'Filled diamond (◆)', 'Strong, exclusive "has-a": part dies when the whole is destroyed', 'Student ◆— Name · House ◆— Room'],
        ],
      },
      bullets: [
        'Multiplicity examples: * means 0 or more, 1 means exactly one, 0..3 means up to 3, and 5..60 means between 5 and 60.',
        'Role names label each end of an association (e.g., takes, teaches, supervisor).',
        'Self-association links a class to itself: a Person can have a Supervisor (Person supervisor) or an array of supervisors (Person[] supervisors).',
      ],
      trap: {
        title: 'Diamond Always Touches the WHOLE (Owner), Not the Part!',
        body: 'In Student ◆— Name, the filled diamond sits next to Student because Student exclusively owns Name. In Student ◇— Address, the hollow diamond sits next to Student because Address can still exist if the Student leaves.',
      },
    },
    {
      id: 'ch10-s3',
      title: '3. Wrapper Classes, Number Bases & Autoboxing',
      summary: 'Primitive types (int, double, boolean, char) are not objects. Java provides 8 immutable wrapper classes so primitives can be treated as objects.',
      bullets: [
        'The 8 wrapper classes: Boolean, Character, Byte, Short, Integer, Long, Float, Double (all immutable, NO no-arg constructors).',
        'Create with valueOf(): Integer.valueOf(25), Double.valueOf("12.3"). Unwrap with intValue(), doubleValue(), byteValue().',
        'Compare with compareTo(): returns 1 (greater), 0 (equal), or -1 (less). Example: Double.valueOf(12.3).compareTo(Double.valueOf(12.51)) returns -1.',
        'Parse strings in any radix using Integer.parseInt(str, radix) for base 2 (binary), 8 (octal), 10 (decimal), or 16 (hexadecimal).',
        'Autoboxing automatically wraps primitive → object (Integer b = 15;). Unboxing automatically converts object → primitive (int sum = a + b;).',
      ],
      codeExample: {
        filename: 'WrapperDemo.java',
        code: `Integer a = Integer.valueOf(25);
Integer b = 15;                  // Autoboxing: int -> Integer
int sum = a + b;                 // Unboxing: Integer -> int (40)
int bin = Integer.parseInt("11", 2);  // 3
int oct = Integer.parseInt("12", 8);  // 10
int hex = Integer.parseInt("1A", 16); // 26`,
      },
      trap: {
        title: 'Double x = 3; Is a Compile Error!',
        body: '3 is an int literal. Java refuses to widen int → double AND autobox double → Double in one step. Always write Double x = 3.0; (or 3d). Also remember: new Integer() fails because wrapper classes have no no-arg constructor.',
      },
    },
    {
      id: 'ch10-s4',
      title: '4. Immutable Strings, Interning, Replacing, Splitting & Regex',
      summary: 'Strings in Java are immutable objects. Reassigning s = "HTML" only moves the reference to a new object — the old "Java" object is never modified.',
      bullets: [
        'String Interning: string literals share the same pooled object (s1 = "Welcome"; s3 = "Welcome"; → s1 == s3 is true).',
        'new String("Welcome") always allocates a brand-new object on the heap (s1 == s2 is false, even though s1.equals(s2) is true).',
        'Replacing & splitting never mutate the original String — they return new Strings or String[] arrays: replace(), replaceFirst(), replaceAll(), split().',
        'Common Regex patterns: . (any char), * (0 or more), .* (any sequence), \\\\d{3} (exactly 3 digits), [0-9]+ (one+ digits), [a-z]+ (lowercase word), [$+#] (any listed symbol), [.,:;?] (punctuation).',
        'Convert primitives or char arrays back to String using String.valueOf(200) or String.valueOf(charArray).',
      ],
      codeExample: {
        filename: 'StringRegex.java',
        code: `String s1 = "Welcome to Java";
String s2 = new String("Welcome to Java");
String s3 = "Welcome to Java";
System.out.println(s1 == s2);      // false (different objects)
System.out.println(s1 == s3);      // true  (interned literal)
System.out.println(s1.equals(s2)); // true  (same characters)

"440-02-4534".matches("\\\\d{3}-\\\\d{2}-\\\\d{4}"); // true
"a+b$#c".replaceAll("[$+#]", "NNN");         // "aNNNbNNNNNNc"`,
      },
    },
  ],
  codeLabs: [
    {
      id: 'ch10-lab-1',
      title: 'Fix Wrapper Conversion & Autoboxing',
      prompt: 'Fix Double x = 3; so it compiles, parse "120" into int n using Integer.parseInt, and convert 200 to String s using String.valueOf.',
      difficulty: 'Easy',
      filename: 'WrapperFix.java',
      starterCode: `public class WrapperFix {
  public static void main(String[] args) {
    Double x = 3;
    int n = 0;       // Parse "120"
    String s = "";   // Convert 200 to String
    System.out.println(x + " " + n + " " + s);
  }
}`,
      hint: 'Change 3 to 3.0, use Integer.parseInt("120"), and use String.valueOf(200).',
      solution: `public class WrapperFix {
  public static void main(String[] args) {
    Double x = 3.0;
    int n = Integer.parseInt("120");
    String s = String.valueOf(200);
    System.out.println(x + " " + n + " " + s);
  }
}`,
      expectedOutput: '3.0 120 200',
      wrongOutput: 'Fix Double x = 3.0;, Integer.parseInt("120"), and String.valueOf(200).',
      checks: [
        {
          id: 'dbl',
          label: 'Assigns a double literal (3.0) to Double x',
          test: (_, c) => /Double\s+x\s*=\s*3\.0\s*;/.test(c) || /Double\s+x\s*=\s*3d\s*;/.test(c) || /Double\s+x\s*=\s*Double\.valueOf\s*\(\s*3(\.0)?\s*\)\s*;/.test(c),
          failHint: 'Change Double x = 3; to Double x = 3.0; because Java cannot widen int and autobox to Double in one step.',
        },
        {
          id: 'parse',
          label: 'Uses Integer.parseInt("120")',
          test: (_, c) => /Integer\.parseInt\s*\(\s*"120"\s*\)/.test(c),
          failHint: 'Write int n = Integer.parseInt("120");',
        },
        {
          id: 'valof',
          label: 'Uses String.valueOf(200)',
          test: (_, c) => /String\.valueOf\s*\(\s*200\s*\)/.test(c),
          failHint: 'Write String s = String.valueOf(200);',
        },
      ],
    },
    {
      id: 'ch10-lab-2',
      title: 'Split & Loop Over Languages (Slide 88)',
      prompt: 'Split "Java#Python#C++#HTML" on "#" into a String[] array, print each element in a loop, and print the array length.',
      difficulty: 'Medium',
      filename: 'SplitLanguages.java',
      starterCode: `public class SplitLanguages {
  public static void main(String[] args) {
    String text = "Java#Python#C++#HTML";
    // Split text by "#" into String[] tokens
    // Loop and print each token
    // Print tokens.length
  }
}`,
      hint: 'Use String[] tokens = text.split("#"); then a for or for-each loop, and finish with System.out.println(tokens.length);',
      solution: `public class SplitLanguages {
  public static void main(String[] args) {
    String text = "Java#Python#C++#HTML";
    String[] tokens = text.split("#");
    for (String t : tokens) {
      System.out.println(t);
    }
    System.out.println(tokens.length);
  }
}`,
      expectedOutput: 'Java\nPython\nC++\nHTML\n4',
      wrongOutput: 'Call text.split("#"), loop through the String[], and print its .length.',
      checks: [
        {
          id: 'split',
          label: 'Declares String[] and calls .split("#")',
          test: (_, c) => /String\s*\[\s*\]\s+\w+\s*=\s*text\.split\s*\(\s*"#"\s*\)\s*;/.test(c),
          failHint: 'Write String[] tokens = text.split("#");',
        },
        {
          id: 'loop',
          label: 'Loops over the tokens array',
          test: (_, c) => /for\s*\(/.test(c) && /System\.out\.print/.test(c),
          failHint: 'Use a for or for-each loop to print each split element.',
        },
        {
          id: 'len',
          label: 'Prints the array length (.length)',
          test: (_, c) => /System\.out\.println\s*\([\s\S]*?\.length[\s\S]*?\)\s*;/.test(c),
          failHint: 'Print tokens.length (no parentheses — length is a field on arrays).',
        },
      ],
    },
    {
      id: 'ch10-lab-3',
      title: 'Validate SSN Format with Regex (Slide 62)',
      prompt: 'Check whether "440-02-4534" matches the exact regex pattern "\\\\d{3}-\\\\d{2}-\\\\d{4}" using .matches(...) and print the boolean result.',
      difficulty: 'Medium',
      filename: 'CheckSSN.java',
      starterCode: `public class CheckSSN {
  public static void main(String[] args) {
    String ssn = "440-02-4534";
    boolean valid = false; // Replace with ssn.matches(...)
    System.out.println(valid);
  }
}`,
      hint: 'In a Java string literal, double each backslash: ssn.matches("\\\\d{3}-\\\\d{2}-\\\\d{4}")',
      solution: `public class CheckSSN {
  public static void main(String[] args) {
    String ssn = "440-02-4534";
    boolean valid = ssn.matches("\\\\d{3}-\\\\d{2}-\\\\d{4}");
    System.out.println(valid);
  }
}`,
      expectedOutput: 'true',
      wrongOutput: 'Use ssn.matches("\\\\d{3}-\\\\d{2}-\\\\d{4}").',
      checks: [
        {
          id: 'matches',
          label: 'Calls ssn.matches(...)',
          test: (_, c) => /ssn\.matches\s*\(/.test(c),
          failHint: 'Call ssn.matches(...) instead of == or .equals().',
        },
        {
          id: 'regex',
          label: 'Uses pattern "\\\\d{3}-\\\\d{2}-\\\\d{4}"',
          test: (_, c) => c.includes('"\\\\d{3}-\\\\d{2}-\\\\d{4}"'),
          failHint: 'Escape each backslash in the Java string literal: "\\\\d{3}-\\\\d{2}-\\\\d{4}".',
        },
        {
          id: 'print',
          label: 'Prints valid',
          test: (_, c) => /System\.out\.println\s*\(\s*valid\s*\)\s*;/.test(c),
          failHint: 'Keep System.out.println(valid); to display true.',
        },
      ],
    },
    {
      id: 'ch10-lab-4',
      examStyle: 'Exam Style',
      title: 'Wrapper Boxing, Sum & compareTo (Slide 87)',
      prompt: 'Follow the numbered instructions to write a complete Java program practicing valueOf(), autoboxing, unboxing, and compareTo().',
      instructions: [
        'Name your class WrapperCompare and include the main method.',
        'Declare Integer a using Integer.valueOf(25).',
        'Autobox Integer b = 15; (no new Integer or valueOf).',
        'Compute int sum = a + b; (automatic unboxing).',
        'Print sum and print a.compareTo(b).',
      ],
      difficulty: 'Exam',
      filename: 'WrapperCompare.java',
      starterCode: `public class WrapperCompare {
  public static void main(String[] args) {
    // 1. Create Integer a with Integer.valueOf(25)
    // 2. Autobox Integer b = 15;
    // 3. int sum = a + b;
    // 4. Print sum and a.compareTo(b)
  }
}`,
      hint: 'Integer a = Integer.valueOf(25); Integer b = 15; int sum = a + b; then println(sum) and println(a.compareTo(b)).',
      solution: `public class WrapperCompare {
  public static void main(String[] args) {
    Integer a = Integer.valueOf(25);
    Integer b = 15;
    int sum = a + b;
    System.out.println(sum);
    System.out.println(a.compareTo(b));
  }
}`,
      expectedOutput: '40\n1',
      wrongOutput: 'Complete all 5 rubric steps inside WrapperCompare.main.',
      checks: [
        {
          id: 'cls',
          label: 'Declares public class WrapperCompare',
          test: (_, c) => /public\s+class\s+WrapperCompare\b/.test(c),
          failHint: 'Keep public class WrapperCompare.',
        },
        {
          id: 'vala',
          label: 'Declares Integer a = Integer.valueOf(25);',
          test: (_, c) => /Integer\s+a\s*=\s*Integer\.valueOf\s*\(\s*25\s*\)\s*;/.test(c),
          failHint: 'Write Integer a = Integer.valueOf(25);',
        },
        {
          id: 'autobox',
          label: 'Autoboxes Integer b = 15;',
          test: (_, c) => /Integer\s+b\s*=\s*15\s*;/.test(c),
          failHint: 'Use autoboxing directly: Integer b = 15;',
        },
        {
          id: 'sum',
          label: 'Computes int sum = a + b; and prints sum',
          test: (_, c) => /int\s+sum\s*=\s*a\s*\+\s*b\s*;/.test(c) && /System\.out\.println\s*\([\s\S]*?\bsum\b[\s\S]*?\)\s*;/.test(c),
          failHint: 'Declare int sum = a + b; and print sum.',
        },
        {
          id: 'cmp',
          label: 'Prints a.compareTo(b)',
          test: (_, c) => /a\.compareTo\s*\(\s*b\s*\)/.test(c),
          failHint: 'Call System.out.println(a.compareTo(b));',
        },
      ],
    },
  ],
  predictOutputs: [
    {
      id: 'ch10-out-1',
      title: 'Interned Strings vs new String (Slides 49–50)',
      prompt: 'Predict the three booleans printed on separate lines.',
      code: `String s1 = "Welcome to Java";
String s2 = new String("Welcome to Java");
String s3 = "Welcome to Java";
String s4 = new String("Welcome to Java");
System.out.println(s1 == s2);
System.out.println(s1 == s3);
System.out.println(s2 == s4);`,
      expectedOutput: 'false\ntrue\nfalse',
      multiline: true,
      explanation: 's1 and s3 share the same interned literal object in the String pool (true). Each new String(...) creates a separate object on the heap, so s1 == s2 and s2 == s4 are both false.',
    },
    {
      id: 'ch10-out-2',
      title: 'Integer.parseInt with Radix (Slide 34)',
      prompt: 'What three decimal integers are printed on separate lines?',
      code: `System.out.println(Integer.parseInt("11", 2));
System.out.println(Integer.parseInt("12", 8));
System.out.println(Integer.parseInt("1A", 16));`,
      expectedOutput: '3\n10\n26',
      multiline: true,
      explanation: 'Base 2: "11" = 1×2 + 1 = 3. Base 8: "12" = 1×8 + 2 = 10. Base 16: "1A" = 1×16 + 10 = 26.',
    },
    {
      id: 'ch10-out-3',
      title: 'replace vs replaceFirst vs replaceAll (Slide 55)',
      prompt: 'Write the three resulting strings on separate lines.',
      code: `System.out.println("Welcome".replace('e', 'A'));
System.out.println("Welcome".replaceFirst("e", "AB"));
System.out.println("Welcome".replaceAll("e", "AB"));`,
      expectedOutput: 'WAlcomA\nWABlcome\nWABlcomAB',
      multiline: true,
      explanation: 'replace replaces ALL matching chars; replaceFirst replaces only the FIRST match; replaceAll replaces ALL regex matches.',
    },
    {
      id: 'ch10-out-4',
      title: 'Regex Character Class replaceAll (Slide 63)',
      prompt: 'What is printed?',
      code: `String s = "a+b$#c".replaceAll("[$+#]", "NNN");
System.out.println(s);`,
      expectedOutput: 'aNNNbNNNNNNc',
      multiline: false,
      explanation: '[$+#] matches +, $, or #. "+" becomes NNN, and BOTH "$" and "#" each become NNN (NNNNNN back-to-back!).',
    },
    {
      id: 'ch10-out-5',
      title: 'Splitting a String (Slide 69)',
      prompt: 'What two lines are printed?',
      code: `String[] parts = "Red#Blue#Green".split("#");
System.out.println(parts.length);
System.out.println(parts[1]);`,
      expectedOutput: '3\nBlue',
      multiline: true,
      explanation: 'Splitting on "#" produces ["Red", "Blue", "Green"]. Length is 3, and index 1 is "Blue".',
    },
  ],
  bugHunters: [
    {
      id: 'ch10-bug-1',
      title: 'Invalid Autoboxing (Slide 41)',
      prompt: 'Click the line that causes a compile error.',
      code: `public class Test {
  public static void main(String[] args) {
    Integer i = 3;
    Double x = 3;
    System.out.println(i + x);
  }
}`,
      bugLine: 4,
      fixCode: '    Double x = 3.0;',
      hint: 'Can Java widen an int literal to double AND autobox it to Double automatically?',
      explanation: '3 is an int literal. Java cannot perform both primitive widening (int → double) and autoboxing (double → Double) in one step. Write 3.0.',
    },
    {
      id: 'ch10-bug-2',
      title: 'Invalid Digit for Base 2 (Slide 34)',
      prompt: 'Click the line that throws a NumberFormatException at runtime.',
      code: `public class RadixBug {
  public static void main(String[] args) {
    int a = Integer.parseInt("11", 2);
    int b = Integer.parseInt("12", 2);
    int c = Integer.parseInt("1A", 16);
  }
}`,
      bugLine: 4,
      fixCode: '    int b = Integer.parseInt("12", 8);',
      hint: 'Which digits are legal in binary (base 2)?',
      explanation: 'Binary only allows 0 and 1! Passing "12" with radix 2 throws NumberFormatException.',
    },
    {
      id: 'ch10-bug-3',
      title: 'Missing No-Arg Constructor (Slide 30)',
      prompt: 'Click the line that does not compile.',
      code: `public class WrapBug {
  public static void main(String[] args) {
    Integer x = new Integer();
    System.out.println(x);
  }
}`,
      bugLine: 3,
      fixCode: '    Integer x = Integer.valueOf(0);',
      hint: 'Wrapper classes have NO no-arg constructor.',
      explanation: 'All wrapper classes lack a no-arg constructor because they are immutable and must wrap a value. Use Integer.valueOf(0) (or autoboxing Integer x = 0;).',
    },
    {
      id: 'ch10-bug-4',
      title: 'Comparing Strings with == (Slide 51)',
      prompt: 'Click the line containing the logic bug when comparing String contents.',
      code: `String s1 = "Java";
String s2 = new String("Java");
if (s1 == s2) {
  System.out.println("Same text!");
}`,
      bugLine: 3,
      fixCode: 'if (s1.equals(s2)) {',
      hint: '== checks memory addresses, not characters!',
      explanation: 'Because s2 was built with new String("Java"), s1 == s2 evaluates to false. Always compare String content using s1.equals(s2).',
    },
  ],
  quickChecks: [
    {
      id: 'ch10-qc-1',
      tag: 'True / False',
      midtermStyle: true,
      question: 'Autoboxing converts a wrapper object (such as Integer) into a primitive value (such as int).',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Autoboxing converts primitive → wrapper object. Converting wrapper object → primitive is called unboxing.',
    },
    {
      id: 'ch10-qc-2',
      tag: 'True / False',
      midtermStyle: true,
      question: 'String objects in Java can be modified in place after they are created.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! String is immutable. Methods like replace() and toUpperCase() always return a brand-new String object.',
    },
    {
      id: 'ch10-qc-3',
      tag: 'MCQ',
      midtermStyle: true,
      question: 'Which UML symbol represents composition (exclusive ownership where the part depends on the whole)?',
      options: [
        'Solid line with no diamond',
        'Hollow diamond (◇)',
        'Filled diamond (◆)',
        'Hollow triangle arrow (▷)',
      ],
      correctIndex: 2,
      explanation: 'Filled diamond (◆) = composition (strong ownership, e.g., Student ◆— Name). Hollow diamond (◇) = aggregation (weak, independent part).',
    },
    {
      id: 'ch10-qc-4',
      tag: 'Output Trace',
      midtermStyle: true,
      question: 'What does the following Java expression evaluate to?',
      code: 'Double.valueOf(12.3).compareTo(Double.valueOf(12.51))',
      options: ['1', '0', '-1', 'true'],
      correctIndex: 2,
      explanation: 'Since 12.3 is less than 12.51, compareTo() returns -1.',
    },
    {
      id: 'ch10-qc-5',
      tag: 'Fill in the Blank',
      midtermStyle: true,
      question: 'Which method name completes this statement to convert "100" into an int?',
      code: 'int n = Integer._______("100");',
      options: ['toString', 'parseInt', 'intValue', 'charAt'],
      correctIndex: 1,
      explanation: 'Integer.parseInt("100") parses a numeric String and returns the primitive int 100.',
    },
    {
      id: 'ch10-qc-6',
      tag: 'What is Wrong?',
      midtermStyle: true,
      question: 'What is wrong with the following Java statement?',
      code: 'Double x = 3;',
      options: [
        'Double cannot store whole numbers like 3.0',
        '3 is an int; Java cannot widen int to double and autobox into Double in one step',
        'Wrapper variables must be declared with new Double()',
        'Nothing is wrong — it compiles and prints 3.0',
      ],
      correctIndex: 1,
      explanation: 'Autoboxing only boxes an exact matching primitive type. Since 3 is an int, write Double x = 3.0; (or 3d).',
    },
  ],
};
