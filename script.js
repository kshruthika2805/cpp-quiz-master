const questions = [
  {level:"Beginner",category:"Variables",q:"Which keyword declares an integer variable?",a:["int", "float", "char", "bool"],correct:0,why:"int is the built-in integer type."},
  {level:"Beginner",category:"Output",q:"Which object writes to standard output?",a:["cin", "cout", "cerrin", "input"],correct:1,why:"std::cout is the standard output stream."},
  {level:"Beginner",category:"Syntax",q:"Which symbol usually terminates a statement?",a:[":", ";", "{", "."],correct:1,why:"Most C++ statements end with a semicolon."},
  {level:"Beginner",category:"Data types",q:"Which type stores a single character?",a:["string", "int", "char", "double"],correct:2,why:"char stores a single character value."},
  {level:"Beginner",category:"Input",q:"Which stream is commonly used for keyboard input?",a:["cout", "cin", "cerr", "clog"],correct:1,why:"std::cin reads formatted input."},
  {level:"Beginner",category:"Operators",q:"What is 17 % 5?",a:["2", "3", "3.4", "5"],correct:0,why:"The remainder after 17 divided by 5 is 2."},
  {level:"Beginner",category:"Boolean",q:"Which value is a Boolean literal?",a:["yes", "TRUE", "true", "1true"],correct:2,why:"The C++ Boolean literals are true and false."},
  {level:"Beginner",category:"Comments",q:"Which symbol begins a single-line comment?",a:["#", "//", "<!--", "**"],correct:1,why:"Two forward slashes begin a single-line comment."},
  {level:"Beginner",category:"Header",q:"Which header provides std::cout?",a:["<vector>", "<iostream>", "<string>", "<cmath>"],correct:1,why:"The iostream header declares standard input/output stream objects."},
  {level:"Beginner",category:"Conditions",q:"Which keyword starts an alternative branch after if?",a:["else", "then", "elseif", "otherwise"],correct:0,why:"else runs when the if condition is false."},
  {level:"Beginner",category:"Loops",q:"Which loop checks its condition before each iteration?",a:["do-while only", "while", "switch", "case"],correct:1,why:"A while loop checks its condition before entering each iteration."},
  {level:"Beginner",category:"Arrays",q:"What is the first valid index of a normal C++ array?",a:["0", "1", "-1", "Depends on type"],correct:0,why:"C++ arrays use zero-based indexing."},
  {level:"Beginner",category:"Functions",q:"Which keyword indicates that a function returns no value?",a:["null", "empty", "void", "static"],correct:2,why:"void is used for functions that return no value."},
  {level:"Beginner",category:"Operators",q:"What is the result of 8 / 3 when both operands are int?",a:["2", "2.66", "3", "1"],correct:0,why:"Integer division discards the fractional part."},
  {level:"Beginner",category:"Strings",q:"Which type is commonly used for text strings?",a:["char", "std::string", "bool", "long"],correct:1,why:"std::string represents a sequence of characters."},
  {level:"Beginner",category:"Switch",q:"Which keyword exits a switch case and prevents fall-through?",a:["skip", "stop", "break", "continue"],correct:2,why:"break exits the switch statement."},
  {level:"Beginner",category:"Constants",q:"Which keyword declares a read-only variable?",a:["fixed", "const", "static", "final"],correct:1,why:"const prevents modification through that variable."},
  {level:"Beginner",category:"Increment",q:"What does x++ do?",a:["Decreases x", "Increases x by one", "Sets x to zero", "Doubles x"],correct:1,why:"Post-increment increases x by one."},
  {level:"Beginner",category:"Comparison",q:"Which operator tests equality?",a:["=", "==", "!=", "<="],correct:1,why:"== compares two values; = assigns a value."},
  {level:"Beginner",category:"Program structure",q:"Which function is the usual entry point of a C++ program?",a:["start()", "run()", "main()", "init()"],correct:2,why:"Execution of a hosted C++ program begins at main."},
  {level:"Intermediate",category:"Loops",q:"How many times does for(int i=0; i<5; ++i) execute?",a:["4", "5", "6", "Infinite"],correct:1,why:"i takes the values 0 through 4."},
  {level:"Intermediate",category:"Arrays",q:"What is the value of a[2] for int a[]={4,7,9,2}?",a:["4", "7", "9", "2"],correct:2,why:"Array indexing starts at zero, so a[2] is the third element."},
  {level:"Intermediate",category:"References",q:"Which declaration creates an int reference?",a:["int *r=x;", "int &r=x;", "ref int r=x;", "int r&=x;"],correct:1,why:"An lvalue reference is declared with & and must be initialized."},
  {level:"Intermediate",category:"Pointers",q:"What does nullptr represent?",a:["A pointer to zero bytes", "A null pointer value", "An empty string", "An integer constant only"],correct:1,why:"nullptr is the type-safe null pointer literal."},
  {level:"Intermediate",category:"Functions",q:"What is function overloading?",a:["Same name with different parameter lists", "Same function in two files", "Calling a function recursively", "Changing a return value"],correct:0,why:"Overloaded functions share a name but have distinct parameter lists."},
  {level:"Intermediate",category:"Scope",q:"What is the scope of a variable declared inside a function block?",a:["Global", "Block-local", "Entire program", "All source files"],correct:1,why:"A local variable is visible within its enclosing block, subject to scope rules."},
  {level:"Intermediate",category:"Vectors",q:"Which header declares std::vector?",a:["<array>", "<list>", "<vector>", "<map>"],correct:2,why:"std::vector is declared in the vector header."},
  {level:"Intermediate",category:"Strings",q:"Which member function returns the number of characters in a std::string?",a:["count()", "length()", "sizeOf()", "capacityOnly()"],correct:1,why:"length() and size() report the string's character count."},
  {level:"Intermediate",category:"Control flow",q:"What does continue do inside a loop?",a:["Ends the program", "Exits the loop", "Skips to the next iteration", "Restarts the function"],correct:2,why:"continue skips the remaining body and proceeds to the next iteration."},
  {level:"Intermediate",category:"Structs",q:"Which keyword can define a user-defined aggregate type?",a:["struct", "define", "record", "object"],correct:0,why:"struct defines a class-like type with public members by default."},
  {level:"Intermediate",category:"Enums",q:"What is the default underlying value of the first unassigned enumerator in a plain enum?",a:["-1", "0", "1", "Undefined always"],correct:1,why:"The first enumerator has value zero unless explicitly assigned."},
  {level:"Intermediate",category:"File I/O",q:"Which header provides std::ifstream?",a:["<fstream>", "<iostream>", "<file>", "<sstream>"],correct:0,why:"The fstream header declares file stream classes."},
  {level:"Intermediate",category:"Exceptions",q:"Which keyword handles an exception?",a:["throw", "catch", "try", "except"],correct:1,why:"A catch handler handles an exception thrown from a try block."},
  {level:"Intermediate",category:"OOP",q:"Which access specifier makes class members accessible only to member functions and friends?",a:["public", "protected", "private", "internal"],correct:2,why:"private restricts access to the class and its friends."},
  {level:"Intermediate",category:"Constructors",q:"When is a constructor called?",a:["When an object is initialized", "Only at program exit", "Every time a member is read", "Only by delete"],correct:0,why:"Constructors initialize objects when their lifetime begins."},
  {level:"Intermediate",category:"Copying",q:"What does a copy constructor initialize?",a:["A class from another object of the same class", "A base class only", "A pointer from nullptr", "A static variable"],correct:0,why:"A copy constructor creates an object from another object of the same type."},
  {level:"Intermediate",category:"Operators",q:"What is the result of (true && false) || true?",a:["true", "false", "0.5", "Compilation error"],correct:0,why:"&& is evaluated before ||; false || true is true."},
  {level:"Intermediate",category:"Templates",q:"What does typename commonly introduce in a template parameter list?",a:["A type template parameter", "A runtime variable", "A namespace", "A macro"],correct:0,why:"typename T declares a type parameter."},
  {level:"Intermediate",category:"STL",q:"Which container provides fast random access and contiguous storage?",a:["std::list", "std::vector", "std::map", "std::set"],correct:1,why:"std::vector stores elements contiguously and supports constant-time indexed access."},
  {level:"Intermediate",category:"Algorithms",q:"Which standard algorithm searches a sorted range using binary search?",a:["std::find", "std::sort", "std::binary_search", "std::merge_sort"],correct:2,why:"std::binary_search tests whether a value exists in a sorted range."},
  {level:"Advanced",category:"Pointers",q:"What does *ptr do when ptr is a valid pointer to int?",a:["Gets the pointed-to int", "Gets the pointer's address", "Deletes the pointer", "Creates a reference"],correct:0,why:"Unary * dereferences a pointer."},
  {level:"Advanced",category:"Memory",q:"Which operator releases an object allocated with scalar new?",a:["free", "delete", "delete[]", "remove"],correct:1,why:"A scalar new-expression must be paired with delete."},
  {level:"Advanced",category:"Memory",q:"Which form correctly releases an array allocated with new int[10]?",a:["delete p;", "free(p);", "delete[] p;", "remove[] p;"],correct:2,why:"Array new must be paired with delete[]."},
  {level:"Advanced",category:"Polymorphism",q:"What is required for runtime dispatch through a base pointer?",a:["A virtual function", "A static function", "A friend function", "A macro"],correct:0,why:"Virtual functions enable dynamic dispatch when called through base references or pointers."},
  {level:"Advanced",category:"Destructors",q:"Why should a polymorphic base class often have a virtual destructor?",a:["To make it abstract", "To ensure derived destructors run when deleted through a base pointer", "To prevent construction", "To speed up copying"],correct:1,why:"A virtual destructor ensures correct destruction of derived objects via base pointers."},
  {level:"Advanced",category:"Inheritance",q:"Which inheritance access mode makes public base members protected in the derived class?",a:["public", "private", "protected", "virtual"],correct:2,why:"Protected inheritance maps public and protected base members to protected access."},
  {level:"Advanced",category:"RAII",q:"What is the central idea of RAII?",a:["Tie resource lifetime to object lifetime", "Allocate all memory globally", "Avoid constructors", "Use only raw pointers"],correct:0,why:"RAII acquires resources during construction and releases them during destruction."},
  {level:"Advanced",category:"Smart pointers",q:"Which smart pointer expresses exclusive ownership?",a:["std::shared_ptr", "std::weak_ptr", "std::unique_ptr", "std::auto_ptr"],correct:2,why:"std::unique_ptr has exclusive ownership and is movable."},
  {level:"Advanced",category:"Smart pointers",q:"What problem does std::weak_ptr help prevent with shared_ptr?",a:["Integer overflow", "Reference cycles", "Stack overflow in every loop", "Data races automatically"],correct:1,why:"weak_ptr observes shared ownership without increasing the strong reference count."},
  {level:"Advanced",category:"Move semantics",q:"What does std::move do by itself?",a:["Moves an object immediately", "Casts an expression to an rvalue reference", "Copies an object deeply", "Destroys its argument"],correct:1,why:"std::move is a cast that enables move-aware overload resolution."},
  {level:"Advanced",category:"Lambdas",q:"Which syntax captures all local variables by reference in a lambda?",a:["[=]", "[&]", "[]", "[*]"],correct:1,why:"[&] captures odr-used local variables by reference."},
  {level:"Advanced",category:"Templates",q:"What is template specialization used for?",a:["Providing a tailored implementation for particular template arguments", "Making all types identical", "Disabling compile-time checks", "Creating virtual templates"],correct:0,why:"Specialization customizes a template for selected arguments."},
  {level:"Advanced",category:"STL",q:"What is the average time complexity of lookup in std::unordered_map?",a:["O(1)", "O(log n)", "O(n log n)", "O(n^2)"],correct:0,why:"Hash-table lookup is average constant time, though worst case can be linear."},
  {level:"Advanced",category:"STL",q:"Which container keeps elements ordered and unique?",a:["std::vector", "std::set", "std::queue", "std::stack"],correct:1,why:"std::set stores unique keys in sorted order."},
  {level:"Advanced",category:"Concurrency",q:"Which standard facility can launch a function asynchronously?",a:["std::async", "std::printf", "std::vector", "std::atomic_thread"],correct:0,why:"std::async can run a callable asynchronously and returns a future."},
  {level:"Advanced",category:"Concurrency",q:"What does std::mutex primarily provide?",a:["Memory allocation", "Mutual exclusion", "Automatic garbage collection", "Type deduction"],correct:1,why:"A mutex protects shared data by allowing exclusive access to a critical section."},
  {level:"Advanced",category:"Const correctness",q:"What does int* const p mean?",a:["Pointer to const int", "Const pointer to mutable int", "Const pointer to const int", "Reference to int"],correct:1,why:"The pointer itself is const; the pointed-to int is not const through this type."},
  {level:"Advanced",category:"Undefined behavior",q:"What is the result of reading an uninitialized automatic int?",a:["Always zero", "Always -1", "Undefined behavior", "Compilation always fails"],correct:2,why:"Reading an indeterminate int this way has undefined behavior."},
  {level:"Advanced",category:"Exceptions",q:"Which exception-safety guarantee promises no observable state change if an operation fails?",a:["No-throw guarantee", "Strong guarantee", "Basic guarantee", "Weak guarantee"],correct:1,why:"The strong guarantee provides commit-or-rollback behavior."},
  {level:"Advanced",category:"Compilation",q:"What does the One Definition Rule (ODR) broadly constrain?",a:["Definitions of entities across a program", "The number of loops", "Variable naming length", "Header file extensions"],correct:0,why:"The ODR requires entities to have permitted, consistent definitions across the program."},
  {level:"Expert",category:"Value categories",q:"What is the value category of the expression std::move(x) when x is an int lvalue?",a:["lvalue", "xvalue", "prvalue", "void"],correct:1,why:"std::move casts to int&&; the resulting expression is an xvalue."},
  {level:"Expert",category:"Templates",q:"In a forwarding reference template<class T> void f(T&&), what does T deduce to when passed an lvalue int?",a:["int", "int&", "int&&", "const int"],correct:1,why:"Reference collapsing makes T deduce as int& for an lvalue argument."},
  {level:"Expert",category:"Reference collapsing",q:"What does T& && collapse to?",a:["T&&", "T&", "T", "Compilation error"],correct:1,why:"Reference collapsing rules make any combination containing & collapse to lvalue reference."},
  {level:"Expert",category:"SFINAE",q:"What does SFINAE stand for?",a:["Substitution Failure Is Not An Error", "Static Function Inference And Expression", "Safe Function Invocation And Evaluation", "Substitution Fails In All Expressions"],correct:0,why:"SFINAE removes candidates whose substitution into the immediate context is invalid."},
  {level:"Expert",category:"Concepts",q:"Which C++20 feature constrains template arguments with named requirements?",a:["Modules", "Concepts", "Coroutines", "Ranges only"],correct:1,why:"Concepts express compile-time constraints on template parameters."},
  {level:"Expert",category:"constexpr",q:"Can a constexpr function be called with runtime values?",a:["No, never", "Yes, it can execute at runtime", "Only in templates", "Only from main"],correct:1,why:"constexpr permits constant evaluation when possible; it does not forbid runtime calls."},
  {level:"Expert",category:"Object model",q:"When is accessing an object through an unrelated pointer type generally undefined?",a:["Whenever pointer sizes differ", "When the access violates type-accessibility/aliasing rules", "Only in debug builds", "Never"],correct:1,why:"C++ restricts which glvalue types may access an object's stored value."},
  {level:"Expert",category:"Lifetime",q:"What is the key danger of returning a reference to a local automatic variable?",a:["The reference becomes const", "The referred object is destroyed, leaving a dangling reference", "It copies the variable", "It extends lifetime to caller"],correct:1,why:"The local object's lifetime ends on return; the reference then dangles."},
  {level:"Expert",category:"Concurrency",q:"What does memory_order_relaxed guarantee for an atomic operation?",a:["A total order across all threads", "Atomicity without synchronization ordering", "Acquire-release synchronization", "Sequential consistency"],correct:1,why:"Relaxed operations are atomic but impose no inter-thread ordering constraints."},
  {level:"Expert",category:"Concurrency",q:"Which memory order pairs with release to establish a synchronizes-with relationship when it reads the released value?",a:["memory_order_relaxed", "memory_order_consume only", "memory_order_acquire", "memory_order_seq_cst is forbidden"],correct:2,why:"An acquire operation that reads from a release operation can synchronize with it."},
  {level:"Expert",category:"Concurrency",q:"What is a data race in the C++ memory model?",a:["Any two reads of one variable", "Conflicting unsynchronized actions in different threads, at least one non-atomic write", "Two threads using different variables", "A mutex lock"],correct:1,why:"A data race involves potentially concurrent conflicting actions without a happens-before relation, and at least one is non-atomic."},
  {level:"Expert",category:"Templates",q:"What is the purpose of if constexpr?",a:["Runtime branch prediction", "Discarding a branch during template instantiation when its condition is false", "Forcing constant initialization of every variable", "Replacing virtual dispatch"],correct:1,why:"if constexpr conditionally discards a branch during compile-time instantiation."},
  {level:"Expert",category:"Overload resolution",q:"What is the effect of an explicit constructor on implicit conversions?",a:["It is ignored by overload resolution", "It generally prevents that constructor from being used for implicit conversions", "It makes the constructor private", "It makes the class abstract"],correct:1,why:"explicit blocks certain implicit conversions and copy-initialization paths."},
  {level:"Expert",category:"Initialization",q:"What is the most vexing parse?",a:["A rule that parses a declaration-looking statement as a function declaration", "A runtime parsing exception", "A template recursion error", "An ambiguity in operator precedence"],correct:0,why:"A declaration can be parsed as a function declaration when it resembles one."},
  {level:"Expert",category:"ABI and layout",q:"What does std::is_standard_layout_v<T> test?",a:["Whether T has no data members", "Whether T meets the standard-layout class requirements", "Whether T is trivially copyable in every case", "Whether T is polymorphic"],correct:1,why:"The trait reports whether T is a standard-layout type."},
  {level:"Expert",category:"Exception specifications",q:"What does noexcept(expr) produce?",a:["A runtime exception", "A compile-time Boolean indicating whether the expression is non-throwing", "A pointer to exception", "A catch handler"],correct:1,why:"The noexcept operator yields a bool constant expression about potential throwing."},
  {level:"Expert",category:"Ranges",q:"What does a C++20 range adaptor such as std::views::filter typically produce?",a:["An eagerly copied vector", "A lazy view over elements satisfying a predicate", "A sorted map", "A thread-safe queue"],correct:1,why:"Views are composable, generally lazy abstractions over ranges."},
  {level:"Expert",category:"Modules",q:"What is a primary purpose of C++20 modules?",a:["Replacing all classes", "Providing a language-level mechanism for modular interfaces and implementations", "Making templates runtime-only", "Removing the linker"],correct:1,why:"Modules provide named, compiled interfaces and reduce reliance on textual inclusion."},
  {level:"Expert",category:"Coroutines",q:"Which keyword marks a function as a coroutine when used with a suitable promise type?",a:["co_return", "yield", "awaitable", "resume"],correct:0,why:"co_return is one of the coroutine keywords; co_await and co_yield are the others."},
  {level:"Expert",category:"Template metaprogramming",q:"What is the result type of std::conditional_t<true, A, B>?",a:["B", "A", "bool", "void"],correct:1,why:"std::conditional selects A when its Boolean condition is true."}
];

const $ = id => document.getElementById(id);
const screens = ["home-screen","quiz-screen","result-screen","leaderboard-screen"];
let quiz = [], index = 0, score = 0, correctCount = 0, wrongCount = 0;
let mode = "practice", seconds = 20, timerId = null, answered = false;

function showScreen(id) {
  screens.forEach(screen => $(screen).classList.toggle("hidden", screen !== id));
}
function getRecords() {
  try { return JSON.parse(localStorage.getItem("cppQuizRecords") || "[]"); }
  catch { return []; }
}
function updateHomeStats() {
  const records = getRecords();
  $("best-score").textContent = records.length ? Math.max(...records.map(r => r.score)) : 0;
  $("played-count").textContent = records.length;
}
function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function startQuiz() {
  const level = $("level").value;
  mode = $("mode").value;
  const pool = level === "All" ? questions : questions.filter(q => q.level === level);
  quiz = shuffle(pool).slice(0, Math.min(20, pool.length));
  index = score = correctCount = wrongCount = 0;
  showScreen("quiz-screen");
  renderQuestion();
}
function renderQuestion() {
  clearInterval(timerId);
  answered = false;
  const item = quiz[index];
  $("question-count").textContent = `Question ${index + 1} / ${quiz.length}`;
  $("score-label").textContent = `Score: ${score}`;
  $("progress-bar").style.width = `${(index / quiz.length) * 100}%`;
  $("category").textContent = `${item.level.toUpperCase()} · ${item.category.toUpperCase()}`;
  $("question-text").textContent = item.q;
  $("feedback").className = "feedback hidden";
  $("next-btn").classList.add("hidden");
  $("options").innerHTML = "";
  item.a.forEach((answer, i) => {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = `${String.fromCharCode(65 + i)}. ${answer.trim()}`;
    button.addEventListener("click", () => chooseAnswer(i));
    $("options").appendChild(button);
  });
  $("timer").classList.toggle("hidden", mode !== "timed");
  if (mode === "timed") startTimer();
}
function startTimer() {
  seconds = 20;
  $("timer").textContent = `${seconds}s`;
  timerId = setInterval(() => {
    seconds--;
    $("timer").textContent = `${seconds}s`;
    if (seconds <= 0) {
      clearInterval(timerId);
      if (!answered) chooseAnswer(-1);
    }
  }, 1000);
}
function chooseAnswer(choice) {
  if (answered) return;
  answered = true;
  clearInterval(timerId);
  const item = quiz[index];
  const buttons = [...$("options").children];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === item.correct) button.classList.add("correct");
    if (i === choice && choice !== item.correct) button.classList.add("incorrect");
  });
  const isCorrect = choice === item.correct;
  if (isCorrect) { score += 10; correctCount++; }
  else { wrongCount++; }
  $("score-label").textContent = `Score: ${score}`;
  const feedback = $("feedback");
  feedback.textContent = `${isCorrect ? "Correct!" : choice === -1 ? "Time is up!" : "Not quite."} ${item.why}`;
  feedback.className = `feedback ${isCorrect ? "good" : "bad"}`;
  feedback.classList.remove("hidden");
  $("next-btn").textContent = index === quiz.length - 1 ? "See results" : "Next question";
  $("next-btn").classList.remove("hidden");
}
function nextQuestion() {
  if (!answered) return;
  index++;
  if (index < quiz.length) renderQuestion();
  else finishQuiz();
}
function finishQuiz() {
  clearInterval(timerId);
  $("progress-bar").style.width = "100%";
  $("final-score").textContent = score;
  $("correct-count").textContent = correctCount;
  $("wrong-count").textContent = wrongCount;
  $("result-title").textContent = score >= quiz.length * 8 ? "Excellent work!" : score >= quiz.length * 5 ? "Good effort!" : "Keep practising!";
  $("result-message").textContent = `You scored ${score} out of ${quiz.length * 10}. Keep learning and try again!`;
  const records = getRecords();
  records.push({score, total:quiz.length * 10, date:new Date().toLocaleDateString(), level:$("level").value});
  records.sort((a,b) => b.score - a.score);
  localStorage.setItem("cppQuizRecords", JSON.stringify(records.slice(0,10)));
  updateHomeStats();
  showScreen("result-screen");
}
function showLeaderboard() {
  const list = $("leaderboard-list");
  list.innerHTML = "";
  const records = getRecords();
  if (!records.length) {
    const li = document.createElement("li");
    li.textContent = "No scores yet. Play your first quiz!";
    list.appendChild(li);
  } else {
    records.forEach(record => {
      const li = document.createElement("li");
      li.textContent = `${record.score}/${record.total} points · ${record.level} · ${record.date}`;
      list.appendChild(li);
    });
  }
  showScreen("leaderboard-screen");
}
$("start-btn").addEventListener("click", startQuiz);
$("next-btn").addEventListener("click", nextQuestion);
$("quit-btn").addEventListener("click", () => { clearInterval(timerId); updateHomeStats(); showScreen("home-screen"); });
$("again-btn").addEventListener("click", startQuiz);
$("home-btn").addEventListener("click", () => { updateHomeStats(); showScreen("home-screen"); });
$("leaderboard-btn").addEventListener("click", showLeaderboard);
$("leaderboard-home-btn").addEventListener("click", () => { updateHomeStats(); showScreen("home-screen"); });
updateHomeStats();
