export const ch11 = {
  id: 'ch11',
  number: 11,
  shortTitle: 'Inheritance',
  title: 'Inheritance & ArrayList',
  subtitle: 'extends, super and constructor chaining, overriding vs. overloading, Object.toString(), protected access rules, final, and ArrayList<E>.',
  accent: '#d946ef',
  estimatedMinutes: 30,
  sections: [
    {
      id: 'ch11-s1',
      title: '1. Superclasses, Subclasses & extends',
      summary: 'Inheritance models an "is-a" relationship: a subclass inherits public and protected members from a superclass using the extends keyword.',
      bullets: [
        'Syntax: public class Circle extends Shape { ... } and public class Rectangle extends Shape { ... }.',
        'UML arrow: a hollow triangle arrow (▷) points from the SUBCLASS UP to the SUPERCLASS.',
        'Private fields in the superclass are NOT directly accessible inside the subclass — always use public/protected getters & setters.',
        'Java supports single class inheritance: each class extends at most one direct superclass.',
      ],
      codeExample: {
        filename: 'Circle.java',
        code: `public class Circle extends Shape {
  private double radius;

  public Circle(String color, double radius) {
    super(color);        // sets private color
    this.radius = radius;
  }
  public double getArea() {
    return radius * radius * Math.PI;
  }
}`,
      },
      trap: {
        title: 'Do NOT Write this.color = color; If color Is Private in Shape!',
        body: 'Even though Circle inherits from Shape, private fields belong strictly to Shape. Calling setColor(color) or super(color) is required.',
      },
    },
    {
      id: 'ch11-s2',
      title: '2. The super Keyword & Constructor Chaining',
      summary: 'Constructors are NOT inherited. Every subclass constructor must invoke a superclass constructor — either explicitly with super(...) or implicitly via Java inserting super();.',
      bullets: [
        'super(...) MUST be the very first statement inside the subclass constructor.',
        'Constructor Chaining: the superclass constructor always executes BEFORE the subclass constructor body finishes.',
        'If the superclass defines only parameterized constructors (e.g., Fruit(String name)), an implicit super(); fails to compile!',
        'Use super.methodName() to call an overridden superclass method (for example, super.toString()).',
      ],
      codeExample: {
        filename: 'ChainingDemo.java',
        code: `class A {
  A() { System.out.print("A "); }
}
class B extends A {
  B() {
    // Implicit super() runs FIRST!
    System.out.print("B");
  }
}
// new B(); prints: "A B"`,
      },
    },
    {
      id: 'ch11-s3',
      title: '3. Method Overriding vs. Overloading & Object.toString()',
      summary: 'Overriding replaces an inherited method with the exact same signature in a subclass. Overloading defines a different parameter list.',
      table: {
        headers: ['Feature', 'Overriding', 'Overloading'],
        rows: [
          ['Where defined', 'Subclass (requires inheritance)', 'Same class or subclass'],
          ['Method signature', 'IDENTICAL name + parameter list', 'Same name, DIFFERENT parameter list'],
          ['Return type', 'Same (or subtype)', 'Can be different'],
          ['Annotation', 'Use @Override to catch typos', 'Do not use @Override'],
        ],
      },
      bullets: [
        'private methods cannot be overridden — writing the same name in a subclass creates an unrelated method.',
        'Visibility rule: you CANNOT reduce visibility when overriding (public → protected ✗), but you CAN widen it (protected → public ✓).',
        'Every Java class automatically inherits from java.lang.Object when no extends clause is written.',
        'The default Object.toString() returns ClassName@hexHash — override toString() to print meaningful object details.',
      ],
    },
    {
      id: 'ch11-s4',
      title: '4. protected Access Rules & The final Keyword',
      summary: 'protected sits between default (package-private) and public, letting subclasses in other packages inherit access. final locks down classes, methods, and variables.',
      table: {
        headers: ['Modifier', 'Same Class (C1)', 'Same Pkg (C2/C3)', 'Subclass Other Pkg (C4)', 'Other Pkg (C5)'],
        rows: [
          ['public x', '✓', '✓', '✓', '✓'],
          ['protected y', '✓', '✓', '✓', '✗'],
          ['default z', '✓', '✓', '✗', '✗'],
          ['private u', '✓', '✗', '✗', '✗'],
        ],
      },
      bullets: [
        'final class A { ... } → CANNOT be extended (no subclasses allowed).',
        'final void show() { ... } → CANNOT be overridden in subclasses.',
        'final int MAX = 10; → CANNOT be reassigned after initialization.',
      ],
    },
    {
      id: 'ch11-s5',
      title: '5. The ArrayList<E> Class',
      summary: 'ArrayList<E> (in java.util) is a resizable list that grows and shrinks automatically — ideal when you do not know how many items you will store.',
      table: {
        headers: ['Feature', 'Array (String[])', 'ArrayList<String>'],
        rows: [
          ['Size', 'Fixed after creation', 'Dynamic (starts at 0)'],
          ['Stores primitives?', 'Yes (int[])', 'No — wrapper classes only (ArrayList<Integer>)'],
          ['Length / count', 'arr.length', 'list.size()'],
          ['Read / write element', 'arr[i] / arr[i] = v', 'list.get(i) / list.set(i, v)'],
        ],
      },
      bullets: [
        'Core methods: add(e), add(index, e), get(i), set(i, e), remove(i), remove(obj), size(), contains(o), indexOf(o), isEmpty(), clear().',
        'Inserting with add(index, e) shifts later elements right; removing with remove(index) shifts later elements left.',
        'Iterate using either a standard for loop with size()/get(i) or an enhanced for-each loop: for (String s : list).',
      ],
      codeExample: {
        filename: 'ListDemo.java',
        code: `import java.util.ArrayList;
ArrayList<String> list = new ArrayList<>();
list.add("X");        // [X]
list.add("Y");        // [X, Y]
list.add(0, "Z");     // [Z, X, Y]
list.remove("Y");     // [Z, X]
System.out.println(list + " " + list.size()); // [Z, X] 2`,
      },
    },
  ],
  codeLabs: [
    {
      id: 'ch11-lab-1',
      title: 'Call super(title) in EBook (Slide 73)',
      prompt: 'Make EBook extend Book and invoke super(title) as the very first statement inside the EBook constructor.',
      difficulty: 'Easy',
      filename: 'EBook.java',
      starterCode: `class Book {
  private String title;
  public Book(String title) {
    this.title = title;
  }
  public String getTitle() { return title; }
}

public class EBook { // Extend Book!
  private double sizeMB;
  public EBook(String title, double sizeMB) {
    // Call superclass constructor first
    this.sizeMB = sizeMB;
  }
}`,
      hint: 'Add extends Book to EBook and put super(title); as line 1 inside public EBook(String title, double sizeMB).',
      solution: `class Book {
  private String title;
  public Book(String title) {
    this.title = title;
  }
  public String getTitle() { return title; }
}

public class EBook extends Book {
  private double sizeMB;
  public EBook(String title, double sizeMB) {
    super(title);
    this.sizeMB = sizeMB;
  }
}`,
      expectedOutput: 'Compiles cleanly; EBook inherits getTitle() from Book.',
      wrongOutput: 'EBook must extend Book and call super(title); first in its constructor.',
      checks: [
        {
          id: 'ext',
          label: 'EBook extends Book',
          test: (_, c) => /public\s+class\s+EBook\s+extends\s+Book\b/.test(c),
          failHint: 'Change public class EBook to public class EBook extends Book.',
        },
        {
          id: 'sup',
          label: 'Calls super(title); as the first statement in EBook constructor',
          test: (_, c) => /public\s+EBook\s*\([^)]*\)\s*\{\s*super\s*\(\s*title\s*\)\s*;/.test(c),
          failHint: 'Put super(title); BEFORE this.sizeMB = sizeMB; inside the EBook constructor.',
        },
      ],
    },
    {
      id: 'ch11-lab-2',
      title: 'Override toString() Using super.toString() (Slide 40)',
      prompt: 'In Rectangle extends Shape, override toString() with @Override so it returns super.toString() combined with width and height.',
      difficulty: 'Easy',
      filename: 'Rectangle.java',
      starterCode: `public class Rectangle extends Shape {
  private double width;
  private double height;

  // Add @Override public String toString() returning super.toString() + width & height

}`,
      hint: 'Write @Override public String toString() { return super.toString() + " " + width + "x" + height; }',
      solution: `public class Rectangle extends Shape {
  private double width;
  private double height;

  @Override
  public String toString() {
    return super.toString() + " [w=" + width + ", h=" + height + "]";
  }
}`,
      expectedOutput: 'Returns superclass description plus Rectangle dimensions.',
      wrongOutput: 'Add @Override public String toString() calling super.toString().',
      checks: [
        {
          id: 'ovr',
          label: 'Uses @Override annotation',
          test: (_, c) => /@Override\s+public\s+String\s+toString\s*\(\s*\)/.test(c),
          failHint: 'Place @Override right above public String toString().',
        },
        {
          id: 'supstr',
          label: 'Calls super.toString() inside return statement',
          test: (_, c) => /return[\s\S]*?super\.toString\s*\(\s*\)/.test(c),
          failHint: 'Include super.toString() in your returned String.',
        },
        {
          id: 'dims',
          label: 'Includes width and height',
          test: (_, c) => /return[\s\S]*?\bwidth\b[\s\S]*?\bheight\b/.test(c) || /return[\s\S]*?\bheight\b[\s\S]*?\bwidth\b/.test(c),
          failHint: 'Append both width and height to the returned String.',
        },
      ],
    },
    {
      id: 'ch11-lab-3',
      title: 'Fix Missing super() & Private Access (Slides 23, 28–29)',
      prompt: 'Fix both errors: Apple needs super("Apple"); because Fruit has no no-arg constructor, and Apple must call setWeight(weight) instead of accessing private weight directly.',
      difficulty: 'Medium',
      filename: 'Apple.java',
      starterCode: `class Fruit {
  private double weight;
  public Fruit(String name) {
    System.out.println("Fruit: " + name);
  }
  public void setWeight(double w) { weight = w; }
}

public class Apple extends Fruit {
  public Apple(double weight) {
    // Missing super("Apple")!
    this.weight = weight; // ERROR: weight is private!
  }
}`,
      hint: 'Add super("Apple"); as the first line, and replace this.weight = weight; with setWeight(weight);',
      solution: `class Fruit {
  private double weight;
  public Fruit(String name) {
    System.out.println("Fruit: " + name);
  }
  public void setWeight(double w) { weight = w; }
}

public class Apple extends Fruit {
  public Apple(double weight) {
    super("Apple");
    setWeight(weight);
  }
}`,
      expectedOutput: 'Fruit: Apple (weight updated safely via setWeight)',
      wrongOutput: 'Call super("Apple"); first and use setWeight(weight); instead of this.weight.',
      checks: [
        {
          id: 'sup',
          label: 'Calls super("Apple"); first in Apple constructor',
          test: (_, c) => /public\s+Apple\s*\([^)]*\)\s*\{\s*super\s*\(\s*"Apple"\s*\)\s*;/.test(c),
          failHint: 'Write super("Apple"); as the very first statement of public Apple(double weight).',
        },
        {
          id: 'setter',
          label: 'Uses setWeight(weight); instead of private this.weight',
          test: (_, c) => /setWeight\s*\(\s*weight\s*\)\s*;/.test(c) && !/this\.weight\s*=/.test(c),
          failHint: 'Replace this.weight = weight; with setWeight(weight);',
        },
      ],
    },
    {
      id: 'ch11-lab-4',
      examStyle: 'Exam Style',
      title: 'Car Subclass with super & toString (Slide 63)',
      prompt: 'Follow the numbered instructions to implement Car extending Vehicle with constructor chaining, getter, and overridden toString().',
      instructions: [
        'Declare public class Car extends Vehicle.',
        'Add private int doors;.',
        'Write public Car(String brand, int year, int doors) calling super(brand, year); as the first statement and assigning this.doors = doors;.',
        'Add public int getDoors() returning doors.',
        'Override public String toString() with @Override returning super.toString() concatenated with doors.',
      ],
      difficulty: 'Exam',
      filename: 'Car.java',
      starterCode: `public class Car { // 1. Extend Vehicle
  // 2. private int doors;

  // 3. Constructor Car(String brand, int year, int doors)

  // 4. getDoors()

  // 5. @Override public String toString()
}`,
      hint: 'Use extends Vehicle, call super(brand, year); first, add getDoors(), and override toString() returning super.toString() + ", doors=" + doors.',
      solution: `public class Car extends Vehicle {
  private int doors;

  public Car(String brand, int year, int doors) {
    super(brand, year);
    this.doors = doors;
  }

  public int getDoors() {
    return doors;
  }

  @Override
  public String toString() {
    return super.toString() + ", doors=" + doors;
  }
}`,
      expectedOutput: 'Vehicle(Toyota, 2026), doors=4',
      wrongOutput: 'Complete all 5 rubric requirements inside Car.java.',
      checks: [
        {
          id: 'ext',
          label: 'Declares public class Car extends Vehicle',
          test: (_, c) => /public\s+class\s+Car\s+extends\s+Vehicle\b/.test(c),
          failHint: 'Write public class Car extends Vehicle.',
        },
        {
          id: 'field',
          label: 'Declares private int doors;',
          test: (_, c) => /private\s+int\s+doors\s*;/.test(c),
          failHint: 'Declare private int doors;',
        },
        {
          id: 'ctor',
          label: 'Constructor calls super(brand, year); first and sets this.doors = doors;',
          test: (_, c) => /public\s+Car\s*\(\s*String\s+brand\s*,\s*int\s+year\s*,\s*int\s+doors\s*\)\s*\{\s*super\s*\(\s*brand\s*,\s*year\s*\)\s*;/.test(c) && /this\.doors\s*=\s*doors\s*;/.test(c),
          failHint: 'Put super(brand, year); as the first line, then this.doors = doors;.',
        },
        {
          id: 'getter',
          label: 'Defines public int getDoors() returning doors',
          test: (_, c) => /public\s+int\s+getDoors\s*\(\s*\)\s*\{\s*return\s+doors\s*;\s*\}/.test(c),
          failHint: 'Add public int getDoors() { return doors; }',
        },
        {
          id: 'tostr',
          label: 'Overrides toString() with @Override calling super.toString() and doors',
          test: (_, c) => /@Override\s+public\s+String\s+toString\s*\(\s*\)[\s\S]*?super\.toString\s*\(\s*\)[\s\S]*?\bdoors\b/.test(c),
          failHint: 'Write @Override public String toString() returning super.toString() plus doors.',
        },
      ],
    },
  ],
  predictOutputs: [
    {
      id: 'ch11-out-1',
      title: 'Constructor Chaining Order (Slide 69)',
      prompt: 'What is printed when new B() runs?',
      code: `class A {
  A() { System.out.print("A "); }
}
class B extends A {
  B() { System.out.print("B"); }
}
// In main:
new B();`,
      expectedOutput: 'A B',
      multiline: false,
      explanation: 'Java implicitly calls super() before B’s body runs, so A() prints "A " first, then B() prints "B".',
    },
    {
      id: 'ch11-out-2',
      title: 'Overridden Method Called from Superclass (Slide 70)',
      prompt: 'What is printed?',
      code: `class Base {
  String tag() { return "Base"; }
  public String toString() { return tag(); }
}
class Sub extends Base {
  @Override
  String tag() { return "Sub"; }
}
System.out.println(new Sub());`,
      expectedOutput: 'Sub',
      multiline: false,
      explanation: 'Even though toString() lives in Base, calling tag() on a Sub object dynamically dispatches to Sub’s overridden tag().',
    },
    {
      id: 'ch11-out-3',
      title: 'Overloading vs Overriding Trap (Slide 71)',
      prompt: 'What number is printed?',
      code: `class P {
  void f(int x) { System.out.println(x + 1); }
}
class C extends P {
  void f(double x) { System.out.println(x * 2); }
}
new C().f(3);`,
      expectedOutput: '4',
      multiline: false,
      explanation: 'f(double) OVERLOADS f(int) — it does NOT override it! Passing int 3 selects the exact match f(int) in P, printing 3 + 1 = 4.',
    },
    {
      id: 'ch11-out-4',
      title: 'ArrayList Insert & Remove (Slide 72)',
      prompt: 'What is printed?',
      code: `ArrayList<String> list = new ArrayList<>();
list.add("X");
list.add("Y");
list.add(0, "Z");
list.remove("Y");
System.out.println(list + " " + list.size());`,
      expectedOutput: '[Z, X] 2',
      multiline: false,
      explanation: '["X"] → ["X", "Y"] → add(0,"Z") gives ["Z", "X", "Y"] → remove("Y") leaves ["Z", "X"], size 2.',
    },
    {
      id: 'ch11-out-5',
      title: 'ArrayList set() & get() (Slide 75)',
      prompt: 'What is printed?',
      code: `ArrayList<String> list = new ArrayList<>();
list.add("A");
list.add("B");
list.set(0, "C");
System.out.println(list.get(0) + "-" + list.size());`,
      expectedOutput: 'C-2',
      multiline: false,
      explanation: 'set(0, "C") replaces "A" without changing the list size (still 2), so get(0) is "C" → "C-2".',
    },
  ],
  bugHunters: [
    {
      id: 'ch11-bug-1',
      title: 'Accessing Superclass private Field (Slide 23)',
      prompt: 'Click the line that fails to compile.',
      code: `class Shape {
  private String color = "white";
}
class Circle extends Shape {
  void paint() {
    this.color = "red";
  }
}`,
      bugLine: 6,
      fixCode: '    setColor("red"); // use a public/protected setter',
      hint: 'Can a subclass directly touch a private field in its superclass?',
      explanation: 'private members are never directly accessible outside their own class — not even in subclasses! Use a public or protected setter/getter.',
    },
    {
      id: 'ch11-bug-2',
      title: 'super() Not First Statement (Slide 25)',
      prompt: 'Click the line that causes a compile error.',
      code: `class Circle extends Shape {
  private double radius;
  public Circle(String color, double radius) {
    this.radius = radius;
    super(color);
  }
}`,
      bugLine: 5,
      fixCode: '    super(color); // MUST come BEFORE this.radius = radius;',
      hint: 'Where must super(...) appear inside a subclass constructor?',
      explanation: 'super(color); MUST be the very first statement in the constructor body.',
    },
    {
      id: 'ch11-bug-3',
      title: 'Reducing Visibility on Override (Slides 47, 67)',
      prompt: 'Click the line that fails to compile.',
      code: `class Parent {
  public void show() {}
}
class Child extends Parent {
  protected void show() {}
}`,
      bugLine: 5,
      fixCode: '  public void show() {}',
      hint: 'Compare the access modifier in Parent vs Child.',
      explanation: 'Overriding cannot weaken visibility (public → protected is illegal). Keep it public (or widen protected → public).',
    },
    {
      id: 'ch11-bug-4',
      title: 'Extending a final Class (Slide 48)',
      prompt: 'Click the line that does not compile.',
      code: `public final class A {
  int x = 1;
}
class B extends A {
  int y = 2;
}`,
      bugLine: 4,
      fixCode: '// Remove final from class A, or do not extend A',
      hint: 'What does the final modifier on a class prevent?',
      explanation: 'A final class cannot be subclassed, so class B extends A is a compile error.',
    },
    {
      id: 'ch11-bug-5',
      title: 'Primitive Type Inside ArrayList (Slide 54)',
      prompt: 'Click the line that fails to compile.',
      code: `import java.util.ArrayList;
public class ListBug {
  public static void main(String[] args) {
    ArrayList<int> nums = new ArrayList<>();
    nums.add(5);
  }
}`,
      bugLine: 4,
      fixCode: '    ArrayList<Integer> nums = new ArrayList<>();',
      hint: 'Generics in Java only accept object (reference) types.',
      explanation: 'ArrayList cannot hold primitives directly — use the wrapper class Integer: ArrayList<Integer>.',
    },
  ],
  quickChecks: [
    {
      id: 'ch11-qc-1',
      tag: 'True / False',
      midtermStyle: true,
      question: 'A subclass can directly access private data fields declared in its superclass.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! private fields belong exclusively to the superclass. Subclasses must use public or protected getters/setters.',
    },
    {
      id: 'ch11-qc-2',
      tag: 'True / False',
      midtermStyle: true,
      question: 'An ArrayList can directly store primitive types (like int or double) without wrapper classes.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! ArrayList only stores object references, so you must use wrapper classes like Integer or Double.',
    },
    {
      id: 'ch11-qc-3',
      tag: 'Output Trace',
      midtermStyle: true,
      question: 'What are the contents and size of nums after these operations?',
      code: `ArrayList<Integer> nums = new ArrayList<>();
nums.add(10);
nums.add(20);
nums.add(30);
nums.add(1, 15);
nums.remove(2);`,
      options: [
        '[10, 15, 30] and 3',
        '[10, 15, 20] and 3',
        '[10, 20, 30] and 3',
        '[15, 20, 30] and 3',
      ],
      correctIndex: 0,
      explanation: 'add(1, 15) produces [10, 15, 20, 30]. Then remove(2) removes index 2 (value 20), leaving [10, 15, 30] with size 3.',
    },
    {
      id: 'ch11-qc-4',
      tag: 'MCQ',
      midtermStyle: true,
      question: 'Parent defines public void show(). Which method header in Child is a valid override?',
      options: [
        'private void show()',
        'void show()',
        'protected void show()',
        'public void show()',
      ],
      correctIndex: 3,
      explanation: 'When overriding, you cannot narrow access visibility. Since Parent.show() is public, Child.show() must also be public.',
    },
    {
      id: 'ch11-qc-5',
      tag: 'MCQ',
      midtermStyle: true,
      question: 'What does applying the final keyword to a Java class mean?',
      options: [
        'The class cannot have constructors',
        'The class cannot be extended (cannot have subclasses)',
        'All fields inside the class become private',
        'The class automatically inherits from ArrayList',
      ],
      correctIndex: 1,
      explanation: 'A final class cannot be extended by any subclass (for example, java.lang.String and java.lang.Math are final).',
    },
    {
      id: 'ch11-qc-6',
      tag: 'MCQ',
      midtermStyle: true,
      question: 'When a class declaration does not include an extends clause, what is its automatic superclass?',
      options: [
        'java.lang.Class',
        'java.lang.Object',
        'java.lang.System',
        'It has no superclass',
      ],
      correctIndex: 1,
      explanation: 'Every Java class automatically extends java.lang.Object, inheriting methods like toString() and equals().',
    },
  ],
};
