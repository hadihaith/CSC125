export const ch7 = {
  id: 'ch7',
  number: 7,
  shortTitle: '1D Arrays',
  title: 'Single-Dimensional Arrays',
  subtitle: 'Fixed-size lists, foreach loops, copying vs references, linear/binary search, selection sort, and Arrays helpers.',
  accent: '#0ea5e9',
  estimatedMinutes: 30,
  sections: [
    {
      id: 'ch7-s1',
      title: '1. Declaring, Creating & Default Values',
      summary: 'An array stores multiple values of the SAME data type under one variable name. Once created, its size is fixed forever.',
      table: {
        headers: ['Element Type', 'Default Value (after new)', 'Example'],
        rows: [
          ['byte / short / int / long', '0', 'int[] a = new int[3]; // 0, 0, 0'],
          ['float / double', '0.0', 'double[] d = new double[4];'],
          ['char', "'\\u0000' (null char)", 'char[] c = new char[3];'],
          ['boolean', 'false', 'boolean[] b = new boolean[3];'],
        ],
      },
      bullets: [
        'Preferred syntax: double[] myList = new double[10]; (indexes 0 to 9).',
        'myList.length returns the TOTAL number of elements (NOT the last index!).',
        'A char[] array prints directly as a String: System.out.println(city); → Dallas.',
      ],
      trap: {
        title: 'Do NOT Split an Array Initializer Across Two Lines!',
        body: 'double[] myList = {1.9, 2.9, 3.4}; is valid. Writing double[] myList; on one line and myList = {1.9, 2.9, 3.4}; on the next is a compile error!',
      },
    },
    {
      id: 'ch7-s2',
      title: '2. Processing Arrays & Foreach Loops',
      summary: 'Use regular for loops to modify elements or go backwards; use foreach loops to cleanly read every element in order.',
      codeExample: {
        filename: 'ArrayPatterns.java',
        code: `// Find max value
double max = myList[0];
for (int i = 1; i < myList.length; i++) {
  if (myList[i] > max) max = myList[i];
}
// Shift left (rotate)
double temp = myList[0];
for (int i = 1; i < myList.length; i++)
  myList[i - 1] = myList[i];
myList[myList.length - 1] = temp;
// Foreach (read-only!)
for (double e : myList)
  System.out.println(e);`,
      },
      tip: {
        title: 'Subtract 1 for 1-Based Lookups',
        body: 'For months (1–12), access months[monthNumber - 1] because array indexes start at 0!',
      },
    },
    {
      id: 'ch7-s3',
      title: '3. Copying Arrays & Passing/Returning Arrays',
      summary: 'Array variables store REFERENCES (memory addresses), NOT the elements themselves.',
      bullets: [
        'list2 = list1; does NOT copy elements — both variables point to the SAME array!',
        '3 real ways to copy: (1) a for loop copying each element, (2) System.arraycopy(src, 0, dst, 0, src.length), or (3) int[] copy = src.clone();.',
        'Passing an array to a method passes a copy of its REFERENCE → modifying numbers[0] inside the method modifies the original array!',
        'Passing a single primitive element (swap(a[0], a[1])) passes only a VALUE copy → does NOT swap the array!',
      ],
    },
    {
      id: 'ch7-s4',
      title: '4. Searching, Sorting & java.util.Arrays',
      summary: 'Know how Linear Search, Binary Search, Selection Sort, and the Arrays utility class work.',
      table: {
        headers: ['Algorithm / Method', 'Requires Sorted?', 'Key Behavior / Return Value'],
        rows: [
          ['Linear Search', 'No', 'Checks one by one; returns first index or -1 if missing'],
          ['Binary Search', 'YES (ascending!)', 'Halves range; missing key returns -(insertionPos) - 1'],
          ['Selection Sort', 'No', 'Finds smallest remaining item and swaps into position i'],
          ['Arrays.sort(arr)', 'No', 'Sorts ascending (chars sorted by Unicode value!)'],
          ['Arrays.equals(a, b)', 'No', 'true if same elements in the EXACT same order'],
          ['Arrays.fill(arr, 1, 5, 8)', 'No', 'Fills index 1..4 (end index 5 excluded!) with 8'],
          ['Arrays.toString(arr)', 'No', 'Returns printable "[2, 4, 7, 10]"'],
        ],
      },
    },
  ],
  codeLabs: [
    {
      id: 'ch7-lab-1',
      title: 'Write findAverage(int[] numbers)',
      prompt: 'Complete findAverage so it sums all elements in numbers and returns the average as a double (avoid integer division!).',
      difficulty: 'Easy',
      filename: 'ArrayAverage.java',
      starterCode: `public class ArrayAverage {
  public static double findAverage(int[] numbers) {
    int sum = 0;
    // Loop through numbers, add to sum, return (double) average

  }
}`,
      hint: 'Cast sum to double when dividing: return (double) sum / numbers.length;',
      solution: `public class ArrayAverage {
  public static double findAverage(int[] numbers) {
    int sum = 0;
    for (int i = 0; i < numbers.length; i++) {
      sum += numbers[i];
    }
    return (double) sum / numbers.length;
  }
}`,
      expectedOutput: 'findAverage({10, 20, 30, 40, 50}) → 30.0',
      wrongOutput: 'Loop with i < numbers.length and cast sum to (double) before dividing.',
      checks: [
        {
          id: 'loop',
          label: 'Loops over numbers using i < numbers.length',
          test: (_, c) => /for\s*\(\s*int\s+i\s*=\s*0\s*;\s*i\s*<\s*numbers\.length\s*;\s*(?:i\+\+|\+\+i)\s*\)/.test(c),
          failHint: 'Write: for (int i = 0; i < numbers.length; i++)',
        },
        {
          id: 'sum',
          label: 'Adds numbers[i] into sum',
          test: (_, c) => /sum\s*\+=\s*numbers\s*\[\s*i\s*\]\s*;|sum\s*=\s*sum\s*\+\s*numbers\s*\[\s*i\s*\]\s*;/.test(c),
          failHint: 'Add: sum += numbers[i]; inside the loop.',
        },
        {
          id: 'ret',
          label: 'Returns (double) sum / numbers.length;',
          test: (_, c) => /return\s+\(\s*double\s*\)\s*sum\s*\/\s*numbers\.length\s*;/.test(c),
          failHint: 'Cast sum to double: return (double) sum / numbers.length;',
        },
      ],
    },
    {
      id: 'ch7-lab-2',
      title: 'Fix In-Place Array Reverse Bug',
      prompt: 'Right now the loop condition i < list.length swaps every pair TWICE, leaving the array unchanged! Fix the loop condition so it stops at the middle.',
      difficulty: 'Easy',
      filename: 'ReverseInPlace.java',
      starterCode: `public class ReverseInPlace {
  public static void reverse(int[] list) {
    for (int i = 0, j = list.length - 1; i < list.length; i++, j--) {
      int temp = list[i];
      list[i] = list[j];
      list[j] = temp;
    }
  }
}`,
      hint: 'Change i < list.length to i < j (or i < list.length / 2).',
      solution: `public class ReverseInPlace {
  public static void reverse(int[] list) {
    for (int i = 0, j = list.length - 1; i < j; i++, j--) {
      int temp = list[i];
      list[i] = list[j];
      list[j] = temp;
    }
  }
}`,
      expectedOutput: '{1, 2, 3, 5, 4} → {4, 5, 3, 2, 1}',
      simulateOutput: (_, c, ok) =>
        ok
          ? '{4, 5, 3, 2, 1}'
          : '{1, 2, 3, 5, 4}  <-- BUG! Pairs were swapped twice and restored!',
      checks: [
        {
          id: 'stop-mid',
          label: 'Stops at the middle (i < j or i < list.length / 2)',
          test: (_, c) => /i\s*<\s*j\b|i\s*<\s*list\.length\s*\/\s*2\b/.test(c),
          failHint: 'Replace i < list.length with i < j (or i < list.length / 2).',
        },
      ],
    },
    {
      id: 'ch7-lab-3',
      title: 'Write linearSearch(int[] list, int key)',
      prompt: 'Return the index of the first occurrence of key in list, or -1 if key is not found.',
      difficulty: 'Easy',
      filename: 'LinearSearch.java',
      starterCode: `public class LinearSearch {
  public static int linearSearch(int[] list, int key) {
    // Check each element; return i if found, -1 if not

  }
}`,
      hint: 'Loop i from 0 to < list.length. If (key == list[i]) return i; After the loop, return -1;',
      solution: `public class LinearSearch {
  public static int linearSearch(int[] list, int key) {
    for (int i = 0; i < list.length; i++) {
      if (key == list[i])
        return i;
    }
    return -1;
  }
}`,
      expectedOutput: 'linearSearch({1, 4, 4, 2, 5, -3}, 4) → 1 | (-4) → -1',
      wrongOutput: 'Return i when matched and return -1 after the loop.',
      checks: [
        {
          id: 'loop',
          label: 'Loops i from 0 while i < list.length',
          test: (_, c) => /for\s*\(\s*int\s+i\s*=\s*0\s*;\s*i\s*<\s*list\.length\s*;\s*(?:i\+\+|\+\+i)\s*\)/.test(c),
          failHint: 'Use: for (int i = 0; i < list.length; i++)',
        },
        {
          id: 'match',
          label: 'Returns i when list[i] == key (or key == list[i])',
          test: (_, c) => /(?:key\s*==\s*list\s*\[\s*i\s*\]|list\s*\[\s*i\s*\]\s*==\s*key)[\s\S]{0,25}return\s+i\s*;/.test(c),
          failHint: 'Check if (list[i] == key) return i;',
        },
        {
          id: 'not-found',
          label: 'Returns -1 when not found',
          test: (_, c) => /return\s+-1\s*;/.test(c),
          failHint: 'Add return -1; after the loop finishes.',
        },
      ],
    },
    {
      id: 'ch7-lab-4',
      title: 'Sort & Print with Arrays Class (Exam Task)',
      examStyle: 'Exam Style',
      prompt: 'Use java.util.Arrays to sort and display the array {8, 3, 12, 5, 2}.',
      instructions: [
        'Import java.util.Arrays;',
        'Declare int[] numbers = {8, 3, 12, 5, 2}; inside main().',
        'Sort numbers in ascending order using Arrays.sort(numbers);',
        'Print the sorted array using System.out.println(Arrays.toString(numbers));',
      ],
      difficulty: 'Easy',
      filename: 'SearchAndSort.java',
      starterCode: `// Import java.util.Arrays and write SearchAndSort
public class SearchAndSort {
  public static void main(String[] args) {

  }
}`,
      hint: 'Add import java.util.Arrays; at line 1, declare the array, call Arrays.sort(numbers); and print Arrays.toString(numbers).',
      solution: `import java.util.Arrays;
public class SearchAndSort {
  public static void main(String[] args) {
    int[] numbers = {8, 3, 12, 5, 2};
    Arrays.sort(numbers);
    System.out.println(Arrays.toString(numbers));
  }
}`,
      expectedOutput: '[2, 3, 5, 8, 12]',
      wrongOutput: 'Check all 4 numbered requirements above.',
      checks: [
        {
          id: 'imp',
          label: '1. Imports java.util.Arrays;',
          test: (_, c) => /import\s+java\.util\.(?:Arrays|\*)\s*;/.test(c),
          failHint: 'Add import java.util.Arrays; at the top.',
        },
        {
          id: 'decl',
          label: '2. Declares int[] numbers = {8, 3, 12, 5, 2};',
          test: (_, c) => /int\s*\[\s*\]\s*numbers\s*=\s*\{\s*8\s*,\s*3\s*,\s*12\s*,\s*5\s*,\s*2\s*\}\s*;/.test(c),
          failHint: 'Declare: int[] numbers = {8, 3, 12, 5, 2};',
        },
        {
          id: 'sort',
          label: '3. Calls Arrays.sort(numbers);',
          test: (_, c) => /Arrays\.sort\s*\(\s*numbers\s*\)\s*;/.test(c),
          failHint: 'Sort using Arrays.sort(numbers); (not numbers.sort()!).',
        },
        {
          id: 'print',
          label: '4. Displays with Arrays.toString(numbers)',
          test: (_, c) => /Arrays\.toString\s*\(\s*numbers\s*\)/.test(c),
          failHint: 'Use System.out.println(Arrays.toString(numbers));',
        },
      ],
    },
  ],
  predictOutputs: [
    {
      id: 'ch7-out-1',
      title: 'Sum Greater Than 10 & Update',
      prompt: 'Type all 3 printed lines exactly.',
      code: `int[] numbers = {5, 10, 15, 20, 25};
int sum = 0;
for (int i = 0; i < numbers.length; i++) {
  if (numbers[i] > 10)
    sum += numbers[i];
}
numbers[1] = 30;
System.out.println("Sum = " + sum);
System.out.println("Element = " + numbers[1]);
System.out.println("Length = " + numbers.length);`,
      expectedOutput: 'Sum = 60\nElement = 30\nLength = 5',
      multiline: true,
      explanation: '15 + 20 + 25 = 60. numbers[1] becomes 30. Length is 5 elements.',
    },
    {
      id: 'ch7-out-2',
      title: 'Primitive vs Array Passed to Method',
      prompt: 'Type the 2 printed lines.',
      code: `public class TestArrayArguments {
  public static void main(String[] args) {
    int x = 1;
    int[] y = new int[10];
    m(x, y);
    System.out.println("x is " + x);
    System.out.println("y[0] is " + y[0]);
  }
  public static void m(int number, int[] numbers) {
    number = 1001;
    numbers[0] = 5555;
  }
}`,
      expectedOutput: 'x is 1\ny[0] is 5555',
      multiline: true,
      explanation: 'x is copied by value so it stays 1. y passes its reference, so changing numbers[0] changes y[0] to 5555!',
    },
    {
      id: 'ch7-out-3',
      title: 'Foreach Conditional Sum',
      prompt: 'What single number is printed?',
      code: `int[] x = {3, 6, 9, 12};
int sum = 0;
for (int n : x) {
  if (n > 6)
    sum += n;
}
System.out.println(sum);`,
      expectedOutput: '21',
      multiline: false,
      explanation: 'Only 9 and 12 are strictly greater than 6 → 9 + 12 = 21.',
    },
    {
      id: 'ch7-out-4',
      title: 'Sorting a char Array (Unicode Order)',
      prompt: 'Type the 6 characters separated by spaces.',
      code: `char[] chars = {'a', 'A', '4', 'F', 'D', 'P'};
java.util.Arrays.sort(chars);
for (int i = 0; i < chars.length; i++)
  System.out.print(chars[i] + " ");`,
      expectedOutput: '4 A D F P a',
      multiline: false,
      explanation: "In Unicode, digits ('4'=52) come before uppercase ('A'=65, 'D'=68, 'F'=70, 'P'=80), which come before lowercase ('a'=97)!",
    },
    {
      id: 'ch7-out-5',
      title: 'Arrays.sort & Arrays.toString',
      prompt: 'Type the exact output printed (include brackets & commas).',
      code: `int[] numbers = {9, 3, 7, 1, 5};
java.util.Arrays.sort(numbers);
System.out.println(java.util.Arrays.toString(numbers));`,
      expectedOutput: '[1, 3, 5, 7, 9]',
      multiline: false,
      explanation: 'Arrays.sort sorts in ascending order, and Arrays.toString formats elements in [a, b, c] style.',
    },
  ],
  bugHunters: [
    {
      id: 'ch7-bug-1',
      title: 'Split Array Initializer',
      prompt: 'Click the illegal line that fails to compile.',
      code: `public class Test {
  public static void main(String[] args) {
    double[] myList;
    myList = {1.9, 2.9, 3.4, 3.5};
    System.out.println(myList[0]);
  }
}`,
      bugLine: 4,
      fixCode: '    double[] myList = {1.9, 2.9, 3.4, 3.5}; // Must be in one statement!',
      hint: 'Can you use { ... } shorthand after the declaration statement?',
      explanation: 'Shorthand initializer {...} MUST be combined with the variable declaration on one line.',
    },
    {
      id: 'ch7-bug-2',
      title: 'ArrayIndexOutOfBoundsException',
      prompt: 'Click the line that causes an out-of-bounds crash.',
      code: `public class Test {
  public static void main(String[] args) {
    int[] numbers = {5, 10, 15};
    for (int i = 0; i <= numbers.length; i++) {
      System.out.println(numbers[i]);
    }
  }
}`,
      bugLine: 4,
      fixCode: '    for (int i = 0; i < numbers.length; i++) {',
      hint: 'What are the valid indexes for a 3-element array?',
      explanation: 'Valid indexes are 0, 1, 2. Using <= tries to access numbers[3], which crashes at runtime.',
    },
    {
      id: 'ch7-bug-3',
      title: 'Reverse Swaps Every Pair Twice',
      prompt: 'Click the line that undoes the reversal.',
      code: `public class Test {
  public static void main(String[] args) {
    int[] list = {1, 2, 3, 5, 4};
    for (int i = 0, j = list.length - 1; i < list.length; i++, j--) {
      int temp = list[i];
      list[i] = list[j];
      list[j] = temp;
    }
  }
}`,
      bugLine: 4,
      fixCode: '    for (int i = 0, j = list.length - 1; i < j; i++, j--) {',
      hint: 'How far should i move before stopping?',
      explanation: 'When i runs all the way to list.length - 1, every pair is swapped twice, returning the array to its original order!',
    },
    {
      id: 'ch7-bug-4',
      title: 'Reference Copy Instead of Cloning',
      prompt: 'Click the line that fails to create an independent copy of list1.',
      code: `public class Test {
  public static void main(String[] args) {
    int[] list1 = {10, 20, 30};
    int[] list2 = list1;
    list2[0] = 99;
    System.out.println(list1[0]); // Prints 99!
  }
}`,
      bugLine: 4,
      fixCode: '    int[] list2 = list1.clone();',
      hint: 'What does = actually copy for array variables?',
      explanation: 'list2 = list1 copies ONLY the reference, so both variables point to the same array in memory. Use .clone() or a loop!',
    },
  ],
  quickChecks: [
    {
      id: 'ch7-qc-1',
      tag: 'True / False',
      midtermStyle: true,
      question: 'The size of an array can be changed after it is created.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Java arrays have a fixed size once created with new.',
    },
    {
      id: 'ch7-qc-2',
      tag: 'True / False',
      midtermStyle: true,
      question: 'The length property returns the last index of an array.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! length returns the TOTAL number of elements; the last valid index is length - 1.',
    },
    {
      id: 'ch7-qc-3',
      tag: 'True / False',
      midtermStyle: true,
      question: 'Binary search can be applied to an unsorted array.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Binary search requires the array to be sorted in ascending order first.',
    },
    {
      id: 'ch7-qc-4',
      tag: 'Output Trace',
      midtermStyle: true,
      question: 'What does Arrays.binarySearch(list, 12) return?',
      code: `int[] list = {2, 4, 7, 10, 11, 45, 50, 59, 60, 66, 69, 70, 79};
System.out.println(java.util.Arrays.binarySearch(list, 12));`,
      options: ['-1', '-5', '-6', '5'],
      correctIndex: 2,
      explanation: '12 is not found; its insertion position is index 5 (between 11 at index 4 and 45 at index 5). Java returns -(insertionPos) - 1 = -5 - 1 = -6.',
    },
    {
      id: 'ch7-qc-5',
      tag: 'Fill in the Blank',
      midtermStyle: true,
      question: 'Which statement correctly sorts an integer array in ascending order?',
      code: `java.util.Arrays._______(numbers);`,
      options: ['sort', 'search', 'order', 'compare'],
      correctIndex: 0,
      explanation: 'Arrays.sort(numbers) sorts the array in ascending order. (numbers.sort() does NOT exist!)',
    },
    {
      id: 'ch7-qc-6',
      tag: 'Output Trace',
      midtermStyle: true,
      question: 'What is printed for list2 after Arrays.fill(list2, 1, 5, 8)?',
      code: `int[] list2 = {2, 4, 7, 7, 7, 10};
java.util.Arrays.fill(list2, 1, 5, 8);
for (int n : list2) System.out.print(n + " ");`,
      options: ['2 8 8 8 8 8', '2 8 8 8 8 10', '8 8 8 8 8 10', '2 8 8 8 7 10'],
      correctIndex: 1,
      explanation: 'fill(list2, 1, 5, 8) replaces indexes 1, 2, 3, and 4 with 8 (index 5 is excluded!) → 2 8 8 8 8 10.',
    },
  ],
};
