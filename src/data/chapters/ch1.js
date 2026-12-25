export const ch1 = {
  id: 'ch1',
  number: 1,
  shortTitle: 'Intro & Java Basics',
  title: 'Introduction to Programs and Java™',
  subtitle: 'How source code becomes running programs, anatomy of a Java class, and the 3 error types.',
  accent: '#6366f1',
  estimatedMinutes: 15,
  sections: [
    {
      id: 'ch1-s1',
      title: '1. From Binary to High-Level Languages',
      summary: 'Computers only understand 0s and 1s, so we write human-readable languages and translate them.',
      table: {
        headers: ['Level', 'What it looks like', 'Translator Needed'],
        rows: [
          ['Machine Language', '1101101010011010 (binary)', 'None — CPU runs it directly'],
          ['Assembly Language', 'add 2, 3, result', 'Assembler → machine code'],
          ['High-Level (Java)', 'area = 5 * 5 * 3.14159;', 'Compiler / Interpreter'],
        ],
      },
      tip: {
        title: 'Key Goal of CSC 125',
        body: 'Memorizing Java syntax is secondary — the real goal is learning how to break problems into step-by-step instructions.',
      },
    },
    {
      id: 'ch1-s2',
      title: '2. Compiler vs Interpreter & The Java Pipeline',
      summary: 'Java combines compilation (to bytecode) with interpretation/execution inside the JVM so the same program runs everywhere.',
      bullets: [
        'Interpreter: translates and runs ONE statement at a time.',
        'Compiler: translates the ENTIRE source program first, then executes it.',
        'Java pipeline: Welcome.java → javac (JDK Compiler) → Welcome.class (Bytecode) → JVM runs it on Windows, Mac, or Linux ("Write Once, Run Anywhere").',
        'JDK = tools to compile & run Java. API = ready-made Java library. IDE = NetBeans / Eclipse where you write and debug code.',
        'Editions: Java SE (desktop), Java EE (server/web), Java ME (mobile/embedded).',
      ],
      codeExample: {
        filename: 'JavaPipeline.txt',
        code: `// 1. You write source code:      Welcome.java
// 2. JDK compiles to bytecode:   Welcome.class
// 3. JVM executes bytecode:      "Welcome to Java!"`,
      },
    },
    {
      id: 'ch1-s3',
      title: '3. Anatomy of Every Simple Java Program',
      summary: 'Every runnable Java file needs a class matching the filename, a main method, braces, and semicolons.',
      bullets: [
        'Every program needs at least one class. Class names start with an uppercase letter (e.g., Welcome).',
        'The public class name MUST match the .java filename exactly (Welcome.java).',
        'Execution ALWAYS begins at public static void main(String[] args).',
        'Every statement ends with a semicolon (;). Blocks are wrapped in { }.',
        'print() stays on the same line; println() moves the cursor to the next line.',
        'Comments (// single line or /* block */) are ignored by the compiler.',
      ],
      codeExample: {
        filename: 'WelcomeWithThreeMessages.java',
        code: `// This is a single-line comment
public class WelcomeWithThreeMessages {
  public static void main(String[] args) {
    System.out.println("Programming is fun!");
    System.out.print("Fundamentals ");
    System.out.println("First");
  }
}`,
      },
      trap: {
        title: 'Java Is Case-Sensitive!',
        body: 'main ≠ Main, string ≠ String, and age ≠ Age. A single wrong capital letter triggers a compile error.',
      },
    },
    {
      id: 'ch1-s4',
      title: '4. The 3 Programming Error Types',
      summary: 'Knowing which error category you hit tells you immediately where to look.',
      table: {
        headers: ['Error Type', 'When It Happens', 'Classic Slide Example'],
        rows: [
          ['Syntax (Compile)', 'While compiling before the program runs', 'Missing void, missing ;, missing quote "'],
          ['Runtime', 'While running — program crashes abnormally', '1 / 0 (ArithmeticException: / by zero)'],
          ['Logic', 'Runs cleanly with NO crash, but wrong answer!', '(9 / 5) * 35 + 32 gives 67 instead of 95.0'],
        ],
      },
      tip: {
        title: 'Why 9 / 5 Gives 1',
        body: 'In Java, dividing two integers drops the decimal part (truncation). Writing 9.0 / 5 forces decimal division (1.8).',
      },
    },
  ],
  codeLabs: [
    {
      id: 'ch1-lab-1',
      title: 'Complete the Welcome Program',
      prompt: 'Write a complete Java class named Welcome with a main method that displays exactly two lines: "Welcome to CSC125!" and "I am learning Java."',
      difficulty: 'Easy',
      filename: 'Welcome.java',
      starterCode: `public class Welcome {
  // Add main method and print both lines here

}`,
      hint: 'Use public static void main(String[] args) { ... } and two System.out.println("..."); statements ending with semicolons.',
      solution: `public class Welcome {
  public static void main(String[] args) {
    System.out.println("Welcome to CSC125!");
    System.out.println("I am learning Java.");
  }
}`,
      expectedOutput: 'Welcome to CSC125!\nI am learning Java.',
      wrongOutput: 'Compile error or missing required output lines.',
      checks: [
        {
          id: 'cls',
          label: 'Declares public class Welcome',
          test: (_, c) => /public\s+class\s+Welcome\b/.test(c),
          failHint: 'Keep the header: public class Welcome { ... }',
        },
        {
          id: 'main',
          label: 'Includes public static void main(String[] args)',
          test: (_, c) => /public\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s+\w+\s*\)/.test(c),
          failHint: 'Check spelling and capitalization: public static void main(String[] args)',
        },
        {
          id: 'line1',
          label: 'Prints "Welcome to CSC125!" with println',
          test: (_, c) => /System\.out\.println\s*\(\s*"Welcome to CSC125!"\s*\)\s*;/.test(c),
          failHint: 'Add: System.out.println("Welcome to CSC125!");',
        },
        {
          id: 'line2',
          label: 'Prints "I am learning Java." with println',
          test: (_, c) => /System\.out\.println\s*\(\s*"I am learning Java\."\s*\)\s*;/.test(c),
          failHint: 'Add: System.out.println("I am learning Java.");',
        },
      ],
    },
    {
      id: 'ch1-lab-2',
      title: 'Fix the Celsius-to-Fahrenheit Logic Bug',
      prompt: 'This program compiles and runs, but prints 67 instead of 95.0! Fix the integer division bug so it computes 35°C correctly in Fahrenheit.',
      difficulty: 'Easy',
      filename: 'ShowLogicErrors.java',
      starterCode: `public class ShowLogicErrors {
  public static void main(String[] args) {
    System.out.print("Celsius 35 is Fahrenheit degree ");
    System.out.println((9 / 5) * 35 + 32);
  }
}`,
      hint: 'Change either 9 to 9.0 or 5 to 5.0 inside (9 / 5) so Java performs floating-point division (1.8 instead of 1).',
      solution: `public class ShowLogicErrors {
  public static void main(String[] args) {
    System.out.print("Celsius 35 is Fahrenheit degree ");
    System.out.println((9.0 / 5) * 35 + 32);
  }
}`,
      expectedOutput: 'Celsius 35 is Fahrenheit degree 95.0',
      simulateOutput: (_, clean, passed) =>
        passed
          ? 'Celsius 35 is Fahrenheit degree 95.0'
          : /\(\s*9\s*\/\s*5\s*\)/.test(clean)
          ? 'Celsius 35 is Fahrenheit degree 67  <-- WRONG! (9 / 5 became 1)'
          : 'Check your expression and make sure it uses floating-point division with * 35 + 32.',
      checks: [
        {
          id: 'float-div',
          label: 'Uses floating-point division (9.0 / 5 or 9 / 5.0)',
          test: (_, c) => /\(\s*(?:9\.0+\s*\/\s*5(?:\.0+)?|9\s*\/\s*5\.0+)\s*\)/.test(c) || /\(\s*9\.0\s*\/\s*5\s*\)/.test(c) || /9\.0\s*\/\s*5(?:\.0)?/.test(c) || /9\s*\/\s*5\.0/.test(c),
          failHint: 'Replace 9 / 5 with 9.0 / 5 (or 9 / 5.0).',
        },
        {
          id: 'formula',
          label: 'Multiplies by 35 and adds 32',
          test: (_, c) => /\*\s*35\s*\+\s*32/.test(c),
          failHint: 'Keep the rest of the formula: * 35 + 32',
        },
        {
          id: 'semi',
          label: 'Ends println statement with a semicolon (;)',
          test: (_, c) => /System\.out\.println\s*\([\s\S]*?\)\s*;/.test(c),
          failHint: 'Do not forget the trailing semicolon ;',
        },
      ],
    },
    {
      id: 'ch1-lab-3',
      title: 'Rectangle Area & Perimeter',
      prompt: 'Given width = 5.3 and height = 8.6, compute area (width * height) and perimeter (2 * (width + height)), then print both.',
      difficulty: 'Medium',
      filename: 'Rectangle.java',
      starterCode: `public class Rectangle {
  public static void main(String[] args) {
    double width = 5.3;
    double height = 8.6;
    // Compute area and perimeter below

  }
}`,
      hint: 'Remember parentheses for perimeter: 2 * (width + height).',
      solution: `public class Rectangle {
  public static void main(String[] args) {
    double width = 5.3;
    double height = 8.6;
    double area = width * height;
    double perimeter = 2 * (width + height);
    System.out.println("Area = " + area);
    System.out.println("Perimeter = " + perimeter);
  }
}`,
      expectedOutput: 'Area = 45.58\nPerimeter = 27.8',
      wrongOutput: 'Make sure both area and perimeter variables are calculated and printed.',
      checks: [
        {
          id: 'area',
          label: 'Calculates area = width * height',
          test: (_, c) => /area\s*=\s*width\s*\*\s*height\s*;/.test(c) || /area\s*=\s*height\s*\*\s*width\s*;/.test(c),
          failHint: 'Write: double area = width * height;',
        },
        {
          id: 'perim',
          label: 'Calculates perimeter = 2 * (width + height)',
          test: (_, c) => /perimeter\s*=\s*2\s*\*\s*\(\s*width\s*\+\s*height\s*\)\s*;/.test(c) || /perimeter\s*=\s*2\s*\*\s*\(\s*height\s*\+\s*width\s*\)\s*;/.test(c),
          failHint: 'Write: double perimeter = 2 * (width + height);',
        },
        {
          id: 'print',
          label: 'Prints both area and perimeter',
          test: (_, c) => /println\s*\([^;]*area[^;]*\)\s*;/.test(c) && /println\s*\([^;]*perimeter[^;]*\)\s*;/.test(c),
          failHint: 'Use System.out.println(...) to print both area and perimeter.',
        },
      ],
    },
  ],
  predictOutputs: [
    {
      id: 'ch1-out-1',
      title: 'Five Arithmetic Operators',
      prompt: 'Type the exact 5 lines printed by this program (one number per line).',
      code: `int x = 5;
int y = 2;
System.out.println(x + y);
System.out.println(x - y);
System.out.println(x * y);
System.out.println(x / y);
System.out.println(x % y);`,
      expectedOutput: '7\n3\n10\n2\n1',
      multiline: true,
      explanation: '5 + 2 = 7, 5 - 2 = 3, 5 * 2 = 10, integer division 5 / 2 = 2 (truncates .5), and remainder 5 % 2 = 1.',
    },
    {
      id: 'ch1-out-2',
      title: 'Precedence: With vs Without Parentheses',
      prompt: 'Type the 2 numbers printed (one per line).',
      code: `System.out.println(2 + 3 * 4);
System.out.println((2 + 3) * 4);`,
      expectedOutput: '14\n20',
      multiline: true,
      explanation: 'Multiplication happens before addition: 2 + (3 * 4) = 14. Parentheses run first: (2 + 3) * 4 = 20.',
    },
    {
      id: 'ch1-out-3',
      title: 'Variable Expressions & Precedence',
      prompt: 'What 2 lines are printed?',
      code: `public class Test {
  public static void main(String[] args) {
    int x = 5;
    int y = 2;
    System.out.println(x + y * 3);
    System.out.println((x + y) * 3);
  }
}`,
      expectedOutput: '11\n21',
      multiline: true,
      explanation: 'Line 1: 5 + (2 * 3) = 11. Line 2: (5 + 2) * 3 = 21.',
    },
    {
      id: 'ch1-out-4',
      title: 'print() vs println()',
      prompt: 'What does the console show?',
      code: `System.out.print("Java ");
System.out.println("is");
System.out.println("fun!");`,
      expectedOutput: 'Java is\nfun!',
      multiline: true,
      explanation: 'print("Java ") does NOT move to a new line, so "is" appears right after it on line 1. Then println moves to line 2 for "fun!".',
    },
    {
      id: 'ch1-out-5',
      title: 'Midterm Short Answer · Precedence',
      prompt: 'What is the output of the following Java statement?',
      code: `System.out.println((4 + 2) * 3);`,
      expectedOutput: '18',
      multiline: false,
      explanation: 'Parentheses are evaluated first: (4 + 2) = 6, then 6 * 3 = 18.',
    },
  ],
  bugHunters: [
    {
      id: 'ch1-bug-1',
      title: 'Missing Semicolon',
      prompt: 'Click the line that contains the syntax error.',
      code: `public class Main {
  public static void main(String[] args) {
    double width = 5.5
    double height = 10.0;
    System.out.println(width * height);
  }
}`,
      bugLine: 3,
      fixCode: '    double width = 5.5;',
      hint: 'Check statement terminators (;) at the end of variable declarations.',
      explanation: 'Every Java statement must end with a semicolon (;). Line 3 is missing ; after 5.5.',
    },
    {
      id: 'ch1-bug-2',
      title: 'Case Sensitivity Trap',
      prompt: 'Click the line with the compile error.',
      code: `public class Test {
  public static void main(String[] args) {
    int age = 20;
    System.out.println(Age);
  }
}`,
      bugLine: 4,
      fixCode: '    System.out.println(age);',
      hint: 'Compare the variable name capitalization where it is declared vs used.',
      explanation: 'Java is case-sensitive! age and Age are treated as two different names.',
    },
    {
      id: 'ch1-bug-3',
      title: 'Wrong Data Type',
      prompt: 'Click the line with the type mismatch error.',
      code: `public class Test {
  public static void main(String[] args) {
    int name = "Mohamad";
    System.out.println(name);
  }
}`,
      bugLine: 3,
      fixCode: '    String name = "Mohamad";',
      hint: 'Can an int hold text wrapped in double quotes?',
      explanation: 'Text like "Mohamad" is a String, not an int. Declare it as String name = "Mohamad";.',
    },
    {
      id: 'ch1-bug-4',
      title: 'Broken main Method Header',
      prompt: 'Click the line that stops the compiler.',
      code: `public class ShowSyntaxErrors {
  public static main(String[] args) {
    System.out.println("Welcome to Java");
  }
}`,
      bugLine: 2,
      fixCode: '  public static void main(String[] args) {',
      hint: 'Look closely at the return type right before main.',
      explanation: 'The main method header must include the void keyword: public static void main(String[] args).',
    },
  ],
  quickChecks: [
    {
      id: 'ch1-qc-1',
      question: 'What is the main purpose of a compiler?',
      options: [
        'To design computer hardware',
        'To translate source code into another form, such as bytecode or machine code',
        'To store files permanently',
        'To connect a computer to the Internet',
      ],
      correctIndex: 1,
      explanation: 'A compiler translates high-level source code (.java) into bytecode (.class) or machine code so the computer can execute it.',
    },
    {
      id: 'ch1-qc-2',
      question: 'Which statement about Java is TRUE?',
      options: [
        'Java programs can run on only one specific operating system',
        'Java source files use the .java extension',
        'Java does not use classes',
        'Java runs directly on hardware without a JVM',
      ],
      correctIndex: 1,
      explanation: 'Source files end with .java and compile to .class bytecode, which runs on any OS that has a JVM.',
    },
    {
      id: 'ch1-qc-3',
      question: 'True or False: The same Java source code runs directly on every computer without translation or a runtime environment.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Java source code MUST be compiled into bytecode (.class) and run by the Java Virtual Machine (JVM).',
    },
    {
      id: 'ch1-qc-4',
      question: 'Your program runs 1 / 0 and crashes with ArithmeticException. What kind of error is this?',
      options: ['Syntax Error', 'Runtime Error', 'Logic Error', 'Comment Error'],
      correctIndex: 1,
      explanation: 'Division by zero compiles cleanly, then terminates the program abnormally while running — a Runtime Error.',
    },
    {
      id: 'ch1-qc-5',
      tag: 'True / False',
      midtermStyle: true,
      question: 'A logic error always causes the program to terminate abnormally.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! A runtime error terminates the program abnormally. A logic error compiles and runs without crashing, but produces the wrong output.',
    },
    {
      id: 'ch1-qc-6',
      tag: 'True / False',
      midtermStyle: true,
      question: 'The return type of a method that does not return a value is written as void.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! That is why main is declared as public static void main(String[] args).',
    },
    {
      id: 'ch1-qc-7',
      tag: 'Fill in the Blank',
      midtermStyle: true,
      question: 'Which keyword should replace the blank in this Java entry-point method?',
      code: `public class Hello {
  public static _______ main(String[] args) {
    System.out.println("Welcome to CSC 125!");
  }
}`,
      options: ['void', 'int', 'String', 'double'],
      correctIndex: 0,
      explanation: 'The main method does not return a value, so its return type must be void.',
    },
  ],
};
