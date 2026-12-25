export const ch6 = {
  id: 'ch6',
  number: 6,
  shortTitle: 'Methods',
  title: 'Methods & Overloading',
  subtitle: 'Defining reusable methods, return types, pass-by-value, overloading signatures, and variable scope.',
  accent: '#8b5cf6',
  estimatedMinutes: 25,
  sections: [
    {
      id: 'ch6-s1',
      title: '1. Defining & Calling Methods',
      summary: 'A method groups reusable statements under one name. Every header defines modifiers, return type, name, and formal parameters.',
      table: {
        headers: ['Part', 'Meaning', 'Example (max)'],
        rows: [
          ['Modifiers', 'Access & class ownership', 'public static'],
          ['Return Type', 'Data type returned (or void for none)', 'int / double / boolean / void'],
          ['Method Signature', 'Method name + parameter list (type, count, order)', 'max(int num1, int num2)'],
          ['Formal Parameters', 'Placeholder variables in the header', 'int num1, int num2'],
          ['Arguments', 'Actual values passed when calling', 'max(3, 4)'],
        ],
      },
      codeExample: {
        filename: 'TestMax.java',
        code: `public static int max(int num1, int num2) {
  if (num1 > num2)
    return num1;
  else
    return num2;
}
// Calling a value-returning method:
int larger = max(3, 4); // 4
// Calling a void method:
System.out.println("Hello");`,
      },
      trap: {
        title: 'Every Path in a Value-Returning Method MUST Return!',
        body: 'If you write if (n > 0) return 1; else if (n == 0) return 0; else if (n < 0) return -1;, Java fails to compile because the compiler thinks a path might fall through! Change the final else if to else.',
      },
    },
    {
      id: 'ch6-s2',
      title: '2. Passing Arguments by Value',
      summary: 'When calling a method with primitive arguments, Java copies the VALUES in order — changing the parameter does NOT alter the caller’s variable.',
      bullets: [
        'Parameter order association: arguments MUST match the parameter order and compatible types.',
        'Passing printMessage(25) when the parameter is String s causes a compile error.',
        'The return statement immediately exits the method and hands control back to the caller.',
      ],
      codeExample: {
        filename: 'Increment.java',
        code: `public class Increment {
  public static void main(String[] args) {
    int x = 1;
    increment(x);
    System.out.println("After call, x is " + x); // Still 1!
  }
  public static void increment(int n) {
    n++; // Changes ONLY local copy n
    System.out.println("n inside is " + n); // 2
  }
}`,
      },
    },
    {
      id: 'ch6-s3',
      title: '3. Method Overloading',
      summary: 'Two or more methods in the same class can share the same name as long as their parameter lists differ.',
      bullets: [
        'Allowed differences: number of parameters, parameter types, or parameter order.',
        'NOT allowed: differing ONLY by return type (e.g., void method(int x) vs int method(int y) → compile error!).',
        'Java selects the MOST specific match: given m(double, double) and m(int, double), calling m(4, 5) invokes m(int, double)!',
      ],
      codeExample: {
        filename: 'OverloadMax.java',
        code: `public static int max(int a, int b) { ... }
public static double max(double a, double b) { ... }
public static double max(double a, double b, double c) {
  return max(max(a, b), c);
}`,
      },
    },
    {
      id: 'ch6-s4',
      title: '4. Scope of Local Variables',
      summary: 'A variable declared inside a method or block only exists until that block’s closing brace }.',
      bullets: [
        'Local variables MUST be initialized before you read them.',
        'A parameter acts like a local variable spanning the whole method body.',
        'You MAY declare int i in two separate (non-nested) for loops inside the same method.',
        'You CANNOT redeclare int i inside a block nested within another block where i is already declared.',
      ],
      tip: {
        title: 'Why Methods Matter',
        body: 'Breaking big programs into focused methods lets you reuse code (like isPrime or getAverage), test pieces independently, and keep main() easy to read.',
      },
    },
  ],
  codeLabs: [
    {
      id: 'ch6-lab-1',
      title: 'Complete isPositive(int n)',
      prompt: 'Fill in the missing return type and return statement so isPositive returns true when n is greater than 0, and false otherwise.',
      difficulty: 'Easy',
      filename: 'PositiveCheck.java',
      starterCode: `public class PositiveCheck {
  public static _____ isPositive(int n) {
    return _________;
  }
}`,
      hint: 'A true/false method uses return type boolean, and the condition itself is n > 0.',
      solution: `public class PositiveCheck {
  public static boolean isPositive(int n) {
    return n > 0;
  }
}`,
      expectedOutput: 'isPositive(5) → true, isPositive(-2) → false',
      wrongOutput: 'Replace _____ with boolean and _________ with n > 0.',
      checks: [
        {
          id: 'ret-type',
          label: 'Return type is boolean',
          test: (_, c) => /public\s+static\s+boolean\s+isPositive\s*\(\s*int\s+n\s*\)/.test(c),
          failHint: 'Use: public static boolean isPositive(int n)',
        },
        {
          id: 'ret-expr',
          label: 'Returns n > 0;',
          test: (_, c) => /return\s+\(?\s*n\s*>\s*0\s*\)?\s*;/.test(c),
          failHint: 'Write: return n > 0;',
        },
      ],
    },
    {
      id: 'ch6-lab-2',
      title: 'Complete calculateDiscount()',
      prompt: 'Implement calculateDiscount(double price, double percent) to return the final price after applying the discount percentage (e.g., calculateDiscount(100, 20) → 80.0).',
      difficulty: 'Easy',
      filename: 'Discount.java',
      starterCode: `public class Discount {
  public static double calculateDiscount(double price, double percent) {
    // Return final price after discount

  }
}`,
      hint: 'Subtract the discount amount: return price - (price * percent / 100);',
      solution: `public class Discount {
  public static double calculateDiscount(double price, double percent) {
    return price - (price * percent / 100);
  }
}`,
      expectedOutput: 'calculateDiscount(100, 20) → 80.0',
      wrongOutput: 'Return price - (price * percent / 100);',
      checks: [
        {
          id: 'hdr',
          label: 'Keeps method header public static double calculateDiscount(double price, double percent)',
          test: (_, c) => /public\s+static\s+double\s+calculateDiscount\s*\(\s*double\s+price\s*,\s*double\s+percent\s*\)/.test(c),
          failHint: 'Keep the exact method signature provided.',
        },
        {
          id: 'formula',
          label: 'Returns discounted price formula',
          test: (_, c) =>
            /return\s+price\s*-\s*\(?\s*price\s*\*\s*percent\s*\/\s*100(?:\.0)?\s*\)?\s*;/.test(c) ||
            /return\s+price\s*-\s*\(\s*percent\s*\/\s*100(?:\.0)?\s*\*\s*price\s*\)\s*;/.test(c) ||
            /return\s+price\s*\*\s*\(\s*1(?:\.0)?\s*-\s*percent\s*\/\s*100(?:\.0)?\s*\)\s*;/.test(c),
          failHint: 'Write: return price - (price * percent / 100);',
        },
      ],
    },
    {
      id: 'ch6-lab-3',
      title: 'Fix Missing Return Path in sign(int n)',
      prompt: 'Java refuses to compile sign(int n) because it thinks a branch might not return a value. Fix the final branch so the compiler sees a guaranteed return.',
      difficulty: 'Easy',
      filename: 'SignMethod.java',
      starterCode: `public class SignMethod {
  public static int sign(int n) {
    if (n > 0)
      return 1;
    else if (n == 0)
      return 0;
    else if (n < 0)
      return -1;
  }
}`,
      hint: 'Change else if (n < 0) to plain else.',
      solution: `public class SignMethod {
  public static int sign(int n) {
    if (n > 0)
      return 1;
    else if (n == 0)
      return 0;
    else
      return -1;
  }
}`,
      expectedOutput: 'Compiles cleanly! sign(-5) → -1, sign(0) → 0, sign(8) → 1',
      wrongOutput: 'Compile error: missing return statement.',
      checks: [
        {
          id: 'no-else-if-neg',
          label: 'Removes unnecessary if (n < 0) so final branch is plain else',
          test: (_, c) => /else\s+return\s+-1\s*;|else\s*\{\s*return\s+-1\s*;\s*\}/.test(c) && !/else\s+if\s*\(\s*n\s*<\s*0\s*\)/.test(c),
          failHint: 'Replace else if (n < 0) with else.',
        },
      ],
    },
    {
      id: 'ch6-lab-4',
      title: 'Write isPrime(int n) (Exam Method)',
      examStyle: 'Exam Style',
      prompt: 'Implement a complete isPrime(int n) method following the requirements below.',
      instructions: [
        'Declare public static boolean isPrime(int n).',
        'If n <= 1 (or n < 2), return false immediately.',
        'Loop i from 2 while i < n; if n % i == 0, return false.',
        'After the loop finishes with no divisors found, return true.',
      ],
      difficulty: 'Medium',
      filename: 'PrimeCheck.java',
      starterCode: `public class PrimeCheck {
  // Write public static boolean isPrime(int n) here

}`,
      hint: 'Start with if (n < 2) return false; then loop for (int i = 2; i < n; i++) checking if (n % i == 0) return false; then return true;',
      solution: `public class PrimeCheck {
  public static boolean isPrime(int n) {
    if (n < 2)
      return false;
    for (int i = 2; i < n; i++) {
      if (n % i == 0)
        return false;
    }
    return true;
  }
}`,
      expectedOutput: 'isPrime(7) → true, isPrime(10) → false, isPrime(1) → false',
      wrongOutput: 'Check every failed requirement above.',
      checks: [
        {
          id: 'hdr',
          label: '1. Declares public static boolean isPrime(int n)',
          test: (_, c) => /public\s+static\s+boolean\s+isPrime\s*\(\s*int\s+n\s*\)/.test(c),
          failHint: 'Write: public static boolean isPrime(int n) { ... }',
        },
        {
          id: 'base',
          label: '2. Handles n < 2 (or n <= 1) by returning false',
          test: (_, c) => /if\s*\(\s*(?:n\s*<\s*2|n\s*<=\s*1)\s*\)[\s\S]{0,25}return\s+false\s*;/.test(c),
          failHint: 'Add: if (n < 2) return false;',
        },
        {
          id: 'loop',
          label: '3. Loops i from 2 to < n checking n % i == 0',
          test: (_, c) => /for\s*\(\s*int\s+i\s*=\s*2\s*;\s*i\s*<\s*n\s*;\s*(?:i\+\+|\+\+i)\s*\)/.test(c) && /n\s*%\s*i\s*==\s*0/.test(c),
          failHint: 'Use for (int i = 2; i < n; i++) and check if (n % i == 0) return false;',
        },
        {
          id: 'ret-true',
          label: '4. Returns true after the loop',
          test: (_, c) => /return\s+true\s*;/.test(c),
          failHint: 'Add return true; after the closing brace of the for loop.',
        },
      ],
    },
  ],
  predictOutputs: [
    {
      id: 'ch6-out-1',
      title: 'Pass-by-Value (Increment.java)',
      prompt: 'Type all 3 printed lines exactly.',
      code: `public class Increment {
  public static void main(String[] args) {
    int x = 1;
    System.out.println("Before: " + x);
    increment(x);
    System.out.println("After: " + x);
  }
  public static void increment(int n) {
    n++;
    System.out.println("Inside: " + n);
  }
}`,
      expectedOutput: 'Before: 1\nInside: 2\nAfter: 1',
      multiline: true,
      explanation: 'Java passes primitives by value! n is a copy of x, so incrementing n to 2 leaves x equal to 1 in main().',
    },
    {
      id: 'ch6-out-2',
      title: 'Calling a Method Twice',
      prompt: 'Type the 2 printed numbers (one per line).',
      code: `public class Test {
  public static int calculate(int x, int y) {
    return x * y + 2;
  }
  public static void main(String[] args) {
    int a = calculate(3, 4);
    int b = calculate(2, 5);
    System.out.println(a);
    System.out.println(b);
  }
}`,
      expectedOutput: '14\n12',
      multiline: true,
      explanation: 'calculate(3, 4) = 12 + 2 = 14. calculate(2, 5) = 10 + 2 = 12.',
    },
    {
      id: 'ch6-out-3',
      title: 'Tracing isPrime()',
      prompt: 'Type the 3 boolean outputs (one per line).',
      code: `System.out.println(isPrime(7));
System.out.println(isPrime(10));
System.out.println(isPrime(1));`,
      expectedOutput: 'true\nfalse\nfalse',
      multiline: true,
      explanation: '7 has no divisors in 2..6 (true). 10 is divisible by 2 (false). 1 is less than 2 (false).',
    },
    {
      id: 'ch6-out-4',
      title: 'Midterm Question · void Method Loop',
      prompt: 'What is the output of the following program?',
      code: `public class Test1 {
  public static void main(String[] args) {
    printMessage("Java", 3);
  }
  public static void printMessage(String message, int n) {
    for (int i = 1; i <= n; i++) {
      System.out.print(message + " ");
    }
  }
}`,
      expectedOutput: 'Java Java Java',
      multiline: false,
      explanation: 'printMessage prints "Java " three times on the same line using print().',
    },
  ],
  bugHunters: [
    {
      id: 'ch6-bug-1',
      title: 'Wrong Return Type',
      prompt: 'Click the line causing a lossy conversion compile error.',
      code: `public class Test {
  public static int calculateAverage(int a, int b) {
    return (a + b) / 2.0;
  }
  public static void main(String[] args) {
    System.out.println(calculateAverage(10, 20));
  }
}`,
      bugLine: 3,
      fixCode: '  public static double calculateAverage(int a, int b) { // or cast return',
      hint: 'Dividing by 2.0 produces a double, not an int!',
      explanation: 'The method promises to return int, but (a + b) / 2.0 evaluates to a double. Change the return type to double.',
    },
    {
      id: 'ch6-bug-2',
      title: 'Missing Return Statement',
      prompt: 'Click the method header that fails because not all paths return a boolean.',
      code: `public class Test {
  public static boolean isEven(int n) {
    if (n % 2 == 0)
      return true;
  }
  public static void main(String[] args) {
    System.out.println(isEven(8));
  }
}`,
      bugLine: 2,
      fixCode: '  // Add: return false; after the if statement',
      hint: 'What gets returned if n is odd (e.g., 7)?',
      explanation: 'When n % 2 == 0 is false, isEven() reaches the end without returning a boolean — compile error!',
    },
    {
      id: 'ch6-bug-3',
      title: 'Invalid Method Overloading',
      prompt: 'Click the duplicate method header rejected by the compiler.',
      code: `public class Test {
  public static void method(int x) {
  }
  public static int method(int y) {
    return y;
  }
}`,
      bugLine: 4,
      fixCode: '  public static int method(double y) { // Change parameter list!',
      hint: 'Does the return type count as part of a method signature?',
      explanation: 'Overloaded methods MUST have different parameter lists. Changing only the return type (void → int) is illegal.',
    },
    {
      id: 'ch6-bug-4',
      title: 'Variable Redeclared in Nested Block',
      prompt: 'Click the illegal nested declaration line.',
      code: `public class Test {
  public static void method2() {
    int i = 1;
    int sum = 0;
    for (int i = 1; i < 10; i++) {
      sum += i;
    }
  }
}`,
      bugLine: 5,
      fixCode: '    for (i = 1; i < 10; i++) { // Reuse i, or rename loop var to j',
      hint: 'Look at line 3 and line 5: is i already in scope?',
      explanation: 'You cannot declare local variable i twice in nested blocks inside the same method.',
    },
  ],
  quickChecks: [
    {
      id: 'ch6-qc-1',
      tag: 'Output Trace',
      midtermStyle: true,
      question: 'What value is returned by mystery(4)?',
      code: `public static int mystery(int x) {
  int result = 1;
  for (int i = 1; i <= x; i++)
    result *= i;
  return result;
}
System.out.println(mystery(4));`,
      options: ['24', '16', '10', '4'],
      correctIndex: 0,
      explanation: 'mystery(4) multiplies 1 × 1 × 2 × 3 × 4 = 24 (factorial of 4).',
    },
    {
      id: 'ch6-qc-2',
      tag: 'Output Trace',
      midtermStyle: true,
      question: 'What value is shown on the screen for x?',
      code: `public static int calculate(int a, int b) {
  return a * 2 + b;
}
int x = calculate(5, 3);
System.out.println(x);`,
      options: ['11', '13', '16', '25'],
      correctIndex: 1,
      explanation: 'a = 5, b = 3 → 5 * 2 + 3 = 10 + 3 = 13.',
    },
    {
      id: 'ch6-qc-3',
      tag: 'Fill in the Blank',
      midtermStyle: true,
      question: 'Which return type is most appropriate for a method that calculates and returns the average of two numbers?',
      code: `public static _______ average(double a, double b) {
  return (a + b) / 2;
}`,
      options: ['void', 'int', 'double', 'boolean'],
      correctIndex: 2,
      explanation: 'An average can have decimals (e.g., 5.5), so the method should return double.',
    },
    {
      id: 'ch6-qc-4',
      tag: 'What is Wrong?',
      midtermStyle: true,
      question: 'Given printMessage(String s), square(int n), average(double a, double b), and isEven(int n), which method call is INVALID?',
      code: `A. square(7)
B. average(5.5, 6.5)
C. isEven(10)
D. printMessage(25)`,
      options: ['square(7)', 'average(5.5, 6.5)', 'isEven(10)', 'printMessage(25)'],
      correctIndex: 3,
      explanation: 'printMessage expects a String, NOT an int like 25! Pass "25" instead.',
    },
    {
      id: 'ch6-qc-5',
      tag: 'MCQ',
      midtermStyle: true,
      question: 'Given both overloaded definitions below, which method is invoked for double z = m(4, 5);?',
      code: `public static double m(double x, double y)
public static double m(int x, double y)`,
      options: [
        'm(double x, double y)',
        'm(int x, double y)',
        'Ambiguous compile error',
        'Neither method matches',
      ],
      correctIndex: 1,
      explanation: 'Argument 4 is an int (exact match for first parameter int x), and 5 widens to double y — so m(int x, double y) is more specific!',
    },
    {
      id: 'ch6-qc-6',
      tag: 'True / False',
      midtermStyle: true,
      question: 'When a primitive argument (like int x) is changed inside a method, the original variable in main() also changes.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Primitive types are passed by value (a copy is sent), so the original variable in main() is untouched.',
    },
  ],
};
