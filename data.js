/* ============================================================
   OOP Final Reviewer — data
   All content is local. No network requests, no tracking.
   ============================================================ */

const MODULES = [
  { id: "m5", num: "05", title: "Functions, Modules & Packages", short: "Functions & modules", priority: 3, icon: "i-terminal", color: "var(--m5)", soft: "var(--m5-soft)", quizId: "quiz-m5",
    blurb: "Arguments, return values, scope, imports, and packages." },
  { id: "m6", num: "06", title: "Introduction to OOP", short: "OOP basics", priority: 5, icon: "i-book", color: "var(--m6)", soft: "var(--m6-soft)", quizId: "quiz-m6",
    blurb: "Classes, objects, attributes, methods, __init__, and self." },
  { id: "m7", num: "07", title: "Access Modifiers & Properties", short: "Access & properties", priority: 5, icon: "i-target", color: "var(--m7)", soft: "var(--m7-soft)", quizId: "quiz-m7",
    blurb: "Public, protected, private, name mangling, getters, and setters." },
  { id: "m8", num: "08", title: "Encapsulation & Inheritance", short: "Encapsulation & inheritance", priority: 5, icon: "i-target", color: "var(--m8)", soft: "var(--m8-soft)", quizId: "quiz-m8",
    blurb: "Protecting data, reusing classes, super(), and overriding." },
  { id: "m9", num: "09", title: "Polymorphism & Abstraction", short: "Polymorphism & abstraction", priority: 5, icon: "i-shuffle", color: "var(--m9)", soft: "var(--m9-soft)", quizId: "quiz-m9",
    blurb: "Duck typing, dunder methods, ABCs, and abstract methods." },
  { id: "m10", num: "10", title: "Class Relationships", short: "Class relationships", priority: 4, icon: "i-compass", color: "var(--m10)", soft: "var(--m10-soft)", quizId: "quiz-m10",
    blurb: "Association, aggregation, composition, dependency, and UML." }
];

const MODE_LIST = [
  { id: "quiz-m5", title: "Module 5 Quiz", subtitle: "Functions, modules & packages", type: "quiz", module: "m5", count: 10, time: 0, pass: 75, icon: "i-terminal", tone: "blue" },
  { id: "quiz-m6", title: "Module 6 Quiz", subtitle: "Introduction to OOP", type: "quiz", module: "m6", count: 10, time: 0, pass: 75, icon: "i-book", tone: "violet" },
  { id: "quiz-m7", title: "Module 7 Quiz", subtitle: "Access modifiers & properties", type: "quiz", module: "m7", count: 10, time: 0, pass: 75, icon: "i-target", tone: "rose" },
  { id: "quiz-m8", title: "Module 8 Quiz", subtitle: "Encapsulation & inheritance", type: "quiz", module: "m8", count: 10, time: 0, pass: 75, icon: "i-target", tone: "green" },
  { id: "quiz-m9", title: "Module 9 Quiz", subtitle: "Polymorphism & abstraction", type: "quiz", module: "m9", count: 10, time: 0, pass: 75, icon: "i-shuffle", tone: "amber" },
  { id: "quiz-m10", title: "Module 10 Quiz", subtitle: "Class relationships", type: "quiz", module: "m10", count: 10, time: 0, pass: 75, icon: "i-compass", tone: "cyan" },
  { id: "mixed", title: "Mixed Practice", subtitle: "20 questions drawn from all six modules", type: "quiz", module: null, count: 20, time: 0, pass: 75, icon: "i-quiz", tone: "accent" },
  { id: "quick", title: "Quick 10", subtitle: "A fast mixed set for spare minutes", type: "quiz", module: null, count: 10, time: 0, pass: 70, icon: "i-bolt", tone: "accent" },
  { id: "mock-a", title: "Mock Exam A", subtitle: "Comprehensive final simulation · 40 items · 45 minutes", type: "mock", module: null, count: 40, time: 45 * 60, pass: 75, icon: "i-exam", tone: "orange" },
  { id: "mock-b", title: "Mock Exam B", subtitle: "Second sitting · 30 items · 35 minutes", type: "mock", module: null, count: 30, time: 35 * 60, pass: 75, icon: "i-exam", tone: "orange" },
  { id: "rapid", title: "Rapid Fire", subtitle: "20 items · 15 minutes · speed matters", type: "mock", module: null, count: 20, time: 15 * 60, pass: 75, icon: "i-clock", tone: "violet" }
];

/* ---------- Question helpers ---------- */

const escHTML = (s) => String(s)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

const py = (code) => `<div class="code-wrap"><div class="code-top"><span></span><span></span><span></span><em>python</em></div><pre class="code">${escHTML(code.trim())}</pre></div>`;

/* ---------- Question bank: 84 unique questions (14 per module) ----------
   The first 10 of each module are the fixed module quiz (core: true).
   The extras are used by mixed practice and the mock exams.
--------------------------------------------------------------------- */

const QUESTIONS = [
  /* ================= MODULE 5 ================= */
  {
    id: "m5-01", module: "m5", core: true, topic: "Defining functions", skill: "concept", difficulty: "easy",
    q: "Which keyword is used to define a function in Python?",
    options: ["class", "def", "return", "import"],
    answer: 1,
    why: "<code>def</code> starts a function definition. <code>class</code> defines a class, and <code>return</code> sends a value back from inside a function."
  },
  {
    id: "m5-02", module: "m5", core: true, topic: "Parameters & arguments", skill: "concept", difficulty: "easy",
    q: "In <code>def greet(name):</code>, what is <code>name</code> called?",
    options: ["An argument", "A parameter", "A return value", "A class attribute"],
    answer: 1,
    why: "<code>name</code> is a <b>parameter</b> because it appears in the function definition. The actual value passed in, such as <code>greet(\"Ana\")</code>, is the <b>argument</b>."
  },
  {
    id: "m5-03", module: "m5", core: true, topic: "*args", skill: "concept", difficulty: "easy",
    q: "What data type does <code>*args</code> collect extra positional arguments into?",
    options: ["A list", "A tuple", "A dictionary", "A set"],
    answer: 1,
    why: "<code>*args</code> collects extra positional arguments into a <b>tuple</b>. That is why you can loop over <code>args</code> or pass it to <code>sum()</code>."
  },
  {
    id: "m5-04", module: "m5", core: true, topic: "**kwargs", skill: "concept", difficulty: "easy",
    q: "What data type does <code>**kwargs</code> collect extra keyword arguments into?",
    options: ["A tuple", "A list", "A dictionary", "A string"],
    answer: 2,
    why: "<code>**kwargs</code> collects extra keyword arguments into a <b>dictionary</b>, using the argument names as keys."
  },
  {
    id: "m5-05", module: "m5", core: true, topic: "Return values", skill: "concept", difficulty: "easy",
    q: "A function reaches its end without executing a <code>return</code> statement. What does it return?",
    options: ["0", "False", "None", "An empty string"],
    answer: 2,
    why: "Python automatically returns <code>None</code> when a function has no <code>return</code>. <code>print()</code> also returns <code>None</code>; it only displays text."
  },
  {
    id: "m5-06", module: "m5", core: true, topic: "Default arguments", skill: "code", difficulty: "easy",
    q: "What is the output?" + py(`def add(a, b=5):
    return a + b

print(add(2))`),
    options: ["2", "5", "7", "10"],
    answer: 2,
    why: "<code>a</code> gets 2 and <code>b</code> uses its default value 5. The function returns 2 + 5 = <b>7</b>."
  },
  {
    id: "m5-07", module: "m5", core: true, topic: "LEGB", skill: "concept", difficulty: "easy",
    q: "What is the correct order of Python's LEGB name search?",
    options: ["Local, External, Global, Built-in", "Local, Enclosing, Global, Built-in", "Local, Enclosing, General, Boolean", "List, Enclosing, Global, Built-in"],
    answer: 1,
    why: "LEGB stands for <b>L</b>ocal → <b>E</b>nclosing → <b>G</b>lobal → <b>B</b>uilt-in. Python stops at the first scope where the name is found."
  },
  {
    id: "m5-08", module: "m5", core: true, topic: "Scope", skill: "code", difficulty: "medium",
    q: "What is the output?" + py(`x = 10

def show():
    x = 3
    print(x)

show()
print(x)`),
    options: ["10 then 10", "3 then 3", "3 then 10", "10 then 3"],
    answer: 2,
    why: "The <code>x = 3</code> inside <code>show()</code> creates a <b>local</b> variable that shadows the global one. It prints 3; after the function ends, the global <code>x</code> is still 10."
  },
  {
    id: "m5-09", module: "m5", core: true, topic: "Main guard", skill: "concept", difficulty: "medium",
    q: "What is the purpose of <code>if __name__ == \"__main__\":</code>?",
    options: ["It runs whenever the file is imported", "It runs only when the file is executed directly", "It automatically creates a main function", "It imports the main module"],
    answer: 1,
    why: "When a file is run directly, <code>__name__</code> is <code>\"__main__\"</code>. When the file is imported, it is the module name, so the guarded block is skipped."
  },
  {
    id: "m5-10", module: "m5", core: true, topic: "Modules & packages", skill: "concept", difficulty: "easy",
    q: "Which statement correctly distinguishes a module from a package?",
    options: ["A module is a folder; a package is a .py file", "A module is a .py file; a package is a folder of modules", "Both must be built into Python", "A package is a single function"],
    answer: 1,
    why: "A <b>module</b> is one Python file. A <b>package</b> is a folder containing multiple modules (usually with an <code>__init__.py</code>)."
  },
  {
    id: "m5-11", module: "m5", core: false, topic: "Lambda", skill: "code", difficulty: "easy",
    q: "What is the output?" + py(`square = lambda x: x * x
print(square(5))`),
    options: ["5", "10", "25", "55"],
    answer: 2,
    why: "The lambda squares its argument. <code>5 * 5 = 25</code>. Lambda functions automatically return their single expression."
  },
  {
    id: "m5-12", module: "m5", core: false, topic: "Import aliases", skill: "concept", difficulty: "easy",
    q: "After <code>import math as m</code>, how do you call the square-root function?",
    options: ["<code>sqrt(16)</code>", "<code>math.sqrt(16)</code>", "<code>m.sqrt(16)</code>", "<code>m-&gt;sqrt(16)</code>"],
    answer: 2,
    why: "The alias <code>m</code> now refers to the entire <code>math</code> module, so you call <code>m.sqrt(16)</code>."
  },
  {
    id: "m5-13", module: "m5", core: false, topic: "Return vs. print", skill: "concept", difficulty: "easy",
    q: "Which statement sends a value back so it can be stored in a variable and reused?",
    options: ["<code>print()</code>", "<code>return</code>", "<code>def</code>", "<code>pass</code>"],
    answer: 1,
    why: "<code>return</code> sends a value back to the caller, allowing <code>result = add(5, 3)</code>. <code>print()</code> only displays a value."
  },
  {
    id: "m5-14", module: "m5", core: false, topic: "Keyword arguments", skill: "code", difficulty: "easy",
    q: "What is the output?" + py(`def pet(kind, name):
    print(name, "is a", kind)

pet(name="Bantay", kind="dog")`),
    options: ["dog is a Bantay", "Bantay is a dog", "TypeError", "None"],
    answer: 1,
    why: "Keyword arguments are matched by name, so <code>name</code> gets <code>\"Bantay\"</code> and <code>kind</code> gets <code>\"dog\"</code>. The output is <b>Bantay is a dog</b>."
  },

  /* ================= MODULE 6 ================= */
  {
    id: "m6-01", module: "m6", core: true, topic: "OOP definition", skill: "concept", difficulty: "easy",
    q: "Object-Oriented Programming organizes code primarily around what?",
    options: ["Functions and steps", "Objects that combine data and behavior", "Files and folders", "Database tables only"],
    answer: 1,
    why: "OOP organizes code around <b>objects</b>. An object bundles attributes (data) with methods (behavior)."
  },
  {
    id: "m6-02", module: "m6", core: true, topic: "Attributes vs. methods", skill: "concept", difficulty: "easy",
    q: "Which of these is an <b>attribute</b> of a Car object?",
    options: ["<code>start()</code>", "<code>accelerate()</code>", "<code>color</code>", "<code>brake()</code>"],
    answer: 2,
    why: "<code>color</code> is data the car <b>has</b>, so it is an attribute. <code>start()</code>, <code>accelerate()</code>, and <code>brake()</code> are actions the car <b>does</b>, so they are methods."
  },
  {
    id: "m6-03", module: "m6", core: true, topic: "Class", skill: "concept", difficulty: "easy",
    q: "What is a class?",
    options: ["An object created from a function", "A blueprint used to create objects", "A Python file containing imports", "A single reusable variable"],
    answer: 1,
    why: "A class is a <b>blueprint or template</b>. Objects are the actual instances created from that blueprint."
  },
  {
    id: "m6-04", module: "m6", core: true, topic: "Object", skill: "concept", difficulty: "easy",
    q: "An object is best described as...",
    options: ["A blueprint for a class", "An instance of a class", "A module imported into a file", "A Python keyword"],
    answer: 1,
    why: "An object is a specific <b>instance</b> of a class. The terms object and instance are often used interchangeably."
  },
  {
    id: "m6-05", module: "m6", core: true, topic: "Constructor", skill: "concept", difficulty: "easy",
    q: "When does <code>__init__</code> run?",
    options: ["When the module is imported", "When the object is deleted", "Automatically when an object is created", "Only when you call it manually"],
    answer: 2,
    why: "<code>__init__</code> runs automatically when an object is created, such as <code>Student(\"Ana\", 20)</code>. It initializes the object's attributes."
  },
  {
    id: "m6-06", module: "m6", core: true, topic: "self", skill: "concept", difficulty: "easy",
    q: "What does <code>self</code> represent inside an instance method?",
    options: ["The parent class", "The current object", "The imported module", "The class name as a string"],
    answer: 1,
    why: "<code>self</code> refers to the <b>current object</b>. Python passes the object automatically when you call a method such as <code>s.greet()</code>."
  },
  {
    id: "m6-07", module: "m6", core: true, topic: "Object characteristics", skill: "concept", difficulty: "easy",
    q: "Which characteristic of an object refers to the data it stores?",
    options: ["Behavior", "Identity", "State", "Inheritance"],
    answer: 2,
    why: "<b>State</b> is the data stored in the object. <b>Behavior</b> is what it can do, and <b>identity</b> is what makes it distinct."
  },
  {
    id: "m6-08", module: "m6", core: true, topic: "Instance attributes", skill: "code", difficulty: "easy",
    q: "What is the output?" + py(`class Student:
    def __init__(self, name):
        self.name = name

s1 = Student("Ana")
s2 = Student("Ben")

print(s1.name)
print(s2.name)`),
    options: ["Ana then Ben", "Ben then Ana", "Ana then Ana", "AttributeError"],
    answer: 0,
    why: "Each object has its own <code>name</code> instance attribute. <code>s1.name</code> is <code>\"Ana\"</code> and <code>s2.name</code> is <code>\"Ben\"</code>."
  },
  {
    id: "m6-09", module: "m6", core: true, topic: "Class attributes", skill: "code", difficulty: "easy",
    q: "What is the output?" + py(`class Student:
    school = "ABC"

s1 = Student()
s2 = Student()

print(s1.school)
print(s2.school)`),
    options: ["ABC then ABC", "ABC then AttributeError", "AttributeError twice", "None then None"],
    answer: 0,
    why: "<code>school</code> is a class attribute shared by all instances, so both objects see <code>\"ABC\"</code>."
  },
  {
    id: "m6-10", module: "m6", core: true, topic: "Attribute shadowing", skill: "code", difficulty: "medium",
    q: "What is the output?" + py(`class Student:
    school = "ABC"

s1 = Student()
s2 = Student()
s1.school = "XYZ"

print(s1.school)
print(s2.school)`),
    options: ["ABC then XYZ", "XYZ then ABC", "XYZ then XYZ", "AttributeError"],
    answer: 1,
    why: "Assigning <code>s1.school</code> creates an <b>instance attribute</b> that shadows the class attribute for <code>s1</code> only. <code>s2</code> still reads the shared class value, <code>\"ABC\"</code>."
  },
  {
    id: "m6-11", module: "m6", core: false, topic: "Class vs. instance attributes", skill: "concept", difficulty: "easy",
    q: "Which attribute is defined directly in the class body and shared by all objects?",
    options: ["An instance attribute", "A class attribute", "A local variable", "A parameter"],
    answer: 1,
    why: "A <b>class attribute</b> is defined directly inside the class, outside <code>__init__</code>. It is shared until an instance shadows it."
  },
  {
    id: "m6-12", module: "m6", core: false, topic: "Mutable class attributes", skill: "code", difficulty: "hard",
    q: "What is the output?" + py(`class Student:
    tags = []

s1 = Student()
s2 = Student()
s1.tags.append("honor")

print(s2.tags)`),
    options: ["[]", "['honor']", "AttributeError", "honor"],
    answer: 1,
    why: "The list is a <b>class attribute</b>, so both objects share it. Mutating it through <code>s1</code> also changes what <code>s2.tags</code> sees. Create mutable data in <code>__init__</code> if each object needs its own copy."
  },
  {
    id: "m6-13", module: "m6", core: false, topic: "Instance methods", skill: "code", difficulty: "medium",
    q: "What happens?" + py(`class Greeter:
    def hello():
        print("Hi")

g = Greeter()
g.hello()`),
    options: ["It prints Hi", "It raises TypeError", "It raises AttributeError", "It prints None"],
    answer: 1,
    why: "An instance method must accept <code>self</code>. Python automatically passes <code>g</code> when <code>g.hello()</code> is called, but <code>hello()</code> accepts zero arguments, so a <code>TypeError</code> is raised."
  },
  {
    id: "m6-14", module: "m6", core: false, topic: "Identity", skill: "code", difficulty: "easy",
    q: "What is the output?" + py(`class Student:
    pass

s1 = Student()
s2 = Student()

print(s1 is s2)`),
    options: ["True", "False", "None", "TypeError"],
    answer: 1,
    why: "Two objects created from the same class are separate instances. <code>is</code> compares identity, so <code>s1 is s2</code> is <b>False</b>."
  },

  /* ================= MODULE 7 ================= */
  {
    id: "m7-01", module: "m7", core: true, topic: "Private attributes", skill: "concept", difficulty: "easy",
    q: "Which attribute is written with Python's private naming convention?",
    options: ["<code>self.name</code>", "<code>self._name</code>", "<code>self.__name</code>", "<code>self.name_</code>"],
    answer: 2,
    why: "A <b>double leading underscore</b>, <code>self.__name</code>, marks a private attribute and triggers name mangling. A single underscore is protected by convention."
  },
  {
    id: "m7-02", module: "m7", core: true, topic: "Protected attributes", skill: "concept", difficulty: "easy",
    q: "What does a single leading underscore, as in <code>self._grade</code>, mean?",
    options: ["The attribute is completely inaccessible", "It is protected by convention, but Python still allows access", "The attribute is automatically private and mangled", "It is a class attribute"],
    answer: 1,
    why: "<code>_grade</code> is <b>protected by convention</b>. Other programmers are warned not to touch it directly, but Python does not enforce that."
  },
  {
    id: "m7-03", module: "m7", core: true, topic: "Name mangling", skill: "concept", difficulty: "medium",
    q: "Inside class <code>Student</code>, what does <code>self.__id</code> become after name mangling?",
    options: ["<code>self._id</code>", "<code>self.__Student_id</code>", "<code>self._Student__id</code>", "<code>self.Student.__id</code>"],
    answer: 2,
    why: "Python prefixes the attribute with an underscore and the class name: <code>__id</code> becomes <code>_Student__id</code>."
  },
  {
    id: "m7-04", module: "m7", core: true, topic: "Name mangling", skill: "code", difficulty: "medium",
    q: "What is the output?" + py(`class Student:
    def __init__(self):
        self.__id = 101

s = Student()
print(s._Student__id)`),
    options: ["101", "AttributeError", "None", "Student.__id"],
    answer: 0,
    why: "The private attribute was stored as <code>_Student__id</code>. Accessing it by that mangled name works, which is exactly how name mangling hides the original name without deleting the data."
  },
  {
    id: "m7-05", module: "m7", core: true, topic: "Private access", skill: "code", difficulty: "easy",
    q: "What happens?" + py(`class Student:
    def __init__(self):
        self.__id = 101

s = Student()
print(s.__id)`),
    options: ["It prints 101", "It prints None", "It raises AttributeError", "It raises TypeError"],
    answer: 2,
    why: "The attribute is stored as <code>_Student__id</code>, so <code>s.__id</code> does not exist from outside the class. Python raises <code>AttributeError</code>."
  },
  {
    id: "m7-06", module: "m7", core: true, topic: "Property getter", skill: "concept", difficulty: "easy",
    q: "Which decorator turns a method into a property getter?",
    options: ["<code>@setter</code>", "<code>@property</code>", "<code>@abstractmethod</code>", "<code>@classmethod</code>"],
    answer: 1,
    why: "<code>@property</code> makes the method readable like an attribute, e.g. <code>s.grade</code> instead of <code>s.grade()</code>."
  },
  {
    id: "m7-07", module: "m7", core: true, topic: "Property setter", skill: "concept", difficulty: "easy",
    q: "For a property named <code>grade</code>, which decorator defines its setter?",
    options: ["<code>@property</code>", "<code>@setter</code>", "<code>@grade.setter</code>", "<code>@grade.getter</code>"],
    answer: 2,
    why: "The setter uses the property name: <code>@grade.setter</code>. The method must also be named <code>grade</code>."
  },
  {
    id: "m7-08", module: "m7", core: true, topic: "Read-only properties", skill: "concept", difficulty: "medium",
    q: "A property has a getter but no setter. What happens if you assign to it?",
    options: ["The value is stored normally", "It raises ValueError", "It raises TypeError", "It raises AttributeError"],
    answer: 3,
    why: "A getter-only property is <b>read-only</b>. Assigning to it raises <code>AttributeError</code> because no setter exists."
  },
  {
    id: "m7-09", module: "m7", core: true, topic: "Validation", skill: "concept", difficulty: "easy",
    q: "A setter rejects an invalid value with <code>raise ValueError(\"Invalid grade\")</code>. What error does the caller see?",
    options: ["AttributeError", "TypeError", "ValueError", "NameError"],
    answer: 2,
    why: "The setter explicitly raises <code>ValueError</code>, so the caller sees that exception. <code>AttributeError</code> is more typical for a missing attribute or a read-only property."
  },
  {
    id: "m7-10", module: "m7", core: true, topic: "Property access", skill: "concept", difficulty: "easy",
    q: "A property named <code>grade</code> has a getter. Which expression reads its value?",
    options: ["<code>s.grade()</code>", "<code>s.grade</code>", "<code>s.property()</code>", "<code>s.grade[]</code>"],
    answer: 1,
    why: "Properties are accessed like attributes: <code>s.grade</code>. Adding parentheses tries to call the returned value, which often raises <code>TypeError</code>."
  },
  {
    id: "m7-11", module: "m7", core: false, topic: "Protected vs. private", skill: "concept", difficulty: "medium",
    q: "Which statement correctly compares <code>_name</code> and <code>__name</code>?",
    options: ["<code>_name</code> is private and mangled; <code>__name</code> is public", "<code>_name</code> is protected by convention; <code>__name</code> is private and mangled", "Both are completely inaccessible from outside the class", "Both are class attributes"],
    answer: 1,
    why: "One underscore is a <b>convention</b>; Python still allows access. Two underscores trigger <b>name mangling</b>, so the original name cannot be used directly from outside."
  },
  {
    id: "m7-12", module: "m7", core: false, topic: "Property getter", skill: "code", difficulty: "easy",
    q: "What is the output?" + py(`class Student:
    def __init__(self):
        self._grade = 95

    @property
    def grade(self):
        return self._grade

s = Student()
print(s.grade)`),
    options: ["0", "95", "AttributeError", "None"],
    answer: 1,
    why: "<code>@property</code> lets <code>s.grade</code> call the getter, which returns the backing field <code>_grade</code>, 95."
  },
  {
    id: "m7-13", module: "m7", core: false, topic: "Setter validation", skill: "code", difficulty: "medium",
    q: "What happens?" + py(`class Student:
    def __init__(self):
        self._grade = 0

    @property
    def grade(self):
        return self._grade

    @grade.setter
    def grade(self, value):
        if 0 <= value <= 100:
            self._grade = value
        else:
            raise ValueError("Invalid grade")

s = Student()
s.grade = 150`),
    options: ["It stores 150", "It raises AttributeError", "It raises ValueError", "It raises TypeError"],
    answer: 2,
    why: "150 is outside 0–100, so the setter executes <code>raise ValueError(\"Invalid grade\")</code>. The invalid value is never stored."
  },
  {
    id: "m7-14", module: "m7", core: false, topic: "Name mangling", skill: "concept", difficulty: "medium",
    q: "Why does Python use name mangling for private attributes?",
    options: ["To delete the attribute permanently", "To make the attribute impossible to access under any name", "To reduce accidental access and name clashes", "To convert the attribute into a class attribute"],
    answer: 2,
    why: "Name mangling is primarily a <b>safety convention</b> that discourages accidental access and avoids some name clashes. It is not absolute security."
  },

  /* ================= MODULE 8 ================= */
  {
    id: "m8-01", module: "m8", core: true, topic: "Encapsulation", skill: "concept", difficulty: "easy",
    q: "Encapsulation is best described as...",
    options: ["Creating multiple classes", "Combining data and methods while protecting internal data", "Inheriting from a parent class", "Using a method with the same name in several classes"],
    answer: 1,
    why: "Encapsulation bundles data and methods and controls access to the object's internal data through private attributes, methods, and validation."
  },
  {
    id: "m8-02", module: "m8", core: true, topic: "Inheritance", skill: "concept", difficulty: "easy",
    q: "Inheritance allows a new class to...",
    options: ["Hide its implementation details", "Acquire the attributes and methods of an existing class", "Protect its data with underscores", "Produce many forms from one method call"],
    answer: 1,
    why: "Inheritance lets a child class <b>reuse</b> the attributes and methods of a parent class, then extend or override them."
  },
  {
    id: "m8-03", module: "m8", core: true, topic: "Parent class", skill: "concept", difficulty: "easy",
    q: "Which pair are synonyms for a parent class?",
    options: ["Derived class, subclass", "Base class, superclass", "Child class, subclass", "Object, instance"],
    answer: 1,
    why: "A parent class is also called a <b>base class</b> or <b>superclass</b>. A child is a derived class or subclass."
  },
  {
    id: "m8-04", module: "m8", core: true, topic: "Child class", skill: "concept", difficulty: "easy",
    q: "Which pair are synonyms for a child class?",
    options: ["Base class, superclass", "Parent class, superclass", "Derived class, subclass", "Instance, object"],
    answer: 2,
    why: "A child class is also called a <b>derived class</b> or <b>subclass</b>. It inherits from the parent/superclass."
  },
  {
    id: "m8-05", module: "m8", core: true, topic: "super()", skill: "concept", difficulty: "easy",
    q: "What is the purpose of <code>super()</code> in a child class?",
    options: ["It deletes the parent class", "It creates a new object", "It calls methods from the parent class", "It makes an attribute private"],
    answer: 2,
    why: "<code>super()</code> gives the child access to the parent's methods, including <code>super().__init__()</code> to run the parent constructor."
  },
  {
    id: "m8-06", module: "m8", core: true, topic: "Inherited methods", skill: "code", difficulty: "easy",
    q: "What is the output?" + py(`class Parent:
    def greet(self):
        print("Hello")

class Child(Parent):
    pass

c = Child()
c.greet()`),
    options: ["Hello", "AttributeError", "None", "Child"],
    answer: 0,
    why: "<code>Child</code> adds nothing, but it inherits <code>greet()</code> from <code>Parent</code>, so the call prints <b>Hello</b>."
  },
  {
    id: "m8-07", module: "m8", core: true, topic: "Overriding", skill: "code", difficulty: "easy",
    q: "What is the output?" + py(`class Animal:
    def sound(self):
        print("Animal")

class Dog(Animal):
    def sound(self):
        print("Bark")

Dog().sound()`),
    options: ["Animal", "Bark", "Animal then Bark", "TypeError"],
    answer: 1,
    why: "<code>Dog</code> overrides <code>sound()</code> with its own version. Since the object is a <code>Dog</code>, <b>Bark</b> is printed."
  },
  {
    id: "m8-08", module: "m8", core: true, topic: "Extending methods", skill: "code", difficulty: "medium",
    q: "What is the output?" + py(`class Animal:
    def sound(self):
        print("Animal sound")

class Dog(Animal):
    def sound(self):
        super().sound()
        print("Bark")

Dog().sound()`),
    options: ["Bark only", "Animal sound only", "Animal sound then Bark", "Bark then Animal sound"],
    answer: 2,
    why: "<code>super().sound()</code> calls the parent version first, so <b>Animal sound</b> prints, then the child adds <b>Bark</b>."
  },
  {
    id: "m8-09", module: "m8", core: true, topic: "Constructors and super()", skill: "code", difficulty: "medium",
    q: "What is the output?" + py(`class Animal:
    def __init__(self):
        print("Animal created")

class Dog(Animal):
    def __init__(self):
        super().__init__()
        print("Dog created")

Dog()`),
    options: ["Animal created then Dog created", "Dog created then Animal created", "Dog created only", "Animal created only"],
    answer: 0,
    why: "<code>super().__init__()</code> runs the parent constructor first, printing <b>Animal created</b>. Control returns to the child, which prints <b>Dog created</b>."
  },
  {
    id: "m8-10", module: "m8", core: true, topic: "Four pillars", skill: "concept", difficulty: "easy",
    q: "Which pillar is matched with its purpose correctly?",
    options: ["Encapsulation — many forms", "Inheritance — reuse", "Polymorphism — protect data", "Abstraction — reuse"],
    answer: 1,
    why: "<b>Inheritance = reuse.</b> Encapsulation = protect; abstraction = hide; polymorphism = many forms."
  },
  {
    id: "m8-11", module: "m8", core: false, topic: "Why encapsulation", skill: "concept", difficulty: "easy",
    q: "Which of these is <b>NOT</b> a reason to use encapsulation?",
    options: ["Validate data before storing it", "Protect internal data from accidental changes", "Allow the internal implementation to change later", "Make every attribute public and freely editable"],
    answer: 3,
    why: "Making every attribute public does the opposite of encapsulation. Validation, safety, and freedom to change internals are the main reasons to encapsulate."
  },
  {
    id: "m8-12", module: "m8", core: false, topic: "Encapsulation code", skill: "code", difficulty: "medium",
    q: "What is the output?" + py(`class BankAccount:
    def __init__(self, balance):
        self.__balance = balance

    def deposit(self, amount):
        if amount <= 0:
            return "Invalid amount"
        self.__balance += amount

    @property
    def balance(self):
        return self.__balance

account = BankAccount(1000)
account.deposit(500)
print(account.balance)`),
    options: ["1000", "1500", "500", "Invalid amount"],
    answer: 1,
    why: "The account starts at 1000. <code>deposit(500)</code> adds 500 because it is positive, so the balance property returns <b>1500</b>."
  },
  {
    id: "m8-13", module: "m8", core: false, topic: "super() trap", skill: "code", difficulty: "hard",
    q: "What happens?" + py(`class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self):
        pass

d = Dog()
print(d.name)`),
    options: ["It prints None", "It raises AttributeError", "It prints Dog", "It raises TypeError"],
    answer: 1,
    why: "The child defines its own <code>__init__</code> but never calls <code>super().__init__(name)</code>, so the parent never creates <code>self.name</code>. Accessing <code>d.name</code> raises <code>AttributeError</code>."
  },
  {
    id: "m8-14", module: "m8", core: false, topic: "isinstance", skill: "code", difficulty: "medium",
    q: "What is the output?" + py(`class Animal:
    pass

class Dog(Animal):
    pass

d = Dog()
print(isinstance(d, Animal))`),
    options: ["True", "False", "None", "TypeError"],
    answer: 0,
    why: "A <code>Dog</code> is also an <code>Animal</code> through inheritance, so <code>isinstance(d, Animal)</code> is <b>True</b>."
  },

  /* ================= MODULE 9 ================= */
  {
    id: "m9-01", module: "m9", core: true, topic: "Polymorphism", skill: "concept", difficulty: "easy",
    q: "Polymorphism means...",
    options: ["One class can only create one object", "Many forms; the same call can produce different behavior", "Private data is hidden", "Code is reused through inheritance"],
    answer: 1,
    why: "Polymorphism means <b>many forms</b>. The same method call can behave differently depending on the object. Inheritance is one way to achieve it, but not the definition."
  },
  {
    id: "m9-02", module: "m9", core: true, topic: "Method overriding", skill: "concept", difficulty: "easy",
    q: "Method overriding happens when...",
    options: ["A class is deleted", "A child class redefines a method inherited from its parent", "An object is created from a class", "A method is made private"],
    answer: 1,
    why: "Overriding is when a child provides its own version of a method already defined in the parent. The child's version is used for child objects."
  },
  {
    id: "m9-03", module: "m9", core: true, topic: "Duck typing", skill: "concept", difficulty: "easy",
    q: "What is duck typing?",
    options: ["Requiring every class to inherit from the same parent", "Using an object based on the methods it provides", "Hiding data with double underscores", "Creating an abstract class"],
    answer: 1,
    why: "Duck typing focuses on <b>behavior</b>, not ancestry. If the object has the method the code calls, it can be used — no shared parent required."
  },
  {
    id: "m9-04", module: "m9", core: true, topic: "Polymorphism code", skill: "code", difficulty: "medium",
    q: "What is the output?" + py(`class Animal:
    def sound(self):
        print("Animal sound")

class Cat(Animal):
    def sound(self):
        print("Meow")

class Dog(Animal):
    def sound(self):
        print("Bark")

animals = [Cat(), Dog()]
for animal in animals:
    animal.sound()`),
    options: ["Bark then Meow", "Meow then Bark", "Animal sound twice", "TypeError"],
    answer: 1,
    why: "The loop calls <code>sound()</code> on each object. <code>Cat</code> prints <b>Meow</b>; <code>Dog</code> prints <b>Bark</b>."
  },
  {
    id: "m9-05", module: "m9", core: true, topic: "Dunder methods", skill: "concept", difficulty: "easy",
    q: "Which dunder method defines the <code>+</code> operator for a custom object?",
    options: ["<code>__plus__</code>", "<code>__add__</code>", "<code>__sum__</code>", "<code>__eq__</code>"],
    answer: 1,
    why: "<code>__add__</code> defines <code>+</code>. <code>__eq__</code> defines <code>==</code>."
  },
  {
    id: "m9-06", module: "m9", core: true, topic: "__str__", skill: "concept", difficulty: "easy",
    q: "Which method controls the text displayed by <code>print()</code> for an object?",
    options: ["<code>__init__</code>", "<code>__str__</code>", "<code>__add__</code>", "<code>__len__</code>"],
    answer: 1,
    why: "<code>__str__</code> returns the human-readable string used by <code>print()</code> and <code>str()</code>. It must return a string."
  },
  {
    id: "m9-07", module: "m9", core: true, topic: "__len__", skill: "concept", difficulty: "easy",
    q: "Which dunder method lets <code>len(obj)</code> work on a custom object?",
    options: ["<code>__size__</code>", "<code>__count__</code>", "<code>__len__</code>", "<code>__length__</code>"],
    answer: 2,
    why: "<code>__len__</code> defines the behavior of <code>len()</code>. It should return a non-negative integer."
  },
  {
    id: "m9-08", module: "m9", core: true, topic: "Operator overloading", skill: "code", difficulty: "medium",
    q: "What is the output?" + py(`class Number:
    def __init__(self, value):
        self.value = value

    def __add__(self, other):
        return Number(self.value + other.value)

n1 = Number(5)
n2 = Number(10)
result = n1 + n2

print(result.value)`),
    options: ["5", "10", "15", "TypeError"],
    answer: 2,
    why: "<code>n1 + n2</code> calls <code>n1.__add__(n2)</code>, which returns a new <code>Number</code> with value 5 + 10 = <b>15</b>."
  },
  {
    id: "m9-09", module: "m9", core: true, topic: "Abstraction", skill: "concept", difficulty: "easy",
    q: "Abstraction is best described as...",
    options: ["Protecting data with private attributes", "Hiding implementation details and showing essential features", "Reusing a parent class", "Creating many objects from one class"],
    answer: 1,
    why: "Abstraction shows <b>what</b> something does while hiding <b>how</b> it does it. Encapsulation, by contrast, protects data."
  },
  {
    id: "m9-10", module: "m9", core: true, topic: "Abstract classes", skill: "concept", difficulty: "easy",
    q: "What happens if you directly instantiate an abstract class with an unimplemented abstract method?",
    options: ["It creates an empty object", "It raises TypeError", "It raises AttributeError", "It automatically implements the method"],
    answer: 1,
    why: "Python refuses to instantiate a class that still has abstract methods. The result is a <code>TypeError</code>."
  },
  {
    id: "m9-11", module: "m9", core: false, topic: "abc imports", skill: "concept", difficulty: "easy",
    q: "Which import provides what you need to create an abstract class?",
    options: ["<code>from abc import AbstractClass</code>", "<code>import abstract</code>", "<code>from abc import ABC, abstractmethod</code>", "<code>from abstract import ABC</code>"],
    answer: 2,
    why: "The standard import is <code>from abc import ABC, abstractmethod</code>. Inherit from <code>ABC</code> and decorate required methods with <code>@abstractmethod</code>."
  },
  {
    id: "m9-12", module: "m9", core: false, topic: "Concrete classes", skill: "concept", difficulty: "easy",
    q: "What is a concrete class?",
    options: ["A class with no methods", "A class that implements all required abstract methods and can be instantiated", "A class that inherits from nothing", "A class that only contains private attributes"],
    answer: 1,
    why: "A concrete class fulfills the abstract contract by implementing every abstract method, so it can be instantiated."
  },
  {
    id: "m9-13", module: "m9", core: false, topic: "Incomplete subclass", skill: "code", difficulty: "medium",
    q: "What happens?" + py(`from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Square(Shape):
    pass

s = Square()`),
    options: ["It creates a Square object", "It raises TypeError", "It raises AttributeError", "It prints None"],
    answer: 1,
    why: "<code>Square</code> does not implement <code>area()</code>, so it remains abstract. Trying to instantiate it raises <code>TypeError</code>."
  },
  {
    id: "m9-14", module: "m9", core: false, topic: "Abstraction vs. encapsulation", skill: "concept", difficulty: "medium",
    q: "Which statement correctly distinguishes abstraction from encapsulation?",
    options: ["Abstraction protects data; encapsulation hides complexity", "Abstraction hides complexity; encapsulation protects data", "Both mean the same thing", "Both refer to operator overloading"],
    answer: 1,
    why: "Abstraction hides <b>how</b> something works behind a simple interface. Encapsulation protects the object's <b>data</b> and controls access to it."
  },

  /* ================= MODULE 10 ================= */
  {
    id: "m10-01", module: "m10", core: true, topic: "Association", skill: "concept", difficulty: "easy",
    q: "Which keyword best describes an association?",
    options: ["Owns", "Knows", "Uses temporarily", "Inherits"],
    answer: 1,
    why: "Association is a <b>knows</b> or works-with relationship. Neither object owns the other, and both can exist independently."
  },
  {
    id: "m10-02", module: "m10", core: true, topic: "Aggregation", skill: "concept", difficulty: "easy",
    q: "Which statement describes aggregation?",
    options: ["Strong ownership; parts die with the whole", "A whole-part relationship where parts can exist independently", "Temporary use inside one method", "A parent-child inheritance relationship"],
    answer: 1,
    why: "Aggregation is a <b>has-a</b> relationship with weak ownership: the whole has parts, but the parts can exist independently."
  },
  {
    id: "m10-03", module: "m10", core: true, topic: "Composition", skill: "concept", difficulty: "easy",
    q: "Which relationship represents strong ownership, where parts are tied to the whole's lifetime?",
    options: ["Association", "Dependency", "Aggregation", "Composition"],
    answer: 3,
    why: "Composition is the strong whole-part relationship: the whole <b>owns</b> its parts, and the parts are conceptually tied to its lifetime."
  },
  {
    id: "m10-04", module: "m10", core: true, topic: "Dependency", skill: "concept", difficulty: "easy",
    q: "A class receives another object as a method parameter, uses it, and does not store it. What relationship is this?",
    options: ["Dependency", "Association", "Aggregation", "Composition"],
    answer: 0,
    why: "This is <b>dependency</b>: a temporary use inside a method. The object is not stored as an attribute, so the relationship is weaker than association."
  },
  {
    id: "m10-05", module: "m10", core: true, topic: "Relationship strength", skill: "concept", difficulty: "medium",
    q: "What is the correct order from weakest to strongest relationship?",
    options: ["Composition → Aggregation → Association → Dependency", "Dependency → Association → Aggregation → Composition", "Association → Dependency → Composition → Aggregation", "Aggregation → Composition → Dependency → Association"],
    answer: 1,
    why: "The standard order is <b>Dependency → Association → Aggregation → Composition</b>. Ownership and lifetime dependence increase as you move right."
  },
  {
    id: "m10-06", module: "m10", core: true, topic: "UML", skill: "concept", difficulty: "easy",
    q: "Which relationship uses a filled diamond in UML?",
    options: ["Association", "Aggregation", "Composition", "Dependency"],
    answer: 2,
    why: "A <b>filled diamond ◆</b> means <b>composition</b>. A hollow diamond ◇ means aggregation."
  },
  {
    id: "m10-07", module: "m10", core: true, topic: "UML", skill: "concept", difficulty: "easy",
    q: "Which relationship uses a hollow diamond in UML?",
    options: ["Composition", "Aggregation", "Association", "Dependency"],
    answer: 1,
    why: "A <b>hollow diamond ◇</b> means <b>aggregation</b>. The diamond goes on the whole side."
  },
  {
    id: "m10-08", module: "m10", core: true, topic: "Identify relationship", skill: "concept", difficulty: "easy",
    q: "Teacher and Student is what kind of relationship?",
    options: ["Dependency", "Association", "Aggregation", "Composition"],
    answer: 1,
    why: "They know and work with each other, but neither owns the other. That is <b>association</b>."
  },
  {
    id: "m10-09", module: "m10", core: true, topic: "Identify relationship", skill: "concept", difficulty: "easy",
    q: "Team and Player is what kind of relationship?",
    options: ["Association", "Composition", "Aggregation", "Dependency"],
    answer: 2,
    why: "A team <b>has</b> players, but players can exist without the team and can move to another team. That is <b>aggregation</b>."
  },
  {
    id: "m10-10", module: "m10", core: true, topic: "Identify relationship", skill: "concept", difficulty: "easy",
    q: "House and Room is what kind of relationship?",
    options: ["Association", "Dependency", "Aggregation", "Composition"],
    answer: 3,
    why: "The house <b>owns</b> its rooms; the rooms are parts of that house and are tied to its lifetime. That is <b>composition</b>."
  },
  {
    id: "m10-11", module: "m10", core: false, topic: "Identify relationship", skill: "concept", difficulty: "easy",
    q: "Cashier and Printer, where the printer is passed into <code>checkout()</code> and not stored, is what relationship?",
    options: ["Dependency", "Association", "Aggregation", "Composition"],
    answer: 0,
    why: "The printer is used temporarily inside a method and is not stored in an attribute. That is <b>dependency</b>."
  },
  {
    id: "m10-12", module: "m10", core: false, topic: "Association code", skill: "code", difficulty: "easy",
    q: "What is the output?" + py(`class Teacher:
    def __init__(self, name):
        self.name = name

class Student:
    def __init__(self, name, teacher):
        self.name = name
        self.teacher = teacher

teacher = Teacher("Mr. Cruz")
student = Student("Ana", teacher)

print(student.teacher.name)`),
    options: ["Ana", "Mr. Cruz", "Teacher", "AttributeError"],
    answer: 1,
    why: "<code>student.teacher</code> stores the <code>Teacher</code> object, and <code>.name</code> reads <b>Mr. Cruz</b>. This is an association."
  },
  {
    id: "m10-13", module: "m10", core: false, topic: "Composition code", skill: "code", difficulty: "easy",
    q: "What is the output?" + py(`class Room:
    def __init__(self, name):
        self.name = name

class House:
    def __init__(self):
        self.room = Room("Bedroom")

house = House()
print(house.room.name)`),
    options: ["Bedroom", "House", "Room", "AttributeError"],
    answer: 0,
    why: "The house creates its own <code>Room</code> object inside <code>__init__</code>, so <code>house.room.name</code> is <b>Bedroom</b>. This is composition."
  },
  {
    id: "m10-14", module: "m10", core: false, topic: "Identify relationship", skill: "concept", difficulty: "medium",
    q: "A playlist stores song objects that were created outside the playlist. What relationship is this?",
    options: ["Association", "Aggregation", "Composition", "Dependency"],
    answer: 1,
    why: "The playlist <b>has</b> songs, but the songs can exist independently. That makes it <b>aggregation</b>."
  }
];

/* ---------- Flashcards: 48 cards, 8 per module ---------- */

const FLASHCARDS = [
  { id: "f5-1", module: "m5", term: "Function", def: "A named, reusable block of code that performs a specific task.", example: "def greet(): print(\"Hello\")" },
  { id: "f5-2", module: "m5", term: "Parameter vs. argument", def: "A <b>parameter</b> is the variable in the function definition. An <b>argument</b> is the actual value passed at the call.", example: "def greet(name) → parameter; greet(\"Ana\") → argument" },
  { id: "f5-3", module: "m5", term: "<code>*args</code>", def: "Collects extra positional arguments into a <b>tuple</b>.", example: "def total(*numbers): return sum(numbers)" },
  { id: "f5-4", module: "m5", term: "<code>**kwargs</code>", def: "Collects extra keyword arguments into a <b>dictionary</b>.", example: "def profile(**info): print(info)" },
  { id: "f5-5", module: "m5", term: "Return vs. print", def: "<b>Return</b> sends a value back so it can be stored and reused. <b>Print</b> only displays it. No return → <code>None</code>.", example: "result = add(5, 3)" },
  { id: "f5-6", module: "m5", term: "Lambda", def: "A small anonymous function with one expression. It automatically returns the expression's value.", example: "square = lambda x: x * x" },
  { id: "f5-7", module: "m5", term: "Module vs. package", def: "A <b>module</b> is one <code>.py</code> file. A <b>package</b> is a folder of modules, usually with <code>__init__.py</code>.", example: "import mathtools · from mathtools import add" },
  { id: "f5-8", module: "m5", term: "LEGB", def: "Python's name-search order: <b>Local → Enclosing → Global → Built-in</b>.", example: "local beats enclosing beats global" },

  { id: "f6-1", module: "m6", term: "Object-Oriented Programming", def: "A programming approach that organizes code around <b>objects</b> containing data (attributes) and behavior (methods).", example: "A Car has color and can start()" },
  { id: "f6-2", module: "m6", term: "Class", def: "A blueprint or template used to create objects.", example: "class Student:" },
  { id: "f6-3", module: "m6", term: "Object", def: "A specific instance of a class. Also called an instance.", example: "s = Student()" },
  { id: "f6-4", module: "m6", term: "Attribute vs. method", def: "<b>Attribute</b> = data the object <i>has</i>. <b>Method</b> = action it <i>does</i>.", example: "self.name · def greet(self):" },
  { id: "f6-5", module: "m6", term: "Constructor", def: "<code>__init__</code> runs automatically when an object is created and initializes its attributes.", example: "def __init__(self, name): self.name = name" },
  { id: "f6-6", module: "m6", term: "<code>self</code>", def: "A reference to the current object. Python passes it automatically when an instance method is called.", example: "s.greet() → Student.greet(s)" },
  { id: "f6-7", module: "m6", term: "Instance vs. class attribute", def: "An <b>instance</b> attribute belongs to one object. A <b>class</b> attribute is defined in the class body and shared until shadowed.", example: "self.name · school = \"ABC\"" },
  { id: "f6-8", module: "m6", term: "State · behavior · identity", def: "<b>State</b> = stored data. <b>Behavior</b> = methods. <b>Identity</b> = what makes each object unique.", example: "Ana's data · introduce() · s1 is not s2" },

  { id: "f7-1", module: "m7", term: "Access modifier", def: "A convention that indicates how an attribute or method is intended to be accessed.", example: "public, protected, private" },
  { id: "f7-2", module: "m7", term: "Public", def: "No leading underscore. Accessible from anywhere.", example: "self.name" },
  { id: "f7-3", module: "m7", term: "Protected", def: "One leading underscore. Intended for internal use, but Python still allows access.", example: "self._grade" },
  { id: "f7-4", module: "m7", term: "Private", def: "Two leading underscores. Python applies name mangling, so direct outside access fails.", example: "self.__id" },
  { id: "f7-5", module: "m7", term: "Name mangling", def: "Renames <code>self.__id</code> inside <code>Student</code> to <code>self._Student__id</code>. It discourages accidental access, not true security.", example: "s._Student__id" },
  { id: "f7-6", module: "m7", term: "Property", def: "A method accessed like an attribute. It can validate, protect, or compute values.", example: "s.grade" },
  { id: "f7-7", module: "m7", term: "Getter vs. setter", def: "<b>Getter</b> reads a value with <code>@property</code>. <b>Setter</b> changes it with <code>@name.setter</code>.", example: "@property · @grade.setter" },
  { id: "f7-8", module: "m7", term: "Read-only property", def: "A property with a getter but no setter. Assigning to it raises <code>AttributeError</code>.", example: "@property def area(self):" },

  { id: "f8-1", module: "m8", term: "Encapsulation", def: "Combining data and methods inside a class while protecting internal data from direct outside access.", example: "private balance + deposit() + property" },
  { id: "f8-2", module: "m8", term: "Inheritance", def: "A new class acquires the attributes and methods of an existing class.", example: "class Dog(Animal):" },
  { id: "f8-3", module: "m8", term: "Parent class", def: "The class being inherited from. Also called base class or superclass.", example: "Animal" },
  { id: "f8-4", module: "m8", term: "Child class", def: "The class that inherits. Also called derived class or subclass.", example: "Dog" },
  { id: "f8-5", module: "m8", term: "<code>super()</code>", def: "Gives a child access to its parent's methods, especially the constructor.", example: "super().__init__()" },
  { id: "f8-6", module: "m8", term: "Method overriding", def: "A child class defines its own version of a method that already exists in the parent.", example: "Dog.sound() replaces Animal.sound()" },
  { id: "f8-7", module: "m8", term: "Four pillars", def: "<b>Encapsulation</b> = protect · <b>Abstraction</b> = hide · <b>Inheritance</b> = reuse · <b>Polymorphism</b> = many forms.", example: "Protect · Hide · Reuse · Many forms" },
  { id: "f8-8", module: "m8", term: "Replace vs. extend", def: "<b>Replace</b> = override without the parent. <b>Extend</b> = call <code>super().method()</code> then add behavior.", example: "super().sound(); print(\"Bark\")" },

  { id: "f9-1", module: "m9", term: "Polymorphism", def: "Many forms. The same method call can produce different behavior depending on the object.", example: "animal.sound() → Meow or Bark" },
  { id: "f9-2", module: "m9", term: "Duck typing", def: "An object can be used based on the methods it provides, without sharing a parent class.", example: "def make_sound(animal): animal.sound()" },
  { id: "f9-3", module: "m9", term: "Dunder method", def: "A special double-underscore method that hooks into Python syntax or built-in behavior.", example: "__init__, __str__, __add__, __eq__, __len__" },
  { id: "f9-4", module: "m9", term: "Operator overloading", def: "Giving operators such as <code>+</code> and <code>==</code> meaning for custom objects using dunder methods.", example: "def __add__(self, other):" },
  { id: "f9-5", module: "m9", term: "Abstraction", def: "Hiding implementation details and showing only the essential features of an object.", example: "ATM buttons hide the internal banking logic" },
  { id: "f9-6", module: "m9", term: "Abstract class", def: "A class that cannot be directly instantiated. It defines a contract for child classes.", example: "class Shape(ABC):" },
  { id: "f9-7", module: "m9", term: "Concrete class", def: "A class that implements all required abstract methods and can be instantiated.", example: "class Circle(Shape): def area(self): ..." },
  { id: "f9-8", module: "m9", term: "Abstraction vs. encapsulation", def: "<b>Abstraction</b> hides complexity. <b>Encapsulation</b> protects data.", example: "buttons vs. locked vault" },

  { id: "f10-1", module: "m10", term: "Association", def: "Two objects know or work with each other, but neither owns the other. Both exist independently.", example: "Teacher & Student" },
  { id: "f10-2", module: "m10", term: "Aggregation", def: "A whole-part relationship where the parts can exist independently of the whole.", example: "Team & Player" },
  { id: "f10-3", module: "m10", term: "Composition", def: "A strong whole-part relationship where the whole owns its parts, tied to its lifetime.", example: "House & Room" },
  { id: "f10-4", module: "m10", term: "Dependency", def: "One class temporarily uses another object inside a method, without storing it.", example: "Cashier & Printer" },
  { id: "f10-5", module: "m10", term: "Weakest → strongest", def: "<b>Dependency → Association → Aggregation → Composition.</b>", example: "uses → knows → has → owns" },
  { id: "f10-6", module: "m10", term: "UML hollow diamond", def: "Hollow diamond ◇ represents <b>aggregation</b>. The diamond sits on the whole side.", example: "Team ◇— Player" },
  { id: "f10-7", module: "m10", term: "UML filled diamond", def: "Filled diamond ◆ represents <b>composition</b>.", example: "House ◆— Room" },
  { id: "f10-8", module: "m10", term: "Relationship decision tree", def: "Stored? No → dependency. Part? No → association. Independent? Yes → aggregation, No → composition.", example: "Three questions, four answers" }
];

/* ---------- Code-output drills: 24 snippets, 4 per module ---------- */

const DRILLS = [
  {
    id: "d5-1", module: "m5", title: "Default argument",
    code: `def add(a, b=5):
    return a + b

print(add(2))
print(add(2, 10))`,
    output: "7\n12",
    why: "The first call uses the default <code>b=5</code>, so 2 + 5 = 7. The second call supplies 10, so 2 + 10 = 12."
  },
  {
    id: "d5-2", module: "m5", title: "*args is a tuple",
    code: `def total(*numbers):
    print(type(numbers).__name__)
    return sum(numbers)

print(total(1, 2, 3))`,
    output: "tuple\n6",
    why: "<code>*numbers</code> collects the three positional arguments into the tuple <code>(1, 2, 3)</code>. <code>sum()</code> then returns 6."
  },
  {
    id: "d5-3", module: "m5", title: "LEGB in action",
    code: `x = "global"

def outer():
    x = "enclosing"
    def inner():
        x = "local"
        print(x)
    inner()
    print(x)

outer()
print(x)`,
    output: "local\nenclosing\nglobal",
    why: "Each nested function creates a new local <code>x</code>. The innermost prints its local value, then the enclosing scope, then the global scope."
  },
  {
    id: "d5-4", module: "m5", title: "Lambda and sorted",
    code: `words = ["banana", "kiwi", "apple"]
result = sorted(words, key=lambda w: len(w))
print(result)`,
    output: "['kiwi', 'apple', 'banana']",
    why: "The lambda returns each word's length. Sorting by length gives kiwi (4), apple (5), banana (6). Ties keep their original order."
  },
  {
    id: "d6-1", module: "m6", title: "Constructor and attributes",
    code: `class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

s = Student("Ana", 20)
print(s.name)
print(s.age)`,
    output: "Ana\n20",
    why: "<code>__init__</code> runs automatically. It stores the arguments in instance attributes, which are then read through <code>s</code>."
  },
  {
    id: "d6-2", module: "m6", title: "Class attribute shadowing",
    code: `class Student:
    school = "ABC"

s1 = Student()
s2 = Student()
s1.school = "XYZ"

print(s1.school)
print(s2.school)`,
    output: "XYZ\nABC",
    why: "Assigning to <code>s1.school</code> creates an instance attribute on <code>s1</code>. <code>s2</code> still reads the class attribute."
  },
  {
    id: "d6-3", module: "m6", title: "Shared mutable class attribute",
    code: `class Student:
    tags = []

s1 = Student()
s2 = Student()
s1.tags.append("honor")
print(s2.tags)`,
    output: "['honor']",
    why: "Both objects share the same list object. Mutating it through <code>s1</code> changes the class attribute that <code>s2</code> sees."
  },
  {
    id: "d6-4", module: "m6", title: "Forgotten self",
    code: `class Greeter:
    def hello():
        print("Hi")

g = Greeter()
g.hello()`,
    output: "TypeError",
    why: "Python automatically passes <code>g</code> to the method, but <code>hello()</code> accepts no parameters. The method must be written as <code>def hello(self):</code>."
  },
  {
    id: "d7-1", module: "m7", title: "Name mangling",
    code: `class Student:
    def __init__(self):
        self.__id = 101

s = Student()
print(s._Student__id)`,
    output: "101",
    why: "The private name <code>__id</code> is stored as <code>_Student__id</code>. Accessing the mangled name reaches the value."
  },
  {
    id: "d7-2", module: "m7", title: "Property getter",
    code: `class Student:
    def __init__(self):
        self._grade = 95

    @property
    def grade(self):
        return self._grade

s = Student()
print(s.grade)`,
    output: "95",
    why: "<code>@property</code> lets the getter be read as <code>s.grade</code>, without parentheses. It returns the backing field."
  },
  {
    id: "d7-3", module: "m7", title: "Setter validation",
    code: `class Student:
    def __init__(self):
        self._grade = 0

    @property
    def grade(self):
        return self._grade

    @grade.setter
    def grade(self, value):
        if value < 0 or value > 100:
            raise ValueError("Invalid grade")
        self._grade = value

s = Student()
s.grade = 150`,
    output: "ValueError",
    why: "150 is outside the allowed range, so the setter raises <code>ValueError</code> and never stores the value."
  },
  {
    id: "d7-4", module: "m7", title: "Read-only property",
    code: `class Student:
    @property
    def grade(self):
        return 95

s = Student()
print(s.grade)
s.grade = 100`,
    output: "95\nAttributeError",
    why: "The getter prints 95. There is no setter, so assigning to <code>s.grade</code> raises <code>AttributeError</code>."
  },
  {
    id: "d8-1", module: "m8", title: "Inherited method",
    code: `class Parent:
    def greet(self):
        print("Hello from Parent")

class Child(Parent):
    pass

Child().greet()`,
    output: "Hello from Parent",
    why: "<code>Child</code> inherits <code>greet()</code> from <code>Parent</code>. Even though Child's body is just <code>pass</code>, the method is available."
  },
  {
    id: "d8-2", module: "m8", title: "super() order",
    code: `class Animal:
    def __init__(self):
        print("Animal created")

class Dog(Animal):
    def __init__(self):
        super().__init__()
        print("Dog created")

Dog()`,
    output: "Animal created\nDog created",
    why: "<code>super().__init__()</code> runs the parent constructor first. The child's print then runs after control returns."
  },
  {
    id: "d8-3", module: "m8", title: "Override",
    code: `class Animal:
    def sound(self):
        print("Animal sound")

class Dog(Animal):
    def sound(self):
        print("Bark")

Dog().sound()`,
    output: "Bark",
    why: "The child's <code>sound()</code> overrides the parent's version. The Dog object uses the child implementation."
  },
  {
    id: "d8-4", module: "m8", title: "Extend with super()",
    code: `class Animal:
    def sound(self):
        print("Animal sound")

class Dog(Animal):
    def sound(self):
        super().sound()
        print("Bark")

Dog().sound()`,
    output: "Animal sound\nBark",
    why: "The child first calls the parent method with <code>super().sound()</code>, then adds its own output. This is extending, not replacing."
  },
  {
    id: "d9-1", module: "m9", title: "Polymorphism loop",
    code: `class Cat:
    def sound(self):
        print("Meow")

class Dog:
    def sound(self):
        print("Bark")

for animal in [Cat(), Dog()]:
    animal.sound()`,
    output: "Meow\nBark",
    why: "The same call, <code>animal.sound()</code>, runs a different implementation for each object. This is polymorphism through duck typing."
  },
  {
    id: "d9-2", module: "m9", title: "Duck typing",
    code: `class Robot:
    def speak(self):
        print("Beep")

def introduce(thing):
    thing.speak()

introduce(Robot())`,
    output: "Beep",
    why: "<code>introduce()</code> does not care about the object's class; it only requires a <code>speak()</code> method. Robot provides it."
  },
  {
    id: "d9-3", module: "m9", title: "Operator overloading",
    code: `class Number:
    def __init__(self, value):
        self.value = value

    def __add__(self, other):
        return Number(self.value + other.value)

result = Number(5) + Number(10)
print(result.value)`,
    output: "15",
    why: "<code>+</code> calls <code>__add__</code>, which returns a new <code>Number</code> whose value is 5 + 10 = 15."
  },
  {
    id: "d9-4", module: "m9", title: "Abstract instantiation",
    code: `from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

s = Shape()`,
    output: "TypeError",
    why: "<code>Shape</code> still has an unimplemented abstract method, so Python refuses to instantiate it."
  },
  {
    id: "d10-1", module: "m10", title: "Association",
    code: `class Teacher:
    def __init__(self, name):
        self.name = name

class Student:
    def __init__(self, name, teacher):
        self.name = name
        self.teacher = teacher

t = Teacher("Mr. Cruz")
s = Student("Ana", t)
print(s.teacher.name)`,
    output: "Mr. Cruz",
    why: "The student stores the teacher object. This is association: the objects know each other, but neither owns the other."
  },
  {
    id: "d10-2", module: "m10", title: "Aggregation",
    code: `class Player:
    def __init__(self, name):
        self.name = name

class Team:
    def __init__(self, player):
        self.player = player

p = Player("Ana")
team = Team(p)
print(team.player.name)`,
    output: "Ana",
    why: "The player was created outside the team and passed in. The player can exist independently, so this is aggregation."
  },
  {
    id: "d10-3", module: "m10", title: "Composition",
    code: `class Room:
    def __init__(self, name):
        self.name = name

class House:
    def __init__(self):
        self.room = Room("Bedroom")

h = House()
print(h.room.name)`,
    output: "Bedroom",
    why: "The house creates its own room internally. The room is owned by the house and tied to its lifetime, so this is composition."
  },
  {
    id: "d10-4", module: "m10", title: "Dependency",
    code: `class Printer:
    def print_receipt(self):
        print("Printing receipt")

class Cashier:
    def checkout(self, printer):
        printer.print_receipt()

p = Printer()
c = Cashier()
c.checkout(p)`,
    output: "Printing receipt",
    why: "The printer is passed into the method and used temporarily. It is not stored on the cashier, so this is dependency."
  }
];
