export const ch2 = {
  id: 'ch2',
  number: 2,
  shortTitle: 'Elementary Programming',
  title: 'Elementary Programming',
  subtitle: 'Variables, Scanner input, numeric types, arithmetic traps, casting, and ++ / -- operators.',
  accent: '#06b6d4',
  estimatedMinutes: 25,
  sections: [
    {
      id: 'ch2-s1',
      title: '1. Identifiers, Variables & Named Constants',
      summary: 'Follow Java naming rules (enforced by compiler) and conventions (expected by humans).',
      table: {
        headers: ['Element', 'Convention', 'Example'],
        rows: [
          ['Variables & Methods', 'camelCase (start lowercase)', 'numberOfStudents, nextDouble()'],
          ['Classes', 'PascalCase (start uppercase)', 'ComputeArea, Scanner'],
          ['Constants (final)', 'ALL_CAPS with underscores', 'final double PI = 3.14159;'],
        ],
      },
      bullets: [
        'Legal identifier characters: letters, digits, underscore (_), and dollar sign ($).',
        'MUST start with a letter, _, or $ — NEVER a digit (4#R is illegal).',
        'Cannot contain +, -, #, spaces, or be a Java keyword (class, public, int).',
        'A final constant must be declared and initialized, and can NEVER be reassigned later.',
      ],
    },
    {
      id: 'ch2-s2',
      title: '2. Console Input with Scanner',
      summary: 'Import java.util.Scanner once and reuse a single Scanner object for all keyboard reads.',
      codeExample: {
        filename: 'ComputeAverage.java',
        code: `import java.util.Scanner; // Specific import (preferred over .*)
public class ComputeAverage {
  public static void main(String[] args) {
    Scanner input = new Scanner(System.in);
    double n1 = input.nextDouble(); // If user types "5a" → InputMismatchException!
    double n2 = input.nextDouble();
    System.out.println("Average = " + (n1 + n2) / 2.0);
  }
}`,
      },
      trap: {
        title: 'Do NOT Create Multiple Scanner(System.in) Objects',
        body: 'Create ONE Scanner input = new Scanner(System.in); and reuse it for nextInt(), nextDouble(), etc. Creating input1, input2 is redundant and error-prone.',
      },
    },
    {
      id: 'ch2-s3',
      title: '3. Numeric Types, Division (/) & Remainder (%)',
      summary: 'Java has 6 numeric primitive types (byte, short, int, long, float, double) plus char and boolean.',
      table: {
        headers: ['Type', 'Category', 'Notes & Literal Suffix'],
        rows: [
          ['byte / short', 'Integer', 'byte range: -128 to 127 (byte b = 128 fails!)'],
          ['int', 'Integer (default)', '-2,147,483,648 to 2,147,483,647'],
          ['long', 'Integer (64-bit)', 'Append L → 2147483648L'],
          ['float', 'Decimal (6–9 digits)', 'Append f or F → 12.5F'],
          ['double', 'Decimal (15–17 digits, default)', 'Optional D → 12.5 or 1.23E2'],
        ],
      },
      bullets: [
        'Integer division truncates decimals: 5 / 2 is 2 (NOT 2.5). Make one operand decimal: 5.0 / 2 is 2.5.',
        'Remainder (%) takes the sign of the LEFT operand (dividend) only: -7 % 3 = -1, while 20 % -13 = 7.',
        'Use Math.pow(a, b) for exponents (always returns a double).',
        'Time formula from UNIX epoch: System.currentTimeMillis() gives ms since Jan 1, 1970 GMT.',
      ],
    },
    {
      id: 'ch2-s4',
      title: '4. Augmented Assignment, ++ / --, and Casting',
      summary: 'Master the difference between using a value first vs changing it first.',
      table: {
        headers: ['Expression', 'What Happens First?', 'Value Used'],
        rows: [
          ['a++ (postfix)', 'Use old value → THEN add 1', 'Old value'],
          ['++a (prefix)', 'Add 1 → THEN use new value', 'New value'],
          ['a-- (postfix)', 'Use old value → THEN subtract 1', 'Old value'],
          ['--a (prefix)', 'Subtract 1 → THEN use new value', 'New value'],
        ],
      },
      bullets: [
        'Augmented assignment runs LAST: x /= 4 + 5.5 means x = x / (4 + 5.5).',
        'Widening (small → big, e.g., int → double) is automatic.',
        'Narrowing (big → small, e.g., double → int) requires explicit cast (int) 9.8 → 9 (truncates, does NOT round, and does not mutate the original double).',
      ],
    },
    {
      id: 'ch2-s5',
      title: '5. Common Numeric Pitfalls (Exam Favorites)',
      summary: 'Watch out for silent bugs that Java will NOT warn you about.',
      bullets: [
        'Integer Overflow (NO error/warning!): 2147483647 + 1 wraps around to -2147483648.',
        'Floating-Point Round-Off: 1.0 - 0.9 prints 0.09999999999999998 (not 0.1).',
        'Unintended Integer Division: (number1 + number2) / 2 loses .5 when both are ints.',
        'Undeclared or misspelled variables (interestRate vs interestrate).',
      ],
    },
  ],
  codeLabs: [
    {
      id: 'ch2-lab-1',
      title: 'Fix FahrenheitToCelsius',
      prompt: 'Fix the integer division trap in FahrenheitToCelsius so 100°F produces 37.7777... instead of 0.0.',
      difficulty: 'Easy',
      filename: 'FahrenheitToCelsius.java',
      starterCode: `public class FahrenheitToCelsius {
  public static void main(String[] args) {
    double fahrenheit = 100;
    double celsius = (5 / 9) * (fahrenheit - 32);
    System.out.println("Celsius: " + celsius);
  }
}`,
      hint: 'In Java, 5 / 9 evaluates to 0! Change it to 5.0 / 9 or 5 / 9.0.',
      solution: `public class FahrenheitToCelsius {
  public static void main(String[] args) {
    double fahrenheit = 100;
    double celsius = (5.0 / 9) * (fahrenheit - 32);
    System.out.println("Celsius: " + celsius);
  }
}`,
      expectedOutput: 'Celsius: 37.77777777777778',
      simulateOutput: (_, c, ok) =>
        ok
          ? 'Celsius: 37.77777777777778'
          : /\(\s*5\s*\/\s*9\s*\)/.test(c)
          ? 'Celsius: 0.0  <-- BUG! (5 / 9 evaluated to 0)'
          : 'Check your division formula.',
      checks: [
        {
          id: 'fp',
          label: 'Uses floating-point division (5.0 / 9 or 5 / 9.0)',
          test: (_, c) => /5\.0+\s*\/\s*9(?:\.0+)?|5\s*\/\s*9\.0+/.test(c),
          failHint: 'Change 5 / 9 to 5.0 / 9 so Java keeps the decimal part.',
        },
        {
          id: 'sub',
          label: 'Multiplies by (fahrenheit - 32)',
          test: (_, c) => /\*\s*\(\s*fahrenheit\s*-\s*32\s*\)/.test(c),
          failHint: 'Keep * (fahrenheit - 32) with parentheses.',
        },
      ],
    },
    {
      id: 'ch2-lab-2',
      title: 'Split Seconds into Minutes & Remainder',
      prompt: 'Complete DisplayTime so seconds = 500 calculates minutes (8) and remainingSeconds (20) using / and %.',
      difficulty: 'Easy',
      filename: 'DisplayTime.java',
      starterCode: `public class DisplayTime {
  public static void main(String[] args) {
    int seconds = 500;
    int minutes = ;
    int remainingSeconds = ;
    System.out.println(minutes + " min " + remainingSeconds + " sec");
  }
}`,
      hint: 'Use integer division seconds / 60 for minutes and remainder seconds % 60 for remainingSeconds.',
      solution: `public class DisplayTime {
  public static void main(String[] args) {
    int seconds = 500;
    int minutes = seconds / 60;
    int remainingSeconds = seconds % 60;
    System.out.println(minutes + " min " + remainingSeconds + " sec");
  }
}`,
      expectedOutput: '8 min 20 sec',
      wrongOutput: 'Compute minutes using / 60 and remainingSeconds using % 60.',
      checks: [
        {
          id: 'min',
          label: 'minutes = seconds / 60;',
          test: (_, c) => /minutes\s*=\s*seconds\s*\/\s*60\s*;/.test(c),
          failHint: 'Write: int minutes = seconds / 60;',
        },
        {
          id: 'rem',
          label: 'remainingSeconds = seconds % 60;',
          test: (_, c) => /remainingSeconds\s*=\s*seconds\s*%\s*60\s*;/.test(c),
          failHint: 'Write: int remainingSeconds = seconds % 60;',
        },
      ],
    },
    {
      id: 'ch2-lab-3',
      title: 'Two-Decimal Sales Tax Truncation',
      prompt: 'Format tax with 2 digits after the decimal using casting: multiply by 100, cast to int, then divide by 100.0 (NOT 100!).',
      difficulty: 'Medium',
      filename: 'SalesTax.java',
      starterCode: `public class SalesTax {
  public static void main(String[] args) {
    double purchaseAmount = 197.55;
    double tax = purchaseAmount * 0.06;
    double displayTax = (int)(tax * 100) / 100;
    System.out.println("Sales tax is $" + displayTax);
  }
}`,
      hint: 'Dividing by 100 truncates everything to 11.0! Divide by 100.0 to get 11.85.',
      solution: `public class SalesTax {
  public static void main(String[] args) {
    double purchaseAmount = 197.55;
    double tax = purchaseAmount * 0.06;
    double displayTax = (int)(tax * 100) / 100.0;
    System.out.println("Sales tax is $" + displayTax);
  }
}`,
      expectedOutput: 'Sales tax is $11.85',
      simulateOutput: (_, c, ok) =>
        ok ? 'Sales tax is $11.85' : 'Sales tax is $11.0  <-- BUG! Dividing int by 100 dropped .85!',
      checks: [
        {
          id: 'cast',
          label: 'Casts (int)(tax * 100)',
          test: (_, c) => /\(\s*int\s*\)\s*\(\s*tax\s*\*\s*100\s*\)/.test(c),
          failHint: 'Keep (int)(tax * 100) to drop extra decimals past cents.',
        },
        {
          id: 'div',
          label: 'Divides by 100.0 (floating-point)',
          test: (_, c) => /\/\s*100\.0+/.test(c),
          failHint: 'Change / 100 to / 100.0 so the cents stay intact!',
        },
      ],
    },
    {
      id: 'ch2-lab-4',
      title: 'Miles to Kilometers with a Constant',
      prompt: 'Declare a double variable miles = 100, a final double constant KILOMETERS_PER_MILE = 1.609, and compute kilometers.',
      difficulty: 'Easy',
      filename: 'MilesToKm.java',
      starterCode: `public class MilesToKm {
  public static void main(String[] args) {
    double miles = 100;
    // Declare constant KILOMETERS_PER_MILE and calculate kilometers

    System.out.println(kilometers);
  }
}`,
      hint: 'Use: final double KILOMETERS_PER_MILE = 1.609;',
      solution: `public class MilesToKm {
  public static void main(String[] args) {
    double miles = 100;
    final double KILOMETERS_PER_MILE = 1.609;
    double kilometers = miles * KILOMETERS_PER_MILE;
    System.out.println(kilometers);
  }
}`,
      expectedOutput: '160.9',
      wrongOutput: 'Declare KILOMETERS_PER_MILE as final double and multiply by miles.',
      checks: [
        {
          id: 'const',
          label: 'Uses final double KILOMETERS_PER_MILE = 1.609;',
          test: (_, c) => /final\s+double\s+KILOMETERS_PER_MILE\s*=\s*1\.609\s*;/.test(c),
          failHint: 'Add: final double KILOMETERS_PER_MILE = 1.609;',
        },
        {
          id: 'calc',
          label: 'Computes kilometers = miles * KILOMETERS_PER_MILE;',
          test: (_, c) => /kilometers\s*=\s*(?:miles\s*\*\s*KILOMETERS_PER_MILE|KILOMETERS_PER_MILE\s*\*\s*miles)\s*;/.test(c),
          failHint: 'Add: double kilometers = miles * KILOMETERS_PER_MILE;',
        },
      ],
    },
  ],
  predictOutputs: [
    {
      id: 'ch2-out-1',
      title: 'Integer Division & Modulus',
      prompt: 'Type the 2 printed numbers (one per line).',
      code: `int a = 17;
int b = 5;
System.out.println(a / b);
System.out.println(a % b);`,
      expectedOutput: '3\n2',
      multiline: true,
      explanation: '5 fits into 17 three times (17 / 5 = 3) with remainder 2 (17 % 5 = 2).',
    },
    {
      id: 'ch2-out-2',
      title: 'Postfix vs Prefix Increment',
      prompt: 'Type the 3 printed values (one per line).',
      code: `int x = 5;
System.out.println(x++);
System.out.println(++x);
System.out.println(x);`,
      expectedOutput: '5\n7\n7',
      multiline: true,
      explanation: 'x++ prints 5 then updates x to 6. Next, ++x updates x to 7 then prints 7. Final println prints 7.',
    },
    {
      id: 'ch2-out-3',
      title: 'Explicit (int) Casting',
      prompt: 'What 2 numbers are printed (one per line)?',
      code: `double x = 9.8;
int y = (int) x;
System.out.println(y);
System.out.println((int)(x + 2.5));`,
      expectedOutput: '9\n12',
      multiline: true,
      explanation: '(int)9.8 truncates to 9 (x itself stays 9.8!). Then x + 2.5 = 12.3, cast to int gives 12.',
    },
    {
      id: 'ch2-out-4',
      title: 'Augmented Assignment Chain',
      prompt: 'What single number is printed?',
      code: `int x = 10;
x += 5;
x *= 2;
x -= 4;
x /= 2;
System.out.println(x);`,
      expectedOutput: '13',
      multiline: false,
      explanation: '10 → 15 (+5) → 30 (*2) → 26 (-4) → 13 (/2).',
    },
    {
      id: 'ch2-out-5',
      title: 'Side Effect in One Expression',
      prompt: 'Type the exact printed line.',
      code: `int i = 1;
int k = ++i + i * 3;
System.out.println("i = " + i + ", k = " + k);`,
      expectedOutput: 'i = 2, k = 8',
      altAccepted: ['i=2, k=8'],
      multiline: false,
      explanation: 'Java evaluates left-to-right: ++i increments i to 2 and yields 2. Next, i * 3 uses the updated i (2 * 3 = 6). So k = 2 + 6 = 8.',
    },
  ],
  bugHunters: [
    {
      id: 'ch2-bug-1',
      title: 'Redeclaring a Variable',
      prompt: 'Click the illegal line.',
      code: `public class Test {
  public static void main(String[] args) {
    int number = 10;
    double number = 20.5;
    System.out.println(number);
  }
}`,
      bugLine: 4,
      fixCode: '    double number2 = 20.5; // Use a different name',
      hint: 'Can two variables in the same scope share the exact same name?',
      explanation: 'You cannot declare a variable named number twice in the same method, even with a different type.',
    },
    {
      id: 'ch2-bug-2',
      title: 'Narrowing Without a Cast',
      prompt: 'Click the line that triggers "possible lossy conversion".',
      code: `public class Test {
  public static void main(String[] args) {
    int x = 10.5;
    System.out.println(x);
  }
}`,
      bugLine: 3,
      fixCode: '    double x = 10.5; // or int x = (int) 10.5;',
      hint: 'Check whether 10.5 fits into an int variable.',
      explanation: '10.5 is a double literal. Assigning a double to an int requires either double x or an explicit (int) cast.',
    },
    {
      id: 'ch2-bug-3',
      title: 'Modifying a Constant',
      prompt: 'Click the line the compiler rejects.',
      code: `public class Test {
  public static void main(String[] args) {
    final double PI = 3.14159;
    PI = 3.14;
    System.out.println(PI);
  }
}`,
      bugLine: 4,
      fixCode: '    // Remove PI = 3.14; — final constants cannot change',
      hint: 'What does the keyword final guarantee?',
      explanation: 'A final variable (constant) can only be assigned once. Reassigning PI on line 4 is a compile error.',
    },
    {
      id: 'ch2-bug-4',
      title: 'Chained Undeclared Variables',
      prompt: 'Click the broken declaration line.',
      code: `public class Test {
  public static void main(String[] args) {
    int i = j = k = 2;
    System.out.println(i + " " + j + " " + k);
  }
}`,
      bugLine: 3,
      fixCode: '    int i = 2, j = 2, k = 2;',
      hint: 'Have j and k been declared with a type before assignment?',
      explanation: 'You cannot assign values to j and k before declaring them. Write: int i = 2, j = 2, k = 2;.',
    },
  ],
  quickChecks: [
    {
      id: 'ch2-qc-1',
      question: 'What is the result of -34 % 5 in Java?',
      options: ['4', '-4', '1', '-1'],
      correctIndex: 1,
      explanation: 'In Java, the remainder keeps the sign of the LEFT operand (dividend). 34 ÷ 5 leaves remainder 4, and -34 is negative → -4.',
    },
    {
      id: 'ch2-qc-2',
      question: 'If today is Tuesday, what day will it be in 100 days? (Hint: 100 % 7)',
      options: ['Wednesday', 'Thursday', 'Friday', 'Saturday'],
      correctIndex: 1,
      explanation: '100 % 7 = 2. Two days after Tuesday is Thursday.',
    },
    {
      id: 'ch2-qc-3',
      question: 'Which of the following is a VALID Java identifier?',
      options: ['4#R', 'class', 'a++', '$4'],
      correctIndex: 3,
      explanation: '$4 starts with $ and contains only valid characters. 4#R starts with a digit and has #, class is a keyword, and a++ has operators.',
    },
    {
      id: 'ch2-qc-4',
      question: 'What happens if the user enters "5a" when Java runs double r = input.nextDouble();?',
      options: ['r becomes 5.0', 'It is ignored silently', 'InputMismatchException (runtime error)', 'Syntax error'],
      correctIndex: 2,
      explanation: 'nextDouble() expects a valid numeric value. Typing "5a" causes a runtime InputMismatchException.',
    },
    {
      id: 'ch2-qc-5',
      question: 'Which expression converts a double to int automatically WITHOUT explicit casting?',
      options: [
        'int x = 5.5;',
        'None — narrowing double → int always needs (int)',
        'byte b = 128;',
        'short s = 5.0;',
      ],
      correctIndex: 1,
      explanation: 'Java widens automatically (small → big), but narrowing (big → small, like double → int) ALWAYS requires explicit casting.',
    },
    {
      id: 'ch2-qc-6',
      tag: 'Fill in the Blank',
      midtermStyle: true,
      question: 'Which method should replace the blank to correctly read a decimal number from the user?',
      code: `Scanner input = new Scanner(System.in);
System.out.print("Enter the price: ");
double price = input._______();`,
      options: ['nextDouble()', 'print()', 'nextInt()', 'nextLine()'],
      correctIndex: 0,
      explanation: 'Use nextDouble() on a Scanner object to read a double (decimal) value from the keyboard.',
    },
    {
      id: 'ch2-qc-7',
      tag: 'Output Trace',
      midtermStyle: true,
      question: 'What is the output of the following Java program?',
      code: `public class Test {
  public static void main(String[] args) {
    int x = 3;
    int y = 6;
    System.out.print(++x + " ");
    System.out.print(y++ + " ");
    System.out.print(x - y);
  }
}`,
      options: ['3 6 -3', '4 7 -3', '4 7 -2', '4 6 -3'],
      correctIndex: 3,
      explanation: '++x increments x to 4 first and prints "4 ". y++ prints 6 first and then increments y to 7. Finally, x - y is 4 - 7 = -3 → "4 6 -3".',
    },
    {
      id: 'ch2-qc-8',
      tag: 'True / False',
      midtermStyle: true,
      question: 'In Java, the expression 5 / 2 evaluates to 2.5.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Both 5 and 2 are integers, so Java performs integer division and truncates the decimal part to 2. Use 5.0 / 2 for 2.5.',
    },
  ],
};
