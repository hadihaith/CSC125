export const ch9 = {
  id: 'ch9',
  number: 9,
  shortTitle: 'Objects & Classes',
  title: 'Objects and Classes (OOP)',
  subtitle: 'Blueprints vs instances, constructors, UML diagrams, static vs instance, encapsulation, immutability, and this.',
  accent: '#f97316',
  estimatedMinutes: 30,
  sections: [
    {
      id: 'ch9-s1',
      title: '1. Classes, Objects, Constructors & UML',
      summary: 'A class is a blueprint defining state (data fields) and behavior (methods); an object is an instance created with new.',
      table: {
        headers: ['UML Notation', 'Meaning', 'Java Equivalent'],
        rows: [
          ['+ / - / #', 'public / private / protected visibility', 'public / private / protected'],
          ['-radius: double', 'Private double field named radius', 'private double radius;'],
          ['+Circle(newRadius: double)', 'Public constructor (NO return type!)', 'public Circle(double newRadius)'],
          ['+getArea(): double', 'Public method returning double', 'public double getArea()'],
          ['underlined member', 'static (shared by class)', 'static int numberOfObjects;'],
        ],
      },
      trap: {
        title: 'Constructors Have NO Return Type — Not Even void!',
        body: 'Also, Java gives you a default no-arg constructor ONLY if you write zero constructors. As soon as you add A(String s), calling new A() becomes a compile error unless you also write A()!',
      },
    },
    {
      id: 'ch9-s2',
      title: '2. Reference Variables & Passing Objects',
      summary: 'Assigning c2 = c1 copies the reference — both variables point to the EXACT SAME object in memory.',
      codeExample: {
        filename: 'ReferenceAlias.java',
        code: `Circle c1 = new Circle();
Circle c2 = c1;       // Both point to the SAME Circle!
c1.radius = 5;
System.out.println(c2.radius); // 5.0!

// Passing an object to a method lets the method mutate it:
changeGrade(st); // st.grade updates to the new value!`,
      },
    },
    {
      id: 'ch9-s3',
      title: '3. Instance vs. Static Members & Constants',
      summary: 'Instance = individual copy per object. Static = ONE copy shared by all objects of the class.',
      bullets: [
        'Constants shared across a class should be declared public static final (e.g., Math.PI).',
        'Call static members with the class name: Circle.getNumberOfObjects().',
        'A static method CANNOT directly access instance variables or instance methods (no object exists yet!).',
        'Using ClassName.instanceVar (e.g., F.i or Test.id) is a compile error — use an object reference or this.id.',
      ],
    },
    {
      id: 'ch9-s4',
      title: '4. Visibility, Encapsulation & Immutability',
      summary: 'Protect data fields with private, expose safe getters/setters, and return defensive copies for immutable classes.',
      table: {
        headers: ['Modifier', 'Same Class', 'Same Package', 'Subclass (other pkg)', 'Any Class'],
        rows: [
          ['public', '✓', '✓', '✓', '✓'],
          ['protected', '✓', '✓', '✓', '✗'],
          ['default (none)', '✓', '✓', '✗', '✗'],
          ['private', '✓', '✗', '✗', '✗'],
        ],
      },
      bullets: [
        'Getters: public double getRadius() / boolean uses isProperty(). Setters: public void setRadius(double r) with validation.',
        'Important: private IS accessible inside the SAME class, including inside its own main() method!',
        'Immutable class rule: private fields + NO setters + NEVER return a direct reference to a mutable field (like Date or StringBuilder) — return a copy instead!',
      ],
    },
    {
      id: 'ch9-s5',
      title: '5. Variable Hiding & The this Reference',
      summary: 'this refers to the current object. Use it to distinguish instance fields from identically named parameters or locals.',
      codeExample: {
        filename: 'ThisKeyword.java',
        code: `public class C {
  private int p;
  public C() {
    this(0); // MUST be the FIRST statement in constructor!
    System.out.println("No-arg constructor");
  }
  public C(int p) {
    this.p = p; // this.p = instance field, p = parameter
  }
}`,
      },
    },
  ],
  codeLabs: [
    {
      id: 'ch9-lab-1',
      title: 'Encapsulate Circle with Safe Setter',
      prompt: 'Make radius private, add getRadius(), and make setRadius(double newRadius) replace any negative value with 0.',
      difficulty: 'Easy',
      filename: 'Circle.java',
      starterCode: `public class Circle {
  public double radius = 1; // Make private!
  // Add getRadius() and setRadius(double newRadius)

}`,
      hint: 'Use private double radius = 1; and inside setRadius write: radius = (newRadius >= 0) ? newRadius : 0;',
      solution: `public class Circle {
  private double radius = 1;
  public double getRadius() {
    return radius;
  }
  public void setRadius(double newRadius) {
    radius = (newRadius >= 0) ? newRadius : 0;
  }
}`,
      expectedOutput: 'setRadius(-5) stores 0.0; setRadius(4.5) stores 4.5',
      wrongOutput: 'Make radius private and add validated getRadius()/setRadius().',
      checks: [
        {
          id: 'priv',
          label: 'Declares private double radius',
          test: (_, c) => /private\s+double\s+radius\b/.test(c),
          failHint: 'Change public double radius to private double radius;',
        },
        {
          id: 'getter',
          label: 'Defines public double getRadius() returning radius',
          test: (_, c) => /public\s+double\s+getRadius\s*\(\s*\)\s*\{\s*return\s+(?:this\.)?radius\s*;\s*\}/.test(c),
          failHint: 'Add: public double getRadius() { return radius; }',
        },
        {
          id: 'setter',
          label: 'Defines setRadius clamping negative values to 0',
          test: (_, c) =>
            /public\s+void\s+setRadius\s*\(\s*double\s+\w+\s*\)/.test(c) &&
            /(?:>=\s*0|<\s*0|\?\s*\w+\s*:\s*0)/.test(c),
          failHint: 'Check if newRadius >= 0; assign 0 otherwise.',
        },
      ],
    },
    {
      id: 'ch9-lab-2',
      title: 'Fix this() Order & Shadowing Bug',
      prompt: 'Fix two classic this bugs: (1) this(0); must be the FIRST statement in C(), and (2) p = p; fails to update the instance variable!',
      difficulty: 'Easy',
      filename: 'C.java',
      starterCode: `public class C {
  private int p;
  public C() {
    System.out.println("No-arg constructor");
    this(0);
  }
  public C(int p) {
    p = p;
  }
  public void setP(int p) {
    p = p;
  }
}`,
      hint: 'Move this(0); above println(...), and change both p = p; statements to this.p = p;.',
      solution: `public class C {
  private int p;
  public C() {
    this(0);
    System.out.println("No-arg constructor");
  }
  public C(int p) {
    this.p = p;
  }
  public void setP(int p) {
    this.p = p;
  }
}`,
      expectedOutput: 'Compiles cleanly and correctly assigns instance variable this.p!',
      wrongOutput: 'Move this(0); first and qualify instance field with this.p = p;',
      checks: [
        {
          id: 'this-first',
          label: 'this(0); is the FIRST statement inside C()',
          test: (_, c) => /public\s+C\s*\(\s*\)\s*\{\s*this\s*\(\s*0\s*\)\s*;/.test(c),
          failHint: 'Move this(0); before System.out.println(...).',
        },
        {
          id: 'this-p',
          label: 'Uses this.p = p; in both C(int p) and setP(int p)',
          test: (_, c) => (c.match(/this\.p\s*=\s*p\s*;/g) || []).length >= 2,
          failHint: 'Replace both p = p; lines with this.p = p;',
        },
      ],
    },
    {
      id: 'ch9-lab-3',
      title: 'Fix Immutable Student Date Leak',
      prompt: 'Student has private fields and no setters, yet callers can mutate dateCreated via d.setTime(0)! Return a defensive copy in getDateCreated().',
      difficulty: 'Medium',
      filename: 'StudentImmutable.java',
      starterCode: `import java.util.Date;
public class StudentImmutable {
  private int id;
  private Date dateCreated = new Date();
  public int getId() { return id; }
  public Date getDateCreated() {
    return dateCreated; // Leaks original mutable object!
  }
}`,
      hint: 'Return a NEW Date with the same timestamp: return new Date(dateCreated.getTime());',
      solution: `import java.util.Date;
public class StudentImmutable {
  private int id;
  private Date dateCreated = new Date();
  public int getId() { return id; }
  public Date getDateCreated() {
    return new Date(dateCreated.getTime());
  }
}`,
      expectedOutput: 'External setTime(0) does NOT modify StudentImmutable.dateCreated!',
      wrongOutput: 'Return new Date(dateCreated.getTime()); instead of returning dateCreated directly.',
      checks: [
        {
          id: 'copy',
          label: 'Returns a new Date copy using dateCreated.getTime()',
          test: (_, c) => /return\s+new\s+(?:java\.util\.)?Date\s*\(\s*dateCreated\.getTime\s*\(\s*\)\s*\)\s*;/.test(c),
          failHint: 'Replace return dateCreated; with return new Date(dateCreated.getTime());',
        },
      ],
    },
    {
      id: 'ch9-lab-4',
      title: 'Student Class (Assignment 3 Exam Task)',
      examStyle: 'Exam Style',
      prompt: 'Build the encapsulated Student class according to the numbered instructions.',
      instructions: [
        'Declare private fields: String name, int id, and double gpa.',
        'Write a no-arg constructor initializing "Unknown", 0, and 0.0.',
        'Write a parameterized constructor Student(String name, int id, double gpa) using this.',
        'Add isHonorStudent() returning true if gpa >= 3.5, and false otherwise.',
      ],
      difficulty: 'Hard',
      filename: 'Student.java',
      starterCode: `public class Student {
  // Implement private fields, both constructors, and isHonorStudent()

}`,
      hint: 'Use private fields, Student() { ... }, Student(String name, int id, double gpa) { this.name = name; ... }, and public boolean isHonorStudent() { return gpa >= 3.5; }',
      solution: `public class Student {
  private String name;
  private int id;
  private double gpa;

  public Student() {
    name = "Unknown";
    id = 0;
    gpa = 0.0;
  }

  public Student(String name, int id, double gpa) {
    this.name = name;
    this.id = id;
    this.gpa = gpa;
  }

  public boolean isHonorStudent() {
    return gpa >= 3.5;
  }
}`,
      expectedOutput: 'Student("Sara", 101, 3.8).isHonorStudent() → true',
      wrongOutput: 'Check every failed step in the rubric above.',
      checks: [
        {
          id: 'fields',
          label: '1. Declares private name, id, and gpa fields',
          test: (_, c) =>
            /private\s+String\s+name\b/.test(c) &&
            /private\s+int\s+id\b/.test(c) &&
            /private\s+double\s+gpa\b/.test(c),
          failHint: 'Declare private String name; private int id; private double gpa;',
        },
        {
          id: 'noarg',
          label: '2. Defines no-arg constructor with "Unknown", 0, 0.0',
          test: (_, c) =>
            /(?:public\s+)?Student\s*\(\s*\)\s*\{[\s\S]*?"Unknown"[\s\S]*?0[\s\S]*?0\.0[\s\S]*?\}/.test(c),
          failHint: 'Add public Student() { name = "Unknown"; id = 0; gpa = 0.0; }',
        },
        {
          id: 'param-ctor',
          label: '3. Defines 3-arg constructor using this.',
          test: (_, c) =>
            /(?:public\s+)?Student\s*\(\s*String\s+\w+\s*,\s*int\s+\w+\s*,\s*double\s+\w+\s*\)/.test(c) &&
            /this\.name\s*=/.test(c) &&
            /this\.id\s*=/.test(c) &&
            /this\.gpa\s*=/.test(c),
          failHint: 'Assign fields with this.name = name; this.id = id; this.gpa = gpa;',
        },
        {
          id: 'honor',
          label: '4. Defines public boolean isHonorStudent() checking gpa >= 3.5',
          test: (_, c) =>
            /public\s+boolean\s+isHonorStudent\s*\(\s*\)/.test(c) && /gpa\s*>=\s*3\.5/.test(c),
          failHint: 'Add: public boolean isHonorStudent() { return gpa >= 3.5; }',
        },
      ],
    },
  ],
  predictOutputs: [
    {
      id: 'ch9-out-1',
      title: 'Independent TV Objects (TestTV)',
      prompt: 'Type the 2 printed lines.',
      code: `TV tv1 = new TV();
tv1.turnOn();
tv1.setChannel(30);
tv1.setVolume(3);
TV tv2 = new TV();
tv2.turnOn();
tv2.channelUp();
tv2.channelUp();
tv2.volumeUp();
System.out.println("tv1: " + tv1.channel + " " + tv1.volumeLevel);
System.out.println("tv2: " + tv2.channel + " " + tv2.volumeLevel);`,
      expectedOutput: 'tv1: 30 3\ntv2: 3 2',
      multiline: true,
      explanation: 'Each TV starts at channel 1, volume 1. Changing tv1 does NOT affect tv2! tv2 rises 1→2→3 and volume 1→2.',
    },
    {
      id: 'ch9-out-2',
      title: 'Static Counter vs Instance radius',
      prompt: 'Type all 5 printed lines (one per line).',
      code: `System.out.println(Circle.numberOfObjects);
Circle c1 = new Circle(); // radius = 1.0
Circle c2 = new Circle(5);
c1.radius = 9;
System.out.println(c1.radius);
System.out.println(c2.radius);
System.out.println(Circle.numberOfObjects);
System.out.println(c1.numberOfObjects);`,
      expectedOutput: '0\n9.0\n5.0\n2\n2',
      multiline: true,
      explanation: 'Before creating objects, static count is 0. Two objects are created → shared count is 2. c1.radius is 9.0 while c2.radius remains 5.0.',
    },
    {
      id: 'ch9-out-3',
      title: 'Reference Variable Aliasing',
      prompt: 'What single number is printed?',
      code: `Circle c1 = new Circle();
Circle c2 = c1;
c1.radius = 5;
System.out.println(c2.radius);`,
      expectedOutput: '5.0',
      multiline: false,
      explanation: 'c2 = c1 copies the reference, so both point to the exact same Circle object → 5.0!',
    },
    {
      id: 'ch9-out-4',
      title: 'Variable Hiding with this.x',
      prompt: 'Type the 3 printed lines.',
      code: `public class F {
  private int x = 0;
  private int y = 0;
  public void p() {
    int x = 1;
    System.out.println("x = " + x);
    System.out.println("y = " + y);
    System.out.println("this.x = " + this.x);
  }
}`,
      expectedOutput: 'x = 1\ny = 0\nthis.x = 0',
      multiline: true,
      explanation: 'Local x (1) hides instance x (0). y has no local conflict (0). this.x explicitly accesses the instance field (0).',
    },
  ],
  bugHunters: [
    {
      id: 'ch9-bug-1',
      title: 'Missing No-Arg Constructor',
      prompt: 'Click the line that fails to compile.',
      code: `class Test {
  public static void main(String[] args) {
    A a = new A();
    a.print();
  }
}
class A {
  String s;
  A(String newS) { s = newS; }
  public void print() { System.out.print(s); }
}`,
      bugLine: 3,
      fixCode: '    A a = new A("Hello"); // or define A() {} in class A',
      hint: 'Because class A defines A(String newS), does Java still generate a default A()?',
      explanation: 'Defining ANY constructor removes the automatic no-arg constructor! Calling new A() causes a compile error.',
    },
    {
      id: 'ch9-bug-2',
      title: 'Using Object Reference Before new',
      prompt: 'Click the line that triggers "variable c might not have been initialized".',
      code: `public class ShowErrors {
  public void method1() {
    Circle c;
    System.out.println(c.getRadius());
    c = new Circle();
  }
}`,
      bugLine: 4,
      fixCode: '    Circle c = new Circle(); // Initialize BEFORE calling c.getRadius()!',
      hint: 'Was c assigned a Circle object before line 4?',
      explanation: 'Declaring Circle c; only creates a reference variable. You must construct the object with new Circle() BEFORE calling methods on it.',
    },
    {
      id: 'ch9-bug-3',
      title: 'Accessing Instance Field via Class Name',
      prompt: 'Click the illegal statement.',
      code: `public class Test {
  public static void main(String[] args) {
    F f = new F();
    System.out.println(f.i);
    System.out.println(F.s);
    System.out.println(F.i);
  }
}
// F has: int i; static String s;`,
      bugLine: 6,
      fixCode: '    System.out.println(f.i); // Instance fields require an object!',
      hint: 'Is i declared static?',
      explanation: 'Instance variable i belongs to an object (f.i), NOT the class (F.i).',
    },
    {
      id: 'ch9-bug-4',
      title: 'this() Not First in Constructor',
      prompt: 'Click the misplaced constructor call.',
      code: `public class C {
  private int p;
  public C() {
    System.out.println("Creating C");
    this(0);
  }
  public C(int p) { this.p = p; }
}`,
      bugLine: 5,
      fixCode: '    this(0); // Must be line 4 — FIRST statement!',
      hint: 'Where MUST this(...) appear inside a constructor?',
      explanation: 'In Java, calling another constructor with this(...) MUST be the very first statement in the constructor.',
    },
    {
      id: 'ch9-bug-5',
      title: 'Test.id vs this.id',
      prompt: 'Click the illegal line inside m2().',
      code: `public class Test {
  private int id;
  public void m1() {
    this.id = 45;
  }
  public void m2() {
    Test.id = 45;
  }
}`,
      bugLine: 7,
      fixCode: '    this.id = 45;',
      hint: 'Is id a static variable or an instance variable?',
      explanation: 'id is an instance variable, so Test.id is illegal — use this.id.',
    },
  ],
  quickChecks: [
    {
      id: 'ch9-qc-1',
      tag: 'True / False',
      midtermStyle: true,
      question: 'A constructor in Java can have a void return type.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Constructors have NO return type — not even void. Adding void turns it into a regular method.',
    },
    {
      id: 'ch9-qc-2',
      tag: 'MCQ',
      midtermStyle: true,
      question: 'In a UML class diagram, what does -radius: double mean?',
      options: [
        'A public method returning radius',
        'A private data field named radius of type double',
        'A constructor that creates a circle',
        'A static constant named radius',
      ],
      correctIndex: 1,
      explanation: 'In UML, "-" means private, "+" means public, "#" means protected, and field syntax is name: type.',
    },
    {
      id: 'ch9-qc-3',
      tag: 'Output Trace',
      midtermStyle: true,
      question: 'What is account1’s balance after these three statements execute?',
      code: `BankAccount account1 = new BankAccount(101, "Ali", 500);
BankAccount account2 = account1;
account2.deposit(200);`,
      options: ['500', '200', '700', 'Compile error'],
      correctIndex: 2,
      explanation: 'account1 and account2 reference the SAME BankAccount object! Depositing 200 through account2 raises account1’s balance to 700.',
    },
    {
      id: 'ch9-qc-4',
      tag: 'What is Wrong?',
      midtermStyle: true,
      question: 'Why is this Student class NOT immutable even though its field is private with no setter?',
      code: `class Student {
  private StringBuilder name = new StringBuilder("Ali");
  public StringBuilder getName() {
    return name;
  }
}`,
      options: [
        'StringBuilder cannot be private',
        'The getter returns the original mutable object reference',
        'Immutable classes must have static fields',
        'It needs a void return type',
      ],
      correctIndex: 1,
      explanation: 'Callers can run s.getName().append("...") and mutate the original object! Return new StringBuilder(name) to make it immutable.',
    },
    {
      id: 'ch9-qc-5',
      tag: 'MCQ',
      midtermStyle: true,
      question: 'In Circle, radius is an instance variable and numberOfObjects is static. Which has a SEPARATE copy for each object?',
      options: ['radius', 'numberOfObjects', 'Both', 'Neither'],
      correctIndex: 0,
      explanation: 'Instance variables (radius) belong to each object separately. Static variables (numberOfObjects) have ONE shared copy.',
    },
    {
      id: 'ch9-qc-6',
      tag: 'True / False',
      midtermStyle: true,
      question: 'A private field in class Circle can be accessed directly inside Circle’s own main() method.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! private restricts access from OUTSIDE classes — any method inside Circle (including main) can access it.',
    },
  ],
};
