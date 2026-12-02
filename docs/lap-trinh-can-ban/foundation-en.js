"use strict";

const foundationEnglish = {
  "01": {
    title: "Foundations and the development environment",
    goal: "Create, run and verify a small console program. Know which file you are editing and which command runs it.",
    points: ["Source code is the text you edit. A compiler creates a runnable program or bytecode. An interpreter or runtime executes code or bytecode.", "In C++, compile a source file before running the executable. In Java, javac produces class files and java starts the program.", "A syntax error prevents a build; a runtime error occurs after launch; a logic error produces the wrong answer while the program appears to run normally."],
    example: ["First run", "For a C++ file named main.cpp use g++ main.cpp -o app, then ./app (or .\\app.exe on Windows). For a Java class named Main, use javac Main.java, then java Main. Predict the line printed before running.", "Expected output\nHello, world!"],
    tasks: [["Change one output line", "Print your name and one learning goal on separate lines."], ["Repair a syntax error", "Remove a required punctuation character, record the first compiler message, restore the character and rebuild."]],
    check: "Build from a terminal twice and explain why rerunning an outdated executable can still print the old text."
  },
  "02": {
    title: "Input, output, variables and data types",
    goal: "Choose a type based on the values it must represent, and keep input, processing and output separate.",
    points: ["A variable associates a name with a value. Use integers for counts and text for identifiers whose leading zeros must survive.", "Floating-point types can represent fractions but may round decimal values. Keep integer monetary units when exact whole-unit arithmetic is enough.", "Always specify units and ranges. A whole-line reader preserves spaces inside a name. Test invalid text as well as valid data.", "Arithmetic on two integers often uses integer division in C++, Java and C#. Python uses // for the floor quotient and / for a floating-point result."],
    example: ["Rectangle dimensions", "Given width 3 and height 4, compute area 12 and perimeter 14. If the dimensions may be fractional, keep that precision in the calculation.", "INPUT width, height\narea ← width × height\nperimeter ← 2 × (width + height)\nOUTPUT area, perimeter"],
    tasks: [["Keep leading zeros", "Read ID 0042 as text and print it unchanged."], ["Calculate a mean", "For 7 and 8, print 7.5. Try 0 and 0, and explain why integer division can print 7 instead."]],
    check: "State all inputs, units, expected output and one invalid input before coding."
  },
  "03": {
    title: "Operators and conditions",
    goal: "Build a condition from a rule and test both sides of its boundary.",
    points: ["Arithmetic and comparisons compute values. Boolean AND requires both conditions, OR accepts either, and NOT flips a condition.", "Assignment stores a value. Equality checks whether two values are equal; its syntax differs from assignment in common languages.", "Choose branch order so rules cannot hide more specific cases. Test below, at, and above every cutoff."],
    example: ["Classify a score", "Treat scores below 0 or above 10 as invalid. Valid scores from 5 upward pass. Test −1, 0, 4.9, 5, 10 and 11.", "IF score < 0 OR score > 10: print INVALID\nELSE IF score >= 5: print PASS\nELSE: print FAIL"],
    tasks: [["Classify an integer", "Report positive, zero or negative. Run with −1, 0 and 1."], ["Check a transaction", "Approve a positive amount within the balance only when it is a multiple of 10,000. Test an amount exactly equal to the balance."]],
    check: "Explain the difference between > and ≥ using an input where the output changes."
  },
  "04": {
    title: "Loops",
    goal: "Trace a loop, update its state correctly and prove that it terminates.",
    points: ["Use a counted loop when the number of iterations is known. Use a condition-controlled loop for input until a sentinel or menu exit.", "A counter records how many events occurred. An accumulator combines values across iterations.", "Initialize state before the loop, test the bound, then make progress on every iteration. Watch for off-by-one errors and infinite loops."],
    example: ["Sum 1 through N", "For N = 4, the accumulator becomes 1, 3, 6 and 10. For N = 0 the loop never executes and the result is 0.", "total ← 0\nFOR i FROM 1 THROUGH N:\n    total ← total + i\nOUTPUT total"],
    tasks: [["Trace even numbers", "Count even numbers from 1 through N. Test N = 0, 1, 2 and 5. Expect 0, 0, 1 and 2."], ["Build a menu loop", "Repeat on an invalid choice and quit on 0. Check that 0 exits without running a menu action."]],
    check: "Write a trace table with iteration, loop variable and accumulator value before running."
  },
  "05": {
    title: "Functions and decomposition",
    goal: "Split a program into small operations with explicit input and output contracts.",
    points: ["Parameters are inputs to a function. A return value is its result. A local variable is available only within its declared scope.", "A function should have a single purpose. Keep input/output outside a reusable calculation unless input/output is the purpose.", "Write a contract describing valid arguments, output and any state changes. Test the function on its own before integrating it."],
    example: ["Check whether a number is even", "The same function can be used for menu validation or array counting. For 0 and −2 it returns true; for 3 it returns false.", "FUNCTION isEven(value):\n    RETURN value MOD 2 = 0"],
    tasks: [["Extract maximum", "Write maxOfThree(a, b, c). Test (2, 9, 4), (4, 4, 1) and three negative values."], ["Separate validation from mutation", "Make canWithdraw(balance, amount) return true or false. Let a separate operation change the balance."]],
    check: "Identify the caller, valid inputs and return value for each function you wrote."
  },
  "06": {
    title: "Arrays and strings",
    goal: "Traverse a collection and reason about indexing, empty data and text input.",
    points: ["The first valid index is 0 and the last is length − 1. Check bounds before indexing.", "Initialize a minimum or maximum from the first element after handling empty input. Track counts and sums in one pass when convenient.", "A linear search visits values in order and can return the first match. Decide on a missing result, such as −1.", "A string stores text. Read a whole line for names with spaces and specify whether comparisons are case-sensitive."],
    example: ["Find the first match", "Search for 7 in [8, 7, 7, 9]. Return 1. Searching for 2 or searching an empty list returns −1.", "FOR each valid index i in order:\n    IF values[i] = target: RETURN i\nRETURN -1"],
    tasks: [["Summarize scores", "For [8, 7, 9], print count 3, mean 8, min 7 and max 9. Define the empty case."], ["Count letters", "Count a target letter in a full line. State whether A matches a and test a blank line."]],
    check: "Test empty, one-element, first/last index, duplicates and missing targets."
  },
  "07": {
    title: "Problem solving, pseudocode and flowcharts",
    goal: "Turn a written rule into an input-processing-output specification and a testable algorithm.",
    points: ["Identify inputs, outputs, valid ranges and edge cases before writing code.", "Pseudocode records ordered steps and decisions without relying on a programming language.", "Use an oval for start/end, a rectangle for processing, a parallelogram for input/output and a diamond for a decision. Label both decision paths.", "Trace representative inputs through the flowchart. Keep the flowchart, pseudocode and implementation consistent."],
    example: ["Apply a discount", "A subtotal of at least 100,000 VND gets 10% off. Test just below, at and above the threshold.", "READ subtotal\nIF subtotal >= 100000:\n    total ← subtotal × 0.90\nELSE:\n    total ← subtotal\nOUTPUT total"],
    tasks: [["Draw two paths", "Draw the discount flowchart, including a rejection path for negative subtotals."], ["Translate a rule", "Write input, processing and output for a parking fee. Use the same test cases for the flowchart and pseudocode."]],
    check: "Every decision has labeled outgoing branches and each possible input reaches an output or a clearly specified retry."
  },
  "08": {
    title: "Debugging and testing",
    goal: "Find the cause of a defect using evidence and preserve the fix with a repeatable test.",
    points: ["Record expected and actual outputs with the exact input. Reduce the failure to a small case.", "State one hypothesis and inspect variables with a trace or breakpoint. Change one thing at a time.", "Distinguish normal, boundary and invalid inputs. Rerun previous tests to catch regressions."],
    example: ["Catch a loop boundary bug", "The array [2, 4] should sum to 6. If the loop condition excludes the final index, the result will be 2. Verify with the smaller case [4].", "Input: [4]\nExpected: 4\nActual: 0\nHypothesis: the only index is skipped\nRetest: [], [4], [2, 4]"],
    tasks: [["Test a cutoff", "Create tests for a pass rule score ≥ 5, including 4.9, 5 and 5.1."], ["Find stale state", "A function gives different results when called twice with the same inputs. Check whether the accumulator is reset between calls."]],
    check: "Keep a failing test before the fix and show that it passes afterward."
  },
  "09": {
    title: "C++ and Java side by side",
    goal: "Translate a program’s behavior between languages while keeping the same test cases.",
    points: ["Both languages use explicit types, braces and common control structures, but their build steps and standard library calls differ.", "C++ often reads through streams. Java can use Scanner or a buffered reader. Decide whether to read a token or a whole line.", "Use content comparison for text. In Java, String.equals checks content, while == compares references. C++ std::string compares contents with ==.", "Use the same edge cases and output format for each implementation. Extend the comparison to C# or Python by preserving the contract."],
    example: ["Compare text by content", "Both snippets assume name is a non-null string. For a freshly read value equal to An, both should print a match.", "C++ std::string: name == \"An\"\nJava String: name.equals(\"An\")\nC#: name == \"An\"\nPython: name == \"An\""],
    tasks: [["Port a small function", "Write sumEven(values) in two languages. Try [], [2, 3, 4] and [−2, 0]."], ["Compare names", "Test text entered at the keyboard, including a name with spaces. Keep case sensitivity consistent."]],
    check: "Explain which parts of the solution are an algorithm and which parts depend on the language or library."
  },
  "10": {
    title: "ATM case study",
    goal: "Combine conditions, functions, loops and tests in a stateful console program.",
    points: ["Keep the balance in whole units. A deposit must be positive. A withdrawal must be positive, within the available balance, and meet the chosen denomination rule.", "Check every condition before changing the balance. An invalid transaction leaves state unchanged.", "Use a loop for menu actions. Keep validation, state mutation and printing as separate operations."],
    example: ["Trace a withdrawal", "Start at 500,000. Withdraw 200,000 to reach 300,000. Reject a subsequent withdrawal of 400,000 and retain 300,000.", "IF canWithdraw(balance, amount):\n    balance ← balance - amount\n    OUTPUT balance\nELSE:\n    OUTPUT DECLINED"],
    tasks: [["Test balance limits", "Try zero, negative, exactly the balance and above the balance."], ["Add a transaction log", "Log accepted deposits and withdrawals. Confirm declined actions leave both balance and log unchanged."]],
    check: "Show the balance after every operation, especially after a declined request."
  },
  "11": {
    title: "Practice bank",
    goal: "Move from one concept at a time to tasks that combine input, validation, iteration and data storage.",
    points: ["Starter exercises: print a profile, convert temperature, compute a rectangle’s area, classify a number and count multiples.",
      "Intermediate exercises: sum digits, validate ATM amounts, calculate parking fees, find an array value and summarize test scores.",
      "Challenges: a menu calculator, a score report grouped by class, and a student repository with add, find and list.",
      "For each task, record the contract, pseudocode, tests and actual output. Add one boundary case of your own."],
    example: ["Trace a digit sum", "For 407, process digits 7, 0 and 4. The sum is 11. For 0, the sum is 0.", "sum ← 0\nWHILE n > 0:\n    sum ← sum + (n MOD 10)\n    n ← integer quotient of n / 10\nOUTPUT sum"],
    tasks: [["Choose a starter", "Count even values in an input array; test an empty array, all odd values and an array with zero."], ["Combine two ideas", "Build a menu that searches scores and prints statistics. Keep the menu running until the learner exits."]],
    check: "Submit at least one correctly traced exercise before attempting the combined task."
  },
  "12": {
    title: "Student manager console project",
    goal: "Integrate data entry, validation, functions and testing into a program another learner can run.",
    points: ["A record has a unique ID, a full name, a class and scores. Define how blank IDs, duplicates and missing scores behave.", "Start with add and list. Add find and update next, then class reporting. Keep input validation before changes to storage.", "Test an empty roster, valid records, invalid scores, duplicate IDs and a failed lookup. Keep a documented sample dataset.",
      "For the shared high school project, save this as the foundations version and keep its tests for the data structures upgrade."],
    example: ["Run a first acceptance scenario", "Add HS01 named Nguyen An with scores 8 and 9, then find HS01. A duplicate ID must leave the original record in place.", "ADD HS01 | Nguyen An | 10A1 | 8,9\nFIND HS01 → average 8.5\nADD HS01 again → DUPLICATE\nLIST 10A1 → one record"],
    tasks: [["Build a small menu", "Implement add, list and find using one shared roster."], ["Add a class report", "List students from the requested class and show NO SCORE where no scores exist."]],
    check: "Have a classmate run your program from the README and reproduce the stated outputs."
  },
  "13": {
    title: "Learning programming with AI",
    goal: "Use a tutor to get hints and challenge your reasoning, then verify conclusions independently.",
    points: ["Try first and describe what you attempted. Ask for a question or a hint before asking for a complete solution.",
      "For debugging, share a small fictional input, expected output, actual output and the relevant code.",
      "Run suggestions locally against known tests. Explain why the change works and which edge case could still fail.",
      "Keep personal student information, passwords and credentials out of learning prompts."],
    example: ["Write a focused request for a hint", "Use a concrete input that distinguishes your current behavior from the contract.", "For input [8], I expect index 0 for the first score >= 8.\nMy program returns -1.\nAsk me one question to help locate the issue before showing code."],
    tasks: [["Request feedback on tests", "Share synthetic cases for valid, invalid and duplicate student IDs. Ask which boundary is missing."], ["Check the explanation", "Retest the change with [8], [7] and an empty array, then explain each result without relying on AI."]],
    check: "Turn in your initial attempt, one revision, regression test evidence and your own explanation."
  }
};

const foundationMount = document.querySelector("[data-foundation-practice]");
const foundationKey = foundationMount.dataset.foundationPractice;
const foundationLesson = foundationMount.closest(".lesson");
const originalEdition = markCourseCopy(courseNode("div", undefined, "lesson-edition"), "vi");
const continuedEdition = markCourseCopy(courseNode("div", undefined, "lesson-edition"), "vi");
while (foundationLesson.firstChild !== foundationMount) originalEdition.append(foundationLesson.firstChild);
while (foundationMount.nextSibling) continuedEdition.append(foundationMount.nextSibling);

const englishEdition = markCourseCopy(courseNode("div", undefined, "lesson-edition"), "en");
const englishPractice = markCourseCopy(courseNode("div", undefined, "lesson-edition"), "en");
const lessonEnglish = foundationEnglish[foundationKey];
document.body.dataset.englishTitle = foundationKey + " · " + lessonEnglish.title + " | Programming Foundations";
const core = courseNode("ul");
core.append(...lessonEnglish.points.map(point => courseNode("li", point)));
const example = courseNode("pre");
example.append(courseNode("code", lessonEnglish.example[2]));
englishEdition.append(courseNode("h2", foundationKey + " · " + lessonEnglish.title),
  courseNode("h3", "Learning goal"), courseNode("p", lessonEnglish.goal),
  courseNode("h3", "Core concepts"), core, courseNode("h3", lessonEnglish.example[0]),
  courseNode("p", lessonEnglish.example[1]), example);
const englishTasks = courseNode("ol");
for (const [title, task] of lessonEnglish.tasks) {
  const item = courseNode("li");
  item.append(courseNode("strong", title + ". "), task);
  englishTasks.append(item);
}
englishPractice.append(courseNode("h3", "More practice"), englishTasks,
  courseNode("h3", "Self-check"), courseNode("p", lessonEnglish.check));
const milestone = courseNode("div");
milestone.dataset.projectStep = foundationKey;
foundationMount.before(originalEdition, englishEdition);
foundationMount.after(milestone, continuedEdition, englishPractice);
