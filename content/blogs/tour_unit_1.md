# Unit 1 - The Basics

Owner: Oscar Abreu
Verification: Verified
Tags: C++

Table of Contents

1. Introduction
2. Programs
3. Hello, World!
4. Functions
5. Types, Variables and Arithmetic
6. Scope and Lifetime
7. Constants
8. Pointers, Arrays and References
9. Tests

### Introduction

- Q/A Format for “A Tour of C++” by Bjarne Stroustrup. 
Quizlet available here
Anki available here

### Programs

- C++ is a compiled language. For a program to run, its source text has to be processed by a compiler, producing ____ files, which are combined by a ____ yielding an executable program.
    
    C++ is a compiled language. For a program to run, its source text has to be processed by a compiler, producing object files, which are combined by a linker yielding an executable program.
    
- What does it mean when we say an executable program is not portable in C++?
    
    In C++, an executable program is created for a specific hardware/system combination; it is not portable, say, from a Mac to a Windows PC. When we talk about portability of C++ programs, we usually mean portability of source code; that is, the source code can be successfully compiled and run on a variety of systems.
    
- What are the kinds of C++ entities defined by the ISO (International Organization for Standardization)
    1. Core Language Features (built-in types). (Examples: **char,** and int, or branching statements (for, while, if)).
    2. *Standard-library components*, such as containers (e.g., **vector** and **map**) and I/O operations (e.g., **<<** and **getline()**)
- C++ is a ‘statically typed language’. What does this mean?
    
    The type of every entity (e.g., object, value, name, and expression) must be known to the compiler at its point of use. This type of object determines the set of operations that are applicable to it. 
    

Hello, World!

- Every C++ program must have exactly one global function named ____
    
    main()
    

```go
**int main() { } //** the minimal C++ program
```

- If the main function returns a non-zero value, what does this usually imply for a C++ program?
    
    We’re defining a function called main. It takes no arguments, and does nothing. The empty braces indicate the start and end of our main function, and its lack of content indicates that our function does *nothing.*
    
    The **int** value returned by **main()**, if any, is the program’s return value to ‘‘the system.’’ If no value is returned, the system will receive a value indicating successful completion. **A nonzero value from main() indicates failure for Linux systems.**	
    
- The line `#include <iostream>` does what in C++?
    
    The line **`#include <iostream>`**instructs the compiler to *include* the declarations of the standard stream I/O facilities as found in **iostream**.
    
- In C++, this code: `std::cout << "Hello, World!\n"`. What does the “<<” operator do?
    
    The operator **<<** (‘‘put to’’) writes its second argument onto its first. In this case, the string literal **"Hello, World!\n"** is written onto the standard output stream **std::cout**.
    
- In C++, within a string literal, the backslash character **\** followed by another character denotes a type of character called: _____
    
    “Special Character”, it usually modifies the string argument in some special way - \t generates a ‘tab’ and \n generates a newline.
    
- **\n** is the ____ in C++.
    
    Newline character
    
- How do I begin a comment that extends to the end of the line in C++?
    
    The double slash, **//**, begins a comment that extends to the end of the line.
    
- What does the std in std::cout << do?
    
    The **std::** specifies that the name **cout** is to be found in the standard-library namespace, every method in the standard-library namespace must have this prefix in the absence of a using directive. 
    
- How do I make names from a namespace visible without explicit qualification?
    
    In C++, you can make names from a namespace visible without explicit qualification by using the **`using`** directive. 
    
    For all the names in a namespace available in your code you can use the entire namespace:
    
    `using namespace std;` 
    
    For specific names from a namespace, you can use the ‘using’ declaration for each name.
    
    ```cpp
    using std::cout;
    using std::cin;
    using std::vector;
    ```
    
- What does a return type of **`void`** indicate in C++?
    
    A **`void`** return type indicates that a function does not return a value
    

Functions

- A function declaration gives what four things in C++?
    
    A function declaration gives the name of the function
    the type of the value returned (if any)
    the number of arguments that must be supplied in a call.
    the type of arguments that must be supplied in a call.
    
- Describe the differences between copy-initialization and direct-initialization in C++
    
    Copy initialization in C++ refers to a method of initializing an object based on the value of another object. It involves using the assignment syntax (**`=`**) to initialize an object with a value. During copy initialization, the compiler can invoke a constructor that takes a single argument or a sequence of constructors that can be called with a single argument each to convert the initial value to the type of the object being initialized.
    
    Diirect initialization uses parentheses **`( )`** or braces **`{ }`** for initialization. Direct initialization allows more explicit control and can invoke explicit constructors which copy initialization cannot.
    
    ```cpp
    std::string r ("Hello"); // Direct initialization [Parenthesis]
    std::string s {"Hello, World!"}; // Direct initialization [List]
    std::string t = "World"; // Copy initialization
    ```
    
- What happens during copy initialization when initializing an object of a built-in type in C++?
    
    During copy initialization of an object of a non-built-in type, the value on the right-hand side is used to construct an object and is then is used to initialize the object on the left-hand side. If necessary, standard conversions are applied to make the types compatible. An extra object is not initialized for built-in types, and is largely just as efficient as direct initialization. 
    
- When you pass arguments to a function in C++, several steps occur to ensure that the function receives the expected data types, enabling it to operate correctly. What are they?
    1. Type Checking; The compiler examines the types of the arguments provided in the function call, and compares them to the types declared in the functions signature. If there’s a mismatch, implicit type conversion will be attempted.
    2. Implicit Type Conversion: If the types do not match exactly but are convertible, C++ performs an implicit type conversion (also known as automatic type conversion) to match the expected type (i.e Integral/float promotion [size upscaling], standard conversion, or class-type conversion  for those not marked explicit]
    3. Copy Initialization: For each argument, a copy of the value is created and passed to the function, using the type of the function parameter. This is akin to initializing a new variable with the value provided as the argument, hence the term "copy initialization." This process is directly related to how C++ handles function argument passing by value.
    WHEN PASSING REFERENCE,  NO COPY INITIALIZATION OCCURS FOR THE OBJECT ITSELF.
    
    It is important to note that fundamental type objects are only copied when implicit type conversion is needed - that is the difference at the compiled-level between direct and copy initialization is nil for fundamental types.  No unnecessary copies are made if passing-by-value and a constructor exists that matches the type of each argument. 
    
- Are argument names required for function **declarations** in C++?
    
    Including argument names in a function declaration in C++ serves to improve code readability and documentation by making the purpose of each argument clear. However, these names are optional and are ignored by the compiler in terms of compiling and linking the code. They are primarily for the benefit of the human reader, aiding in understanding what each argument represents without affecting the function's compilation or execution. 
    
    ```jsx
    // Function declaration without argument names
    void process(int, double, const std::string&);
    
    // Function definition (names are required here)
    void process(int id, double value, const std::string& description) {
    std::cout << "ID: " << id << ", Value: " << value << ", Description: " << description << std::endl;
    }
    ```
    
- Are argument names required for function **definitions** in C++?
    
     In a C++ function definition, argument names are essential because they are used within the function body to access the values passed to the function. Unlike in function declarations, where argument names are optional and serve documentation purposes, in definitions, they are integral to the function's logic.
    
    ```jsx
    // Function declaration without argument names
    void process(int, double, const std::string&);
    
    // Function definition (names are required here)
    void process(int id, double value, const std::string& description) {
    std::cout << "ID: " << id << ", Value: " << value << ", Description: " << description << std::endl;
    }
    ```
    

```cpp
void print(int); 
void print(double); 
void print(string);
```

- Can the above functions coexist within the same program? Why?
    
    If two functions are defined with the same name, but with different argument types, the compiler will choose the most appropriate function to invoke for each call. This is known as function overloading and is one of the essential parts of generic programming. The process is called **overload resolution**
    
- What is overload resolution? Describe the steps taken by the compiler.
    1. Matching Argument Types: The compiler searches for the number and type of arguments in the function call, to find an overload with parameters that are a perfect match. If found, this function is chosen to have its parameters passed to.  
    2. Standard Conversion: If no match, the compiler looks for a function that have eligible conversions (int → double for ex.) and prefers the overload with fewest/simplest conversions.
    3. Ranking Conversion: When multiple overloads could be matched by applying such conversions, the compiler ranks the conversions and prefers the overload with the best sequence, favoring non-narrowing conversions and preservative conversions. 
    4. Dealing with Ambiguity: If still several overloads are good matches, then the call is considered ambiguous and the compiler will issue an error to resolve this ambiguity. 
    
    The compiler will attempt to find the matching function that will both minimize the error and computational effort necessary to call each function (as repeated implicit type conversion can be expensive when arguments are repeatedly copied for each call)
    

Types, Variables and Arithmetic

- In C++ define the following terms:
 *type, object, value, variable*
    
    A *type* defines a set of possible values and a set of operations (for an object).
    An *object* is some memory that holds a value of some type.
    A *value* is a set of bits interpreted according to a type.
    A *variable* is a named object.
    
- List the 4 main bitwise operators of C++
    
    **x&y //** bitwise and
    **x|y //** bitwise or
    **xˆy //** bitwise exclusive or
    ~**x //** bitwise complement
    
- Typically a char is composed of how many bytes?
    
    1 byte
    
- In C++ if you multiply an integer and a double, the resulting operation will be of which datatype?
    
    The conversions use in expressions are called *the usual arithmetic conversions* and aim to ensure that expressions are computed at the highest precision of its operands. Therefore, the C++ compiler will compute the product at the highest precision of these two operands = the double. 
    
- Unfortunately, conversions that lose information, *narrowing conversions*, such as **double** to **int** and **int** to **char**, are allowed and implicitly applied when you use __ (but not when you use __).
    
    Unfortunately, conversions that lose information, *narrowing conversions*, such as **double** to **int** and **int** to **char**, are allowed and implicitly applied when you use = (but not when you use {}).
    
    Copy Initialization (any with =), Direct Initialization (any init without =)
    
- What are the four main ways to initialize a value in C++?
    
    ```cpp
    
    double d = 2.3;  // Copy Initialization
    double d (2.3);  // Direct Initialization
    double d = {2.3} // Copy-List Initialization
    double d4 {2.3} // Direct-List Initialization
    ```
    
- Describe the differences, in detail, between the four ways to initialize a value in C++:
    
    ![Screenshot 2025-02-17 at 7.11.49 PM.png](Unit%201%20-%20The%20Basics%20ace056ca9ffd45068bad42a90096d823/Screenshot_2025-02-17_at_7.11.49_PM.png)
    
- Conversions that lose information are called _____.
    
    Conversions that lose information, *narrowing conversions*
    
- Variables (can/cannot) run without being initialized in C++.
Consts (can/cannot) run without being initialized in C++.
    
    Variables (**can**) run without being initialized but this should be avoided.
    Consts (**cannot**) run without being initialized. 
    
- The order of evaluation of expressions is ____ , except for assignments, which are _____
    
    The order of evaluation of expressions is left to right, except for assignments, which are right-
    to-left.
    
- We use **auto** in C++ when we **don’t** have a specific reason to mention the type explicitly.
These are the two specific reasons we should not use auto:
    - The definition is in a large scope where we want to make the type clearly visible to readers of our code.
        
        ```cpp
        auto result = computeSomethingComplex();
        // Many lines of code later...
        
        auto finalResult = processResult(result);
        
        // It's not clear what result takes without jumping to computeSomethingComplex //
        
        // Versus //
        
        ComplexResultType result = computeSomethingComplex(); // Type is clear
        // Many lines of code later... //
        auto finalResult = processResult(result);
         
        // I don't need to scroll too high to infer the datatype of "result" // 
        ```
        
    - We want to be explicit about a variable’s range or precision
        
        ```cpp
        double pi = 3.141592653589793;  // Ensures double precision
        auto pi = 3.141592653589793 // May narrow our scope down to a float
        ```
        
- Define Explicit vs Implicit Initialization, use the orc_warrior example!
    
    ```cpp
    class Orc_warrior {
    public:
        Orc_warrior() : strength(10), health(100) { } // Default constructor
        Orc_warrior(int s) : strength(s), health(100) { } // Constructor with one argument
    
    private:
        int strength;
        int health;
    };
    
    Orc_warrior orc1;        // Implicitly initialized using the default constructor
    Orc_warrior orc2 = 50;   // Implicitly initialized using the second constructor
    Orc_warrior orc3 = Orc_warrior(40) // Explicitly initialized using the second constructor
    ```
    

Scope and Lifetime

- What defines the local scope of a name in C++, and what are the boundaries of this scope?
    
    *Local scope*: A name declared in a function (§1.4) or lambda (§5.5) is called a *local name*. Its scope extends from its point of declaration to the end of the block in which its declaration occurs. A *block* is delimited by a **{ }** pair. Function argument names are considered local names.
    
    ```cpp
    void localScopeExample() {
        int localVariable = 10; // 'localVariable' has local scope within localScopeExample
        for (int i = 0; i < localVariable; ++i) {
            // 'i' has local scope within the for loop block
            std::cout << i << " ";
        }
        // 'i' and 'localVariable' are not accessible here, outside their blocks
    }
    ```
    
- What defines the class scope in  C++ and what are its boundaries?
    
    *Class scope*: A name is called a *member name* (or a *class member name*) if it is defined in a
    class, outside any function, lambda, or **enum class**. Its scope extends from the opening **{** of its enclosing declaration to the end of that declaration.	
    
    ```cpp
    class MyClass {
    public:
        int memberVariable; // 'memberVariable' has class scope
        MyClass() : memberVariable(0) {}
        void memberFunction() {
            memberVariable = 5; // Accessible within member functions
        }
    };
    // 'memberVariable' is not directly accessible here, outside the class
    ```
    
- Define namespace scope in C++ and describe its extent.
    
    *Namespace scope*: A name is called a *namespace member name* if it is defined in a name-
    space (§3.3) outside any function, lambda (§5.5), class (§2.2, §2.3, Chapter 4), or **enum
    class** (§2.5). Its scope extends from the point of declaration to the end of its namespace.
    
    ```cpp
    namespace MyNamespace {
        int namespaceVariable = 42; // 'namespaceVariable' has namespace scope
    }
    int main() {
        std::cout << MyNamespace::namespaceVariable; // Access using namespace prefix
    }
    ```
    
- In C++, for a namespace object the point of destruction is at ______
    
    For a namespace object the point of destruction is the end of the program
    
- In C++, for a member the point of destruction is determined by ______
    
    For a member, the point of destruction is determined by the point of destruction of the object of which it is a member.
    
- In C++, what is global scope in C++, and how do unnamed objects fit into the language's scope hierarchy?
    
    A name declared outside any function, class, namespace, or other construct has global scope, making it accessible from any part of the program after its declaration. Unnamed objects, such as temporaries or objects created with **`new`**, don't have a declared name but exist within the scope where they're created
    
- In C++, an object created by **new** ‘‘lives’’ until destroyed by ______
    
    **delete**
    
- If a local variable has the same name as a global variable, how does C++ determine which one to use?
    - If a local variable has the same name as a global variable, the **local variable shadows the global one** within its scope.
- How can you explicitly access a global variable when there is a local variable with the same name?
    
    ```cpp
    int x = 42; // Global variable
    
    void func() {
        int x = 10; // Local variable shadows global x
        std::cout << x << "\n";    // Prints 10
        std::cout << ::x << "\n";  // Prints 42 (accesses global x)
    }
    ```
    
- Given the expression `std::string("hello") + " world"`, where is the temporary object stored, and when is it destroyed?
    - In `std::string("hello") + " world"`, the temporary `std::string("hello")` is extended until the end of the full expression. The final result is a new `std::string` that is stored in a temporary and passed to `std::cout`.
- How does returning a temporary object from a function affect its lifetime?
    - It is safe because of **RVO (Return Value Optimization)**, which eliminates unnecessary copies and extends the temporary’s lifetime.
- What is the lifetime of a `static` local variable inside a function?
    
    A `static` local variable is initialized **only once** and retains its value between function calls.
    
- What happens if you forget to `delete` an object allocated with `new`?
    - Forgetting to `delete` an object allocated with `new` results in **memory leaks**.
- How does `std::unique_ptr` manage object lifetimes, and how does it differ from `std::shared_ptr` in terms of scope?
    
    `std::unique_ptr` automatically manages object destruction while `std::shared_ptr`
    
- Before C++17, a `static` data member of a class had to be defined **outside** the class definition - why? What changed?
    - Before **C++17**, a `static` data member **had to be defined outside the class** because it needed a single storage location in memory. However, **C++17 introduced `inline` static members**, allowing them to be defined inside the class. Additionally, **`constexpr` static members** (since C++11) can also be defined inside the class, as they are evaluated at compile time. If a static member is **not `constexpr` or `inline`**, it **still requires an external definition** in modern C++.
- What is the difference between the scope of a `constexpr` class member and a `const` class member?
    
    ```cpp
    struct Foo {
        static constexpr int x = 42; // Can be used at compile-time
        const int y = 10; // Instance-specific, initialized per object
    };
    // constexpr allows compile-time evaluation, 
    // whereas const members belong to instances.
    
    ```
    

```cpp
int x = 5;
void func() {
    int x = 10;
    {
        int x = 20;
        std::cout << x << "\n";
    }
    std::cout << x << "\n";
}
int main() {
    func();
    std::cout << x << "\n";
}
```

- What will be printed, and why?
    
    20
    10
    5
    

```cpp
const std::string& getString() {
    return std::string("temporary");
}
int main() {
    const std::string& ref = getString();
    std::cout << ref << "\n"; // Is this safe?
}
```

- What happens here, and why?
    
    The returned reference binds to a temporary that gets destroyed at function exit - if we return by value instead we enable RVO and extend the lifetime of our string.
    

```cpp
namespace A {
    int x = 5;
}
namespace B {
    using namespace A;
    int x = 10;
}
int main() {
    using namespace B;
    std::cout << x << "\n";
}
```

- What is printed? Why does `using namespace A;` in `B` not cause ambiguity
    
    10
    
    - `x` from `B` shadows `x` from `A`, even though `using namespace A;` was included.
    - `x = 10` in `B` takes precedence

```cpp
struct Foo {
    std::string str;
    Foo(std::string s) : str(s) {}
};
int main() {
    Foo* f = new Foo("hello");
    delete f;
    std::cout << f->str << "\n"; // Is this safe?
}
```

- What happens here, and why?
    
    **Issue:** After `delete f;`, the memory is deallocated, and accessing `f->str` results in **undefined behavior**. 
    

```cpp
struct A {
    A() { std::cout << "A constructed\n"; }
    ~A() { std::cout << "A destroyed\n"; }
};
void foo() {
    std::shared_ptr<A> sp1(new A);
    std::shared_ptr<A> sp2 = sp1;
}
int main() {
    foo();
    std::cout << "End of main\n";
}
```

- Expected output?
    
    A constructed
    End of main
    A destroyed
    

```cpp
#include <iostream>
#include <memory>

struct A {
    A() { std::cout << "A constructed\n"; }
    ~A() { std::cout << "A destroyed\n"; }
};

void foo() {
    std::unique_ptr<A> sp1 = std::make_unique<A>(); 
    std::unique_ptr<A> sp2 = std::move(sp1); 

int main() {
    foo();
    std::cout << "End of main\n";
}
```

- Expected output?
    
    A constructed
    A destroyed
    End of main
    

Constants

- C++ supports these two notions of immutability:
    
    const and constexpr
    
- What does const do in C++?
    
    **const**: meaning roughly ‘‘I promise not to change this value.’’ This is used primarily to specify interfaces, so that data can be passed to functions without fear of it being modified.
    The compiler enforces the promise made by **const**.
    
- What does constexpr do in C++?
    
    **constexpr**: meaning roughly ‘‘to be evaluated at compile time.’’ This is used primarily to
    specify constants, to allow placement of data in read-only memory (where it is unlikely to
    be corrupted) and for performance.
    
- What are the requirements for a function to be declared as `constexpr` in C++?
    
    A **`constexpr`** function in C++ must be simple enough to be evaluated at compile time, typically involving just a return statement that computes a value. It can be used with both constant and non-constant arguments, but it only produces a compile-time constant expression when all its arguments are constant expressions.
    
- In which contexts are **`constexpr`** expressions specifically required by C++ language rules?
    
    **`constexpr`** expressions are required in several contexts by C++ language rules, including array bounds, case labels, template value arguments, and when declaring constants using **`constexpr`**. Compile-time evaluation in these contexts is crucial for performance and enforcing immutability.
    
- Beyond performance, why is the concept of **`constexpr`** important in C++?
    
    Apart from performance optimization through compile-time evaluation, the concept of **`constexpr`** underscores the importance of immutability in C++. It ensures that objects and expressions have unchangeable states once defined, which is a key design concern in developing reliable and predictable software.
    

```cpp
const int baseValue = 10;
int nonConstValue = 10;
constexpr int multiplier = 2;

constexpr int result1 = multiplier * baseValue; // Scenario 1-A
int result2 = multiplier * nonConstValue;       // Scenario 1-B
```

- Which of these results in an error?
    
    result1 is an error, we’re initializing a constexpr of result1 with non-constexpr variables. If we must evaluate at compiletime, then the values themselves must also evaluate at compiletime such as multiplier (correctly a constexpr) and basevalue (which is a runtime variable)
    

```cpp
constexpr int add(int x, int y) {
    return x + y;
}

const int num1 = 5;
constexpr int num2 = 5;
int num3 = 5;

constexpr int sum1 = add(num1, num2); 
int sum2 = add(num1, num3);           
```

- Is **`sum1`** correctly declared as **`constexpr`**? Why?
    
    Yes, sum1 will run at compile-time as intended as the function signature and sum1 is labeled as constexpr and as such the arguments and logic will be evaluated at compile-time.
    
- Could **`sum2`** be declared as **`constexpr`**? Explain your reasoning.
    
    No, because num3 is not const, so its value could have change during the course of the program, while num1 is const so even tho it's not marked constexpr, the compiler is able to see that it won't changed and its initialization only depends on compile-time values (the 5)
    

```cpp
int getInput() {
    return 42; // Simulating user input or another runtime value
}

const int userValue = getInput(); // Scenario 3-A
```

- Can **`userValue`** be declared as **`constexpr`**? Why or why not?
    
    No, **`userValue`** cannot be declared as **`constexpr`** because it is initialized with a value returned by a function (**`getInput()`**) that is executed at runtime. **`constexpr`** requires that its value be known at compile time.
    

```cpp
constexpr double square(double x) {
    return x * x;
}

const double constVar = 3.14;
double regularVar = 3.14;

constexpr double squaredConst = square(constVar);    // Scenario 4-A
double squaredRegular = square(regularVar);          // Scenario 4-B
```

- Is **`squaredConst`** valid as **`constexpr`**?
    
    **`squaredConst`** is valid as **`constexpr`** because **`constVar`**, the argument passed to the **`square`** function, is a constant expression and the **`square`** function itself is defined as **`constexpr`**, making the entire expression evaluable at compile time.
    
- Could **`squaredRegular`** be declared as **`constexpr`**? Explain.
    
    No, **`squaredRegular`** cannot be declared as **`constexpr`**. The reason is that **`regularVar`** is a variable whose value is not known at compile time, so the result of **`square(regularVar)`** cannot be determined at compile time.
    

```cpp
template<int Size>
class Array {
    int data[Size];
};

constexpr int sizeConst = 10;
int sizeVar = 10;

Array<sizeConst> myArray1;      // Scenario 5-A
Array<sizeVar> myArray2;        // Scenario 5-B 
```

- Can **`sizeConst`** be used to specify the size of **`Array`**? Explain.
    
    **`sizeConst`** can be used to specify the size of **`Array`** because template arguments need to be known at compile time. **`sizeConst`** being a **`constexpr`** satisfies this requirement, making it suitable for use as a template argument.
    
- Can't **`sizeVar`** be used to specify the size of **`Array`? Explain.**
    
    **`sizeVar`** cannot be used in the same way because template arguments must be constant expressions that are known at compile time. Since **`sizeVar`** is a runtime variable, it does not meet the criteria for being used as a template argument.
    

```cpp
vector<double> v {1.2, 3.4, 4.5}; 
const double s1 = sum(v);  // Evaluated at run-time.
constexpr double s2 = sum(v); // Produces an error.
```

- Why would this result in an error?
    
    The **`constexpr`** specifier requires that the expression involved must be evaluatable at compile time. This means that all variables, functions, and operations in the expression must be determined during the compilation phase, not at runtime.
    
    - The **`sum`** function is intended to calculate the sum of the elements in **`v`**.
    - For **`s2`** to be **`constexpr`**, the function **`sum(v)`** also needs to be **`constexpr`**. This means **`sum`** must be able to evaluate the sum of **`v`**'s elements at compile time.
    
    However, sum(v) does NOT operate at compile time. As a result, this leads to a compilation error. The compiler cannot execute the `sum` function at compile time, and makes it impossible to satisfy the requirements for a `constexpr` declaration. 
    
    It’s also important to note that the std::vector container operates at runtime, so no operation on ‘v’ can be evaluated at compile time. It’s best to stick to literals when dealing with `constexpr.` 
    

Pointers, Arrays and References

```cpp
int a = 10;
int& ref = a;  
int b = 20;
ref = b;
```

- What happens here? What’s the value of a and b at the end of this program?
    1. We initialize a to be equal to 10 through copy initialization.
    2. We initialize variable ref to be a reference to a, meaning ref now holds the address of a.
    3. We initialize b to be equal to 10 through copy initialization.
    4. ref, which previously held a’s address, still holds a’s address and has changed the value stored in a’s address from 10 to 20.
- The size of an array must be a ______ (§1.6).
    
    The size of an array must be a constant expression (§1.6).
    
- What are the advantages of using `nullptr` over `0` or `NULL` in modern C++?
    - **Type Safety**: `nullptr` is a distinct type (`std::nullptr_t`), while `0` and `NULL` are integers. This prevents unintended implicit conversions.
    - **Eliminates Ambiguity**: `nullptr` can only be assigned to pointers, whereas `0` and `NULL` might be mistakenly used in overloaded function calls or template specialization.
    - **Better Readability**: `nullptr` clearly conveys the intent of a null pointer, whereas `0` or `NULL` could be misinterpreted as numerical values.
- **Why doesn’t C++ support a "null reference" similar to a null pointer?**
    - **References Must Always Be Valid**: A reference is just an alias for an existing object, and C++ assumes that it always refers to a valid memory location.
    - **Implementation Simplicity**: Allowing null references would require additional runtime checks, which contradicts C++'s philosophy of avoiding unnecessary overhead.
    - **Avoids Dereferencing Undefined Behavior**: Unlike pointers, which can be `nullptr`, dereferencing a null reference would lead to undefined behavior without any mechanism to check for validity.

```cpp
int count_x(const char* p, char x) {
    int count = 0;
    while (*p) {  // Potential issue?
        if (*p == x)
            ++count;
        ++p;
    }
    return count;
}
```

- **What happens if `p` is `nullptr`?**
    - If `p` is `nullptr`, dereferencing `p` leads to **undefined behavior**, which may cause a segmentation fault.
    - The function assumes `p` is always valid, but it should check for `nullptr` before dereferencing.
    
    ```cpp
    int count_x(const char* p, char x) {
        if (p == nullptr)  // ✅ Prevents dereferencing a null pointer
            return 0;
    
        int count = 0;
        while (*p) {  // ✅ This properly checks for the end of the string
            if (*p == x)
                ++count;
            ++p;
        }
        return count;
    }
    ```
    

```cpp
char v[6] = {'H', 'e', 'l', 'l', 'o', '\0'};
char* p = v;
char x = *p;
p = &v[2];
```

- What is the value of `x` after the above code executes?
    
    The value of `x` is `'H'`, since `p` initially points to `v[0]` and `*p` dereferences it to get `'H'`.
    
- What does the pointer `p` point to after the last statement?
    - After the last statement, `p` points to `v[2]`, which is `'l'`.
- If you increment `p` after the last statement, what will `p` point to?
    
    If you increment `p`, `p` will point to `v[3]`, so `*p` will be `'l'`.
    

```cpp
int v1[10] = {0,1,2,3,4,5,6,7,8,9};
int v2[10];
void copy_fct() {
    for (auto i=0; i!=10; ++i)
        v2[i] = v1[i];
}
```

- What will happen if `v2` is not initialized before copying?
    - If `v2` is not initialized before copying, it doesn’t affect the copy operation since the values in `v2` will be overwritten by those from `v1`. However, this can lead to potential undefined behavior if you attempt to access uninitialized elements in `v2` before the copying.
- What would happen if the loop in `copy_fct()` accidentally used `i<=10` instead of `i!=10`? Describe the consequence.
    - If the loop used `i<=10`, the loop would iterate one extra time, potentially accessing and writing to `v2[10]`, which is out of bounds. This could lead to undefined behavior, including possible memory corruption.
- What would be the effect of changing the array `v1` to a pointer `v1` and dynamically allocating the array in the `copy_fct` function? How would you need to modify the `copy_fct` function?
    - If `v1` were a pointer instead of a static array, you would need to allocate memory for `v1` dynamically using `new` or `malloc`. The function would also need to ensure proper memory management (e.g., freeing allocated memory). The `copy_fct` function would work similarly, but you must ensure the pointer `v1` points to valid memory before copying.
    
    ###