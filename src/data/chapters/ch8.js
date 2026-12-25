export const ch8 = {
  id: 'ch8',
  number: 8,
  shortTitle: '2D Arrays',
  title: 'Two-Dimensional & 3D Arrays',
  subtitle: 'Tables/matrices, [row][col] indexing, ragged arrays, nested loops, column sums, methods, and 3D lengths.',
  accent: '#14b8a6',
  estimatedMinutes: 22,
  sections: [
    {
      id: 'ch8-s1',
      title: '1. 2D Array Basics & Indexing',
      summary: 'A 2D array is literally an array of 1D arrays — great for storing tables and matrices.',
      codeExample: {
        filename: 'MatrixBasics.java',
        code: `int[][] matrix = new int[3][4]; // 3 rows, 4 columns
matrix[1][2] = 7;               // Row index 1, Column index 2

int[][] x = {
  {1, 2, 3},
  {4, 5, 6}
};
System.out.println(x.length);    // 2 (number of rows)
System.out.println(x[0].length); // 3 (columns in row 0)
System.out.println(x[1][2]);     // 6`,
      },
      trap: {
        title: 'matrix.length Is ROWS, Not Total Elements!',
        body: 'For int[][] matrix = new int[3][4];, matrix.length is 3 (number of rows). Use matrix[i].length for the number of columns in row i. Never write matrix[1, 2] — always use two bracket pairs: matrix[1][2].',
      },
    },
    {
      id: 'ch8-s2',
      title: '2. Ragged Arrays',
      summary: 'Rows in a Java 2D array do NOT have to be the same length!',
      codeExample: {
        filename: 'RaggedArray.java',
        code: `int[][] triangleArray = new int[5][]; // 5 rows, cols TBD
triangleArray[0] = new int[5];
triangleArray[1] = new int[4];
triangleArray[2] = new int[3];
triangleArray[3] = new int[2];
triangleArray[4] = new int[1];`,
      },
      tip: {
        title: 'Always Use matrix[row].length in the Inner Loop',
        body: 'Using matrix[0].length crashes on shorter rows in a ragged array. Using matrix[row].length works safely on both rectangular AND ragged arrays!',
      },
    },
    {
      id: 'ch8-s3',
      title: '3. Processing 2D Arrays & Passing to Methods',
      summary: 'Use nested for loops to fill, print, shuffle, sum all elements, or sum by column.',
      codeExample: {
        filename: 'ColumnSum.java',
        code: `// Summing BY COLUMN (column loop is OUTER!)
for (int col = 0; col < matrix[0].length; col++) {
  int total = 0; // Reset for EACH column!
  for (int row = 0; row < matrix.length; row++) {
    total += matrix[row][col];
  }
  System.out.println("Sum for column " + col + " is " + total);
}`,
      },
      bullets: [
        'Passing to a method: public static int sum(int[][] m)',
        'Returning a 2D array from a method: public static int[][] getArray()',
        'To print a grid nicely, call System.out.println(); AFTER the inner column loop finishes.',
      ],
    },
    {
      id: 'ch8-s4',
      title: '4. Multidimensional (3D) Arrays',
      summary: 'The same bracket pattern extends to 3D arrays: blocks × rows × columns.',
      table: {
        headers: ['Expression for new int[2][2][5]', 'Value', 'Meaning'],
        rows: [
          ['x.length', '2', 'Number of blocks (1st dimension)'],
          ['x[0].length', '2', 'Number of rows in block 0'],
          ['x[0][0].length', '5', 'Number of columns in row 0 of block 0'],
          ['Total elements', '20', '2 × 2 × 5 = 20 integers'],
        ],
      },
    },
  ],
  codeLabs: [
    {
      id: 'ch8-lab-1',
      title: 'Declare 2D Array & Print Element 8',
      prompt: 'Declare and initialize matrix with {{1, 2, 3}, {4, 8, 6}}, then print the element 8 using its row and column indexes.',
      difficulty: 'Easy',
      filename: 'Access2D.java',
      starterCode: `public class Access2D {
  public static void main(String[] args) {
    // Declare matrix with row 0: 1, 2, 3 and row 1: 4, 8, 6

    // Print the value 8 using matrix[row][col]

  }
}`,
      hint: '8 is at row index 1 and column index 1 → matrix[1][1].',
      solution: `public class Access2D {
  public static void main(String[] args) {
    int[][] matrix = {
      {1, 2, 3},
      {4, 8, 6}
    };
    System.out.println(matrix[1][1]);
  }
}`,
      expectedOutput: '8',
      wrongOutput: 'Declare matrix with {{1, 2, 3}, {4, 8, 6}} and print matrix[1][1].',
      checks: [
        {
          id: 'init',
          label: 'Initializes int[][] matrix = {{1, 2, 3}, {4, 8, 6}};',
          test: (_, c) => /int\s*\[\s*\]\s*\[\s*\]\s*matrix\s*=\s*\{\s*\{\s*1\s*,\s*2\s*,\s*3\s*\}\s*,\s*\{\s*4\s*,\s*8\s*,\s*6\s*\}\s*,?\s*\}\s*;/.test(c),
          failHint: 'Write: int[][] matrix = {{1, 2, 3}, {4, 8, 6}};',
        },
        {
          id: 'print8',
          label: 'Prints matrix[1][1]',
          test: (_, c) => /System\.out\.println\s*\(\s*matrix\s*\[\s*1\s*\]\s*\[\s*1\s*\]\s*\)\s*;/.test(c),
          failHint: 'Use System.out.println(matrix[1][1]); (row 1, col 1).',
        },
      ],
    },
    {
      id: 'ch8-lab-2',
      title: 'Print a 2D Grid with Nested Loops',
      prompt: 'Complete the nested for loops to print every element of matrix, placing each row on its own line.',
      difficulty: 'Easy',
      filename: 'PrintMatrix.java',
      starterCode: `public class PrintMatrix {
  public static void main(String[] args) {
    int[][] matrix = {
      {1, 2, 3},
      {4, 5, 6}
    };
    // Write nested for loops (use matrix.length and matrix[i].length)

  }
}`,
      hint: 'Outer loop: i < matrix.length. Inner loop: j < matrix[i].length printing matrix[i][j] + " ". Call System.out.println(); after inner loop.',
      solution: `public class PrintMatrix {
  public static void main(String[] args) {
    int[][] matrix = {
      {1, 2, 3},
      {4, 5, 6}
    };
    for (int i = 0; i < matrix.length; i++) {
      for (int j = 0; j < matrix[i].length; j++) {
        System.out.print(matrix[i][j] + " ");
      }
      System.out.println();
    }
  }
}`,
      expectedOutput: '1 2 3\n4 5 6',
      wrongOutput: 'Use nested loops with print(matrix[i][j] + " ") and println() after each row.',
      checks: [
        {
          id: 'outer',
          label: 'Outer loop iterates rows (< matrix.length)',
          test: (_, c) => /for\s*\(\s*int\s+\w+\s*=\s*0\s*;\s*\w+\s*<\s*matrix\.length\s*;/.test(c),
          failHint: 'Write: for (int i = 0; i < matrix.length; i++)',
        },
        {
          id: 'inner',
          label: 'Inner loop iterates columns (< matrix[i].length)',
          test: (_, c) => /for\s*\(\s*int\s+\w+\s*=\s*0\s*;\s*\w+\s*<\s*matrix\[\s*\w+\s*\]\.length\s*;/.test(c),
          failHint: 'Use matrix[i].length so it even works on ragged arrays!',
        },
        {
          id: 'print',
          label: 'Prints elements and calls println() after each row',
          test: (_, c) => /System\.out\.print\s*\(\s*matrix\[\s*\w+\s*\]\[\s*\w+\s*\]/.test(c) && /System\.out\.println\s*\(\s*\)\s*;/.test(c),
          failHint: 'Use System.out.print(matrix[i][j] + " "); inside inner loop, and System.out.println(); after it.',
        },
      ],
    },
    {
      id: 'ch8-lab-3',
      title: 'Write sum(int[][] matrix) Method (Exam Task)',
      examStyle: 'Exam Style',
      prompt: 'Write a method named sum that receives a 2D integer array and returns the sum of all its elements.',
      instructions: [
        'Declare public static int sum(int[][] matrix).',
        'Initialize int total = 0;.',
        'Use nested for loops with matrix.length and matrix[i].length to add matrix[i][j] to total.',
        'Return total.',
      ],
      difficulty: 'Medium',
      filename: 'Sum2D.java',
      starterCode: `public class Sum2D {
  // Write public static int sum(int[][] matrix) here

}`,
      hint: 'Create int total = 0; then double for loop adding total += matrix[i][j]; and return total;',
      solution: `public class Sum2D {
  public static int sum(int[][] matrix) {
    int total = 0;
    for (int i = 0; i < matrix.length; i++) {
      for (int j = 0; j < matrix[i].length; j++) {
        total += matrix[i][j];
      }
    }
    return total;
  }
}`,
      expectedOutput: 'sum({{1, 2}, {3, 4}}) → 10',
      wrongOutput: 'Check every failed requirement above.',
      checks: [
        {
          id: 'hdr',
          label: '1. Declares public static int sum(int[][] matrix)',
          test: (_, c) => /public\s+static\s+int\s+sum\s*\(\s*int\s*\[\s*\]\s*\[\s*\]\s*\w+\s*\)/.test(c),
          failHint: 'Write: public static int sum(int[][] matrix)',
        },
        {
          id: 'init-total',
          label: '2. Initializes int total = 0;',
          test: (_, c) => /int\s+total\s*=\s*0\s*;/.test(c),
          failHint: 'Start with int total = 0;',
        },
        {
          id: 'nested',
          label: '3. Nested loops add matrix[i][j] into total',
          test: (_, c) => /total\s*\+=\s*\w+\[\s*\w+\s*\]\[\s*\w+\s*\]\s*;|total\s*=\s*total\s*\+\s*\w+\[\s*\w+\s*\]\[\s*\w+\s*\]\s*;/.test(c),
          failHint: 'Add: total += matrix[i][j]; inside the nested loop.',
        },
        {
          id: 'ret',
          label: '4. Returns total;',
          test: (_, c) => /return\s+total\s*;/.test(c),
          failHint: 'Add return total; after the outer loop.',
        },
      ],
    },
    {
      id: 'ch8-lab-4',
      title: 'Fix Column-Sum Reset Bug',
      prompt: 'Currently total is declared outside the column loop, so each column includes the previous columns! Move int total = 0; inside the outer column loop.',
      difficulty: 'Easy',
      filename: 'ColumnSumFix.java',
      starterCode: `public class ColumnSumFix {
  public static void main(String[] args) {
    int[][] matrix = {{1, 2}, {3, 4}, {5, 6}};
    int total = 0;
    for (int col = 0; col < matrix[0].length; col++) {
      for (int row = 0; row < matrix.length; row++) {
        total += matrix[row][col];
      }
      System.out.println("Col " + col + ": " + total);
    }
  }
}`,
      hint: 'Move int total = 0; to the line right inside for (int col = 0; ...).',
      solution: `public class ColumnSumFix {
  public static void main(String[] args) {
    int[][] matrix = {{1, 2}, {3, 4}, {5, 6}};
    for (int col = 0; col < matrix[0].length; col++) {
      int total = 0;
      for (int row = 0; row < matrix.length; row++) {
        total += matrix[row][col];
      }
      System.out.println("Col " + col + ": " + total);
    }
  }
}`,
      expectedOutput: 'Col 0: 9\nCol 1: 12',
      simulateOutput: (_, c, ok) =>
        ok
          ? 'Col 0: 9\nCol 1: 12'
          : 'Col 0: 9\nCol 1: 21  <-- BUG! total was not reset to 0 for column 1!',
      checks: [
        {
          id: 'reset-inside',
          label: 'Declares/resets total = 0 inside the outer col loop',
          test: (_, c) => /for\s*\(\s*int\s+col[\s\S]*?\{\s*(?:int\s+)?total\s*=\s*0\s*;[\s\S]*?for\s*\(\s*int\s+row/.test(c),
          failHint: 'Put int total = 0; right between the outer col loop { and the inner row loop.',
        },
      ],
    },
  ],
  predictOutputs: [
    {
      id: 'ch8-out-1',
      title: '2D Lengths & Indexing',
      prompt: 'Type the 3 printed integers (one per line).',
      code: `int[][] x = {
  {1, 2, 3},
  {4, 5, 6}
};
System.out.println(x.length);
System.out.println(x[0].length);
System.out.println(x[1][2]);`,
      expectedOutput: '2\n3\n6',
      multiline: true,
      explanation: '2 rows, 3 columns in row 0, and row 1 col 2 is 6.',
    },
    {
      id: 'ch8-out-2',
      title: 'Printing First Column Only',
      prompt: 'Type the output (space-separated).',
      code: `int[][] a = {
  {10, 20, 30},
  {40, 50, 60}
};
for (int i = 0; i < a.length; i++)
  System.out.print(a[i][0] + " ");`,
      expectedOutput: '10 40',
      multiline: false,
      explanation: 'a[i][0] keeps column fixed at 0 while walking through rows 0 and 1 → 10 and 40.',
    },
    {
      id: 'ch8-out-3',
      title: 'Reverse 2D Traversal',
      prompt: 'Type the 3 printed rows exactly.',
      code: `int[][] array = {{1, 2}, {3, 4}, {5, 6}};
for (int i = array.length - 1; i >= 0; i--) {
  for (int j = array[i].length - 1; j >= 0; j--)
    System.out.print(array[i][j] + " ");
  System.out.println();
}`,
      expectedOutput: '6 5\n4 3\n2 1',
      multiline: true,
      explanation: 'Loops backward from row 2 → 1 → 0 and column 1 → 0 inside each row.',
    },
    {
      id: 'ch8-out-4',
      title: 'Method Returning Dimensions Array',
      prompt: 'Type the 2 printed numbers (one per line).',
      code: `public class Test {
  public static void main(String[] args) {
    int[][] array = {{1, 2, 3, 4}, {5, 6, 7, 8}};
    System.out.println(m1(array)[0]);
    System.out.println(m1(array)[1]);
  }
  public static int[] m1(int[][] m) {
    int[] result = new int[2];
    result[0] = m.length;
    result[1] = m[0].length;
    return result;
  }
}`,
      expectedOutput: '2\n4',
      multiline: true,
      explanation: 'm.length is 2 rows and m[0].length is 4 columns.',
    },
  ],
  bugHunters: [
    {
      id: 'ch8-bug-1',
      title: 'Invalid 2D Creation Syntax',
      prompt: 'Click the line that fails to compile.',
      code: `public class Test {
  public static void main(String[] args) {
    int[][] y = new int[3][];
    int[][] r = new int[2];
    int[][] z = {{1, 2}};
  }
}`,
      bugLine: 4,
      fixCode: '    int[][] r = new int[2][]; // Second [] is required!',
      hint: 'Compare line 3 and line 4 carefully.',
      explanation: 'A 2D array creation requires two bracket pairs: new int[2][] (or new int[2][3]).',
    },
    {
      id: 'ch8-bug-2',
      title: 'Comma Index Syntax Error',
      prompt: 'Click the invalid element assignment.',
      code: `public class Test {
  public static void main(String[] args) {
    int[][] matrix = new int[3][3];
    matrix[1, 2] = 10;
    System.out.println(matrix[1][2]);
  }
}`,
      bugLine: 4,
      fixCode: '    matrix[1][2] = 10;',
      hint: 'Does Java separate row and column indexes with a comma?',
      explanation: 'Java uses TWO separate bracket pairs [row][col], never [row, col].',
    },
    {
      id: 'ch8-bug-3',
      title: 'Ragged Array Out of Bounds',
      prompt: 'Click the loop line that crashes on row 1.',
      code: `public class Test {
  public static void main(String[] args) {
    int[][] x = {{1, 2, 3}, {4, 5}};
    for (int i = 0; i < x.length; i++) {
      for (int j = 0; j < x[0].length; j++) {
        System.out.print(x[i][j] + " ");
      }
    }
  }
}`,
      bugLine: 5,
      fixCode: '      for (int j = 0; j < x[i].length; j++) {',
      hint: 'How many elements does row 1 ({4, 5}) have vs row 0 ({1, 2, 3})?',
      explanation: 'x[0].length is 3, which is out of bounds for row 1 (length 2). Always use x[i].length!',
    },
    {
      id: 'ch8-bug-4',
      title: 'Column Total Never Resets',
      prompt: 'Click the misplaced total variable line.',
      code: `public class Test {
  public static void main(String[] args) {
    int[][] m = {{1, 2}, {3, 4}};
    int total = 0;
    for (int c = 0; c < m[0].length; c++) {
      for (int r = 0; r < m.length; r++)
        total += m[r][c];
      System.out.println(total);
    }
  }
}`,
      bugLine: 4,
      fixCode: '    // Move int total = 0; INSIDE the outer column loop!',
      hint: 'Where should total be reset to 0 when printing each column separately?',
      explanation: 'Because total is initialized before the c loop, column 1 adds onto column 0’s sum.',
    },
  ],
  quickChecks: [
    {
      id: 'ch8-qc-1',
      tag: 'True / False',
      midtermStyle: true,
      question: 'If int[][] matrix = new int[3][4];, then matrix.length is 4.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! matrix.length returns the number of ROWS, which is 3.',
    },
    {
      id: 'ch8-qc-2',
      tag: 'True / False',
      midtermStyle: true,
      question: 'In a ragged array, all rows must have the same number of elements.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! A ragged array specifically allows each row to have a different length.',
    },
    {
      id: 'ch8-qc-3',
      tag: 'MCQ',
      midtermStyle: true,
      question: 'Which expression returns the number of columns in the first row of a 2D array named matrix?',
      options: ['matrix.length', 'matrix[0]', 'matrix[0].length', 'matrix.length[0]'],
      correctIndex: 2,
      explanation: 'matrix[0] is the first row (a 1D array), so matrix[0].length gives its number of columns.',
    },
    {
      id: 'ch8-qc-4',
      tag: 'Output Trace',
      midtermStyle: true,
      question: 'What is the output of the following code?',
      code: `int[][] array = new int[5][6];
int[] x = {1, 2};
array[0] = x;
System.out.println("array[0][1] is " + array[0][1]);`,
      options: ['array[0][1] is 0', 'array[0][1] is 1', 'array[0][1] is 2', 'Compile error'],
      correctIndex: 2,
      explanation: 'array[0] is reassigned to reference {1, 2}, so array[0][1] is 2!',
    },
    {
      id: 'ch8-qc-5',
      tag: 'What is Wrong?',
      midtermStyle: true,
      question: 'Which of the following 2D array declarations is INVALID in Java?',
      options: [
        'int[][] y = new int[3][];',
        'int[][] z = {{1, 2}};',
        'int[][] n = {{1, 2}, {2, 3}, };',
        'int[][] r = new int[2];',
      ],
      correctIndex: 3,
      explanation: 'int[][] r = new int[2]; is missing the second pair of brackets []. Trailing comma in array initializer is actually legal in Java!',
    },
    {
      id: 'ch8-qc-6',
      tag: 'Output Trace',
      midtermStyle: true,
      question: 'How many total elements are created by this 3D array declaration?',
      code: `int[][][] x = new int[2][2][5];`,
      options: ['9', '10', '20', '25'],
      correctIndex: 2,
      explanation: '2 blocks × 2 rows × 5 columns = 20 total integer elements.',
    },
  ],
};
